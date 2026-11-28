import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createComposerBridge } from './cdp-composer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.GEMINI_PET_PORT || 47921);

function resolveDataDir() {
  const arg = process.argv.find((a) => a.startsWith('--data-dir='));
  if (arg) return arg.slice('--data-dir='.length);
  if (process.env.PLUGIN_DATA) return process.env.PLUGIN_DATA;
  return path.join(PLUGIN_ROOT, 'data');
}

const DATA_DIR = resolveDataDir();
fs.mkdirSync(DATA_DIR, { recursive: true });
const SETTINGS_PATH = path.join(DATA_DIR, 'settings.json');
const STATS_PATH = path.join(DATA_DIR, 'stats.json');
const MEMORY_PATH = path.join(DATA_DIR, 'memory.json');
const PET_EXE_PATH = path.join(PLUGIN_ROOT, 'win32', 'bin', 'GeminiPet.exe');
const DESKTOP_HTML_PATH = path.join(PLUGIN_ROOT, 'ui', 'desktop.html');
const PET_PID_PATH = path.join(
  process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
  'GeminiPetWebView2',
  'pet.pid'
);

const DEFAULT_SETTINGS = {
  displayMode: 'both', // 'both' | 'in_app' | 'desktop'
  praiseMode: true,    // 夸夸台词模式
  quotaAlert: true,    // 低额度预警开关
  quotaThreshold: 5,   // 低额度预警阈值百分比 (1-50)
  tokenReport: true,   // 每次运行完汇报本轮 Token 消耗
  desktopAttach: true, // 桌面宠吸附到活动窗口顶部
  typingSync: true,    // 敲代码节奏微动作同步
  pomodoroMin: 45,     // 久坐/喝水提醒间隔分钟数 (0=关闭)
  skin: 'default',     // 角色皮肤包 ('default' | 'sakura' | 'cyber' | 'moonlight' | ...)
  pixelProps: true,    // 输入框边沿像素小伙伴 & 小盆栽挂件
  desktopVisible: true,
  scale: 1.0,
};

let settings = { ...DEFAULT_SETTINGS };
try {
  if (fs.existsSync(SETTINGS_PATH)) {
    settings = { ...DEFAULT_SETTINGS, ...JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8')) };
  }
} catch {
  settings = { ...DEFAULT_SETTINGS };
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

let stats = { date: todayKey(), turnsDone: 0, subagentsSpawned: 0, toolCalls: 0, headpats: 0 };
try {
  if (fs.existsSync(STATS_PATH)) {
    const loaded = JSON.parse(fs.readFileSync(STATS_PATH, 'utf8'));
    if (loaded.date === todayKey()) stats = { ...stats, ...loaded };
  }
} catch {}

function saveSettings() {
  try {
    fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2), 'utf8');
  } catch {}
}

function saveStats() {
  try {
    if (stats.date !== todayKey()) {
      stats = { date: todayKey(), turnsDone: 0, subagentsSpawned: 0, toolCalls: 0, headpats: 0 };
    }
    fs.writeFileSync(STATS_PATH, JSON.stringify(stats, null, 2), 'utf8');
  } catch {}
}

/** @type {Map<string, any>} */
const conversations = new Map();
/** @type {Set<http.ServerResponse>} */
const sseClients = new Set();
let activeMainId = null;
let desktopProcess = null;
let desktopRunningCached = false;
let lastHookDebug = null;
let lastParseError = null;
let lastBreakAt = Date.now();
let lastBreakRemindAt = 0;
let lastVisionResult = null; // { text, title, ts }

let memory = { recentErrors: [], topTools: {}, lastTopics: [], totalTurns: 0 };
try {
  if (fs.existsSync(MEMORY_PATH)) {
    memory = { ...memory, ...JSON.parse(fs.readFileSync(MEMORY_PATH, 'utf8')) };
  }
} catch {}

function saveMemory() {
  try {
    memory.recentErrors = (memory.recentErrors || []).slice(-6);
    memory.lastTopics = (memory.lastTopics || []).slice(-6);
    const raw = JSON.stringify(memory);
    if (Buffer.byteLength(raw, 'utf8') < 18000) {
      fs.writeFileSync(MEMORY_PATH, raw, 'utf8');
    }
  } catch {}
}

function recordToolMemory(toolName, hadError, errText) {
  if (toolName) {
    memory.topTools[toolName] = (memory.topTools[toolName] || 0) + 1;
  }
  if (hadError && errText) {
    memory.recentErrors.push({ text: String(errText).slice(0, 60), ts: Date.now() });
    if (memory.recentErrors.length > 6) memory.recentErrors.shift();
  }
  saveMemory();
}

