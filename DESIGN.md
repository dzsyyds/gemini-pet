---
name: Gemini 娘桌宠 (gemini-pet)
description: 透明玻璃态二次元悬浮桌宠与 Antigravity 内置伴随式 AI 交互视觉基准
colors:
  accent-default: "#8FA2FF"
  accent-default-soft: "rgba(143, 162, 255, 0.18)"
  accent-default-fg: "#0f172a"
  accent-sakura: "#FF9EBB"
  accent-sakura-soft: "rgba(255, 158, 187, 0.20)"
  accent-sakura-fg: "#1f1020"
  accent-cyber: "#5EEAD4"
  accent-cyber-soft: "rgba(94, 234, 212, 0.18)"
  accent-cyber-fg: "#06201e"
  accent-moonlight: "#E8C987"
  accent-moonlight-soft: "rgba(232, 201, 135, 0.20)"
  accent-moonlight-fg: "#1e1608"
  surface-desktop-glass: "rgba(24, 24, 27, 0.92)"
  surface-desktop-panel: "rgba(24, 24, 27, 0.94)"
  surface-composer-toast: "rgba(20, 22, 34, 0.86)"
  surface-composer-chat: "rgba(22, 24, 36, 0.92)"
  surface-settings-card-dark: "rgba(255, 255, 255, 0.032)"
  surface-settings-card-light: "rgba(0, 0, 0, 0.025)"
  surface-ctrl-dark: "rgba(255, 255, 255, 0.045)"
  surface-ctrl-light: "rgba(0, 0, 0, 0.035)"
  border-glass: "rgba(255, 255, 255, 0.10)"
  border-settings-dark: "rgba(255, 255, 255, 0.08)"
  border-settings-light: "rgba(0, 0, 0, 0.08)"
  border-ctrl-dark: "rgba(255, 255, 255, 0.10)"
  border-ctrl-light: "rgba(0, 0, 0, 0.12)"
  text-primary: "#F3F5FB"
  text-desktop-primary: "#f4f4f5"
  text-chat-body: "#EEF0F8"
  text-secondary: "#a1a1aa"
  text-muted: "#71717a"
  semantic-approval-warn: "#fbbf24"
  semantic-approval-border: "rgba(245, 158, 11, 0.36)"
  semantic-allow-fg: "#86efac"
  semantic-allow-bg: "rgba(34, 197, 94, 0.18)"
  semantic-danger-fg: "#FCA5A5"
  semantic-danger-fg-light: "#DC2626"
  semantic-danger-bg: "rgba(248, 113, 113, 0.14)"
  semantic-heart: "#fb7185"
  semantic-sleep: "#38bdf8"
typography:
  title:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0.01em"
  card-title:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 450
    lineHeight: 1.45
    letterSpacing: "0.2px"
  chat-body:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.35
  caption:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "\"Segoe UI Variable\", \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif"
    fontSize: "9.5px"
    fontWeight: 600
    lineHeight: 1.25
  mono:
    fontFamily: "ui-monospace, \"Cascadia Code\", Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  xs: "5px"
  sm: "7px"
  md: "10px"
  bubble: "12px"
  card: "14px"
  panel: "16px"
  pill: "999px"
spacing:
  xxs: "3px"
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  xxl: "16px"
components:
  bubble-desktop:
    backgroundColor: "{colors.surface-desktop-glass}"
    textColor: "{colors.text-desktop-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.bubble}"
    padding: "7px 12px"
  bubble-composer-toast:
    backgroundColor: "{colors.surface-composer-toast}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.bubble}"
    padding: "7px 12px"
  chat-panel-composer:
    backgroundColor: "{colors.surface-composer-chat}"
    textColor: "{colors.text-chat-body}"
    typography: "{typography.chat-body}"
    rounded: "{rounded.panel}"
    padding: "12px 14px"
    width: "296px"
  chat-panel-desktop:
    backgroundColor: "{colors.surface-desktop-panel}"
    textColor: "{colors.text-desktop-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.panel}"
    padding: "12px 14px"
    width: "316px"
    height: "224px"
  settings-card:
    backgroundColor: "{colors.surface-settings-card-dark}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
  skin-card:
    backgroundColor: "{colors.surface-ctrl-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  skin-card-active:
    backgroundColor: "{colors.accent-default-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  seg-button:
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  seg-button-active:
    backgroundColor: "{colors.accent-default-soft}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  toggle-switch:
    rounded: "{rounded.pill}"
    width: "34px"
    height: "19px"
  ambient-chip:
    backgroundColor: "{colors.surface-ctrl-dark}"
    textColor: "{colors.text-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  approval-card:
    backgroundColor: "{colors.surface-desktop-panel}"
    textColor: "{colors.text-desktop-primary}"
    rounded: "{rounded.bubble}"
    padding: "8px 10px"
