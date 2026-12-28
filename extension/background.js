// Background service worker: tab lifecycle -> agent sessions.
// All classification/verdict logic comes from the MoonBit core (core.js).
import * as core from "./core.js";

const BRIDGE = "http://127.0.0.1:8795";
let sessions = {}; // tabId -> session
let collected = [];

async function persist() {
  await chrome.storage.local.set({ sessions, collected });
  pushToBridge().catch(() => {});
}
async function restore() {
  const data = await chrome.storage.local.get(["sessions", "collected"]);
  sessions = data.sessions || {};
  collected = data.collected || [];
}
function deadlineDays(deadline) {
  if (!deadline) return -999;
  const ms = new Date(deadline + "T23:59:59") - Date.now();
  return Math.floor(ms / 86400000);
}
function enrich(s) {
  const all = Object.values(sessions);
  const duplicate = all.some((o) => o.id !== s.id && o.url === s.url && !o.archived);
  const ageHours = Math.floor((Date.now() - s.openedAt) / 3600000);
  const [verdict, reason] = core.close_verdict(
    s.intent, deadlineDays(s.deadline), ageHours, duplicate,
    collected.some((c) => c.url === s.url), Boolean(s.formUnsubmitted), Boolean(s.pinned),
  ).split("|");
  s.verdict = verdict; s.verdictReason = reason; s.duplicate = duplicate;
  s.state = core.session_state(verdict, Boolean(s.archived), Boolean(s.done));
  return s;
}
async function snapshotTab(tab) {
  let snap = { title: tab.title || "", url: tab.url || "", text: "", formUnsubmitted: false };
  try { snap = await chrome.tabs.sendMessage(tab.id, { type: "snapshot" }); } catch { /* chrome:// etc */ }
  const intent = core.classify_intent(snap.title, snap.url, snap.text || "");
  const prev = sessions[tab.id] || {};
  sessions[tab.id] = enrich({
    id: String(tab.id), tabId: tab.id, title: snap.title || tab.title || "(无标题)",
    url: snap.url || tab.url || "", summary: core.summarize(snap.title, snap.text || ""),
    intent, intentLabel: core.intent_label(intent),
    deadline: core.extract_deadline((snap.text || "") + " " + snap.title, new Date().getFullYear()),
    tags: core.tags_for(snap.title, snap.url, snap.text || ""),
    openedAt: prev.openedAt || Date.now(), lastSeenAt: Date.now(),
    formUnsubmitted: Boolean(snap.formUnsubmitted), pinned: Boolean(tab.pinned),
    archived: false, done: Boolean(prev.done), source: prev.source || "tab",
  });
}
async function scanAll() {
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) if (tab.url && !tab.url.startsWith("chrome")) await snapshotTab(tab);
  await persist();
  return Object.values(sessions).map(enrich);
}
async function pushToBridge() {
  await fetch(BRIDGE + "/state", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ sessions: Object.values(sessions), collected }),
  });
}
async function pollBridgeCommands() {
  try {
    const res = await fetch(BRIDGE + "/commands");
    const { commands } = await res.json();
    for (const cmd of commands || []) {
      if (cmd.action === "open_session" && cmd.url) {
        // Native default-browser helper captured a link: open a session, not a tab.
        const tab = await chrome.tabs.create({ url: chrome.runtime.getURL("session.html") + "?url=" + encodeURIComponent(cmd.url) });
        sessions[tab.id] = enrich({
          id: String(tab.id), tabId: tab.id, title: cmd.url, url: cmd.url,
          summary: "默认浏览器捕获，已打开为 session", intent: core.classify_intent("", cmd.url, ""),
          intentLabel: core.intent_label(core.classify_intent("", cmd.url, "")),
          deadline: "", tags: ["默认浏览器捕获"], openedAt: Date.now(), lastSeenAt: Date.now(),
          formUnsubmitted: false, pinned: false, archived: false, done: false, source: "default-browser",
        });
      }
      if (cmd.action === "open_app") {
        await chrome.windows.create({ url: chrome.runtime.getURL("app.html"), type: "popup", width: 1280, height: 860 });
      }
      if (cmd.action === "close" && sessions[cmd.id]?.verdict === "close") {
        await chrome.tabs.remove(Number(cmd.id)).catch(() => {});
        if (sessions[cmd.id]) sessions[cmd.id].archived = true;
      }
    }
    if (commands?.length) await persist();
  } catch { /* bridge offline is fine */ }
}

