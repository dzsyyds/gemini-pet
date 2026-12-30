import fs from 'node:fs';
import { classifyPlanPrompt } from './confirmation-store.mjs';
import { extractTurnReaction, makeTurnId } from '../ui/src/shared/reaction-extractor.js';

export function unquoteArg(v) {
  if (v === undefined || v === null) return '';
  if (typeof v !== 'string') return JSON.stringify(v);
  const trimmed = v.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith('{') && trimmed.endsWith('}'))) {
    try {
      const parsed = JSON.parse(trimmed);
      return typeof parsed === 'string' ? parsed : JSON.stringify(parsed);
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

export function shortBase(p) {
  const s = unquoteArg(p).replace(/\\/g, '/');
  if (!s) return '';
  const parts = s.split('/').filter(Boolean);
  return parts[parts.length - 1] || s;
}

export function cleanUserInput(text) {
  if (!text) return '';
  let s = String(text);
  const m = s.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/);
  if (m) s = m[1];
  s = s.replace(/\s+/g, ' ').trim();
  return s.length > 48 ? s.slice(0, 48) + '…' : s;
}

export function fileUriToPath(uri) {
  if (!uri || !uri.startsWith('file://')) return uri;
  const p = decodeURIComponent(uri.replace(/^file:\/+/, ''));
  if (/^[a-zA-Z]:/.test(p)) return p.replace(/\//g, '\\');
  return '/' + p;
}

export function describeTool(toolName, rawArgs = {}) {
  const name = String(toolName || '').toLowerCase();
  const p = shortBase(rawArgs.Path || rawArgs.path || rawArgs.TargetFile || rawArgs.AbsolutePath);
  const cmd = unquoteArg(rawArgs.toolSummary || rawArgs.CommandLine || rawArgs.command);
  const q = unquoteArg(rawArgs.query || rawArgs.Url || rawArgs.url);
  const role = unquoteArg(rawArgs.Role || rawArgs.role);
  const typeName = unquoteArg(rawArgs.TypeName || rawArgs.typeName);
  const intent = unquoteArg(rawArgs.intention || rawArgs.Description);

  if (name === 'read_file' || name === 'view_file') {
    return { status: 'reading', text: p ? `正在阅读 ${p}` : '正在查阅文件…' };
  }
  if (name === 'edit_file' || name === 'write_file' || name === 'replace_file_content' || name === 'multi_replace_file_content') {
    return { status: 'writing', text: p ? `正在编写 ${p}` : '正在修改代码…' };
  }
  if (name === 'run_command' || name === 'send_command_input') {
    const shortCmd = cmd.length > 28 ? cmd.slice(0, 28) + '…' : cmd;
    return { status: 'terminal', text: shortCmd ? `正在执行：${shortCmd}` : '正在运行终端命令…' };
  }
  if (name === 'search_web' || name === 'search_marketplace') {
    const shortQ = q.length > 26 ? q.slice(0, 26) + '…' : q;
    return { status: 'searching', text: shortQ ? `正在检索：${shortQ}` : '正在联网查找资料…' };
  }
  if (name === 'webview_browser') {
    const shortI = intent.length > 28 ? intent.slice(0, 28) + '…' : intent;
    return { status: 'browser', text: shortI ? `正在浏览网页：${shortI}` : '正在操作浏览器…' };
  }
  if (name === 'invoke_subagent') {
    return {
      status: 'delegating',
      text: `正在派发子代理：${role || typeName || '小助手'}`,
    };
  }
  if (name === 'send_message') {
    return { status: 'delegating', text: '正在和子代理沟通进度…' };
  }
  if (name === 'swarm') {
    return { status: 'delegating', text: '正在调度代理团队协作…' };
  }
  if (name === 'ask_question') {
    return { status: 'waiting', text: '正在等你选择或回答问题呀~' };
  }
  if (name === 'update_focus' || name === 'update_steps') {
    const focus = unquoteArg(rawArgs.focus);
    return { status: 'thinking', text: focus ? `推进中：${focus}` : '正在整理任务进度…' };
  }
  if (name === 'manage_task' || name === 'manage_subagents') {
    return { status: 'reading', text: '正在查看后台任务与子代理状态…' };
  }
  if (name === 'call_mcp_tool') {
    const tn = unquoteArg(rawArgs.ToolName);
    return { status: 'writing', text: tn ? `正在调用 MCP 工具：${tn}` : '正在调用插件工具…' };
  }
  if (!name) return null;
  return { status: 'writing', text: `正在执行 ${toolName}…` };
}

export function formatTokensShort(n) {
  const num = Number(n || 0);
  if (!Number.isFinite(num) || num <= 0) return '0';
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(Math.round(num));
}

export function buildTurnTokenReport(conv) {
  const inTok = Number(conv?.turnInputTokens || 0);
  const outTok = Number(conv?.turnOutputTokens || 0);
  const cacheTok = Number(conv?.turnCacheReadTokens || 0);
  const freshTok = inTok + outTok;
  if (freshTok <= 0 && cacheTok <= 0) return '';
  return `📊 本轮耗 ${formatTokensShort(freshTok)} tok（输出 ${formatTokensShort(outTok)} · 新输入 ${formatTokensShort(inTok)}${cacheTok > 0 ? ` · 缓存 ${formatTokensShort(cacheTok)}` : ''}）`;
}

export function detectCompactEvent(step) {
  if (!step || typeof step !== 'object') return null;
  const t = String(step.type || '').toUpperCase();
  const content = typeof step.content === 'string' ? step.content : '';
  const isStructuredType = t === 'CHECKPOINT' || t === 'CONTEXT_COMPACT' || t === 'COMPACT';
  const isStrictGenericOrSys =
    (t === 'GENERIC' || t === 'SYSTEM_MESSAGE') &&
    content.length > 0 &&
    !content.includes('<USER_REQUEST>') &&
    (/(^|\n)\s*<CONTEXT_SUMMARY>/i.test(content) ||
      /\b(auto-?compact|context\s+compacted|conversation\s+compacted|compacted\s+chat)\b/i.test(content) ||
      /\[antimetro\][^\n]*compact/i.test(content));

  if (!isStructuredType && !isStrictGenericOrSys) return null;

  const beforeTok = Number(step.tokens_before || step.before_tokens || 0);
  const afterTok = Number(step.tokens_after || step.after_tokens || step.token_count || 0);
  let tokenReport = '';
  if (beforeTok > 0 && afterTok > 0) {
    tokenReport = `${formatTokensShort(beforeTok)} → ${formatTokensShort(afterTok)}`;
  } else if (afterTok > 0) {
    tokenReport = `当前 ${formatTokensShort(afterTok)} tok`;
  }
  return {
    summary: tokenReport ? `上下文已自动压缩瘦身（${tokenReport}）` : '上下文已自动压缩瘦身',
    tokenReport,
    sig: `${t}:${step.created_at || ''}:${afterTok || content.slice(0, 32)}`,
  };
}

export function parseTranscriptIncremental(conv, deps) {
  if (!conv?.transcriptPath || !fs.existsSync(conv.transcriptPath)) return false;
  const {
    conversations,
    stats,
    settings,
    getOrCreateConv,
    formatSwarmPraise,
    saveStats,
    onActiveMain,
    onSessionAdvanced,
    onPlanReview,
    onTurnDone,
    onCompact,
    onError,
    nowMs,
  } = deps;

  let changed = false;
  try {
    const stat = fs.statSync(conv.transcriptPath);
    if (stat.size < conv.transcriptOffset) {
      conv.transcriptOffset = 0;
    }
    if (stat.size <= conv.transcriptOffset) return false;
    const isInitialCatchup = conv.transcriptOffset === 0;
    const fd = fs.openSync(conv.transcriptPath, 'r');
    const len = stat.size - conv.transcriptOffset;
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, conv.transcriptOffset);
    fs.closeSync(fd);

    const text = buf.toString('utf8');
    const lastNewline = text.lastIndexOf('\n');
    if (lastNewline === -1) return false;
    const chunk = text.slice(0, lastNewline + 1);
    conv.transcriptOffset += Buffer.byteLength(chunk, 'utf8');

    const now = typeof nowMs === 'function' ? nowMs() : Date.now();
    for (const line of chunk.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      let step;
      try {
        step = JSON.parse(trimmed);
      } catch {
        continue;
      }

      const stepTime = step.created_at ? Date.parse(step.created_at) : now;
      const isRecent = !Number.isNaN(stepTime) && now - stepTime < 90000;
      let stepChanged = false;

      const compactInfo = detectCompactEvent(step);
      if (compactInfo) {
        if (!conv.parentId && !isInitialCatchup && isRecent && conv.lastCompactSig !== compactInfo.sig) {
          conv.lastCompactSig = compactInfo.sig;
          if (typeof onCompact === 'function') onCompact(conv, compactInfo);
        }
        stepChanged = true;
      } else if (step.type === 'USER_INPUT' && step.content) {
        const cleaned = cleanUserInput(step.content);
        if (cleaned) {
          conv.lastPrompt = cleaned;
          if (!conv.completedByParent) {
            conv.active = true;
            conv.finishedAt = null;
            conv.turnStartedAt = stepTime || now;
            conv.turnToolCount = 0;
            conv.turnHookToolCount = 0;
            conv.turnTranscriptToolCount = 0;
            conv.turnInputTokens = 0;
            conv.turnCacheReadTokens = 0;
            conv.turnOutputTokens = 0;
            conv.turnLlmCalls = 0;
            conv.lastTurnTokenReport = '';
            conv.reactionText = '';
            conv.turnId = '';
            conv.reactionTurnStartedAt = conv.turnStartedAt;
            conv.lastCommand = '';
            if (!conv.parentId) {
              conv.status = 'thinking';
              conv.actionText = `收到新任务：${cleaned}`;
              conv.praiseLine = '';
              if (typeof onActiveMain === 'function') onActiveMain(conv.id);
              if (typeof onSessionAdvanced === 'function') onSessionAdvanced(conv);
            }
          }
          stepChanged = true;
        }
      } else if (step.type === 'PLANNER_RESPONSE') {
        if (step.model) conv.modelName = step.model;
        const inTok = Number(step.input_tokens || 0);
        const cacheTok = Number(step.cache_read_tokens || 0);
        const outTok = Number(step.output_tokens || 0);
        if (inTok > 0 || cacheTok > 0 || outTok > 0) {
          conv.turnInputTokens = (conv.turnInputTokens || 0) + inTok;
          conv.turnCacheReadTokens = (conv.turnCacheReadTokens || 0) + cacheTok;
          conv.turnOutputTokens = (conv.turnOutputTokens || 0) + outTok;
          conv.turnLlmCalls = (conv.turnLlmCalls || 0) + 1;
        }
        const calls = Array.isArray(step.tool_calls) ? step.tool_calls : [];

        if (calls.length > 0) {
          for (const tc of calls) {
            if (tc.name === 'invoke_subagent') {
              conv.pendingSubagentMeta.push({
                role: unquoteArg(tc.args?.Role) || '子代理助手',
                typeName: unquoteArg(tc.args?.TypeName) || 'subagent',
                createdAt: stepTime || now,
              });
            }
          }
          if (!conv.completedByParent) {
            conv.active = true;
            conv.finishedAt = null;
            conv.turnTranscriptToolCount = (conv.turnTranscriptToolCount || 0) + calls.length;
            const prevCount = conv.turnToolCount || 0;
            const nextCount = Math.max(prevCount, conv.turnTranscriptToolCount);
            const delta = nextCount - prevCount;
            conv.turnToolCount = nextCount;
            if (!isInitialCatchup && stats && delta > 0) stats.toolCalls += delta;
            const mainCall =
              calls.find((c) => c.name !== 'update_focus' && c.name !== 'update_steps') || calls[calls.length - 1];
            conv.pendingToolName = mainCall.name || '';
            conv.pendingToolSince = isRecent ? (stepTime || now) : 0;
            const callCmd = unquoteArg(mainCall.args?.CommandLine || mainCall.args?.command || '');
            if (callCmd) conv.lastCommand = callCmd;
            const desc = describeTool(mainCall.name, mainCall.args || {});
            if (desc) {
              conv.status = desc.status;
              conv.actionText = desc.text;
              conv.lastWorkSummary = desc.text;
              conv.praiseLine = '';
              stepChanged = true;
            }
            if (!conv.parentId && isRecent && typeof onPlanReview === 'function') {
              const askCall = calls.find((c) => c.name === 'ask_question');
              const artifactCall = calls.find(
                (c) =>
                  (c.name === 'write_file' || c.name === 'edit_file') &&
                  c.args?.ArtifactMetadata?.RequestFeedback === true
              );
              if (artifactCall) {
                onPlanReview(conv, desc?.text || '方案文档待审阅，等你拍板', {
                  subtype: 'artifact_plan',
                  allowQuickReply: true,
                  filePath: unquoteArg(artifactCall.args?.Path || artifactCall.args?.TargetFile || ''),
                });
              } else if (askCall) {
                onPlanReview(conv, desc?.text || '有待回答的问题', {
                  subtype: 'question',
                  allowQuickReply: false,
                });
              }
            }
          }
        } else if (step.content && !conv.completedByParent) {
          const prevToolName = conv.pendingToolName || '';
          conv.active = false;
          conv.pendingToolName = '';
          conv.pendingToolSince = 0;
          conv.finishedAt = stepTime || now;
          conv.status = isRecent ? 'celebrating' : 'idle';
          const tokRep = buildTurnTokenReport(conv);
          if (tokRep) conv.lastTurnTokenReport = tokRep;
          const reactionText = extractTurnReaction(step.content, {
            lastWorkSummary: conv.lastWorkSummary,
            lastToolName: prevToolName,
            toolCount: conv.turnToolCount || 0,
            lastCommand: conv.lastCommand || '',
          });
          conv.reactionText = reactionText;
          conv.turnId = makeTurnId(conv.id, conv.turnStartedAt || stepTime || now, step.content);
          conv.reactionTurnStartedAt = conv.turnStartedAt || 0;
          conv.praiseLine = '';
          conv.actionText = isRecent
            ? (settings?.tokenReport !== false && tokRep ? tokRep : (reactionText || '已完成本轮回复'))
            : '正在待机，随时准备开工喵~';
          if (!conv.parentId && isRecent) {
            const planPrompt = classifyPlanPrompt(step.content);
            if (planPrompt.matched && typeof onPlanReview === 'function') {
              onPlanReview(conv, String(step.content).replace(/\s+/g, ' ').trim().slice(0, 64), {
                subtype: planPrompt.subtype,
                allowQuickReply: planPrompt.allowQuickReply,
              });
            } else if (typeof onTurnDone === 'function') {
              onTurnDone(conv);
            }
          }
          stepChanged = true;
        } else if (step.thinking && !conv.completedByParent) {
          conv.active = true;
          conv.status = 'thinking';
          conv.actionText = '正在认真思考与整理回复…';
          conv.praiseLine = '';
          stepChanged = true;
        }
      } else if (step.type === 'GENERIC' && typeof step.content === 'string') {
        if (step.content.includes('Created the following subagent') && step.content.includes('conversationId')) {
          const cidMatch = step.content.match(/"conversationId":\s*"([^"]+)"/);
          const logMatch = step.content.match(/"logAbsoluteUri":\s*"([^"]+)"/);
          if (cidMatch) {
            const subId = cidMatch[1];
            const meta = conv.pendingSubagentMeta.shift() || { role: '子代理小分身', typeName: 'subagent', createdAt: stepTime };
            const subAgeOk = now - (meta.createdAt || stepTime || now) < 600000;
            const subConv = getOrCreateConv(subId, {
              parentId: conv.id,
              role: meta.role,
              typeName: meta.typeName,
              transcriptPath: logMatch ? fileUriToPath(logMatch[1]) : '',
              forceRole: true,
            });
            if (!subConv.completedByParent) {
              subConv.active = subAgeOk;
              subConv.status = subAgeOk ? 'thinking' : 'idle';
              subConv.actionText = `已出动！正在执行「${meta.role}」…`;
              subConv.updatedAt = stepTime || now;
              if (!isInitialCatchup && stats) stats.subagentsSpawned += 1;
            }
            stepChanged = true;
          }
        }
      } else if (step.type === 'SYSTEM_MESSAGE' && typeof step.content === 'string') {
        const senderMatch = step.content.match(/sender=([0-9a-f-]{36})(?![/\w-])/);
        if (senderMatch) {
          const sub = conversations.get(senderMatch[1]);
          if (sub && sub.id !== conv.id && sub.parentId) {
            sub.completedByParent = true;
            sub.status = isRecent ? 'praised' : 'celebrating';
            sub.actionText = isRecent ? '完成！被主身摸头夸奖中~ ✨' : '任务完成！向主身汇报成果中~';
            sub.active = false;
            sub.finishedAt = stepTime || now;
            sub.updatedAt = stepTime || now;
            if (!conv.parentId && isRecent) {
              conv.status = 'praising';
              conv.actionText = `@${sub.role} 这部分已接手，辛苦啦~`;
              conv.praiseLine = formatSwarmPraise(sub);
              conv.praiseUntil = now + 9500;
            }
            stepChanged = true;
          }
        }
      }

      if (stepChanged) {
        changed = true;
        conv.updatedAt = stepTime || now;
        conv.lastActivityAt = now;
      }
    }
    if (!isInitialCatchup && changed && typeof saveStats === 'function') saveStats();
  } catch (e) {
    if (typeof onError === 'function') onError(String(e && e.stack ? e.stack : e));
    return changed;
  }
  return changed;
}
