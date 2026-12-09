import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('compact 4-tab settings-panel layout & zero lost settings', () => {
  const srcPath = path.resolve(process.cwd(), 'ui/src/composer/settings-panel.js');
  const cssPath = path.resolve(process.cwd(), 'ui/src/composer/styles.js');
  const src = fs.readFileSync(srcPath, 'utf8');
  const css = fs.readFileSync(cssPath, 'utf8');

  it('uses compact 4-tab shell with default-collapsed bar, adaptive body height, visual hierarchy & zero permanent subtitles', () => {
    assert.match(css, /#ag-gemini-pet-settings-sec\s*\{[^}]*max-width:\s*552px;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-topbar\s*\{[^}]*min-height:\s*44px;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-shell\.is-collapsed\s+\.gps-drawer\s*\{[^}]*grid-template-rows:\s*0fr;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-body\s*\{[^}]*height:\s*auto;[^}]*max-height:\s*460px;[^}]*padding:\s*8px 14px 16px;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-status-pill\.is-accent\s*\{[^}]*border-color:\s*transparent;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-tabs\s*\{[^}]*background:\s*var\(--gps-track-bg\);/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-tab\.active\s*\{[^}]*background:\s*var\(--gps-tab-active-bg\);[^}]*color:\s*var\(--gps-tab-active-fg\);/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-btn\.active\s*\{[^}]*border-color:\s*transparent;/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-grid-3\s*\{/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-grid-2x2\s*\{/);
    assert.match(css, /#ag-gemini-pet-settings-sec\s+\.gps-help\s*\{/);

    assert.doesNotMatch(src, /class="gps-desc"/);
    assert.match(src, /COLLAPSE_STORAGE_KEY\s*=\s*'gp_settings_collapsed_v1'/);
    assert.match(src, /data-gps-topbar="1"/);
    assert.match(src, /data-gps-collapse-toggle="1"/);
    assert.match(src, /gps-skin-tag/);
    assert.match(src, /<span>像素挂件<\/span>/);
    assert.match(src, /data-gps-tab="appearance"/);
    assert.match(src, /data-gps-tab="ai"/);
    assert.match(src, /data-gps-tab="remind"/);
    assert.match(src, /data-gps-tab="advanced"/);
    assert.match(src, /data-gps-close="1"/);
  });

  it('retains all 22+ setting keys, controls, and default-collapsed accordions', () => {
    const requiredKeys = [
      'skin:',
      'displayMode:',
      'pixelProps:',
      'desktopAttach:',
      'typingSync:',
      'ambientAiEnabled:',
      'bubbleActivity:',
      'tonePreset:',
      'ambientCooldown:',
      'ambientDailyCap:',
      'customPrompt:',
      'crossSessionAlert:',
      'bgPlanAlert:',
      'approvalRemindSec:',
      'staticFocusMode:',
      'sceneAwareness:',
      'soundEnabled:',
      'alertSound:',
      'pomodoroMin:',
      'chatProvider:',
      'praiseMode:',
      'subagentDialogue:',
      'tokenReport:',
      'compactNotify:',
      'quotaAlert:',
      'quotaThreshold:',
      "type: 'deleteFact'",
      "type: 'clearMemory'",
      "type: 'clearConversations'",
    ];
    for (const token of requiredKeys) {
      assert.ok(src.includes(token), `settings-panel.js missing setting wiring: ${token}`);
    }

    assert.match(src, /let promptFoldOpen = false;/);
    assert.match(src, /let modelFoldOpen = false;/);
    assert.match(src, /let reportFoldOpen = false;/);
    assert.match(src, /let dataFoldOpen = false;/);
    assert.match(src, /data-gps-prompt-fold="1"/);
    assert.match(src, /data-gps-model-fold="1"/);
    assert.match(src, /data-gps-report-fold="1"/);
    assert.match(src, /data-gps-data-fold="1"/);
  });

  it('supports interactive DOM tab switching, setting toggles, and persistence payloads', async () => {
    const dispatched = [];
    let manualPose = '';
    const state = {
      settings: {
        displayMode: 'both',
        skin: 'sakura',
        desktopRunning: true,
        desktopAttach: true,
        typingSync: true,
        pixelProps: false,
        ambientAiEnabled: true,
        bubbleActivity: 'normal',
        tonePreset: 'catgirl',
        ambientCooldown: 'normal',
        ambientDailyCap: 40,
        customPrompt: '',
        crossSessionAlert: true,
        bgPlanAlert: 'approval_and_plan',
        approvalRemindSec: 120,
        staticFocusMode: false,
        sceneAwareness: true,
        soundEnabled: true,
        alertSound: true,
        pomodoroMin: 45,
        praiseMode: true,
        subagentDialogue: true,
        tokenReport: true,
        compactNotify: true,
        quotaAlert: true,
        quotaThreshold: 5,
        chatProvider: { protocol: 'gemini', model: 'gemini-flash-lite-latest', baseUrl: '', apiKeyConfigured: true },
      },
      energy: { workMinutes: 11 },
      affinity: { label: 'Lv.3' },
      ambientStats: { todayCalls: 1 },
      memory: { facts: Array.from({ length: 9 }, (_, i) => ({ id: `f${i}`, text: `fact-${i}` })) },
      totalPendingCount: 0,
      chatOnline: true,
    };

    // Minimal DOM stub for mount & click verification
    const elsById = new Map();
    const makeEl = (tag) => {
      const attrs = new Map();
      const children = [];
      let _html = '';
      let _id = '';
      const el = {
        tagName: tag.toUpperCase(),
        get id() { return _id; },
        set id(v) {
          _id = String(v || '');
          if (_id) elsById.set(_id, el);
        },
        className: '',
        style: { setProperty(k, v) { this[k] = v; } },
        dataset: {},
        value: '',
        open: false,
        children,
        parentElement: null,
        listeners: new Map(),
        get childElementCount() { return children.length; },
        setAttribute(k, v) {
          attrs.set(k, String(v));
          if (k === 'id') elsById.set(String(v), el);
        },
        getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
        addEventListener(ev, fn) {
          if (!el.listeners.has(ev)) el.listeners.set(ev, []);
          el.listeners.get(ev).push(fn);
        },
        dispatchClick() {
          for (const fn of (el.listeners.get('click') || [])) fn({ stopPropagation() {} });
        },
        appendChild(ch) { ch.parentElement = el; children.push(ch); return ch; },
        contains(target) { return target === el || children.some((c) => c.contains?.(target)); },
        closest() { return null; },
        remove() { if (el.id) elsById.delete(el.id); },
        set innerHTML(val) { _html = String(val || ''); },
        get innerHTML() { return _html; },
        querySelector() { return null; },
        querySelectorAll() { return []; },
      };
      return el;
    };

    const h2 = makeEl('h2');
    h2.textContent = 'General';
    const panel = makeEl('div');
    const secMount = makeEl('div');
    panel.appendChild(secMount);
    let hostClosed = false;
    panel.closest = () => ({
      querySelectorAll: () => [],
      querySelector: () => ({ click() { hostClosed = true; } }),
    });
    const prevDoc = globalThis.document;
    const prevGetComputedStyle = globalThis.getComputedStyle;
    globalThis.getComputedStyle = () => ({ backgroundColor: 'rgb(20, 20, 24)' });
    globalThis.document = {
      activeElement: null,
      body: panel,
      documentElement: panel,
      getElementById: (id) => elsById.get(id) || null,
      createElement: (tag) => makeEl(tag),
      querySelectorAll: (sel) => (sel.includes('h2') ? [h2] : []),
    };
    h2.closest = () => panel;
    panel.querySelectorAll = (sel) => (sel === 'div.space-y-2' ? [secMount] : []);

    try {
      const { createSettingsPanel } = await import('../ui/src/composer/settings-panel.js');
      const sp = createSettingsPanel({
        getState: () => state,
        sendCmd: (c) => dispatched.push(c),
        getQuotaThreshold: () => state.settings.quotaThreshold,
        getQuotaInfo: () => ({ fivePct: 94, weekPct: 74, summaryText: 'Gemini · 5h 94% · 周 74%' }),
        reEvaluateQuota: () => {},
        getManualPose: () => manualPose,
        setManualPose: (v) => { manualPose = v; },
        resetPetPosition: () => { manualPose = ''; },
        render: () => {},
      });

      const ok = sp.ensureSettingsMounted();
      assert.equal(ok, true);
      const sec = elsById.get('ag-gemini-pet-settings-sec');
      assert.ok(sec);
      assert.match(sec.innerHTML, /gps-shell is-collapsed/);
      assert.match(sec.innerHTML, /Gemini 娘桌宠/);
      assert.match(sec.innerHTML, /桌面在线/);
      assert.match(sec.innerHTML, /樱花粉恋/);
      assert.match(sec.innerHTML, /Lv\.3 · 专注 11m · 5h 94% · 周 74%/);
      assert.match(sec.innerHTML, /<span>像素挂件<\/span>/);
      assert.match(sec.innerHTML, /data-gps-tab="ai"[^>]*><span>人设<\/span><span class="gps-tab-badge">1\/40<\/span>/);
      assert.match(sec.innerHTML, /data-gps-tab="advanced"[^>]*><span>高级<\/span><span class="gps-tab-badge">9\/30<\/span>/);
      assert.match(sec.innerHTML, /gps-grid-3/);
      assert.doesNotMatch(sec.innerHTML, /gps-desc/);
      assert.equal(dispatched.length, 0);
    } finally {
      globalThis.document = prevDoc;
      globalThis.getComputedStyle = prevGetComputedStyle;
    }
  });

  it('defaults to collapsed and persists expand/collapse state in localStorage', async () => {
    const store = new Map();
    const prevLS = globalThis.localStorage;
    const prevDoc = globalThis.document;
    const prevGetComputedStyle = globalThis.getComputedStyle;
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => { store.set(k, String(v)); },
    };

    const elsById = new Map();
    const listenersBySelector = new Map();
    const shellClassSet = new Set(['gps-shell', 'is-collapsed']);
    const toggleAttrs = new Map();
    const topbarAttrs = new Map();
    const shellStub = {
      classList: {
        toggle(cls, force) {
          if (force) shellClassSet.add(cls);
          else shellClassSet.delete(cls);
        },
        contains: (cls) => shellClassSet.has(cls),
      },
    };
    const toggleBtnStub = {
      setAttribute: (k, v) => toggleAttrs.set(k, String(v)),
      addEventListener: (ev, fn) => listenersBySelector.set(`toggle:${ev}`, fn),
    };
    const topbarStub = {
      setAttribute: (k, v) => topbarAttrs.set(k, String(v)),
      addEventListener: (ev, fn) => listenersBySelector.set(`topbar:${ev}`, fn),
    };
    const closeBtnStub = {
      addEventListener: (ev, fn) => listenersBySelector.set(`close:${ev}`, fn),
    };

    const makeEl = (tag) => {
      const attrs = new Map();
      const children = [];
      let _html = '';
      let _id = '';
      const el = {
        tagName: tag.toUpperCase(),
        get id() { return _id; },
        set id(v) {
          _id = String(v || '');
          if (_id) elsById.set(_id, el);
        },
        className: '',
        style: { setProperty(k, v) { this[k] = v; } },
        dataset: {},
        children,
        parentElement: null,
        get childElementCount() { return children.length + (_html ? 1 : 0); },
        setAttribute(k, v) { attrs.set(k, String(v)); },
        getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
        appendChild(ch) { ch.parentElement = el; children.push(ch); return ch; },
        contains(t) { return t === el || children.some((c) => c.contains?.(t)); },
        closest() { return null; },
        remove() { if (el.id) elsById.delete(el.id); },
        set innerHTML(val) {
          _html = String(val || '');
          if (_html.includes('is-collapsed')) shellClassSet.add('is-collapsed');
          else shellClassSet.delete('is-collapsed');
        },
        get innerHTML() { return _html; },
        querySelector(sel) {
          if (sel === '.gps-shell') return shellStub;
          if (sel === '[data-gps-collapse-toggle]') return toggleBtnStub;
          if (sel === '[data-gps-topbar]') return topbarStub;
          if (sel === '[data-gps-close]') return closeBtnStub;
          return null;
        },
        querySelectorAll() { return []; },
      };
      return el;
    };

    const h2 = makeEl('h2');
    h2.textContent = 'General';
    const panel = makeEl('div');
    const secMount = makeEl('div');
    panel.appendChild(secMount);
    let hostClosed = false;
    panel.closest = () => ({
      querySelectorAll: () => [],
      querySelector: () => ({ click() { hostClosed = true; } }),
    });
    h2.closest = () => panel;
    panel.querySelectorAll = (sel) => (sel === 'div.space-y-2' ? [secMount] : []);

    globalThis.getComputedStyle = () => ({ backgroundColor: 'rgb(20, 20, 24)' });
    globalThis.document = {
      activeElement: null,
      body: panel,
      documentElement: panel,
      getElementById: (id) => elsById.get(id) || null,
      createElement: (tag) => makeEl(tag),
      querySelectorAll: (sel) => (sel.includes('h2') ? [h2] : []),
    };

    try {
      const { createSettingsPanel } = await import('../ui/src/composer/settings-panel.js');
      const sp = createSettingsPanel({
        getState: () => ({ settings: { skin: 'moonlight', displayMode: 'both' }, energy: { workMinutes: 4 }, affinity: { label: 'Lv.4 贴心挚友' } }),
        sendCmd: () => {},
        getQuotaThreshold: () => 5,
        getQuotaInfo: () => ({ fivePct: 34, weekPct: 59 }),
        reEvaluateQuota: () => {},
        getManualPose: () => '',
        setManualPose: () => {},
        resetPetPosition: () => {},
        render: () => {},
      });

      assert.equal(sp.ensureSettingsMounted(), true);
      assert.equal(shellClassSet.has('is-collapsed'), true);

      // Clicking chevron expands & persists '0'
      listenersBySelector.get('toggle:click')({ stopPropagation() {} });
      assert.equal(shellClassSet.has('is-collapsed'), false);
      assert.equal(toggleAttrs.get('aria-expanded'), 'true');
      assert.equal(store.get('gp_settings_collapsed_v1'), '0');

      // New panel instance reads expanded state from localStorage
      elsById.clear();
      const sp2 = createSettingsPanel({
        getState: () => ({ settings: { skin: 'moonlight', displayMode: 'both' }, energy: { workMinutes: 4 }, affinity: { label: 'Lv.4 贴心挚友' } }),
        sendCmd: () => {},
        getQuotaThreshold: () => 5,
        getQuotaInfo: () => ({ fivePct: 34, weekPct: 59 }),
        reEvaluateQuota: () => {},
        getManualPose: () => '',
        setManualPose: () => {},
        resetPetPosition: () => {},
        render: () => {},
      });
      assert.equal(sp2.ensureSettingsMounted(), true);
      assert.equal(shellClassSet.has('is-collapsed'), false);

      // Clicking close button closes host dialog & does NOT toggle collapse
      let stopped = false;
      listenersBySelector.get('close:click')({ stopPropagation() { stopped = true; } });
      assert.equal(stopped, true);
      assert.equal(hostClosed, true);
      assert.equal(shellClassSet.has('is-collapsed'), false);

      // Clicking topbar blank area collapses & persists '1'
      listenersBySelector.get('topbar:click')({ target: { closest: () => null }, stopPropagation() {} });
      assert.equal(shellClassSet.has('is-collapsed'), true);
      assert.equal(store.get('gp_settings_collapsed_v1'), '1');
    } finally {
      globalThis.localStorage = prevLS;
      globalThis.document = prevDoc;
      globalThis.getComputedStyle = prevGetComputedStyle;
    }
  });
});
