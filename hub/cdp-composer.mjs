import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPOSER_VERSION } from '../ui/src/composer/version.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(__dirname, '..');
const COMPACT_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini_compact');
const FULL_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'gemini');
const SKINS_DIR = path.join(PLUGIN_ROOT, 'assets', 'sprites', 'skins');
const COMPOSER_BUNDLE_PATH = path.join(PLUGIN_ROOT, 'ui', 'composer-bundle.js');

export { COMPOSER_VERSION };

const NEEDED_SPRITES = [
  'idle.webp',
  'hum.webp',
  'sleeping.webp',
  'thinking.webp',
  'reading.webp',
  'writing.webp',
  'typing-bongo.webp',
  'vision-peek.webp',
  'approval-wave.webp',
  'pomodoro-tea.webp',
  'celebrate-confetti.webp',
  'running.webp',
  'searching.webp',
  'delegating.webp',
  'happy.webp',
  'proud.webp',
  'asking.webp',
  'oops.webp',
  'pat.webp',
  'float.webp',
  'rig-body.webp',
  'rig-body-squint.webp',
  'rig-leg-l.webp',
  'rig-leg-r.webp',
  'rig-tail.webp',
  'dangle-1.webp',
  'dangle-2.webp',
  'surprised.webp',
  'dizzy.webp',
  'redhot.webp',
  'coaxed.webp',
  'forgiven.webp',
  'puffed.webp',
  'sulk.webp',
  'yawn.webp',
  'idle-2.webp',
  'idle-3.webp',
  'stretch.webp',
  'drink.webp',
  'listening.webp',
  'loaf.webp',
  'tired.webp',
  'chibi/f0.webp',
  'chibi/f1.webp',
  'chibi/f2.webp',
  'chibi/f4.webp',
  'chibi/f7.webp',
  'chibi/f8.webp',
  'chibi/f10.webp',
  'chibi/f11.webp',
  'chibi/f13.webp',
  'chibi/f15.webp',
  'chibi/f16.webp',
  'chibi/f17.webp',
  'chibi/f18.webp',
  'chibi/f19.webp',
];

function loadSpriteDataMap() {
  const map = {};
  for (const rel of NEEDED_SPRITES) {
    const p1 = path.join(COMPACT_DIR, rel);
    const p2 = path.join(FULL_DIR, rel);
    const src = fs.existsSync(p1) ? p1 : fs.existsSync(p2) ? p2 : null;
    if (src) {
      map[rel] = 'data:image/webp;base64,' + fs.readFileSync(src).toString('base64');
    }
  }
  try {
    if (fs.existsSync(SKINS_DIR)) {
      for (const skinId of fs.readdirSync(SKINS_DIR)) {
        const sdir = path.join(SKINS_DIR, skinId);
        if (!fs.statSync(sdir).isDirectory()) continue;
        for (const fn of fs.readdirSync(sdir)) {
          if (fn.endsWith('.webp')) {
            map['skins/' + skinId + '/' + fn] = 'data:image/webp;base64,' + fs.readFileSync(path.join(sdir, fn)).toString('base64');
          }
        }
      }
    }
  } catch {}
  try {
    const mavatarDir = path.join(PLUGIN_ROOT, 'assets', 'mavatar');
    if (fs.existsSync(mavatarDir)) {
      for (const skinId of ['default', 'sakura', 'cyber', 'moonlight']) {
        for (const suffix of ['', '-grab-nape']) {
          const mp = path.join(mavatarDir, skinId + suffix + '.mavatar');
          if (fs.existsSync(mp)) {
            map['__mavatar/' + skinId + suffix] = fs.readFileSync(mp).toString('base64');
          }
        }
      }
    }
  } catch {}
  return map;
}

function getPortFilePath() {
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
    return path.join(appData, 'Antigravity', 'DevToolsActivePort');
  }
  if (process.platform === 'darwin') {
    return path.join(os.homedir(), 'Library', 'Application Support', 'Antigravity', 'DevToolsActivePort');
  }
  const cfg = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
  return path.join(cfg, 'Antigravity', 'DevToolsActivePort');
}

