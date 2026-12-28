#!/usr/bin/env node
// Local bridge: exposes browser sessions to desktop agents over MCP (HTTP
// JSON-RPC transport) and syncs state with the Chrome extension.
// Tool catalogue / routing / result wrapping come from the MoonBit core.
import { createServer } from "node:http";
import { execFile } from "node:child_process";
import * as core from "../extension/core.js";

const PORT = 8795;
const DAY = 86400000;
const iso = (d) => new Date(Date.now() + d * DAY).toISOString().slice(0, 10);

function seedSessions() {
  const mk = (id, title, url, text, ageH, extra = {}) => {
    const intent = core.classify_intent(title, url, text);
    return { id, title, url, intent, intentLabel: core.intent_label(intent),
      summary: core.summarize(title, text),
      deadline: core.extract_deadline(text + title, new Date().getFullYear()),
      tags: core.tags_for(title, url, text), openedAt: Date.now() - ageH * 3600000,
      archived: false, ...extra };
  };
  return [
    mk("s1", "2026 MoonBit 黑客松项目申报", "https://example.com/moonbit-form",
      `用 MoonBit 做开源项目，报名截止 ${iso(3)} 24:00。`, 30, { formUnsubmitted: true }),
    mk("s2", "MoonBit 语言文档", "https://docs.example.com/moonbit", "MoonBit 文档教程指南。", 96),
    mk("s3", "春季优惠活动页", "https://shop.example.com/sale", `优惠活动截止 ${iso(-5)}。`, 120),
  ];
}
let state = { sessions: seedSessions(), collected: [], source: "demo-seed" };
let commands = [];

function enrich(s) {
  const duplicate = state.sessions.some((o) => o.id !== s.id && o.url === s.url && !o.archived);
  const dd = s.deadline ? Math.floor((new Date(s.deadline + "T23:59:59") - Date.now()) / DAY) : -999;
  const [verdict, reason] = core.close_verdict(s.intent, dd,
    Math.floor((Date.now() - s.openedAt) / 3600000), duplicate,
    state.collected.some((c) => c.url === s.url), Boolean(s.formUnsubmitted), Boolean(s.pinned)).split("|");
  return { ...s, verdict, verdictReason: reason,
    state: core.session_state(verdict, Boolean(s.archived), Boolean(s.done)) };
}
const live = () => state.sessions.filter((s) => !s.archived).map(enrich);

function callTool(name, args = {}) {
  const action = core.mcp_route(name);
  if (!action) return core.mcp_result(`未知工具：${name}`, true);
  if (action === "list") {
    return core.mcp_result(JSON.stringify({ source: state.source, sessions: live() }, null, 2), false);
  }
  if (action === "read") {
    const s = live().find((x) => x.id === args.id);
    return s ? core.mcp_result(JSON.stringify(s, null, 2), false)
             : core.mcp_result(`找不到 session ${args.id}`, true);
  }
  if (action === "close") {
    const s = live().find((x) => x.id === args.id);
    if (!s) return core.mcp_result(`找不到 session ${args.id}`, true);
    if (s.verdict !== "close") // safety: desktop agent cannot close important tabs
      return core.mcp_result(`拒绝关闭：${s.verdictReason}`, true);
    state.sessions.find((x) => x.id === s.id).archived = true;
    if (!state.collected.some((c) => c.url === s.url)) state.collected.unshift(s);
    commands.push({ action: "close", id: s.id });
    return core.mcp_result(`已关闭并存摘要：${s.title}（${s.verdictReason}）`, false);
  }
  if (action === "collect") {
    const intent = core.classify_intent(args.title || "", args.url || "", args.text || "");
    const item = { id: "c" + Date.now(), title: args.title, url: args.url, intent,
      intentLabel: core.intent_label(intent), summary: core.summarize(args.title || "", args.text || ""),
      deadline: core.extract_deadline(args.text || "", new Date().getFullYear()),
      tags: core.tags_for(args.title || "", args.url || "", args.text || ""),
      openedAt: Date.now(), archived: false };
    state.collected.unshift(item);
    return core.mcp_result(`已收集：${item.title}（${item.intentLabel}）${item.deadline ? " 截止 " + item.deadline : ""}`, false);
  }
  if (action === "search") {
    const ranked = [...live(), ...state.collected]
      .map((s) => ({ s, score: core.score_search(args.query || "", s.title, s.summary, s.tags || "", s.intent) }))
      .filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
    return core.mcp_result(ranked.length
      ? ranked.map((x) => `[${x.score}] ${x.s.title} — ${x.s.url}`).join("\n")
      : "没找到相关 session", false);
  }
  return core.mcp_result("未实现", true);
}

