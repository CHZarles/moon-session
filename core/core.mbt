///| moon-session core: all business logic lives here, compiled to JS for the

///| browser extension and reused by the MCP bridge demo. JS glue only does

///| chrome.* APIs, DOM access and rendering.

///|
fn any_of(s : String, needles : Array[String]) -> Bool {
  for n in needles {
    if s.contains(n) {
      return true
    }
  }
  false
}

///|
fn lower(s : String) -> String {
  s.to_lower()
}

///|
/// Intent classification (rule-based, no LLM key required).
pub fn classify_intent(title : String, url : String, text : String) -> String {
  let s = lower(title + " " + url + " " + text)
  if any_of(s, [
      "报名", "申报", "申请表", "signup", "sign-up", "register", "apply",
      "form", "飞书表单",
    ]) {
    "signup"
  } else if any_of(s, [
      "截止", "deadline", "活动", "黑客松", "hackathon", "比赛", "contest",
      "event",
    ]) {
    "event"
  } else if any_of(s, [
      "购物车", "购买", "下单", "价格", "优惠", "checkout", "cart", "buy",
      "shop", "taobao", "jd.com",
    ]) {
    "shopping"
  } else if any_of(s, [
      "文档", "教程", "指南", "docs", "documentation", "tutorial", "guide",
      "manual", "api reference",
    ]) {
    "reference"
  } else if any_of(s, [
      "github", "代码", "仓库", "issue", "pull request", "stackoverflow",
    ]) {
    "dev"
  } else if any_of(s, ["新闻", "news", "博客", "blog", "文章", "article"]) {
    "reading"
  } else if any_of(s, ["视频", "video", "bilibili", "youtube", "直播"]) {
    "media"
  } else {
    "other"
  }
}

///|
pub fn intent_label(intent : String) -> String {
  match intent {
    "signup" => "报名/申报"
    "event" => "活动/比赛"
    "shopping" => "待买"
    "reference" => "资料"
    "dev" => "开发"
    "reading" => "待读"
    "media" => "影音"
    _ => "其他"
  }
}

///| Extract the first date like 2026-12-31 / 2026/12/31 / 12月31日.

///|
/// Returns "YYYY-MM-DD" (year filled from `fallback_year`) or "".
pub fn extract_deadline(text : String, fallback_year : Int32) -> String {
  let nums : Array[Int32] = []
  let mut cur = -1
  for c in text {
    if c >= '0' && c <= '9' {
      let d = c.to_int() - '0'.to_int()
      if cur < 0 {
        cur = d
      } else {
        cur = cur * 10 + d
      }
    } else if cur >= 0 {
      nums.push(cur)
      cur = -1
    }
  }
  if cur >= 0 {
    nums.push(cur)
  }
  // YYYY M D triple
  let mut i = 0
  while i + 2 < nums.length() {
    let y = nums[i]
    let m = nums[i + 1]
    let d = nums[i + 2]
    if y >= 2020 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31 {
      return pad4(y) + "-" + pad2(m) + "-" + pad2(d)
    }
    i = i + 1
  }
  // M D pair near a deadline keyword
  if any_of(text, ["截止", "deadline", "Deadline", "月", "报名", "活动"]) {
    let mut j = 0
    while j + 1 < nums.length() {
      let m = nums[j]
      let d = nums[j + 1]
      if m >= 1 && m <= 12 && d >= 1 && d <= 31 && nums[j] < 100 {
        return pad4(fallback_year) + "-" + pad2(m) + "-" + pad2(d)
      }
      j = j + 1
    }
  }
  ""
}