---

# Design System: Gemini 娘桌宠 (gemini-pet)

## Overview

**Creative North Star: "浮于深空窗沿的星光伴侣 (Luminous Glass Companion)"**

`gemini-pet` 的视觉系统服务于双宿主透明叠加场景：一侧寄生于 Antigravity 编辑器输入框上沿（`#ag-gemini-pet-dock`）与原生设置页底部（`#ag-gemini-pet-settings-sec`），另一侧作为 Windows 透明置顶 WebView2 窗口（`ui/desktop.html`）悬浮于任意多屏桌面之上。整体设计遵循 `PRODUCT.md` 中“个性表达与开发效率并重、默认零打扰、轻量化低占用”的核心原则：角色立绘与 5 层骨骼物理承担情绪与二次元辨识度，而气泡、对话弹层、审批卡片与设置面板则全部收束为高对比深色磨砂玻璃（或随宿主自适应的轻透描边卡片），克制退让，不抢占编辑器代码与正文注意力。

全系统采用**单点缀色驱动（Single-Accent Skin Sync）**策略：中性深炭灰底板保持统一，仅由当前激活皮肤（`default`、`sakura`、`cyber`、`moonlight`）通过 CSS 变量 `--pet-accent`、`--pet-accent-soft`、`--pet-accent-ring`、`--pet-accent-fg` 驱动状态圆点、激活边框、聚焦光环、开关轨道与发送按钮，使二次元换装体验与工具型设置界面的扫描效率共存。

**Key Characteristics:**
- **透明宿主优先**：桌面端根节点强制 `background: transparent !important`，点击热区由 DOM `getBoundingClientRect()` 动态上报 Win32 `WS_EX_TRANSPARENT`，避免遮挡底层窗口交互。
- **单点缀色四皮肤映射**：以中性炭灰玻璃为底，仅通过皮肤点缀色区分人格氛围（星光紫蓝 / 樱花粉 / 赛博青 / 月光暖金）。
- **克制微动效与节能门禁**：角色待机与互动使用 `transform` 合成层动画，支持 `prefers-reduced-motion: reduce` 与闲置 `.power-save` 一键冻结。
- **双宿主无缝融入**：内置设置页不占用独立侧边栏，自动检测宿主背景亮度（`lum > 145`）切换 `data-gps-theme="light|dark"`。

## Colors

中性炭灰磨砂底板承载信息可读性，四套皮肤点缀色负责角色情绪与激活态反馈，语义色仅保留给审批/允许/危险/互动特效。

### Primary (Skin Accent Mapping)

四套内置皮肤在 `settings-panel.js`（`SKIN_ACCENTS`）与 `composer/index.js`（`CHAT_SKIN_ACCENTS`）中定义统一映射：

| 皮肤 ID | 展示名 | `--pet-accent` | `--pet-accent-soft` | `--pet-accent-ring` | `--pet-accent-fg` | 视觉角色 |
|---|---|---|---|---|---|---|
| `default` | 星光原版 | `#8FA2FF` | `rgba(143, 162, 255, 0.18)` / `0.16` | `rgba(143, 162, 255, 0.45)` | `#0f172a` | 默认星光紫蓝点缀，驱动状态圆点、激活态边框、开关开启态与发送按钮 |
| `sakura` | 樱花粉恋 | `#FF9EBB` | `rgba(255, 158, 187, 0.20)` / `0.18` | `rgba(255, 158, 187, 0.48)` | `#1f1020` | 柔和樱花粉点缀，用于换装后的设置卡片激活态、圆点与对话发送键 |
| `cyber` | 赛博冰蓝 | `#5EEAD4` | `rgba(94, 234, 212, 0.18)` / `0.16` | `rgba(94, 234, 212, 0.45)` | `#06201e` | 霓虹冰青点缀，强调科技感皮肤的聚焦光环与开关状态 |
| `moonlight` | 月光银白 | `#E8C987` | `rgba(232, 201, 135, 0.20)` / `0.18` | `rgba(232, 201, 135, 0.48)` | `#1e1608` | 暖月光金点缀，在深色炭灰玻璃上提供高辨识度的暖色激活态 |

