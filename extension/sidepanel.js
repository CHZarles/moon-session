// Side panel UI + agent harness. Business logic: MoonBit core (core.js).
import * as core from "./core.js";

const inExtension = typeof chrome !== "undefined" && chrome.runtime?.id;
const $ = (s) => document.querySelector(s);
let sessions = [], collected = [], filter = "all", stopped = false, currentId = null;

const DAY = 86400000;
const iso = (offsetDays) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);
function seed() {
  const mk = (id, title, url, text, ageH, extra = {}) => {
    const intent = core.classify_intent(title, url, text);
    return { id, title, url, text, intent, intentLabel: core.intent_label(intent),
      summary: core.summarize(title, text),
      deadline: core.extract_deadline(text + title, new Date().getFullYear()),
      tags: core.tags_for(title, url, text), openedAt: Date.now() - ageH * 3600000,
      archived: false, done: false, ...extra };
  };
  sessions = [
    mk("s1", "2026 MoonBit 黑客松项目申报", "https://example.com/moonbit-form",
      `用 MoonBit 和 AI 编程工具做一个解决真实问题的开源项目。报名截止 ${iso(3)} 24:00，初审通过发 300 元 Token，通过验收发 500 元现金。`, 30, { formUnsubmitted: true }),
    mk("s2", "MoonBit 语言文档 · JS 后端", "https://docs.example.com/moonbit-js",
      "MoonBit 文档教程：编译到 JavaScript、FFI 与导出函数指南。", 96),
    mk("s3", "MoonBit 语言文档 · JS 后端", "https://docs.example.com/moonbit-js",
      "MoonBit 文档教程：编译到 JavaScript、FFI 与导出函数指南。", 95),
    mk("s4", "春季优惠活动页", "https://shop.example.com/sale",
      `限时优惠活动，活动截止 ${iso(-5)}，购物车里的商品参与满减。`, 120),
    mk("s5", "GitHub · moon-session 仓库", "https://github.com/example/moon-session",
      "代码仓库 issue 与 pull request 列表，agent 浏览器插件开发中。", 5),
    mk("s6", "浏览器 Agent 架构文章", "https://blog.example.com/browser-agent",
      "一篇讲浏览器 Native Agent 与 MCP 的博客文章，收藏待读。", 200),
    mk("s7", "视频 · 黑客松往期路演", "https://video.example.com/roadshow",
      "视频回放：往期黑客松项目路演。", 80),
  ];
  collected = [{ ...sessions[1], collectedAt: Date.now() - DAY }];
  enrichAll();
}
function deadlineDays(d) { return d ? Math.floor((new Date(d + "T23:59:59") - Date.now()) / DAY) : -999; }
function enrichAll() {
  for (const s of sessions) {
    const duplicate = sessions.some((o) => o.id !== s.id && o.url === s.url && !o.archived);
    const [verdict, reason] = core.close_verdict(s.intent, deadlineDays(s.deadline),
      Math.floor((Date.now() - s.openedAt) / 3600000), duplicate,
      collected.some((c) => c.url === s.url), Boolean(s.formUnsubmitted), Boolean(s.pinned)).split("|");
    s.verdict = verdict; s.verdictReason = reason; s.duplicate = duplicate;
    s.state = core.session_state(verdict, Boolean(s.archived), Boolean(s.done));
  }
}
async function load() {
  if (inExtension) {
    const res = await chrome.runtime.sendMessage({ type: "list" }).catch(() => null);
    if (res?.sessions?.length) { sessions = res.sessions; collected = res.collected || []; enrichAll(); render(); return; }
  }
  seed(); render();
}
const stateLabel = { active: "进行中", pending: "待处理", closable: "可关闭", archived: "已归档", done: "已完成" };
function visible() {
  if (filter === "collected") return collected;
  if (filter === "all") return sessions.filter((s) => !s.archived);
  return sessions.filter((s) => s.state === filter);
}
function render() {
  enrichAll();
  const live = sessions.filter((s) => !s.archived);
  $("#stats").innerHTML = [
    [live.length, "个 session"], [live.filter((s) => s.state === "closable").length, "可关闭"],
    [live.filter((s) => s.deadline && deadlineDays(s.deadline) >= 0).length, "带截止"],
    [collected.length, "已收集"],
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
  const items = visible();
  $("#empty").hidden = items.length > 0;
  $("#list").innerHTML = items.map((s) => `
    <article class="card" data-id="${s.id}">
      <h3 data-act="detail">${escapeHtml(s.title)}</h3>
      <div class="meta">
        <span class="pill ${s.state}">${stateLabel[s.state] || s.state}</span>
        <span class="pill">${escapeHtml(s.intentLabel)}</span>
        ${s.deadline ? `<span class="pill deadline">截止 ${s.deadline} · ${core.deadline_label(deadlineDays(s.deadline))}</span>` : ""}
        ${(s.tags || "").split(",").filter(Boolean).map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
      </div>
      <p class="summary">${escapeHtml(s.summary)}</p>
      <p class="reason ${s.verdict}">${s.verdict === "close" ? "可以关：" : s.verdict === "confirm" ? "先确认：" : "别关："}${escapeHtml(s.verdictReason || "")}</p>
      <div class="actions">
        <button data-act="detail">和 agent 聊</button>
        <button data-act="focus">打开</button>
        <button data-act="collect">收集</button>
        <button data-act="done">标记完成</button>
        <button data-act="close">${s.verdict === "close" ? "关闭并存摘要" : "归档"}</button>
      </div>
    </article>`).join("");
}
const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Harness: perceive -> plan -> confirm -> act -> observe, each step visible.
async function runHarness(command, actFn) {
  stopped = false;
  const steps = core.plan_action(command).split(">");
  $("#harness").hidden = false;
  $("#steps").innerHTML = steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
  const lis = [...$("#steps").children];
  for (let i = 0; i < steps.length; i++) {
    if (stopped) { lis[i].textContent += "（已停止，你已接管）"; return false; }
    lis[i].className = "doing";
    await sleep(420);
    if (steps[i].startsWith("act") && actFn) await actFn();
    lis[i].className = "done";
  }
  return true;
}
$("#btn-stop").onclick = () => { stopped = true; };

function confirmModal(title, bodyHtml) {
  return new Promise((resolve) => {
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = bodyHtml;
    $("#modal").hidden = false;
    $("#modal-ok").onclick = () => { $("#modal").hidden = true; resolve(true); };
    $("#modal-cancel").onclick = () => { $("#modal").hidden = true; resolve(false); };
  });
}

$("#btn-clean").onclick = async () => {
  enrichAll();
  const closable = sessions.filter((s) => !s.archived && s.verdict === "close");
  const keep = sessions.filter((s) => !s.archived && s.verdict !== "close");
  if (!closable.length) { alert("现在没有可安全关闭的标签。"); return; }
  const ok = await confirmModal("一键清理",
    `<p>将关闭 <b>${closable.length}</b> 个标签，关闭前自动把摘要存进收集箱：</p><ul>${
      closable.map((s) => `<li>${escapeHtml(s.title)}<br><span class="muted">${escapeHtml(s.verdictReason)}</span></li>`).join("")}</ul>
     <p>保留 ${keep.length} 个（含表单未提交/截止临近的重要标签）。</p>`);
  if (!ok) return;
  await runHarness("清理标签", async () => {
    for (const s of closable) await closeSession(s);
  });
  render();
};
async function closeSession(s) {
  if (!collected.some((c) => c.url === s.url)) collected.unshift({ ...s, collectedAt: Date.now() });
  s.archived = true;
  if (inExtension) await chrome.runtime.sendMessage({ type: "close", id: s.id }).catch(() => {});
}
$("#list").onclick = async (e) => {
  const btn = e.target.closest("[data-act]"); if (!btn) return;
  const id = e.target.closest(".card")?.dataset.id;
  const s = sessions.find((x) => x.id === id) || collected.find((x) => x.id === id);
  if (!s) return;
  const act = btn.dataset.act;
  if (act === "detail") openDetail(s);
  if (act === "focus") {
    if (inExtension) chrome.runtime.sendMessage({ type: "focus", id: s.id });
    else window.open(s.url, "_blank");
  }
  if (act === "collect") await runHarness("收集这个页面", async () => {
    if (!collected.some((c) => c.url === s.url)) collected.unshift({ ...s, collectedAt: Date.now() });
    if (inExtension) await chrome.runtime.sendMessage({ type: "collect", id: s.id }).catch(() => {});
    render();
  });
  if (act === "done") { s.done = true; if (inExtension) chrome.runtime.sendMessage({ type: "done", id: s.id }); render(); }
  if (act === "close") {
    if (s.verdict !== "close") {
      const ok = await confirmModal("这个标签建议保留",
        `<p>${escapeHtml(s.verdictReason)}。确定要归档吗？摘要会先存进收集箱。</p>`);
      if (!ok) return;
    }
    await closeSession(s); render();
  }
};
$("#filters").onclick = (e) => {
  const b = e.target.closest("[data-f]"); if (!b) return;
  filter = b.dataset.f;
  [...$("#filters").children].forEach((x) => x.classList.toggle("on", x === b));
  render();
};
async function doSearch() {
  const q = $("#search").value.trim(); if (!q) return;
  await runHarness("找 " + q, null);
  const pool = [...sessions, ...collected];
  const ranked = pool.map((s) => ({ s, score: core.score_search(q, s.title, s.summary, s.tags || "", s.intent) }))
    .filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  if (!ranked.length) { alert("没找到相关的 session。换个说法试试，比如「报名」或「黑客松」。"); return; }
  openDetail(ranked[0].s, `你找的应该是这个（相关度 ${ranked[0].score}）：`);
}
$("#btn-search").onclick = doSearch;
$("#search").onkeydown = (e) => { if (e.key === "Enter") doSearch(); };

function openDetail(s, intro = "") {
  currentId = s.id;
  const d = $("#detail"); d.hidden = false;
  d.innerHTML = `<h3 style="margin:0">${escapeHtml(s.title)}</h3>
    <p class="muted small">${escapeHtml(s.url)}</p>
    <p>${escapeHtml(s.summary)}</p>
    <p class="reason ${s.verdict}">${escapeHtml(s.verdictReason || "")}</p>
    <div class="chat" id="chat">${intro ? `<div class="msg agent">${escapeHtml(intro)}</div>` : ""}
      <div class="msg agent">这是${escapeHtml(s.intentLabel)}类 session。问我它为什么开着、能不能关，或让我收集它。</div></div>
    <div class="askrow"><input id="ask" placeholder="问 agent…"><button id="btn-ask" class="primary">发送</button></div>`;
  d.scrollIntoView({ behavior: "smooth" });
  const ask = async () => {
    const q = $("#ask").value.trim(); if (!q) return;
    $("#chat").insertAdjacentHTML("beforeend", `<div class="msg me">${escapeHtml(q)}</div>`);
    $("#ask").value = "";
    const answer = await agentAnswer(q, s);
    $("#chat").insertAdjacentHTML("beforeend", `<div class="msg agent">${escapeHtml(answer)}</div>`);
    $("#chat").scrollTop = 1e9;
  };
  $("#btn-ask").onclick = ask;
  $("#ask").onkeydown = (e) => { if (e.key === "Enter") ask(); };
}
async function agentAnswer(q, s) {
  const url = localStorage.getItem("llm-url"), key = localStorage.getItem("llm-key"),
    model = localStorage.getItem("llm-model") || "gpt-4o-mini";
  if (url && key) {
    try {
      const res = await fetch(url.replace(/\/$/, "") + "/chat/completions", {
        method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + key },
        body: JSON.stringify({ model, messages: [
          { role: "system", content: "你是浏览器 agent，基于这个网页 session 回答，简洁中文。" },
          { role: "user", content: `页面：${s.title}\n摘要：${s.summary}\n意图：${s.intentLabel}\n截止：${s.deadline || "无"}\n问题：${q}` }] }),
      });
      const data = await res.json();
      return data.choices?.[0]?.message?.content || "LLM 无返回，已回退规则版。";
    } catch { /* fall through to rules */ }
  }
  return core.answer_about(q, s.title, s.summary, s.intent, s.deadline || "", s.verdictReason || "");
}
$("#btn-export").onclick = () => {
  const md = "# moon-session 收集箱\n\n" + collected.map((s) =>
    core.markdown_block(s.title, s.url, s.summary, s.intent, s.deadline || "", s.tags || "")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
  a.download = "moon-session-collected.md"; a.click();
};
$("#btn-save-llm").onclick = () => {
  localStorage.setItem("llm-url", $("#llm-url").value.trim());
  localStorage.setItem("llm-key", $("#llm-key").value.trim());
  localStorage.setItem("llm-model", $("#llm-model").value.trim());
  alert("已保存（只存在本地）。");
};
load();
