///|
test "intent classification" {
  assert_eq(
    classify_intent(
      "MoonBit 黑客松项目申报", "https://example.com/form", "请填写报名表",
    ),
    "signup",
  )
  assert_eq(
    classify_intent("购物车", "https://jd.com/cart", "优惠价格"),
    "shopping",
  )
  assert_eq(
    classify_intent(
      "MoonBit 文档", "https://docs.example.com", "教程指南",
    ),
    "reference",
  )
}

///|
test "deadline extraction" {
  assert_eq(
    extract_deadline("报名截止 2026-12-31 24:00", 2026),
    "2026-12-31",
  )
  assert_eq(extract_deadline("截止日期 12月31日", 2026), "2026-12-31")
  assert_eq(extract_deadline("没有日期的页面", 2026), "")
}

///|
test "close verdict protects important tabs" {
  assert_true(
    close_verdict("signup", 3, 100, false, false, true, false).contains("keep"),
  )
  assert_true(
    close_verdict("event", 2, 100, false, false, false, false).contains("keep"),
  )
  assert_true(
    close_verdict("reading", -999, 100, true, false, false, false).contains(
      "close",
    ),
  )
  assert_true(
    close_verdict("event", -5, 10, false, false, false, false).contains("close"),
  )
  assert_true(
    close_verdict("reference", -999, 100, false, true, false, false).contains(
      "close",
    ),
  )
}

///|
test "search scoring" {
  assert_true(
    score_search(
      "黑客松", "MoonBit 黑客松申报", "报名截止", "黑客松", "signup",
    ) >
    0,
  )
  assert_eq(
    score_search("不存在的词xyz", "标题", "摘要", "", "other"),
    0,
  )
}

///|
test "safety gate" {
  assert_eq(safety_check("password", "pwd"), "block")
  assert_eq(safety_check("text", "身份证号码"), "block")
  assert_eq(safety_check("submit", "提交报名"), "confirm")
  assert_eq(safety_check("text", "项目名称"), "allow")
}

///|
test "harness plan and mcp" {
  assert_true(plan_action("清理一下标签").contains("confirm"))
  assert_eq(mcp_route("list_sessions"), "list")
  assert_eq(mcp_route("nope"), "")
  assert_true(mcp_tool_list().contains("search_sessions"))
  assert_true(mcp_result("ok", false).contains("\"isError\":false"))
}

///|
test "summary tags markdown" {
  assert_true(
    summarize(
      "标题", "这是一个足够长的页面正文句子，用于生成摘要。后面还有内容。",
    ).length() >=
    12,
  )
  assert_true(tags_for("MoonBit 黑客松", "", "").contains("MoonBit"))
  assert_true(
    markdown_block("T", "https://x", "S", "signup", "2026-12-31", "报名").contains(
      "截止",
    ),
  )
}

///|
test "intent edge cases" {
  assert_eq(classify_intent("Bilibili 视频", "https://bilibili.com/v", ""), "media")
  assert_eq(classify_intent("GitHub issue", "https://github.com/x/y", ""), "dev")
  assert_eq(classify_intent("随机页面", "https://example.com", "hello"), "other")
  assert_eq(intent_label("unknown"), "其他")
}

///|
test "deadline formats and invalid dates" {
  assert_eq(extract_deadline("截止 2026/12/31", 2026), "2026-12-31")
  assert_eq(extract_deadline("活动 2027-01-05 开始", 2026), "2027-01-05")
  assert_eq(extract_deadline("编号 12345 无日期", 2026), "")
}

///|
test "safety gate sensitive fields" {
  assert_eq(safety_check("text", "otp code"), "block")
  assert_eq(safety_check("text", "银行卡号"), "block")
  assert_eq(safety_check("button", "付款"), "confirm")
  assert_eq(safety_check("text", "邮箱"), "allow")
}

///|
test "deadline label and session state" {
  assert_eq(deadline_label(-999), "无截止")
  assert_eq(deadline_label(0), "今天截止")
  assert_true(deadline_label(2).contains("紧急"))
  assert_true(deadline_label(-5).contains("已过期"))
  assert_eq(session_state("close", false, false), "closable")
  assert_eq(session_state("keep", true, false), "archived")
  assert_eq(session_state("keep", false, true), "done")
}

///|
test "search answer and json escape" {
  assert_true(score_search("", "标题", "摘要", "", "other") > 0)
  assert_true(
    score_search("报名", "无关标题", "无关摘要", "", "signup") > 0,
  )
  assert_true(
    answer_about("能关吗", "申报表", "摘要。", "signup", "2026-12-31", "表单未提交")
    .contains("截止日期"),
  )
  assert_eq(json_escape("a\"b\nc"), "a\\\"b\\nc")
  assert_true(plan_action("帮我找报名页").contains("排序"))
  assert_true(plan_action("填一下表单").contains("安全检查"))
}
