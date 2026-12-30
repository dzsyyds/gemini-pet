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

const ALLOW_BTN_RE = /^(Allow|Allow Once|Always Allow|Approve|Approve & Proceed|Accept|Accept all|Accept All|Proceed|Run|Run command|Confirm|允许|仅此次允许|允许本次|始终允许|总是允许|同意|同意并继续|批准|批准并执行|继续|继续执行|运行|执行|执行方案|执行计划|确定|确认)(?:\s*\([^)]{1,16}\))?$/i;
const GENERIC_ALLOW_RE = /^(Confirm|Run|Accept|Proceed|继续|运行|执行|确定|确认)(?:\s*\([^)]{1,16}\))?$/i;
const ALWAYS_ALLOW_RE = /^(Always Allow|始终允许|总是允许)(?:\s*\([^)]{1,16}\))?$/i;
const REJECT_BTN_RE = /^(Reject|Deny|Decline|Cancel|Skip|拒绝|取消|跳过)(?:\s*\([^)]{1,16}\))?$/i;
const RUNNING_CANCEL_RE = /^Cancel\s*\(Ctrl/i;
const PLAN_PROCEED_RE = /^(Proceed|Proceed with plan|Approve plan|Approve & Proceed|Accept plan|Execute plan|批准方案|批准并执行|同意方案|同意并继续|确认方案|确认执行|继续执行|执行计划|执行方案|开始执行)$/i;
const HOST_EDITOR_SELECTOR = '[data-lexical-editor="true"][contenteditable="true"], [contenteditable="true"], textarea';
const HOST_SUBMIT_SELECTOR = 'button[type="submit"], button[aria-label="发送"], button[aria-label="Send"], button[data-testid*="send" i]';

function isInsidePetDock(el) {
  return Boolean(el?.closest?.('#ag-gemini-pet-dock'));
}

function queryOutsidePetDock(root, selector) {
  if (!root) return null;
  if (typeof root.querySelectorAll === 'function') {
    const all = Array.from(root.querySelectorAll(selector) || []);
    const found = all.find((el) => !isInsidePetDock(el));
    if (found) return found;
  }
  if (typeof root.querySelector === 'function') {
    const one = root.querySelector(selector);
    if (one && !isInsidePetDock(one)) return one;
  }
  return null;
}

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
  if (isInsidePetDock(btn)) return false;
  const dlg = btn.closest('[role="dialog"]');
  if (dlg && isSettingsDialogEl(dlg)) return false;
  // Exclude tab bars, auxiliary tabs, task headers, sidebar rows, composer, and navigation chrome
  if (
    btn.closest('.monaco-editor') ||
    btn.closest('.agy-aux-tab') ||
    btn.closest('[data-testid="background-task-row"]') ||
    btn.closest('[data-testid="conversation-row-sidebar"]') ||
    btn.closest('[data-testid="agent-input-box"]') ||
    btn.closest('nav, [role="navigation"], [role="menubar"], [role="tablist"], [role="toolbar"]')
  ) return false;
  const r = btn.getBoundingClientRect();
  return r.width > 8 && r.height > 8;
}

function isSafePairScope(el) {
  if (!el) return false;
  if (el === document.body || el === document.documentElement) return false;
  if (el.tagName === 'MAIN') return false;
  return true;
}

function hasCompactButtonCount(el, maxButtons = 6) {
  if (!el || typeof el.querySelectorAll !== 'function') return true;
  try {
    return el.querySelectorAll('button, [role="button"]').length <= maxButtons;
  } catch {
    return true;
  }
}