function buildContextQuip(now) {
  const hr = new Date(now).getHours();
  const workMin = Math.floor((now - lastBreakAt) / 60000);
  const recentErr = memory.recentErrors?.[memory.recentErrors.length - 1];
  if (recentErr && now - recentErr.ts < 900000) {
    return `刚才那条报错「${recentErr.text.slice(0, 18)}…」搞定了吗喵？需要我再帮你盯着吗~`;
  }
  if (hr >= 23 || hr < 5) {
    return `夜深啦（${hr}点多），今天已陪主人跑完 ${stats.turnsDone} 轮啦，注意护眼早点歇息喵~`;
  }
  if (workMin >= 30) {
    return `主人已经连续专注 ${workMin} 分钟了呢，喝口水活动下肩膀吧喵💧`;
  }
  if (stats.turnsDone >= 10) {
    return `今天战果丰硕！已累计推进 ${stats.turnsDone} 轮任务、${stats.toolCalls} 次工具调用✦`;
  }
  return '';
}

let lastPraiseIdx = -1;

function summarizeWorkForPraise(conv) {
  let raw = String(conv?.lastWorkSummary || conv?.actionText || '').trim();
  if (!raw || /待机|完成|摸头|思考下一步|已出动/.test(raw)) return '';
  raw = raw.replace(/^正在(执行：?|阅读|编写|修改|检索：?|浏览网页：?|调用插件工具：?|调用 MCP 工具：?)\s*/, '');
  raw = raw.replace(/[…~.]+$/, '').trim();
  if (raw.length > 18) raw = raw.slice(0, 18) + '…';
  return raw;
}

function formatSwarmPraise(subConv) {
  const role = subConv?.role && subConv.role !== 'Gemini 娘' ? subConv.role : '分身';
  const work = summarizeWorkForPraise(subConv);
  const templates = work
    ? [
        `@${role} 辛苦！「${work}」这块核对得很稳，我接着并入主线。`,
        `漂亮，@${role} 把「${work}」交接得非常干净，省了不少排查时间~`,
        `收到 @${role} 的回报，「${work}」细节都对齐了，剩下交给我收尾！`,
        `@${role} 效率真高，「${work}」这一步打通得很关键！`,
        `好活 @${role}，「${work}」搞定后主线思路立马通透多了~`,
        `@${role} 干得利落！「${work}」成果我已接手，可以先歇口气~`,
      ]
    : [
        `@${role} 回报收到了，切入点找得很准，多谢支援！`,
        `辛苦 @${role} 补位！这块交接得很及时，我继续往下推进。`,
        `@${role} 干得漂亮，结论清晰直接，可以直接合并进主流程啦~`,
        `收到 @${role} 的结果，这段衔接非常顺滑！`,
        `多谢 @${role} 兜底确认，可以放心进入下一步了~`,
      ];
  lastPraiseIdx = (lastPraiseIdx + 1) % templates.length;
  return templates[lastPraiseIdx];
}

function formatMainTurnPraise() {
  const lines = [
    '主线这一步推进很稳，改完也核对顺手啦~',
    '这段活收尾干净利落，随时准备接下一棒！',
    '节奏很丝滑，当前目标已经落袋，有新指令随时喊我~',
    '排查和收口都对齐好了，可以安心看结果啦✦',
  ];
  lastPraiseIdx = (lastPraiseIdx + 1) % lines.length;
  return lines[lastPraiseIdx];
}

function unquoteArg(v) {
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

function shortBase(p) {
  const s = unquoteArg(p).replace(/\\/g, '/');
  if (!s) return '';
  const parts = s.split('/').filter(Boolean);
  return parts[parts.length - 1] || s;
}

function cleanUserInput(text) {
  if (!text) return '';
  let s = String(text);
  const m = s.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/);
  if (m) s = m[1];
  s = s.replace(/\s+/g, ' ').trim();
  return s.length > 48 ? s.slice(0, 48) + '…' : s;
}

