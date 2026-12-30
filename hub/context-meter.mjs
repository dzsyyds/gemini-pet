/**
 * hub/context-meter.mjs — Live Context Token Meter, 5-Part Breakdown & Smart Auto-Compact
 *
 * Incrementally scans `<appData>/brain/<conv>/.system_generated/logs/transcript.jsonl`
 * to compute:
 *   - Live context tokens (0–512K) & per-session delta
 *   - 5-part breakdown (system, summary, tools, replies, user)
 *   - Active model quota group ('gemini' | 'other')
 *   - 1-click Compact & safe Undo Compact (with cutoff persistence)
 *   - Per-chat Smart Auto-Compact threshold (10K–500K), waiting for turn end
 *
 * Auto-migrates existing per-chat settings from legacy `sidecar_data/antimetro` on first load.
 */

import fs from 'fs';
import os from 'os';
import path from 'path';

export const CONTEXT_MAX_TOKENS = 512000;
export const AUTO_COMPACT_MIN = 10000;
export const AUTO_COMPACT_MAX = 500000;
export const DEFAULT_AUTO_COMPACT_THRESHOLD = 200000;

const DEFAULT_APP_DATA = path.join(os.homedir(), '.gemini', 'antigravity');
const LEGACY_ANTIMETRO_SETTINGS = path.join(
  DEFAULT_APP_DATA,
  'sidecar_data',
  'antimetro',
  'antimetro',
  'data',
  'settings.json',
);

export function isValidConvId(convId) {
  return typeof convId === 'string' && /^[a-zA-Z0-9_-]{8,96}$/.test(convId);
}

function clampThreshold(val) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return DEFAULT_AUTO_COMPACT_THRESHOLD;
  return Math.max(AUTO_COMPACT_MIN, Math.min(AUTO_COMPACT_MAX, n));
}

function detectModelGroup(modelStr = '') {
  const lower = String(modelStr || '').toLowerCase();
  if (!lower) return '';
  if (lower.includes('gemini')) return 'gemini';
  if (lower.includes('claude') || lower.includes('gpt') || lower.includes('o1') || lower.includes('o3') || lower.includes('o4')) {
    return 'other';
  }
  return 'other';
}

function isCompactCmdText(text = '') {
  const t = String(text || '').trim().toLowerCase();
  return t === '/compact' || t.startsWith('/compact ');
}

function extractUsageTokens(obj) {
  const u = obj?.usage || obj?.tokenUsage || obj?.metadata?.usage || obj?.metadata?.tokenUsage || null;
  if (!u || typeof u !== 'object') {
    const inp = Number(obj?.inputTokens ?? obj?.input_tokens ?? 0) || 0;
    const cache = Number(obj?.cacheReadTokens ?? obj?.cache_read_tokens ?? 0) || 0;
    const out = Number(obj?.outputTokens ?? obj?.output_tokens ?? 0) || 0;
    return {
      hasTokens: inp > 0 || cache > 0 || out > 0,
      inputTokens: inp,
      cacheReadTokens: cache,
      outputTokens: out,
    };
  }
  const inp = Number(u.inputTokens ?? u.input_tokens ?? u.promptTokens ?? u.prompt_tokens ?? 0) || 0;
  const cache = Number(u.cacheReadTokens ?? u.cache_read_tokens ?? u.cachedContentTokenCount ?? 0) || 0;
  const out = Number(u.outputTokens ?? u.output_tokens ?? u.candidatesTokens ?? u.completionTokens ?? 0) || 0;
  return {
    hasTokens: inp > 0 || cache > 0 || out > 0,
    inputTokens: inp,
    cacheReadTokens: cache,
    outputTokens: out,
  };
}

