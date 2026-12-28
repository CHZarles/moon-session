#!/usr/bin/env node
// Demo: a desktop agent talking to moon-session over MCP.
const URL_ = "http://127.0.0.1:8795/mcp";
let id = 0;
async function rpc(method, params) {
  const res = await fetch(URL_, { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }) });
  return (await res.json()).result;
}
const text = (r) => r.content[0].text;
console.log("== initialize ==");
console.log(JSON.stringify(await rpc("initialize", {})));
console.log("\n== tools/list ==");
console.log((await rpc("tools/list", {})).tools.map((t) => "- " + t.name).join("\n"));
console.log("\n== list_sessions ==");
const list = JSON.parse(text(await rpc("tools/call", { name: "list_sessions", arguments: {} })));
for (const s of list.sessions)
  console.log(`[${s.state}] ${s.title} · ${s.intentLabel}${s.deadline ? " · 截止 " + s.deadline : ""} · ${s.verdictReason}`);
console.log("\n== search_sessions「报名」 ==");
console.log(text(await rpc("tools/call", { name: "search_sessions", arguments: { query: "报名" } })));
console.log("\n== close_session s1（表单未提交，应被拒绝） ==");
console.log(text(await rpc("tools/call", { name: "close_session", arguments: { id: "s1" } })));
console.log("\n== close_session s3（已过期，应关闭） ==");
console.log(text(await rpc("tools/call", { name: "close_session", arguments: { id: "s3" } })));
console.log("\n== collect_page ==");
console.log(text(await rpc("tools/call", { name: "collect_page", arguments: {
  title: "MoonBit 黑客松赛制", url: "https://example.com/rules",
  text: "黑客松赛制说明，项目提交截止 2026-12-31。" } })));