chrome.runtime.onInstalled.addListener(() => { restore().then(scanAll); });
chrome.action.onClicked.addListener(async () => {
  await chrome.windows.create({ url: chrome.runtime.getURL("app.html"), type: "popup", width: 1280, height: 860 });
});
// Capture default-browser opens: a tab created by an external app (no opener)
// is turned into a session page instead of a raw tab.
chrome.tabs.onCreated.addListener(async (tab) => {
  await restore();
  const url = tab.pendingUrl || tab.url || "";
  const { captureExternal = true } = await chrome.storage.local.get("captureExternal");
  if (captureExternal && !tab.openerTabId && /^https?:/.test(url) && !url.includes("127.0.0.1:8795")) {
    sessions[tab.id] = enrich({
      id: String(tab.id), tabId: tab.id, title: url, url,
      summary: "由外部应用打开，已捕获为 session", intent: core.classify_intent("", url, ""),
      intentLabel: core.intent_label(core.classify_intent("", url, "")),
      deadline: "", tags: ["外部打开"], openedAt: Date.now(), lastSeenAt: Date.now(),
      formUnsubmitted: false, pinned: false, archived: false, done: false, source: "external-capture",
    });
    await persist();
    await chrome.tabs.update(tab.id, { url: chrome.runtime.getURL("session.html") + "?url=" + encodeURIComponent(url) });
    
    return;
  }
  snapshotTab(tab).then(persist);
});
chrome.tabs.onUpdated.addListener((_id, info, tab) => {
  if (info.status === "complete") restore().then(() => snapshotTab(tab)).then(persist);
});
chrome.tabs.onRemoved.addListener((tabId) => {
  restore().then(() => { if (sessions[tabId]) sessions[tabId].archived = true; return persist(); });
});
// Link reuse: navigating to a URL that already has a live session -> badge hint.
chrome.webNavigation.onBeforeNavigate.addListener(async (details) => {
  if (details.frameId !== 0) return;
  await restore();
  const existing = Object.values(sessions).find(
    (s) => !s.archived && s.url === details.url && s.tabId !== details.tabId);
  if (existing) {
    await chrome.storage.local.set({ pendingReuse: { url: details.url, sessionId: existing.id, at: Date.now() } });
    chrome.action.setBadgeText({ text: "复用" }).catch(() => {});
  }
});
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  (async () => {
    await restore();
    if (msg.type === "list") sendResponse({ sessions: await scanAll(), collected });
    else if (msg.type === "collect") {
      const s = sessions[msg.id];
      if (s && !collected.some((c) => c.url === s.url)) collected.unshift({ ...s, collectedAt: Date.now() });
      await persist(); sendResponse({ ok: true, collected });
    } else if (msg.type === "close") {
      const s = sessions[msg.id];
      if (s) { // archive summary before closing, always
        if (!collected.some((c) => c.url === s.url)) collected.unshift({ ...s, collectedAt: Date.now() });
        s.archived = true;
        await chrome.tabs.remove(Number(msg.id)).catch(() => {});
      }
      await persist(); sendResponse({ ok: true });
    } else if (msg.type === "archive") {
      if (sessions[msg.id]) sessions[msg.id].archived = true;
      await persist(); sendResponse({ ok: true });
    } else if (msg.type === "done") {
      if (sessions[msg.id]) sessions[msg.id].done = true;
      await persist(); sendResponse({ ok: true });
    } else if (msg.type === "focus") {
      const s = sessions[msg.id];
      if (s?.tabId) await chrome.tabs.update(s.tabId, { active: true }).catch(() => {});
      else if (s) await chrome.tabs.create({ url: s.url });
      sendResponse({ ok: true });
    } else sendResponse({ ok: false });
  })();
  return true;
});
setInterval(pollBridgeCommands, 5000);
