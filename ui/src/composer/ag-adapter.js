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

const ALLOW_BTN_RE = /^(Allow|Allow Once|Always Allow|Approve|Approve & Proceed|Accept|Accept all|Accept All|Proceed|Run|Run command|Confirm|允许|仅此次允许|允许本次|始终允许|总是允许|同意|同意并继续|批准|批准并执行|继续|继续执行|运行|执行|执行方案|执行计划|确定|确认)(\s.*)?$/i;
const ALWAYS_ALLOW_RE = /^(Always Allow|始终允许|总是允许)(\s.*)?$/i;
const REJECT_BTN_RE = /^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(\s.*)?$/i;
const RUNNING_CANCEL_RE = /^Cancel\s*\(Ctrl/i;
const PLAN_PROCEED_RE = /^(Proceed|Proceed with plan|Approve plan|Approve & Proceed|Accept plan|Execute plan|批准方案|批准并执行|同意方案|同意并继续|确认方案|确认执行|继续执行|执行计划|执行方案|开始执行)$/i;

function getBtnLabel(btn) {
  return (btn?.textContent || btn?.getAttribute?.('aria-label') || btn?.getAttribute?.('title') || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isSettingsDialogEl(dialogEl) {
  if (!dialogEl) return false;
  try {
    if (dialogEl.querySelector?.('#' + SETTINGS_SEC_ID)) return true;
    const h2s = dialogEl.querySelectorAll?.('h2') || [];
    for (const h2 of h2s) {
      if (SETTINGS_PANEL_TITLES.has((h2.textContent || '').trim())) return true;
    }
  } catch {}
  return false;
}

function isBtnVisibleAndEnabled(btn) {
  if (!btn || btn.disabled || btn.getAttribute?.('aria-disabled') === 'true') return false;
  if (btn.closest('#ag-gemini-pet-dock')) return false;
  const dlg = btn.closest('[role="dialog"]');
  if (dlg && isSettingsDialogEl(dlg)) return false;
  // Exclude tab bars, auxiliary tabs, and task headers
  if (btn.closest('.agy-aux-tab') || btn.closest('[data-testid="background-task-row"]')) return false;
  const r = btn.getBoundingClientRect();
  return r.width > 8 && r.height > 8;
}

function isSafePairScope(el) {
  if (!el) return false;
  if (el === document.body || el === document.documentElement) return false;
  if (el.tagName === 'MAIN') return false;
  return true;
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
      const p3 = p2?.parentElement;
      const partner =
        (isSafePairScope(p1) ? rejectCandidates.find((rBtn) => p1.contains(rBtn)) : null) ||
        (isSafePairScope(p2) ? rejectCandidates.find((rBtn) => p2.contains(rBtn)) : null) ||
        (isSafePairScope(p3) ? rejectCandidates.find((rBtn) => p3.contains(rBtn)) : null);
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

export function getActiveConversationId() {
  try {
    const pathStr = typeof location !== 'undefined' ? String(location.pathname || '') : '';
    const m = /\/c\/([a-zA-Z0-9_-]+)/.exec(pathStr);
    return m ? m[1] : '';
  } catch {
    return '';
  }
}

export function listSidebarConversationIds(limit = 40) {
  const out = [];
  const seen = new Set();
  try {
    const links = document.querySelectorAll?.('a[href*="/c/"]') || [];
    for (const a of links) {
      const href = String(a.getAttribute?.('href') || '');
      const m = /^\/c\/([a-zA-Z0-9_-]+)(?:[?#]|$)/.exec(href);
      if (!m) continue;
      if (seen.has(m[1])) continue;
      seen.add(m[1]);
      out.push(m[1]);
      if (out.length >= limit) break;
    }
  } catch {}
  return out;
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function switchToConversation(sessionId, timeoutMs = 1800) {
  const sid = String(sessionId || '').trim();
  if (!sid || sid.startsWith('target:') || sid.startsWith('sidebar:')) {
    return { switched: true, alreadyActive: true };
  }
  if (getActiveConversationId() === sid) {
    return { switched: true, alreadyActive: true };
  }
  let link = null;
  try {
    const links = Array.from(document.querySelectorAll?.('a[href*="/c/"]') || []);
    link = links.find((a) => {
      const href = String(a.getAttribute?.('href') || '');
      return href === '/c/' + sid || href.startsWith('/c/' + sid + '?') || href.startsWith('/c/' + sid + '#');
    }) || null;
  } catch {}
  if (!link) {
    return { switched: false, reason: 'conv_link_not_found' };
  }
  try {
    link.click();
  } catch {
    return { switched: false, reason: 'switch_click_error' };
  }
  const deadline = Date.now() + Math.max(200, Number(timeoutMs) || 1800);
  while (Date.now() < deadline) {
    if (getActiveConversationId() === sid) {
      await sleepMs(260);
      return { switched: true, alreadyActive: false };
    }
    await sleepMs(80);
  }
  return { switched: false, reason: 'switch_timeout' };
}

function readEditorText(editor) {
  if (!editor) return '';
  if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
    return String(editor.value || '').trim();
  }
  return String(editor.textContent || '').trim();
}

export async function submitComposerReply(replyText) {
  const text = String(replyText || '').trim();
  if (!text) return { submitted: false, reason: 'empty_reply' };
  const anchor = findComposerAnchor();
  const inputBox = getInputBoxForAnchor(anchor);
  if (!inputBox) return { submitted: false, reason: 'input_not_found' };

  const cancelBtn = inputBox.querySelector?.('[data-testid="input-cancel-button"]');
  if (cancelBtn && !cancelBtn.disabled) {
    const cr = typeof cancelBtn.getBoundingClientRect === 'function' ? cancelBtn.getBoundingClientRect() : { width: 0, height: 0 };
    if (cr.width > 0 && cr.height > 0) {
      return { submitted: false, reason: 'agent_running' };
    }
  }

  const editor = inputBox.querySelector?.('[data-lexical-editor="true"][contenteditable="true"], [contenteditable="true"], textarea');
  if (!editor) return { submitted: false, reason: 'editor_not_found' };

  if (readEditorText(editor).length > 0) {
    try { editor.focus?.({ preventScroll: true }); } catch {}
    return { submitted: false, reason: 'editor_not_empty' };
  }

  try { editor.focus?.({ preventScroll: true }); } catch {}
  if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
    const proto = editor.tagName === 'TEXTAREA' ? globalThis.HTMLTextAreaElement?.prototype : globalThis.HTMLInputElement?.prototype;
    const setter = proto ? Object.getOwnPropertyDescriptor(proto, 'value')?.set : null;
    if (setter) setter.call(editor, text);
    else editor.value = text;
    try { editor.dispatchEvent?.(new Event('input', { bubbles: true })); } catch {}
  } else {
    try {
      const sel = typeof window !== 'undefined' ? window.getSelection?.() : null;
      if (sel && typeof document !== 'undefined' && document.createRange) {
        const range = document.createRange();
        range.selectNodeContents(editor);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } catch {}
    let inserted = false;
    try {
      inserted = Boolean(document.execCommand?.('insertText', false, text));
    } catch {}
    if (!inserted || readEditorText(editor).length === 0) {
      try {
        if (typeof InputEvent === 'function') {
          editor.dispatchEvent?.(new InputEvent('beforeinput', {
            inputType: 'insertText',
            data: text,
            bubbles: true,
            cancelable: true,
          }));
        }
      } catch {}
    }
  }

  await sleepMs(100);
  if (readEditorText(editor).length === 0) {
    return { submitted: false, reason: 'insert_failed' };
  }

  const submitBtn = inputBox.querySelector?.('button[type="submit"], button[aria-label="发送"], button[aria-label="Send"]');
  if (submitBtn && !submitBtn.disabled && submitBtn.getAttribute?.('aria-disabled') !== 'true') {
    try {
      submitBtn.click();
    } catch {
      return { submitted: false, reason: 'submit_click_error' };
    }
  } else {
    try {
      editor.dispatchEvent?.(new KeyboardEvent('keydown', {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        which: 13,
        bubbles: true,
        cancelable: true,
      }));
    } catch {
      return { submitted: false, reason: 'submit_key_error' };
    }
  }

  await sleepMs(160);
  return { submitted: true, mode: 'composer_reply', text };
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

export async function executeConfirmationAction(decision, kind = 'approval', { sessionId = '', replyText = '' } = {}) {
  let switched = false;
  if (sessionId) {
    const sw = await switchToConversation(sessionId, 1800);
    if (!sw.switched) {
      return { clicked: false, reason: sw.reason || 'switch_failed', switched: false };
    }
    switched = !sw.alreadyActive;
  }
  const btnRes = tryClickVisibleApprovalButton(decision, kind);
  if (btnRes.clicked) {
    return { ...btnRes, mode: 'button_click', switched };
  }
  if (kind === 'plan_review' && btnRes.reason === 'not_found') {
    if (decision !== 'reject') {
      const sub = await submitComposerReply(replyText || '确认，按此方案继续执行');
      if (sub.submitted) {
        return { clicked: true, mode: 'composer_reply', label: sub.text.slice(0, 24), switched };
      }
      return { clicked: false, reason: sub.reason || 'reply_failed', switched };
    }
    const rejectReply = String(replyText || '').trim();
    if (rejectReply) {
      const sub = await submitComposerReply(rejectReply);
      if (sub.submitted) {
        return { clicked: true, mode: 'composer_reply', label: sub.text.slice(0, 24), switched };
      }
      return { clicked: false, reason: sub.reason || 'reply_failed', switched };
    }
    focusConfirmationInPage('plan_review');
    return { clicked: false, reason: 'needs_feedback', focused: true, switched };
  }
  return { clicked: false, reason: btnRes.reason || 'not_found', switched };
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
    activeConversationId: getActiveConversationId(),
    sidebarConversationIds: listSidebarConversationIds(),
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

export async function focusConfirmationInPageAsync(kind = 'plan_review', { sessionId = '' } = {}) {
  let switched = false;
  if (sessionId) {
    const sw = await switchToConversation(sessionId, 1800);
    switched = Boolean(sw.switched && !sw.alreadyActive);
  }
  return { ...focusConfirmationInPage(kind), switched };
}
