import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  SLASH_COMMANDS,
  filterSlashCommands,
  buildQuickChips,
  createChatPopover,
} from '../ui/src/composer/chat-popover.js';

function createDomStub() {
  function makeEl(tag) {
    const attrs = new Map();
    const classes = new Set();
    const listeners = new Map();
    let _html = '';
    const el = {
      tagName: tag.toUpperCase(),
      type: '',
      value: '',
      textContent: '',
      placeholder: '',
      title: '',
      disabled: false,
      scrollTop: 0,
      scrollHeight: 120,
      style: {
        display: '',
        setProperty(k, v) { this[k] = v; },
      },
      classList: {
        add(c) { classes.add(c); },
        remove(c) { classes.delete(c); },
        contains(c) { return classes.has(c); },
        toggle(c, force) {
          const next = force === undefined ? !classes.has(c) : Boolean(force);
          if (next) classes.add(c);
          else classes.delete(c);
          return next;
        },
      },
      set className(val) {
        classes.clear();
        for (const c of String(val || '').split(/\s+/).filter(Boolean)) classes.add(c);
      },
      get className() {
        return [...classes].join(' ');
      },
      set innerHTML(val) {
        _html = String(val || '');
        if (!_html) {
          el._chips = [];
          el._slashItems = [];
        } else {
          el._chips = [..._html.matchAll(/data-gp-chip-text="([^"]*)"/g)].map((m) => {
            const btn = makeEl('button');
            btn.setAttribute('data-gp-chip-text', m[1]);
            return btn;
          });
          el._slashItems = [..._html.matchAll(/data-gp-slash-cmd="([^"]*)"/g)].map((m) => {
            const btn = makeEl('button');
            btn.setAttribute('data-gp-slash-cmd', m[1]);
            return btn;
          });
        }
      },
      get innerHTML() { return _html; },
      _chips: [],
      _slashItems: [],
      _childrenBySelector: new Map(),
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      addEventListener(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, []);
        listeners.get(ev).push(fn);
      },
      removeEventListener(ev, fn) {
        const list = listeners.get(ev);
        if (!list) return;
        const idx = list.indexOf(fn);
        if (idx >= 0) list.splice(idx, 1);
      },
      dispatch(ev, payload = {}) {
        const list = listeners.get(ev) || [];
        const evt = {
          preventDefault() { this.defaultPrevented = true; },
          stopPropagation() {},
          defaultPrevented: false,
          ...payload,
        };
        for (const fn of [...list]) fn(evt);
        return evt;
      },
      focus() { el._focused = true; },
      contains(target) {
        if (target === el) return true;
        for (const sub of el._childrenBySelector.values()) {
          if (sub && sub.contains?.(target)) return true;
        }
        return false;
      },
      querySelector(sel) {
        if (sel === '[data-gp-stream="1"]') {
          return _html.includes('data-gp-stream="1"') ? el._streamNode || (el._streamNode = makeEl('div')) : null;
        }
        if (!el._childrenBySelector.has(sel)) {
          el._childrenBySelector.set(sel, makeEl('div'));
        }
        return el._childrenBySelector.get(sel);
      },
      querySelectorAll(sel) {
        if (sel === '.gp-chat-chip') return el._chips;
        if (sel === '.gp-slash-item') return el._slashItems;
        return [];
      },
    };
    return el;
  }

  const winListeners = new Map();
  const docListeners = new Map();
  const store = new Map();
  const doc = {
    createElement: (tag) => makeEl(tag),
    addEventListener(ev, fn) {
      if (!docListeners.has(ev)) docListeners.set(ev, []);
      docListeners.get(ev).push(fn);
    },
    removeEventListener(ev, fn) {
      const list = docListeners.get(ev);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatch(ev, payload = {}) {
      for (const fn of [...(docListeners.get(ev) || [])]) fn({ preventDefault() {}, stopPropagation() {}, ...payload });
    },
  };
  const win = {
    addEventListener(ev, fn) {
      if (!winListeners.has(ev)) winListeners.set(ev, []);
      winListeners.get(ev).push(fn);
    },
    removeEventListener(ev, fn) {
      const list = winListeners.get(ev);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx >= 0) list.splice(idx, 1);
    },
    dispatch(ev, payload = {}) {
      for (const fn of [...(winListeners.get(ev) || [])]) fn({ preventDefault() {}, stopPropagation() {}, ...payload });
    },
  };
  const localStorageStub = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
  };
  return { doc, win, localStorageStub, makeEl };
}