export function parseTranscriptLineMetrics(line) {
  if (!line || line[0] !== '{') return null;
  let obj;
  try {
    obj = JSON.parse(line);
  } catch {
    return null;
  }
  if (!obj || typeof obj !== 'object') return null;

  const rawType = String(obj.type || obj.stepType || obj.kind || '').toUpperCase();
  const rawStatus = String(obj.status || '').toUpperCase();
  const stepIndex = Number(obj.stepIndex ?? obj.step_index ?? obj.index ?? 0) || 0;
  const createdAt = String(obj.createdAt || obj.created_at || obj.timestamp || '');
  const content = typeof obj.content === 'string'
    ? obj.content
    : (typeof obj.text === 'string' ? obj.text : (typeof obj.message === 'string' ? obj.message : ''));
  const toolCalls = Array.isArray(obj.toolCalls || obj.tool_calls) ? (obj.toolCalls || obj.tool_calls) : [];
  const hasToolCalls = toolCalls.length > 0;
  const model = String(obj.model || obj.modelName || obj.metadata?.model || '').trim();
  const parsedCreatedAt = createdAt ? Date.parse(createdAt) : NaN;
  const createdAtMs = Number.isFinite(parsedCreatedAt) && parsedCreatedAt > 0 ? parsedCreatedAt : 0;
  const usage = extractUsageTokens(obj);

  let kind = 'generic';
  if (rawType.includes('CHECKPOINT')) kind = 'checkpoint';
  else if (rawType.includes('USER_INPUT') || rawType === 'USER') kind = 'user';
  else if (rawType.includes('PLANNER_RESPONSE') || rawType === 'ASSISTANT' || rawType === 'MODEL') kind = 'planner';
  else if (rawType.includes('SYSTEM')) kind = 'system';
  else if (rawType.includes('ERROR')) kind = 'error';

  const status = rawStatus.includes('RUN') || rawStatus.includes('PEND')
    ? 'running'
    : (rawStatus.includes('FAIL') || rawStatus.includes('ERR') || rawStatus.includes('CANCEL')
      ? 'failed'
      : 'done');

  return {
    stepIndex,
    kind,
    status,
    failed: status === 'failed',
    createdAt,
    createdAtMs,
    contentBytes: Buffer.byteLength(content || '', 'utf8'),
    hasContent: Boolean(content && content.trim().length > 0),
    hasToolCalls,
    isCompactCmd: kind === 'user' && isCompactCmdText(content),
    model,
    modelGroup: detectModelGroup(model),
    ...usage,
  };
}

function createEmptyScan() {
  return {
    offset: 0,
    mtimeMs: 0,
    size: 0,
    latestStepIndex: 0,
    lastNonCompactStep: null,
    undoStepIndex: null,
    lastCheckpointStep: 0,
    checkpointCount: 0,
    compactInFlight: false,
    justCompressed: false,
    hasContextData: false,
    contextTokens: 0,
    sessionBaselineTokens: null,
    deltaTokens: 0,
    hasDelta: false,
    breakdownInitialized: false,
    breakdown: { system: 0, summary: 0, tools: 0, replies: 0, user: 0 },
    prevPlannerOutput: 0,
    pendingUserBytes: 0,
    pendingToolBytes: 0,
    pendingSystemBytes: 0,
    activeQuotaGroup: '',
    activeModel: '',
    lastInputTokens: 0,
    lastCacheReadTokens: 0,
    lastOutputTokens: 0,
    cacheHitPct: null,
    turnStartedAtMs: 0,
    lastStepAtMs: 0,
    turnFirstPlannerAtMs: 0,
    lastTurnTtftMs: null,
    lastTurnTps: null,
    compactions: [],
    totalSavedTokens: 0,
    userMessages: 0,
    modelMessages: 0,
    turnFinished: false,
    isBusy: false,
    firstMessageAt: '',
    lastMessageAt: '',
  };
}

