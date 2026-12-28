# Contributing

欢迎 issue 与 PR。项目结构：

- `core/core.mbt` — 全部业务逻辑（MoonBit），改逻辑先改这里并补测试。
- `extension/` — Chrome MV3 扩展，JS 只做 chrome.* API、DOM 与渲染。
- `bridge/server.mjs` — 本地 MCP 桥接。
- `scripts/` — 构建与演示脚本。

## 开发流程

```bash
export PATH="$HOME/.moon/bin:$PATH"
moon check --target js
moon test --target js        # 核心测试必须全过
bash scripts/build.sh        # 编译核心进 extension/core.js 并校验
```

1. 核心逻辑改动必须带 `core/core_test.mbt` 测试用例。
2. 不要把业务规则写进 JS 胶水；新规则进 MoonBit 核心并导出到 `core/moon.pkg`。
3. 安全边界不可放松：密码/验证码/支付/身份证字段硬拦截，agent 永不自动提交表单。
4. 提交信息用 `feat:` / `fix:` / `test:` / `docs:` 前缀，一次提交只做一件事。