function fileUriToPath(uri) {
  if (!uri || !uri.startsWith('file://')) return uri;
  let p = decodeURIComponent(uri.replace(/^file:\/+/, ''));
  if (/^[a-zA-Z]:/.test(p)) return p.replace(/\//g, '\\');
  return '/' + p;
}

function describeTool(toolName, rawArgs = {}) {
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

function getOrCreateConv(id, defaults = {}) {
  if (!id) return null;
  let conv = conversations.get(id);
  if (!conv) {
    conv = {
      id,
      parentId: defaults.parentId || null,
      role: defaults.role || 'Gemini 娘',
      typeName: defaults.typeName || 'main',
      status: 'idle',
      actionText: '正在待机，随时准备开工喵~',
      lastWorkSummary: '',
      praiseLine: '',
      lastPrompt: '',
      modelName: defaults.modelName || '',
      transcriptPath: defaults.transcriptPath || '',
      transcriptOffset: 0,
      pendingSubagentMeta: [],
      completedByParent: false,
      turnStartedAt: Date.now(),
      turnToolCount: 0,
      turnInputTokens: 0,
      turnCacheReadTokens: 0,
      turnOutputTokens: 0,
      turnLlmCalls: 0,
      lastTurnTokenReport: '',
      pendingToolName: '',
      pendingToolSince: 0,
      updatedAt: Date.now(),
      lastActivityAt: Date.now(),
      finishedAt: null,
      active: false,
    };
    conversations.set(id, conv);
  }
  if (defaults.parentId && !conv.parentId) conv.parentId = defaults.parentId;
  if (defaults.role && (conv.role === 'Gemini 娘' || defaults.forceRole)) conv.role = defaults.role;
  if (defaults.typeName && (conv.typeName === 'main' || defaults.forceRole)) conv.typeName = defaults.typeName;
  if (defaults.transcriptPath && !conv.transcriptPath) conv.transcriptPath = defaults.transcriptPath;
  if (defaults.modelName) conv.modelName = defaults.modelName;
  return conv;
}

function formatTokensShort(n) {
  const num = Number(n || 0);
  if (!Number.isFinite(num) || num <= 0) return '0';
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(Math.round(num));
}

function buildTurnTokenReport(conv) {
  const inTok = Number(conv?.turnInputTokens || 0);
  const outTok = Number(conv?.turnOutputTokens || 0);
  const cacheTok = Number(conv?.turnCacheReadTokens || 0);
  const freshTok = inTok + outTok;
  if (freshTok <= 0 && cacheTok <= 0) return '';
  return `📊 本轮耗 ${formatTokensShort(freshTok)} tok（输出 ${formatTokensShort(outTok)} · 新输入 ${formatTokensShort(inTok)}${cacheTok > 0 ? ` · 缓存 ${formatTokensShort(cacheTok)}` : ''}）`;
}

function parseTranscriptIncremental(conv) {
  if (!conv.transcriptPath || !fs.existsSync(conv.transcriptPath)) return false;
  let changed = false;
  try {
    const stat = fs.statSync(conv.transcriptPath);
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

    const now = Date.now();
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

      if (step.type === 'USER_INPUT' && step.content) {
        const cleaned = cleanUserInput(step.content);
        if (cleaned) {
          conv.lastPrompt = cleaned;
          if (!conv.completedByParent) {
            conv.active = true;
            conv.finishedAt = null;
            conv.turnStartedAt = stepTime || now;
            conv.turnToolCount = 0;
            conv.turnInputTokens = 0;
            conv.turnCacheReadTokens = 0;
            conv.turnOutputTokens = 0;
            conv.turnLlmCalls = 0;
            conv.lastTurnTokenReport = '';
            if (!conv.parentId) {
              conv.status = 'thinking';
              conv.actionText = `收到新任务：${cleaned}`;
              conv.praiseLine = '';
              activeMainId = conv.id;
            }
          }
          changed = true;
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
            conv.turnToolCount += calls.length;
            if (!isInitialCatchup) stats.toolCalls += calls.length;
            const mainCall =
              calls.find((c) => c.name !== 'update_focus' && c.name !== 'update_steps') || calls[calls.length - 1];
            conv.pendingToolName = mainCall.name || '';
            conv.pendingToolSince = isRecent ? (stepTime || now) : 0;
            const desc = describeTool(mainCall.name, mainCall.args || {});
            if (desc) {
              conv.status = desc.status;
              conv.actionText = desc.text;
              conv.lastWorkSummary = desc.text;
              conv.praiseLine = '';
              changed = true;
            }
          }
        } else if (step.content && !conv.completedByParent) {
          // Final text answer emitted without tool calls
          conv.active = false;
          conv.pendingToolName = '';
          conv.pendingToolSince = 0;
          conv.finishedAt = stepTime || now;
          conv.status = isRecent ? 'celebrating' : 'idle';
          const tokRep = buildTurnTokenReport(conv);
          if (tokRep) conv.lastTurnTokenReport = tokRep;
          conv.actionText = isRecent
            ? (settings.tokenReport !== false && tokRep ? tokRep : '本轮回复完成！随时等待下一步指令~')
            : '正在待机，随时准备开工喵~';
          changed = true;
        } else if (step.thinking && !conv.completedByParent) {
          conv.active = true;
          conv.status = 'thinking';
          conv.actionText = '正在认真思考与整理回复…';
          conv.praiseLine = '';
          changed = true;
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
              if (!isInitialCatchup) stats.subagentsSpawned += 1;
            }
            changed = true;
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
            changed = true;
          }
        }
      }

      if (changed) {
        conv.updatedAt = stepTime || now;
        conv.lastActivityAt = now;
      }
    }
    if (!isInitialCatchup && changed) saveStats();
  } catch (e) {
    lastParseError = String(e && e.stack ? e.stack : e);
    return changed;
  }
  return changed;
}