function scaleBreakdown(b, targetTotal) {
  const sum = b.system + b.summary + b.tools + b.replies + b.user;
  if (sum <= 0 || targetTotal <= 0) {
    b.system = targetTotal;
    b.summary = 0;
    b.tools = 0;
    b.replies = 0;
    b.user = 0;
    return;
  }
  const ratio = targetTotal / sum;
  b.summary = Math.round(b.summary * ratio);
  b.tools = Math.round(b.tools * ratio);
  b.replies = Math.round(b.replies * ratio);
  b.user = Math.round(b.user * ratio);
  const used = b.summary + b.tools + b.replies + b.user;
  b.system = Math.max(0, targetTotal - used);
}

export function applyStepMetrics(scan, m) {
  const isUser = m.kind === 'user' && !m.isCompactCmd;
  const isModelReply = m.kind === 'planner' && m.hasContent && !m.hasToolCalls;
  const prevStepAtMs = scan.lastStepAtMs || 0;

  if (m.stepIndex > scan.latestStepIndex) scan.latestStepIndex = m.stepIndex;

  if (m.isCompactCmd) {
    scan.compactInFlight = !m.failed;
  } else if (isUser) {
    scan.compactInFlight = false;
    scan.undoStepIndex = null;
    scan.lastNonCompactStep = m.stepIndex;
    scan.userMessages += 1;
    scan.sessionBaselineTokens = scan.hasContextData ? scan.contextTokens : 0;
    scan.deltaTokens = 0;
    scan.hasDelta = true;
    scan.justCompressed = false;
    scan.turnStartedAtMs = m.createdAtMs || 0;
    scan.turnFirstPlannerAtMs = 0;
  } else {
    if (m.failed || m.kind === 'error') scan.compactInFlight = false;
    if (isModelReply) scan.modelMessages += 1;
    if (m.kind !== 'checkpoint' && !scan.compactInFlight) {
      scan.lastNonCompactStep = m.stepIndex;
      if (m.kind === 'planner' || m.kind === 'generic' || m.kind === 'error') {
        scan.undoStepIndex = null;
        scan.justCompressed = false;
      }
    }
  }

  if (isUser) scan.pendingUserBytes += Math.max(1, m.contentBytes);
  else if (m.kind === 'generic') scan.pendingToolBytes += Math.max(1, m.contentBytes);
  else if (m.kind === 'system') scan.pendingSystemBytes += Math.max(1, m.contentBytes);

  if (m.kind === 'checkpoint') {
    const prevTokens = scan.hasContextData ? scan.contextTokens : 0;
    const savedTokens = Math.max(0, prevTokens - m.outputTokens);
    scan.totalSavedTokens += savedTokens;
    scan.compactions.push({
      stepIndex: m.stepIndex,
      beforeTokens: prevTokens,
      afterTokens: m.outputTokens,
      savedTokens,
      createdAt: m.createdAt || '',
    });
    if (scan.compactions.length > 8) scan.compactions.shift();
    scan.checkpointCount += 1;
    if (m.stepIndex >= scan.lastCheckpointStep) scan.lastCheckpointStep = m.stepIndex;
    scan.undoStepIndex = scan.lastNonCompactStep;
    scan.compactInFlight = false;
    scan.deltaTokens = m.outputTokens - prevTokens;
    scan.hasDelta = true;
    scan.contextTokens = m.outputTokens;
    scan.hasContextData = true;
    scan.justCompressed = true;
    scan.sessionBaselineTokens = m.outputTokens;
    scan.breakdown = { system: 0, summary: m.outputTokens, tools: 0, replies: 0, user: 0 };
    scan.breakdownInitialized = false;
    scan.prevPlannerOutput = 0;
    scan.pendingUserBytes = 0;
    scan.pendingToolBytes = 0;
    scan.pendingSystemBytes = 0;
  } else if (m.kind === 'planner' && m.hasTokens) {
    const total = m.cacheReadTokens + m.inputTokens;
    if (total > 0) {
      scan.lastInputTokens = m.inputTokens;
      scan.lastCacheReadTokens = m.cacheReadTokens;
      scan.lastOutputTokens = m.outputTokens;
      scan.cacheHitPct = Math.round((m.cacheReadTokens / total) * 100);
      if (scan.sessionBaselineTokens === null) {
        scan.sessionBaselineTokens = scan.hasContextData ? scan.contextTokens : 0;
      }
      scan.deltaTokens = total - scan.sessionBaselineTokens;
      scan.hasDelta = true;
      scan.contextTokens = total;
      scan.hasContextData = true;

      if (!scan.breakdownInitialized) {
        const summaryTok = Math.min(scan.breakdown.summary, total);
        const afterSummary = Math.max(0, total - summaryTok);
        const estUser = scan.pendingUserBytes > 0
          ? Math.min(Math.floor(scan.pendingUserBytes / 4), Math.floor(afterSummary / 2))
          : 0;
        scan.breakdown = {
          system: Math.max(0, afterSummary - estUser),
          summary: summaryTok,
          tools: 0,
          replies: 0,
          user: estUser,
        };
        scan.breakdownInitialized = true;
      } else {
        const prevTotal = scan.breakdown.system + scan.breakdown.summary + scan.breakdown.tools + scan.breakdown.replies + scan.breakdown.user;
        if (total > prevTotal) {
          const delta = total - prevTotal;
          const replyAdd = Math.min(scan.prevPlannerOutput, delta);
          scan.breakdown.replies += replyAdd;
          const rem = delta - replyAdd;
          if (rem > 0) {
            const sumB = scan.pendingUserBytes + scan.pendingToolBytes + scan.pendingSystemBytes;
            if (sumB === 0) {
              scan.breakdown.system += rem;
            } else {
              const userPart = Math.floor((rem * scan.pendingUserBytes) / sumB);
              const toolPart = Math.floor((rem * scan.pendingToolBytes) / sumB);
              const sysPart = Math.max(0, rem - userPart - toolPart);
              scan.breakdown.user += userPart;
              scan.breakdown.tools += toolPart;
              scan.breakdown.system += sysPart;
            }
          }
        } else if (total < prevTotal) {
          scaleBreakdown(scan.breakdown, total);
        }
      }
      scan.prevPlannerOutput = m.outputTokens;
      scan.pendingUserBytes = 0;
      scan.pendingToolBytes = 0;
      scan.pendingSystemBytes = 0;
    }
    if (scan.turnStartedAtMs > 0 && !scan.turnFirstPlannerAtMs && m.createdAtMs >= scan.turnStartedAtMs) {
      const ttft = m.createdAtMs - scan.turnStartedAtMs;
      if (ttft <= 300000) {
        scan.turnFirstPlannerAtMs = m.createdAtMs;
        scan.lastTurnTtftMs = ttft;
      }
    }
    if (m.outputTokens >= 20 && prevStepAtMs > 0 && m.createdAtMs > prevStepAtMs) {
      const durSec = (m.createdAtMs - prevStepAtMs) / 1000;
      if (durSec >= 1 && durSec <= 600) {
        scan.lastTurnTps = Math.round((m.outputTokens / durSec) * 10) / 10;
      }
    }
  }

  if (m.model) scan.activeModel = m.model;
  if (m.modelGroup) scan.activeQuotaGroup = m.modelGroup;
  if (m.createdAt) {
    if (!scan.firstMessageAt && (isUser || isModelReply)) scan.firstMessageAt = m.createdAt;
    if (isUser || isModelReply || !scan.lastMessageAt) scan.lastMessageAt = m.createdAt;
  }
  if (m.createdAtMs > 0) scan.lastStepAtMs = m.createdAtMs;

  scan.turnFinished = m.kind === 'planner' && m.status === 'done' && !m.hasToolCalls && !m.failed;
  scan.isBusy = !m.failed && (
    m.status === 'running' ||
    m.kind === 'user' ||
    m.kind === 'system' ||
    (m.kind === 'planner' && m.hasToolCalls) ||
    m.kind === 'generic'
  );
}

