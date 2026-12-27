import { createHash } from 'node:crypto';
import { parseInquiry, emailText, emailSubject } from '@/lib/content/contact';
import { mailEnabled } from '@/lib/studio';
import { contactEmail } from '@/lib/seo';

const limit = 16 * 1024;
const windowMs = 600_000;
const attempts = new Map<string, { count: number; end: number }>();
const requests = new Map<string, { delivery: Promise<boolean>; end: number }>();
const hash = (value: string) => createHash('sha256').update(value).digest('hex');
const fail = (status: number) => Response.json({ ok: false }, { status });

async function deliver(key: string, email: string, subject: string, text: string) {
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': key,
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM,
        to: [contactEmail],
        reply_to: email,
        subject,
        text,
      }),
    });
    return result.ok && Boolean((await result.json()).id);
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const origin = req.headers.get('origin');
  // Next can rewrite the internal request URL to localhost. Match the browser's
  // Host header instead, requiring HTTPS except on loopback during local tests.
  const host = req.headers.get('host') ?? new URL(req.url).host;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return fail(403);
  if (origin && origin !== 'https://' + host && !(local && origin === 'http://' + host))
    return fail(403);
  if (req.headers.get('content-type')?.split(';')[0] !== 'application/json') return fail(415);
  if (Number(req.headers.get('content-length')) > limit) return fail(413);
  const now = Date.now();
  for (const cache of [attempts, requests]) {
    for (const [id, record] of cache) if (record.end <= now) cache.delete(id);
  }
  // Only trust an address header explicitly set and overwritten by the hosting proxy.
  const header = process.env.TRUSTED_IP_HEADER;
  const address = hash((header && req.headers.get(header)) || 'shared');
  const bucket = attempts.get(address) ?? { count: 0, end: now + windowMs };
  if (attempts.size >= 5000 || ++bucket.count > (header ? 6 : 60)) return fail(429);
  attempts.set(address, bucket);

  let input: unknown;
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail(400);
    let size = 0;
    const parts = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return fail(413);
      }
      parts.push(value);
    }
    input = JSON.parse(Buffer.concat(parts).toString('utf8'));
  } catch {
    return fail(400);
  }
  if (
    !input ||
    typeof input !== 'object' ||
    Array.isArray(input) ||
    ('website' in input && input.website)
  )
    return fail(400);
  const { data, errors } = parseInquiry(input as Record<string, unknown>);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });
  if (!mailEnabled) return fail(503);
  const text = emailText(data);
  const key = hash(text);
  let entry = requests.get(key);
  if (!entry) {
    if (requests.size >= 5000) return fail(429);
    entry = { delivery: deliver(key, data.email, emailSubject(data), text), end: now + windowMs };
    requests.set(key, entry);
  }
  if (!(await entry.delivery)) {
    // A concurrent retry may already have replaced this failed attempt.
    if (requests.get(key) === entry) requests.delete(key);
    return fail(502);
  }
  return Response.json({ ok: true });
}
