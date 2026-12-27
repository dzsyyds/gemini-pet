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

const DECISION_SIGNALS = [
  '请确认',
  '等你拍板',
  '等你确认',
  '等待你确认',
  '等待您确认',
  '请审阅',
  '请选择',
  '请告知你的决定',
  '是否需要现在',
  '是否现在',
  '需要调整或补充',
  '回复选项',
  '回复序号',
  'proceed',
  'should i ',
  'would you like me to',
  'do you want me to',
  'which option',
];

export function looksLikePlanOrQuestion(text) {
  const raw = String(text || '').trim();
  if (!raw) return false;
  const paragraphs = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const tail = (paragraphs.slice(-2).join(' ') || raw).toLowerCase();
  for (const polite of POLITE_CLOSINGS) {
    if (tail.includes(polite) && !/[?？]\s*$/.test(tail)) {
      return false;
    }
  }
  for (const sig of DECISION_SIGNALS) {
    if (tail.includes(sig)) return true;
  }
  const lastLine = (paragraphs[paragraphs.length - 1] || '').trim();
  if (!lastLine) return false;
  const lowLast = lastLine.toLowerCase();
  if (POLITE_CLOSINGS.some((p) => lowLast.includes(p))) return false;
  if (/^(是否需要我|需要我(?:顺便|帮您|帮你|继续|删除|清理)|要不要(?:顺便|我)|如果(?:有需要|需要我))/i.test(lowLast)) {
    return false;
  }
  return /[?？]$/.test(lastLine) || /^(which|what|should i|would you|do you|要不要|是否)/i.test(lowLast);
}

const KIND_PRIORITY = {
  approval: 3,
  plan_review: 2,
  turn_done: 1,
};

export function createConfirmationStore({ getSettings = () => ({}), nowMs = () => Date.now() } = {}) {
  /** @type {Map<string, any>} */
  const entries = new Map();
  /** @type {Map<string, { status: string, resolvedBy: string, decision: string, resolvedAt: number }>} */
  const resolutionHistory = new Map();
  /** @type {Map<string, number>} */
  const dismissedKeys = new Map();
  /** @type {Set<string>} */
  const targetsWithVisibleApproval = new Set();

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
        if (ttlExpired) {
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
    const delayMs = kind === 'approval' ? (input.immediate ? 1500 : 3500) : 0;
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
    const defaultTtlMs = kind === 'approval' ? Number(cfg.approvalExpireMs ?? 300000) : 0;
    const ttlMs = typeof input.ttlMs === 'number' ? input.ttlMs : defaultTtlMs;
    const expiresAt = sameActive && existing?.expiresAt
      ? existing.expiresAt
      : (ttlMs > 0 ? now + ttlMs : 0);

    const entry = {
      id: `conf:${sessionId}`,
      sessionId,
      kind,
      projectName: projName,
      projectColor: projectHashColor(projName),
      workspacePath: String(input.workspacePath || existing?.workspacePath || ''),
      sessionTitle: String(input.sessionTitle || existing?.sessionTitle || projName).slice(0, 42),
      summary: String(input.summary || existing?.summary || '').slice(0, 88),
      toolName: String(input.toolName || ''),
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

    // Track visible approval buttons per target to detect manual resolution
    for (const t of targets || []) {
      if (!t?.targetId) continue;
      if (t.visibleApproval?.found) {
        targetsWithVisibleApproval.add(t.targetId);
      } else if (targetsWithVisibleApproval.has(t.targetId)) {
        targetsWithVisibleApproval.delete(t.targetId);
        // Auto-dismiss target-level or matched-target approvals whose buttons disappeared
        for (const [sid, entry] of entries.entries()) {
          if (entry.kind === 'approval' && entry.targetId === t.targetId) {
            entries.delete(sid);
          }
        }
      }
    }

    for (const entry of entries.values()) {
      let matched = entry.targetId ? targetById.get(entry.targetId) : null;
      if (!matched && Array.isArray(targets) && targets.length) {
        const pnLow = entry.projectName.toLowerCase();
        matched =
          targets.find((t) => pnLow && String(t.title || '').toLowerCase().includes(pnLow)) ||
          (targets.length === 1 ? targets[0] : null) ||
          (entry.kind === 'approval'
            ? (() => {
                const vis = targets.filter((t) => t?.visibleApproval?.unique);
                return vis.length === 1 ? vis[0] : null;
              })()
            : null);
        if (matched && !entry.targetId) {
          entry.targetId = matched.targetId;
          entry.windowTitle = matched.title || entry.windowTitle;
        }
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
        entry.canQuickAction = Boolean(matched?.visibleApproval?.unique || matched?.visiblePlan?.unique || hasSidebarRoute || isOnTargetConv);
        entry.quickActionMode = (matched?.visibleApproval?.unique || matched?.visiblePlan?.unique)
          ? 'button'
          : ((hasSidebarRoute || isOnTargetConv) ? 'reply' : 'none');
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
      visible.push({
        ...entry,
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
    getResolution,
    recordResolution,
    expireStale,
    syncContext,
    tick,
    getSnapshot,
    size: () => entries.size,
  };
}
