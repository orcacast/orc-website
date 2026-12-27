import assert from 'node:assert/strict';
import test from 'node:test';

test('serves only approved samples, with seeking and revalidation', async () => {
  delete process.env.STUDIO_PREVIEW;
  process.env.APPROVED_SAMPLES = 'question, mug, unknown';
  const { visibleSlugs, live } = await import('@/lib/studio');
  const { GET } = await import('@/app/samples/[file]/route');
  const get = (file: string, headers: Record<string, string> = {}) =>
    GET(new Request('http://localhost/samples/' + file, { headers }), {
      params: Promise.resolve({ file }),
    });

  assert.equal(live, true);
  assert.deepEqual(visibleSlugs, ['question', 'mug']);
  for (const file of ['coffee.mp4', 'coffee-source.m4a', 'citrus.webp', 'mug.mp4', '../package.json'])
    assert.equal((await get(file)).status, 404, file);

  const full = await get('question.mp4');
  assert.equal(full.status, 200);
  assert.equal(full.headers.get('content-type'), 'video/mp4');
  const size = Number(full.headers.get('content-length'));
  const etag = full.headers.get('etag')!;

  const part = await get('question.mp4', { range: 'bytes=100-199' });
  assert.equal(part.status, 206);
  assert.equal(part.headers.get('content-range'), 'bytes 100-199/' + size);
  assert.equal((await part.arrayBuffer()).byteLength, 100);
  assert.equal((await get('question.mp4', { range: 'bytes=-50' })).headers.get('content-length'), '50');
  assert.equal((await get('question.mp4', { range: 'bytes=' + size + '-' })).status, 416);

  assert.equal((await get('question.mp4', { 'if-none-match': etag })).status, 304);
  assert.equal((await get('question.mp4', { range: 'bytes=0-9', 'if-range': '"old"' })).status, 200);
  assert.equal((await get('question.mp4', { range: 'bytes=0-9', 'if-range': etag })).status, 206);
});
