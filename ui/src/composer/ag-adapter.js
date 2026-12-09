// Antigravity workbench DOM & quota bridge adapter.
// Keep all fragile host selectors in this single module so IDE UI updates only touch one file.

export const SETTINGS_SEC_ID = 'ag-gemini-pet-settings-sec';

const SETTINGS_PANEL_TITLES = new Set([
  'Appearance', '外观', '外觀', '外観', 'General', '通用', '一般',
]);

export function findComposerAnchor() {
  const cards = Array.from(document.querySelectorAll('[data-testid="agent-input-box"] .surface-composer-card'))
    .filter((c) => !c.closest('[data-testid="subagent-tab-conversation"]'));
  const visCard = cards.find((c) => c.offsetWidth > 0 && c.offsetHeight > 0);
  if (visCard || cards[0]) return visCard || cards[0];
  const boxes = Array.from(document.querySelectorAll('[data-testid="agent-input-box"]'))
    .filter((b) => !b.closest('[data-testid="subagent-tab-conversation"]'));
  return boxes.find((b) => b.offsetWidth > 0 && b.offsetHeight > 0) || boxes[0] || null;
}

export function getInputBoxForAnchor(anchor) {
  if (!anchor) return null;
  return anchor.closest('[data-testid="agent-input-box"]') || anchor;
}

export function isSettingsDialogOpen() {
  return Boolean(document.querySelector('[role="dialog"]'));
}

export function findSettingsSectionMount() {
  let panel = null;
  for (const h2 of document.querySelectorAll('[role="dialog"] h2')) {
    if (SETTINGS_PANEL_TITLES.has((h2.textContent || '').trim())) {
      panel = h2.closest('div.p-6') || h2.parentElement?.parentElement;
      if (panel) break;
    }
  }
  if (!panel) return null;
  const sections = Array.from(panel.querySelectorAll('div.space-y-2')).filter(
    (s) => !s.id.startsWith('ag-cs-') && s.id !== SETTINGS_SEC_ID && !s.parentElement?.closest('div.space-y-2')
  );
  const anchor = sections[sections.length - 1];
  return { panel, mountParent: anchor?.parentElement || panel };
}

export async function fetchIdeQuotaMetrics() {
  try {
    let data = null;
    if (typeof window.agPulseHost?.getMetrics === 'function') {
      data = await window.agPulseHost.getMetrics({ force: false }).catch(() => null);
    }
    if (!data && typeof window.__agPrismMetricsBridge?.getMetrics === 'function') {
      data = await window.__agPrismMetricsBridge.getMetrics({ force: false }).catch(() => null);
    }
    return data;
  } catch {
    return null;
  }
}

