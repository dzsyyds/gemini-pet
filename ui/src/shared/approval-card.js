import { escHtml } from './status-model.js';

export const APPROVAL_APPEAR_GUARD_MS = 450;
export const HIGH_RISK_ARM_WINDOW_MS = 2600;

export function createApprovalClickGuardState() {
  return {
    firstSeenAt: new Map(),
    armedUntil: new Map(),
  };
}

export function syncApprovalFirstSeen(items, nowMs = Date.now(), state) {
  if (!state || !state.firstSeenAt) return;
  const activeIds = new Set();
  for (const item of items || []) {
    if (!item || !item.id) continue;
    activeIds.add(item.id);
    if (!state.firstSeenAt.has(item.id)) {
      state.firstSeenAt.set(item.id, nowMs);
    }
  }
  for (const k of Array.from(state.firstSeenAt.keys())) {
    if (!activeIds.has(k)) {
      state.firstSeenAt.delete(k);
      state.armedUntil?.delete(k);
    }
  }
}

export function evaluateApprovalActionClick({
  confId,
  decision,
  riskLevel = 'low',
  nowMs = Date.now(),
  state,
} = {}) {
  const dec = String(decision || '').toLowerCase();
  if (dec === 'reject') {
    return { allowed: true, reason: 'ok' };
  }
  if (!confId || !state) {
    return { allowed: true, reason: 'ok' };
  }
  const seenAt = state.firstSeenAt?.get(confId);
  if (typeof seenAt === 'number') {
    const elapsed = nowMs - seenAt;
    if (elapsed >= 0 && elapsed < APPROVAL_APPEAR_GUARD_MS) {
      return {
        allowed: false,
        reason: 'cooling',
        remainingMs: APPROVAL_APPEAR_GUARD_MS - elapsed,
      };
    }
  }
  if (riskLevel === 'high') {
    const armedUntil = state.armedUntil?.get(confId) || 0;
    if (nowMs > armedUntil) {
      state.armedUntil?.set(confId, nowMs + HIGH_RISK_ARM_WINDOW_MS);
      return {
        allowed: false,
        reason: 'needs_arm',
        remainingMs: HIGH_RISK_ARM_WINDOW_MS,
      };
    }
    state.armedUntil?.delete(confId);
    return { allowed: true, reason: 'ok', ackHighRisk: true };
  }
  return { allowed: true, reason: 'ok' };
}

function getKindIconSvg(kind) {
  if (kind === 'plan_review') {
    return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2.5" width="10" height="11" rx="1.5"/><path d="M5.5 6h5M5.5 8.8h5M5.5 11.4h3"/></svg>';
  }
  if (kind === 'turn_done') {
    return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
  }
  return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5L14 13H2L8 2.5z"/><path d="M8 6.5v3M8 11.3h.01"/></svg>';
}

export function buildConfirmationListSig(items) {
  if (!Array.isArray(items) || !items.length) return '';
  return items
    .map((x) => `${x.id}:${x.subtype || ''}:${x.riskLevel || ''}:${x.remindCount || 0}:${x.canQuickAction ? 1 : 0}:${x.elapsedSec || 0}`)
    .join('|');
}

export function buildConfirmationStructSig(items) {
  if (!Array.isArray(items) || !items.length) return '';
  return items
    .map((x) => `${x.id}:${x.kind || ''}:${x.subtype || ''}:${x.riskLevel || ''}:${x.remindCount || 0}:${x.canQuickAction ? 1 : 0}:${x.summary || ''}:${x.projectName || ''}:${x.sessionTitle || ''}`)
    .join('|');
}

