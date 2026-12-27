import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  projectHashColor,
  normalizeProjectName,
  looksLikePlanOrQuestion,
  createConfirmationStore,
} from '../hub/confirmation-store.mjs';
import {
  findVisibleApprovalButtons,
  findVisiblePlanButtons,
  tryClickVisibleApprovalButton,
  executeConfirmationAction,
} from '../ui/src/composer/ag-adapter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');

describe('confirmation-store multi-session state machine', () => {
  it('assigns deterministic colors and isolates concurrent sessions across workspaces', () => {
    let now = 10000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    assert.equal(projectHashColor('proj-alpha'), projectHashColor('proj-alpha'));
    assert.equal(normalizeProjectName('C:\\Users\\demo\\my-app', ''), 'my-app');
    assert.equal(normalizeProjectName('', 'readme.md - demo-ws - Antigravity'), 'demo-ws');

    store.upsert({
      sessionId: 'sess-1',
      kind: 'approval',
      projectName: 'proj-alpha',
      summary: 'run_command: npm test',
      toolName: 'run_command',
      isBackground: true,
    });
    store.upsert({
      sessionId: 'sess-2',
      kind: 'plan_review',
      projectName: 'proj-beta',
      summary: 'PLAN.md 已输出，等你确认',
      isBackground: true,
    });

    now += 4000;
    const snap = store.getSnapshot();
    assert.equal(snap.totalPendingCount, 2);
    assert.equal(snap.items[0].sessionId, 'sess-1');
    assert.equal(snap.items[0].kind, 'approval');
    assert.equal(snap.items[1].sessionId, 'sess-2');
    assert.equal(snap.items[1].kind, 'plan_review');
  });

  it('debounces approval by 3.5s and auto-dismisses silently if tool finishes in time', () => {
    let now = 20000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    store.upsert({
      sessionId: 'sess-fast',
      kind: 'approval',
      projectName: 'fast-proj',
      summary: 'run_command: echo hi',
      toolName: 'run_command',
      isBackground: true,
    });

    // Hidden before 3.5s
    now += 1500;
    assert.equal(store.getSnapshot().totalPendingCount, 0);

    // Tool finishes at 2.2s -> auto-dismiss silently
    now += 700;
    store.resolveBySession('sess-fast');
    now += 3000;
    assert.equal(store.getSnapshot().totalPendingCount, 0);

    // Another tool actually gets stuck > 3.5s -> surfaces, then resolves on Stop
    store.upsert({
      sessionId: 'sess-stuck',
      kind: 'approval',
      projectName: 'stuck-proj',
      summary: 'run_command: rm -rf build',
      toolName: 'run_command',
      isBackground: true,
    });
    now += 3600;
    assert.equal(store.getSnapshot().totalPendingCount, 1);

    store.resolveBySession('sess-stuck', { kinds: ['approval'] });
    assert.equal(store.getSnapshot().totalPendingCount, 0);
  });

  it('suppresses focused foreground session and surfaces it once switched to background', () => {
    let now = 50000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    store.upsert({
      sessionId: 'fg-sess',
      kind: 'approval',
      projectName: '12345',
      targetId: 'T1',
      windowTitle: 'file.ts - 12345 - Antigravity',
      toolName: 'run_command',
      immediate: true,
    });

    store.syncContext({
      foregroundTitle: 'file.ts - 12345 - Antigravity',
      isAntigravityForeground: true,
      targets: [{ targetId: 'T1', title: 'file.ts - 12345 - Antigravity', hasFocus: true }],
      activeMainId: 'fg-sess',
    });
    now += 2000;

    let snap = store.getSnapshot();
    assert.equal(snap.totalPendingCount, 0);
    assert.equal(snap.hiddenForegroundCount, 1);

    // User switches to Chrome/another workspace -> T1 loses focus
    store.syncContext({
      foregroundTitle: 'Google Chrome',
      isAntigravityForeground: false,
      targets: [{ targetId: 'T1', title: 'file.ts - 12345 - Antigravity', hasFocus: false }],
      activeMainId: 'fg-sess',
    });

    snap = store.getSnapshot();
    assert.equal(snap.totalPendingCount, 1);
    assert.equal(snap.items[0].isBackground, true);
  });

  it('keeps plan_review single-shot while ticking approval reminder cooldown strictly', () => {
    let now = 100000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    store.upsert({
      sessionId: 's-plan',
      kind: 'plan_review',
      projectName: 'plan-ws',
      turnKey: 't1',
      isBackground: true,
    });
    store.upsert({
      sessionId: 's-app',
      kind: 'approval',
      projectName: 'app-ws',
      toolName: 'run_command',
      immediate: true,
      isBackground: true,
    });

    now += 2000;
    assert.deepEqual(store.tick(now).remindedIds, []);

    // Advance 61s -> only s-app re-reminds
    now += 61000;
    const tickRes = store.tick(now);
    assert.deepEqual(tickRes.remindedIds, ['conf:s-app']);
    assert.equal(store.getById('s-app').remindCount, 1);
    assert.equal(store.getById('s-plan').remindCount, 0);

    // Dismissing s-plan with same turnKey keeps it suppressed
    assert.equal(store.dismiss('conf:s-plan'), true);
    store.upsert({
      sessionId: 's-plan',
      kind: 'plan_review',
      projectName: 'plan-ws',
      turnKey: 't1',
      isBackground: true,
    });
    assert.equal(store.getById('s-plan'), null);
  });

  it('matches single CDP target fallback when projectName differs from window title', () => {
    let now = 150000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    store.upsert({
      sessionId: 'conv-renamed-ws',
      kind: 'approval',
      projectName: 'gemini-pet',
      toolName: 'run_command',
      immediate: true,
      isBackground: true,
    });

    store.syncContext({
      foregroundTitle: 'Chrome',
      isAntigravityForeground: false,
      targets: [
        {
          targetId: 'T-SINGLE',
          title: 'Workspace - 12345 - Antigravity',
          hasFocus: false,
          visibleApproval: { found: true, unique: true, allowLabel: 'Run', rejectLabel: 'Reject' },
        },
      ],
      activeMainId: 'conv-renamed-ws',
    });

    now += 2000;
    const snap = store.getSnapshot();
    assert.equal(snap.totalPendingCount, 1);
    assert.equal(snap.items[0].targetId, 'T-SINGLE');
    assert.equal(snap.items[0].canQuickAction, true);
  });

  it('enables canQuickAction on plan_review when visiblePlan.unique is true', () => {
    let now = 200000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });

    store.upsert({
      sessionId: 'conv-plan-proceed',
      kind: 'plan_review',
      projectName: '12345',
      summary: 'Review learning_proposal.md',
      immediate: true,
      isBackground: false,
    });

    store.syncContext({
      foregroundTitle: 'Other Window',
      isAntigravityForeground: false,
      targets: [
        {
          targetId: 'T-PLAN',
          title: '12345 - Antigravity',
          hasFocus: false,
          visibleApproval: { found: false, unique: false },
          visiblePlan: { found: true, unique: true, proceedLabel: 'Proceed' },
        },
      ],
      activeMainId: 'conv-plan-proceed',
    });

    now += 2000;
    const snap = store.getSnapshot();
    assert.equal(snap.totalPendingCount, 1);
    assert.equal(snap.items[0].kind, 'plan_review');
    assert.equal(snap.items[0].targetId, 'T-PLAN');
    assert.equal(snap.items[0].canQuickAction, true);
  });
});