export function findVisibleApprovalButtons() {
  try {
    const btns = Array.from(document.querySelectorAll('button, [role="button"]')).filter(isBtnVisibleAndEnabled);
    const allowCandidates = btns.filter((b) => {
      const lbl = getBtnLabel(b);
      return lbl.length > 0 && lbl.length <= 28 && ALLOW_BTN_RE.test(lbl);
    });
    const rejectCandidates = btns.filter((b) => {
      const lbl = getBtnLabel(b);
      return lbl.length > 0 && lbl.length <= 24 && REJECT_BTN_RE.test(lbl) && !RUNNING_CANCEL_RE.test(lbl);
    });

    const pairsByReject = new Map();
    for (const aBtn of allowCandidates) {
      const aLabel = getBtnLabel(aBtn);
      const isGeneric = GENERIC_ALLOW_RE.test(aLabel);
      const p1 = aBtn.parentElement;
      const p2 = p1?.parentElement;
      const p3 = p2?.parentElement;
      const checkScope = (el) => isSafePairScope(el) && (!isGeneric || hasCompactButtonCount(el, 6));
      const partner =
        (checkScope(p1) ? rejectCandidates.find((rBtn) => p1.contains(rBtn)) : null) ||
        (checkScope(p2) ? rejectCandidates.find((rBtn) => p2.contains(rBtn)) : null) ||
        (!isGeneric && isSafePairScope(p3) ? rejectCandidates.find((rBtn) => p3.contains(rBtn)) : null);
      if (!partner) continue;
      const existing = pairsByReject.get(partner);
      // Prefer single-turn allow actions (e.g. Allow Once / Run / 允许 / 确定) over Always Allow
      if (!existing || (ALWAYS_ALLOW_RE.test(getBtnLabel(existing.allowBtn)) && !ALWAYS_ALLOW_RE.test(aLabel))) {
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
  const pushId = (id) => {
    const clean = String(id || '').trim();
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    out.push(clean);
  };
  try {
    const rows = document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]') || [];
    for (const row of rows) {
      pushId(row.getAttribute?.('data-cascade-id'));
      if (out.length >= limit) return out;
    }
  } catch {}
  try {
    const links = document.querySelectorAll?.('a[href*="/c/"]') || [];
    for (const a of links) {
      const href = String(a.getAttribute?.('href') || '');
      const m = /^\/c\/([a-zA-Z0-9_-]+)(?:[?#]|$)/.exec(href);
      if (!m) continue;
      pushId(m[1]);
      if (out.length >= limit) break;
    }
  } catch {}
  return out;
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isCancelButtonActive(inputBox) {
  const cancelBtn = queryOutsidePetDock(inputBox, '[data-testid="input-cancel-button"]');
  if (!cancelBtn || cancelBtn.disabled || cancelBtn.getAttribute?.('aria-disabled') === 'true') return false;
  if (typeof cancelBtn.getBoundingClientRect === 'function') {
    const cr = cancelBtn.getBoundingClientRect();
    return cr.width > 0 && cr.height > 0;
  }
  return true;
}

export async function switchToConversation(sessionId, timeoutMs = 2400) {
  const sid = String(sessionId || '').trim();
  if (!sid || sid.startsWith('target:') || sid.startsWith('sidebar:')) {
    return { switched: true, alreadyActive: true };
  }
  if (getActiveConversationId() === sid) {
    return { switched: true, alreadyActive: true };
  }
  let targetEl = null;
  try {
    const rows = Array.from(document.querySelectorAll?.('[data-testid="conversation-row-sidebar"][data-cascade-id]') || []);
    const matchedRow = rows.find((r) => String(r.getAttribute?.('data-cascade-id') || '').trim() === sid) || null;
    if (matchedRow) {
      targetEl = matchedRow.querySelector?.('a[href*="/c/"]') || matchedRow;
    }
  } catch {}
  if (!targetEl) {
    try {
      const links = Array.from(document.querySelectorAll?.('a[href*="/c/"]') || []);
      targetEl = links.find((a) => {
        const href = String(a.getAttribute?.('href') || '');
        return href === '/c/' + sid || href.startsWith('/c/' + sid + '?') || href.startsWith('/c/' + sid + '#');
      }) || null;
    } catch {}
  }
  if (!targetEl) {
    return { switched: false, reason: 'conv_link_not_found' };
  }
  try {
    targetEl.click();
  } catch {
    return { switched: false, reason: 'switch_click_error' };
  }
  const deadline = Date.now() + Math.max(200, Number(timeoutMs) || 2400);
  while (Date.now() < deadline) {
    if (getActiveConversationId() === sid) {
      await sleepMs(180);
      const settleDeadline = Date.now() + 900;
      while (Date.now() < settleDeadline) {
        const inputBox = getInputBoxForAnchor(findComposerAnchor());
        if (
          findVisibleApprovalButtons().found ||
          findVisiblePlanButtons().found ||
          Boolean(queryOutsidePetDock(inputBox, HOST_EDITOR_SELECTOR))
        ) {
          break;
        }
        await sleepMs(75);
      }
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

function isUsableSubmitButton(btn) {
  if (!btn || isInsidePetDock(btn)) return false;
  if (btn.disabled || btn.getAttribute?.('aria-disabled') === 'true') return false;
  if (typeof btn.getBoundingClientRect === 'function') {
    const r = btn.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
  }
  return true;
}

function findHostSubmitButton(inputBox) {
  if (!inputBox) return null;
  if (typeof inputBox.querySelectorAll === 'function') {
    const all = Array.from(inputBox.querySelectorAll(HOST_SUBMIT_SELECTOR) || []);
    const found = all.find(isUsableSubmitButton);
    if (found) return found;
  }
  if (typeof inputBox.querySelector === 'function') {
    const one = inputBox.querySelector(HOST_SUBMIT_SELECTOR);
    if (isUsableSubmitButton(one)) return one;
  }
  return null;
}

export async function submitComposerReply(replyText) {
  const text = String(replyText || '').trim();
  if (!text) return { submitted: false, reason: 'empty_reply' };
  const anchor = findComposerAnchor();
  const inputBox = getInputBoxForAnchor(anchor);
  if (!inputBox) return { submitted: false, reason: 'input_not_found' };

  if (isCancelButtonActive(inputBox)) {
    return { submitted: false, reason: 'agent_running' };
  }

  const editor = queryOutsidePetDock(inputBox, HOST_EDITOR_SELECTOR);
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
    if (readEditorText(editor).length === 0) {
      try {
        if (typeof ClipboardEvent === 'function' && typeof DataTransfer === 'function') {
          const dt = new DataTransfer();
          dt.setData('text/plain', text);
          editor.dispatchEvent?.(new ClipboardEvent('paste', {
            clipboardData: dt,
            bubbles: true,
            cancelable: true,
          }));
        }
      } catch {}
    }
  }

  let insertOk = readEditorText(editor).length > 0;
  for (let i = 0; i < 3 && !insertOk; i++) {
    await sleepMs(80);
    insertOk = readEditorText(editor).length > 0;
  }
  if (!insertOk) {
    return { submitted: false, reason: 'insert_failed' };
  }

  let submitBtn = findHostSubmitButton(inputBox);
  for (let i = 0; i < 5 && !submitBtn; i++) {
    await sleepMs(60);
    submitBtn = findHostSubmitButton(inputBox);
  }
  if (submitBtn) {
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

  const verifyDeadline = Date.now() + 700;
  while (Date.now() < verifyDeadline) {
    await sleepMs(70);
    if (readEditorText(editor).length === 0 || isCancelButtonActive(inputBox)) {
      return { submitted: true, mode: 'composer_reply', text };
    }
  }
  return { submitted: false, reason: 'submit_not_verified' };
}

const APPROVAL_GENERIC_TOKENS = new Set([
  'run_command',
  'write_file',
  'edit_file',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
  'delete_file',
  'ui_approval',
  'ls_waiting',
  '发现待确认按钮',
  'allow',
  'reject',
  'deny',
  'cancel',
  'run',
  'ok',
]);

function extractApprovalAnchorTokens({ expectedSummary = '', expectedToolName = '', expectedCommand = '' } = {}) {
  const toolLow = String(expectedToolName || '').trim().toLowerCase();
  if (toolLow === 'ui_approval' || toolLow === 'ls_waiting') return [];
  const sources = [expectedCommand, expectedSummary].filter(Boolean).join(' ');
  const cleaned = sources
    .replace(/发现待确认按钮[^)]*\)/g, ' ')
    .replace(/^(?:[a-z_]+:\s*)/i, '');
  const parts = cleaned.split(/[\s:,;'"`()\[\]{}<>|&]+/).map((s) => s.trim()).filter(Boolean);
  const tokens = [];
  for (const p of parts) {
    const low = p.toLowerCase();
    if (low.length < 3 || APPROVAL_GENERIC_TOKENS.has(low)) continue;
    if (!tokens.includes(low)) tokens.push(low);
    if (tokens.length >= 8) break;
  }
  return tokens;
}

export function verifyApprovalContextMatch(btn, opts = {}) {
  if (!btn || !opts || typeof opts !== 'object') return { ok: true, skipped: true };
  const tokens = extractApprovalAnchorTokens(opts);
  if (!tokens.length) return { ok: true, skipped: true };
  let node = btn;
  let containerText = '';
  for (let depth = 0; depth < 6 && node; depth++) {
    const txt = typeof node.textContent === 'string' ? node.textContent.replace(/\s+/g, ' ').trim() : '';
    if (txt.length >= 12 && txt.length <= 4000) {
      containerText = txt.toLowerCase();
      break;
    }
    const parent = node.parentElement;
    if (!parent || (typeof document !== 'undefined' && parent === document.body)) break;
    node = parent;
  }
  if (!containerText) return { ok: true, skipped: true };
  const matched = tokens.some((tok) => containerText.includes(tok));
  return matched ? { ok: true, skipped: false } : { ok: false, reason: 'approval_context_mismatch' };
}

export function tryClickVisibleApprovalButton(decision, kind = 'approval', opts = {}) {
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
  if (kind === 'approval' && decision !== 'reject') {
    const ctxCheck = verifyApprovalContextMatch(btn, opts);
    if (!ctxCheck.ok) {
      return { clicked: false, reason: ctxCheck.reason || 'approval_context_mismatch' };
    }
  }
  try {
    try { btn.focus?.({ preventScroll: true }); } catch {}
    btn.click();
    return { clicked: true, label: getBtnLabel(btn).slice(0, 24) };
  } catch {
    return { clicked: false, reason: 'click_error' };
  }
}

export async function executeConfirmationAction(
  decision,
  kind = 'approval',
  { sessionId = '', replyText = '', expectedSummary = '', expectedToolName = '', expectedCommand = '' } = {}
) {
  let switched = false;
  if (sessionId) {
    const sw = await switchToConversation(sessionId, 1800);
    if (!sw.switched) {
      return { clicked: false, reason: sw.reason || 'switch_failed', switched: false };
    }
    switched = !sw.alreadyActive;
  }
  const btnRes = tryClickVisibleApprovalButton(decision, kind, {
    expectedSummary,
    expectedToolName,
    expectedCommand,
  });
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
      const inputEl = queryOutsidePetDock(inputBox, 'textarea, [contenteditable="true"], input');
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
