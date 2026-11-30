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

const ALLOW_BTN_RE = /^(Allow|Approve|Accept|Proceed|允许|同意|批准|继续执行)(\s.*)?$/i;
const REJECT_BTN_RE = /^(Reject|Deny|Decline|拒绝)(\s.*)?$/i;

function isBtnVisibleAndEnabled(btn) {
  if (!btn || btn.disabled) return false;
  if (btn.closest('#ag-gemini-pet-dock') || btn.closest('[role="dialog"]')) return false;
  // Exclude tab bars, auxiliary tabs, and task headers
  if (btn.closest('.agy-aux-tab') || btn.closest('[data-testid="background-task-row"]')) return false;
  const r = btn.getBoundingClientRect();
  return r.width > 8 && r.height > 8;
}

export function findVisibleApprovalButtons() {
  try {
    const btns = Array.from(document.querySelectorAll('button')).filter(isBtnVisibleAndEnabled);
    const allowCandidates = btns.filter((b) => ALLOW_BTN_RE.test((b.textContent || '').trim()));
    const rejectCandidates = btns.filter((b) => REJECT_BTN_RE.test((b.textContent || '').trim()));

    const pairs = [];
    for (const aBtn of allowCandidates) {
      const parentScope = aBtn.parentElement?.parentElement || aBtn.parentElement;
      const partner = rejectCandidates.find((rBtn) => parentScope && parentScope.contains(rBtn));
      if (partner) {
        pairs.push({ allowBtn: aBtn, rejectBtn: partner });
      }
    }

    if (pairs.length === 1) {
      return {
        found: true,
        unique: true,
        allowBtn: pairs[0].allowBtn,
        rejectBtn: pairs[0].rejectBtn,
        allowLabel: (pairs[0].allowBtn.textContent || '').trim().slice(0, 24),
        rejectLabel: (pairs[0].rejectBtn.textContent || '').trim().slice(0, 24),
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

export function tryClickVisibleApprovalButton(decision) {
  const res = findVisibleApprovalButtons();
  if (!res.found || !res.unique) {
    return { clicked: false, reason: res.found ? 'not_unique' : 'not_found' };
  }
  const btn = decision === 'reject' ? res.rejectBtn : res.allowBtn;
  if (!btn || btn.disabled) return { clicked: false, reason: 'disabled' };
  try {
    btn.click();
    return { clicked: true };
  } catch {
    return { clicked: false, reason: 'click_error' };
  }
}

export function probePageConfirmationTelemetry() {
  const vis = findVisibleApprovalButtons();
  let sidebarPendingCount = 0;
  try {
    const badges = document.querySelectorAll('[data-testid*="approval" i], [aria-label*="Waiting" i], [aria-label*="Approval" i]');
    for (const b of badges) {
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
    sidebarPendingCount,
  };
}
