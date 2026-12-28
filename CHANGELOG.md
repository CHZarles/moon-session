# Changelog

## Unreleased

- 侧边栏截止 pill 显示紧急程度（今天截止/紧急/临近/已过期），由 MoonBit 核心 `deadline_label` 计算。
- 核心测试扩充：意图边界、截止日期格式、安全拦截敏感字段、session 状态机。

## 0.1.0 — 2026-12-28

- MoonBit 核心引擎：意图分类、截止提取、摘要、标签、可关闭判断、session 状态机、检索排序、安全检查、harness 规划、Markdown 导出、MCP 工具协议。
- Chrome MV3 扩展：标签页即 agent session、侧边栏 session 列表、一键清理、收集箱、每 session agent 对话、导航拦截做链接复用提示。
- 本地 MCP 桥接：`list_sessions` / `read_session` / `close_session` / `collect_page` / `search_sessions`，附桌面 agent 演示客户端。
- 无 LLM Key 可完整演示：规则版 agent 兜底，内置示例 session 数据。

## 2026-12-28
- 新增默认浏览器捕获：扩展捕获外部打开的标签并转为 session 页；macOS 原生 opener App 可注册为默认浏览器，经 bridge `/open-session` 打开 session 而非 tab。