function readDevToolsPort() {
  try {
    const p = getPortFilePath();
    if (!fs.existsSync(p)) return 0;
    const first = fs.readFileSync(p, 'utf8').split(/\r?\n/)[0]?.trim();
    const port = Number(first);
    return Number.isInteger(port) && port > 0 && port < 65536 ? port : 0;
  } catch {
    return 0;
  }
}

export function isEligibleTarget(target) {
  if (!target || target.type !== 'page' || !target.webSocketDebuggerUrl) return false;
  const url = String(target.url || '').trim();
  const title = String(target.title || '').trim();
  if (!url) return false;
  const lowUrl = url.toLowerCase();
  if (
    lowUrl.startsWith('devtools://') ||
    lowUrl.startsWith('data:') ||
    lowUrl.startsWith('about:') ||
    lowUrl.startsWith('chrome:') ||
    lowUrl.startsWith('chrome-extension:') ||
    lowUrl.startsWith('edge:') ||
    lowUrl.startsWith('blob:') ||
    lowUrl.startsWith('plugin:')
  ) {
    return false;
  }
  if (/^(?:untitled|launchpad)$/i.test(title) || /\/launchpad(?:\.html)?(?:[?#]|$)/i.test(lowUrl)) return false;
  if (lowUrl.startsWith('vscode-file://') || lowUrl.startsWith('app://')) return true;
  if (lowUrl.startsWith('file://')) return /workbench|antigravity/i.test(lowUrl) || /\bantigravity\b/i.test(title);
  const m = /^(https?):\/\/(127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(\/[^?#]*)?(?:[?#]|$)/i.exec(url);
  if (!m) return false;
  const pathname = (m[3] || '/').toLowerCase();
  if (/^\/(?:viewer(?:\/|$)|sandbox(?:\/|$)|stream(?:\/|$)|api(?:\/|$))/.test(pathname)) return false;
  return /^(?:.* - )?Antigravity$/i.test(title);
}

function loadComposerBundle() {
  if (!fs.existsSync(COMPOSER_BUNDLE_PATH)) {
    throw new Error('ui/composer-bundle.js missing; run `npm run build` first');
  }
  return fs.readFileSync(COMPOSER_BUNDLE_PATH, 'utf8');
}

function buildInjectScript(bundleCode, spritesMap, initialState) {
  const spritesJson = JSON.stringify(spritesMap);
  const stateJson = JSON.stringify(initialState);
  return `(() => {
  try {
    if (window.__geminiComposerPet && window.__geminiComposerPet.version === ${JSON.stringify(COMPOSER_VERSION)}) {
      window.__geminiComposerPet.setState(${stateJson});
      return 'already-mounted';
    }
    window.__GP_BOOT_SPRITES__ = ${spritesJson};
    window.__GP_BOOT_STATE__ = ${stateJson};
    ${bundleCode}
    const res = window.__GP_BOOT_RESULT__ || 'mounted';
    delete window.__GP_BOOT_SPRITES__;
    delete window.__GP_BOOT_STATE__;
    delete window.__GP_BOOT_RESULT__;
    return res;
  } catch (err) {
    return 'err:' + String(err && err.stack ? err.stack : err);
  }
})()`;
}

class CdpClient {
  constructor(wsUrl, onCommand, onClose) {
    this.wsUrl = wsUrl;
    this.onCommand = onCommand;
    this.onClose = onClose;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.ready = false;
  }

  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        try { ws.close(); } catch {}
        reject(new Error('ws timeout'));
      }, 3000);

      ws.addEventListener('open', async () => {
        clearTimeout(timer);
        try {
          await this.send('Runtime.enable');
          await this.send('Runtime.addBinding', { name: '__geminiPetCmd' });
          this.ready = true;
          resolve();
        } catch (e) {
          reject(e);
        }
      });

      ws.addEventListener('message', (ev) => {
        let msg;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        if (msg.id && this.pending.has(msg.id)) {
          const { res, rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || 'cdp error'));
          else res(msg.result);
        } else if (msg.method === 'Runtime.bindingCalled' && msg.params?.name === '__geminiPetCmd') {
          try {
            const payload = JSON.parse(msg.params.payload || '{}');
            this.onCommand(payload);
          } catch {}
        }
      });

      ws.addEventListener('close', () => {
        this.ready = false;
        for (const { rej } of this.pending.values()) rej(new Error('closed'));
        this.pending.clear();
        this.onClose();
      });

      ws.addEventListener('error', () => {
        clearTimeout(timer);
      });
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      if (!this.ws || this.ws.readyState !== 1) return reject(new Error('not open'));
      const id = this.nextId++;
      this.pending.set(id, { res: resolve, rej: reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  evaluate(expression, { awaitPromise = false } = {}) {
    if (!this.ready) return Promise.resolve(null);
    return this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }).catch(() => null);
  }
}

export function createComposerBridge({ getSnapshot, onCommand, onTargetsUpdate }) {
  const spritesMap = loadSpriteDataMap();
  /** @type {Map<string, CdpClient>} */
  const clients = new Map();
  /** @type {Map<string, any>} */
  const clientMeta = new Map();
  let scanning = false;

  function getTargetsMeta() {
    return Array.from(clientMeta.values());
  }

  function handleClientCommand(targetId, targetMeta, payload) {
    if (payload && payload.type === 'pageTelemetry') {
      const prev = clientMeta.get(targetId) || targetMeta || { targetId };
      clientMeta.set(targetId, {
        ...prev,
        targetId,
        title: String(payload.title || prev.title || ''),
        hasFocus: Boolean(payload.hasFocus),
        activeConversationId: String(payload.activeConversationId || ''),
        sidebarConversationIds: Array.isArray(payload.sidebarConversationIds) ? payload.sidebarConversationIds : [],
        visibleApproval: payload.visibleApproval || { found: false, unique: false },
        visiblePlan: payload.visiblePlan || { found: false, unique: false },
        sidebarPendingCount: Number(payload.sidebarPendingCount || 0),
        updatedAt: Date.now(),
      });
      try { onTargetsUpdate?.(getTargetsMeta()); } catch {}
      return;
    }
    onCommand?.(payload);
  }

  async function syncTargets() {
    if (scanning) return;
    scanning = true;
    try {
      const port = readDevToolsPort();
      if (!port) return;
      const res = await fetch(`http://127.0.0.1:${port}/json/list`, {
        signal: AbortSignal.timeout(1500),
      }).catch(() => null);
      if (!res || !res.ok) return;
      const targets = await res.json();
      const eligible = targets.filter(isEligibleTarget);
      const aliveIds = new Set(eligible.map((t) => t.id));

      for (const [id, client] of clients.entries()) {
        if (!aliveIds.has(id)) {
          try { client.ws?.close(); } catch {}
          clients.delete(id);
          clientMeta.delete(id);
        }
      }

      const snap = getSnapshot();
      const bundleCode = loadComposerBundle();
      for (const target of eligible) {
        const baseMeta = {
          targetId: target.id,
          title: String(target.title || ''),
          url: String(target.url || ''),
          ...(clientMeta.get(target.id) || {}),
        };
        clientMeta.set(target.id, { ...baseMeta, targetId: target.id, title: String(target.title || '') });

        const existing = clients.get(target.id);
        if (!existing) {
          const client = new CdpClient(
            target.webSocketDebuggerUrl,
            (cmd) => handleClientCommand(target.id, baseMeta, cmd),
            () => {
              clients.delete(target.id);
              clientMeta.delete(target.id);
              try { onTargetsUpdate?.(getTargetsMeta()); } catch {}
            }
          );
          clients.set(target.id, client);
          try {
            await client.connect();
            await client.evaluate(buildInjectScript(bundleCode, spritesMap, snap));
          } catch {
            clients.delete(target.id);
            clientMeta.delete(target.id);
          }
        } else {
          const probe = await existing.evaluate('window.__geminiComposerPet?.version || 0');
          const ver = probe?.result?.value;
          if (ver !== COMPOSER_VERSION) {
            await existing.evaluate(buildInjectScript(bundleCode, spritesMap, snap));
          } else {
            const tel = await existing.evaluate('window.__geminiComposerPet?.getTelemetry?.()');
            const tv = tel?.result?.value;
            if (tv && typeof tv === 'object') {
              clientMeta.set(target.id, {
                ...clientMeta.get(target.id),
                targetId: target.id,
                title: String(tv.title || target.title || ''),
                hasFocus: Boolean(tv.hasFocus),
                activeConversationId: String(tv.activeConversationId || ''),
                sidebarConversationIds: Array.isArray(tv.sidebarConversationIds) ? tv.sidebarConversationIds : [],
                visibleApproval: tv.visibleApproval || { found: false, unique: false },
                visiblePlan: tv.visiblePlan || { found: false, unique: false },
                sidebarPendingCount: Number(tv.sidebarPendingCount || 0),
                updatedAt: Date.now(),
              });
            }
          }
        }
      }
      try { onTargetsUpdate?.(getTargetsMeta()); } catch {}
    } finally {
      scanning = false;
    }
  }

  function pushState(snapshot) {
    if (clients.size === 0) return;
    const expr = `window.__geminiComposerPet?.setState?.(${JSON.stringify(snapshot)})`;
    for (const client of clients.values()) {
      client.evaluate(expr);
    }
  }

  function pushChatEvent(payload) {
    if (clients.size === 0) return;
    const expr = `window.__geminiComposerPet?.onChatEvent?.(${JSON.stringify(payload)})`;
    for (const client of clients.values()) {
      client.evaluate(expr);
    }
  }

  async function bringTargetToFront(targetId) {
    const client = targetId ? clients.get(targetId) : clients.values().next().value;
    if (!client || !client.ready) return false;
    try {
      await client.send('Page.bringToFront');
      return true;
    } catch {
      return false;
    }
  }

  async function tryClickApproval(targetId, decision, kind = 'approval', opts = {}) {
    const client = targetId ? clients.get(targetId) : null;
    if (!client || !client.ready) return { clicked: false, reason: 'target_offline' };
    try {
      const actionOpts = {
        sessionId: String(opts?.sessionId || ''),
        replyText: String(opts?.replyText || ''),
        expectedSummary: String(opts?.expectedSummary || ''),
        expectedToolName: String(opts?.expectedToolName || ''),
        expectedCommand: String(opts?.expectedCommand || ''),
      };
      const res = await client.evaluate(
        `(async () => {
          const p = window.__geminiComposerPet;
          if (typeof p?.executeConfirmationAction === 'function') {
            return await p.executeConfirmationAction(${JSON.stringify(decision)}, ${JSON.stringify(kind)}, ${JSON.stringify(actionOpts)});
          }
          return p?.tryClickApproval?.(${JSON.stringify(decision)}, ${JSON.stringify(kind)}) || { clicked: false, reason: 'no_api' };
        })()`,
        { awaitPromise: true }
      );
      return res?.result?.value || { clicked: false, reason: 'no_result' };
    } catch {
      return { clicked: false, reason: 'eval_error' };
    }
  }

  async function focusTargetConfirmation(targetId, kind = 'plan_review', opts = {}) {
    const client = targetId ? clients.get(targetId) : clients.values().next().value;
    if (!client || !client.ready) return { brought: false, focused: false, mode: 'offline' };
    let brought = false;
    try {
      await client.send('Page.bringToFront');
      brought = true;
    } catch {}
    try {
      const focusOpts = { sessionId: String(opts?.sessionId || '') };
      const res = await client.evaluate(
        `window.__geminiComposerPet?.focusConfirmation?.(${JSON.stringify(kind)}, ${JSON.stringify(focusOpts)})`,
        { awaitPromise: true }
      );
      const val = res?.result?.value || {};
      return { brought, focused: Boolean(val.focused), mode: val.mode || 'none', label: val.label || '', switched: Boolean(val.switched) };
    } catch {
      return { brought, focused: false, mode: 'eval_error' };
    }
  }

  const timer = setInterval(syncTargets, 3000);
  syncTargets();

  return {
    pushState,
    pushChatEvent,
    bringTargetToFront,
    focusTargetConfirmation,
    tryClickApproval,
    getTargetsMeta,
    syncTargets,
    getStatus: () => ({ port: readDevToolsPort(), attachedPages: clients.size }),
    stop: () => clearInterval(timer),
  };
}
