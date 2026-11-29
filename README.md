# Gemini 娘桌宠 (`gemini-pet`)

An [Antigravity](https://antigravity.google) plugin: a Gemini-chan companion that sits on the edge of the agent input box (plus an optional Windows desktop pet). It shows what the main agent and its sub-agents are doing in real time.

灵感源自 B 站视频 `BV1EWy8z5ELA`《各个AI和子代理之间的关系》的 Gemini 娘形象（薰衣草紫长发、紫色猫耳、粉金异色瞳、青蓝四芒星发饰）。

## 功能

- **输入框边沿小宠**：通过 CDP 注入到 Antigravity 输入框上方，不占侧边栏
  - 拖拽拎起：5 层骨骼蹬腿 + `>_<` 眯眼，松手带重力下落，甩太猛会晕或炸毛
  - 单击趣味动作、双击摸头、右键趴下 / 站起
  - 像素小伙伴挂件：橙色小怪、像素小猫、仙人掌小盆栽（可在设置里关掉）
- **跟着 Agent 状态变化**（通过 `hooks.json` 加增量读取 `transcript.jsonl`）
  - 思考、读文件、敲代码、跑终端、联网、等你回复、出错、完成庆祝
  - 卡在 `Allow/Reject` 审批时跳出来招手提醒
  - 每轮结束汇报 Token 消耗；模型额度低时变蔫提醒
  - 派子代理时冒出 Q 版小分身，完成时摸头夸夸
- **健康提醒**：久坐 / 喝水番茄钟（30 / 45 / 60 分钟）
- **热插拔换装皮肤**：内置星光原版 / 樱花粉恋 / 赛博冰蓝 / 月光银白，支持扩展自定义皮肤目录（缺帧自动回退默认素材）
- **Windows 桌面悬浮桌宠**（可选）：透明置顶窗，支持 `PerMonitorV2` 多屏异构 DPI（含副屏负坐标）顶边磁吸与虚拟桌面按需截屏、全屏/游戏进程黑名单自动隐身休眠、空闲低功耗省电
- **本地安全加固**：状态中心（`127.0.0.1:47921`）强制校验本地随机 `hub.token` 与严格 `Host`/`Origin`，防范恶意网页本地 CSRF 与 DNS Rebinding
- 所有开关都在 Antigravity「设置」→ 外观 / 通用页底部

## 安装

### 方式一：下载 GitHub Releases 预编译包（推荐）

前往 [Releases](https://github.com/dzsyyds/gemini-pet/releases) 下载 `gemini-pet-win-x64.zip`（已内置预编译 `GeminiPet.exe`），解压到：

```text
%USERPROFILE%\.gemini\config\plugins\gemini-pet
```

然后进入该目录运行 `npm install --omit=dev`（或跳过直接启用除 MCP 外功能），重启 Antigravity 并在插件管理里启用 **Gemini 娘桌宠**。

### 方式二：源码安装

```powershell
git clone https://github.com/dzsyyds/gemini-pet.git "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
cd "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
npm install
npm run build
```

重启 Antigravity 并在插件管理里启用 **Gemini 娘桌宠**。

### 可选：从源码编译桌面悬浮桌宠

需要 [.NET 8 SDK](https://dotnet.microsoft.com/download) 和 WebView2 Runtime：

```powershell
dotnet build win32/GeminiPet.csproj -c Release
```

编译结果输出到 `win32/bin/GeminiPet.exe`。

### 可选：AI 识图

设置环境变量 `GEMINI_API_KEY` 后，桌宠「看屏幕」时会用 Gemini 解读截图内容。

## 开发与验证

```powershell
npm run build   # 构建 ui/app.html、ui/desktop.html 与 ui/composer-bundle.js
npm test        # 运行 node --test 单元测试（transcript 解析与安全中心校验）
```

### 桌面端前台进程黑名单

默认在 `cs2.exe`、`valorant.exe`、`genshinimpact.exe`、`starrail.exe`、`obs64.exe` 位于前台时自动隐身并进入休眠档；可在 `data/settings.json` 的 `processBlacklist` 数组或悬浮桌宠右键菜单「进程黑名单」中自定义。

### 自定义热插拔皮肤规范（`skin.json`）

在 `assets/sprites/skins/<skin-id>/` 下放入 `.webp` 贴图与可选的 `skin.json` 清单即可被状态中心自动发现（`GET /skins`）并显示在设置页中；任何未提供的动作帧或骨骼贴图会自动回退到星光原版默认素材：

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

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `hub/state-hub.mjs` | 本地状态中心（`127.0.0.1:47921`），Token/Origin 安全校验、皮肤扫描与 SSE 推送 |
| `hub/transcript-parser.mjs` | `transcript.jsonl` 增量解析、工具状态映射与 Token 统计 |
| `hub/cdp-composer.mjs` | CDP 注入轻量宿主桥（加载构建产物并推送实时状态） |
| `hooks/hook-bridge.mjs` | Antigravity hook 转发到状态中心 |
| `mcp/server.mjs` | MCP App 面板 |
| `ui/src/composer/` | 输入框小宠前端模块化源码（样式、AG 适配、骨骼物理、像素挂件、设置面板） |
| `ui/src/build.mjs` | 统一构建面板页面与 `ui/composer-bundle.js` |
| `win32/` | Windows 桌面悬浮宠（C# + WebView2，PerMonitorV2 多屏适配） |
| `assets/sprites/` | 角色贴图与热插拔皮肤包 |
| `test/` | `node --test` 单元测试套件 |
| `.github/workflows/release.yml` | GitHub Actions 自动构建与 Release 发版流水线 |

## 许可证

- 代码：MIT
- 角色美术（`assets/sprites/**`，包括派生皮肤）：基于 [lokicorvus/crosspet](https://github.com/lokicorvus/crosspet)，采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)，**不可商用**

详见 [LICENSE](LICENSE) 和 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