export function createContextMeter({
  appDataDir = DEFAULT_APP_DATA,
  storePath = path.join(DEFAULT_APP_DATA, 'gemini-pet-meter.json'),
  legacySettingsPath = LEGACY_ANTIMETRO_SETTINGS,
  lsClient = null,
  onAutoCompact = null,
  onAutoCompactError = null,
  now = () => Date.now(),
} = {}) {
  const scans = new Map();
  const autoCompactLastTriggered = new Map();
  const autoCompactLastFailed = new Map();
  const autoCompactLastError = new Map();
  const autoCompactInFlight = new Set();
  let store = {
    defaults: { autoCompactEnabled: false, autoCompactThreshold: DEFAULT_AUTO_COMPACT_THRESHOLD },
    chats: {},
    cutoffs: {},
    migratedLegacy: false,
  };

  function saveStore() {
    try {
      fs.mkdirSync(path.dirname(storePath), { recursive: true });
      const tmp = `${storePath}.tmp.${process.pid}`;
      fs.writeFileSync(tmp, JSON.stringify(store, null, 2), 'utf8');
      fs.renameSync(tmp, storePath);
    } catch {}
  }

  function loadStore() {
    let loaded = false;
    try {
      if (fs.existsSync(storePath)) {
        const parsed = JSON.parse(fs.readFileSync(storePath, 'utf8'));
        if (parsed && typeof parsed === 'object') {
          const rawDefaults = parsed.defaults && typeof parsed.defaults === 'object' ? parsed.defaults : {};
          store = {
            defaults: {
              autoCompactEnabled: Boolean(rawDefaults.autoCompactEnabled ?? rawDefaults.auto_compact_enabled),
              autoCompactThreshold: clampThreshold(rawDefaults.autoCompactThreshold ?? rawDefaults.auto_compact_threshold ?? DEFAULT_AUTO_COMPACT_THRESHOLD),
            },
            chats: parsed.chats && typeof parsed.chats === 'object' ? parsed.chats : {},
            cutoffs: parsed.cutoffs && typeof parsed.cutoffs === 'object' ? parsed.cutoffs : {},
            migratedLegacy: Boolean(parsed.migratedLegacy),
          };
          loaded = true;
        }
      }
    } catch {}

    // One-time seamless migration of legacy Antimetro per-chat auto-compact thresholds
    if (!store.migratedLegacy && legacySettingsPath && fs.existsSync(legacySettingsPath)) {
      try {
        const legacy = JSON.parse(fs.readFileSync(legacySettingsPath, 'utf8'));
        const legacyChats = legacy?.chats && typeof legacy.chats === 'object' ? legacy.chats : {};
        for (const [cid, cfg] of Object.entries(legacyChats)) {
          if (!isValidConvId(cid) || store.chats[cid]) continue;
          store.chats[cid] = {
            autoCompactEnabled: Boolean(cfg?.auto_compact_enabled),
            autoCompactThreshold: clampThreshold(cfg?.auto_compact_threshold ?? DEFAULT_AUTO_COMPACT_THRESHOLD),
          };
        }
        const legacyCutoffs = legacy?.cutoffs && typeof legacy.cutoffs === 'object' ? legacy.cutoffs : {};
        for (const [cid, cut] of Object.entries(legacyCutoffs)) {
          if (!isValidConvId(cid) || store.cutoffs[cid]) continue;
          if (Number.isFinite(Number(cut?.bytes_len)) && Number.isFinite(Number(cut?.max_step))) {
            store.cutoffs[cid] = { bytesLen: Number(cut.bytes_len), maxStep: Number(cut.max_step) };
          }
        }
        store.migratedLegacy = true;
        saveStore();
      } catch {
        if (!loaded) {
          store.migratedLegacy = true;
          saveStore();
        }
      }
    }
  }

  loadStore();

  function transcriptPath(convId) {
    return path.join(appDataDir, 'brain', convId, '.system_generated', 'logs', 'transcript.jsonl');
  }

  function getDefaultConfig() {
    const raw = store.defaults && typeof store.defaults === 'object' ? store.defaults : {};
    return {
      autoCompactEnabled: Boolean(raw.autoCompactEnabled),
      autoCompactThreshold: clampThreshold(raw.autoCompactThreshold ?? DEFAULT_AUTO_COMPACT_THRESHOLD),
    };
  }

  function updateDefaultConfig(patch = {}) {
    const cur = getDefaultConfig();
    const next = {
      autoCompactEnabled: typeof patch.autoCompactEnabled === 'boolean'
        ? patch.autoCompactEnabled
        : (typeof patch.auto_compact_enabled === 'boolean' ? patch.auto_compact_enabled : cur.autoCompactEnabled),
      autoCompactThreshold: patch.autoCompactThreshold !== undefined
        ? clampThreshold(patch.autoCompactThreshold)
        : (patch.auto_compact_threshold !== undefined ? clampThreshold(patch.auto_compact_threshold) : cur.autoCompactThreshold),
    };
    store.defaults = next;
    saveStore();
    return { ok: true, defaults: next };
  }

  function getChatConfig(convId) {
    const raw = isValidConvId(convId) ? store.chats[convId] : null;
    if (raw && typeof raw === 'object') {
      return {
        autoCompactEnabled: Boolean(raw.autoCompactEnabled),
        autoCompactThreshold: clampThreshold(raw.autoCompactThreshold ?? DEFAULT_AUTO_COMPACT_THRESHOLD),
        isOverride: true,
      };
    }
    return {
      ...getDefaultConfig(),
      isOverride: false,
    };
  }

  function updateChatConfig(convId, patch = {}) {
    if (!isValidConvId(convId)) return { ok: false, error: 'Invalid conversationId' };
    const cur = getChatConfig(convId);
    const next = {
      autoCompactEnabled: typeof patch.autoCompactEnabled === 'boolean'
        ? patch.autoCompactEnabled
        : (typeof patch.auto_compact_enabled === 'boolean' ? patch.auto_compact_enabled : cur.autoCompactEnabled),
      autoCompactThreshold: patch.autoCompactThreshold !== undefined
        ? clampThreshold(patch.autoCompactThreshold)
        : (patch.auto_compact_threshold !== undefined ? clampThreshold(patch.auto_compact_threshold) : cur.autoCompactThreshold),
    };
    store.chats[convId] = next;
    saveStore();
    return { ok: true, config: next };
  }

  function scanConversation(convId) {
    if (!isValidConvId(convId)) return createEmptyScan();
    const tp = transcriptPath(convId);
    let stat;
    try {
      stat = fs.statSync(tp);
    } catch {
      scans.delete(convId);
      return createEmptyScan();
    }

    const cutoff = store.cutoffs[convId] || null;
    let scan = scans.get(convId);
    if (scan && scan.size === stat.size && scan.mtimeMs === stat.mtimeMs) {
      return scan;
    }
    if (!scan || stat.size < scan.offset) {
      scan = createEmptyScan();
    }

    try {
      const fd = fs.openSync(tp, 'r');
      try {
        const readLen = stat.size - scan.offset;
        if (readLen > 0) {
          const buf = Buffer.allocUnsafe(readLen);
          fs.readSync(fd, buf, 0, readLen, scan.offset);
          const lastNl = buf.lastIndexOf(0x0a);
          if (lastNl >= 0) {
            let pos = 0;
            while (pos <= lastNl) {
              const nlIdx = buf.indexOf(0x0a, pos);
              if (nlIdx < 0 || nlIdx > lastNl) break;
              const lineEndByte = scan.offset + nlIdx + 1;
              const line = buf.subarray(pos, nlIdx).toString('utf8').trim();
              pos = nlIdx + 1;
              if (!line) continue;
              const m = parseTranscriptLineMetrics(line);
              if (!m) continue;
              if (cutoff && lineEndByte <= cutoff.bytesLen && m.stepIndex > cutoff.maxStep) {
                continue;
              }
              applyStepMetrics(scan, m);
            }
            scan.offset += lastNl + 1;
          }
        }
      } finally {
        fs.closeSync(fd);
      }
      scan.size = stat.size;
      scan.mtimeMs = stat.mtimeMs;
      scans.set(convId, scan);
    } catch {}

    return scan;
  }

  async function getContext(convId, { includeLive = true } = {}) {
    const defCfg = getDefaultConfig();
    const cfg = getChatConfig(convId);
    const scan = scanConversation(convId);
    let isBusy = scan.isBusy;
    if (includeLive && lsClient && lsClient.isConnected() && isValidConvId(convId)) {
      try {
        const live = await lsClient.getLiveStatus(convId);
        if (live.known) {
          isBusy = live.isRunning || live.hasBgTask;
        }
      } catch {}
    }

    let activeErr = null;
    if (isValidConvId(convId)) {
      const errRec = autoCompactLastError.get(convId);
      if (errRec) {
        if (scan.justCompressed || now() - errRec.ts > 30 * 60 * 1000) {
          autoCompactLastError.delete(convId);
        } else {
          activeErr = { ...errRec };
        }
      }
    }

    const pct = Math.min(100, Math.round((scan.contextTokens / CONTEXT_MAX_TOKENS) * 100));
    return {
      conversationId: convId || '',
      tokens: scan.contextTokens,
      maxTokens: CONTEXT_MAX_TOKENS,
      pct,
      deltaTokens: scan.deltaTokens,
      hasDelta: scan.hasDelta,
      hasData: scan.hasContextData,
      breakdown: { ...scan.breakdown },
      activeQuotaGroup: scan.activeQuotaGroup,
      modelName: scan.activeModel,
      cacheHitPct: scan.cacheHitPct,
      lastInputTokens: scan.lastInputTokens,
      lastCacheReadTokens: scan.lastCacheReadTokens,
      lastOutputTokens: scan.lastOutputTokens,
      lastTurnTtftMs: scan.lastTurnTtftMs,
      lastTurnTps: scan.lastTurnTps,
      checkpointCount: scan.checkpointCount,
      compactions: [...scan.compactions].reverse(),
      totalSavedTokens: scan.totalSavedTokens,
      justCompressed: scan.justCompressed,
      canUndo: scan.undoStepIndex !== null && !isBusy,
      undoStepIndex: scan.undoStepIndex,
      isBusy,
      turnFinished: scan.turnFinished,
      userMessages: scan.userMessages,
      modelMessages: scan.modelMessages,
      lsConnected: Boolean(lsClient && lsClient.isConnected()),
      autoCompactEnabled: cfg.autoCompactEnabled,
      autoCompactThreshold: cfg.autoCompactThreshold,
      autoCompactIsOverride: Boolean(cfg.isOverride),
      defaultAutoCompactEnabled: defCfg.autoCompactEnabled,
      defaultAutoCompactThreshold: defCfg.autoCompactThreshold,
      lastAutoCompactError: activeErr,
    };
  }

  async function compactNow(convId) {
    if (!isValidConvId(convId)) return { ok: false, error: 'No active conversation' };
    if (!lsClient || !lsClient.isConnected()) {
      return { ok: false, error: 'LS 桥未连接（请重启一次 Antigravity 激活无头 Sidecar）' };
    }
    const ctx = await getContext(convId, { includeLive: true });
    if (ctx.isBusy) return { ok: false, error: '等待当前回复结束后再压缩' };
    const res = await lsClient.triggerCompact(convId);
    if (!res.ok) return res;
    autoCompactLastTriggered.set(convId, now());
    autoCompactLastError.delete(convId);
    return { ok: true };
  }

  async function undoCompact(convId) {
    if (!isValidConvId(convId)) return { ok: false, error: 'No active conversation' };
    if (!lsClient || !lsClient.isConnected()) {
      return { ok: false, error: 'LS 桥未连接（请重启一次 Antigravity 激活无头 Sidecar）' };
    }
    const ctx = await getContext(convId, { includeLive: true });
    if (ctx.isBusy) return { ok: false, error: '等待当前回复结束后再撤销' };
    if (ctx.undoStepIndex === null) return { ok: false, error: '当前没有可撤销的压缩记录' };

    const res = await lsClient.triggerUndoCompact(convId, ctx.undoStepIndex);
    if (!res.ok) return res;

    try {
      const stat = fs.statSync(transcriptPath(convId));
      store.cutoffs[convId] = { bytesLen: stat.size, maxStep: ctx.undoStepIndex };
      saveStore();
    } catch {}
    scans.delete(convId);
    return { ok: true, context: await getContext(convId, { includeLive: false }) };
  }

  function getAutoCompactCandidates(extraConvIds = []) {
    const seen = new Set();
    const out = [];
    for (const [cid, cfg] of Object.entries(store.chats)) {
      if (isValidConvId(cid) && Boolean(cfg?.autoCompactEnabled)) {
        seen.add(cid);
        out.push(cid);
      }
    }
    if (getDefaultConfig().autoCompactEnabled && Array.isArray(extraConvIds)) {
      for (const cid of extraConvIds) {
        if (!isValidConvId(cid) || seen.has(cid)) continue;
        if (store.chats[cid] && typeof store.chats[cid] === 'object') continue;
        seen.add(cid);
        out.push(cid);
      }
    }
    return out;
  }

  async function maybeAutoCompact(convId) {
    if (!isValidConvId(convId) || !lsClient || !lsClient.isConnected()) return false;
    if (autoCompactInFlight.has(convId)) return false;
    const cfg = getChatConfig(convId);
    if (!cfg.autoCompactEnabled) return false;

    const currentNow = now();
    const lastAt = autoCompactLastTriggered.get(convId) || 0;
    if (lastAt && currentNow - lastAt < 45000) return false;
    const lastFailAt = autoCompactLastFailed.get(convId) || 0;
    if (lastFailAt && currentNow - lastFailAt < 15000) return false;

    const ctx = await getContext(convId, { includeLive: true });
    if (!ctx.hasData || ctx.isBusy || !ctx.turnFinished || ctx.justCompressed) return false;
    if (ctx.tokens < cfg.autoCompactThreshold) return false;

    autoCompactInFlight.add(convId);
    try {
      const res = await lsClient.triggerCompact(convId);
      if (res.ok) {
        autoCompactLastTriggered.set(convId, now());
        autoCompactLastFailed.delete(convId);
        autoCompactLastError.delete(convId);
        if (typeof onAutoCompact === 'function') {
          onAutoCompact({ conversationId: convId, tokens: ctx.tokens, threshold: cfg.autoCompactThreshold });
        }
        return true;
      }
      const failTs = now();
      const errMsg = res.error || 'unknown';
      autoCompactLastFailed.set(convId, failTs);
      autoCompactLastError.set(convId, {
        error: errMsg,
        ts: failTs,
        tokens: ctx.tokens,
        threshold: cfg.autoCompactThreshold,
      });
      if (typeof onAutoCompactError === 'function') {
        onAutoCompactError({
          conversationId: convId,
          tokens: ctx.tokens,
          threshold: cfg.autoCompactThreshold,
          error: errMsg,
        });
      } else {
        console.warn('[gemini-pet] auto-compact failed:', convId, errMsg);
      }
      return false;
    } finally {
      autoCompactInFlight.delete(convId);
    }
  }

  return {
    getContext,
    getDefaultConfig,
    updateDefaultConfig,
    getChatConfig,
    updateChatConfig,
    getAutoCompactCandidates,
    compactNow,
    undoCompact,
    maybeAutoCompact,
    getMigratedChatCount: () => Object.keys(store.chats).length,
  };
}
