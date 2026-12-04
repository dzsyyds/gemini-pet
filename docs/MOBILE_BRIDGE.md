# `gemini-pet` × `antigravity_phone_chat` 手机控制台对接文档

> 本文档面向运行在同一台 PC 本机的 `antigravity_phone_chat` 后端。由 `gemini-pet`（`127.0.0.1:47921`）独占管理 CDP `9000` 端口与本地 Hook/Transcript，`antigravity_phone_chat` 只需通过以下受鉴权 HTTP + SSE 接口订阅状态并下发远程审批。

---

## 1. 基础地址与鉴权

- **Base URL**：`http://127.0.0.1:47921`（仅监听本机回环，禁止外网直连）
- **Token 文件路径**（按顺序读取并 `.trim()`）：
  1. `%USERPROFILE%\.gemini\antigravity\plugin_data\gemini-pet\hub.token`
  2. `%USERPROFILE%\.gemini\config\plugins\gemini-pet\data\hub.token`
- **鉴权方式**：
  - HTTP 请求头：`X-Gemini-Pet-Token: <HUB_TOKEN>`
  - SSE 建连也支持 Query 参数：`?token=<HUB_TOKEN>`
- **常见错误码**：`401`（缺/错 Token）、`403`（非法 Host 或外部浏览器 Origin）、`400`（参数非法）、`404`（待确认 ID 不存在）。

---

## 2. 接口清单

### 2.1 获取精简只读快照：`GET /bridge/snapshot`
适用于手机端冷启动或断线重连拉取当前全貌：

```json
{
  "ok": true,
  "ts": 1795930000000,
  "cdp": { "port": 9000, "attachedPages": 1 },
  "userAway": false,
  "idleSec": 12,
  "agent": {
    "busy": true,
    "status": "waiting_approval",
    "role": "Gemini 娘",
    "actionText": "等待确认执行终端命令",
    "modelName": "Gemini",
    "elapsedSec": 14,
    "subagentCount": 1,
    "lastTurnTokenReport": ""
  },
  "quotaAlert": { "active": false, "message": "", "updatedAt": 0 },
  "ambientBubble": {
    "id": "a1b2c3d4e5",
    "event": "long_turn_done",
    "text": "大活收工啦✦ 辛苦主人喵！",
    "mood": "celebrating",
    "source": "llm",
    "createdAt": 1795929995000
  },
  "pendingConfirmations": [
    {
      "id": "conf-abc123",
      "sessionId": "conv-uuid",
      "kind": "approval",
      "projectName": "gemini-pet",
      "projectColor": "#38bdf8",
      "sessionTitle": "修复桌面端掉落",
      "summary": "发现待确认按钮 (Allow/Reject)",
      "toolName": "run_command",
      "elapsedSec": 12,
      "canQuickAction": true,
      "isBackground": true,
      "remindCount": 0
    }
  ],
  "totalPendingCount": 1
}
```

> **离座路由建议**：当 `userAway === true`（本机键鼠空闲 `>= 3 分钟`）时再给手机端发强通知/震动；`userAway === false` 时人在电脑前，仅桌宠提醒、手机端静默更新即可。

### 2.2 订阅实时事件流：`GET /bridge/events`（SSE）
- 每条事件帧均携带单调递增 `id: <eventId>`；建连后默认收到一条 `event: snapshot` 全量轻量快照；每 `20s` 发送 `: ping\n\n` 保活心跳。
- **断线重放（`Last-Event-ID` / `?lastEventId=`）**：重连时携带 `Last-Event-ID` 请求头或 `?lastEventId=<id>` 参数，若位于 64 条 / 120s 环形缓冲窗口内则按序无损补发增量帧；若已超窗或 Hub 重启则自动回退下发全量 `event: snapshot`。
- 增量事件类型：
  - `event: confirmation_updated`：`{ ts, userAway, pendingConfirmations, totalPendingCount }`
  - `event: agent_status`：`{ ts, agent }`
  - `event: quota_alert`：`{ ts, active, message }`
  - `event: turn_done`：`{ ts, sessionId, projectName, summary, tokenReport, elapsedSec }`
  - `event: user_away`：`{ ts, userAway, idleSec }`
  - `event: remote_resolved`：`{ ts, id, sessionId, decision, source, acted }`

### 2.3 下发远程审批决策：`POST /confirmations/:id/resolve`
- **请求体**：
  ```json
  {
    "decision": "allow",
    "source": "phone",
    "note": "可选备注",
    "ackHighRisk": false,
    "confirmToken": "高危二次确认令牌（可选）"
  }
  ```
  `decision` 取值：`"allow"` | `"reject"` | `"dismiss"`。
- **高危审批二次确认**：当待确认项 `riskLevel === "high"`（如 `rm -rf`、`git push --force`、`irm | iex`、敏感凭据路径）且远程下发 `"allow"` 时，未携带 `ackHighRisk: true` 或匹配 `confirmToken` 将返回 `409`：
  `{"ok":false,"error":"high_risk_confirmation_required","id":"...","riskLevel":"high","riskReasons":[...],"confirmToken":"..."}`（`"reject"` / `"dismiss"` 永远直接放行）。
- **返回体**：
  - 成功经 CDP 执行并销账：`{"ok":true,"id":"...","source":"phone","acted":true,"decision":"allow"}`（同时桌面桌宠自动播庆祝动画与轻音效）；
  - 60 秒内重复点击（弱网幂等）：`{"ok":true,"alreadyResolved":true,"id":"...","decision":"allow","acted":true}`；
  - 无法唯一安全点击按钮：`{"ok":true,"id":"...","source":"phone","acted":false,"reason":"not_quick_actionable","fallbackFocused":true}`。

---

## 3. 联调 `curl` 示例（PowerShell / Bash）

```bash
# 读取本机 Token（Git Bash / WSL 示例；PowerShell 用 Get-Content）
TOKEN=$(cat "$USERPROFILE/.gemini/antigravity/plugin_data/gemini-pet/hub.token" | tr -d '\r\n')

# 1. 拉取精简快照
curl -s -H "X-Gemini-Pet-Token: $TOKEN" http://127.0.0.1:47921/bridge/snapshot

# 2. 订阅分类型 SSE 事件流
curl -N -H "X-Gemini-Pet-Token: $TOKEN" http://127.0.0.1:47921/bridge/events

# 3. 手机端远程批准某条待确认卡片（替换 <CONF_ID>）
curl -s -X POST \
  -H "Content-Type: application/json" \
  -H "X-Gemini-Pet-Token: $TOKEN" \
  -d '{"decision":"allow","source":"phone"}' \
  http://127.0.0.1:47921/confirmations/<CONF_ID>/resolve
```
