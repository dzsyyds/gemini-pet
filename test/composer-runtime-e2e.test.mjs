import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import net from 'node:net';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const BUNDLE_PATH = path.join(PLUGIN_ROOT, 'ui', 'composer-bundle.js');

const EDGE_CANDIDATES = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findEdgePath() {
  for (const p of EDGE_CANDIDATES) {
    if (fs.existsSync(p)) return p;
  }
  return '';
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

// Distinct 1x1 PNG data URIs so idle vs grab-nape sprite switching is asserted unambiguously.
const IDLE_SPRITE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const GRAB_SPRITE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const OTHER_SPRITE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBwIAMCbHYQAAAABJRU5ErkJggg==';

function buildFixtureHtml() {
  const sprites = {
    'idle.webp': IDLE_SPRITE,
    'idle-2.webp': IDLE_SPRITE,
    'idle-3.webp': IDLE_SPRITE,
    'hum.webp': IDLE_SPRITE,
    'yawn.webp': IDLE_SPRITE,
    'grab-nape-squint.webp': GRAB_SPRITE,
    'grab-nape.webp': GRAB_SPRITE,
    'dangle-1.webp': GRAB_SPRITE,
    'writing.webp': OTHER_SPRITE,
    'oops.webp': OTHER_SPRITE,
    'asking.webp': OTHER_SPRITE,
    'loaf.webp': OTHER_SPRITE,
    'happy.webp': OTHER_SPRITE,
    'thinking.webp': OTHER_SPRITE,
    'pat.webp': OTHER_SPRITE,
    'dizzy.webp': OTHER_SPRITE,
    'redhot.webp': OTHER_SPRITE,
  };
  const initialState = {
    settings: {
      displayMode: 'both',
      skin: 'default',
      tonePreset: 'catgirl',
      quickChatPill: true,
      soundEnabled: false,
      alertSound: false,
      pixelProps: false,
      staticFocusMode: false,
      typingSync: true,
      compactNotify: true,
    },
    chatOnline: true,
    affinity: { label: 'Lv.5 灵魂伴侣' },
    tonePresets: [{ id: 'catgirl', label: '原版猫娘' }],
    main: { status: 'idle', actionText: '待机中', active: false },
    subagents: [],
    pendingConfirmations: [],
  };

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>Composer E2E Fixture</title>
<style>
  html, body { margin: 0; padding: 0; background: #141621; color: #eef0f8; }
  .host { margin: 220px auto 0; width: 640px; }
  .surface-composer-card { position: relative; width: 640px; height: 96px; border: 1px solid #333; border-radius: 12px; }
  textarea { width: 100%; height: 100%; background: transparent; color: inherit; border: 0; }
</style>
</head>
<body>
  <div class="host" data-testid="agent-input-box">
    <div class="surface-composer-card">
      <textarea placeholder="fixture"></textarea>
    </div>
  </div>
  <script>
    window.__recordedCmds = [];
    window.__geminiPetCmd = function(raw) {
      try { window.__recordedCmds.push(JSON.parse(raw)); } catch {}
    };
    window.__GP_BOOT_SPRITES__ = ${JSON.stringify(sprites)};
    window.__GP_BOOT_STATE__ = ${JSON.stringify(initialState)};
  </script>
  <script src="/composer-bundle.js"></script>
</body>
</html>`;
}

async function waitForCdpTarget(cdpPort, timeoutMs = 10000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const list = await fetch(`http://127.0.0.1:${cdpPort}/json/list`, {
        signal: AbortSignal.timeout(1000),
      }).then((r) => r.json());
      const page = Array.isArray(list)
        ? list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl && String(t.url || '').includes('127.0.0.1'))
        : null;
      if (page) return page;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for headless Edge CDP target on port ${cdpPort}`);
}

function createCdpSession(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  const exceptions = [];

  const ready = new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('CDP WebSocket connect timeout')), 5000);
    ws.addEventListener('open', () => { clearTimeout(t); resolve(); });
    ws.addEventListener('error', (err) => { clearTimeout(t); reject(new Error(err?.message || 'CDP WS error')); });
  });

  ws.addEventListener('message', (ev) => {
    let msg;
    try { msg = JSON.parse(String(ev.data)); } catch { return; }
    if (msg.method === 'Runtime.exceptionThrown') {
      const desc = msg.params?.exceptionDetails?.exception?.description || msg.params?.exceptionDetails?.text || 'exception';
      exceptions.push(String(desc));
      return;
    }
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message || 'CDP error'));
      else res(msg.result);
    }
  });

  async function send(method, params = {}) {
    await ready;
    const id = nextId++;
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, 6000);
      pending.set(id, {
        res: (v) => { clearTimeout(t); resolve(v); },
        rej: (e) => { clearTimeout(t); reject(e); },
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async function evalValue(expression, { awaitPromise = false } = {}) {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise });
    if (r?.exceptionDetails) {
      throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text || 'Eval exception');
    }
    return r?.result?.value;
  }

  function close() {
    try { ws.close(); } catch {}
  }

  return { ready, send, evalValue, exceptions, close };
}

function killEdgeProcess(child) {
  if (!child || !child.pid) return;
  try {
    if (process.platform === 'win32') {
      execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
    } else {
      child.kill('SIGKILL');
    }
  } catch {}
}

test('composer-bundle real headless-Edge E2E: boot, drag/drop recovery, state transitions, and Plan B chat popover', async (t) => {
  const edgePath = findEdgePath();
  if (!edgePath) {
    t.skip('msedge.exe not found');
    return;
  }
  assert.ok(fs.existsSync(BUNDLE_PATH), 'ui/composer-bundle.js must exist (run npm run build first)');

  const bundleJs = fs.readFileSync(BUNDLE_PATH, 'utf8');
  const html = buildFixtureHtml();
  const server = http.createServer((req, res) => {
    if (req.url === '/composer-bundle.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end(bundleJs);
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const httpAddr = server.address();
  const httpPort = typeof httpAddr === 'object' && httpAddr ? httpAddr.port : 0;

  const cdpPort = await getFreePort();
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'gp-e2e-'));
  const edge = spawn(
    edgePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${tmpProfile}`,
      '--window-size=1024,720',
      `http://127.0.0.1:${httpPort}/`,
    ],
    { windowsHide: true, stdio: 'ignore' }
  );

  let cdp = null;
  try {
    const target = await waitForCdpTarget(cdpPort, 12000);
    cdp = createCdpSession(target.webSocketDebuggerUrl);
    await cdp.send('Runtime.enable');

    // Wait for bundle execution & mount
    let mounted = null;
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline) {
      mounted = await cdp.evalValue('window.__GP_BOOT_RESULT__ || null');
      if (mounted) break;
      await new Promise((r) => setTimeout(r, 100));
    }

    // 1. Cold boot & initial render health
    const boot = await cdp.evalValue(`(() => {
      const dock = document.getElementById('ag-gemini-pet-dock');
      const img = dock?.querySelector('.gp-main > img');
      const dbg = window.__geminiComposerPet?.getDebugState?.() || null;
      return {
        bootResult: window.__GP_BOOT_RESULT__,
        dbg,
        right: dock?.style?.right || '',
        bottom: dock?.style?.bottom || '',
        imgSrc: img?.src || '',
      };
    })()`);
    assert.equal(boot.bootResult, 'mounted');
    assert.equal(boot.dbg.dockCount, 1);
    assert.ok(boot.dbg.renderCount >= 1, `expected renderCount >= 1, got ${boot.dbg.renderCount}`);
    assert.equal(boot.dbg.lastRenderError, null);
    assert.ok(boot.right !== '', 'dock.style.right must be populated');
    assert.ok(boot.bottom !== '', 'dock.style.bottom must be populated');
    assert.equal(boot.imgSrc, IDLE_SPRITE);

    // 2. Drag lift -> drop recovery (exact regression repro for frozen grab-nape)
    const dragMid = await cdp.evalValue(`(async () => {
      const main = document.querySelector('#ag-gemini-pet-dock .gp-main');
      const r = main.getBoundingClientRect();
      const sx = r.left + r.width / 2;
      const sy = r.top + r.height / 2;
      main.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, button: 0, buttons: 1, clientX: sx, clientY: sy }));
      for (const [dx, dy] of [[-16, -30], [-32, -60], [-48, -90]]) {
        window.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, cancelable: true, buttons: 1, clientX: sx + dx, clientY: sy + dy }));
      }
      const deadline = Date.now() + 1000;
      let img = main.querySelector('img');
      while (Date.now() < deadline && img?.src !== ${JSON.stringify(GRAB_SPRITE)}) {
        await new Promise((res) => setTimeout(res, 30));
        img = main.querySelector('img');
      }
      return {
        dbg: window.__geminiComposerPet.getDebugState(),
        hasDraggedClass: main.classList.contains('gp-dragged'),
        imgSrc: img?.src || '',
      };
    })()`, { awaitPromise: true });
    assert.equal(dragMid.dbg.dragging, true);
    assert.equal(dragMid.hasDraggedClass, true);
    assert.equal(dragMid.imgSrc, GRAB_SPRITE);

    const dragEnd = await cdp.evalValue(`(async () => {
      window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, button: 0, buttons: 0, clientX: 200, clientY: 120 }));
      await new Promise((res) => setTimeout(res, 600));
      const dock = document.getElementById('ag-gemini-pet-dock');
      const main = dock.querySelector('.gp-main');
      const img = main.querySelector('img');
      return {
        dbg: window.__geminiComposerPet.getDebugState(),
        hasDraggedClass: main.classList.contains('gp-dragged'),
        imgSrc: img?.src || '',
        right: dock.style.right,
        transform: dock.style.transform,
      };
    })()`, { awaitPromise: true });
    assert.equal(dragEnd.dbg.dragging, false);
    assert.equal(dragEnd.hasDraggedClass, false);
    assert.equal(dragEnd.dbg.lastRenderError, null);
    assert.equal(dragEnd.imgSrc, IDLE_SPRITE);
    assert.equal(dragEnd.right, Math.round(dragEnd.dbg.customRightPx) + 'px');
    assert.equal(dragEnd.transform, '');

    // 3. State machine transitions + setPose / playAction
    const trans = await cdp.evalValue(`(() => {
      const pet = window.__geminiComposerPet;
      const before = pet.getDebugState().renderCount;
      const base = window.__GP_BOOT_STATE__;
      for (const status of ['writing', 'error', 'waiting_approval', 'idle']) {
        pet.setState({ ...base, main: { status, actionText: status, active: status !== 'idle' } });
      }
      pet.setPose('loaf');
      pet.playAction('stand');
      const after = pet.getDebugState();
      return { before, after };
    })()`);
    assert.ok(trans.after.renderCount > trans.before, 'renderCount should increase across state transitions');
    assert.equal(trans.after.lastRenderError, null);

    // 4. Plan B micro-chat popover integration (Alt+G, chips, slash Esc precedence, waiting state)
    const chatRes = await cdp.evalValue(`(async () => {
      const pet = window.__geminiComposerPet;
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'g', altKey: true, bubbles: true, cancelable: true }));
      await new Promise((r) => setTimeout(r, 40));
      const pop = document.querySelector('#ag-gemini-pet-dock .gp-chat-pop');
      const openAfterAltG = pop.style.display !== 'none';
      const chipCount = pop.querySelectorAll('.gp-chat-chip').length;

      const input = pop.querySelector('.gp-chat-input');
      input.value = '/';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const slashCount = pop.querySelectorAll('.gp-slash-item').length;

      // First Escape closes slash menu while keeping popover open
      pop.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      const slashHiddenAfterEsc1 = pop.querySelector('.gp-slash-menu').style.display === 'none';
      const stillOpenAfterEsc1 = pop.style.display !== 'none';

      // Second Escape closes popover
      pop.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      const closedAfterEsc2 = pop.style.display === 'none';

      // Click FAB to re-open, click a chip to trigger waiting state (exercises isAiBusyNow + render!)
      const fab = document.querySelector('#ag-gemini-pet-dock .gp-chat-fab');
      fab.click();
      await new Promise((r) => setTimeout(r, 30));
      pop.querySelector('.gp-chat-chip').click();
      await new Promise((r) => setTimeout(r, 30));
      const sentCmds = window.__recordedCmds.filter((c) => c.type === 'chatSend').length;
      const errWhileWaiting = pet.getDebugState().lastRenderError;

      pet.onChatEvent({ type: 'done', text: '收到喵~', mood: 'happy' });
      await new Promise((r) => setTimeout(r, 30));
      const errAfterDone = pet.getDebugState().lastRenderError;

      return {
        openAfterAltG,
        chipCount,
        slashCount,
        slashHiddenAfterEsc1,
        stillOpenAfterEsc1,
        closedAfterEsc2,
        sentCmds,
        errWhileWaiting,
        errAfterDone,
      };
    })()`, { awaitPromise: true });

    assert.equal(chatRes.openAfterAltG, true);
    assert.equal(chatRes.chipCount, 4);
    assert.equal(chatRes.slashCount, 8);
    assert.equal(chatRes.slashHiddenAfterEsc1, true);
    assert.equal(chatRes.stillOpenAfterEsc1, true);
    assert.equal(chatRes.closedAfterEsc2, true);
    assert.equal(chatRes.sentCmds, 1);
    assert.equal(chatRes.errWhileWaiting, null);
    assert.equal(chatRes.errAfterDone, null);

    // 5. Zero uncaught exceptions in page runtime
    assert.deepEqual(cdp.exceptions, []);
  } finally {
    try { cdp?.close(); } catch {}
    killEdgeProcess(edge);
    try { server.close(); } catch {}
    try { fs.rmSync(tmpProfile, { recursive: true, force: true }); } catch {}
  }
});
