import crypto from 'node:crypto';
import path from 'node:path';
import { classifyConfirmationRisk } from './risk-classifier.mjs';

export const PROJECT_PALETTE = [
  '#38bdf8',
  '#a78bfa',
  '#fbbf24',
  '#34d399',
  '#fb7185',
  '#818cf8',
  '#f97316',
  '#2dd4bf',
];

export function projectHashColor(name) {
  const s = String(name || 'Antigravity');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return PROJECT_PALETTE[h % PROJECT_PALETTE.length];
}

export function normalizeProjectName(workspacePath, windowTitle) {
  const ws = String(workspacePath || '').trim().replace(/[\\/]+$/, '');
  if (ws) {
    const base = path.basename(ws);
    if (base) return base.slice(0, 32);
  }
  const wt = String(windowTitle || '').trim();
  if (wt) {
    const parts = wt.split(/\s+-\s+/).map((x) => x.trim()).filter(Boolean);
    if (parts.length >= 2 && /antigravity/i.test(parts[parts.length - 1])) {
      const candidate = parts.length >= 3 ? parts[parts.length - 2] : parts[0];
      if (candidate) return candidate.slice(0, 32);
    }
    return wt.slice(0, 32);
  }
  return 'Antigravity';
}

const POLITE_CLOSINGS = [
  '如有需要随时',
  '有问题随时',
  '随时告诉我',
  '随时喊我',
  'let me know if',
  'let me know when',
  'feel free to',
  "if you'd like any",
  'if you want any',
  'happy to help',
  "don't hesitate",
];

const BINARY_CONFIRM_SIGNALS = [
  '请确认',
  '等你拍板',
  '等你确认',
  '等待你确认',
  '等待您确认',
  '请审阅',
  '请告知你的决定',
  '是否需要现在',
  '是否现在',
  '需要调整或补充',
  '确认后开始',
  '是否按此方案',
  'proceed',
  'should i ',
  'would you like me to',
  'do you want me to',
];

const MULTI_CHOICE_OR_OPEN_SIGNALS = [
  '请选择',
  '回复选项',
  '回复序号',
  'which option',
  '哪种',
  '哪一个',
  '哪批',
  '更倾向',
  '还是',
  '选哪个',
  '选哪',
  '选 a',
  '选 b',
];

const AB_CHOICE_RE = /\b(?:option|方案|批次?)\s*[a1]\b[\s\S]{0,60}\b(?:option|方案|批次?)\s*[b2]\b/i;

export function classifyPlanPrompt(text) {
  const raw = String(text || '').trim();
  if (!raw) return { matched: false, allowQuickReply: false, subtype: 'none' };
  const paragraphs = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const tail = (paragraphs.slice(-2).join(' ') || raw).toLowerCase();
  for (const polite of POLITE_CLOSINGS) {
    if (tail.includes(polite) && !/[?？]\s*$/.test(tail)) {
      return { matched: false, allowQuickReply: false, subtype: 'none' };
    }
  }
  const lastLine = (paragraphs[paragraphs.length - 1] || '').trim();
  const lowLast = lastLine.toLowerCase();
  if (lastLine && /^(是否需要我|需要我(?:顺便|帮您|帮你|继续|删除|清理)|要不要(?:顺便|我)|如果(?:有需要|需要我))/i.test(lowLast)) {
    return { matched: false, allowQuickReply: false, subtype: 'none' };
  }
  if (
    MULTI_CHOICE_OR_OPEN_SIGNALS.some((sig) => tail.includes(sig)) ||
    AB_CHOICE_RE.test(tail)
  ) {
    return { matched: true, allowQuickReply: false, subtype: 'question' };
  }
  for (const sig of BINARY_CONFIRM_SIGNALS) {
    if (tail.includes(sig)) {
      return { matched: true, allowQuickReply: true, subtype: 'plan' };
    }
  }
  if (!lastLine || POLITE_CLOSINGS.some((p) => lowLast.includes(p))) {
    return { matched: false, allowQuickReply: false, subtype: 'none' };
  }
  if (/[?？]$/.test(lastLine) || /^(which|what|should i|would you|do you|要不要|是否)/i.test(lowLast)) {
    return { matched: true, allowQuickReply: false, subtype: 'question' };
  }
  return { matched: false, allowQuickReply: false, subtype: 'none' };
}