function handleHookEvent(payload) {
  const eventName = payload.hookEventName || payload.eventName || '';
  const convId = payload.conversationId;
  lastHookDebug = {
    ts: Date.now(),
    eventName,
    convId,
    transcriptPath: payload.transcriptPath || null,
    toolName: payload.toolCall?.name || null,
  };
  if (!convId) return;

  const now = Date.now();
  const conv = getOrCreateConv(convId, {
    transcriptPath: payload.transcriptPath || '',
    modelName: payload.modelName || '',
  });

  if (payload.transcriptPath && !conv.transcriptPath) {
    conv.transcriptPath = payload.transcriptPath;
  }
  if (payload.lastUserInput && !conv.lastPrompt) {
    conv.lastPrompt = cleanUserInput(payload.lastUserInput);
  }
  if (!conv.parentId) {
    activeMainId = conv.id;
  }

  parseTranscriptIncremental(conv);

  if (eventName === 'SessionStart') {
    conv.active = true;
    conv.completedByParent = false;
    conv.finishedAt = null;
    conv.turnStartedAt = now;
    conv.turnToolCount = 0;
    if (!conv.parentId) {
      activeMainId = conv.id;
      conv.status = 'thinking';
      conv.actionText = '新会话开启！Gemini 娘已就位~';
      conv.praiseLine = '';
    }
  } else if (eventName === 'PreInvocation') {
    if (!conv.parentId || !conv.completedByParent) {
      if (!conv.active) {
        conv.turnStartedAt = now;
        conv.turnToolCount = 0;
        conv.turnInputTokens = 0;
        conv.turnCacheReadTokens = 0;
        conv.turnOutputTokens = 0;
        conv.turnLlmCalls = 0;
        conv.lastTurnTokenReport = '';
      }
      conv.active = true;
      conv.finishedAt = null;
      if (!conv.parentId) activeMainId = conv.id;
      if (conv.status === 'idle' || conv.status === 'celebrating' || conv.status === 'bored' || conv.status === 'sleeping') {
        conv.status = 'thinking';
        conv.actionText = conv.parentId ? `「${conv.role}」正在思考下一步…` : '正在思考方案与组织工具调用…';
        conv.praiseLine = '';
      }
    }
  } else if (eventName === 'PreToolUse' || eventName === 'PermissionRequest' || eventName === 'WaitingForApproval') {
    if (!conv.parentId || !conv.completedByParent) {
      conv.active = true;
      conv.finishedAt = null;
      const tName = payload.toolCall?.name || payload.toolName || '工具';
      conv.pendingToolName = tName;
      conv.pendingToolSince = now;
      if (eventName === 'PermissionRequest' || eventName === 'WaitingForApproval') {
        conv.status = 'waiting_approval';
        conv.actionText = `⏳ 主人！「${tName}」正在等 Allow/Reject 确认喵！`;
        conv.praiseLine = '';
      }
    }
  } else if (eventName === 'PostToolUse') {
    if (!conv.parentId || !conv.completedByParent) {
      conv.active = true;
      conv.finishedAt = null;
      conv.pendingToolName = '';
      conv.pendingToolSince = 0;
      conv.turnToolCount += 1;
      stats.toolCalls += 1;
      saveStats();
      const tc = payload.toolCall || {};
      recordToolMemory(tc.name || '', Boolean(payload.error), payload.error ? String(payload.error) : '');
      if (payload.error) {
        conv.status = 'error';
        conv.actionText = `工具 ${tc.name || ''} 执行遇到异常`;
        conv.praiseLine = '';
      } else {
        const desc = describeTool(tc.name, tc.args || {});
        if (desc) {
          conv.status = desc.status;
          conv.actionText = desc.text;
          conv.lastWorkSummary = desc.text;
          conv.praiseLine = '';
        }
      }
    }
  } else if (eventName === 'PostInvocation') {
    parseTranscriptIncremental(conv);
  } else if (eventName === 'Stop') {
    parseTranscriptIncremental(conv);
    conv.active = false;
    conv.finishedAt = now;
    if (conv.parentId) conv.completedByParent = true;
    stats.turnsDone += 1;
    saveStats();
    if (payload.error) {
      conv.status = 'error';
      conv.actionText = '执行中止，遇到了一些报错…';
      conv.praiseLine = '';
      recordToolMemory(conv.pendingToolName || 'run', true, String(payload.error));
    } else if (payload.terminationReason === 'USER_CANCELED') {
      conv.status = 'idle';
      conv.actionText = '已按你的要求暂停啦，随时叫我~';
      conv.praiseLine = '';
    } else if (conv.parentId) {
      conv.status = 'praised';
      conv.actionText = '完成！被主身摸头夸奖中~ ✨';
      const parent = conversations.get(conv.parentId);
      if (parent && !parent.parentId) {
        parent.status = 'praising';
        parent.actionText = `@${conv.role} 这部分已接手，辛苦啦~`;
        parent.praiseLine = formatSwarmPraise(conv);
        parent.praiseUntil = now + 9500;
        parent.updatedAt = now;
      }
    } else {
      conv.status = 'celebrating';
      memory.totalTurns = (memory.totalTurns || 0) + 1;
      saveMemory();
      const tokRep = buildTurnTokenReport(conv);
      if (tokRep) conv.lastTurnTokenReport = tokRep;
      conv.actionText = settings.tokenReport !== false && tokRep ? tokRep : '本轮任务完成！快来看看成果吧~';
      conv.praiseLine = formatMainTurnPraise();
    }
    conv.pendingToolName = '';
    conv.pendingToolSince = 0;
  }

  conv.updatedAt = now;
  conv.lastActivityAt = now;
  broadcastState();
}