///|
fn pad2(n : Int32) -> String {
  if n < 10 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
fn pad4(n : Int32) -> String {
  n.to_string()
}

///|
/// One-sentence rule summary: first meaningful sentence, capped.
pub fn summarize(title : String, text : String) -> String {
  let mut out = ""
  for c in text {
    if c == '。' || c == '.' || c == '\n' {
      if out.length() >= 12 {
        break
      }
    }
    if c != '\n' && c != '\r' && c != '\t' {
      out = out + c.to_string()
    }
    if out.length() >= 90 {
      break
    }
  }
  if out.length() < 8 {
    if title.length() > 0 {
      title
    } else {
      "暂无摘要"
    }
  } else {
    out
  }
}

///|
/// Comma-separated tags.
pub fn tags_for(title : String, url : String, text : String) -> String {
  let s = lower(title + " " + url + " " + text)
  let tags : Array[String] = []
  let pairs : Array[(String, String)] = [
    ("黑客松", "黑客松"),
    ("hackathon", "黑客松"),
    ("moonbit", "MoonBit"),
    ("github", "GitHub"),
    ("报名", "报名"),
    ("截止", "有截止"),
    ("优惠", "优惠"),
    ("文档", "文档"),
    ("教程", "教程"),
    ("agent", "Agent"),
    ("mcp", "MCP"),
    ("浏览器", "浏览器"),
    ("linux", "Linux"),
    ("视频", "视频"),
  ]
  for p in pairs {
    if s.contains(p.0) && !tags.contains(p.1) {
      tags.push(p.1)
    }
  }
  let mut out = ""
  for i, t in tags {
    if i > 0 {
      out = out + ","
    }
    out = out + t
  }
  out
}

///| Close verdict. Returns "close|reason" / "keep|reason" / "confirm|reason".

///|
/// deadline_days: days until deadline, -999 = no deadline, negative = past.
pub fn close_verdict(
  intent : String,
  deadline_days : Int32,
  age_hours : Int32,
  duplicate : Bool,
  collected : Bool,
  form_unsubmitted : Bool,
  pinned : Bool,
) -> String {
  if pinned {
    return "keep|已固定标签，不自动关闭"
  }
  if form_unsubmitted {
    return "keep|表单未提交，关掉会丢填写进度"
  }
  if deadline_days >= 0 && deadline_days <= 7 {
    return "keep|截止日期临近（" +
      deadline_days.to_string() +
      " 天内），待处理"
  }
  if duplicate {
    return "close|与另一个标签重复打开"
  }
  if deadline_days < 0 && deadline_days > -999 {
    return "close|活动/截止日期已过期"
  }
  if collected && age_hours >= 24 {
    return "close|已收集进收集箱，摘要已保存"
  }
  if age_hours >= 72 && deadline_days == -999 {
    return "close|超过 3 天未访问且无截止日期"
  }
  if intent == "media" && age_hours >= 24 {
    return "close|影音页久未观看"
  }
  if collected {
    return "confirm|已收集，但最近还打开过"
  }
  "keep|可能还在用，先保留"
}

///|
/// Session state from verdict + flags.
pub fn session_state(verdict : String, archived : Bool, done : Bool) -> String {
  if archived {
    "archived"
  } else if done {
    "done"
  } else if verdict == "close" {
    "closable"
  } else if verdict == "confirm" {
    "pending"
  } else {
    "active"
  }
}

///|
/// Search relevance score; higher is better, 0 = no match.
pub fn score_search(
  query : String,
  title : String,
  summary : String,
  tags : String,
  intent : String,
) -> Int32 {
  let q = lower(query)
  if q.length() == 0 {
    return 1
  }
  let mut score = 0
  if lower(title).contains(q) {
    score = score + 50
  }
  if lower(tags).contains(q) {
    score = score + 30
  }
  if lower(summary).contains(q) {
    score = score + 20
  }
  if intent_label(intent).contains(query) {
    score = score + 25
  }
  // per-character fallback for Chinese natural-language queries
  if score == 0 {
    let hay = title + summary + tags
    for c in query {
      if c != ' ' && hay.contains(c.to_string()) {
        score = score + 2
      }
    }
    if score < 6 {
      score = 0
    }
  }
  score
}

///|
/// Safety gate for form fields. Returns block / confirm / allow.
pub fn safety_check(field_type : String, field_name : String) -> String {
  let s = lower(field_type + " " + field_name)
  if any_of(s, [
      "password", "密码", "otp", "验证码", "captcha", "card", "银行卡", "cvv",
      "身份证", "idcard", "id-card",
    ]) {
    "block"
  } else if any_of(s, ["submit", "提交", "pay", "付款", "delete", "删除"]) {
    "confirm"
  } else {
    "allow"
  }
}

///| Harness planner: map a user command to an explicit step plan.

///|
/// Steps are joined with ">" so the UI can render each harness step.
pub fn plan_action(command : String) -> String {
  if any_of(command, ["清理", "关掉", "关闭", "clean"]) {
    "perceive:扫描所有 session>plan:按可关闭规则分类>confirm:重要标签先确认>act:关闭可关闭标签并存摘要>observe:汇报关闭结果"
  } else if any_of(command, ["收集", "收藏", "collect", "保存"]) {
    "perceive:读取当前页面 DOM>plan:生成摘要/标签/意图/截止>act:写入收集箱>observe:确认已保存"
  } else if any_of(command, ["找", "搜", "search", "在哪"]) {
    "perceive:读取收集箱与 session>plan:按相关度排序>act:返回最匹配的 session>observe:等待你选择恢复"
  } else if any_of(command, ["填", "表单", "form"]) {
    "perceive:读取表单字段>plan:逐字段过安全检查>confirm:提交前请你批准>act:填写非敏感字段>observe:停在提交前"
  } else {
    "perceive:读取全部 session>plan:逐个说明为什么开着>observe:给出保留/关闭建议"
  }
}

///|
/// Rule-based answer about one session (no LLM key needed).
pub fn answer_about(
  question : String,
  title : String,
  summary : String,
  intent : String,
  deadline : String,
  verdict_reason : String,
) -> String {
  let mut out = "「" +
    title +
    "」是" +
    intent_label(intent) +
    "类页面。" +
    summary
  if deadline.length() > 0 {
    out = out + " 截止日期：" + deadline + "。"
  }
  if any_of(question, ["关", "删", "清理"]) {
    out = out + " 关于能不能关：" + verdict_reason + "。"
  }
  out
}

///|
pub fn json_escape(s : String) -> String {
  let mut out = ""
  for c in s {
    match c {
      '"' => out = out + "\\\""
      '\\' => out = out + "\\\\"
      '\n' => out = out + "\\n"
      '\r' => out = out + "\\r"
      '\t' => out = out + "\\t"
      _ => out = out + c.to_string()
    }
  }
  out
}

///|
/// One session as a Markdown block for export.
pub fn markdown_block(
  title : String,
  url : String,
  summary : String,
  intent : String,
  deadline : String,
  tags : String,
) -> String {
  let mut out = "## " +
    title +
    "\n\n- 链接：" +
    url +
    "\n- 类型：" +
    intent_label(intent) +
    "\n"
  if deadline.length() > 0 {
    out = out + "- 截止：" + deadline + "\n"
  }
  if tags.length() > 0 {
    out = out + "- 标签：" + tags + "\n"
  }
  out + "\n" + summary + "\n"
}

///|
/// MCP tool catalogue (JSON), served by the local bridge to desktop agents.
pub fn mcp_tool_list() -> String {
  "{\"tools\":[" +
  "{\"name\":\"list_sessions\",\"description\":\"列出浏览器里全部 agent session（标签页）及其状态/意图/截止\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}}," +
  "{\"name\":\"read_session\",\"description\":\"读取一个 session 的摘要、意图、截止与关闭建议\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}}," +
  "{\"name\":\"close_session\",\"description\":\"关闭一个可关闭的 session（重要标签会被拒绝）\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}}," +
  "{\"name\":\"collect_page\",\"description\":\"把一个页面收集进收集箱并生成摘要/标签/意图\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"url\":{\"type\":\"string\"},\"text\":{\"type\":\"string\"}},\"required\":[\"title\",\"url\"]}}," +
  "{\"name\":\"search_sessions\",\"description\":\"用自然语言搜索 session 与收集箱\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"query\":{\"type\":\"string\"}},\"required\":[\"query\"]}}" +
  "]}"
}

///|
/// Route an MCP tool call to an action code; "" = unknown tool.
pub fn mcp_route(tool : String) -> String {
  match tool {
    "list_sessions" => "list"
    "read_session" => "read"
    "close_session" => "close"
    "collect_page" => "collect"
    "search_sessions" => "search"
    _ => ""
  }
}

///|
/// Wrap a tool result payload as MCP content JSON.
pub fn mcp_result(payload : String, is_error : Bool) -> String {
  "{\"content\":[{\"type\":\"text\",\"text\":\"" +
  json_escape(payload) +
  "\"}],\"isError\":" +
  (if is_error { "true" } else { "false" }) +
  "}"
}

///|
/// Human-readable deadline urgency for the side panel.
/// deadline_days: -999 = no deadline, negative = past.
pub fn deadline_label(deadline_days : Int32) -> String {
  if deadline_days == -999 {
    "无截止"
  } else if deadline_days < 0 {
    "已过期 " + (-deadline_days).to_string() + " 天"
  } else if deadline_days == 0 {
    "今天截止"
  } else if deadline_days <= 3 {
    "还剩 " + deadline_days.to_string() + " 天 · 紧急"
  } else if deadline_days <= 7 {
    "还剩 " + deadline_days.to_string() + " 天 · 临近"
  } else {
    "还剩 " + deadline_days.to_string() + " 天"
  }
}