export function looksLikePlanOrQuestion(text) {
  return classifyPlanPrompt(text).matched;
}

const KIND_PRIORITY = {
  approval: 3,
  plan_review: 2,
  turn_done: 1,
};

export function matchTargetForConfirmation(entry, targets = []) {
  if (!entry || !Array.isArray(targets) || !targets.length) return null;
  const sid = String(entry.sessionId || '');
  if (sid && !sid.startsWith('target:')) {
    const byActiveConv = targets.find((t) => t?.activeConversationId && t.activeConversationId === sid);
    if (byActiveConv) return byActiveConv;
    const bySidebar = targets.find((t) => Array.isArray(t?.sidebarConversationIds) && t.sidebarConversationIds.includes(sid));
    if (bySidebar) return bySidebar;
  }
  if (entry.targetId) {
    const byId = targets.find((t) => t?.targetId === entry.targetId);
    if (byId) return byId;
  }
  const pnLow = String(entry.projectName || '').trim().toLowerCase();
  if (pnLow) {
    const byTitle = targets.find((t) => String(t?.title || '').toLowerCase().includes(pnLow));
    if (byTitle) return byTitle;
  }
  if (targets.length === 1) return targets[0];
  if (entry.kind === 'approval') {
    const vis = targets.filter((t) => t?.visibleApproval?.unique);
    if (vis.length === 1) return vis[0];
  }
  return null;
}