describe('chat-popover quick chips & slash commands', () => {
  it('returns 4 base action chips when idle and 1 context chip + 3 base chips otherwise', () => {
    const idle = buildQuickChips({ main: { status: 'idle' } });
    assert.equal(idle.length, 4);
    assert.deepEqual(idle.map((c) => c.label), ['摸头', '趴下', '打盹', '看屏']);

    const err = buildQuickChips({ main: { status: 'error' } });
    assert.equal(err.length, 4);
    assert.equal(err[0].label, '瞅瞅报错');
    assert.equal(err[0].kind, 'ctx');

    const loop = buildQuickChips({ sentinel: { loopGuard: { active: true } } });
    assert.equal(loop[0].label, '瞅瞅报错');

    const heavy = buildQuickChips({ meter: { pct: 82 } });
    assert.equal(heavy.length, 4);
    assert.equal(heavy[0].label, '上下文偏重');

    const heavyBand = buildQuickChips({ sentinel: { contextSense: { band: 'HEAVY' } } });
    assert.equal(heavyBand[0].label, '上下文偏重');

    const celeb = buildQuickChips({ main: { status: 'celebrating' } });
    assert.equal(celeb[0].label, '夸夸我');

    const approve = buildQuickChips({ main: { status: 'waiting_approval' } });
    assert.equal(approve[0].label, '看下待审批');
  });

  it('filters slash commands strictly on leading slash tokens', () => {
    assert.equal(SLASH_COMMANDS.length, 8);
    assert.equal(filterSlashCommands('/').length, 8);
    assert.deepEqual(filterSlashCommands('/p').map((c) => c.cmd), ['/pat']);
    assert.deepEqual(filterSlashCommands('/sl').map((c) => c.cmd), ['/sleep']);
    assert.deepEqual(filterSlashCommands('hello'), []);
    assert.deepEqual(filterSlashCommands('/pat extra'), []);
  });
});