### Semantic
- **Approval Amber** (`#fbbf24` / border `rgba(245, 158, 11, 0.36)`): 审批等待气泡警示边框与「待审批」标签徽章。
- **Allow Emerald** (`#86efac` / bg `rgba(34, 197, 94, 0.18)`): 跨窗口审批卡片的「允许 / 同意继续」快捷动作按钮与「已完成」状态标签。
- **Danger Rose** (`#FCA5A5` 深色 / `#DC2626` 浅色 / bg `rgba(248, 113, 113, 0.14)`): 审批「拒绝」、清空记忆/会话与清除 API Key 的二次确认危险按钮。
- **Interaction Heart & Sleep** (`#fb7185` / `#38bdf8`): 摸头爱心飘字与休眠 `Zzz` 浮标。

### Neutral
- **Desktop Glass Surface** (`rgba(24, 24, 27, 0.92)` / `0.94`): 桌面端气泡、聊天面板、工具条与审批卡片主底色（Zinc-900 基调）。
- **Composer Glass Surface** (`rgba(20, 22, 34, 0.86)` / `rgba(22, 24, 36, 0.92)`): 输入框边沿气泡与弹层底色（冷蓝黑基调）。
- **Settings Adaptive Surface**: 深色宿主下卡片底 `rgba(255, 255, 255, 0.032)`、控件底 `rgba(255, 255, 255, 0.045)`、描边 `rgba(255, 255, 255, 0.08–0.10)`；浅色宿主（`data-gps-theme="light"`）下切换为 `rgba(0, 0, 0, 0.025–0.035)` 与 `rgba(0, 0, 0, 0.08–0.12)`。
- **Text Ink**: 主正文 `#F3F5FB` / `#f4f4f5` / `#EEF0F8`，次级说明 `#a1a1aa` 或 `opacity: 0.62`，弱辅助信息 `#71717a` 或 `rgba(226, 232, 248, 0.38–0.52)`。

### Named Rules
**The Single-Accent Discipline Rule.** 界面底板永远保持中性炭灰/轻透中性灰，皮肤点缀色 `--pet-accent` 仅用于激活态、状态圆点、聚焦环与主发送键，禁止大面积染色铺满气泡或卡片背景。

**The Host-Adaptive Settings Rule.** 内置设置页禁止硬编码纯白或纯黑文字，正文必须继承宿主 `color: inherit`，并通过 `data-gps-theme="light|dark"` 切换半透明层阶。

## Typography

**Primary UI Stack (Composer & Settings):** `"Segoe UI Variable", "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif`
**Desktop Fallback Stack:** `"Segoe UI", "Microsoft YaHei", system-ui, sans-serif`
**Mono / Command Stack:** `ui-monospace, "Cascadia Code", Consolas, monospace`

**Character:** 紧密贴合 Windows 11 原生系统字体与简体中文可读性；以 `12px–13.5px` 的紧凑工具字阶为核心，配合 `tabular-nums` 防止审批倒计时与额度数字跳动。

### Hierarchy
- **Section Title** (`600`, `13.5px`, `line-height: 1.35`, `letter-spacing: 0.01em`): 设置页顶部模块标题（`Gemini 娘桌宠`）。
- **Card Title** (`600`, `13px`, `line-height: 1.35`): 设置页 5 大分组卡片标题。
- **Chat Body** (`400`, `13px`, `line-height: 1.55`): 输入框边沿聊天弹层正文。
- **Bubble & Row Label** (`450–500`, `12.5px`, `line-height: 1.35–1.45`, `letter-spacing: 0.2px`): 桌宠冒泡正文（限制最多 3 行 `-webkit-line-clamp: 3`）、桌面聊天记录、设置项主标签。
- **Control & Skin Label** (`500–600`, `12px`, `line-height: 1.35`): 皮肤卡片名、输入框、折叠标题。
- **Caption & Chip** (`500`, `11px–11.5px`, `line-height: 1.4`): 设置项辅助说明、状态胶囊、一键接茬胶囊、分段按钮。
- **Micro Badge** (`600`, `9.5px–10.5px`, `line-height: 1.25`): 审批类型徽章、子代理小气泡与角色标签、倒计时。

### Named Rules
**The Compact Readability Rule.** 悬浮气泡正文锁定 `12.5px / 1.45` 并以 3 行截断作为默认上限，确保多屏小窗下不遮挡过多工作区，完整长回复交由聊天面板滚动承载。

## Layout