export function createConfirmationStore({ getSettings = () => ({}), nowMs = () => Date.now() } = {}) {
  /** @type {Map<string, any>} */
  const entries = new Map();
  /** @type {Map<string, { status: string, resolvedBy: string, decision: string, resolvedAt: number }>} */
  const resolutionHistory = new Map();
  /** @type {Map<string, number>} */
  const dismissedKeys = new Map();
  /** @type {Map<string, string>} */
  const targetsWithVisibleApproval = new Map();

  function pruneDismissed(now) {
    for (const [k, ts] of dismissedKeys.entries()) {
      if (now - ts > 600000) dismissedKeys.delete(k);
    }
    for (const [k, rec] of resolutionHistory.entries()) {
      if (now - rec.resolvedAt > 600000) resolutionHistory.delete(k);
    }
  }

  function expireStale(now = nowMs()) {
    const expiredIds = [];
    for (const [sid, entry] of entries.entries()) {
      const ttlExpired = entry.expiresAt > 0 && now >= entry.expiresAt;
      const softExpired =
        (entry.kind === 'turn_done' || (entry.kind === 'plan_review' && !entry.canQuickAction)) &&
        now - Number(entry.createdAt || 0) >= 180000;
      if (ttlExpired || softExpired) {
        if (ttlExpired && entry.kind === 'approval') {
          resolutionHistory.set(entry.id, {
            status: 'expired',
            resolvedBy: 'timeout',
            decision: 'denied',
            resolvedAt: now,
          });
        }
        entries.delete(sid);
        expiredIds.push(entry.id);
      }
    }
    return expiredIds;
  }

  function isKindAllowedBySettings(kind, cfg) {
    if (cfg.crossSessionAlert === false) return false;
    const bgMode = cfg.bgPlanAlert || 'approval_and_plan';
    if (kind === 'plan_review' && bgMode === 'approval_only') return false;
    if (kind === 'turn_done' && bgMode !== 'all') return false;
    return true;
  }

  function upsert(input = {}) {
    const sessionId = String(input.sessionId || '').trim();
    const kind = input.kind || 'approval';
    if (!sessionId || !KIND_PRIORITY[kind]) return null;

    const cfg = getSettings() || {};
    if (!isKindAllowedBySettings(kind, cfg)) return null;

    const now = typeof input.now === 'number' ? input.now : nowMs();
    pruneDismissed(now);

    const turnKey = String(input.turnKey || '');
    const dismissKey = `${sessionId}:${kind}:${turnKey}`;
    if (kind !== 'approval' && dismissedKeys.has(dismissKey)) {
      return null;
    }

    const existing = entries.get(sessionId);
    if (existing && KIND_PRIORITY[existing.kind] > KIND_PRIORITY[kind]) {
      return existing;
    }

    const projName = input.projectName
      ? String(input.projectName).slice(0, 32)
      : normalizeProjectName(input.workspacePath, input.windowTitle);
    const delayMs = typeof input.delayMs === 'number'
      ? Math.max(0, input.delayMs)
      : (kind === 'approval' ? (input.immediate ? 1500 : 3500) : 0);
    const remindSec = Math.max(0, Number(cfg.approvalRemindSec ?? 120) || 0);

    const sameActive = existing && existing.kind === kind && existing.toolName === (input.toolName || '');
    const createdAt = sameActive ? existing.createdAt : now;
    const visibleAfterAt = sameActive ? existing.visibleAfterAt : (now + delayMs);
    const nextRemindAt = sameActive
      ? existing.nextRemindAt
      : (kind === 'approval' && remindSec > 0 ? visibleAfterAt + remindSec * 1000 : 0);

    const risk = classifyConfirmationRisk({
      kind,
      toolName: input.toolName || '',
      summary: input.summary || existing?.summary || '',
      command: input.command || '',
      filePath: input.filePath || '',
      protectedPaths: cfg.protectedPaths,
    });
    const confirmToken = sameActive && existing?.confirmToken
      ? existing.confirmToken
      : crypto.randomBytes(6).toString('hex');
    const confirmNonce = risk.riskLevel === 'high'
      ? (sameActive && existing?.confirmNonce ? existing.confirmNonce : crypto.randomBytes(8).toString('hex'))
      : '';
    const defaultTtlMs = kind === 'approval'
      ? Number(cfg.approvalExpireMs ?? 300000)
      : kind === 'plan_review'
        ? Number(cfg.planReviewExpireMs ?? 600000)
        : 0;
    const ttlMs = typeof input.ttlMs === 'number' ? input.ttlMs : defaultTtlMs;
    const expiresAt = sameActive && existing?.expiresAt
      ? existing.expiresAt
      : (ttlMs > 0 ? now + ttlMs : 0);

    const entry = {
      id: `conf:${sessionId}`,
      sessionId,
      kind,
      subtype: String(input.subtype || existing?.subtype || ''),
      allowQuickReply: input.allowQuickReply !== undefined
        ? Boolean(input.allowQuickReply)
        : (existing?.allowQuickReply !== undefined ? existing.allowQuickReply : true),
      projectName: projName,
      projectColor: projectHashColor(projName),
      workspacePath: String(input.workspacePath || existing?.workspacePath || ''),
      sessionTitle: String(input.sessionTitle || existing?.sessionTitle || projName).slice(0, 42),
      summary: String(input.summary || existing?.summary || '').slice(0, 88),
      toolName: String(input.toolName || ''),
      command: String(input.command || existing?.command || '').slice(0, 240),
      targetId: String(input.targetId || existing?.targetId || ''),
      windowTitle: String(input.windowTitle || existing?.windowTitle || ''),
      isSidebarTab: Boolean(input.isSidebarTab ?? existing?.isSidebarTab ?? false),
      isBackground: input.isBackground !== undefined ? Boolean(input.isBackground) : (existing ? existing.isBackground : true),
      createdAt,
      visibleAfterAt,
      expiresAt,
      remindCount: sameActive ? existing.remindCount : 0,
      nextRemindAt,
      canQuickAction: Boolean(input.canQuickAction ?? existing?.canQuickAction ?? false),
      turnKey,
      riskLevel: risk.riskLevel,
      riskReasons: risk.riskReasons,
      reasons: risk.reasons,
      tags: risk.tags,
      requiresDoubleConfirm: risk.riskLevel === 'high',
      confirmToken,
      confirmNonce,
    };

    resolutionHistory.delete(entry.id);
    entries.set(sessionId, entry);
    return entry;
  }

  function resolveBySession(sessionId, opts = {}) {
    if (!sessionId) return false;
    const existing = entries.get(sessionId);
    if (!existing) return false;
    if (Array.isArray(opts.kinds) && !opts.kinds.includes(existing.kind)) {
      return false;
    }
    return entries.delete(sessionId);
  }

  function dismiss(idOrSessionId) {
    const key = String(idOrSessionId || '');
    const sid = key.startsWith('conf:') ? key.slice(5) : key;
    const existing = entries.get(sid);
    if (!existing) return false;
    const now = nowMs();
    dismissedKeys.set(`${existing.sessionId}:${existing.kind}:${existing.turnKey || ''}`, now);
    return entries.delete(sid);
  }

  function dismissAll() {
    const now = nowMs();
    for (const existing of entries.values()) {
      dismissedKeys.set(`${existing.sessionId}:${existing.kind}:${existing.turnKey || ''}`, now);
    }
    const count = entries.size;
    entries.clear();
    return count;
  }

  function getById(idOrSessionId, now = nowMs()) {
    expireStale(now);
    const key = String(idOrSessionId || '');
    const sid = key.startsWith('conf:') ? key.slice(5) : key;
    return entries.get(sid) || null;
  }

  function ensureConfirmNonce(idOrSessionId, now = nowMs()) {
    const entry = getById(idOrSessionId, now);
    if (!entry) return '';
    if (!entry.confirmNonce) {
      entry.confirmNonce = crypto.randomBytes(12).toString('hex');
    }
    return entry.confirmNonce;
  }

  function getResolution(idOrSessionId, now = nowMs()) {
    expireStale(now);
    const key = String(idOrSessionId || '');
    const id = key.startsWith('conf:') ? key : `conf:${key}`;
    return resolutionHistory.get(id) || null;
  }

  function recordResolution(idOrSessionId, { status = 'resolved', resolvedBy = 'desktop', decision = 'allow', now = nowMs() } = {}) {
    const key = String(idOrSessionId || '');
    const id = key.startsWith('conf:') ? key : `conf:${key}`;
    const sid = id.slice(5);
    const existing = entries.get(sid);
    if (existing) {
      existing.confirmNonce = '';
      entries.delete(sid);
    }
    const rec = { status, resolvedBy, decision, resolvedAt: now };
    resolutionHistory.set(id, rec);
    return rec;
  }

  function syncContext({ foregroundTitle = '', isAntigravityForeground = false, targets = [], activeMainId = '' } = {}) {
    const fgLow = String(foregroundTitle || '').toLowerCase();
    const targetById = new Map();
    for (const t of targets || []) {
      if (t && t.targetId) targetById.set(t.targetId, t);
    }

    // Track visible approval buttons per target to detect manual resolution without wiping other conversations
    for (const t of targets || []) {
      if (!t?.targetId) continue;
      if (t.visibleApproval?.found) {
        targetsWithVisibleApproval.set(t.targetId, String(t.activeConversationId || ''));
      } else if (targetsWithVisibleApproval.has(t.targetId)) {
        const prevConvId = targetsWithVisibleApproval.get(t.targetId);
        targetsWithVisibleApproval.delete(t.targetId);
        entries.delete('target:' + t.targetId);
        if (prevConvId && t.activeConversationId === prevConvId) {
          const sameConvEntry = entries.get(prevConvId);
          if (sameConvEntry && sameConvEntry.kind === 'approval' && sameConvEntry.targetId === t.targetId) {
            entries.delete(prevConvId);
          }
        }
      }
    }

    for (const entry of entries.values()) {
      const matched = matchTargetForConfirmation(entry, targets);
      if (matched && (entry.targetId !== matched.targetId || !entry.windowTitle)) {
        entry.targetId = matched.targetId || entry.targetId;
        entry.windowTitle = matched.title || entry.windowTitle;
      }

      const hasSidebarRoute = Boolean(
        matched && Array.isArray(matched.sidebarConversationIds) && matched.sidebarConversationIds.includes(entry.sessionId)
      );
      const isOnTargetConv = Boolean(
        matched && matched.activeConversationId && matched.activeConversationId === entry.sessionId
      );

      if (entry.kind === 'approval') {
        entry.canQuickAction = Boolean(matched?.visibleApproval?.unique || hasSidebarRoute);
        entry.quickActionMode = matched?.visibleApproval?.unique ? 'button' : (hasSidebarRoute ? 'switch_button' : 'none');
      } else if (entry.kind === 'plan_review') {
        if (entry.allowQuickReply === false) {
          entry.canQuickAction = Boolean(matched?.visiblePlan?.unique);
          entry.quickActionMode = matched?.visiblePlan?.unique ? 'button' : 'none';
        } else {
          entry.canQuickAction = Boolean(matched?.visibleApproval?.unique || matched?.visiblePlan?.unique || hasSidebarRoute || isOnTargetConv);
          entry.quickActionMode = (matched?.visibleApproval?.unique || matched?.visiblePlan?.unique)
            ? 'button'
            : ((hasSidebarRoute || isOnTargetConv) ? 'reply' : 'none');
        }
      } else {
        entry.canQuickAction = false;
        entry.quickActionMode = 'none';
      }

      const targetFocused = Boolean(
        matched &&
          (matched.hasFocus ||
            (isAntigravityForeground && matched.title && fgLow.includes(matched.title.toLowerCase().slice(0, 18))))
      );
      const windowMatchedByTitle = Boolean(
        isAntigravityForeground &&
          entry.projectName &&
          fgLow.includes(entry.projectName.toLowerCase())
      );

      const sessionMatchesForeground =
        matched?.activeConversationId && !entry.sessionId.startsWith('target:')
          ? entry.sessionId === matched.activeConversationId
          : (!activeMainId || entry.sessionId === activeMainId || entry.sessionId.startsWith('target:'));

      const isActiveForegroundSession =
        (targetFocused || (!matched && windowMatchedByTitle)) &&
        !entry.isSidebarTab &&
        sessionMatchesForeground;

      entry.isBackground = !isActiveForegroundSession;
    }
  }

  function tick(now = nowMs()) {
    const expiredIds = expireStale(now);
    const cfg = getSettings() || {};
    const remindSec = Math.max(0, Number(cfg.approvalRemindSec ?? 120) || 0);
    const remindedIds = [];
    if (remindSec <= 0) return { remindedIds, expiredIds };

    for (const entry of entries.values()) {
      if (
        entry.kind === 'approval' &&
        entry.isBackground &&
        now >= entry.visibleAfterAt &&
        entry.nextRemindAt > 0 &&
        now >= entry.nextRemindAt
      ) {
        entry.remindCount += 1;
        entry.nextRemindAt = now + remindSec * 1000;
        remindedIds.push(entry.id);
      }
    }
    return { remindedIds, expiredIds };
  }

  function getSnapshot(now = nowMs()) {
    expireStale(now);
    const cfg = getSettings() || {};
    if (cfg.crossSessionAlert === false) {
      return { items: [], totalPendingCount: 0, hiddenForegroundCount: 0 };
    }

    const visible = [];
    let hiddenForegroundCount = 0;
    for (const entry of entries.values()) {
      if (!isKindAllowedBySettings(entry.kind, cfg)) continue;
      if (!entry.isBackground) {
        hiddenForegroundCount += 1;
        continue;
      }
      if (now < entry.visibleAfterAt) continue;
      const { confirmToken: _ct, confirmNonce: _cn, command: _cmd, ...publicEntry } = entry;
      visible.push({
        ...publicEntry,
        elapsedSec: Math.max(0, Math.floor((now - entry.createdAt) / 1000)),
      });
    }

    visible.sort((a, b) => {
      const pd = (KIND_PRIORITY[b.kind] || 0) - (KIND_PRIORITY[a.kind] || 0);
      if (pd !== 0) return pd;
      return a.createdAt - b.createdAt;
    });

    return {
      items: visible,
      totalPendingCount: visible.length,
      hiddenForegroundCount,
    };
  }

  return {
    upsert,
    resolveBySession,
    dismiss,
    dismissAll,
    getById,
    ensureConfirmNonce,
    getResolution,
    recordResolution,
    expireStale,
    syncContext,
    tick,
    getSnapshot,
    size: () => entries.size,
  };
}
