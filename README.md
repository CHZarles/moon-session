# moon-session · 浏览器 Native Agent

> 把打开浏览器标签页，变成打开 agent session。

你经常打开一堆网页，过很久就忘了为什么开。moon-session 住在浏览器里：
每个标签页出生即绑一个 agent session，agent 记得它为什么开着、带不带截止、
能不能关；侧边栏就是 session 列表，像 Codex 的会话栏。桌面 agent 还能通过
MCP 直接调用这些浏览器 session。

## 解决什么问题

1. **网页开一堆，过久就忘**：每个 session 有摘要、意图（报名/资料/待买…）、
   截止日期和状态（进行中/待处理/可关闭/已归档）。忘了就问 agent：
   「我上次看的那个报名在哪？」
2. **不知道哪些能关**：一键清理只关安全的——重复打开、已过期、已收集、
   久未访问且无截止；表单未提交、截止临近的明确标出「别关」并说明理由，
   关闭前自动把摘要存进收集箱。
3. **桌面 agent 进不了浏览器**：本地桥接把浏览器能力通过 MCP 暴露给
   Codex / Claude Code 等桌面 agent：`list_sessions`、`read_session`、
   `close_session`、`collect_page`、`search_sessions`。重要标签连桌面
   agent 也关不掉——安全边界在核心层。

## 为什么比装了 computer use 的 agent 更有用

| | computer use agent | moon-session |
|---|---|---|
| 看页面 | 截图认像素，靠猜 | 直接读 DOM，精确到元素 |
| 视野 | 只有当前屏幕 | 全部标签、历史、收集箱 |
| 成本 | 每步调视觉模型 | 本地规则计算，毫秒级 |
| 记忆 | 任务结束就忘 | 常驻浏览器，记得每个网页为什么开 |
| 主动性 | 你喊它才动 | 主动提醒截止与可关闭标签 |
| 隐私 | 屏幕截图发云端 | 数据只存本地 |

## 架构

```
┌─ Chrome 扩展 ─────────────────────────────┐
│  background: 标签生命周期 → session 对象     │
│  content:    DOM 感知（不读敏感字段值）     │
│  side panel: session 列表 + agent 对话     │
│        │ 全部业务逻辑                      │
│  core.js ← MoonBit 编译 (core/core.mbt)   │
└──────────────┬────────────────────────────┘
               │ HTTP 同步状态 / 拉取命令
┌─ 本地桥接 bridge/server.mjs ──────────────┐
│  MCP (JSON-RPC) POST /mcp                 │
│  工具目录/路由/结果包装同样来自 MoonBit 核心 │
└──────────────┬────────────────────────────┘
        桌面 agent (Codex / Claude Code …)
```

**MoonBit 占比与边界**：意图分类、截止提取、摘要、标签、可关闭判断、
session 状态机、检索排序、安全检查、harness 规划、Markdown 导出、
MCP 工具协议——全部在 `core/core.mbt`（约 380 行）并有测试覆盖，
`moon build --target js` 编译为 `extension/core.js`，扩展与桥接共用同一份。
JS 胶水只做 chrome.* API、DOM 读取、渲染与 HTTP。

**Agent harness**：感知（DOM/标签状态）→ 规划 → 确认 → 动作 → 观察，
每步在侧边栏可见，可随时停止接管。密码/验证码/支付/身份证字段硬拦截；
提交表单、关闭重要标签前必须确认；agent 永不自动提交表单。

**无 LLM Key 也能完整演示**：规则版 agent 兜底全部功能；可选在设置里填
OpenAI 兼容接口自备 Key，获得自然语言回答（Key 只存本地）。

## 安装与运行

前置：MoonBit 工具链、Node ≥ 18、Chrome/Edge。

```bash
bash scripts/build.sh          # moon check + test + build，产物进 extension/
```

1. Chrome 打开 `chrome://extensions`，开启开发者模式，
   「加载已解压的扩展程序」选择 `extension/` 目录。
2. 打开几个网页，点工具栏图标打开侧边栏，看 session 列表。
   （也可以直接用浏览器打开 `extension/sidepanel.html` 看内置示例数据演示。）
3. 启动 MCP 桥接，桌面 agent 即可调用：

```bash
node bridge/server.mjs         # http://127.0.0.1:8795/mcp
node scripts/mcp-demo.mjs      # 演示：列 session、搜索、拒绝关重要标签、关闭过期标签、收集
```

桥接未连扩展时使用内置示例 session，保证开箱可演示；扩展连上后自动同步真实标签状态。

## 演示流程

1. 开一堆网页（报名表、文档、活动页、重复页…）。
2. 打开侧边栏：agent 逐个讲清每个 session 为什么开着、哪个带截止、哪个别关。
3. 点「一键清理」：确认清单 → harness 逐步执行 → 只关可关的，摘要自动入收集箱。
4. 搜索「报名」：agent 找回报名 session 并打开对话。
5. 终端跑 `node scripts/mcp-demo.mjs`：桌面 agent 经 MCP 列出 session，
   试图关表单未提交的标签被拒绝，关闭过期活动页成功。

## 测试

```bash
export PATH="$HOME/.moon/bin:$PATH"
moon check --target js
moon test --target js     # 7 个测试：意图/截止/关闭判断/检索/安全/harness/MCP
moon run cmd/main --target js   # 核心逻辑 CLI 演示
```

## 路线图

- **抢链接入口**：桌面小程序注册为系统默认浏览器，所有链接先经 agent 判断
  复用已有 session 还是新建——真正的「打开链接 = 打开/恢复 session」。
- **小电脑 · SSH**：插件内终端面板（已占位），经本地桥接 SSH 到本地机器
  跑命令；当前桥接已支持白名单只读命令演示（`POST /exec-readonly`）。
- **Android 联通**：同一套 session 协议扩到手机端，网页与手机一句话串联。
- **填表 agent**：在安全边界内自动填非敏感字段，停在提交前等批准。

## 常见问题

- **不用改浏览器内核吗？** 不用。标签枚举、DOM 读取、关标签、侧边栏、
  本地存储、与本地程序通信，Chrome 扩展 API 全有；抢系统默认浏览器入口
  是路线图里的桌面小程序，不在本期范围。
- **没有 LLM Key 能用吗？** 能。摘要、意图、截止、关闭判断、检索都是
  MoonBit 核心里的规则计算；填了自备 Key 只是多一层自然语言回答。
- **数据去哪了？** 只存浏览器本地存储；MCP 桥接只监听 127.0.0.1。
  密码/验证码/支付/身份证字段在核心层硬拦截，agent 不读、不填、不提交。
- **桌面 agent 能乱关我的标签吗？** 不能。`close_session` 走同一套
  可关闭判断，表单未提交、截止临近、已固定的标签会被拒绝并说明理由。

## 许可证

MIT，见 [LICENSE](LICENSE)。

## 捕获默认浏览器打开

两层捕获，链接进来先变 session、不是裸 tab：

1. **扩展层**：外部应用在 Chrome 里新开的标签（无 opener）会被捕获，登记为 session 并跳到 session 页（`extension/session.html`），侧边栏自动打开。`captureExternal` 开关存于扩展 storage，默认开。
2. **系统层**：`native/macos-opener/` 是 macOS 默认浏览器替身 App。运行 `build.sh` 后在系统设置里把它设为默认网页浏览器，之后任何 App 里点的 http/https 链接先到它，它 POST 到 bridge `/open-session`，扩展轮询后打开 session 页；bridge 不在线时回退用 Chrome 打开原链接，不丢链接。
