import assert from 'node:assert/strict';
import test from 'node:test';
import { parseInquiry } from '@/lib/content/contact';

const brief = {
  name: '  Editor ',
  service: 'video-clipping',
  email: 'editor@example.org',
  language: 'Bahasa Indonesia',
  recording: 'https://example.org/episode',
  brief: 'An interview with a restaurant owner.',
};

test('validates contact fields and rejects unsafe links and headers', () => {
  const parsed = parseInquiry({ ...brief, recording: '' });
  assert.deepEqual(parsed.errors, {});
  assert.equal(parsed.data.name, 'Editor');
  const invalid = parseInquiry({
    name: '  ',
    email: 'm@example.org\nCc: a@example.org',
    recording: 'https://user:pw@example.org',
    language: 'unknown',
    brief: 'short',
  });
  assert.deepEqual(Object.keys(invalid.errors), [
    'name',
    'email',
    'service',
    'recording',
    'language',
    'brief',
  ]);
  for (const recording of [
    'http://example.org',
    'javascript:alert(1)',
    'https://example.org/' + 'x'.repeat(2048),
  ]) {
    assert(parseInquiry({ ...brief, recording }).errors.recording);
  }
});

test('accepts only valid same-origin requests, retries failures and deduplicates deliveries', async (t) => {
  process.env.INQUIRIES_ENABLED = 'true';
  process.env.INQUIRY_FROM = 'test@example.org';
  process.env.RESEND_API_KEY = 'mock';
  process.env.TRUSTED_IP_HEADER = 'x-test-ip';
  const { POST } = await import('@/app/api/inquiries/route');
  const post = (body: unknown, ip = '1', origin = 'https://www.orcacast.com') =>
    POST(
      new Request('http://localhost:3000/api/inquiries', {
        method: 'POST',
        headers: {
          host: 'www.orcacast.com',
          origin,
          'content-type': 'application/json',
          'x-test-ip': ip,
        },
        body: JSON.stringify(body),
      }),
    );
  let accepts = false;
  const mock = t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    assert.equal(url, 'https://api.resend.com/emails');
    const message = JSON.parse(String(init.body));
    assert.equal(message.reply_to, brief.email);
    assert.deepEqual(message.to, ['contact@orcacast.com']);
    assert.equal(message.html, undefined);
    const name = message.text.split('\n')[0].slice('Service: '.length);
    assert(['Video Clipping', 'AI Video Ads', 'AI UGC'].includes(name));
    assert.equal(message.subject, 'Orcacast quote request - ' + name);
    return accepts ? Response.json({ id: 'mock-id' }) : new Response(null, { status: 503 });
  });
  assert.equal((await post(brief, '1', 'https://wrong.example')).status, 403);
  assert.equal((await post({ website: 'bot' })).status, 400);
  assert.equal((await post('x'.repeat(17000))).status, 413);
  assert.equal((await post({ ...brief, email: 'bad' })).status, 400);
  assert.equal((await post({ ...brief, service: 'bogus' })).status, 400);
  assert.equal(mock.mock.callCount(), 0);
  assert.equal((await post(brief, '2')).status, 502);
  accepts = true;
  const results = await Promise.all([post(brief, '2'), post(brief, '2')]);
  for (const result of results) assert.deepEqual(await result.json(), { ok: true });
  assert.equal(mock.mock.callCount(), 2);
  for (let i = 0; i < 3; i++) assert.equal((await post(brief, '2')).status, 200);
  assert.equal((await post(brief, '2')).status, 429);
  assert.equal(mock.mock.callCount(), 2);
  for (const service of ['ai-video-ads', 'ai-ugc']) {
    assert.equal((await post({ ...brief, service }, '3')).status, 200);
  }
  assert.equal(mock.mock.callCount(), 4);
});
