# Changelog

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
