/**
 * hub/webhook.mjs — Multi-platform Away Webhook Formatter & Sender
 *
 * Supports Feishu/Lark, DingTalk, Telegram, Bark, ntfy, and generic JSON webhooks.
 * All HTTP headers are strictly ASCII-safe to comply with Node undici / ByteString rules.
 */

import dns from 'node:dns/promises';
import net from 'node:net';
import { proxyFetch, resolveProxyUrl } from './proxy-fetch.mjs';

export const WEBHOOK_TEMPLATES = {
  bark: 'https://api.day.app/<YOUR_KEY>/',
  ntfy: 'https://ntfy.sh/<YOUR_TOPIC>',
  feishu: 'https://open.feishu.cn/open-apis/bot/v2/hook/<YOUR_TOKEN>',
  dingtalk: 'https://oapi.dingtalk.com/robot/send?access_token=<YOUR_TOKEN>',
  telegram: 'https://api.telegram.org/bot<BOT_TOKEN>/sendMessage?chat_id=<CHAT_ID>',
};

function asciiHeaderValue(value, fallback = 'gemini-pet') {
  const cleaned = String(value || '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || fallback;
}

export function detectWebhookProvider(rawUrl = '') {
  const s = String(rawUrl || '').trim();
  if (!s) return 'generic';
  let u;
  try {
    u = new URL(s);
  } catch {
    return 'generic';
  }
  const host = u.hostname.toLowerCase();
  const pathname = u.pathname.toLowerCase();
  if (host.includes('feishu.cn') || host.includes('larksuite.com')) return 'feishu';
  if (host.includes('oapi.dingtalk.com') || host.endsWith('.dingtalk.com')) return 'dingtalk';
  if (host === 'api.telegram.org' || host.endsWith('.telegram.org')) return 'telegram';
  if (host === 'api.day.app' || host.endsWith('.day.app') || pathname === '/push' || pathname.endsWith('/push')) {
    return 'bark';
  }
  if (host === 'ntfy.sh' || host.startsWith('ntfy.')) return 'ntfy';
  return 'generic';
}

function normalizeIpLiteral(rawIp = '') {
  let ip = String(rawIp || '').trim().toLowerCase();
  if (ip.startsWith('[') && ip.endsWith(']')) ip = ip.slice(1, -1);
  const zoneIdx = ip.indexOf('%');
  if (zoneIdx >= 0) ip = ip.slice(0, zoneIdx);
  return ip;
}

function isBlockedIpv4(ip) {
  const parts = ip.split('.').map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a >= 224) return true;
  return false;
}

