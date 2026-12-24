/**
 * hub/webhook.mjs — Multi-platform Away Webhook Formatter & Sender
 *
 * Supports Feishu/Lark, DingTalk, Telegram, Bark, ntfy, and generic JSON webhooks.
 * All HTTP headers are strictly ASCII-safe to comply with Node undici / ByteString rules.
 */

import { proxyFetch } from './proxy-fetch.mjs';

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
  { fetchImpl = proxyFetch, timeoutMs = 5000 } = {},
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

  try {
    const res = await fetchImpl(req.url, {
      method: req.method,
      headers: req.headers,
      body: req.body,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const status = Number(res?.status || 0);
    if (res?.ok) {
      return { ok: true, status, provider: req.provider };
    }
    let detail = '';
    try {
      const txt = await res.text();
      detail = String(txt || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    } catch {}
    return {
      ok: false,
      status,
      provider: req.provider,
      error: detail ? `HTTP ${status}: ${detail}` : `HTTP ${status || 'error'}`,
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
