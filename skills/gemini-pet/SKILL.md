---
name: gemini-pet
description: 切换、定制或调试 Gemini 娘输入框边沿虚拟形象与 Windows 桌面悬浮桌宠。所有可视化开关已整合到 Antigravity 左侧「设置」（外观 / 通用页），不占用独立侧边栏面板。
---

# Gemini 娘桌宠控制与开发规范

本插件后台状态中心运行于 `127.0.0.1:47921`，可视化设置项已直接嵌入 Antigravity 左侧 **「设置」页（「Gemini 娘桌宠」卡片 `#ag-gemini-pet-settings-sec`）**，不再使用独立侧边栏、独立插件页或对话内嵌 MCP App 面板：

1. **内置装饰（输入框顶部边沿 `.surface-composer-card`）**：
   - 平时保持极简干净（无常驻悬浮工具条与常驻大气泡），仅在交互/事件时弹出猫耳糖果气泡（`.gp-toast`，含 `.gp-toast-ears` 与 `.gp-toast-tail`，按 `data-mood` 切换配色）。
   - 支持按住拖拽拎起（先触发 `surprised.webp`，随后 `dangle-1.webp` ⇄ `dangle-2.webp` 交替蹬腿并随晃动切换眩晕/炸毛，松手按 `translate3d` 重力曲线落回底边）、右键切换「站立 ⇄ 托腮趴着」、双击摸头夸奖、单击轮播喝奶茶/伸懒腰/鼓包子脸（`puffed.webp`）/上一轮 Token 与模型额度摘要。
2. **每轮 Token 汇报与低额度预警**：
   - 后台 `state-hub.mjs` 增量解析 `transcript_full.jsonl` 中每步 `PLANNER_RESPONSE` 的 `input_tokens`、`output_tokens`、`cache_read_tokens`，在 `Stop` 钩子或最终回复时汇总播报。
   - 通过页面 `window.agPulseHost.getMetrics` 读取当前模型 5h/周额度，低于阈值（默认 `5%`，可在设置中调整 `1–50%` 或自定义输入）时切换 `tired.webp` 并提醒。
3. **Windows 桌面悬浮桌宠（`GeminiPet.exe`）**：置顶透明窗，悬停仅保留 `✕` 隐藏按钮。

## 如何响应对话中的控制请求

- 当用户要求切换显示模式、夸夸口吻、Token 汇报开关或阈值时，优先调用无界面工具 `configure_gemini_pet`，或引导打开 Antigravity 左侧「设置」（外观 / 通用页底部）。

## 开发与改造维护清单

1. **严防热更新双小宠 Bug**：编辑 [cdp-composer.mjs](file:///C:/Users/dzs/.gemini/config/plugins/gemini-pet/hub/cdp-composer.mjs) 必须递增 `version`，并用 `INSTANCE_ID` + `isAlive()` 守护所有 `MutationObserver` / `setInterval` / 事件监听；配合 `#ag-gemini-pet-dock:not([data-gp-live="1"]) { display: none !important; }` 与 `sweepForeignDocks()` 清除并屏蔽旧实例节点。
2. **流畅拖拽不重排**：拖拽期间仅更新 `dock` 的 GPU `translate3d`（禁止每帧修改 `right`/`bottom`），悬空交替蹬腿由独立定时器驱动。
3. **新增表情与透明抠图**：白底原图按边界 BFS 去背后，必须二次扫描剔除发卷/裙摆间纯白封闭空洞（按高白度 + 紫/深色描边邻域占比过滤，避免误伤白袖/白袜），做 `1px` 边缘柔化并合成深色背景预览检查，再保存到 `assets/sprites/gemini/` 与 `gemini_compact/`。
4. **热重启与实机验证**：修改 `hub/*.mjs` 后先执行 `node --check`，终止旧 `state-hub.mjs` 进程让 Antigravity 钩子自动拉起新进程，再通过 CDP 校验 DOM 唯一性（`dockCount === 1`）、拖拽帧率、设置持久化、拎起蹬腿帧切换与 `Stop` 钩子 Token 汇报。