- **内置设置页（`#ag-gemini-pet-settings-sec`）**：垂直单列卡片栈（`max-width: 720px; width: 100%; gap: 12px`），由顶部统计横幅 + 5 张分组卡片（外观与伴侣形象、零输入伴随式 AI 与人设、跨对话与审批提醒、声音与防打扰偏好、记忆与会话数据）构成；卡片内采用 `flex` 左右对齐行（`gap: 14px; padding: 10px 0`）与 `1px` 细分隔线；皮肤网格采用 `repeat(auto-fill, minmax(128px, 1fr))`，双列参数采用 `repeat(2, minmax(0, 1fr))`。
- **桌面透明舞台（`#stage`）**：全视口透明弹性纵列（`justify-content: flex-end; align-items: center; padding: 6px`），自上而下依次为悬停工具条（`.toolbar`）、审批卡片栈（`width: 304px`, `column-reverse`）、气泡（`max-width: 240px`）或可拖拽缩放聊天窗（`260–410px × 190–330px`）、主角色（`175×202px`）与 Q 版子代理行（`max-width: 240px`）；支持 `Ctrl + 滚轮` 以底部居中为原点整体缩放（`0.6x–1.6x`）。
- **输入框边沿停靠坞（`#ag-gemini-pet-dock`）**：绝对定位锚定于输入框右上沿（`right: 54px; bottom: calc(100% - 8px); z-index: 40`），审批栈宽 `280px`、聊天弹层宽 `296px`、气泡最大宽 `220px`（`transform: translateX(calc(50% - 40px))`）、主角色 `72×82px`、子代理 `46×52px`。
- **多屏与负坐标约束**：遵循 `PRODUCT.md`，Win32 宿主启用 `PerMonitorV2` 并采用有符号 `WorkingArea` 坐标处理负坐标副屏，点击热区按 `devicePixelRatio` 换算后外扩 `±4px` 上报。

## Elevation & Depth

本系统采用**暗色磨砂玻璃 + 顶部 1px 内高光 + 柔和底投影**的混合景深策略，而嵌入式设置页则完全采用**扁平轻透描边层阶（Flat Tonal Layering）**，不施加外部投影，以免与宿主原生设置页割裂。

### Shadow Vocabulary
- **Floating Bubble Elevation** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08–0.14), 0 8px 20px -6px rgba(0, 0, 0, 0.48–0.55)`): 桌面与输入框冒泡气泡、审批卡片，配合 `backdrop-filter: blur(14px–16px) saturate(140%)`。
- **Chat Panel Elevation** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08–0.12), 0 12px 28px -8px rgba(0, 0, 0, 0.55)`): 聊天对话弹层，配合 `backdrop-filter: blur(18px) saturate(140%)`。
- **Settings Card Highlight** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07)` 深色 / `0.65` 浅色): 仅保留顶部 1px 折光高光线，无外阴影。
- **Character Grounding Shadow**: 输入框角色脚下使用径向渐变投影（`radial-gradient(ellipse, rgba(139, 92, 246, 0.45), transparent 72%)`）与精灵图 `drop-shadow(0 2px 5px rgba(0,0,0,0.45))`。

### Named Rules
**The Flat-In-Host, Glass-On-Float Rule.** 嵌入 Antigravity 设置页的卡片禁止添加外投影与 `backdrop-filter`；只有悬浮于内容或桌面之上的气泡/弹层才使用磨砂玻璃与投影分离层级。

## Shapes

整体形体语言为**柔和胶囊与圆润卡片（Soft Rounded Geometry）**，兼顾二次元亲和力与 Windows 11 Fluent 圆角语汇：
- **大弹层容器（`16px`）**：聊天面板（`.chat-panel` / `.gp-chat-pop`）。
- **设置分组卡片（`14px`）**：设置页 `.gps-card`。
- **悬浮气泡与审批卡（`12px`）**：`.bubble`、`.gp-toast`、`.conf-card`、`.gp-card`、输入框容器。
- **表单控件与皮肤卡（`10px`）**：皮肤选项卡、分段控件外框、幽灵按钮、输入框、折叠区。
- **内嵌激活项与快捷动作键（`7px–8px`）**：分段按钮选中项（`7px`）、审批动作键（`7px`）、发送键（`8px`）。
- **全胶囊（`999px`）**：状态徽章、一键接茬胶囊、记忆标签、开关轨道、悬浮工具条、状态圆点。
- **描边规范**：统一使用 `1px solid` 极低透明度中性白/黑描边（`0.08–0.14`），激活或悬停态切换为 `--pet-accent` 或提高至 `0.22–0.28`。

## Components

### Floating Speech Bubbles (`.bubble` / `.gp-toast`)
- **Character**: 轻巧、即看即走的伴随式状态与闲聊浮泡，承载 1–3 行中文台词及 1–2 个一键接茬胶囊。
- **Shape & Surface**: `12px` 圆角、`1px` 玻璃描边、深色磨砂底板、`padding: 7px 12px`。
- **Motion**: 输入框气泡出现时执行 `gpToastPop`（`200ms cubic-bezier(0.22, 1, 0.36, 1)` 上浮 4px 淡入）；桌面气泡静态常驻并支持拖拽移动窗口与单击展开聊天。
- **States**: 审批等待时切换 `.approval-warn` 琥珀描边；悬停设置 `__gpAmbHover = true` 暂缓过期消失。

### Streaming Chat Panel (`.chat-panel` / `.gp-chat-pop`)
- **Character**: 按需展开的轻对话窗，桌面端支持历史会话切换与右上角拖拽调尺寸，输入框端聚焦单轮快捷对话与斜杠口令。
- **Shape & Surface**: `16px` 圆角、`padding: 12px 14px`，输入条高度 `36px`（`12px` 圆角），聚焦时呈现 `2px` `--pet-accent-soft` 外环。
- **Send Button**: `26×26px`（`8px` 圆角），就绪态以 `--pet-accent` 填充并配 `--pet-accent-fg` 箭头图标。

### Settings Cards & Controls (`#ag-gemini-pet-settings-sec`)
- **Character**: 高扫描密度的原生感嵌入式配置面板，每次改动即时下发并在卡片右上角以 `1.2s` 淡入淡出展示「已保存」。
- **Skin Selector (`.gps-skin-grid` / `.gps-skin-card`)**: 网格排布，左侧 `10px` 皮肤主色圆点带 `2px` 半透明外环，选中态以 `--pet-accent` 描边 + `--pet-accent-soft` 填充。
- **Segmented Control (`.gps-seg` / `.gps-btn`)**: `10px` 槽框包裹 `7px` 选项键，未选中 `opacity: 0.74`，选中态提升至 `opacity: 1` + 点缀色描边与浅底。
- **Toggle Switch (`.gps-toggle`)**: `34×19px` 胶囊轨道 + `15px` 白色滑块，开启时轨道转为 `--pet-accent` 并以弹性曲线（`cubic-bezier(0.34, 1.32, 0.64, 1)`）右移 `15px`。
- **Two-Step Danger Button (`.gps-ghost-btn.gps-danger`)**: 首次点击进入 `2.6s` 武装态（「再点确认」），防误触清空记忆/会话/API Key。