describe('ag-adapter approval button detection & deduplication', () => {
  it('matches Run/确定/取消 and deduplicates Allow Once + Always Allow sharing one Reject button', () => {
    const prevDoc = globalThis.document;
    const makeBtn = (text, parentScope, opts = {}) => {
      const btn = {
        tagName: opts.tagName || 'BUTTON',
        textContent: text,
        disabled: Boolean(opts.disabled),
        clicked: 0,
        parentElement: parentScope,
        getAttribute: (k) => (k === 'aria-label' ? (opts.ariaLabel || '') : ''),
        closest: () => null,
        getBoundingClientRect: () => ({ width: 80, height: 28 }),
        focus() {},
        click() { this.clicked += 1; },
      };
      return btn;
    };

    try {
      // Case 1: Multi-allow options ("Always Allow" + "Allow Once") sharing one "Reject"
      const bar1 = {
        btns: [],
        contains(el) { return this.btns.includes(el); },
      };
      const bAlways = makeBtn('Always Allow', bar1);
      const bOnce = makeBtn('Allow Once', bar1);
      const bReject = makeBtn('Reject', bar1);
      bar1.btns.push(bAlways, bOnce, bReject);

      globalThis.document = {
        querySelectorAll: () => bar1.btns,
      };
      const vis1 = findVisibleApprovalButtons();
      assert.equal(vis1.found, true);
      assert.equal(vis1.unique, true);
      assert.equal(vis1.allowLabel, 'Allow Once');
      assert.equal(vis1.rejectLabel, 'Reject');

      const clickRes = tryClickVisibleApprovalButton('allow');
      assert.equal(clickRes.clicked, true);
      assert.equal(bOnce.clicked, 1);
      assert.equal(bAlways.clicked, 0);

      // Case 2: Chinese command confirm ("确定" + "取消")
      const bar2 = {
        btns: [],
        contains(el) { return this.btns.includes(el); },
      };
      const bOk = makeBtn('确定', bar2, { tagName: 'DIV' });
      const bCancel = makeBtn('取消', bar2, { tagName: 'DIV' });
      bar2.btns.push(bOk, bCancel);
      globalThis.document = {
        querySelectorAll: () => bar2.btns,
      };
      const vis2 = findVisibleApprovalButtons();
      assert.equal(vis2.found, true);
      assert.equal(vis2.unique, true);
      assert.equal(vis2.allowLabel, '确定');
      assert.equal(vis2.rejectLabel, '取消');

      const rejRes = tryClickVisibleApprovalButton('reject');
      assert.equal(rejRes.clicked, true);
      assert.equal(bCancel.clicked, 1);
    } finally {
      globalThis.document = prevDoc;
    }
  });

  it('detects standalone Proceed button and clicks it for plan_review allow', () => {
    const prevDoc = globalThis.document;
    const prevGetComputedStyle = globalThis.getComputedStyle;
    const makeBtn = (text) => ({
      tagName: 'BUTTON',
      textContent: text,
      disabled: false,
      clicked: 0,
      getAttribute: () => '',
      closest: () => null,
      getBoundingClientRect: () => ({ width: 84, height: 28 }),
      focus() {},
      click() { this.clicked += 1; },
    });

    try {
      const proceedBtn = makeBtn('Proceed');
      globalThis.getComputedStyle = () => ({ display: 'inline-flex', visibility: 'visible', opacity: '1' });
      globalThis.document = {
        querySelectorAll: () => [proceedBtn],
      };

      const planVis = findVisiblePlanButtons();
      assert.equal(planVis.found, true);
      assert.equal(planVis.unique, true);
      assert.equal(planVis.proceedLabel, 'Proceed');

      const clickRes = tryClickVisibleApprovalButton('allow', 'plan_review');
      assert.equal(clickRes.clicked, true);
      assert.equal(clickRes.label, 'Proceed');
      assert.equal(proceedBtn.clicked, 1);
    } finally {
      globalThis.document = prevDoc;
      globalThis.getComputedStyle = prevGetComputedStyle;
    }
  });

  it('detects plan_review prompts accurately without false positives on polite closings', () => {
    assert.equal(looksLikePlanOrQuestion('已完成改造，请审阅 PLAN.md 后回复选项确认。'), true);
    assert.equal(looksLikePlanOrQuestion('Should I apply this patch to production?'), true);
    assert.equal(looksLikePlanOrQuestion('已全部搞定并验证通过！有问题随时告诉我。'), false);
    assert.equal(looksLikePlanOrQuestion('All tests passed cleanly. Let me know if you need any tweaks!'), false);
    assert.equal(looksLikePlanOrQuestion('是否需要我删除本地的 feat/v0.7.0 分支（git branch -d feat/v0.7.0）？'), false);
  });

  it('allows approval buttons in non-settings [role="dialog"] while ignoring settings dialog', () => {
    const prevDoc = globalThis.document;
    const makeDialog = (isSettings) => ({
      querySelector: (sel) => (isSettings && sel === '#ag-gemini-pet-settings-sec' ? {} : null),
      querySelectorAll: (sel) => (isSettings && sel === 'h2' ? [{ textContent: '外观' }] : []),
    });
    const makeBtn = (text, parentScope, dlg) => ({
      tagName: 'BUTTON',
      textContent: text,
      disabled: false,
      clicked: 0,
      parentElement: parentScope,
      getAttribute: () => '',
      closest: (sel) => (sel === '[role="dialog"]' ? dlg : null),
      getBoundingClientRect: () => ({ width: 80, height: 28 }),
      focus() {},
      click() { this.clicked += 1; },
    });
    try {
      const settingsBar = { btns: [], contains(el) { return this.btns.includes(el); } };
      const settingsDlg = makeDialog(true);
      settingsBar.btns.push(
        makeBtn('允许', settingsBar, settingsDlg),
        makeBtn('拒绝', settingsBar, settingsDlg)
      );
      globalThis.document = { querySelectorAll: () => settingsBar.btns };
      assert.equal(findVisibleApprovalButtons().found, false);

      const permBar = { btns: [], contains(el) { return this.btns.includes(el); } };
      const permDlg = makeDialog(false);
      const bAllow = makeBtn('允许本次', permBar, permDlg);
      const bDeny = makeBtn('拒绝', permBar, permDlg);
      permBar.btns.push(bAllow, bDeny);
      globalThis.document = { querySelectorAll: () => permBar.btns };
      const vis = findVisibleApprovalButtons();
      assert.equal(vis.found, true);
      assert.equal(vis.unique, true);
      assert.equal(vis.allowLabel, '允许本次');
    } finally {
      globalThis.document = prevDoc;
    }
  });

  it('executeConfirmationAction switches conversation, clicks Proceed or submits Lexical reply safely', async () => {
    const prevDoc = globalThis.document;
    const prevLoc = globalThis.location;
    const prevWin = globalThis.window;

    function createEnv({ activeId, links, buttons = [], editorText = '', running = false }) {
      let currentPath = '/c/' + activeId;
      let submitted = 0;
      let insertedText = editorText;
      const editor = {
        tagName: 'DIV',
        get textContent() { return insertedText; },
        focus() {},
        dispatchEvent() {},
      };
      const submitBtn = {
        disabled: false,
        getAttribute: () => '',
        click() { submitted += 1; },
      };
      const cancelBtn = running
        ? { disabled: false, getBoundingClientRect: () => ({ width: 28, height: 28 }) }
        : null;
      const inputBox = {
        offsetWidth: 400,
        offsetHeight: 80,
        closest: (sel) => (sel === '[data-testid="agent-input-box"]' ? inputBox : null),
        querySelector: (sel) => {
          if (sel.includes('input-cancel-button')) return cancelBtn;
          if (sel.includes('contenteditable')) return editor;
          if (sel.includes('submit')) return submitBtn;
          return null;
        },
      };
      const linkEls = links.map((id) => ({
        getAttribute: (k) => (k === 'href' ? '/c/' + id : ''),
        click() { currentPath = '/c/' + id; },
      }));
      globalThis.location = { get pathname() { return currentPath; } };
      globalThis.window = { getSelection: () => null };
      globalThis.document = {
        execCommand: (cmd, _ui, val) => {
          if (cmd === 'insertText') {
            insertedText += String(val || '');
            return true;
          }
          return false;
        },
        querySelectorAll: (sel) => {
          if (sel === 'a[href*="/c/"]') return linkEls;
          if (sel === '[data-testid="agent-input-box"] .surface-composer-card') return [inputBox];
          if (sel === '[data-testid="agent-input-box"]') return [inputBox];
          if (sel === 'button, [role="button"]') return buttons;
          return [];
        },
      };
      return {
        getPath: () => currentPath,
        getText: () => insertedText,
        getSubmitted: () => submitted,
      };
    }

    try {
      // 1) Switch + submit composer reply on idle empty plan_review
      const env1 = createEnv({ activeId: 'conv-a', links: ['conv-a', 'conv-b'] });
      const res1 = await executeConfirmationAction('allow', 'plan_review', { sessionId: 'conv-b' });
      assert.equal(res1.clicked, true);
      assert.equal(res1.mode, 'composer_reply');
      assert.equal(res1.switched, true);
      assert.equal(env1.getPath(), '/c/conv-b');
      assert.equal(env1.getText(), '确认，按此方案继续执行');
      assert.equal(env1.getSubmitted(), 1);

      // 2) Refuse cleanly when editor has unsent user draft
      const env2 = createEnv({ activeId: 'conv-b', links: ['conv-b'], editorText: '先等一下我想改' });
      const res2 = await executeConfirmationAction('allow', 'plan_review', { sessionId: 'conv-b' });
      assert.equal(res2.clicked, false);
      assert.equal(res2.reason, 'editor_not_empty');
      assert.equal(env2.getText(), '先等一下我想改');
      assert.equal(env2.getSubmitted(), 0);

      // 3) Refuse cleanly when agent is still running
      const env3 = createEnv({ activeId: 'conv-b', links: ['conv-b'], running: true });
      const res3 = await executeConfirmationAction('allow', 'plan_review', { sessionId: 'conv-b' });
      assert.equal(res3.clicked, false);
      assert.equal(res3.reason, 'agent_running');
      assert.equal(env3.getSubmitted(), 0);

      // 4) Switch + click visible 执行计划 button
      const execBtn = {
        tagName: 'BUTTON',
        textContent: '执行计划',
        disabled: false,
        clicked: 0,
        getAttribute: () => '',
        closest: () => null,
        getBoundingClientRect: () => ({ width: 80, height: 28 }),
        focus() {},
        click() { this.clicked += 1; },
      };
      const env4 = createEnv({ activeId: 'conv-a', links: ['conv-a', 'conv-c'], buttons: [execBtn] });
      const res4 = await executeConfirmationAction('allow', 'plan_review', { sessionId: 'conv-c' });
      assert.equal(res4.clicked, true);
      assert.equal(res4.mode, 'button_click');
      assert.equal(res4.label, '执行计划');
      assert.equal(execBtn.clicked, 1);
      assert.equal(env4.getPath(), '/c/conv-c');
    } finally {
      globalThis.document = prevDoc;
      globalThis.location = prevLoc;
      globalThis.window = prevWin;
    }
  });

  it('syncContext marks background conversations accurately using activeConversationId and sidebarConversationIds', () => {
    let now = 300000;
    const store = createConfirmationStore({
      getSettings: () => ({ crossSessionAlert: true, bgPlanAlert: 'approval_and_plan', approvalRemindSec: 60 }),
      nowMs: () => now,
    });
    store.upsert({
      sessionId: 'conv-fg',
      kind: 'plan_review',
      projectName: '12345',
      summary: 'foreground plan',
      immediate: true,
    });
    store.upsert({
      sessionId: 'conv-bg',
      kind: 'plan_review',
      projectName: '12345',
      summary: 'background plan',
      immediate: true,
    });
    store.syncContext({
      foregroundTitle: '12345 - Antigravity',
      isAntigravityForeground: true,
      targets: [
        {
          targetId: 'T1',
          title: '12345 - Antigravity',
          hasFocus: true,
          activeConversationId: 'conv-fg',
          sidebarConversationIds: ['conv-fg', 'conv-bg'],
          visibleApproval: { found: false, unique: false },
          visiblePlan: { found: false, unique: false },
        },
      ],
      activeMainId: 'conv-fg',
    });
    now += 1000;
    const snap = store.getSnapshot();
    assert.equal(snap.hiddenForegroundCount, 1);
    assert.equal(snap.totalPendingCount, 1);
    assert.equal(snap.items[0].sessionId, 'conv-bg');
    assert.equal(snap.items[0].isBackground, true);
    assert.equal(snap.items[0].canQuickAction, true);
    assert.equal(snap.items[0].quickActionMode, 'reply');
  });
});

