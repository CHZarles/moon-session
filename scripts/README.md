# scripts

| 脚本 | 用途 |
|---|---|
| `build.sh` | `moon check` + `moon test` + `moon build --target js --release`，把核心产物复制到 `extension/core.js`，并校验扩展与桥接 JS 语法、manifest JSON。改完 `core/core.mbt` 后必须跑它，扩展跑的才是新核心。 |
| `mcp-demo.mjs` | 桌面 agent 经 MCP 调用 moon-session 的演示客户端。先启动桥接 `node bridge/server.mjs`，再跑 `node scripts/mcp-demo.mjs`：依次 initialize、tools/list、list_sessions、search「报名」、尝试关闭表单未提交标签（应被拒绝）、关闭已过期标签（应成功）、collect_page 收集新页面。 |

前置：MoonBit 工具链在 `~/.moon/bin`（`build.sh` 会自动加 PATH）、Node ≥ 18。