### Motion Cadence (Character & UI)
- **角色待机与情绪**：全部基于 GPU 合成属性 `transform` / `opacity`——慢呼吸浮空（`3.2s`）、趴着呼吸（`2.8s`）、休眠呼吸（`3.6s`）、庆祝弹性跳（`0.95s cubic-bezier(0.22, 1, 0.36, 1)`）、5 层骨骼拎起摆动（`0.38s–0.65s`）。
- **UI 过渡**：微交互统一 `120ms–200ms ease` / `cubic-bezier(0.22, 1, 0.36, 1)`；全站遵守 `@media (prefers-reduced-motion: reduce)` 与桌面节能态 `.power-save * { animation-play-state: paused !important; }`。

## Do's and Don'ts

### Do:
- **Do** 严格通过 `--pet-accent`、`--pet-accent-soft`、`--pet-accent-ring`、`--pet-accent-fg` 四枚 CSS 变量传递皮肤点缀色，保证 `default` / `sakura` / `cyber` / `moonlight` 与未来社区 `skin.json` 同步一致。
- **Do** 在桌面透明窗口的 DOM 尺寸或可见性变化后，通过 `requestAnimationFrame(pushHitRects)` 同步更新 Win32 点击穿透热区。
- **Do** 为所有危险操作（清空记忆、清空会话、清除 API Key）保留二次点击武装确认，避免弹窗打断宿主设置流。
- **Do** 在审批倒计时、额度百分比与统计数字上使用 `font-variant-numeric: tabular-nums` 防止字符宽度抖动。

### Don't:
- **Don't** 为 `gemini-pet` 新增独立 Antigravity 侧边栏面板；所有可视化配置必须保留在宿主设置页底部。
- **Don't** 在桌面透明窗口引入大面积高频重绘的动态模糊动画、非合成层位移动画或阻断点击穿透的全屏透明遮罩。
- **Don't** 在设置页中硬编码深色专属文字色或背景色，破坏浅色宿主（`data-gps-theme="light"`）下的对比度。
- **Don't** 使用系统彩色 Emoji 充当工具条或审批卡片的功能图标，优先使用统一线宽的轻量内联 SVG。
