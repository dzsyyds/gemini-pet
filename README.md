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
- **换装皮肤**：星光原版 / 樱花粉恋 / 赛博冰蓝 / 月光银白，所有动作和拎起骨骼都会换
- **Windows 桌面悬浮桌宠**（可选）：透明置顶窗，吸附活动窗口顶部，全屏时自动躲开，空闲省电
- 所有开关都在 Antigravity「设置」→ 外观 / 通用页底部

## 安装

```powershell
git clone https://github.com/dzsyyds/gemini-pet.git "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
cd "$env:USERPROFILE\.gemini\config\plugins\gemini-pet"
npm install
```

重启 Antigravity 并在插件管理里启用 **Gemini 娘桌宠**。

### 可选：编译桌面悬浮桌宠

需要 [.NET 8 SDK](https://dotnet.microsoft.com/download) 和 WebView2 Runtime：

```powershell
cd win32
dotnet build -c Release
```

编译结果输出到 `win32/bin/GeminiPet.exe`。

### 可选：AI 识图

设置环境变量 `GEMINI_API_KEY` 后，桌宠「看屏幕」时会用 Gemini 解读截图内容。

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `hub/state-hub.mjs` | 本地状态中心（`127.0.0.1:47921`），解析 hook 与 transcript、SSE 推送 |
| `hub/cdp-composer.mjs` | 通过 CDP 注入输入框小宠与设置面板 |
| `hooks/hook-bridge.mjs` | Antigravity hook 转发到状态中心 |
| `mcp/server.mjs` | MCP App 面板 |
| `ui/src/` | 面板与桌面页源码（`node ui/src/build.mjs` 构建） |
| `win32/` | Windows 桌面悬浮宠（C# + WebView2） |
| `assets/sprites/` | 角色贴图与皮肤包 |

## 许可证

- 代码：MIT
- 角色美术（`assets/sprites/**`，包括派生皮肤）：基于 [lokicorvus/crosspet](https://github.com/lokicorvus/crosspet)，采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)，**不可商用**

详见 [LICENSE](LICENSE) 和 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