function extractMappedIpv4(ip) {
  const dotted = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip);
  if (dotted) return dotted[1];
  const hex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i.exec(ip);
  if (hex) {
    const hi = parseInt(hex[1], 16);
    const lo = parseInt(hex[2], 16);
    return `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
  }
  return '';
}

export function isBlockedIpAddress(rawIp = '') {
  const ip = normalizeIpLiteral(rawIp);
  if (!ip) return true;
  const ver = net.isIP(ip);
  if (ver === 4) return isBlockedIpv4(ip);
  if (ver === 6) {
    const mapped = extractMappedIpv4(ip);
    if (mapped) return isBlockedIpv4(mapped);
    if (ip === '::' || ip === '0:0:0:0:0:0:0:0') return true;
    if (ip === '::1' || ip === '0:0:0:0:0:0:0:1') return true;
    const firstHextet = ip.split(':')[0] || '0';
    const v = parseInt(firstHextet, 16);
    if (Number.isFinite(v)) {
      if ((v & 0xfe00) === 0xfc00) return true; // fc00::/7
      if ((v & 0xffc0) === 0xfe80) return true; // fe80::/10
      if ((v & 0xff00) === 0xff00) return true; // ff00::/8
    }
    return false;
  }
  return false;
}

export function isBlockedWebhookHostname(rawHost = '') {
  const host = normalizeIpLiteral(rawHost).replace(/\.+$/, '');
  if (!host) return true;
  if (net.isIP(host)) return isBlockedIpAddress(host);
  if (
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    return true;
  }
  if (!host.includes('.')) return true;
  return false;
}

export function isSafeWebhookUrl(rawUrl = '') {
  const urlStr = String(rawUrl || '').trim();
  if (!urlStr || !/^https?:\/\//i.test(urlStr)) return false;
  let parsed;
  try {
    parsed = new URL(urlStr);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password) return false;
  if (isBlockedWebhookHostname(parsed.hostname)) return false;
  return true;
}

export function buildWebhookRequest(rawUrl, { title = 'gemini-pet', body = '', eventType = 'info' } = {}) {
  const urlStr = String(rawUrl || '').trim();
  if (!urlStr || !/^https?:\/\//i.test(urlStr)) {
    throw new Error('Webhook URL 必须以 http:// 或 https:// 开头');
  }
  let parsed;
  try {
    parsed = new URL(urlStr);
  } catch {
    throw new Error('Webhook URL 格式无效');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Webhook URL 仅支持 http/https 协议');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Webhook URL 不允许包含用户名或密码');
  }
  if (isBlockedWebhookHostname(parsed.hostname)) {
    throw new Error('Webhook URL 不允许指向本机、内网或元数据地址');
  }

  const provider = detectWebhookProvider(urlStr);
  const safeTitle = String(title || 'gemini-pet').trim();
  const safeBody = String(body || '').trim();
  const combinedText = [safeTitle, safeBody].filter(Boolean).join('\n') || 'gemini-pet';

  if (provider === 'feishu') {
    return {
      url: urlStr,
      provider,
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        msg_type: 'text',
        content: { text: combinedText },
      }),
    };
  }

  if (provider === 'dingtalk') {
    return {
      url: urlStr,
      provider,
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        msgtype: 'text',
        text: { content: combinedText },
      }),
    };
  }

  if (provider === 'telegram') {
    const payload = { text: combinedText };
    const chatId = parsed.searchParams.get('chat_id');
    if (chatId) payload.chat_id = chatId;
    return {
      url: urlStr,
      provider,
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    };
  }

  if (provider === 'bark') {
    return {
      url: urlStr,
      provider,
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        title: safeTitle,
        body: safeBody,
        group: 'gemini-pet',
      }),
    };
  }

  if (provider === 'ntfy') {
    return {
      url: urlStr,
      provider,
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        Title: asciiHeaderValue(safeTitle, 'gemini-pet'),
      },
      body: combinedText,
    };
  }

  return {
    url: urlStr,
    provider: 'generic',
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      title: safeTitle,
      body: safeBody,
      eventType: String(eventType || 'info'),
      source: 'gemini-pet',
      ts: Date.now(),
    }),
  };
}

export async function sendWebhookMessage(
  rawUrl,
  payload = {},
  { fetchImpl = proxyFetch, timeoutMs = 5000, lookupImpl = null, resolveProxyImpl = resolveProxyUrl } = {},
) {
  let req;
  try {
    req = buildWebhookRequest(rawUrl, payload);
  } catch (err) {
    return {
      ok: false,
      status: 0,
      provider: detectWebhookProvider(rawUrl),
      error: String(err?.message || err),
    };
  }

  const parsedTarget = new URL(req.url);
  const hostBare = normalizeIpLiteral(parsedTarget.hostname);
  const usingProxy = fetchImpl === proxyFetch && Boolean(typeof resolveProxyImpl === 'function' ? resolveProxyImpl(req.url) : null);
  const shouldLookup = typeof lookupImpl === 'function' || (fetchImpl === proxyFetch && !net.isIP(hostBare) && !usingProxy);
  if (shouldLookup) {
    try {
      const resolver = lookupImpl || dns.lookup;
      const addrs = await resolver(hostBare, { all: true });
      if (!Array.isArray(addrs) || addrs.length === 0) {
        return {
          ok: false,
          status: 0,
          provider: req.provider,
          error: 'Webhook 域名解析失败',
        };
      }
      if (addrs.some((a) => isBlockedIpAddress(a?.address || ''))) {
        return {
          ok: false,
          status: 0,
          provider: req.provider,
          error: 'Webhook URL 解析到受禁止的内网或本机地址',
        };
      }
    } catch {
      return {
        ok: false,
        status: 0,
        provider: req.provider,
        error: 'Webhook 域名解析失败',
      };
    }
  }

  try {
    const res = await fetchImpl(req.url, {
      method: req.method,
      headers: req.headers,
      body: req.body,
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
    });
    const status = Number(res?.status || 0);
    if (res?.ok) {
      return { ok: true, status, provider: req.provider };
    }
    return {
      ok: false,
      status,
      provider: req.provider,
      error: `HTTP ${status || 'error'}`,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      provider: req.provider,
      error: String(err?.message || err),
    };
  }
}
