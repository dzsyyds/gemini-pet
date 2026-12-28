import { execFileSync } from 'node:child_process';
import http from 'node:http';
import https from 'node:https';
import { Readable } from 'node:stream';
import tls from 'node:tls';

const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);
const WIN_PROXY_CACHE_MS = 30000;
let cachedWinProxy = { checkedAt: 0, enabled: false, server: '' };

export function _resetWinProxyCacheForTests() {
  cachedWinProxy = { checkedAt: 0, enabled: false, server: '' };
}

function isLoopbackHost(hostname) {
  const h = String(hostname || '').trim().toLowerCase();
  return LOOPBACK_HOSTS.has(h) || h.endsWith('.localhost');
}

function matchesNoProxy(targetUrlObj, noProxyRaw) {
  const raw = String(noProxyRaw || '').trim();
  if (!raw) return false;
  const host = targetUrlObj.hostname.toLowerCase();
  const port = targetUrlObj.port || (targetUrlObj.protocol === 'https:' ? '443' : '80');
  for (const item of raw.split(',')) {
    const entry = item.trim().toLowerCase();
    if (!entry) continue;
    if (entry === '*') return true;
    const [patternHost, patternPort] = entry.split(':');
    if (patternPort && patternPort !== port) continue;
    const bare = patternHost.startsWith('.') ? patternHost.slice(1) : patternHost;
    if (!bare) continue;
    if (host === bare || host.endsWith('.' + bare)) return true;
  }
  return false;
}