function buildSnapshot() {
  const now = Date.now();
  // Cooldown & 3-tier idle/bored/sleep state machine (inspired by Antigravity Pet & Clawd-on-Desk)
  for (const conv of conversations.values()) {
    if (conv.parentId) {
      if (conv.status === 'praised' && conv.finishedAt && now - conv.finishedAt > 11000) {
        conv.status = 'celebrating';
        conv.actionText = '任务完成！开心待命~';
      }
    } else {
      if (conv.status === 'praising' && conv.praiseUntil && now > conv.praiseUntil) {
        conv.praiseUntil = 0;
        if (conv.active) {
          conv.status = 'thinking';
          conv.actionText = '夸完啦，继续推进主任务喵~';
          conv.praiseLine = '';
        } else {
          conv.status = 'idle';
          conv.actionText = '正在待机，有事随时叫我喵~';
          conv.praiseLine = '';
        }
      }
      if (!conv.active && conv.finishedAt) {
        const idleMs = now - conv.finishedAt;
        if ((conv.status === 'celebrating' || conv.status === 'praising') && idleMs > 10000) {
          conv.status = 'idle';
          conv.actionText = '正在待机，有事随时叫我喵~';
          conv.praiseLine = '';
        } else if (conv.status === 'idle' && idleMs > 55000) {
          conv.status = 'bored';
          conv.actionText = '好安静呀…在等主人发新指令 ♪';
        } else if (conv.status === 'bored' && idleMs > 180000) {
          conv.status = 'sleeping';
          conv.actionText = '呼噜噜…Gemini 娘正在桌面打盹 Zzz';
        }
      } else if (conv.active && conv.pendingToolSince && now - conv.pendingToolSince > 12000 && now - conv.lastActivityAt <= 120000) {
        if (conv.status !== 'waiting_approval') {
          conv.status = 'waiting_approval';
          conv.actionText = `⏳ 主人！「${conv.pendingToolName || '工具'}」可能卡在审批确认啦，快看看喵！`;
        }
      } else if (conv.active && now - conv.lastActivityAt > 120000) {
        // Safety fallback if Stop hook was missed
        conv.active = false;
        conv.finishedAt = now;
        conv.pendingToolName = '';
        conv.pendingToolSince = 0;
        conv.status = 'idle';
        conv.actionText = '等待下一步操作喵~';
      }
    }
  }

  let main = activeMainId ? conversations.get(activeMainId) : null;
  if (!main) {
    const mains = [...conversations.values()].filter((c) => !c.parentId);
    mains.sort((a, b) => b.updatedAt - a.updatedAt);
    main = mains[0] || null;
  }

  const subagents = [...conversations.values()]
    .filter((c) => c.parentId && (!main || c.parentId === main.id))
    .filter((c) => c.active || (c.finishedAt && now - c.finishedAt < 45000))
    .sort((a, b) => Number(b.active) - Number(a.active) || b.updatedAt - a.updatedAt)
    .slice(0, 6)
    .map((c) => ({
      id: c.id,
      role: c.role,
      typeName: c.typeName,
      status: c.status,
      actionText: c.actionText,
      active: c.active,
      updatedAt: c.updatedAt,
    }));

  const elapsedSec = main?.active && main.turnStartedAt ? Math.max(0, Math.floor((now - main.turnStartedAt) / 1000)) : 0;

  const workMinutes = Math.max(0, Math.floor((now - lastBreakAt) / 60000));
  const pomo = Number(settings.pomodoroMin || 0);
  const breakDue = pomo > 0 && workMinutes >= pomo && (now - lastBreakRemindAt > 600000);
  if (breakDue) lastBreakRemindAt = now;

  return {
    ts: now,
    settings: { ...settings, desktopRunning: desktopRunningCached },
    stats: { ...stats },
    energy: {
      workMinutes,
      pomodoroMin: pomo,
      breakDue,
    },
    memory: {
      quip: buildContextQuip(now),
      totalTurns: memory.totalTurns || 0,
    },
    visionResult: lastVisionResult && (now - lastVisionResult.ts < 15000) ? lastVisionResult : null,
    main: main
      ? {
          id: main.id,
          role: main.role,
          status: main.status,
          actionText: main.actionText,
          praiseLine: settings.praiseMode && (main.status === 'celebrating' || main.status === 'praising') ? main.praiseLine : '',
          lastPrompt: main.lastPrompt,
          modelName: main.modelName,
          active: main.active,
          turnToolCount: main.turnToolCount || 0,
          turnTokenReport: settings.tokenReport !== false ? (main.lastTurnTokenReport || '') : '',
          turnTokens: {
            input: main.turnInputTokens || 0,
            output: main.turnOutputTokens || 0,
            cacheRead: main.turnCacheReadTokens || 0,
          },
          elapsedSec,
          updatedAt: main.updatedAt,
        }
      : {
          id: null,
          role: 'Gemini 娘',
          status: 'idle',
          actionText: 'Gemini 娘已上线！发一条消息看看我怎么干活吧喵~',
          praiseLine: '',
          lastPrompt: '',
          modelName: 'Gemini',
          active: false,
          turnToolCount: 0,
          turnTokenReport: '',
          turnTokens: { input: 0, output: 0, cacheRead: 0 },
          elapsedSec: 0,
          updatedAt: now,
        },
    subagents,
  };
}

