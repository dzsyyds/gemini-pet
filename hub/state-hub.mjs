import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createComposerBridge } from './cdp-composer.mjs';
import {
  cleanUserInput,
  describeTool,
  buildTurnTokenReport,
} from './transcript-parser.mjs';
import { createAdapterRegistry } from './adapters/registry.mjs';
import { createAntigravityAdapter } from './adapters/antigravity-adapter.mjs';
import { createBridgeSseHub } from './bridge-sse.mjs';
import { createLoopGuard } from './sentinel/loop-guard.mjs';
import { createContextSenseRegistry } from './sentinel/context-sense.mjs';
import { createAfkHandover } from './duty/afk-handover.mjs';
import { runMockScenario } from './adapters/mock.mjs';
import {
  TONE_PRESETS,
  computeAffinity,
  getEffectiveChatProvider,
  createChatBrain,
} from './chat-brain.mjs';
import {
  normalizeProjectName,
  createConfirmationStore,
  matchTargetForConfirmation,
} from './confirmation-store.mjs';
import {
  createAmbientBrain,
  mergeMemoryFactsLru,
  resolveVisionApiKey,
} from './ambient-brain.mjs';
import { proxyFetch } from './proxy-fetch.mjs';
import { extractTurnReaction, makeTurnId } from '../ui/src/shared/reaction-extractor.js';
import { createLsClient, savePersistedLsCreds } from './ls-bridge.mjs';
import { createContextMeter, CONTEXT_MAX_TOKENS } from './context-meter.mjs';
import { createChatNotesStore } from './chat-notes.mjs';
import { createChatSearcher } from './chat-search.mjs';
import { sendWebhookMessage, isSafeWebhookUrl } from './webhook.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.GEMINI_PET_PORT ?? 47921);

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
const TOKEN_PATH = path.join(DATA_DIR, 'hub.token');
const PET_EXE_PATH = path.join(PLUGIN_ROOT, 'win32', 'bin', 'GeminiPet.exe');
const DESKTOP_HTML_PATH = path.join(PLUGIN_ROOT, 'ui', 'desktop.html');
const SKINS_ROOT = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'skins');
const PET_PID_PATH = path.join(
  process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'),
  'GeminiPetWebView2',
  'pet.pid'
);

function loadOrCreateHubToken() {
  if (process.env.GEMINI_PET_TOKEN && /^[a-f0-9]{32,}$/i.test(process.env.GEMINI_PET_TOKEN.trim())) {
    return process.env.GEMINI_PET_TOKEN.trim();
  }
  try {
    if (fs.existsSync(TOKEN_PATH)) {
      const existing = fs.readFileSync(TOKEN_PATH, 'utf8').trim();
      if (/^[a-f0-9]{32,}$/i.test(existing)) return existing;
    }
  } catch {}
  const fresh = crypto.randomBytes(32).toString('hex');
  try {
    fs.writeFileSync(TOKEN_PATH, fresh + '\n', { encoding: 'utf8', mode: 0o600 });
  } catch {}
  return fresh;
}

const HUB_TOKEN = loadOrCreateHubToken();

const DEFAULT_PROCESS_BLACKLIST = [
  'cs2.exe',
  'valorant.exe',
  'genshinimpact.exe',
  'starrail.exe',
  'obs64.exe',
];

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
  headAccessory: 'auto', // 头顶小配饰 ('auto' | 'sleepcap' | 'crown' | 'beret' | 'bow' | 'sprout' | 'off')
  pixelProps: false,   // 输入框边沿像素小伙伴 & 小盆栽挂件（默认关闭，保持画风统一）
  staticFocusMode: false, // 专注静态模式（暂停自主漫步与随机冒泡）
  compactNotify: true, // 自动压缩桌宠播报开关
  processBlacklist: DEFAULT_PROCESS_BLACKLIST, // 前台进程黑名单（自动隐身休眠）
  tonePreset: 'catgirl', // 对话语气预设
  customPrompt: '',      // 自定义人设补充
  bubbleActivity: 'normal', // 主动气泡活跃度 ('quiet' | 'normal' | 'lively')
  soundEnabled: true,    // Web Audio 合成轻音效开关
  crossSessionAlert: true, // 跨对话/多窗口待确认提醒总开关
  bgPlanAlert: 'approval_and_plan', // 后台提醒粒度 ('approval_only' | 'approval_and_plan' | 'all')
  alertSound: true,      // 跨对话待确认提示音
  approvalRemindSec: 120, // 审批未处理二次轻催间隔秒数 (0=不重催)
  ambientAiEnabled: true, // 零输入伴随式真 AI 主动搭话总开关
  quickChatPill: false, // 输入框旁常驻极简「随手聊」胶囊入口
  ambientCooldown: 'normal', // 主动搭话冷却档位 ('quiet' | 'normal' | 'lively')
  ambientDailyCap: 80,   // 每日主动 LLM 调用上限 (0=不限)
  sceneAwareness: true,  // Windows 前台场景与 AFK 回归感知
  subagentDialogue: true, // Orchestrator 主宠-分身双簧短对白
  awayWebhookUrl: '',    // 可选离座 Webhook URL (Bark/ntfy/飞书/钉钉/Telegram/通用)
  webhookOnAutoCompact: true, // 自动压缩完成时推送 Webhook
  webhookOnQuotaAlert: true,  // 低额度告急时推送 Webhook
  chatProvider: {
    protocol: 'gemini',  // 'gemini' | 'openai'
    baseUrl: '',
    apiKey: '',
    model: 'gemini-flash-lite-latest',
    maxOutputTokens: 384,
  },
  desktopVisible: true,
  scale: 1.0,
};

let settings = { ...DEFAULT_SETTINGS, chatProvider: { ...DEFAULT_SETTINGS.chatProvider } };
try {
  if (fs.existsSync(SETTINGS_PATH)) {
    const parsed = JSON.parse(fs.readFileSync(SETTINGS_PATH, 'utf8'));
    settings = {
      ...DEFAULT_SETTINGS,
      ...parsed,
      chatProvider: { ...DEFAULT_SETTINGS.chatProvider, ...(parsed.chatProvider || {}) },
    };
    if (!Array.isArray(settings.processBlacklist)) {
      settings.processBlacklist = [...DEFAULT_PROCESS_BLACKLIST];
    }
  }
} catch {
  settings = { ...DEFAULT_SETTINGS, chatProvider: { ...DEFAULT_SETTINGS.chatProvider } };
}

function sanitizeSettingsForClient(cfg = settings) {
  const eff = getEffectiveChatProvider(cfg, process.env);
  const { chatProvider: _rawCp, ...rest } = cfg;
  return {
    ...rest,
    chatProvider: {
      protocol: eff.protocol,
      baseUrl: eff.baseUrl,
      model: eff.model,
      maxOutputTokens: eff.maxOutputTokens,
      apiKeyConfigured: Boolean(eff.apiKey),
    },
  };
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
    const tmp = `${SETTINGS_PATH}.tmp.${process.pid}`;
    fs.writeFileSync(tmp, JSON.stringify(settings, null, 2), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, SETTINGS_PATH);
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

let cachedSkinsList = null;
let cachedSkinsAt = 0;

export function scanAvailableSkins(skinsRoot = SKINS_ROOT) {
  const now = Date.now();
  if (skinsRoot === SKINS_ROOT && cachedSkinsList && now - cachedSkinsAt < 5000) {
    return cachedSkinsList;
  }
  const items = [
    {
      id: 'default',
      name: '星光原版',
      author: 'lokicorvus/crosspet',
      license: 'CC BY-NC-SA 4.0',
      description: '薰衣草紫经典 Gemini 娘',
      preview: 'idle.webp',
      order: 0,
      hasCustomJson: false,
    },
  ];
  try {
    if (fs.existsSync(skinsRoot)) {
      const dirs = fs.readdirSync(skinsRoot, { withFileTypes: true });
      for (const ent of dirs) {
        if (!ent.isDirectory()) continue;
        const cleanId = ent.name.replace(/[^a-zA-Z0-9_-]/g, '');
        if (!cleanId || cleanId !== ent.name || cleanId === 'default') continue;
        const dirPath = path.join(skinsRoot, cleanId);
        const files = fs.readdirSync(dirPath);
        if (!files.some((f) => f.toLowerCase().endsWith('.webp'))) continue;

        let meta = {};
        let hasCustomJson = false;
        const jsonPath = path.join(dirPath, 'skin.json');
        if (fs.existsSync(jsonPath)) {
          try {
            meta = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) || {};
            hasCustomJson = true;
          } catch {}
        }
        items.push({
          id: cleanId,
          name: typeof meta.name === 'string' && meta.name.trim() ? meta.name.trim().slice(0, 24) : cleanId,
          author: typeof meta.author === 'string' ? meta.author.trim().slice(0, 48) : '',
          license: typeof meta.license === 'string' ? meta.license.trim().slice(0, 48) : '',
          description: typeof meta.description === 'string' ? meta.description.trim().slice(0, 100) : '',
          preview: typeof meta.preview === 'string' ? meta.preview.trim() : 'idle.webp',
          order: typeof meta.order === 'number' && Number.isFinite(meta.order) ? meta.order : 100,
          spriteCount: files.filter((f) => f.toLowerCase().endsWith('.webp')).length,
          hasCustomJson,
        });
      }
    }
  } catch {}
  items.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  if (skinsRoot === SKINS_ROOT) {
    cachedSkinsList = items;
    cachedSkinsAt = now;
  }
  return items;
}

/** @type {Map<string, any>} */
const conversations = new Map();
/** @type {Set<http.ServerResponse>} */
const sseClients = new Set();
const bridgeSseHub = createBridgeSseHub({ maxBuffer: 64, ttlMs: 120000, maxClients: 16 });
const loopGuard = createLoopGuard();
const contextSenseRegistry = createContextSenseRegistry();
function getContextSense(convId = '') {
  const cid = String(convId || '').trim() || resolveActiveConvId();
  return contextSenseRegistry.get(cid);
}
const afkHandover = createAfkHandover();
let lastSentinelDigest = '';
let lastDutyDigest = '';
let lastQuotaAlert = { active: false, message: '', updatedAt: 0 };
let userPresence = { away: false, idleSec: 0, updatedAt: 0 };
const recentlyResolvedConfs = new Map();
let lastBridgeConfSig = '';
let lastBridgeAgentSig = '';
let activeMainId = null;
let focusedMeterConvId = '';
let desktopProcess = null;
let desktopRunningCached = false;
let lastHookDebug = null;
let lastParseError = null;
let lastBreakAt = Date.now();
let lastBreakRemindAt = 0;
let lastVisionResult = null; // { text, title, ts }

let memory = { recentErrors: [], topTools: {}, lastTopics: [], totalTurns: 0, chatTurns: 0, facts: [] };
try {
  if (fs.existsSync(MEMORY_PATH)) {
    memory = { ...memory, ...JSON.parse(fs.readFileSync(MEMORY_PATH, 'utf8')) };
    if (!Array.isArray(memory.facts)) memory.facts = [];
  }
} catch {}

const INTERACTION_LABELS = {
  pat: '被主人温柔摸头',
  shake_dizzy: '被主人拎起来晃得头晕',
  shake_redhot: '被狂甩到炸毛红温',
  drag: '被主人拎起来换位置',
  loaf: '趴在边上小憩',
  stand: '站起来伸展',
  poke: '被主人戳了戳',
  props: '和像素小伙伴互动',
};

const recentInteractions = [];

function recordInteraction(kind, detail = '') {
  const now = Date.now();
  const k = String(kind || 'poke').slice(0, 24);
  const label = detail ? String(detail).slice(0, 40) : (INTERACTION_LABELS[k] || k);
  recentInteractions.push({ kind: k, label, ts: now });
  while (recentInteractions.length > 10 || (recentInteractions.length > 0 && now - recentInteractions[0].ts > 30000)) {
    recentInteractions.shift();
  }
  if (typeof ambientBrain !== 'undefined' && ambientBrain) {
    if (k === 'drag' || k === 'shake_dizzy') {
      ambientBrain.preempt(k);
    } else if (k === 'shake_redhot') {
      ambientBrain.preempt(k);
      ambientBrain.trigger('physical_combo', { kind: 'shake', summary: '连续狂甩到炸毛红温' }).catch(() => {});
    } else if (k === 'pat') {
      const recentPats = recentInteractions.filter((it) => it.kind === 'pat' && now - it.ts <= 15000).length;
      if (recentPats >= 3) {
        ambientBrain.trigger('physical_combo', { kind: 'pat', summary: '连续摸头顺毛三次' }).catch(() => {});
      }
    }
  }
}

function addMemoryFacts(newFacts = []) {
  if (!Array.isArray(newFacts) || !newFacts.length) return;
  const { facts, changed } = mergeMemoryFactsLru(memory.facts || [], newFacts, { maxFacts: 30 });
  if (changed) {
    memory.facts = facts;
    saveMemory();
    broadcastState();
  }
}

function saveMemory() {
  try {
    memory.recentErrors = (memory.recentErrors || []).slice(-6);
    memory.lastTopics = (memory.lastTopics || []).slice(-6);
    memory.facts = (memory.facts || []).slice(-30);
    const raw = JSON.stringify(memory);
    if (Buffer.byteLength(raw, 'utf8') < 24000) {
      fs.writeFileSync(MEMORY_PATH, raw, 'utf8');
    }
  } catch {}
}

