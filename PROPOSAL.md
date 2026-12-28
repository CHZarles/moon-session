# moon-session 项目申报书

**仓库**：https://github.com/CHZarles/moon-session

## 项目简介

moon-session 是一个浏览器 Native Agent：把打开浏览器标签页，变成打开
agent session。每个标签页出生即绑定一个 session，agent 记得它为什么开着、
带不带截止日期、能不能关；侧边栏就是 session 列表，像 Codex 的会话栏。
核心逻辑用 MoonBit 编写，编译为 JS 运行在 Chrome 扩展中，并通过本地
MCP 桥接把浏览器能力暴露给桌面 agent。

## 预期使用场景

- 日常浏览开了一堆网页，过几天忘了为什么开：打开侧边栏，agent 逐个
  说明每个 session 的目的、截止与状态，忘了就用自然语言搜索找回。
- 标签页堆积不敢关：点「一键清理」，agent 只关重复打开、已过期、
  已收集、久未访问且无截止的标签；表单未提交、截止临近的明确标出
  「别关」并说明理由，关闭前自动把摘要存进收集箱。
- 桌面 agent（Codex / Claude Code 等）需要操作网页时：经 MCP 调用
  `list_sessions`、`read_session`、`close_session`、`collect_page`、
  `search_sessions`，精确读 DOM 而不是靠截图猜；重要标签连桌面
  agent 也关不掉，安全边界在核心层。

## 核心功能

1. **Session 化标签页**：监听标签生命周期建 session，含摘要、意图
   （报名/资料/待买/开发…）、截止日期、状态与关闭建议。
2. **收集器**：任意页面一键收集，自动生成摘要/标签/意图/截止，
   自然语言搜索找回，可导出 Markdown。
3. **Agent harness**：感知 → 规划 → 确认 → 动作 → 观察，每步在
   侧边栏可见，可随时停止接管；密码/验证码/支付/身份证字段硬拦截，
   提交表单与关闭重要标签前必须确认。
4. **MCP 桥接**：本地桥接进程把浏览器 session 暴露给桌面 agent。
5. **无 Key 可演示**：规则版 agent 兜底全部功能，可选自备
   OpenAI 兼容接口 Key 获得自然语言回答，数据只存本地。

## 原创 / 移植说明

原创项目，非移植。MoonBit 核心（`core/core.mbt`，意图分类、截止提取、
可关闭判断、session 状态机、检索排序、安全检查、harness 规划、
MCP 工具协议，含单元测试）+ Chrome MV3 扩展（JS 胶水只做
chrome.* API、DOM 读取与渲染）+ 本地 MCP 桥接，均为本期新写。
后续路线：注册系统默认浏览器抢链接入口、插件内 SSH 小电脑终端、
Android 端联通同一套 session 协议。
