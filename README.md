# Gemini 娘桌宠 (`gemini-pet`)

![Gemini 娘桌宠 v1.0.0](assets/demo/v08-hero-banner.png)

An [Antigravity](https://antigravity.google) plugin & Windows desktop companion: **零输入伴随式真 AI 桌面伴侣**（输入框边沿虚拟形象 + Windows 透明置顶悬浮桌宠），实时映射主代理与多子代理协作动态，并在你写代码、遇报错、打完游戏回归或后台对话等待审批时主动自然搭话。

---

## 一键安装（Windows）

在 PowerShell 中执行以下单行命令，自动检测 `.NET 8 Desktop Runtime` 与 `WebView2` 环境、下载最新 GitHub Release 并校验 `SHA256SUMS.txt`：

```powershell
irm https://raw.githubusercontent.com/dzsyyds/gemini-pet/main/scripts/install.ps1 | iex
```

> **免 `npm install` 开箱即用**：Release 插件包已内置零依赖 `mcp/server.bundle.mjs`。安装后重启 Antigravity，在插件管理中启用 **Gemini 娘桌宠**，到 **设置 → 外观 / 通用** 底部（或右键桌面桌宠托盘 → **「打开设置 / 运行态诊断」**）填入免费 Gemini API Key（或本地 Ollama）即可立即体验。

### 关于 `--remote-debugging-port=9000`（重要）
- **开启后（推荐）**：完整启用输入框内小宠、设置页嵌入、Material 3 上下文仪表盘与跨对话一键审批。安装脚本会自动检测本机 `9000` 端口并在交互模式下询问是否协助给 Antigravity 快捷方式添加 `--remote-debugging-port=9000`（默认否，仅绑定本机调试端口，请在个人可信电脑上启用）。
- **未开启时（纯桌面降级）**：桌面悬浮桌宠与托盘「打开设置 / 运行态诊断」窗口仍可独立正常使用，并在诊断卡中明确提示当前处于纯桌面降级模式。

---

## 效果预览

### 双帧交替 Bongo 敲代码动画（4 套皮肤全覆盖）
![双帧交替左/右爪 Bongo 敲代码动画](assets/demo/bongo-typing.gif)

### 原生集成 Material 3 上下文仪表盘（零额外侧边栏）
![原生集成 Material 3 上下文仪表盘](assets/demo/context-meter-preview.png)

### 4 套热插拔皮肤 × 3 态高清展示（v0.8.0）
![热插拔皮肤生态总览](assets/demo/skins-gallery.png)

### 更多动态交互演示

| 5 层骨骼物理 & 热插拔换装 | 零输入伴随式真 AI & 子代理同步 | 跨对话多窗口堆叠审批卡 |
| :---: | :---: | :---: |
| ![5 层骨骼物理与热插拔皮肤](assets/demo/rig-skins.gif) | ![零输入伴随式真 AI 与一键接茬胶囊](assets/demo/ambient-ai.gif) | ![跨对话多窗口堆叠审批卡片](assets/demo/approval-stack.gif) |

---

## 核心特性

### 1. 零输入伴随式真 AI & 流式对话
- **无需打字也能聊**：单击桌宠、双击摸头，或在**连续报错 / 长任务收工 / 多分身交接 / 退出游戏 / 摸鱼切回 / AFK 回归 / 久坐提醒**等状态拐点时，主动冒出 15~36 字活人短评 + 同步表情立绘 + **1~2 枚一键接茬胶囊**（点一下顺着聊，不点 8 秒自动渐隐）。
- **防话痨与省额度护栏**：全局/分事件冷却、活跃聊天 120s 静默、连续忽略自适应退避、单调代际号 `gen` 单飞防覆盖、Jaccard 语义去重、每日调用硬上限（默认 `80`/天），无 Key 或触达上限无缝降级本地池，零报错。
- **双通道流式对话 + 长期轻记忆**：点击气泡原位展开迷你聊天窗，支持 Gemini 官方流式端点（默认免费档 `gemini-flash-lite-latest`）与 OpenAI-compatible / 本地 Ollama；自动提炼并 LRU 维护最多 30 条个人习惯记忆（绝不上传项目源码）。
- **Windows 系统代理零配置透传**：内置零依赖 `hub/proxy-fetch.mjs`，自动识别环境变量或 Windows 系统代理走 HTTP CONNECT 隧道，无需手动配置 `HTTP_PROXY`。

### 2. 跨对话 / 多窗口待确认堆叠提醒
- **多窗口 CDP + Hooks + 只读 Transcript 三路感知**：同时监控多个 Antigravity 窗口与后台标签页，按 `sessionId` 独立追踪 `approval` / `plan_review` / `turn_done` 并以 FNV-1a 项目色标区分归属。
- **前台静默、后台精准堆叠**：当前正在看的窗口不刷屏；后台对话卡在 `Allow / Reject` 或方案待拍板时，在桌宠上方紧凑堆叠提醒卡片，支持一键拉起目标窗口、自动销账及唯一按钮安全快捷 `允许 / 拒绝`。

### 3. WebGL2 骨骼立绘、双帧 Bongo 敲代码与桌面物理互动
- **WebGL2 2.5D 骨骼 (`Mavatar`) & 分层 Live Rig**：内置 4 套皮肤常态 + 拎后颈双 `.mavatar` 骨骼包，支持鼠标视线追踪、呼吸、眨眼、抽耳、戳脸害羞；拎起拖拽时蹬腿 + `>_<` 眯眼，松手带重力抛落，狂甩会眩晕/炸毛。
- **双帧交替左/右爪 Bongo 敲代码动画**：4 套皮肤均配备头部像素锁定的 `1152x640` 双帧透明精灵表，按间歇敲代码节律左右爪交替拍键盘，零闪烁且在专注静态/省电态自动暂停 WebGL2 RAF，确保零空转能耗。
- **头顶小配饰 & 像素挂件**：支持 5 款 SVG 头顶配饰（自动适配/手动切换）、像素小伙伴挂件、轮次结论短句提炼庆祝与 Web Audio API 零素材 5 音效合成器。
- **Orchestrator 双簧演出**：主代理派发/交接 Q 版子代理时，主宠与小分身同步演出双簧短对白与摸头夸夸。
- **Win32 桌面端深度适配**：`PerMonitorV2` 异构多屏与副屏负坐标防掉落保护、前台游戏进程黑名单（默认 `cs2.exe`/`valorant.exe` 等）自动隐身休眠、空闲低功耗省电、基于 `GetTickCount64 + GetLastInputInfo` 的零钩子 AFK 与场景感知（不上传浏览器 URL/标题隐私）。

### 4. 原生集成上下文仪表盘、额度环、笔记与跨对话搜索（零额外侧边栏）
- **Google Material 3 悬浮仪表盘**：停靠于输入框左上缘外侧（与右侧桌宠对称呼应），实时展示当前会话的真实 API 上下文用量（`cache_read_tokens + input_tokens`）、5 维彩色分段构成条（工具/回复/系统/摘要/用户）与本轮增量，严格锁定当前标签页路由 `/c/<conversationId>` 防止后台多对话串台。
- **无头 LS 桥 Sidecar & 智能自动压缩 v2**：通过无 UI Sidecar（`has_web_ui: false`）对接本地 Language Server RPC，实时展示 Gemini / Other 5h 与周额度环及重置倒计时、当前模型名、前缀缓存命中率、TTFT / TPS 速率与压缩节省历史；支持一键 `/compact` 压缩、安全撤销压缩、失败原因展示与一键重试，以及全局默认 + 按会话独立覆写的智能自动压缩阈值（`10K–500K`，等待本轮回复结束后自动触发）。
- **多平台远程通知 Webhook**：设置页「提醒」分页内置 Webhook 折叠区（支持 Bark / ntfy / 飞书 / 钉钉 / Telegram / 通用 JSON，含模板快捷填充与一键测试推送），自动走系统代理，可按需推送自动压缩、低额度告急与离座待审批提醒。
- **会话笔记 & 跨对话即时搜索**：同一弹出面板内集成按会话自动保存的置顶卡片笔记，以及跨最多 500 个历史会话与全部笔记的即时全文检索（含「压缩前」历史标记）。

### 5. 热插拔皮肤 & 本地安全加固
- **热插拔 `skin.json` 皮肤**：内置星光原版 / 樱花粉恋 / 赛博冰蓝 / 月光银白，扩展自定义目录即自动发现，缺帧自动回退默认素材。
- **本地安全防线**：状态中心（`127.0.0.1:47921`）强制随机 `hub.token` 与严格 `Host`/`Origin` 校验，禁止通配 CORS，防范恶意网页本地 CSRF 与 DNS Rebinding；所有开关统一收纳在 Antigravity「设置 → 外观 / 通用」底部。

---

## 源码安装与开发

```powershell
git clone https://github.com/dzsyyds/gemini-pet.git "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
cd "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
npm install
npm run build   # 构建 ui/desktop.html、ui/settings.html、ui/composer-bundle.js 与 mcp/server.bundle.mjs
npm run build:dev-tools # 可选：额外生成离线调试页 ui/motion-lab.html 与 ui/asset-audit.html
npm run check:guardrails # 运行工程门禁检查
npm test        # 运行 node --test 单元测试（30 套件 / 166 用例）
```

编译 Windows 桌面悬浮桌宠（需 [.NET 8 SDK](https://dotnet.microsoft.com/download) 与 WebView2 Runtime）：

```powershell
dotnet build win32/GeminiPet.csproj -c Release
```

### AI 识图（`/vision`）说明
桌面端右键菜单点击 **「👀 看看当前屏幕」** 会截取当前窗口交由 Gemini 解读。优先读取环境变量 `GEMINI_API_KEY`，未配置时自动复用设置页已保存的 Gemini API Key，并通过系统代理透传。

---

## 自定义热插拔皮肤规范（`skin.json`）

在 `assets/sprites/skins/<skin-id>/` 下放入 `.webp` 贴图与可选 `skin.json` 清单即可被 `GET /skins` 自动发现：

```json
{
  "id": "my-skin",
  "name": "皮肤显示名",
  "author": "作者",
  "license": "CC BY-NC-SA 4.0",
  "description": "一句话介绍",
  "preview": "idle.webp",
  "order": 10
}
```

---

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `hub/state-hub.mjs` | 本地状态中心（`127.0.0.1:47921`），鉴权、皮肤扫描、SSE 广播与路由枢纽 |
| `hub/ambient-brain.mjs` | 零输入伴随式 AI 大脑（拐点白名单、冷却/日上限、`gen` 单飞、接茬胶囊、LRU 记忆） |
| `hub/chat-brain.mjs` | 流式 AI 对话引擎（Gemini + OpenAI/Ollama SSE、`[mood:]/[mem:]` 状态机与 UUID 会话） |
| `hub/confirmation-store.mjs` | 跨对话多窗口待确认状态机（FNV-1a 项目色标、防抖、自动销账、前台静默） |
| `hub/proxy-fetch.mjs` | 零依赖代理适配层（自动走环境变量或 Windows 系统代理 CONNECT 隧道） |
| `hub/cdp-composer.mjs` | 多窗口 CDP 注入宿主桥（热更新前端包与页面审批 DOM 遥测） |
| `hub/static-routes.mjs` | 静态路由安全分发（`/desktop.html`、`/settings.html`、`/sprites/*`、`/mavatar/*`） |
| `hub/transcript-parser.mjs` | `transcript.jsonl` 只读增量解析、Token 汇报与方案待审阅识别 |

---

## 开源协议（双协议边界）

| 范围 | 协议 | 说明 |
| --- | --- | --- |
| 源代码（`hub/`、`ui/`、`win32/`、`mcp/`、`scripts/`） | MIT | 可自由修改、分发与学习 |
| 角色立绘、4 套皮肤与 `.mavatar` 包（`assets/sprites/**`、`assets/mavatar/**`） | CC BY-NC-SA 4.0 | 衍生自 `lokicorvus/crosspet`，**仅限非商业用途**并保留署名 |
| 内置依赖（`ui/src/vendor/mesh-avatar.js` 内含 `fflate`） | MIT | 详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) |
| `hub/ls-bridge.mjs` | 无头 Language Server 桥接客户端（严格回环校验、额度查询、一键压缩/撤销） |
| `hub/context-meter.mjs` | 实时上下文 Token 计量、5 维构成拆分、模型/缓存/速率遥测、压缩节省历史与全局默认/按会话智能自动压缩 |
| `hub/webhook.mjs` | 多平台远程通知 Webhook 格式化与代理发送（Bark / ntfy / 飞书 / 钉钉 / Telegram / 通用 JSON） |
| `hub/chat-notes.mjs` / `chat-search.mjs` | 按会话卡片笔记持久化与跨 500 会话/笔记即时检索 |
| `sidecars/ls-bridge/` | 无独立侧边栏 UI 的 Headless Sidecar 清单（`has_web_ui: false`） |
| `ui/src/` | 模块化前端源码（`composer/*`、`shared/*`、`desktop.js`、`avatar.js`、`companion.js`、`sound.js`、`build.mjs`） |
| `win32/` | Windows 桌面悬浮宠（C# .NET 8 + WebView2，`PerMonitorV2` 多屏与 AFK/场景感知） |
| `hooks/hook-bridge.mjs` | Antigravity Hook 轻量转发器 |
| `mcp/server.mjs` | Headless MCP 设置工具 |
| `scripts/install.ps1` | Windows 一键环境检测、Release 下载与 SHA-256 校验安装脚本 |
| `test/` | `node --test` 全量单元测试与安全集成测试套件 |
| `.github/workflows/` | `ci.yml`（PR/Push 自动构建测试）与 `release.yml`（`v*` 标签自动发布 Windows 产物） |

---

## 许可证

- 代码：MIT
- 角色美术（`assets/sprites/**`，包括派生皮肤）：基于 [lokicorvus/crosspet](https://github.com/lokicorvus/crosspet)，采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)，**不可商用**

详见 [LICENSE](LICENSE) 和 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