function recordToolMemory(toolName, hadError, errText) {
  if (toolName) {
    memory.topTools[toolName] = (memory.topTools[toolName] || 0) + 1;
  }
  if (hadError && errText) {
    const now = Date.now();
    memory.recentErrors.push({ text: String(errText).slice(0, 60), ts: now });
    if (memory.recentErrors.length > 6) memory.recentErrors.shift();
    const recentErrCount = memory.recentErrors.filter((e) => now - e.ts <= 180000).length;
    if (recentErrCount >= 2 && typeof ambientBrain !== 'undefined' && ambientBrain) {
      ambientBrain.trigger('error_streak', { summary: String(errText).slice(0, 60) }).catch(() => {});
    }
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
      reactionText: '',
      turnId: '',
      reactionTurnStartedAt: 0,
      lastCommand: '',
      lastPrompt: '',
      modelName: defaults.modelName || '',
      transcriptPath: defaults.transcriptPath || '',
      transcriptOffset: 0,
      pendingSubagentMeta: [],
      completedByParent: false,
      turnStartedAt: Date.now(),
      turnToolCount: 0,
      turnHookToolCount: 0,
      turnTranscriptToolCount: 0,
      turnInputTokens: 0,
      turnCacheReadTokens: 0,
      turnOutputTokens: 0,
      turnLlmCalls: 0,
      lastTurnTokenReport: '',
      pendingToolName: '',
      pendingToolSince: 0,
      pendingToolSummary: '',
      pendingToolCommand: '',
      pendingToolFilePath: '',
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

const compactHistory = [];
let lastCompactEvent = null;

function readAntimetroTokenHint() {
  try {
    const dir = path.join(os.homedir(), '.gemini', 'antigravity', 'sidecar_data', 'antimetro');
    if (!fs.existsSync(dir)) return '';
    for (const fname of ['state.json', 'status.json', 'metrics.json']) {
      const fp = path.join(dir, fname);
      if (!fs.existsSync(fp)) continue;
      const obj = JSON.parse(fs.readFileSync(fp, 'utf8'));
      const tok = Number(obj?.tokens || obj?.contextTokens || obj?.lastTokens || 0);
      if (tok > 0) return `${Math.round(tok / 1000)}k tok`;
    }
  } catch {}
  return '';
}

function recordCompactEvent(conv, info = {}) {
  const now = Date.now();
  const hint = info.tokenReport || readAntimetroTokenHint() || '';
  const summary = info.summary || (hint ? `上下文已自动压缩瘦身（${hint}）` : '上下文已自动压缩瘦身');
  const item = {
    id: `cmp-${now}-${Math.random().toString(36).slice(2, 6)}`,
    ts: now,
    sessionId: conv?.id || '',
    summary,
    tokenReport: hint,
  };
  compactHistory.unshift(item);
  if (compactHistory.length > 10) compactHistory.length = 10;
  lastCompactEvent = item;
  const compactFp = `${conv?.id || 'global'}:${summary}:${hint}:${Math.floor(now / 5000)}`;
  getContextSense(conv?.id).recordCompaction({ now, fingerprint: compactFp });
  afkHandover.recordEvent('compaction', summary || '上下文压缩', now);
  broadcastState();
}

const antigravityAdapter = createAntigravityAdapter();
const adapterRegistry = createAdapterRegistry([antigravityAdapter]);

function parseTranscriptIncremental(conv) {
  return antigravityAdapter.parseTranscript(conv, {
    conversations,
    stats,
    settings,
    getOrCreateConv,
    formatSwarmPraise,
    saveStats,
    onActiveMain: (id) => { activeMainId = id; },
    onSessionAdvanced: (c) => {
      confirmationStore.resolveBySession(c.id);
      loopGuard.onUserPrompt();
    },
    onCompact: (c, info) => {
      recordCompactEvent(c, info);
    },
    onPlanReview: (c, summary, meta = {}) => {
      confirmationStore.upsert({
        sessionId: c.id,
        kind: 'plan_review',
        subtype: meta.subtype || '',
        allowQuickReply: meta.allowQuickReply,
        filePath: meta.filePath || '',
        workspacePath: c.workspacePath,
        projectName: c.projectName || normalizeProjectName(c.workspacePath, ''),
        sessionTitle: c.lastPrompt || c.role,
        summary: summary || '方案待审阅，等你拍板',
        turnKey: String(c.turnStartedAt || ''),
      });
      syncConfirmationContext();
    },
    onTurnDone: (c) => {
      const meterMax = Number(cachedMeterSnapshot?.maxTokens || 0) || CONTEXT_MAX_TOKENS;
      const turnExact = (cachedMeterSnapshot?.conversationId === c.id && cachedMeterSnapshot?.hasData)
        ? Number(cachedMeterSnapshot.tokens || 0)
        : (Number(c.turnCacheReadTokens || 0) + Number(c.turnInputTokens || 0));
      getContextSense(c.id).recordTurn({
        contextTokens: turnExact,
        contextWindow: turnExact > 0 ? meterMax : 0,
      });
      afkHandover.recordEvent('task_done', c.lastWorkSummary || c.actionText || '完成一轮任务');
      confirmationStore.upsert({
        sessionId: c.id,
        kind: 'turn_done',
        workspacePath: c.workspacePath,
        projectName: c.projectName || normalizeProjectName(c.workspacePath, ''),
        sessionTitle: c.lastPrompt || c.role,
        summary: c.actionText || '后台对话已完成本轮运行',
        turnKey: String(c.turnStartedAt || ''),
      });
      syncConfirmationContext();
      if (typeof ambientBrain !== 'undefined' && ambientBrain) {
        const durSec = c.turnStartedAt ? Math.max(0, Math.round((Date.now() - c.turnStartedAt) / 1000)) : 0;
        if (c.status === 'praising' && c.praiseLine) {
          ambientBrain.trigger('subagent_handoff', {
            summary: c.praiseLine.slice(0, 60),
            subagentRole: c.lastSubagentRole || '子代理',
          }).catch(() => {});
        } else if (!c.reactionText && (durSec >= 45 || (c.turnToolCount || 0) >= 6)) {
          ambientBrain.trigger('long_turn_done', {
            summary: c.lastWorkSummary || c.actionText || '',
            minutes: Math.max(1, Math.round(durSec / 60)),
          }).catch(() => {});
        }
      }
      emitBridgeEvent('turn_done', {
        ts: Date.now(),
        sessionId: c.id,
        projectName: c.projectName || normalizeProjectName(c.workspacePath, ''),
        summary: c.lastWorkSummary || c.actionText || '本轮任务已完成',
        tokenReport: c.lastTurnTokenReport || '',
        elapsedSec: c.turnStartedAt ? Math.max(0, Math.round((Date.now() - c.turnStartedAt) / 1000)) : 0,
      });
    },
    onError: (errStr) => { lastParseError = errStr; },
  });
}

function handleHookEvent(payload) {
  const normalizedHook = adapterRegistry.normalizeHook('antigravity', payload);
  const eventName = normalizedHook?.eventName || payload.hookEventName || payload.eventName || '';
  const convId = normalizedHook?.sessionId || payload.conversationId;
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

  if (payload.workspacePath || (Array.isArray(payload.workspacePaths) && payload.workspacePaths[0])) {
    conv.workspacePath = payload.workspacePath || payload.workspacePaths[0];
  }
  if (payload.projectName || conv.workspacePath) {
    conv.projectName = payload.projectName || normalizeProjectName(conv.workspacePath, '');
  }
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
    clearPreToolLsCheck(conv.id);
    lsWaitingSessions.delete(conv.id);
    lsSuppressedWaiting.delete(conv.id);
    confirmationStore.resolveBySession(conv.id);
    conv.active = true;
    conv.completedByParent = false;
    conv.finishedAt = null;
    conv.turnStartedAt = now;
    conv.turnToolCount = 0;
    conv.turnHookToolCount = 0;
    conv.turnTranscriptToolCount = 0;
    conv.pendingToolName = '';
    conv.pendingToolSince = 0;
    conv.pendingToolSummary = '';
    conv.pendingToolCommand = '';
    conv.pendingToolFilePath = '';
    conv.reactionText = '';
    conv.turnId = '';
    conv.reactionTurnStartedAt = now;
    conv.lastCommand = '';
    if (!conv.parentId) {
      contextSenseRegistry.reset(conv.id);
      activeMainId = conv.id;
      conv.status = 'thinking';
      conv.actionText = '新会话开启！Gemini 娘已就位~';
      conv.praiseLine = '';
    }
  } else if (eventName === 'PreInvocation') {
    clearPreToolLsCheck(conv.id);
    lsWaitingSessions.delete(conv.id);
    lsSuppressedWaiting.delete(conv.id);
    confirmationStore.resolveBySession(conv.id);
    conv.pendingToolName = '';
    conv.pendingToolSince = 0;
    conv.pendingToolSummary = '';
    conv.pendingToolCommand = '';
    conv.pendingToolFilePath = '';
    if (!conv.parentId || !conv.completedByParent) {
      if (!conv.active) {
        conv.turnStartedAt = now;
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
        conv.reactionTurnStartedAt = now;
        conv.lastCommand = '';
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
    lsSuppressedWaiting.delete(conv.id);
    if (!conv.parentId || !conv.completedByParent) {
      conv.active = true;
      conv.finishedAt = null;
      const tArgs = payload.toolCall?.args || {};
      const tName = payload.toolCall?.name || payload.toolName || '工具';
      const tCmd = String(tArgs.CommandLine || tArgs.command || '').trim();
      const tFile = String(tArgs.TargetFile || tArgs.AbsolutePath || tArgs.Path || tArgs.path || '').trim();
      const tSum = String(payload.toolSummary || tArgs.toolSummary || tCmd || tFile || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      conv.pendingToolName = tName;
      conv.pendingToolSince = now;
      conv.pendingToolSummary = tSum;
      conv.pendingToolCommand = tCmd;
      conv.pendingToolFilePath = tFile;
      const sumText = tSum ? `${tName}: ${tSum}` : tName;
      if (eventName === 'PermissionRequest' || eventName === 'WaitingForApproval') {
        clearPreToolLsCheck(conv.id);
        conv.status = 'waiting_approval';
        conv.actionText = `⏳ 主人！「${tName}」正在等 Allow/Reject 确认喵！`;
        conv.praiseLine = '';
        const upsertedConf = confirmationStore.upsert({
          sessionId: conv.id,
          kind: 'approval',
          workspacePath: conv.workspacePath,
          projectName: conv.projectName || normalizeProjectName(conv.workspacePath, ''),
          sessionTitle: conv.lastPrompt || conv.role,
          summary: sumText,
          toolName: tName,
          command: tCmd,
          filePath: tFile,
          immediate: true,
        });
        if (upsertedConf?.riskLevel === 'high') {
          notifyAwayWebhook('高危操作待确认', sumText);
        }
        syncConfirmationContext();
      } else if (!conv.parentId) {
        schedulePreToolLsCheck(conv.id, 3500);
      }
    }
  } else if (eventName === 'PostToolUse') {
    clearPreToolLsCheck(conv.id);
    lsWaitingSessions.delete(conv.id);
    lsSuppressedWaiting.delete(conv.id);
    confirmationStore.resolveBySession(conv.id);
    if (!conv.parentId || !conv.completedByParent) {
      conv.active = true;
      conv.finishedAt = null;
      conv.pendingToolName = '';
      conv.pendingToolSince = 0;
      conv.pendingToolSummary = '';
      conv.pendingToolCommand = '';
      conv.pendingToolFilePath = '';
      conv.turnHookToolCount = (conv.turnHookToolCount || 0) + 1;
      const prevCount = conv.turnToolCount || 0;
      const nextCount = Math.max(prevCount, conv.turnHookToolCount);
      const delta = nextCount - prevCount;
      conv.turnToolCount = nextCount;
      if (delta > 0) {
        stats.toolCalls += delta;
        saveStats();
      }
      const tc = payload.toolCall || {};
      recordToolMemory(tc.name || '', Boolean(payload.error), payload.error ? String(payload.error) : '');
      const toolArgs = tc.args || {};
      const toolFile = String(toolArgs.TargetFile || toolArgs.AbsolutePath || toolArgs.Path || toolArgs.path || '');
      const toolCmd = String(toolArgs.CommandLine || toolArgs.command || '');
      getContextSense(conv.id).recordTool({
        filePath: toolFile,
        outputBytes: Number(payload.outputBytes || 0),
      });
      if (payload.error) {
        conv.status = 'error';
        conv.actionText = `工具 ${tc.name || ''} 执行遇到异常`;
        conv.praiseLine = '';
        const lgSnap = loopGuard.recordEvent({
          toolName: tc.name || '',
          target: toolFile || toolCmd,
          command: toolCmd,
          error: String(payload.error),
          now,
        });
        if (/npm test|vitest|jest|pytest|dotnet test|go test|cargo test|node --test/i.test(toolCmd)) {
          afkHandover.recordEvent('test_fail', toolCmd || String(payload.error), now);
        }
        if (lgSnap?.state === 'ALERT' && lgSnap.diagnosis) {
          afkHandover.recordEvent('loop_alert', lgSnap.diagnosis, now);
          notifyAwayWebhook('死循环打转告警', lgSnap.diagnosis);
        }
      } else {
        if (/write_to_file|replace_file_content|multi_replace_file_content|edit_file|write_file/i.test(String(tc.name || '')) && toolFile) {
          const contentHash = crypto.createHash('md5').update(String(toolArgs.Replacement || toolArgs.CodeContent || toolArgs.Content || now)).digest('hex').slice(0, 8);
          loopGuard.recordEvent({ type: 'edit', filePath: toolFile, contentHash, now });
        } else if (toolCmd) {
          conv.lastCommand = toolCmd;
          loopGuard.recordEvent({ command: toolCmd, exitCode: 0, now });
          if (/npm test|vitest|jest|pytest|dotnet test|go test|cargo test|node --test/i.test(toolCmd)) {
            afkHandover.recordEvent('test_pass', toolCmd, now);
          }
        }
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
  } else if (eventName === 'Compact' || eventName === 'PreCompact' || eventName === 'AutoCompact') {
    recordCompactEvent(conv, {
      summary: payload.summary ? String(payload.summary).slice(0, 80) : undefined,
      tokenReport: payload.tokenReport ? String(payload.tokenReport).slice(0, 40) : undefined,
    });
  } else if (eventName === 'Stop') {
    clearPreToolLsCheck(conv.id);
    lsWaitingSessions.delete(conv.id);
    lsSuppressedWaiting.delete(conv.id);
    confirmationStore.resolveBySession(conv.id, { kinds: ['approval'] });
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
      const hookReplyText = payload.lastAssistantMessage || payload.assistantMessage || payload.response || '';
      const hasCurrentTurnReaction = Boolean(conv.reactionText && conv.turnId && conv.reactionTurnStartedAt === conv.turnStartedAt);
      if (!hasCurrentTurnReaction || hookReplyText) {
        conv.reactionText = extractTurnReaction(hookReplyText, {
          lastWorkSummary: conv.lastWorkSummary,
          lastToolName: conv.pendingToolName || '',
          toolCount: conv.turnToolCount || 0,
          lastCommand: conv.lastCommand || '',
        });
        conv.turnId = makeTurnId(conv.id, conv.turnStartedAt || now, hookReplyText || conv.reactionText || conv.lastWorkSummary || String(now));
        conv.reactionTurnStartedAt = conv.turnStartedAt || 0;
      }
      conv.actionText = settings.tokenReport !== false && tokRep ? tokRep : (conv.reactionText || '已完成本轮运行');
      conv.praiseLine = '';
      if (!confirmationStore.getById(conv.id)) {
        confirmationStore.upsert({
          sessionId: conv.id,
          kind: 'turn_done',
          workspacePath: conv.workspacePath,
          projectName: conv.projectName || normalizeProjectName(conv.workspacePath, ''),
          sessionTitle: conv.lastPrompt || conv.role,
          summary: conv.reactionText || conv.actionText,
          turnKey: String(conv.turnStartedAt || now),
        });
      }
      if (contextMeter.getChatConfig(conv.id).autoCompactEnabled) {
        scheduleAutoCompactCheck(conv.id, 1500);
      }
    }
    syncConfirmationContext();
    conv.pendingToolName = '';
    conv.pendingToolSince = 0;
    conv.pendingToolSummary = '';
    conv.pendingToolCommand = '';
    conv.pendingToolFilePath = '';
  }

  conv.updatedAt = now;
  conv.lastActivityAt = now;
  broadcastState();
}

function buildSnapshot() {
  const now = Date.now();
  for (const conv of conversations.values()) {
    if (conv.parentId) {
      if (conv.status === 'praised' && conv.finishedAt && now - conv.finishedAt > 11000) {
        conv.status = 'celebrating';
        conv.actionText = '子任务已完成';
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
      } else if (
        conv.active &&
        conv.status !== 'waiting_approval' &&
        !lsWaitingSessions.has(conv.id) &&
        confirmationStore.getById(conv.id, now)?.kind !== 'approval' &&
        now - conv.lastActivityAt > 120000
      ) {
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
    .map((c, idx) => {
      const rawRole = String(c.role || '').trim();
      const role = (!rawRole || rawRole === '子代理小分身' || rawRole === 'Gemini 娘' || rawRole.toLowerCase() === 'subagent')
        ? `子代理 #${idx + 1}`
        : rawRole;
      let rawAct = String(c.actionText || '').trim();
      if (!rawAct || rawAct.includes('已出动！正在执行') || rawAct.includes('子代理小分身')) {
        rawAct = '执行子任务中';
      }
      const actionText = rawAct.length > 18 ? rawAct.slice(0, 17) + '…' : rawAct;
      return {
        id: c.id,
        role,
        typeName: c.typeName,
        status: c.status,
        actionText,
        active: c.active,
        updatedAt: c.updatedAt,
      };
    });

  const elapsedSec = main?.active && main.turnStartedAt ? Math.max(0, Math.floor((now - main.turnStartedAt) / 1000)) : 0;

  const workMinutes = Math.max(0, Math.floor((now - lastBreakAt) / 60000));
  const pomo = Number(settings.pomodoroMin || 0);
  const breakDue = pomo > 0 && workMinutes >= pomo && (now - lastBreakRemindAt > 600000);
  if (breakDue) lastBreakRemindAt = now;

  const confSnap = confirmationStore.getSnapshot(now);
  const loopSnap = loopGuard.getSnapshot(now);
  const ctxSnap = getContextSense(resolveActiveConvId()).getSnapshot(now);
  const sentinelDigest = `${loopSnap.digest}|${ctxSnap.digest}`;

  return {
    ts: now,
    settings: { ...sanitizeSettingsForClient(settings), desktopRunning: desktopRunningCached },
    availableSkins: scanAvailableSkins(),
    chatOnline: chatBrain.isOnline(),
    tonePresets: Object.values(TONE_PRESETS).map(({ id, label, desc }) => ({ id, label, desc })),
    affinity: computeAffinity(stats, memory),
    conversations: chatBrain.store.list().slice(0, 15),
    pendingConfirmations: confSnap.items,
    totalPendingCount: confSnap.totalPendingCount,
    hiddenForegroundConfirmations: confSnap.hiddenForegroundCount,
    sentinel: {
      loop: loopSnap,
      context: ctxSnap,
      digest: sentinelDigest,
    },
    duty: afkHandover.getSnapshot(),
    ambientBubble: typeof ambientBrain !== 'undefined' && ambientBrain ? ambientBrain.getActiveBubble(now) : null,
    ambientStats: typeof ambientBrain !== 'undefined' && ambientBrain ? ambientBrain.getStats(now) : null,
    stats: { ...stats },
    energy: {
      workMinutes,
      pomodoroMin: pomo,
      breakDue,
    },
    memory: {
      quip: buildContextQuip(now),
      totalTurns: memory.totalTurns || 0,
      chatTurns: memory.chatTurns || 0,
      facts: (memory.facts || []).slice(-30),
      recentErrors: (memory.recentErrors || []).slice(-6),
    },
    visionResult: lastVisionResult && (now - lastVisionResult.ts < 15000) ? lastVisionResult : null,
    compactEvent: lastCompactEvent && (now - lastCompactEvent.ts < 8000) ? lastCompactEvent : null,
    compactHistory: compactHistory.slice(0, 10),
    meter: cachedMeterSnapshot,
    main: main
      ? {
          id: main.id,
          role: main.role,
          status: main.status,
          actionText: main.actionText,
          praiseLine: settings.praiseMode && main.status === 'praising' ? main.praiseLine : '',
          reactionText: main.status === 'celebrating' ? (main.reactionText || '') : '',
          turnId: main.status === 'celebrating' ? (main.turnId || '') : '',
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
          reactionText: '',
          turnId: '',
          lastPrompt: '',
          modelName: 'Gemini',
          active: false,
          turnToolCount: 0,
      turnHookToolCount: 0,
      turnTranscriptToolCount: 0,
          turnTokenReport: '',
          turnTokens: { input: 0, output: 0, cacheRead: 0 },
          elapsedSec: 0,
          updatedAt: now,
        },
    subagents,
  };
}

function buildBridgeSnapshot(baseSnap = null) {
  const s = baseSnap || buildSnapshot();
  const m = s.main || {};
  const amb = s.ambientBubble;
  return {
    ok: true,
    ts: s.ts,
    cdp: composerBridge ? composerBridge.getStatus() : { port: 0, attachedPages: 0 },
    userAway: Boolean(userPresence.away),
    idleSec: Number(userPresence.idleSec || 0),
    agent: {
      busy: Boolean(m.active),
      status: m.status || 'idle',
      role: m.role || 'Gemini 娘',
      actionText: m.actionText || '',
      modelName: m.modelName || '',
      elapsedSec: Number(m.elapsedSec || 0),
      subagentCount: Array.isArray(s.subagents) ? s.subagents.length : 0,
      lastTurnTokenReport: m.turnTokenReport || '',
    },
    quotaAlert: {
      active: Boolean(lastQuotaAlert.active && (Date.now() - lastQuotaAlert.updatedAt < 1800000)),
      message: lastQuotaAlert.message || '',
      updatedAt: lastQuotaAlert.updatedAt || 0,
    },
    ambientBubble: amb
      ? {
          id: amb.id,
          event: amb.event,
          text: amb.text,
          mood: amb.mood,
          source: amb.source,
          createdAt: amb.createdAt,
        }
      : null,
    pendingConfirmations: Array.isArray(s.pendingConfirmations) ? s.pendingConfirmations : [],
    totalPendingCount: Number(s.totalPendingCount || 0),
  };
}

function emitBridgeEvent(eventName, payload) {
  bridgeSseHub.emit(eventName, payload);
}

setInterval(() => {
  bridgeSseHub.ping();
}, 20000).unref();

const autoCompactStopTimers = new Map();
function scheduleAutoCompactCheck(convId, delayMs = 1500) {
  if (!convId) return;
  const prev = autoCompactStopTimers.get(convId);
  if (prev) clearTimeout(prev);
  const timer = setTimeout(() => {
    autoCompactStopTimers.delete(convId);
    void contextMeter.maybeAutoCompact(convId);
  }, delayMs);
  timer.unref?.();
  autoCompactStopTimers.set(convId, timer);
}

const preToolLsCheckTimers = new Map();
const lsWaitingSessions = new Set();
const lsSuppressedWaiting = new Set();

function normalizeConfSessionId(idOrSessionId) {
  const raw = String(idOrSessionId || '').trim();
  return raw.startsWith('conf:') ? raw.slice(5) : raw;
}

function suppressLsWaitingSession(idOrSessionId) {
  const sid = normalizeConfSessionId(idOrSessionId);
  if (sid) lsSuppressedWaiting.add(sid);
}

function dismissConfirmationAndSuppress(idOrSessionId) {
  suppressLsWaitingSession(idOrSessionId);
  return confirmationStore.dismiss(idOrSessionId);
}

function dismissAllConfirmationsAndSuppress() {
  try {
    const snap = confirmationStore.getSnapshot();
    for (const item of snap?.items || []) {
      if (item?.kind === 'approval' && item.sessionId) {
        lsSuppressedWaiting.add(item.sessionId);
      }
    }
  } catch {}
  for (const cid of lsWaitingSessions) {
    lsSuppressedWaiting.add(cid);
  }
  return confirmationStore.dismissAll();
}

function clearPreToolLsCheck(convId) {
  if (!convId) return;
  const prev = preToolLsCheckTimers.get(convId);
  if (prev) {
    clearTimeout(prev);
    preToolLsCheckTimers.delete(convId);
  }
}

function schedulePreToolLsCheck(convId, delayMs = 3500) {
  if (!convId || !lsClient.isConnected()) return;
  clearPreToolLsCheck(convId);
  const timer = setTimeout(() => {
    preToolLsCheckTimers.delete(convId);
    void reconcileLsApprovals({ force: true });
  }, delayMs);
  timer.unref?.();
  preToolLsCheckTimers.set(convId, timer);
}

async function reconcileLsApprovals({ force = false } = {}) {
  if (!lsClient.isConnected()) return false;
  try {
    const live = await lsClient.getLiveStatus(resolveActiveConvId(), { force });
    const waitingIds = Array.isArray(live?.waitingIds) ? live.waitingIds : [];
    const waitingSet = new Set(waitingIds);
    let changed = false;

    for (const cid of waitingIds) {
      if (!cid || conversations.get(cid)?.parentId) continue;
      if (lsSuppressedWaiting.has(cid)) continue;
      const conv = conversations.get(cid);
      const prev = confirmationStore.getById(cid);
      const isNew = !prev || prev.kind !== 'approval';
      const title = conv?.lastPrompt || live?.titles?.get(cid) || conv?.role || 'Antigravity';
      const tName = conv?.pendingToolName || 'ls_waiting';
      const sumText = conv?.pendingToolName
        ? (conv.pendingToolSummary ? `${conv.pendingToolName}: ${conv.pendingToolSummary}` : conv.pendingToolName)
        : (live?.titles?.get(cid) || '后台对话等待审批');
      const upsertedConf = confirmationStore.upsert({
        sessionId: cid,
        kind: 'approval',
        workspacePath: conv?.workspacePath || '',
        projectName: conv?.projectName || normalizeProjectName(conv?.workspacePath || '', title),
        sessionTitle: title,
        summary: sumText,
        toolName: tName,
        command: conv?.pendingToolCommand || '',
        filePath: conv?.pendingToolFilePath || '',
        immediate: true,
      });
      lsWaitingSessions.add(cid);
      if (isNew) {
        changed = true;
        if (upsertedConf?.riskLevel === 'high') {
          notifyAwayWebhook('高危操作待确认', sumText);
        }
      }
    }

    for (const cid of [...lsWaitingSessions]) {
      if (!waitingSet.has(cid)) {
        lsWaitingSessions.delete(cid);
        if (confirmationStore.resolveBySession(cid, { kinds: ['approval'] })) {
          changed = true;
        }
      }
    }

    for (const cid of [...lsSuppressedWaiting]) {
      if (!waitingSet.has(cid)) {
        lsSuppressedWaiting.delete(cid);
      }
    }

    if (live?.statuses instanceof Map) {
      for (const [cid, st] of live.statuses.entries()) {
        if (!String(st || '').includes('IDLE')) continue;
        const existing = confirmationStore.getById(cid);
        if (!existing || existing.kind !== 'approval') continue;
        const visibleInDom = cdpTargetsMeta.some(
          (t) => t?.activeConversationId === cid && t?.visibleApproval?.found,
        );
        if (!visibleInDom) {
          if (confirmationStore.resolveBySession(cid, { kinds: ['approval'] })) {
            changed = true;
          }
        }
      }
    }

    if (changed) {
      syncConfirmationContext();
      broadcastState();
    }
    return changed;
  } catch {
    return false;
  }
}

const lsClient = createLsClient();
const contextMeter = createContextMeter({
  lsClient,
  onAutoCompact: ({ conversationId, tokens, threshold }) => {
    const conv = conversations.get(conversationId) || { id: conversationId, role: 'Gemini 娘' };
    recordCompactEvent(conv, {
      source: 'auto_compact',
      summary: `上下文达 ${Math.round(tokens / 1000)}K（阈值 ${Math.round(threshold / 1000)}K），已自动压缩`,
      hint: '可在仪表盘一键撤销压缩',
    });
    if (settings.webhookOnAutoCompact !== false) {
      notifyAwayWebhook(
        '上下文已自动压缩',
        `会话上下文达 ${Math.round(tokens / 1000)}K（阈值 ${Math.round(threshold / 1000)}K），已触发自动压缩。`,
        { force: true, eventType: 'auto_compact' },
      );
    }
  },
  onAutoCompactError: ({ conversationId, tokens, threshold, error }) => {
    console.warn(
      '[gemini-pet] auto-compact failed:',
      conversationId,
      `${Math.round(tokens / 1000)}K/${Math.round(threshold / 1000)}K`,
      error,
    );
    void refreshMeterSnapshot({ convId: conversationId });
  },
});
const chatNotesStore = createChatNotesStore();
const chatSearcher = createChatSearcher({ notesStore: chatNotesStore, lsClient });

let cachedMeterSnapshot = {
  conversationId: '',
  tokens: 0,
  maxTokens: 512000,
  pct: 0,
  deltaTokens: 0,
  hasDelta: false,
  hasData: false,
  breakdown: { system: 0, summary: 0, tools: 0, replies: 0, user: 0 },
  activeQuotaGroup: '',
  modelName: '',
  cacheHitPct: null,
  lastInputTokens: 0,
  lastCacheReadTokens: 0,
  lastOutputTokens: 0,
  lastTurnTtftMs: null,
  lastTurnTps: null,
  checkpointCount: 0,
  compactions: [],
  totalSavedTokens: 0,
  canUndo: false,
  justCompressed: false,
  lsConnected: lsClient.isConnected(),
  autoCompactEnabled: false,
  autoCompactThreshold: 200000,
  autoCompactIsOverride: false,
  defaultAutoCompactEnabled: false,
  defaultAutoCompactThreshold: 200000,
  lastAutoCompactError: null,
  quota: { available: false, gemini: null, other: null },
};

function setFocusedMeterConvId(id = '') {
  const clean = typeof id === 'string' ? id.trim() : '';
  if (clean && /^[a-zA-Z0-9_-]{8,96}$/.test(clean)) {
    focusedMeterConvId = clean;
  }
}

function resolveActiveConvId(explicitId = '') {
  if (explicitId && typeof explicitId === 'string') return explicitId.trim();
  if (focusedMeterConvId) return focusedMeterConvId;
  if (activeMainId) return String(activeMainId);
  const c = lsClient.getCreds();
  return c?.conversationId || '';
}

function evaluateRealQuotaAlert(quota) {
  if (!settings.quotaAlert) {
    if (lastQuotaAlert.active) {
      lastQuotaAlert = { active: false, message: '', updatedAt: Date.now() };
      emitBridgeEvent('quota_alert', { ts: lastQuotaAlert.updatedAt, active: false, message: '' });
      return true;
    }
    return false;
  }
  if (!quota?.available) return false;
  const threshold = Number(settings.quotaThreshold || 5);
  const checks = [];
  for (const [name, group] of [['Gemini', quota.gemini], ['Other', quota.other]]) {
    if (!group) continue;
    if (group.fiveHour && group.fiveHour.pct <= threshold) {
      checks.push(`${name} 5h 剩余 ${group.fiveHour.pct}%`);
    }
    if (group.weekly && group.weekly.pct <= threshold) {
      checks.push(`${name} 周额度剩余 ${group.weekly.pct}%`);
    }
  }
  if (checks.length > 0) {
    const msg = `模型额度告急：${checks.join(' · ')}`;
    if (!lastQuotaAlert.active || lastQuotaAlert.message !== msg) {
      lastQuotaAlert = { active: true, message: msg, updatedAt: Date.now() };
      emitBridgeEvent('quota_alert', { ts: lastQuotaAlert.updatedAt, active: true, message: msg });
      if (settings.webhookOnQuotaAlert !== false) {
        notifyAwayWebhook('模型额度告急', msg, { force: true, eventType: 'quota_alert' });
      }
      return true;
    }
    return false;
  }
  if (lastQuotaAlert.active) {
    lastQuotaAlert = { active: false, message: '', updatedAt: Date.now() };
    emitBridgeEvent('quota_alert', { ts: lastQuotaAlert.updatedAt, active: false, message: '' });
    return true;
  }
  return false;
}

async function refreshMeterSnapshot({ forceQuota = false, convId = '' } = {}) {
  try {
    const activeId = resolveActiveConvId(convId);
    const prevCtxDigest = activeId ? getContextSense(activeId).getSnapshot().digest : '';
    const [ctx, quota] = await Promise.all([
      contextMeter.getContext(activeId, { includeLive: false }),
      lsClient.isConnected() ? lsClient.getQuota({ force: forceQuota }) : Promise.resolve({ available: false, gemini: null, other: null }),
    ]);
    if (activeId) {
      getContextSense(activeId).syncExactTokens({
        contextTokens: ctx.hasData || ctx.tokens > 0 ? Number(ctx.tokens || 0) : 0,
        contextWindow: Number(ctx.maxTokens || CONTEXT_MAX_TOKENS),
      });
    }
    const nextCtxDigest = activeId ? getContextSense(activeId).getSnapshot().digest : '';
    const quotaAlertChanged = evaluateRealQuotaAlert(quota);
    const prevSig = JSON.stringify(cachedMeterSnapshot);
    cachedMeterSnapshot = {
      ...ctx,
      quota,
    };
    if (activeId && ctx.autoCompactEnabled && !ctx.isBusy && ctx.turnFinished && !ctx.justCompressed && ctx.tokens >= ctx.autoCompactThreshold) {
      void contextMeter.maybeAutoCompact(activeId);
    }
    const candidates = contextMeter.getAutoCompactCandidates([...conversations.keys()]);
    for (const cid of candidates) {
      if (cid === activeId) continue;
      const bgCtx = await contextMeter.getContext(cid, { includeLive: false });
      if (bgCtx.hasData && !bgCtx.isBusy && bgCtx.turnFinished && !bgCtx.justCompressed && bgCtx.tokens >= bgCtx.autoCompactThreshold) {
        void contextMeter.maybeAutoCompact(cid);
      }
    }
    if (JSON.stringify(cachedMeterSnapshot) !== prevSig || nextCtxDigest !== prevCtxDigest || quotaAlertChanged) {
      broadcastState();
    }
    if (lsClient.isConnected()) {
      await reconcileLsApprovals({ force: false });
    }
  } catch {}
  return cachedMeterSnapshot;
}

setInterval(() => {
  void refreshMeterSnapshot();
}, 6000).unref();
setTimeout(() => { void refreshMeterSnapshot(); }, 1500).unref();

function broadcastState() {
  const snapshot = buildSnapshot();
  try {
    composerBridge?.pushState(snapshot);
  } catch {}
  if (sseClients.size > 0) {
    const payload = `data: ${JSON.stringify(snapshot)}\n\n`;
    for (const res of sseClients) {
      try {
        res.write(payload);
      } catch {
        sseClients.delete(res);
      }
    }
  }
  {
    const b = buildBridgeSnapshot(snapshot);
    const confSig = JSON.stringify(b.pendingConfirmations.map((c) => `${c.id}:${c.remindCount}:${c.canQuickAction}:${c.summary}`));
    if (confSig !== lastBridgeConfSig) {
      lastBridgeConfSig = confSig;
      emitBridgeEvent('confirmation_updated', {
        ts: b.ts,
        userAway: b.userAway,
        pendingConfirmations: b.pendingConfirmations,
        totalPendingCount: b.totalPendingCount,
      });
    }
    const agentSig = JSON.stringify({
      busy: b.agent.busy,
      status: b.agent.status,
      actionText: b.agent.actionText,
      subagentCount: b.agent.subagentCount,
    });
    if (agentSig !== lastBridgeAgentSig) {
      lastBridgeAgentSig = agentSig;
      emitBridgeEvent('agent_status', { ts: b.ts, agent: b.agent });
    }
    const nextSentinelDigest = snapshot?.sentinel?.digest || '';
    if (nextSentinelDigest && nextSentinelDigest !== lastSentinelDigest) {
      lastSentinelDigest = nextSentinelDigest;
      emitBridgeEvent('sentinel_updated', { ts: b.ts, sentinel: snapshot.sentinel });
    }
    const nextDutyDigest = snapshot?.duty?.digest || '';
    if (nextDutyDigest && nextDutyDigest !== lastDutyDigest) {
      lastDutyDigest = nextDutyDigest;
      emitBridgeEvent('duty_updated', { ts: b.ts, duty: snapshot.duty });
    }
  }
}

function recordHeadpat() {
  stats.headpats += 1;
  saveStats();
  recordInteraction('pat');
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
  if (typeof body.staticFocusMode === 'boolean') settings.staticFocusMode = body.staticFocusMode;
  if (typeof body.compactNotify === 'boolean') settings.compactNotify = body.compactNotify;
  if (Array.isArray(body.processBlacklist)) {
    settings.processBlacklist = body.processBlacklist
      .map((s) => String(s || '').trim().toLowerCase())
      .filter((s) => s && s.length <= 64)
      .slice(0, 32);
  }
  if (typeof body.pomodoroMin === 'number' && Number.isFinite(body.pomodoroMin)) {
    settings.pomodoroMin = Math.max(0, Math.min(120, Math.round(body.pomodoroMin)));
  }
  if (typeof body.skin === 'string') {
    const cleanSkin = body.skin.replace(/[^a-zA-Z0-9_-]/g, '');
    if (cleanSkin === 'default' || fs.existsSync(path.join(SKINS_ROOT, cleanSkin))) {
      settings.skin = cleanSkin || 'default';
    }
  }
  if (['auto', 'sleepcap', 'crown', 'beret', 'bow', 'sprout', 'off'].includes(body.headAccessory)) {
    settings.headAccessory = body.headAccessory;
  }
  if (typeof body.quotaThreshold === 'number' && Number.isFinite(body.quotaThreshold)) {
    settings.quotaThreshold = Math.max(1, Math.min(50, Math.round(body.quotaThreshold)));
  }
  if (typeof body.displayMode === 'undefined' && typeof body.desktopVisible === 'boolean') {
    settings.desktopVisible = body.desktopVisible;
  }
  if (typeof body.scale === 'number' && body.scale >= 0.6 && body.scale <= 1.6) {
    settings.scale = Math.round(body.scale * 100) / 100;
  }
  if (typeof body.tonePreset === 'string' && TONE_PRESETS[body.tonePreset]) {
    settings.tonePreset = body.tonePreset;
  }
  if (typeof body.customPrompt === 'string') {
    settings.customPrompt = body.customPrompt.trim().slice(0, 600);
  }
  if (['quiet', 'normal', 'lively'].includes(body.bubbleActivity)) {
    settings.bubbleActivity = body.bubbleActivity;
  }
  if (typeof body.soundEnabled === 'boolean') {
    settings.soundEnabled = body.soundEnabled;
  }
  if (typeof body.crossSessionAlert === 'boolean') {
    settings.crossSessionAlert = body.crossSessionAlert;
  }
  if (['approval_only', 'approval_and_plan', 'all'].includes(body.bgPlanAlert)) {
    settings.bgPlanAlert = body.bgPlanAlert;
  }
  if (typeof body.ambientAiEnabled === 'boolean') {
    settings.ambientAiEnabled = body.ambientAiEnabled;
  }
  if (typeof body.quickChatPill === 'boolean') {
    settings.quickChatPill = body.quickChatPill;
  }
  if (['quiet', 'normal', 'lively'].includes(body.ambientCooldown)) {
    settings.ambientCooldown = body.ambientCooldown;
  }
  if (typeof body.ambientDailyCap === 'number' && Number.isFinite(body.ambientDailyCap)) {
    settings.ambientDailyCap = Math.max(0, Math.min(500, Math.round(body.ambientDailyCap)));
  }
  if (typeof body.sceneAwareness === 'boolean') {
    settings.sceneAwareness = body.sceneAwareness;
  }
  if (typeof body.subagentDialogue === 'boolean') {
    settings.subagentDialogue = body.subagentDialogue;
  }
  if (typeof body.alertSound === 'boolean') {
    settings.alertSound = body.alertSound;
  }
  if (typeof body.approvalRemindSec === 'number' && Number.isFinite(body.approvalRemindSec)) {
    settings.approvalRemindSec = Math.max(0, Math.min(600, Math.round(body.approvalRemindSec)));
  }
  if (typeof body.awayWebhookUrl === 'string') {
    const rawUrl = body.awayWebhookUrl.trim().slice(0, 512);
    settings.awayWebhookUrl = rawUrl && isSafeWebhookUrl(rawUrl) ? rawUrl : '';
  }
  if (typeof body.webhookOnAutoCompact === 'boolean') {
    settings.webhookOnAutoCompact = body.webhookOnAutoCompact;
  }
  if (typeof body.webhookOnQuotaAlert === 'boolean') {
    settings.webhookOnQuotaAlert = body.webhookOnQuotaAlert;
  }
  if (body.chatProvider && typeof body.chatProvider === 'object') {
    const cp = body.chatProvider;
    if (!settings.chatProvider || typeof settings.chatProvider !== 'object') {
      settings.chatProvider = { ...DEFAULT_SETTINGS.chatProvider };
    }
    const prevProtocol = settings.chatProvider.protocol;
    const prevBaseUrl = settings.chatProvider.baseUrl;
    if (cp.protocol === 'gemini' || cp.protocol === 'openai') {
      settings.chatProvider.protocol = cp.protocol;
    }
    if (typeof cp.baseUrl === 'string') {
      const cleaned = cp.baseUrl.trim().slice(0, 240);
      if (!cleaned || /^https?:\/\//i.test(cleaned)) {
        settings.chatProvider.baseUrl = cleaned.replace(/\/+$/, '');
      }
    }
    if (typeof cp.model === 'string' && cp.model.trim()) {
      settings.chatProvider.model = cp.model.trim().slice(0, 96);
    }
    if (typeof cp.maxOutputTokens === 'number' && Number.isFinite(cp.maxOutputTokens)) {
      settings.chatProvider.maxOutputTokens = Math.max(320, Math.min(512, Math.round(cp.maxOutputTokens)));
    }
    const endpointChanged =
      settings.chatProvider.protocol !== prevProtocol ||
      settings.chatProvider.baseUrl !== prevBaseUrl;
    if (cp.clearApiKey === true) {
      settings.chatProvider.apiKey = '';
    } else if (typeof cp.apiKey === 'string' && cp.apiKey.trim()) {
      settings.chatProvider.apiKey = cp.apiKey.trim().slice(0, 256);
    } else if (endpointChanged) {
      settings.chatProvider.apiKey = '';
    }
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
  const apiKey = resolveVisionApiKey(settings, process.env);
  let text = '';

  if (apiKey && imgB64) {
    try {
      const resp = await proxyFetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${encodeURIComponent(apiKey)}`,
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

const activeChatControllers = new Map();
let foregroundInfo = { title: '', isAntigravity: false, ts: 0 };
let cdpTargetsMeta = [];
let lastConfSig = '';

const confirmationStore = createConfirmationStore({
  getSettings: () => settings,
});

function syncConfirmationContext() {
  for (const t of cdpTargetsMeta) {
    const tid = t?.targetId;
    if (!tid) continue;
    const activeCid = String(t.activeConversationId || '').trim();
    const existingForActive = activeCid ? confirmationStore.getById(activeCid) : null;
    const existingForTarget = confirmationStore.getById('target:' + tid);
    const hasApprovalAlready =
      (existingForActive && existingForActive.kind === 'approval') ||
      (existingForTarget && existingForTarget.kind === 'approval');
    if (t.visibleApproval?.found && !hasApprovalAlready) {
      const activeConv = activeCid ? conversations.get(activeCid) : null;
      if (activeConv?.pendingToolName) {
        const sumText = activeConv.pendingToolSummary
          ? `${activeConv.pendingToolName}: ${activeConv.pendingToolSummary}`
          : `发现待确认按钮 (${t.visibleApproval.allowLabel || 'Allow'}/${t.visibleApproval.rejectLabel || 'Reject'})`;
        confirmationStore.upsert({
          sessionId: activeConv.id,
          kind: 'approval',
          workspacePath: activeConv.workspacePath,
          projectName: activeConv.projectName || normalizeProjectName(activeConv.workspacePath, t.title),
          sessionTitle: activeConv.lastPrompt || activeConv.role || t.title || 'Antigravity',
          summary: sumText,
          toolName: activeConv.pendingToolName,
          command: activeConv.pendingToolCommand || '',
          filePath: activeConv.pendingToolFilePath || '',
          targetId: tid,
          windowTitle: t.title || '',
          canQuickAction: Boolean(t.visibleApproval.unique),
          immediate: true,
        });
      } else {
        confirmationStore.upsert({
          sessionId: 'target:' + tid,
          kind: 'approval',
          projectName: normalizeProjectName('', t.title),
          sessionTitle: t.title || 'Antigravity',
          summary: `发现待确认按钮 (${t.visibleApproval.allowLabel || 'Allow'}/${t.visibleApproval.rejectLabel || 'Reject'})`,
          toolName: 'ui_approval',
          targetId: tid,
          windowTitle: t.title || '',
          canQuickAction: Boolean(t.visibleApproval.unique),
          immediate: true,
        });
      }
    } else if (!t.visibleApproval?.found) {
      confirmationStore.resolveBySession('target:' + tid);
    }
    confirmationStore.resolveBySession('sidebar:' + tid);
  }

  confirmationStore.syncContext({
    foregroundTitle: foregroundInfo.title,
    isAntigravityForeground: foregroundInfo.isAntigravity,
    targets: cdpTargetsMeta,
    activeMainId,
  });
}

function emitFocusIdeEvent(windowTitle = '', projectName = '') {
  const payload = JSON.stringify({ windowTitle, projectName });
  for (const res of sseClients) {
    try {
      res.write(`event: focusIde\ndata: ${payload}\n\n`);
    } catch {
      sseClients.delete(res);
    }
  }
}

async function handleConfirmationFocus(id, { skipSwitch = false } = {}) {
  const entry = confirmationStore.getById(id);
  if (!entry) return { ok: false, error: 'not_found' };
  const targetId = resolveActionTargetId(entry);
  let focusRes = { brought: false, focused: false, mode: 'none' };
  if (targetId && composerBridge?.focusTargetConfirmation) {
    focusRes = await composerBridge.focusTargetConfirmation(targetId, entry.kind, {
      sessionId: skipSwitch ? '' : entry.sessionId,
    });
  } else if (entry.targetId && composerBridge?.bringTargetToFront) {
    focusRes.brought = await composerBridge.bringTargetToFront(entry.targetId);
  }
  emitFocusIdeEvent(entry.windowTitle || '', entry.projectName || '');
  return {
    ok: true,
    brought: Boolean(focusRes.brought),
    focused: Boolean(focusRes.focused),
    mode: focusRes.mode || 'none',
    switched: Boolean(focusRes.switched),
    dismissed: false,
    targetId: targetId || entry.targetId,
    windowTitle: entry.windowTitle,
    projectName: entry.projectName,
  };
}

function resolveActionTargetId(entry) {
  const targets = composerBridge?.getTargetsMeta?.() || [];
  if (!targets.length) return entry?.targetId || '';
  const matched = matchTargetForConfirmation(entry, targets);
  return matched?.targetId ? String(matched.targetId) : (entry?.targetId || '');
}

function resolveTargetApprovals(targetId, primarySessionId) {
  if (primarySessionId) confirmationStore.resolveBySession(primarySessionId);
  if (!targetId) return;
  confirmationStore.resolveBySession('target:' + targetId);
}

function notifyAwayWebhook(title, bodyText, { force = false, eventType = 'away' } = {}) {
  const hookUrl = String(settings.awayWebhookUrl || '').trim();
  if (!hookUrl || !/^https?:\/\//i.test(hookUrl)) return;
  if (!force && !userPresence.away) return;
  void sendWebhookMessage(hookUrl, {
    title: String(title || 'gemini-pet'),
    body: String(bodyText || ''),
    eventType,
  });
}

const inFlightConfirmations = new Set();

async function handleConfirmationAction(
  id,
  decision,
  source = 'desktop',
  {
    replyText = '',
    confirmNonce = '',
    _internalHighRiskVerified = false,
    _skipInFlightLock = false,
  } = {}
) {
  const prevRes = confirmationStore.getResolution(id);
  if (prevRes) {
    return {
      ok: false,
      status: 409,
      error: 'already_resolved',
      alreadyResolved: true,
      resolvedBy: prevRes.resolvedBy,
      resolvedAt: prevRes.resolvedAt,
      previousStatus: prevRes.status,
    };
  }
  const entry = confirmationStore.getById(id);
  if (!entry) return { ok: false, status: 404, error: 'not_found' };
  const cleanDecision = decision === 'reject' ? 'reject' : 'allow';
  if (entry.riskLevel === 'high' && cleanDecision === 'allow' && !_internalHighRiskVerified) {
    const cleanNonce = String(confirmNonce || '').trim();
    const nonceValid = Boolean(cleanNonce) && Boolean(entry.confirmNonce) && tokenEquals(cleanNonce, entry.confirmNonce);
    if (!nonceValid) {
      const challengeNonce = confirmationStore.ensureConfirmNonce(entry.id);
      return {
        ok: false,
        status: 409,
        error: 'high_risk_confirmation_required',
        id: entry.id,
        riskLevel: 'high',
        riskReasons: Array.isArray(entry.riskReasons) ? entry.riskReasons : [],
        reasons: Array.isArray(entry.reasons) ? entry.reasons : [],
        confirmNonce: challengeNonce,
      };
    }
    entry.confirmNonce = '';
  }

  if (!_skipInFlightLock) {
    if (inFlightConfirmations.has(entry.id)) {
      return {
        ok: false,
        status: 409,
        error: 'already_in_flight',
        id: entry.id,
      };
    }
    inFlightConfirmations.add(entry.id);
  }

  try {
    if (entry.canQuickAction && process.env.GEMINI_PET_MOCK_CDP_CLICK === '1') {
      suppressLsWaitingSession(entry.sessionId);
      resolveTargetApprovals(entry.targetId, entry.sessionId);
      confirmationStore.recordResolution(entry.id, { status: 'resolved', resolvedBy: source, decision: cleanDecision });
      emitBridgeEvent('remote_resolved', { ts: Date.now(), id: entry.id, sessionId: entry.sessionId, decision: cleanDecision, source, acted: true });
      broadcastState();
      return { ok: true, status: 200, acted: true, decision: cleanDecision, mockCdp: true };
    }
    const targetId = resolveActionTargetId(entry);
    if ((entry.kind === 'approval' || entry.kind === 'plan_review') && targetId && composerBridge?.tryClickApproval) {
      const res = await composerBridge.tryClickApproval(targetId, cleanDecision, entry.kind, {
        sessionId: entry.sessionId,
        replyText,
        expectedSummary: entry.summary || '',
        expectedToolName: entry.toolName || '',
        expectedCommand: entry.command || '',
      });
      if (res?.clicked) {
        if (entry.kind === 'approval') {
          suppressLsWaitingSession(entry.sessionId);
          resolveTargetApprovals(targetId, entry.sessionId);
        } else {
          confirmationStore.resolveBySession(entry.sessionId);
        }
        confirmationStore.recordResolution(entry.id, { status: 'resolved', resolvedBy: source, decision: cleanDecision });
        emitBridgeEvent('remote_resolved', { ts: Date.now(), id: entry.id, sessionId: entry.sessionId, decision: cleanDecision, source, acted: true });
        broadcastState();
        try { composerBridge.syncTargets?.().catch(() => {}); } catch {}
        return {
          ok: true,
          status: 200,
          acted: true,
          decision: cleanDecision,
          mode: res.mode || 'button_click',
          label: res.label || '',
        };
      }
      let focusRes;
      if (res?.focused) {
        const brought = targetId && composerBridge?.bringTargetToFront
          ? await composerBridge.bringTargetToFront(targetId)
          : false;
        emitFocusIdeEvent(entry.windowTitle || '', entry.projectName || '');
        focusRes = {
          ok: true,
          brought: Boolean(brought),
          focused: true,
          mode: res.mode || 'input',
          switched: Boolean(res.switched),
          dismissed: false,
          targetId: targetId || entry.targetId,
          windowTitle: entry.windowTitle,
          projectName: entry.projectName,
        };
      } else {
        focusRes = await handleConfirmationFocus(id, { skipSwitch: Boolean(res?.switched) });
      }
      return { ok: true, status: 200, acted: false, reason: res?.reason || 'not_quick_actionable', fallbackFocused: true, ...focusRes };
    }
    const focusRes = await handleConfirmationFocus(id);
    return { ok: true, status: 200, acted: false, reason: 'not_quick_actionable', fallbackFocused: true, ...focusRes };
  } finally {
    if (!_skipInFlightLock) {
      inFlightConfirmations.delete(entry.id);
    }
  }
}

function pruneRecentlyResolved(now = Date.now()) {
  for (const [k, v] of recentlyResolvedConfs.entries()) {
    if (now - v.ts > 60000) recentlyResolvedConfs.delete(k);
  }
}

async function handleRemoteConfirmationResolve(
  confId,
  { decision, source = 'phone', note = '', ackHighRisk = false, confirmToken = '', confirmNonce = '' } = {}
) {
  const now = Date.now();
  const cleanDecision = String(decision || '').trim().toLowerCase();
  const cleanSource = ['phone', 'desktop', 'in_app'].includes(String(source || '').trim().toLowerCase())
    ? String(source).trim().toLowerCase()
    : 'phone';
  void note;

  if (!['allow', 'reject', 'dismiss'].includes(cleanDecision)) {
    return { status: 400, body: { ok: false, error: 'invalid_decision' } };
  }

  pruneRecentlyResolved(now);
  if (recentlyResolvedConfs.has(confId)) {
    const prev = recentlyResolvedConfs.get(confId);
    if (cleanDecision === 'dismiss' && prev.decision === 'dismiss' && prev.source === cleanSource) {
      return { status: 200, body: { ok: true, alreadyResolved: true, id: confId, ...prev } };
    }
    return {
      status: 409,
      body: {
        ok: false,
        error: 'already_resolved',
        alreadyResolved: true,
        id: confId,
        resolvedBy: prev.source,
        resolvedAt: prev.ts,
      },
    };
  }

  const prevRes = confirmationStore.getResolution(confId, now);
  if (prevRes) {
    return {
      status: 409,
      body: {
        ok: false,
        error: prevRes.status === 'expired' ? 'confirmation_expired' : 'already_resolved',
        alreadyResolved: true,
        id: confId,
        resolvedBy: prevRes.resolvedBy,
        resolvedAt: prevRes.resolvedAt,
        previousStatus: prevRes.status,
      },
    };
  }

  const entry = confirmationStore.getById(confId, now);
  if (!entry) {
    return { status: 404, body: { ok: false, error: 'not_found' } };
  }

  if (cleanDecision === 'dismiss') {
    dismissConfirmationAndSuppress(confId);
    confirmationStore.recordResolution(confId, { status: 'dismissed', resolvedBy: cleanSource, decision: 'dismiss', now });
    const rec = { decision: 'dismiss', source: cleanSource, acted: true, ts: now };
    recentlyResolvedConfs.set(confId, rec);
    emitBridgeEvent('remote_resolved', { ts: now, id: confId, sessionId: entry.sessionId, ...rec });
    broadcastState();
    return { status: 200, body: { ok: true, id: confId, ...rec } };
  }

  const needsHighRiskDoubleConfirm =
    entry.riskLevel === 'high' &&
    cleanDecision === 'allow';
  const cleanNonce = String(confirmNonce || '').trim();
  const nonceValid = Boolean(cleanNonce) && Boolean(entry.confirmNonce) && tokenEquals(cleanNonce, entry.confirmNonce);

  if (needsHighRiskDoubleConfirm && !nonceValid) {
    const challengeNonce = confirmationStore.ensureConfirmNonce(entry.id, now);
    return {
      status: 409,
      body: {
        ok: false,
        error: 'high_risk_confirmation_required',
        id: confId,
        riskLevel: 'high',
        riskReasons: Array.isArray(entry.riskReasons) ? entry.riskReasons : [],
        reasons: Array.isArray(entry.reasons) ? entry.reasons : [],
        confirmNonce: challengeNonce,
      },
    };
  }

  if (inFlightConfirmations.has(entry.id)) {
    return {
      status: 409,
      body: {
        ok: false,
        error: 'already_in_flight',
        id: confId,
      },
    };
  }
  inFlightConfirmations.add(entry.id);

  // Consume single-use confirmNonce immediately before action
  if (entry.confirmNonce) {
    entry.confirmNonce = '';
  }

  let actionRes;
  try {
    actionRes = await handleConfirmationAction(confId, cleanDecision, cleanSource, {
      _internalHighRiskVerified: needsHighRiskDoubleConfirm,
      _skipInFlightLock: true,
    });
  } finally {
    inFlightConfirmations.delete(entry.id);
  }
  if (actionRes.status === 409) {
    return { status: 409, body: { id: confId, ...actionRes } };
  }
  if (actionRes.acted) {
    const rec = {
      decision: cleanDecision,
      source: cleanSource,
      acted: true,
      highRiskAcked: needsHighRiskDoubleConfirm ? true : undefined,
      ts: now,
    };
    recentlyResolvedConfs.set(confId, rec);
    if (cleanSource === 'phone' || userPresence.away) {
      afkHandover.recordEvent(
        cleanDecision === 'allow' ? 'mobile_approved' : 'mobile_denied',
        entry.summary || confId,
        now
      );
    }
    if (cleanSource === 'phone' && typeof ambientBrain !== 'undefined' && ambientBrain) {
      ambientBrain.publishSystemBubble(
        cleanDecision === 'allow'
          ? { text: '📱 主人从手机远程批准啦，继续全速干活喵✦', mood: 'celebrating', ttlMs: 7500 }
          : { text: '📱 收到手机端拒绝指令，已稳稳帮你拦下喵！', mood: 'coaxed', ttlMs: 7000 }
      );
    }
    broadcastState();
  }
  return { status: 200, body: { ok: true, id: confId, source: cleanSource, ...actionRes } };
}

const chatBrain = createChatBrain({
  dataDir: DATA_DIR,
  getSettings: () => settings,
  getSensory: () => {
    const now = Date.now();
    const main = activeMainId ? conversations.get(activeMainId) : null;
    while (recentInteractions.length > 0 && now - recentInteractions[0].ts > 30000) {
      recentInteractions.shift();
    }
    return {
      nowMs: now,
      turnsDone: stats.turnsDone || 0,
      workMinutes: Math.max(0, Math.floor((now - lastBreakAt) / 60000)),
      agentActionText: main?.active ? main.actionText : '',
      recentErrors: (memory.recentErrors || []).slice(-3),
      visionResult: lastVisionResult && now - lastVisionResult.ts < 300000 ? lastVisionResult : null,
      recentInteractions: [...recentInteractions],
      affinity: computeAffinity(stats, memory),
    };
  },
  getMemory: () => memory,
  addMemoryFacts: (facts) => addMemoryFacts(facts),
  onChatTurnDone: (meta = {}) => {
    memory.chatTurns = (memory.chatTurns || 0) + 1;
    saveMemory();
    if (typeof ambientBrain !== 'undefined' && ambientBrain) {
      ambientBrain.noteUserChat();
    }
    if (meta.command) recordInteraction(meta.command);
    if (meta.command === 'vision') {
      handleVisionRequest({ title: '桌面指令触发' }).catch(() => {});
    }
    broadcastState();
  },
});

const ambientBrain = createAmbientBrain({
  getSettings: () => settings,
  getSensory: () => {
    const conf = confirmationStore.getSnapshot();
    const mainConv = activeMainId ? conversations.get(activeMainId) : null;
    const isAgentBusy = Boolean(
      activeChatControllers.size > 0 ||
      (mainConv?.active && mainConv.status !== 'idle' && mainConv.status !== 'bored' && mainConv.status !== 'sleeping')
    );
    return {
      affinity: computeAffinity(stats, memory),
      hasPendingApproval: conf.items.some((x) => x.kind === 'approval'),
      isAgentBusy,
      workMinutes: Math.max(0, Math.floor((Date.now() - lastBreakAt) / 60000)),
    };
  },
  getMemory: () => memory,
  addMemoryFacts: (facts) => addMemoryFacts(facts),
  onBubbleReady: () => {
    broadcastState();
  },
});

const composerBridge = process.env.GEMINI_PET_DISABLE_CDP === '1'
  ? null
  : createComposerBridge({
      getSnapshot: buildSnapshot,
      onTargetsUpdate: (targets) => {
        cdpTargetsMeta = Array.isArray(targets) ? targets : [];
        syncConfirmationContext();
        const sig = JSON.stringify(confirmationStore.getSnapshot().items.map((i) => `${i.id}:${i.isBackground}:${i.canQuickAction}`));
        if (sig !== lastConfSig) {
          lastConfSig = sig;
          broadcastState();
        }
      },
      onCommand: async (cmd) => {
        if (!cmd || typeof cmd !== 'object') return;
        if (cmd.type === 'settings' && cmd.patch) await applySettingsPatch(cmd.patch);
        else if (cmd.type === 'headpat') recordHeadpat();
        else if (cmd.type === 'interaction') {
          recordInteraction(cmd.kind, cmd.detail);
        } else if (cmd.type === 'sentinelSnooze') {
          loopGuard.snooze(Number(cmd.durationMs) || 90000);
          broadcastState();
        } else if (cmd.type === 'dutyHandover') {
          afkHandover.manualHandover({ pendingConfirmations: confirmationStore.getSnapshot().items });
          broadcastState();
        } else if (cmd.type === 'dutyAck') {
          afkHandover.ackDebrief();
          broadcastState();
        } else if (cmd.type === 'demoScenario' && cmd.scenario) {
          runMockScenario(String(cmd.scenario), { loopGuard, contextSense: getContextSense(), afkHandover });
          broadcastState();
        } else if (cmd.type === 'confirmationDismiss' && cmd.id) {
          dismissConfirmationAndSuppress(cmd.id);
          broadcastState();
        } else if (cmd.type === 'confirmationDismissAll') {
          dismissAllConfirmationsAndSuppress();
          broadcastState();
        } else if (cmd.type === 'confirmationFocus' && cmd.id) {
          await handleConfirmationFocus(cmd.id);
        } else if (cmd.type === 'confirmationChallenge' && cmd.id) {
          const entry = confirmationStore.getById(cmd.id);
          const nonce = entry && entry.riskLevel === 'high'
            ? confirmationStore.ensureConfirmNonce(entry.id)
            : '';
          try {
            composerBridge?.pushChatEvent?.({
              type: 'confirmationChallengeResult',
              id: entry?.id || String(cmd.id),
              confirmNonce: nonce,
              riskReasons: Array.isArray(entry?.riskReasons) ? entry.riskReasons : [],
            });
          } catch {}
        } else if (cmd.type === 'confirmationAction' && cmd.id) {
          const replyText = typeof cmd.replyText === 'string' ? cmd.replyText.trim().slice(0, 200) : '';
          const res = await handleConfirmationAction(cmd.id, cmd.decision, 'in_app', {
            replyText,
            confirmNonce: typeof cmd.confirmNonce === 'string' ? cmd.confirmNonce : '',
          });
          try {
            composerBridge?.pushChatEvent?.({
              type: 'confirmationActionResult',
              id: cmd.id,
              decision: cmd.decision,
              acted: Boolean(res?.acted),
              mode: res?.mode || '',
              label: res?.label || '',
              reason: res?.reason || '',
              error: res?.error || '',
              status: res?.status || 200,
            });
          } catch {}
        } else if (cmd.type === 'ambientPoke') {
          await ambientBrain.trigger('user_poke', {
            kind: cmd.kind || 'poke',
            summary: cmd.summary || (cmd.kind === 'pat' ? '主人双击摸了摸头' : '主人轻轻戳了戳你'),
          });
        } else if (cmd.type === 'ambientChip' && cmd.chipLabel) {
          await ambientBrain.handleChipClick({
            utteranceId: cmd.utteranceId,
            chipLabel: cmd.chipLabel,
            chipIntent: cmd.chipIntent,
          });
        } else if (cmd.type === 'ambientDismiss') {
          if (ambientBrain.dismissBubble(cmd.id, { userIgnored: Boolean(cmd.userIgnored) })) {
            broadcastState();
          }
        } else if (cmd.type === 'break') { lastBreakAt = Date.now(); broadcastState(); }
        else if (cmd.type === 'demo') triggerDemo();
        else if (cmd.type === 'visionCapture') {
          await handleVisionRequest(cmd);
        } else if (cmd.type === 'clearMemory') {
          memory.facts = [];
          saveMemory();
          broadcastState();
        } else if (cmd.type === 'deleteFact' && cmd.id) {
          memory.facts = (memory.facts || []).filter((f) => f.id !== cmd.id);
          saveMemory();
          broadcastState();
        } else if (cmd.type === 'clearConversations') {
          chatBrain.store.clearAll();
          broadcastState();
        } else if (cmd.type === 'chatHistory') {
          let session = cmd.sessionId ? chatBrain.store.get(cmd.sessionId) : null;
          if (!session) {
            const list = chatBrain.store.list();
            if (list.length) session = chatBrain.store.get(list[0].id);
          }
          const messages = Array.isArray(session?.messages)
            ? session.messages.slice(-6).map((m) => ({
                role: m.role === 'user' ? 'user' : 'model',
                text: String(m.text || ''),
                mood: m.mood || '',
                ts: m.ts || 0,
              }))
            : [];
          try {
            composerBridge?.pushChatEvent({
              type: 'chatHistory',
              sessionId: session?.id || '',
              messages,
            });
          } catch {}
        } else if (cmd.type === 'chatReset') {
          const prev = activeChatControllers.get('cdp');
          if (prev) { try { prev.abort(); } catch {} activeChatControllers.delete('cdp'); }
          const fresh = chatBrain.store.create();
          broadcastState();
          try {
            composerBridge?.pushChatEvent({
              type: 'chatHistory',
              sessionId: fresh.id,
              messages: [],
              reset: true,
            });
          } catch {}
        } else if (cmd.type === 'chatAbort') {
          const prev = activeChatControllers.get('cdp');
          if (prev) { try { prev.abort(); } catch {} activeChatControllers.delete('cdp'); }
        } else if (cmd.type === 'chatSend' && cmd.message) {
          const prev = activeChatControllers.get('cdp');
          if (prev) { try { prev.abort(); } catch {} }
          const ac = new AbortController();
          activeChatControllers.set('cdp', ac);
          chatBrain.streamReply({
            sessionId: cmd.sessionId || undefined,
            message: cmd.message,
            signal: ac.signal,
            onEvent: (type, data) => {
              try {
                composerBridge?.pushChatEvent({ type, ...data });
              } catch {}
            },
          }).catch((err) => {
            try {
              composerBridge?.pushChatEvent({ type: 'error', message: String(err?.message || 'chat_error') });
            } catch {}
          }).finally(() => {
            if (activeChatControllers.get('cdp') === ac) activeChatControllers.delete('cdp');
          });
        } else if (cmd.type === 'quotaAlert' && cmd.message) {
          lastQuotaAlert = { active: true, message: String(cmd.message).slice(0, 120), updatedAt: Date.now() };
          emitBridgeEvent('quota_alert', { ts: lastQuotaAlert.updatedAt, active: true, message: lastQuotaAlert.message });
          const main = activeMainId ? conversations.get(activeMainId) : null;
          if (main && !main.active) {
            main.status = 'tired';
            main.actionText = String(cmd.message);
            main.finishedAt = Date.now();
            broadcastState();
          }
        } else if (cmd.type === 'meterRefresh') {
          setFocusedMeterConvId(cmd.conversationId || '');
          await refreshMeterSnapshot({ forceQuota: Boolean(cmd.forceQuota), convId: cmd.conversationId || '' });
        } else if (cmd.type === 'meterConfig') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = cmd.scope === 'default'
            ? contextMeter.updateDefaultConfig(cmd)
            : contextMeter.updateChatConfig(cid, cmd);
          if (res.ok) await refreshMeterSnapshot({ convId: cid });
        } else if (cmd.type === 'webhookTest') {
          const targetUrl = String(cmd.url || settings.awayWebhookUrl || '').trim();
          const res = await sendWebhookMessage(targetUrl, {
            title: 'Gemini 娘桌宠 · 测试推送',
            body: 'Webhook 通知通道已连通。',
            eventType: 'test',
          });
          try { composerBridge?.pushChatEvent({ type: 'webhookTestResult', ...res }); } catch {}
        } else if (cmd.type === 'meterCompact') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = await contextMeter.compactNow(cid);
          if (res.ok) void refreshMeterSnapshot({ convId: cid });
          try { composerBridge?.pushChatEvent({ type: 'meterActionResult', action: 'compact', ...res }); } catch {}
        } else if (cmd.type === 'meterUndoCompact') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = await contextMeter.undoCompact(cid);
          if (res.ok) void refreshMeterSnapshot({ convId: cid });
          try { composerBridge?.pushChatEvent({ type: 'meterActionResult', action: 'undo', ...res }); } catch {}
        } else if (cmd.type === 'meterNotesGet') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = chatNotesStore.getNotes(cid);
          try { composerBridge?.pushChatEvent({ type: 'meterNotes', ...res }); } catch {}
        } else if (cmd.type === 'meterNotesSave') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = chatNotesStore.saveNotes(cid, cmd.cards);
          try { composerBridge?.pushChatEvent({ type: 'meterNotes', ...res }); } catch {}
        } else if (cmd.type === 'meterSearch') {
          setFocusedMeterConvId(cmd.conversationId || '');
          const cid = resolveActiveConvId(cmd.conversationId || '');
          const res = await chatSearcher.search({
            query: String(cmd.query || ''),
            scope: cmd.scope === 'current' ? 'current' : 'all',
            conversationId: cid,
          });
          try { composerBridge?.pushChatEvent({ type: 'meterSearch', ...res }); } catch {}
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
  const actualPort = server.address()?.port || PORT;
  if (shouldShow) {
    if (alreadyAlive) return true;
    if (!fs.existsSync(PET_EXE_PATH)) return false;
    try {
      const mtime = fs.existsSync(DESKTOP_HTML_PATH) ? Math.round(fs.statSync(DESKTOP_HTML_PATH).mtimeMs) : Date.now();
      desktopProcess = spawn(
        PET_EXE_PATH,
        [`--url=http://127.0.0.1:${actualPort}/desktop.html?v=${mtime}`, `--port=${actualPort}`],
        {
          detached: false,
          stdio: 'ignore',
          windowsHide: false,
          env: {
            ...process.env,
            GEMINI_PET_TOKEN: HUB_TOKEN,
            GEMINI_PET_DATA_DIR: DATA_DIR,
          },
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

setInterval(() => {
  let anyChanged = false;
  const now = Date.now();
  for (const conv of conversations.values()) {
    const isMain = conv.id === activeMainId;
    if (isMain || (conv.active && !conv.completedByParent) || now - conv.updatedAt < 60000) {
      if (parseTranscriptIncremental(conv)) anyChanged = true;
    }
  }
  syncConfirmationContext();
  const tickRes = confirmationStore.tick(now);
  const confSnap = confirmationStore.getSnapshot(now);
  const confSig = JSON.stringify(confSnap.items.map((i) => `${i.id}:${i.remindCount}:${i.canQuickAction}:${i.elapsedSec > 0}`));
  const confChanged = confSig !== lastConfSig || tickRes.remindedIds.length > 0;
  if (confChanged) lastConfSig = confSig;

  const prevMain = activeMainId ? conversations.get(activeMainId)?.status : null;
  const snap = buildSnapshot();
  if (anyChanged || confChanged || (prevMain && snap.main.status !== prevMain) || snap.main.active) {
    broadcastState();
  }
}, 500);

setInterval(() => {
  checkDesktopProcessAlive();
}, 3000);

const MAX_REQUEST_BODY_BYTES = 4 * 1024 * 1024;

function readBody(req, maxBytes = MAX_REQUEST_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let settled = false;
    req.on('data', (c) => {
      if (settled) return;
      const buf = Buffer.isBuffer(c) ? c : Buffer.from(c);
      totalBytes += buf.byteLength;
      if (totalBytes > maxBytes) {
        settled = true;
        chunks.length = 0;
        const err = new Error('payload_too_large');
        err.statusCode = 413;
        err.code = 'payload_too_large';
        req.resume();
        reject(err);
        return;
      }
      chunks.push(buf);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const data = Buffer.concat(chunks).toString('utf8');
        resolve(data ? JSON.parse(data) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => {
      if (settled) return;
      settled = true;
      resolve({});
    });
  });
}

function safeDecodeUriComponent(raw) {
  try {
    return { ok: true, value: decodeURIComponent(raw) };
  } catch {
    return { ok: false, value: '' };
  }
}

function resolveSafeSubpath(rootDir, relPath) {
  if (!relPath || relPath.includes('\0') || relPath.includes('\\')) return '';
  const root = path.resolve(rootDir);
  const resolved = path.resolve(root, relPath);
  const rel = path.relative(root, resolved);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return '';
  return resolved;
}

function isReadableFile(p) {
  try {
    return Boolean(p) && fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

process.on('unhandledRejection', (err) => {
  lastParseError = String(err?.message || err).slice(0, 200);
});

function tokenEquals(provided, expected) {
  if (typeof provided !== 'string' || !provided) return false;
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function verifyLocalRequest(req, res, actualPort, { requireAuth = false, parsedUrl = null, allowIdeAssetOrigin = false } = {}) {
  const hostHeader = String(req.headers.host || '').trim().toLowerCase();
  const hostMatch = /^(127\.0\.0\.1|localhost|\[::1\]):(\d+)$/.exec(hostHeader);
  if (!hostMatch || Number(hostMatch[2]) !== actualPort) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":false,"error":"forbidden_host"}');
    return false;
  }

  const originHeader = String(req.headers.origin || '').trim();
  if (originHeader) {
    const allowedOrigins = new Set([
      `http://127.0.0.1:${actualPort}`,
      `http://localhost:${actualPort}`,
      `http://[::1]:${actualPort}`,
    ]);
    const lowerOrigin = originHeader.toLowerCase();
    const isIdeLocalAsset = allowIdeAssetOrigin && (lowerOrigin.startsWith('vscode-file://') || lowerOrigin === 'null' || lowerOrigin === 'file://');
    if (!allowedOrigins.has(lowerOrigin) && !isIdeLocalAsset) {
      res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"forbidden_origin"}');
      return false;
    }
    res.setHeader('Access-Control-Allow-Origin', isIdeLocalAsset ? '*' : originHeader);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Gemini-Pet-Token');
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return false;
  }

  if (requireAuth) {
    const headerToken = String(req.headers['x-gemini-pet-token'] || '').trim();
    const queryToken = parsedUrl ? String(parsedUrl.searchParams.get('token') || '').trim() : '';
    const candidate = headerToken || queryToken;
    if (!tokenEquals(candidate, HUB_TOKEN)) {
      res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"unauthorized"}');
      return false;
    }
  }

  return true;
}

const server = http.createServer(async (req, res) => {
  try {
  const actualPort = server.address()?.port || PORT;
  const parsedUrl = new URL(req.url || '/', `http://127.0.0.1:${actualPort}`);
  const urlPath = parsedUrl.pathname;

  const isPublicEndpoint =
    req.method === 'OPTIONS' ||
    (req.method === 'GET' &&
      (urlPath === '/health' ||
        urlPath === '/skins' ||
        urlPath === '/desktop.html' ||
        urlPath === '/' ||
        urlPath.startsWith('/sprites/') ||
        urlPath.startsWith('/mavatar/')));

  const isIdeAssetEndpoint =
    (req.method === 'GET' || req.method === 'OPTIONS') &&
    (urlPath.startsWith('/sprites/') || urlPath.startsWith('/mavatar/'));

  if (!verifyLocalRequest(req, res, actualPort, { requireAuth: !isPublicEndpoint, parsedUrl, allowIdeAssetOrigin: isIdeAssetEndpoint })) {
    return;
  }

  if (req.method === 'GET' && urlPath === '/health') {
    await checkDesktopProcessAlive();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      ok: true,
      port: actualPort,
      petExeExists: fs.existsSync(PET_EXE_PATH),
      desktopRunning: desktopRunningCached,
      composerBridge: composerBridge ? composerBridge.getStatus() : { port: 0, attachedPages: 0 },
    }));
    return;
  }

  if (req.method === 'GET' && urlPath === '/skins') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, skins: scanAvailableSkins() }));
    return;
  }

  if (req.method === 'GET' && urlPath === '/debug') {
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

  if (req.method === 'GET' && urlPath === '/state') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildSnapshot()));
    return;
  }

  if (req.method === 'GET' && urlPath === '/events') {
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

  if (req.method === 'GET' && urlPath === '/bridge/snapshot') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildBridgeSnapshot()));
    return;
  }

  if (req.method === 'GET' && urlPath === '/bridge/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    const lastEventId = req.headers['last-event-id'] ?? parsedUrl.searchParams.get('lastEventId') ?? undefined;
    bridgeSseHub.attach(res, {
      lastEventId,
      snapshotBuilder: () => buildBridgeSnapshot(),
    });
    req.on('close', () => bridgeSseHub.detach(res));
    return;
  }

  if (req.method === 'GET' && urlPath.startsWith('/mavatar/')) {
    const raw = urlPath.slice('/mavatar/'.length).replace(/[^a-zA-Z0-9._-]/g, '');
    const mavatarRoot = path.join(PLUGIN_ROOT, 'assets', 'mavatar');
    const allowed = new Set([
      'default.mavatar', 'sakura.mavatar', 'cyber.mavatar', 'moonlight.mavatar',
      'default-grab-nape.mavatar', 'sakura-grab-nape.mavatar', 'cyber-grab-nape.mavatar', 'moonlight-grab-nape.mavatar',
    ]);
    const fname = allowed.has(raw) ? raw : 'default.mavatar';
    const filePath = resolveSafeSubpath(mavatarRoot, fname);
    if (isReadableFile(filePath)) {
      res.writeHead(200, {
        'Content-Type': 'application/octet-stream',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache',
      });
      res.end(fs.readFileSync(filePath));
      return;
    }
    res.writeHead(404);
    res.end('Mavatar not found');
    return;
  }

  if (req.method === 'GET' && urlPath.startsWith('/sprites/')) {
    const rawRel = urlPath.slice('/sprites/'.length);
    if (!rawRel || rawRel.includes('\0') || rawRel.includes('\\') || !rawRel.toLowerCase().endsWith('.webp')) {
      res.writeHead(404);
      res.end('Sprite not found');
      return;
    }
    const baseRoot = path.join(PLUGIN_ROOT, 'assets', 'sprites');
    const skinsRoot = path.join(baseRoot, 'skins');
    const geminiRoot = path.join(baseRoot, 'gemini');
    let spritePath = '';
    if (rawRel.startsWith('skins/')) {
      const parts = rawRel.split('/');
      const skinName = parts[1] || '';
      const skinFile = parts.slice(2).join('/');
      if (/^[a-zA-Z0-9_-]+$/.test(skinName) && skinFile && !skinFile.includes('..')) {
        const skinDir = resolveSafeSubpath(skinsRoot, skinName);
        const overridePath = resolveSafeSubpath(skinsRoot, rawRel.slice('skins/'.length));
        const fallbackPath = resolveSafeSubpath(geminiRoot, skinFile);
        if (isReadableFile(overridePath)) {
          spritePath = overridePath;
        } else if (skinFile.startsWith('chibi/') && skinDir) {
          const chibiMap = {
            'chibi/f1.webp': 'happy.webp',
            'chibi/f16.webp': 'happy.webp',
            'chibi/f2.webp': 'sleeping.webp',
            'chibi/f4.webp': 'running.webp',
            'chibi/f7.webp': 'reading.webp',
            'chibi/f8.webp': 'thinking.webp',
            'chibi/f10.webp': 'writing.webp',
            'chibi/f11.webp': 'delegating.webp',
            'chibi/f13.webp': 'searching.webp',
            'chibi/f15.webp': 'oops.webp',
            'chibi/f19.webp': 'loaf.webp',
          };
          const mapped = chibiMap[skinFile] || 'idle.webp';
          const skinMainCandidate = resolveSafeSubpath(skinDir, mapped);
          const skinIdleCandidate = resolveSafeSubpath(skinDir, 'idle.webp');
          if (isReadableFile(skinMainCandidate)) spritePath = skinMainCandidate;
          else if (isReadableFile(skinIdleCandidate)) spritePath = skinIdleCandidate;
          else if (isReadableFile(fallbackPath)) spritePath = fallbackPath;
        } else if (isReadableFile(fallbackPath)) {
          spritePath = fallbackPath;
        }
      }
    } else if (!rawRel.includes('..')) {
      const p = resolveSafeSubpath(geminiRoot, rawRel);
      if (isReadableFile(p)) spritePath = p;
    }
    if (spritePath) {
      res.writeHead(200, {
        'Content-Type': 'image/webp',
        'Cache-Control': 'no-cache',
      });
      res.end(fs.readFileSync(spritePath));
      return;
    }
    res.writeHead(404);
    res.end('Sprite not found');
    return;
  }

  if (req.method === 'GET' && (urlPath === '/desktop.html' || urlPath === '/')) {
    if (fs.existsSync(DESKTOP_HTML_PATH)) {
      const rawHtml = fs.readFileSync(DESKTOP_HTML_PATH, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      });
      res.end(rawHtml);
    } else {
      res.writeHead(404);
      res.end('desktop.html not built yet');
    }
    return;
  }

  if (req.method === 'POST' && urlPath === '/hook') {
    const payload = await readBody(req);
    handleHookEvent(payload);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true}');
    return;
  }

  if (req.method === 'POST' && urlPath === '/headpat') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(recordHeadpat()));
    return;
  }

  if (req.method === 'POST' && urlPath === '/settings') {
    const body = await readBody(req);
    const snap = await applySettingsPatch(body);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(snap));
    return;
  }

  if (req.method === 'POST' && urlPath === '/demo') {
    const body = await readBody(req).catch(() => ({}));
    if (body && body.scenario) {
      const result = runMockScenario(String(body.scenario), { loopGuard, contextSense: getContextSense(), afkHandover });
      if (!result.ok) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(result));
        return;
      }
      broadcastState();
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, scenario: result.scenario, snapshot: buildSnapshot() }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(triggerDemo()));
    return;
  }

  if (req.method === 'POST' && urlPath === '/break') {
    lastBreakAt = Date.now();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildSnapshot()));
    return;
  }

  if (req.method === 'POST' && urlPath === '/vision') {
    const body = await readBody(req);
    const result = await handleVisionRequest(body);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'POST' && urlPath === '/interaction') {
    const body = await readBody(req);
    recordInteraction(body.kind, body.detail);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true}');
    return;
  }

  if (req.method === 'POST' && urlPath === '/scene-event') {
    const body = await readBody(req);
    const ev = String(body.event || '').trim();
    const result = await ambientBrain.trigger(ev, {
      processName: body.processName,
      minutes: body.minutes,
      summary: body.summary,
    });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, ...result }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/ambient/poke') {
    const body = await readBody(req);
    const result = await ambientBrain.trigger('user_poke', {
      kind: body.kind || 'poke',
      summary: body.summary || (body.kind === 'pat' ? '主人双击摸了摸头' : '主人轻轻戳了戳你'),
    });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, ...result }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/ambient/chip') {
    const body = await readBody(req);
    const result = await ambientBrain.handleChipClick({
      utteranceId: body.utteranceId,
      chipLabel: body.chipLabel,
      chipIntent: body.chipIntent,
    });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, ...result }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/ambient/dismiss') {
    const body = await readBody(req);
    const dismissed = ambientBrain.dismissBubble(body.id, { userIgnored: Boolean(body.userIgnored) });
    if (dismissed) broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, dismissed }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/chat') {
    const body = await readBody(req);
    const msgText = String(body.message || '').trim();
    if (!msgText) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"empty_message"}');
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    const ac = new AbortController();
    req.on('close', () => {
      try { ac.abort(); } catch {}
    });
    try {
      await chatBrain.streamReply({
        sessionId: typeof body.sessionId === 'string' ? body.sessionId : undefined,
        message: msgText,
        signal: ac.signal,
        onEvent: (evType, payload) => {
          if (res.writableEnded) return;
          try {
            res.write(`event: ${evType}\ndata: ${JSON.stringify(payload)}\n\n`);
          } catch {}
        },
      });
    } catch (err) {
      if (!res.writableEnded) {
        try {
          res.write(`event: error\ndata: ${JSON.stringify({ message: String(err?.message || 'chat_failed') })}\n\n`);
        } catch {}
      }
    }
    if (!res.writableEnded) res.end();
    return;
  }

  if (req.method === 'GET' && urlPath === '/conversations') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, conversations: chatBrain.store.list() }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/conversations') {
    const body = await readBody(req);
    const created = chatBrain.store.create(body.title);
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, session: created }));
    return;
  }

  if (req.method === 'DELETE' && urlPath === '/conversations') {
    chatBrain.store.clearAll();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true}');
    return;
  }

  if (urlPath.startsWith('/conversations/')) {
    const decoded = safeDecodeUriComponent(urlPath.slice('/conversations/'.length));
    if (!decoded.ok) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"invalid_uri_encoding"}');
      return;
    }
    const convId = decoded.value;
    if (req.method === 'GET') {
      const s = chatBrain.store.get(convId);
      if (!s) {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end('{"ok":false,"error":"not_found"}');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, session: s }));
      return;
    }
    if (req.method === 'DELETE') {
      const deleted = chatBrain.store.delete(convId);
      broadcastState();
      res.writeHead(deleted ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: deleted }));
      return;
    }
  }

  if (req.method === 'GET' && urlPath === '/memory') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      ok: true,
      affinity: computeAffinity(stats, memory),
      facts: memory.facts || [],
      recentErrors: memory.recentErrors || [],
      chatTurns: memory.chatTurns || 0,
    }));
    return;
  }

  if (req.method === 'DELETE' && urlPath === '/memory/facts') {
    memory.facts = [];
    saveMemory();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true,"facts":[]}');
    return;
  }

  // ── Headless LS Bridge + Context Meter + Notes + Search ──────────────
  if (req.method === 'POST' && urlPath === '/ls-bridge/register') {
    const body = await readBody(req);
    const ok = lsClient.setCreds(body);
    if (ok) {
      savePersistedLsCreds(body);
      void refreshMeterSnapshot({ forceQuota: true, convId: body.conversationId || '' });
    }
    res.writeHead(ok ? 200 : 400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok, lsConnected: lsClient.isConnected() }));
    return;
  }

  if (req.method === 'GET' && urlPath === '/meter/context') {
    const convId = resolveActiveConvId(parsedUrl.searchParams.get('conversationId') || '');
    const snap = await refreshMeterSnapshot({ convId });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, ...snap }));
    return;
  }

  if (req.method === 'GET' && urlPath === '/meter/quota') {
    const force = parsedUrl.searchParams.get('force') === '1' || parsedUrl.searchParams.get('force') === 'true';
    const quota = await lsClient.getQuota({ force });
    const quotaAlertChanged = evaluateRealQuotaAlert(quota);
    cachedMeterSnapshot = { ...cachedMeterSnapshot, lsConnected: lsClient.isConnected(), quota };
    if (quotaAlertChanged) broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, lsConnected: lsClient.isConnected(), ...quota }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/meter/config') {
    const body = await readBody(req);
    const convId = resolveActiveConvId(body.conversationId || '');
    const result = body.scope === 'default'
      ? contextMeter.updateDefaultConfig(body)
      : contextMeter.updateChatConfig(convId, body);
    if (result.ok) {
      await refreshMeterSnapshot({ convId });
    }
    res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'POST' && urlPath === '/webhook/test') {
    const body = await readBody(req).catch(() => ({}));
    const targetUrl = String(body.url || settings.awayWebhookUrl || '').trim();
    const result = await sendWebhookMessage(targetUrl, {
      title: 'Gemini 娘桌宠 · 测试推送',
      body: 'Webhook 通知通道已连通。',
      eventType: 'test',
    });
    res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'POST' && urlPath === '/meter/compact') {
    const body = await readBody(req);
    const convId = resolveActiveConvId(body.conversationId || '');
    const result = await contextMeter.compactNow(convId);
    if (result.ok) {
      void refreshMeterSnapshot({ convId });
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'POST' && urlPath === '/meter/undo-compact') {
    const body = await readBody(req);
    const convId = resolveActiveConvId(body.conversationId || '');
    const result = await contextMeter.undoCompact(convId);
    if (result.ok) {
      void refreshMeterSnapshot({ convId });
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'GET' && urlPath === '/meter/notes') {
    const convId = resolveActiveConvId(parsedUrl.searchParams.get('conversationId') || '');
    const result = chatNotesStore.getNotes(convId);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'POST' && urlPath === '/meter/notes') {
    const body = await readBody(req);
    const convId = resolveActiveConvId(body.conversationId || '');
    const result = chatNotesStore.saveNotes(convId, body.cards);
    res.writeHead(result.ok ? 200 : 400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'GET' && urlPath === '/meter/search') {
    const q = parsedUrl.searchParams.get('q') || '';
    const scope = parsedUrl.searchParams.get('scope') === 'current' ? 'current' : 'all';
    const convId = resolveActiveConvId(parsedUrl.searchParams.get('conversationId') || '');
    const result = await chatSearcher.search({ query: q, scope, conversationId: convId });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
    return;
  }

  if (req.method === 'DELETE' && urlPath.startsWith('/memory/facts/')) {
    const decoded = safeDecodeUriComponent(urlPath.slice('/memory/facts/'.length));
    if (!decoded.ok) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"invalid_uri_encoding"}');
      return;
    }
    const factId = decoded.value;
    memory.facts = (memory.facts || []).filter((f) => f.id !== factId);
    saveMemory();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, facts: memory.facts }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/foreground') {
    const body = await readBody(req);
    foregroundInfo = {
      title: String(body.title || '').slice(0, 200),
      isAntigravity: Boolean(body.isAntigravity),
      ts: Date.now(),
    };
    syncConfirmationContext();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end('{"ok":true}');
    return;
  }

  if (req.method === 'POST' && urlPath === '/presence') {
    const body = await readBody(req);
    const nextAway = Boolean(body.away);
    const nextIdleSec = Math.max(0, Math.round(Number(body.idleSec || 0)));
    const changed = nextAway !== userPresence.away;
    userPresence = { away: nextAway, idleSec: nextIdleSec, updatedAt: Date.now() };
    const handoverRes = afkHandover.setPresence({
      away: nextAway,
      pendingConfirmations: confirmationStore.getSnapshot().items,
      now: userPresence.updatedAt,
    });
    if (handoverRes.escalated?.length > 0) {
      notifyAwayWebhook('离座超时待审批', `有 ${handoverRes.escalated.length} 项待审批已超过 20 秒`);
    }
    if (changed || handoverRes.transition) {
      emitBridgeEvent('user_away', { ts: userPresence.updatedAt, userAway: nextAway, idleSec: nextIdleSec });
      broadcastState();
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, userAway: nextAway, idleSec: nextIdleSec, duty: afkHandover.getSnapshot() }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/duty/handover') {
    const handoverRes = afkHandover.manualHandover({ pendingConfirmations: confirmationStore.getSnapshot().items });
    if (handoverRes.escalated?.length > 0) {
      notifyAwayWebhook('离座超时待审批', `有 ${handoverRes.escalated.length} 项待审批已超过 20 秒`);
    }
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, duty: afkHandover.getSnapshot() }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/duty/ack') {
    afkHandover.ackDebrief();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, duty: afkHandover.getSnapshot() }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/sentinel/snooze') {
    const body = await readBody(req).catch(() => ({}));
    loopGuard.snooze(Number(body?.durationMs) || 90000);
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, loop: loopGuard.getSnapshot() }));
    return;
  }

  if (req.method === 'POST' && urlPath === '/confirmations/dismiss-all') {
    dismissAllConfirmationsAndSuppress();
    broadcastState();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(buildSnapshot()));
    return;
  }

  if (req.method === 'POST' && urlPath.startsWith('/confirmations/')) {
    const tail = urlPath.slice('/confirmations/'.length);
    const slash = tail.lastIndexOf('/');
    if (slash > 0) {
      const decoded = safeDecodeUriComponent(tail.slice(0, slash));
      if (!decoded.ok) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end('{"ok":false,"error":"invalid_uri_encoding"}');
        return;
      }
      const confId = decoded.value;
      const action = tail.slice(slash + 1);
      if (action === 'dismiss') {
        dismissConfirmationAndSuppress(confId);
        broadcastState();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(buildSnapshot()));
        return;
      }
      if (action === 'focus') {
        const result = await handleConfirmationFocus(confId);
        res.writeHead(result.ok ? 200 : 404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(result));
        return;
      }
      if (action === 'action') {
        const body = await readBody(req);
        const replyText = typeof body.replyText === 'string' ? body.replyText.trim().slice(0, 200) : '';
        const result = await handleConfirmationAction(confId, body.decision, body.source || 'desktop', {
          replyText,
          confirmNonce: typeof body.confirmNonce === 'string' ? body.confirmNonce : '',
        });
        res.writeHead(result.status || (result.ok ? 200 : 404), { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(result));
        return;
      }
      if (action === 'resolve') {
        const body = await readBody(req);
        const { status, body: respBody } = await handleRemoteConfirmationResolve(confId, {
          decision: body.decision,
          source: body.source,
          note: body.note,
          confirmNonce: typeof body.confirmNonce === 'string' ? body.confirmNonce : '',
        });
        res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(respBody));
        return;
      }
    }
  }

  res.writeHead(404);
  res.end('Not found');
  } catch (err) {
    if (err?.code === 'payload_too_large' || err?.statusCode === 413) {
      if (!res.headersSent) {
        res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end('{"ok":false,"error":"payload_too_large"}');
      } else if (!res.writableEnded) {
        res.end();
      }
      return;
    }
    lastParseError = String(err?.message || err).slice(0, 200);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end('{"ok":false,"error":"internal_error"}');
    } else if (!res.writableEnded) {
      res.end();
    }
  }
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    process.exit(0);
  }
  console.error('state-hub error:', err);
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', async () => {
  const boundPort = server.address()?.port || PORT;
  if (process.env.GEMINI_PET_PRINT_READY === '1') {
    process.stdout.write(`READY:${boundPort}\n`);
  }
  await checkDesktopProcessAlive();
  if (
    process.env.GEMINI_PET_DISABLE_CDP !== '1' &&
    (settings.displayMode === 'both' || settings.displayMode === 'desktop') &&
    settings.desktopVisible
  ) {
    await ensureDesktopPet(true);
  }
});
