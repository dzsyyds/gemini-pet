import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  detectWebhookProvider,
  buildWebhookRequest,
  sendWebhookMessage,
} from '../hub/webhook.mjs';

function assertAsciiHeaders(headers) {
  for (const [k, v] of Object.entries(headers || {})) {
    assert.match(k, /^[\x20-\x7E]*$/, `header name must be ASCII: ${k}`);
    assert.match(String(v), /^[\x20-\x7E]*$/, `header value must be ASCII for ${k}: ${v}`);
  }
}

describe('multi-platform away webhook helper', () => {
  it('detects supported webhook providers accurately', () => {
    assert.equal(detectWebhookProvider('https://open.feishu.cn/open-apis/bot/v2/hook/abc'), 'feishu');
    assert.equal(detectWebhookProvider('https://open.larksuite.com/open-apis/bot/v2/hook/abc'), 'feishu');
    assert.equal(detectWebhookProvider('https://oapi.dingtalk.com/robot/send?access_token=xyz'), 'dingtalk');
    assert.equal(detectWebhookProvider('https://api.telegram.org/bot123:abc/sendMessage?chat_id=99'), 'telegram');
    assert.equal(detectWebhookProvider('https://api.day.app/mykey/'), 'bark');
    assert.equal(detectWebhookProvider('https://bark.example.com/push'), 'bark');
    assert.equal(detectWebhookProvider('https://ntfy.sh/mytopic'), 'ntfy');
    assert.equal(detectWebhookProvider('https://ntfy.internal.local/alerts'), 'ntfy');
    assert.equal(detectWebhookProvider('https://hooks.example.com/event'), 'generic');
  });

  it('builds valid payloads with strictly ASCII-only headers even for Chinese text', () => {
    const sample = { title: '模型额度告急', body: 'Gemini 5h 剩余 4%', eventType: 'quota_alert' };

    const feishu = buildWebhookRequest('https://open.feishu.cn/open-apis/bot/v2/hook/abc', sample);
    assert.equal(feishu.provider, 'feishu');
    assertAsciiHeaders(feishu.headers);
    assert.equal(JSON.parse(feishu.body).msg_type, 'text');
    assert.ok(JSON.parse(feishu.body).content.text.includes('模型额度告急'));

    const dingtalk = buildWebhookRequest('https://oapi.dingtalk.com/robot/send?access_token=xyz', sample);
    assert.equal(dingtalk.provider, 'dingtalk');
    assertAsciiHeaders(dingtalk.headers);
    assert.equal(JSON.parse(dingtalk.body).msgtype, 'text');

    const tg = buildWebhookRequest('https://api.telegram.org/bot123:abc/sendMessage?chat_id=42', sample);
    assert.equal(tg.provider, 'telegram');
    assertAsciiHeaders(tg.headers);
    assert.equal(JSON.parse(tg.body).chat_id, '42');
    assert.ok(JSON.parse(tg.body).text.includes('Gemini 5h'));

    const bark = buildWebhookRequest('https://api.day.app/mykey/', sample);
    assert.equal(bark.provider, 'bark');
    assertAsciiHeaders(bark.headers);
    assert.equal(JSON.parse(bark.body).title, '模型额度告急');
    assert.equal(JSON.parse(bark.body).group, 'gemini-pet');

    const ntfy = buildWebhookRequest('https://ntfy.sh/mytopic', sample);
    assert.equal(ntfy.provider, 'ntfy');
    assertAsciiHeaders(ntfy.headers);
    assert.equal(ntfy.headers.Title, 'gemini-pet');
    assert.ok(ntfy.body.includes('模型额度告急'));

    const generic = buildWebhookRequest('https://hooks.example.com/event', sample);
    assert.equal(generic.provider, 'generic');
    assertAsciiHeaders(generic.headers);
    assert.equal(JSON.parse(generic.body).eventType, 'quota_alert');
    assert.equal(JSON.parse(generic.body).source, 'gemini-pet');

    assert.throws(() => buildWebhookRequest('ftp://example.com/hook', sample));
    assert.throws(() => buildWebhookRequest('not-a-url', sample));
  });

  it('sends webhook messages safely and returns structured ok/error results', async () => {
    const okRes = await sendWebhookMessage(
      'https://hooks.example.com/ok',
      { title: '测试', body: '已连通' },
      { fetchImpl: async () => ({ ok: true, status: 200, text: async () => 'ok' }) },
    );
    assert.deepEqual(okRes, { ok: true, status: 200, provider: 'generic' });

    const httpFail = await sendWebhookMessage(
      'https://api.day.app/badkey/',
      { title: '测试', body: '失败' },
      { fetchImpl: async () => ({ ok: false, status: 403, text: async () => 'forbidden' }) },
    );
    assert.equal(httpFail.ok, false);
    assert.equal(httpFail.status, 403);
    assert.equal(httpFail.provider, 'bark');
    assert.ok(httpFail.error.includes('403'));

    const invalid = await sendWebhookMessage('javascript:alert(1)', { title: 'x' });
    assert.equal(invalid.ok, false);
    assert.equal(invalid.status, 0);
  });
});