const ALLOW_BTN_RE = /^(Allow|Allow Once|Always Allow|Approve|Accept|Accept all|Proceed|Run|Run command|Confirm|允许|仅此次允许|始终允许|同意|批准|继续执行|运行|执行|确定|确认)(\s.*)?$/i;
const ALWAYS_ALLOW_RE = /^(Always Allow|始终允许)(\s.*)?$/i;
const REJECT_BTN_RE = /^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i;
const RUNNING_CANCEL_RE = /^Cancel\s*\(Ctrl/i;
const PLAN_PROCEED_RE = /^(Proceed|Proceed with plan|Approve plan|Accept plan|批准方案|同意方案|确认执行|继续执行)$/i;

function getBtnLabel(btn) {
  return (btn?.textContent || btn?.getAttribute?.('aria-label') || btn?.getAttribute?.('title') || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isBtnVisibleAndEnabled(btn) {
  if (!btn || btn.disabled || btn.getAttribute?.('aria-disabled') === 'true') return false;
  if (btn.closest('#ag-gemini-pet-dock') || btn.closest('[role="dialog"]')) return false;
  // Exclude tab bars, auxiliary tabs, and task headers
  if (btn.closest('.agy-aux-tab') || btn.closest('[data-testid="background-task-row"]')) return false;
  const r = btn.getBoundingClientRect();
  return r.width > 8 && r.height > 8;
}

export function findVisibleApprovalButtons() {
  try {
    const btns = Array.from(document.querySelectorAll('button, [role="button"]')).filter(isBtnVisibleAndEnabled);
    const allowCandidates = btns.filter((b) => ALLOW_BTN_RE.test(getBtnLabel(b)));
    const rejectCandidates = btns.filter((b) => {
      const lbl = getBtnLabel(b);
      return REJECT_BTN_RE.test(lbl) && !RUNNING_CANCEL_RE.test(lbl);
    });

    const pairsByReject = new Map();
    for (const aBtn of allowCandidates) {
      const p1 = aBtn.parentElement;
      const p2 = p1?.parentElement;
      const safeP2 = (p2 && p2 !== document.body && p2 !== document.documentElement) ? p2 : null;
      const partner =
        (p1 ? rejectCandidates.find((rBtn) => p1.contains(rBtn)) : null) ||
        (safeP2 ? rejectCandidates.find((rBtn) => safeP2.contains(rBtn)) : null);
      if (!partner) continue;
      const existing = pairsByReject.get(partner);
      // Prefer single-turn allow actions (e.g. Allow Once / Run / 允许 / 确定) over Always Allow
      if (!existing || (ALWAYS_ALLOW_RE.test(getBtnLabel(existing.allowBtn)) && !ALWAYS_ALLOW_RE.test(getBtnLabel(aBtn)))) {
        pairsByReject.set(partner, { allowBtn: aBtn, rejectBtn: partner });
      }
    }
    const pairs = Array.from(pairsByReject.values());

    if (pairs.length === 1) {
      return {
        found: true,
        unique: true,
        allowBtn: pairs[0].allowBtn,
        rejectBtn: pairs[0].rejectBtn,
        allowLabel: getBtnLabel(pairs[0].allowBtn).slice(0, 24),
        rejectLabel: getBtnLabel(pairs[0].rejectBtn).slice(0, 24),
      };
    }
    if (pairs.length > 1) {
      return {
        found: true,
        unique: false,
        allowBtn: null,
        rejectBtn: null,
        allowLabel: '',
        rejectLabel: '',
      };
    }
  } catch {}
  return { found: false, unique: false, allowBtn: null, rejectBtn: null, allowLabel: '', rejectLabel: '' };
}

export function findVisiblePlanButtons() {
  try {
    const btns = Array.from(document.querySelectorAll('button, [role="button"]')).filter(isBtnVisibleAndEnabled);
    const proceeds = btns.filter((b) => PLAN_PROCEED_RE.test(getBtnLabel(b)));
    if (proceeds.length === 1) {
      return {
        found: true,
        unique: true,
        proceedBtn: proceeds[0],
        proceedLabel: getBtnLabel(proceeds[0]).slice(0, 24),
      };
    }
    if (proceeds.length > 1) {
      return { found: true, unique: false, proceedBtn: null, proceedLabel: '' };
    }
  } catch {}
  return { found: false, unique: false, proceedBtn: null, proceedLabel: '' };
}

export function tryClickVisibleApprovalButton(decision, kind = 'approval') {
  const res = findVisibleApprovalButtons();
  let btn = null;
  let missReason = 'not_found';
  if (res.found && res.unique) {
    btn = decision === 'reject' ? res.rejectBtn : res.allowBtn;
  } else if (res.found) {
    missReason = 'not_unique';
  }
  if (!btn && kind === 'plan_review' && decision !== 'reject') {
    const planRes = findVisiblePlanButtons();
    if (planRes.found && planRes.unique) btn = planRes.proceedBtn;
    else if (planRes.found) missReason = 'not_unique';
  }
  if (!btn) {
    return { clicked: false, reason: missReason };
  }
  if (btn.disabled || btn.getAttribute?.('aria-disabled') === 'true') {
    return { clicked: false, reason: 'disabled' };
  }
  try {
    try { btn.focus?.({ preventScroll: true }); } catch {}
    btn.click();
    return { clicked: true, label: getBtnLabel(btn).slice(0, 24) };
  } catch {
    return { clicked: false, reason: 'click_error' };
  }
}

export function probePageConfirmationTelemetry() {
  const vis = findVisibleApprovalButtons();
  const plan = findVisiblePlanButtons();
  let sidebarPendingCount = 0;
  try {
    const badges = document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');
    for (const b of badges) {
      const aria = String(b.getAttribute('aria-label') || '');
      if (/^close\b/i.test(aria)) continue;
      if (!b.closest('#ag-gemini-pet-dock') && b.offsetWidth > 0 && b.offsetHeight > 0) {
        sidebarPendingCount += 1;
      }
    }
  } catch {}
  return {
    hasFocus: typeof document.hasFocus === 'function' ? document.hasFocus() : true,
    title: document.title || '',
    visibleApproval: {
      found: vis.found,
      unique: vis.unique,
      allowLabel: vis.allowLabel,
      rejectLabel: vis.rejectLabel,
    },
    visiblePlan: {
      found: plan.found,
      unique: plan.unique,
      proceedLabel: plan.proceedLabel,
    },
    sidebarPendingCount,
  };
}

export function focusConfirmationInPage(kind = 'plan_review') {
  try {
    const plan = kind === 'plan_review' ? findVisiblePlanButtons() : null;
    const vis = findVisibleApprovalButtons();
    const targetBtn =
      (kind === 'plan_review' ? (plan?.proceedBtn || vis?.allowBtn) : vis?.allowBtn) ||
      null;

    if (targetBtn) {
      try { targetBtn.scrollIntoView?.({ behavior: 'smooth', block: 'center' }); } catch {}
      try {
        const prevOutline = targetBtn.style.outline;
        const prevShadow = targetBtn.style.boxShadow;
        targetBtn.style.outline = '2px solid #8FA2FF';
        targetBtn.style.boxShadow = '0 0 0 4px rgba(143, 162, 255, 0.28)';
        setTimeout(() => {
          try {
            targetBtn.style.outline = prevOutline;
            targetBtn.style.boxShadow = prevShadow;
          } catch {}
        }, 1600);
      } catch {}
      try { targetBtn.focus?.({ preventScroll: true }); } catch {}
      return { focused: true, mode: 'button', label: getBtnLabel(targetBtn).slice(0, 24) };
    }

    const anchor = findComposerAnchor();
    const inputBox = getInputBoxForAnchor(anchor);
    if (inputBox) {
      try { inputBox.scrollIntoView?.({ behavior: 'smooth', block: 'end' }); } catch {}
      const inputEl = inputBox.querySelector('textarea, [contenteditable="true"], input');
      if (inputEl) {
        try { inputEl.focus?.({ preventScroll: true }); } catch {}
      }
      return { focused: true, mode: 'input', label: '' };
    }
  } catch {}
  return { focused: false, mode: 'none', label: '' };
}
