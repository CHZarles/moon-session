///|
/// CLI demo of the MoonBit core (same code the extension runs).
fn main {
  let title = "2026 MoonBit 黑客松项目申报"
  let text = "用 MoonBit 做一个解决真实问题的开源项目。报名截止 2026-12-31 24:00。"
  let intent = @core.classify_intent(title, "https://example.com/form", text)
  println("intent: " + intent + " (" + @core.intent_label(intent) + ")")
  println("deadline: " + @core.extract_deadline(text, 2026))
  println("summary: " + @core.summarize(title, text))
  println("tags: " + @core.tags_for(title, "", text))
  println(
    "verdict: " + @core.close_verdict(intent, 3, 100, false, false, true, false),
  )
  println("plan: " + @core.plan_action("清理一下标签"))
  println("mcp tools: " + @core.mcp_tool_list())
}
