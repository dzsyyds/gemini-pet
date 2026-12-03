---
name: gemini-pet
description: 切换、定制或调试 Gemini 娘输入框边沿虚拟形象与 Windows 桌面悬浮桌宠。所有可视化开关已整合到 Antigravity 左侧「设置」（外观 / 通用页），不占用独立侧边栏面板。
---

# Gemini 娘桌宠控制与开发规范 (`v0.6.0` / `v29`)

## 1. 模块边界与运行架构

| 模块 | 职责 |
| --- | --- |
| `hub/state-hub.mjs` | 本地状态中心（`127.0.0.1:47921`），`hub.token` + `Host`/`Origin` 安全校验、`/chat` SSE、`/state`、`skin.json` 扫描与 30s 物理感官缓存 |
| `hub/chat-brain.mjs` | Gemini / OpenAI-compatible 双协议流式大脑、首行 `[mood:]` / `[mem:]` 状态机、4 段感官 Prompt、UUID 原子会话与防串写 |
| `hub/transcript-parser.mjs` | `transcript.jsonl` 增量解析、工具状态映射与 Token 消耗统计 |
| `hub/cdp-composer.mjs` | 轻量 CDP 宿主桥（加载 `ui/composer-bundle.js` 并双向转发状态与对话流） |
| `ui/src/composer/*` | 输入框小宠前端源码（`ag-adapter` DOM 适配、`rig-physics` 5 层骨骼、`pixel-props`、`settings-panel`、`styles`、`index`） |
| `ui/src/desktop.js` + `win32/` | Windows 悬浮桌宠一体化气泡聊天窗与 C# WebView2 宿主（`PerMonitorV2`、进程黑名单、空闲低功耗） |
| `ui/src/companion.js` + `sound.js` | 三档主动冒泡 + 9 项防打扰闸门 + 双重去重引擎；Web Audio API 零素材 5 音效合成 |

## 2. 本地鉴权与安全调用红线

- 写接口及敏感读取（`/state`、`/settings`、`/chat`、`/conversations*`、`/memory*`、`/hook`、`/vision`、`/interaction`）必须附带 `X-Gemini-Pet-Token`（读取 `data/hub.token`），`/events` SSE 通过 `?token=` 鉴权；严禁恢复 `Access-Control-Allow-Origin: *`。
- `/state` 与 `/settings` 响应对 `chatProvider.apiKey` 必须保持脱敏（仅返回 `apiKeyConfigured`），严禁将密钥明文或完整源码注入 CDP/Prompt。
- 需要对话内切换基础设置时，优先调用 `configure_gemini_pet` 或引导用户至 Antigravity 左侧「设置」→ 外观 / 通用页底部 `#ag-gemini-pet-settings-sec`。

## 3. 核心规范与防回归红线

1. **防幽灵实例与 60fps 拖拽**：改动 `ui/src/composer/*` 或 `ui/src/desktop.js` 必须运行 `npm run build` 生成产物，并在改动注入逻辑时递增 `hub/cdp-composer.mjs` 与 `ui/src/composer/index.js` 的 `COMPOSER_VERSION`；拖拽期间仅允许更新 GPU `translate3d` 与独立 5 层骨骼切换，禁止每帧高频修改布局属性触发重排。
2. **热插拔皮肤与缺帧保底**：新皮肤置于 `assets/sprites/skins/<id>/` 并可配 `skin.json`（`name/author/license/description/preview/order`）；任何缺失帧均通过 `resolveSprite` 与 `/sprites/skins/...` 回退至默认星光素材。
3. **状态防抖与 5 层骨骼红线**：
   - 连续命中同一工作态（如 `coding`）只更新气泡文案，严禁重置动画进度或重载立绘；工作态（`coding`/`reading`/`thinking`）保留 `>=1200ms` 最小驻留防抖。
   - 主宠底部锚点固定，气泡向上延伸且微动效（`1px–2px`）作用于独立内层节点，禁止与外层拖拽 `transform` 冲突。
   - 容器基础 `img` 规则必须使用直接子代选择器（如 `.gp-main > img`），严禁后代 `img` 选择器覆盖 `.gp-rig-*` 关节 `transform-origin`；骨骼角度异常时优先通过 CDP `getComputedStyle` 实测计算样式。
4. **桌面端跨进程审批按钮识别与状态闭环**：
   - `ui/src/composer/ag-adapter.js` 必须兼容 `Run / Confirm / 运行 / 执行 / 确定 / 确认` 与 `Reject / Cancel / 取消`（含 `[role="button"]`），同时显式排除运行中终端的 `Cancel (Ctrl+D)` 且限制匹配父容器不得爬升至 `document.body`。
   - 同一审批栏存在多同意按钮（如 `Allow Once` + `Always Allow` 共用同一 `Reject`）时按 `reject` 按钮去重归并为单个可点提示并优先触发单次执行按钮；`confirmationStore.syncContext` 在单 CDP 窗口下允许兜底关联 `targetId`。
   - `ui/src/desktop.js` 点击审批按钮须拦截 `mousedown` 冒泡，若 `/confirmations/:id/action` 返回 `acted: false` 须恢复按钮可点态并拉起编辑器窗口，禁止按钮永久置灰卡死。
5. **修改后必跑验证清单**：
   - `npm run build`（生成 `ui/app.html`、`ui/desktop.html`、`ui/composer-bundle.js`）
   - `node --check` 校验 `hub/*.mjs`、`hooks/*.mjs`、`mcp/*.mjs`
   - `npm test`（`node --test test/*.test.mjs` 全量通过）
   - 若修改 `win32/`，执行 `dotnet build win32/GeminiPet.csproj -c Release`
   - 重启 `state-hub.mjs` 并核对 `http://127.0.0.1:47921/health` 与实盘 CDP 唯一实例/交互回归。