describe('createChatPopover lifecycle', () => {
  it('hydrates history, seeds bubble continuation, keeps multi-turn thread, resets, pins, and handles Alt+G/Esc', () => {
    const stub = createDomStub();
    const prevDoc = globalThis.document;
    const prevWin = globalThis.window;
    const prevLs = globalThis.localStorage;
    globalThis.document = stub.doc;
    globalThis.window = stub.win;
    globalThis.localStorage = stub.localStorageStub;

    const cmds = [];
    const state = {
      chatOnline: true,
      settings: { skin: 'default', tonePreset: 'catgirl', quickChatPill: false, displayMode: 'both' },
      tonePresets: [{ id: 'catgirl', label: '原版猫娘' }],
      affinity: { label: 'Lv.5 灵魂伴侣' },
      main: { status: 'idle' },
    };

    try {
      const pop = createChatPopover({
        getState: () => state,
        sendCmd: (c) => cmds.push(c),
        applyAccent: () => ({ accent: '#8FA2FF' }),
      });

      assert.doesNotMatch(pop.el.innerHTML, /点我聊聊近况/);
      assert.equal(pop.isOpen(), false);
      assert.equal(pop.fabEl.classList.contains('is-always'), false);

      // Sync always-visible quickChatPill
      state.settings.quickChatPill = true;
      pop.syncContext(state);
      assert.equal(pop.fabEl.classList.contains('is-always'), true);

      // Open with seed line -> fetches history once & preserves seed line
      pop.open({ seedLine: '刚才那段修复得很干净' });
      assert.equal(pop.isOpen(), true);
      assert.equal(cmds.filter((c) => c.type === 'chatHistory').length, 1);

      pop.handleEvent({
        type: 'chatHistory',
        sessionId: 'sess-1',
        messages: [
          { role: 'user', text: '早上好' },
          { role: 'model', text: '早呀主人' },
        ],
      });
      assert.equal(pop.getMessages().length, 3);
      assert.equal(pop.getMessages()[2].role, 'seed');
      assert.equal(pop.getMessages()[2].text, '刚才那段修复得很干净');

      // Re-open does not re-fetch history
      pop.close();
      pop.open();
      assert.equal(cmds.filter((c) => c.type === 'chatHistory').length, 1);

      // Quick chip click sends immediately and appends turn
      const chipBtns = pop.el.querySelector('.gp-chat-chips').querySelectorAll('.gp-chat-chip');
      chipBtns[0].dispatch('click');
      assert.equal(cmds.at(-1).type, 'chatSend');
      assert.equal(cmds.at(-1).message, '/pat');

      pop.handleEvent({ type: 'start', sessionId: 'sess-1', requestId: 'r1' });
      pop.handleEvent({ type: 'delta', sessionId: 'sess-1', requestId: 'r1', text: '呼噜噜' });
      pop.handleEvent({ type: 'done', sessionId: 'sess-1', requestId: 'r1', text: '呼噜噜充电完成', mood: 'pat' });

      // Send a second turn and ensure prior turn is retained
      pop.sendMessage('继续陪我写');
      pop.handleEvent({ type: 'start', sessionId: 'sess-1', requestId: 'r2' });
      pop.handleEvent({ type: 'done', sessionId: 'sess-1', requestId: 'r2', text: '一直在旁边呢', mood: 'happy' });
      assert.ok(pop.getMessages().some((m) => m.text === '/pat'));
      assert.ok(pop.getMessages().some((m) => m.text === '呼噜噜充电完成'));
      assert.ok(pop.getMessages().some((m) => m.text === '一直在旁边呢'));

      // Slash menu Esc closes slash menu first, second Esc closes popover
      const input = pop.el.querySelector('.gp-chat-input');
      input.value = '/';
      input.dispatch('input');
      const esc1 = pop.el.dispatch('keydown', { key: 'Escape', isComposing: false });
      assert.equal(esc1.defaultPrevented, true);
      assert.equal(pop.isOpen(), true);
      pop.el.dispatch('keydown', { key: 'Escape', isComposing: false });
      assert.equal(pop.isOpen(), false);

      // Alt+G toggles open/close
      stub.win.dispatch('keydown', { altKey: true, key: 'g', code: 'KeyG' });
      assert.equal(pop.isOpen(), true);

      // Unpinned closes on outside mousedown
      stub.doc.dispatch('mousedown', { target: stub.makeEl('div') });
      assert.equal(pop.isOpen(), false);

      // Pinned blocks outside mousedown
      pop.open();
      pop.el.querySelector('.gp-chat-pin').dispatch('click');
      assert.equal(pop.isPinned(), true);
      stub.doc.dispatch('mousedown', { target: stub.makeEl('div') });
      assert.equal(pop.isOpen(), true);

      // Clear / reset empties thread
      pop.el.querySelector('.gp-chat-clear').dispatch('click');
      assert.equal(cmds.at(-1).type, 'chatReset');
      pop.handleEvent({ type: 'chatHistory', sessionId: 'sess-2', messages: [], reset: true });
      assert.equal(pop.getMessages().length, 0);
      assert.equal(pop.getSessionId(), 'sess-2');

      pop.destroy();
    } finally {
      globalThis.document = prevDoc;
      globalThis.window = prevWin;
      globalThis.localStorage = prevLs;
    }
  });
});

describe('chat-popover source invariants', () => {
  it('uses no system emoji icons and wires quickChatPill in hub and settings-panel', () => {
    const popSrc = fs.readFileSync(path.resolve(process.cwd(), 'ui/src/composer/chat-popover.js'), 'utf8');
    const settingsSrc = fs.readFileSync(path.resolve(process.cwd(), 'ui/src/composer/settings-panel.js'), 'utf8');
    const hubSrc = fs.readFileSync(path.resolve(process.cwd(), 'hub/state-hub.mjs'), 'utf8');

    assert.doesNotMatch(popSrc, /点我聊聊近况/);
    assert.doesNotMatch(popSrc, /\p{Extended_Pictographic}/u);
    assert.match(settingsSrc, /quickChatPill/);
    assert.match(settingsSrc, /data-gps-quickchat-toggle/);
    assert.match(hubSrc, /quickChatPill/);
    assert.match(hubSrc, /cmd\.type === 'chatHistory'/);
    assert.match(hubSrc, /cmd\.type === 'chatReset'/);
  });
});