function broadcastState() {
  const snapshot = buildSnapshot();
  try {
    composerBridge?.pushState(snapshot);
  } catch {}
  if (sseClients.size === 0) return;
  const payload = `data: ${JSON.stringify(snapshot)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function recordHeadpat() {
  stats.headpats += 1;
  saveStats();
  lastBreakAt = Date.now();
  const main = activeMainId ? conversations.get(activeMainId) : null;
  if (main && (main.status === 'bored' || main.status === 'sleeping')) {
    main.status = 'idle';
    main.actionText = '被摸醒啦~ 精神满满喵！';
    main.finishedAt = Date.now();
  }
  broadcastState();
  return buildSnapshot();
}

async function applySettingsPatch(body = {}) {
  if (['both', 'in_app', 'desktop'].includes(body.displayMode)) {
    settings.displayMode = body.displayMode;
    settings.desktopVisible = body.displayMode !== 'in_app';
  }
  if (typeof body.praiseMode === 'boolean') settings.praiseMode = body.praiseMode;
  if (typeof body.quotaAlert === 'boolean') settings.quotaAlert = body.quotaAlert;
  if (typeof body.tokenReport === 'boolean') settings.tokenReport = body.tokenReport;
  if (typeof body.desktopAttach === 'boolean') settings.desktopAttach = body.desktopAttach;
  if (typeof body.typingSync === 'boolean') settings.typingSync = body.typingSync;
  if (typeof body.pixelProps === 'boolean') settings.pixelProps = body.pixelProps;
  if (typeof body.pomodoroMin === 'number' && Number.isFinite(body.pomodoroMin)) {
    settings.pomodoroMin = Math.max(0, Math.min(120, Math.round(body.pomodoroMin)));
  }
  if (typeof body.skin === 'string') {
    const cleanSkin = body.skin.replace(/[^a-zA-Z0-9_-]/g, '');
    if (cleanSkin === 'default' || fs.existsSync(path.join(PLUGIN_ROOT, 'assets', 'sprites', 'skins', cleanSkin))) {
      settings.skin = cleanSkin || 'default';
    }
  }
  if (typeof body.quotaThreshold === 'number' && Number.isFinite(body.quotaThreshold)) {
    settings.quotaThreshold = Math.max(1, Math.min(50, Math.round(body.quotaThreshold)));
  }
  if (typeof body.desktopVisible === 'boolean') settings.desktopVisible = body.desktopVisible;
  if (typeof body.scale === 'number' && body.scale >= 0.6 && body.scale <= 1.6) {
    settings.scale = Math.round(body.scale * 100) / 100;
  }

  if (body.launchDesktop === true || settings.displayMode === 'desktop' || settings.displayMode === 'both') {
    if (settings.desktopVisible) await ensureDesktopPet(true);
  }
  if (body.launchDesktop === false || settings.displayMode === 'in_app' || !settings.desktopVisible) {
    await ensureDesktopPet(false);
  }

  saveSettings();
  broadcastState();
  return buildSnapshot();
}

function triggerDemo() {
  const s1 = getOrCreateConv('demo-sub-1', { parentId: 'demo-main', role: 'Codebase Researcher', typeName: 'research', forceRole: true });
  s1.status = 'reading';
  s1.actionText = '正在查阅 ui-runtime.js';
  s1.lastWorkSummary = '正在查阅 ui-runtime.js';
  s1.active = true;
  s1.completedByParent = false;
  s1.updatedAt = Date.now();

  const s2 = getOrCreateConv('demo-sub-2', { parentId: 'demo-main', role: 'UI Fixer', typeName: 'self', forceRole: true });
  s2.status = 'praised';
  s2.lastWorkSummary = '正在编写 cdp-composer.mjs';
  s2.actionText = '已交接 cdp-composer.mjs（被摸头中 ♥）';
  s2.active = false;
  s2.completedByParent = true;
  s2.finishedAt = Date.now();
  s2.updatedAt = Date.now();

  const demoMain = getOrCreateConv('demo-main', { role: 'Gemini 娘', typeName: 'main' });
  demoMain.status = 'praising';
  demoMain.actionText = `@${s2.role} 这部分已接手，辛苦啦~`;
  demoMain.praiseLine = formatSwarmPraise(s2);
  demoMain.praiseUntil = Date.now() + 9500;
  demoMain.active = false;
  demoMain.finishedAt = Date.now();
  demoMain.updatedAt = Date.now();
  demoMain.lastActivityAt = Date.now();

  activeMainId = 'demo-main';
  broadcastState();
  return buildSnapshot();
}

async function handleVisionRequest(body = {}) {
  const title = String(body.title || '').trim();
  const imgB64 = String(body.imageBase64 || '').trim();
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
  let text = '';

  if (apiKey && imgB64) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(12000),
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: '你是桌宠Gemini娘，请用软萌简短的中文（45字以内）直接说出这张屏幕截图里用户正在做什么，如果有报错或异常请点出核心原因。' },
                { inlineData: { mimeType: 'image/jpeg', data: imgB64 } }
              ]
            }]
          })
        }
      );
      if (resp.ok) {
        const data = await resp.json();
        text = String(data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim().replace(/\s+/g, ' ');
      }
    } catch {}
  }

  if (!text) {
    const shortTitle = title ? title.slice(0, 26) : '当前桌面';
    const errTip = memory.recentErrors?.[memory.recentErrors.length - 1]?.text;
    text = errTip
      ? `👀 看到你在「${shortTitle}」，刚有报错「${errTip.slice(0, 14)}…」需要帮忙吗喵？`
      : `👀 正在注视「${shortTitle}」呢！（配 GEMINI_API_KEY 可开启 AI 识图看报错）`;
  }

  lastVisionResult = { text, title, ts: Date.now() };
  broadcastState();
  return { ok: true, visionResult: lastVisionResult };
}

const composerBridge = createComposerBridge({
  getSnapshot: buildSnapshot,
  onCommand: async (cmd) => {
    if (!cmd || typeof cmd !== 'object') return;
    if (cmd.type === 'settings' && cmd.patch) await applySettingsPatch(cmd.patch);
    else if (cmd.type === 'headpat') recordHeadpat();
    else if (cmd.type === 'break') { lastBreakAt = Date.now(); broadcastState(); }
    else if (cmd.type === 'demo') triggerDemo();
    else if (cmd.type === 'visionCapture') {
      await handleVisionRequest(cmd);
    }
    else if (cmd.type === 'quotaAlert' && cmd.message) {
      const main = activeMainId ? conversations.get(activeMainId) : null;
      if (main && !main.active) {
        main.status = 'tired';
        main.actionText = String(cmd.message);
        main.finishedAt = Date.now();
        broadcastState();
      }
    }
  },
});

function readPetPid() {
  try {
    if (!fs.existsSync(PET_PID_PATH)) return 0;
    const pid = Number(fs.readFileSync(PET_PID_PATH, 'utf8').trim());
    if (!Number.isInteger(pid) || pid <= 0) return 0;
    process.kill(pid, 0);
    return pid;
  } catch {
    return 0;
  }
}

function checkDesktopProcessAlive() {
  if (desktopProcess && !desktopProcess.killed) {
    desktopRunningCached = true;
    return Promise.resolve(true);
  }
  const pid = readPetPid();
  desktopRunningCached = pid > 0;
  return Promise.resolve(desktopRunningCached);
}

async function ensureDesktopPet(shouldShow) {
  const alreadyAlive = await checkDesktopProcessAlive();
  if (shouldShow) {
    if (alreadyAlive) return true;
    if (!fs.existsSync(PET_EXE_PATH)) return false;
    try {
      const mtime = fs.existsSync(DESKTOP_HTML_PATH) ? Math.round(fs.statSync(DESKTOP_HTML_PATH).mtimeMs) : Date.now();
      desktopProcess = spawn(
        PET_EXE_PATH,
        [`--url=http://127.0.0.1:${PORT}/desktop.html?v=${mtime}`, `--port=${PORT}`],
        {
          detached: false,
          stdio: 'ignore',
          windowsHide: false,
        }
      );
      desktopRunningCached = true;
      desktopProcess.on('exit', () => {
        desktopProcess = null;
        desktopRunningCached = false;
        broadcastState();
      });
      return true;
    } catch {
      desktopProcess = null;
      desktopRunningCached = false;
      return false;
    }
  } else {
    for (const res of sseClients) {
      try {
        res.write(`event: quit\ndata: {}\n\n`);
      } catch {}
    }
    if (desktopProcess && !desktopProcess.killed) {
      try {
        desktopProcess.kill();
      } catch {}
      desktopProcess = null;
    } else {
      const pid = readPetPid();
      if (pid > 0) {
        try {
          process.kill(pid);
        } catch {}
      }
    }
    desktopRunningCached = false;
    return true;
  }
}

