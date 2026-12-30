# Changelog

## [1.0.0] - 2026-12-30

### Added
- **零依赖 MCP Server 打包分发**：使用 `esbuild` 将 `mcp/server.mjs` 编译为单文件零依赖 `mcp/server.bundle.mjs`，Release 插件包开箱即用，无需终端执行 `npm install`。
- **桌面托盘本地设置与运行态诊断窗口**：在 `win32/Program.cs` 新增单实例 `SettingsForm`（WebView2 承载 `/settings.html`），安全注入 `window.__GP_HUB_TOKEN__`（不入 URL 与浏览器历史），复用 `ui/src/composer/settings-panel.js` 作为单一真源，并提供顶部脱敏运行态诊断卡（Hub / CDP 9000 / 桌面宠 DPI / LS 额度桥）。
- **静态路由模块抽离**：从 `hub/state-hub.mjs` 抽离 `hub/static-routes.mjs`，统一维护 `/desktop.html`、`/settings.html`、`/sprites/*` 与 `/mavatar/*` 安全边界。
- **安装器环境预检升级**：`scripts/install.ps1` 增加 `winget install Microsoft.DotNet.DesktopRuntime.8` 提示、覆盖升级前清理旧 `state-hub.mjs` 进程、本地 CDP `9000` 端口探测与交互式快捷方式参数配置指引。

### Changed
- **构建产物瘦身与 Release 净化**：移除默认构建中未被引用的旧版 `ui/app.html`（1.75 MB）；将 `motion-lab.html` 与 `asset-audit.html` 移至 `npm run build:dev-tools`；Release zip 排除 `test/`、`tools/`、`docs/`、`assets/demo/`、`.impeccable/` 等非运行态目录。
- **CI 与测试稳定性加固**：`.github/workflows/ci.yml` 新增 `npm run check:guardrails`、独立 `mcp/server.bundle.mjs` 检查与 `dotnet build win32/GeminiPet.csproj -c Release`；统一放宽集成测试 `waitForHealth` 超时至 `15s`；修复 `scripts/verify-live.mjs` Gate 2 在桌面进程已退出时误报错的问题。
- **合规声明补全**：在 `THIRD_PARTY_NOTICES.md` 与 `README.md` 明确双协议边界（代码 MIT / 角色与派生皮肤及 `.mavatar` 为 CC BY-NC-SA 4.0 非商用 / `fflate` MIT）。

### Fixed
- **PerMonitorV2 高 DPI 桌面气泡裁剪**：修复 `win32/Program.cs` 未按 `GetDpiForWindow` 缩放窗口宽高、动态高度扩展、吸附偏移及 `DpiChanged` / `DisplaySettingsChanged` 重算导致的 `175%` 笔记本屏气泡裁剪问题。

## [0.9.0] - 2026-12-20

### Added & Fixed
- **Plan B 输入框微聊弹窗**：新增独立轻量聊天浮层与 4 层 E2E 运行态门禁。
- **WebP 精灵头饰与真实审批执行**：升级头饰为高清 WebP 精灵，打通真实 `approval` / `plan_review` 点击执行、LS WAITING 状态对账及最小化 Antigravity 窗口唤醒。
- **安全加固与逻辑审计修复**：加固 Hub 鉴权、`/sprites/` 路径防护、Webhook SSRF 拦截、WebView2 导航限制及 12 项 P0/P1/P2 逻辑回归问题。
- **高清皮肤与思考姿态重绘**：升级 4 套内置皮肤立绘高清度并重绘思考姿态。

## [0.8.0] - 2026-12-12

### Added
- **4 套热插拔皮肤双帧 Bongo 敲代码动画**：配备头部像素锁定双帧精灵表与节能休眠控制。
- **Material 3 上下文仪表盘与额度环**：集成 5 维分段构成条、LS 桥额度环、智能自动压缩、会话笔记与跨对话即时检索。

## [0.7.0] - 2026-12-05

### Added
- **Shared UI Kernel & 哨兵状态机**：抽离桌面端与 IDE 内置端共享 UI 内核（`ui/src/shared/`）与挂载哨兵（`MountSentinel`），新增 `LoopGuard` 重复报错检测、`ContextSense` 上下文重负载/压缩遗忘期提示，以及离座交接班（`AFK Handover`）一句话复盘卡与 `/sentinel/snooze`、`/duty/ack` 接口。
- **宿主适配层与安全防误触闭环**：新增 `hub/adapters/` 宿主适配抽象层，补充受保护路径风险分级、高危操作防误触保护（冷却/二次确认 nonce）与跨端原子审批互斥。
- **移动端 SSE 断线补发与确定性回放**：为 `/bridge/events` 增加环形事件缓冲与 `Last-Event-ID` 增量重放，新增 `POST /demo` 确定性场景回放与前端对应单测覆盖。

### Changed
- **哨兵气泡视觉统一**：将「上下文偏重」「刚压缩过」「离座交接班」等提示卡统一至深炭黑玻璃态与前置 6px 状态点规范，文件锚点胶囊默认仅展示文件名（重名保留父目录）并限制双行紧凑排版。

### Fixed
- **Win32 与前端拖拽松手保护**：修复失焦、切屏隐藏或鼠标按键状态异常时拖拽卡住不释放的问题，并收紧多屏工作区边界钳制与空闲 IPC 去重。
- **虚假待拍板卡片修复**：停止由 `sidebarPendingCount` 合成虚假 `plan_review` 卡片的误报行为，完善 `plan_review` 与独立 `Proceed` 按钮的识别与直达处理。