export function parseWindowsProxyServer(rawServer, targetProtocol = 'https:') {
  const raw = String(rawServer || '').trim();
  if (!raw) return null;
  const protoKey = targetProtocol === 'http:' ? 'http' : 'https';
  let chosen = '';
  if (raw.includes('=')) {
    const map = {};
    for (const part of raw.split(';')) {
      const idx = part.indexOf('=');
      if (idx <= 0) continue;
      const k = part.slice(0, idx).trim().toLowerCase();
      const v = part.slice(idx + 1).trim();
      if (k && v) map[k] = v;
    }
    chosen = map[protoKey] || map.http || '';
  } else {
    chosen = raw;
  }
  if (!chosen) return null;
  const normalized = /^[a-z][a-z0-9+.-]*:\/\//i.test(chosen) ? chosen : `http://${chosen}`;
  try {
    const u = new URL(normalized);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    return u.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

function readWindowsSystemProxy() {
  const now = Date.now();
  if (now - cachedWinProxy.checkedAt < WIN_PROXY_CACHE_MS) {
    return cachedWinProxy;
  }
  let enabled = false;
  let server = '';
  try {
    const out = execFileSync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'],
      { encoding: 'utf8', timeout: 2000, windowsHide: true }
    );
    const enableMatch = out.match(/^\s*ProxyEnable\s+REG_\w+\s+(0x[0-9a-f]+|\d+)/mi);
    if (enableMatch) {
      const val = enableMatch[1];
      enabled = val.toLowerCase().startsWith('0x') ? parseInt(val, 16) !== 0 : Number(val) !== 0;
    }
    const serverMatch = out.match(/^\s*ProxyServer\s+REG_\w+\s+(.+)$/mi);
    if (serverMatch) {
      server = serverMatch[1].trim();
    }
  } catch {}
  cachedWinProxy = { checkedAt: now, enabled, server };
  return cachedWinProxy;
}

export function resolveProxyUrl(targetUrl, env = process.env, { platform = process.platform, readWinProxy = readWindowsSystemProxy } = {}) {
  let u;
  try {
    u = new URL(String(targetUrl));
  } catch {
    return null;
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
  if (isLoopbackHost(u.hostname)) return null;

  const noProxy = env?.NO_PROXY ?? env?.no_proxy ?? '';
  if (matchesNoProxy(u, noProxy)) return null;

  const envCandidates = u.protocol === 'https:'
    ? [env?.HTTPS_PROXY, env?.https_proxy, env?.ALL_PROXY, env?.all_proxy]
    : [env?.HTTP_PROXY, env?.http_proxy, env?.ALL_PROXY, env?.all_proxy];

  for (const cand of envCandidates) {
    const parsed = parseWindowsProxyServer(cand, u.protocol);
    if (parsed) return parsed;
  }

  if (platform === 'win32' && typeof readWinProxy === 'function') {
    const win = readWinProxy();
    if (win?.enabled && win?.server) {
      return parseWindowsProxyServer(win.server, u.protocol);
    }
  }

  return null;
}

function normalizeHeaders(headersInit) {
  const out = {};
  if (!headersInit) return out;
  if (typeof headersInit.forEach === 'function') {
    headersInit.forEach((v, k) => { out[k] = String(v); });
  } else if (Array.isArray(headersInit)) {
    for (const [k, v] of headersInit) {
      if (k != null && v != null) out[String(k)] = String(v);
    }
  } else if (typeof headersInit === 'object') {
    for (const [k, v] of Object.entries(headersInit)) {
      if (v != null) out[k] = String(v);
    }
  }
  return out;
}

function wrapHeaders(nodeHeaders) {
  const map = new Map();
  for (const [k, v] of Object.entries(nodeHeaders || {})) {
    if (v === undefined) continue;
    map.set(k.toLowerCase(), Array.isArray(v) ? v.join(', ') : String(v));
  }
  return {
    get(name) { return map.get(String(name || '').toLowerCase()) ?? null; },
    has(name) { return map.has(String(name || '').toLowerCase()); },
    entries() { return map.entries(); },
    forEach(cb, thisArg) {
      for (const [k, v] of map.entries()) cb.call(thisArg, v, k, this);
    },
    [Symbol.iterator]() { return map.entries(); },
  };
}

function toRequestBuffer(body) {
  if (body == null) return null;
  if (Buffer.isBuffer(body)) return body;
  if (typeof body === 'string') return Buffer.from(body, 'utf8');
  if (body instanceof Uint8Array) return Buffer.from(body);
  return Buffer.from(String(body), 'utf8');
}

function makeAbortError(signal) {
  if (signal?.reason instanceof Error) return signal.reason;
  const err = new Error(typeof signal?.reason === 'string' && signal.reason ? signal.reason : 'The operation was aborted');
  err.name = 'AbortError';
  return err;
}

function buildProxyAuthHeader(proxyUrlObj) {
  if (!proxyUrlObj.username && !proxyUrlObj.password) return null;
  const cred = `${decodeURIComponent(proxyUrlObj.username)}:${decodeURIComponent(proxyUrlObj.password)}`;
  return `Basic ${Buffer.from(cred, 'utf8').toString('base64')}`;
}

function wrapIncomingResponse(res) {
  const status = res.statusCode || 0;
  const statusText = res.statusMessage || '';
  const headers = wrapHeaders(res.headers);
  const body = Readable.toWeb(res);

  async function text() {
    const reader = body.getReader();
    const decoder = new TextDecoder('utf-8');
    let out = '';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      out += decoder.decode(value, { stream: true });
    }
    out += decoder.decode();
    return out;
  }

  async function json() {
    return JSON.parse(await text());
  }

  return {
    ok: status >= 200 && status < 300,
    status,
    statusText,
    headers,
    body,
    text,
    json,
  };
}

export async function proxyFetch(url, init = {}, env = process.env) {
  const proxyUrl = resolveProxyUrl(url, env);
  if (!proxyUrl) {
    return fetch(url, init);
  }

  const target = new URL(String(url));
  const proxy = new URL(proxyUrl);
  const signal = init?.signal || null;
  if (signal?.aborted) {
    throw makeAbortError(signal);
  }

  const method = String(init?.method || 'GET').toUpperCase();
  const headers = normalizeHeaders(init?.headers);
  const bodyBuf = toRequestBuffer(init?.body);
  if (bodyBuf && !Object.keys(headers).some((k) => k.toLowerCase() === 'content-length')) {
    headers['Content-Length'] = String(bodyBuf.byteLength);
  }

  const proxyPort = Number(proxy.port || (proxy.protocol === 'https:' ? 443 : 80));
  const proxyTransport = proxy.protocol === 'https:' ? https : http;
  const proxyAuth = buildProxyAuthHeader(proxy);

  return await new Promise((resolve, reject) => {
    let settled = false;
    let activeReq = null;
    let activeSocket = null;

    const cleanup = () => {
      if (signal) signal.removeEventListener('abort', onAbort);
    };

    const fail = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (activeReq) {
        try { activeReq.destroy(); } catch {}
      }
      if (activeSocket) {
        try { activeSocket.destroy(); } catch {}
      }
      reject(err);
    };

    const onAbort = () => fail(makeAbortError(signal));
    if (signal) signal.addEventListener('abort', onAbort, { once: true });

    const dispatchDirectOverSocket = (socket) => {
      const targetPort = Number(target.port || (target.protocol === 'https:' ? 443 : 80));
      const reqOptions = {
        method,
        hostname: target.hostname,
        port: targetPort,
        path: `${target.pathname}${target.search}`,
        headers,
        agent: false,
      };
      if (socket) {
        const tlsSocket = tls.connect({
          socket,
          servername: target.hostname,
        });
        activeSocket = tlsSocket;
        tlsSocket.on('error', fail);
        reqOptions.createConnection = () => tlsSocket;
      }
      const mod = target.protocol === 'https:' ? https : http;
      const req = mod.request(reqOptions, (res) => {
        if (settled) {
          res.resume();
          return;
        }
        if (init?.redirect === 'error' && res.statusCode >= 300 && res.statusCode < 400) {
          res.resume();
          fail(new Error('redirect_blocked'));
          return;
        }
        settled = true;
        cleanup();
        res.on('error', () => {});
        resolve(wrapIncomingResponse(res));
      });
      activeReq = req;
      req.on('error', fail);
      if (bodyBuf) req.end(bodyBuf);
      else req.end();
    };

    if (target.protocol === 'https:') {
      const targetPort = Number(target.port || 443);
      const connectHeaders = {
        Host: `${target.hostname}:${targetPort}`,
      };
      if (proxyAuth) connectHeaders['Proxy-Authorization'] = proxyAuth;
      const connectReq = proxyTransport.request({
        method: 'CONNECT',
        hostname: proxy.hostname,
        port: proxyPort,
        path: `${target.hostname}:${targetPort}`,
        headers: connectHeaders,
      });
      activeReq = connectReq;
      connectReq.on('connect', (res, socket, head) => {
        activeSocket = socket;
        if (signal?.aborted) {
          socket.destroy();
          fail(makeAbortError(signal));
          return;
        }
        if (res.statusCode !== 200) {
          socket.destroy();
          fail(new Error(`proxy_connect_${res.statusCode || 0}`));
          return;
        }
        if (head && head.length) socket.unshift(head);
        dispatchDirectOverSocket(socket);
      });
      connectReq.on('error', fail);
      connectReq.end();
    } else {
      const fwdHeaders = { ...headers, Host: target.host };
      if (proxyAuth) fwdHeaders['Proxy-Authorization'] = proxyAuth;
      const req = proxyTransport.request({
        method,
        hostname: proxy.hostname,
        port: proxyPort,
        path: target.href,
        headers: fwdHeaders,
      }, (res) => {
        if (settled) {
          res.resume();
          return;
        }
        if (init?.redirect === 'error' && res.statusCode >= 300 && res.statusCode < 400) {
          res.resume();
          fail(new Error('redirect_blocked'));
          return;
        }
        settled = true;
        cleanup();
        res.on('error', () => {});
        resolve(wrapIncomingResponse(res));
      });
      activeReq = req;
      req.on('error', fail);
      if (bodyBuf) req.end(bodyBuf);
      else req.end();
    }
  });
}