// Tail active transcripts & refresh boredom/sleep state periodically
setInterval(() => {
  let anyChanged = false;
  const now = Date.now();
  for (const conv of conversations.values()) {
    const isMain = conv.id === activeMainId;
    if (isMain || (conv.active && !conv.completedByParent) || now - conv.updatedAt < 60000) {
      if (parseTranscriptIncremental(conv)) anyChanged = true;
    }
  }
  const prevMain = activeMainId ? conversations.get(activeMainId)?.status : null;
  const snap = buildSnapshot();
  if (anyChanged || (prevMain && snap.main.status !== prevMain) || snap.main.active) {
    broadcastState();
  }
}, 500);

setInterval(() => {
  checkDesktopProcessAlive();
}, 3000);

function readBody(req) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

const server = http.createServer(async (req, res) => {
  const url = (req.url || '/').split('?')[0];

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'GET' && url === '/health') {
    await checkDesktopProcessAlive();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      ok: true,
      port: PORT,
      petExeExists: fs.existsSync(PET_EXE_PATH),
      desktopRunning: desktopRunningCached,
      composerBridge: composerBridge.getStatus(),
    }));
    return;
  }

  if (req.method === 'GET' && url === '/debug') {
    const main = activeMainId ? conversations.get(activeMainId) : null;
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      lastHookDebug,
      lastParseError,
      activeMainId,
      convTranscriptPath: main?.transcriptPath || null,
      convTranscriptOffset: main?.transcriptOffset || 0,
      convCount: conversations.size,
    }));
    return;
  }

  if (req.method === 'GET' && url === '/state') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildSnapshot()));
    return;
  }

  if (req.method === 'GET' && url === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write(`data: ${JSON.stringify(buildSnapshot())}\n\n`);
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  if (req.method === 'GET' && url.startsWith('/sprites/')) {
    const rel = url.slice('/sprites/'.length).replace(/\.\./g, '');
    const baseRoot = path.join(PLUGIN_ROOT, 'assets', 'sprites');
    const geminiRoot = path.join(baseRoot, 'gemini');
    let spritePath = '';
    if (rel.startsWith('skins/')) {
      const parts = rel.split('/');
      const skinFile = parts.slice(2).join('/');
      const overridePath = path.join(baseRoot, rel);
      const fallbackPath = path.join(geminiRoot, skinFile);
      if (overridePath.startsWith(path.join(baseRoot, 'skins')) && fs.existsSync(overridePath)) {
        spritePath = overridePath;
      } else if (fallbackPath.startsWith(geminiRoot) && fs.existsSync(fallbackPath)) {
        spritePath = fallbackPath;
      }
    } else {
      const p = path.join(geminiRoot, rel);
      if (p.startsWith(geminiRoot) && fs.existsSync(p)) spritePath = p;
    }
    if (spritePath) {
      res.writeHead(200, {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=86400',
      });
      res.end(fs.readFileSync(spritePath));
      return;
    }
    res.writeHead(404);
    res.end('Sprite not found');
    return;
  }

  if (req.method === 'GET' && (url === '/desktop.html' || url === '/')) {
    if (fs.existsSync(DESKTOP_HTML_PATH)) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      });
      res.end(fs.readFileSync(DESKTOP_HTML_PATH, 'utf8'));
    } else {
      res.writeHead(404);
      res.end('desktop.html not built yet');
    }
    return;
  }

  if (req.method === 'POST' && url === '/hook') {
    const payload = await readBody(req);
    handleHookEvent(payload);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true}');
    return;
  }

  if (req.method === 'POST' && url === '/headpat') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(recordHeadpat()));
    return;
  }

  if (req.method === 'POST' && url === '/settings') {
    const body = await readBody(req);
    const snap = await applySettingsPatch(body);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(snap));
    return;
  }

  if (req.method === 'POST' && url === '/demo') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(triggerDemo()));
    return;
  }

  if (req.method === 'POST' && url === '/break') {
    lastBreakAt = Date.now();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildSnapshot()));
    return;
  }

  if (req.method === 'POST' && url === '/vision') {
    const body = await readBody(req);
    const result = await handleVisionRequest(body);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    process.exit(0);
  }
  console.error('state-hub error:', err);
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', async () => {
  await checkDesktopProcessAlive();
  if ((settings.displayMode === 'both' || settings.displayMode === 'desktop') && settings.desktopVisible) {
    await ensureDesktopPet(true);
  }
});
