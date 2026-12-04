import {
  describeTool,
  parseTranscriptIncremental as runTranscriptParse,
} from '../transcript-parser.mjs';

export function createAntigravityAdapter() {
  function normalizeHook(rawHook, nowMs = Date.now()) {
    if (!rawHook || typeof rawHook !== 'object') return null;
    const eventName = String(rawHook.hookEventName || rawHook.eventName || '').trim();
    const sessionId = String(rawHook.conversationId || '').trim();
    if (!sessionId) return null;

    const toolName = String(rawHook.toolCall?.name || rawHook.toolName || '').trim();
    const workspacePath = String(
      rawHook.workspacePath ||
      (Array.isArray(rawHook.workspacePaths) ? rawHook.workspacePaths[0] : '') ||
      ''
    ).trim();

    let status = 'thinking';
    let actionText = '';

    if (eventName === 'SessionStart') {
      status = 'thinking';
      actionText = '新会话开启！Gemini 娘已就位~';
    } else if (eventName === 'PermissionRequest' || eventName === 'WaitingForApproval') {
      const tName = toolName || '工具';
      status = 'waiting_approval';
      actionText = `⏳ 主人！「${tName}」正在等 Allow/Reject 确认喵！`;
    } else if (eventName === 'PostToolUse') {
      if (rawHook.error) {
        status = 'error';
        actionText = `工具 ${toolName} 执行遇到异常`;
      } else {
        const desc = describeTool(toolName, rawHook.toolCall?.args || {});
        if (desc) {
          status = desc.status;
          actionText = desc.text;
        }
      }
    } else if (eventName === 'Stop') {
      if (rawHook.error) {
        status = 'error';
        actionText = '执行中止，遇到了一些报错…';
      } else if (rawHook.terminationReason === 'USER_CANCELED') {
        status = 'idle';
        actionText = '已按你的要求暂停啦，随时叫我~';
      } else {
        status = 'celebrating';
        actionText = '本轮任务完成！快来看看成果吧~';
      }
    }

    return {
      adapterId: 'antigravity',
      source: 'hook',
      eventName,
      sessionId,
      status,
      actionText,
      toolName: toolName || undefined,
      workspacePath: workspacePath || undefined,
      ts: nowMs,
    };
  }

  function parseTranscript(convState, opts = {}) {
    return runTranscriptParse(convState, opts);
  }

  return {
    id: 'antigravity',
    displayName: 'Antigravity',
    normalizeHook,
    parseTranscript,
  };
}