export function renderApprovalStackHtml({ surface = 'desktop', items = [], maxVisible = 4, guardState = null, nowMs = Date.now() } = {}) {
  const list = Array.isArray(items) ? items : [];
  if (!list.length) return '';
  const visible = list.slice(0, Math.max(1, maxVisible));
  const extraCount = Math.max(0, list.length - visible.length);
  const isDesktop = surface === 'desktop';

  const cardsHtml = visible.map((c) => {
    const kindCls = c.kind === 'plan_review' ? 'plan' : c.kind === 'turn_done' ? 'done' : '';
    const kindIcon = getKindIconSvg(c.kind);
    const isQuestion = c.kind === 'plan_review' && c.subtype === 'question';
    const kindTxt = c.kind === 'plan_review'
      ? `${kindIcon}${isQuestion ? '等你回答' : '等拍板'}`
      : c.kind === 'turn_done'
        ? `${kindIcon}已完成`
        : `${kindIcon}待审批`;
    const planFocusLabel = isQuestion ? '去回答' : '去拍板';
    const idEsc = escHtml(c.id);
    const riskLevel = c.riskLevel || 'low';
    const isHighRisk = riskLevel === 'high';
    const seenAt = guardState?.firstSeenAt?.get(c.id);
    const isCooling = typeof seenAt === 'number' && (nowMs - seenAt) >= 0 && (nowMs - seenAt) < APPROVAL_APPEAR_GUARD_MS;
    const isArmed = isHighRisk && (guardState?.armedUntil?.get(c.id) || 0) >= nowMs;
    const allowExtraCls = (isCooling ? ' is-cooling' : '') + (isArmed ? ' is-armed' : '');
    const allowLabel = isArmed ? '再点确认' : '允许';
    const planAllowLabel = isArmed ? '再点确认' : '拍板通过';

    let actsHtml = '';
    if (isDesktop) {
      if (c.kind === 'approval' && c.canQuickAction) {
        actsHtml = '<div class="conf-actions">' +
          '<button class="conf-act allow' + allowExtraCls + '" data-conf-act="allow" data-conf-id="' + idEsc + '">' + allowLabel + '</button>' +
          '<button class="conf-act reject" data-conf-act="reject" data-conf-id="' + idEsc + '">拒绝</button>' +
          '<button class="conf-act" data-conf-focus="1" data-conf-id="' + idEsc + '">去查看</button>' +
          '</div>';
      } else if (c.kind === 'approval') {
        actsHtml = '<div class="conf-actions">' +
          '<button class="conf-act allow" data-conf-focus="1" data-conf-id="' + idEsc + '">去审批</button>' +
          '</div>';
      } else if (c.kind === 'plan_review') {
        actsHtml = '<div class="conf-actions">' +
          (c.canQuickAction
            ? '<button class="conf-act allow' + allowExtraCls + '" data-conf-act="allow" data-conf-id="' + idEsc + '">' + planAllowLabel + '</button>' +
              '<button class="conf-act reject" data-conf-act="reject" data-conf-id="' + idEsc + '">退回</button>' +
              '<button class="conf-act" data-conf-focus="1" data-conf-id="' + idEsc + '">去查看</button>'
            : '<button class="conf-act allow" data-conf-focus="1" data-conf-id="' + idEsc + '">' + planFocusLabel + '</button>' +
              '<button class="conf-act" data-conf-dis="' + idEsc + '">忽略</button>') +
          '</div>';
      }
      const riskBadge = isHighRisk ? '<span class="conf-kind risk">高危</span>' : '';
      return '<div class="conf-card' + (isHighRisk ? ' conf-risk-high' : '') + '" data-conf-id="' + idEsc + '" data-risk="' + escHtml(riskLevel) + '" data-conf-wt="' + escHtml(c.windowTitle || '') + '" data-conf-pn="' + escHtml(c.projectName || '') + '">' +
        '<div class="conf-head">' +
          '<span class="conf-proj"><span class="conf-dot" style="background:' + escHtml(c.projectColor || '#a1a1aa') + '"></span>' + escHtml((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
          '<span class="conf-right">' +
            riskBadge +
            '<span class="conf-kind ' + kindCls + '">' + kindTxt + '</span>' +
            '<span class="conf-time">' + (c.elapsedSec || 0) + 's</span>' +
            '<button class="conf-dismiss" title="忽略" data-conf-dis="' + idEsc + '">×</button>' +
          '</span>' +
        '</div>' +
        '<div class="conf-sum">' + escHtml(c.summary || '') + '</div>' +
        actsHtml +
      '</div>';
    }

    if (c.kind === 'approval' && c.canQuickAction) {
      actsHtml = '<div class="gp-card-acts">' +
        '<button type="button" class="gp-card-act allow' + allowExtraCls + '" data-gpc-act="allow" data-gpc-id="' + idEsc + '">' + allowLabel + '</button>' +
        '<button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="' + idEsc + '">拒绝</button>' +
        '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">去查看</button>' +
        '</div>';
    } else if (c.kind === 'approval') {
      actsHtml = '<div class="gp-card-acts">' +
        '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">去审批</button>' +
        '</div>';
    } else if (c.kind === 'plan_review') {
      actsHtml = c.canQuickAction
        ? '<div class="gp-card-acts">' +
            '<button type="button" class="gp-card-act allow' + allowExtraCls + '" data-gpc-act="allow" data-gpc-id="' + idEsc + '">' + planAllowLabel + '</button>' +
            '<button type="button" class="gp-card-act reject" data-gpc-act="reject" data-gpc-id="' + idEsc + '">退回</button>' +
            '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">去查看</button>' +
          '</div>'
        : '<div class="gp-card-acts">' +
            '<button type="button" class="gp-card-act" data-gpc-focus="' + idEsc + '">' + planFocusLabel + '</button>' +
            '<button type="button" class="gp-card-act" data-gpc-del="' + idEsc + '">忽略</button>' +
          '</div>';
    }

    const riskBadge = isHighRisk ? '<span class="gp-card-kind risk">高危</span>' : '';
    return '<div class="gp-card' + (isHighRisk ? ' gp-risk-high' : '') + '" data-gpc-card="' + idEsc + '" data-risk="' + escHtml(riskLevel) + '">' +
      '<div class="gp-card-head">' +
        '<span class="gp-card-proj"><span class="gp-card-dot" style="background:' + escHtml(c.projectColor || '#a1a1aa') + '"></span>' + escHtml((c.projectName || 'Antigravity') + ' · ' + (c.sessionTitle || '')) + '</span>' +
        '<span class="gp-card-meta">' +
          riskBadge +
          '<span class="gp-card-kind ' + kindCls + '">' + kindTxt + '</span>' +
          '<span class="gp-card-time">' + (c.elapsedSec || 0) + 's</span>' +
          '<button type="button" class="gp-card-del" data-gpc-del="' + idEsc + '" title="忽略">×</button>' +
        '</span>' +
      '</div>' +
      '<div class="gp-card-sum">' + escHtml(c.summary || '') + '</div>' +
      actsHtml +
    '</div>';
  }).join('');

  if (isDesktop) {
    const overflowHtml = extraCount > 0
      ? '<div class="conf-overflow"><span>+' + extraCount + ' 条待确认</span><button class="conf-dismiss" id="btnDismissAllConf" title="忽略全部">忽略全部</button></div>'
      : '';
    return '<div class="approval-stack" id="approvalStack">' + cardsHtml + overflowHtml + '</div>';
  }

  const overflowHtml = extraCount > 0
    ? '<div class="gp-stack-more"><span>+' + extraCount + ' 条待确认</span><button type="button" class="gp-card-del" data-gpc-clear="1" title="忽略全部">忽略全部</button></div>'
    : '';
  return cardsHtml + overflowHtml;
}