const server = createServer(async (req, res) => {
  const send = (code, body, type = "application/json") => {
    res.writeHead(code, { "content-type": type, "access-control-allow-origin": "*" });
    res.end(typeof body === "string" ? body : JSON.stringify(body));
  };
  if (req.method === "OPTIONS") return send(204, "");
  let raw = ""; for await (const chunk of req) raw += chunk;
  const body = raw ? JSON.parse(raw) : {};
  if (req.url === "/state" && req.method === "POST") {
    state = { sessions: body.sessions || [], collected: body.collected || [], source: "extension" };
    return send(200, { ok: true });
  }
  if (req.url === "/open-app" && req.method === "POST") {
    commands.push({ action: "open_app" });
    return send(200, { ok: true, queued: commands.length });
  }
  if (req.url === "/open-session" && req.method === "POST") {
    if (body.url) commands.push({ action: "open_session", url: body.url });
    return send(200, { ok: true, queued: commands.length });
  }
  if (req.url === "/chat" && req.method === "POST") {
    // Real chatbot: grounded in the selected sources, via local magpie gateway.
    const sources = (body.sources || []).slice(0, 40)
      .map((x,i)=>`[${i+1}] ${x.title} | ${x.intentLabel||""} | ${x.summary||""} | ${x.url}`).join("\n");
    const history = (body.history || []).slice(-10);
    try {
      const r = await fetch("http://127.0.0.1:3425/v1/chat/completions", {
        method: "POST", headers: {"content-type":"application/json"},
        body: JSON.stringify({
          model: body.model || "mistral-vibe/zai-glm-5-3",
          messages: [
            {role:"system", content:"你是 moon-session，浏览器里的 agent。用户打开的标签页是你的来源（sources），回答要基于来源并用 [n] 标注引用。中文回答，简洁自然，像 chatbot 一样对话。来源如下：\n"+sources},
            ...history,
            {role:"user", content: body.message || ""},
          ],
        }),
      });
      const j = await r.json();
      const text = j.choices?.[0]?.message?.content || "";
      if (!text) return send(502, {error:"empty", detail: JSON.stringify(j).slice(0,300)});
      return send(200, {text});
    } catch (e) { return send(502, {error:String(e)}); }
  }
  if (req.url === "/commands") { const c = commands; commands = []; return send(200, { commands: c }); }
  if (req.url === "/health") return send(200, { ok: true, source: state.source, sessions: live().length });
  if (req.url === "/exec-readonly" && req.method === "POST") {
    // SSH 小电脑演示级：只允许白名单只读命令，无 shell 拼接。
    const allowed = { whoami: ["whoami", []], date: ["date", []], pwd: ["pwd", []] };
    const cmd = allowed[body.command];
    if (!cmd) return send(400, { error: "只允许只读白名单命令：whoami/date/pwd" });
    return execFile(cmd[0], cmd[1], (err, stdout) => send(200, { output: stdout.trim() }));
  }
  if (req.url === "/mcp" && req.method === "POST") {
    const { id, method, params } = body;
    let result;
    if (method === "initialize") result = { protocolVersion: "2024-11-05",
      capabilities: { tools: {} }, serverInfo: { name: "moon-session", version: "0.1.0" } };
    else if (method === "tools/list") result = JSON.parse(core.mcp_tool_list());
    else if (method === "tools/call") result = JSON.parse(callTool(params?.name, params?.arguments));
    else return send(200, { jsonrpc: "2.0", id, error: { code: -32601, message: "method not found" } });
    return send(200, { jsonrpc: "2.0", id, result });
  }
  send(404, { error: "not found" });
});
server.listen(PORT, "127.0.0.1", () =>
  console.log(`moon-session bridge: http://127.0.0.1:${PORT}  MCP endpoint POST /mcp  (source=${state.source})`));