describe('state-hub confirmation routes & security', () => {
  let hubProc = null;
  let hubPort = 0;
  let hubToken = '';
  let tempDataDir = '';

  before(async () => {
    tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-conf-hub-'));
    await new Promise((resolve, reject) => {
      const child = spawn(
        process.execPath,
        [path.join(PLUGIN_ROOT, 'hub', 'state-hub.mjs'), `--data-dir=${tempDataDir}`],
        {
          cwd: PLUGIN_ROOT,
          env: {
            ...process.env,
            GEMINI_PET_PORT: '0',
            GEMINI_PET_DISABLE_CDP: '1',
            GEMINI_PET_PRINT_READY: '1',
          },
          stdio: ['ignore', 'pipe', 'pipe'],
        }
      );
      hubProc = child;
      let buf = '';
      const timer = setTimeout(() => reject(new Error('hub ready timeout')), 10000);
      child.stdout.on('data', (c) => {
        buf += c.toString('utf8');
        const m = /READY:(\d+)/.exec(buf);
        if (m) {
          clearTimeout(timer);
          hubPort = Number(m[1]);
          hubToken = fs.readFileSync(path.join(tempDataDir, 'hub.token'), 'utf8').trim();
          resolve();
        }
      });
    });
  });

  after(() => {
    if (hubProc && !hubProc.killed) {
      try { hubProc.kill(); } catch {}
    }
    if (tempDataDir) {
      try { fs.rmSync(tempDataDir, { recursive: true, force: true }); } catch {}
    }
  });

  it('enforces auth on /confirmations/* & /foreground and surfaces background approvals until dismissed', async () => {
    const unauthDismiss = await fetch(`http://127.0.0.1:${hubPort}/confirmations/conf:x/dismiss`, { method: 'POST' });
    assert.equal(unauthDismiss.status, 401);

    const evilFg = await fetch(`http://127.0.0.1:${hubPort}/foreground`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'https://evil.example',
        'x-gemini-pet-token': hubToken,
      },
      body: JSON.stringify({ title: 'Chrome', isAntigravity: false }),
    });
    assert.equal(evilFg.status, 403);

    await fetch(`http://127.0.0.1:${hubPort}/foreground`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({ title: 'Other Window', isAntigravity: false }),
    });

    await fetch(`http://127.0.0.1:${hubPort}/hook`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-gemini-pet-token': hubToken },
      body: JSON.stringify({
        hookEventName: 'WaitingForApproval',
        conversationId: 'bg-conv-approval',
        projectName: 'backend-api',
        toolName: 'run_command',
        toolSummary: 'npm run deploy',
      }),
    });

    await new Promise((r) => setTimeout(r, 1650));
    const snap = await (await fetch(`http://127.0.0.1:${hubPort}/state`, {
      headers: { 'x-gemini-pet-token': hubToken },
    })).json();
    assert.ok(Array.isArray(snap.pendingConfirmations));
    assert.equal(snap.pendingConfirmations.length, 1);
    assert.equal(snap.pendingConfirmations[0].projectName, 'backend-api');

    const disRes = await fetch(
      `http://127.0.0.1:${hubPort}/confirmations/${encodeURIComponent(snap.pendingConfirmations[0].id)}/dismiss`,
      { method: 'POST', headers: { 'x-gemini-pet-token': hubToken } }
    );
    assert.equal(disRes.status, 200);
    const snapAfter = await disRes.json();
    assert.equal(snapAfter.pendingConfirmations.length, 0);
  });
});
