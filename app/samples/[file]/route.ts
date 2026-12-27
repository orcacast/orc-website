import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mediaFolder, sampleFiles } from '@/lib/studio';

const mime: Record<string, string> = {
  mp4: 'video/mp4',
  webp: 'image/webp',
  vtt: 'text/vtt; charset=utf-8',
  m4a: 'audio/mp4',
};

// Serve only the short, allowlisted demo files. A single byte range supports
// native seeking (including Safari) without exposing the original recordings.
export async function GET(req: Request, ctx: { params: Promise<{ file: string }> }) {
  const { file } = await ctx.params;
  if (!sampleFiles.has(file)) return new Response(null, { status: 404 });
  const bytes = await readFile(join(mediaFolder, file)).catch(() => null);
  if (!bytes) return new Response(null, { status: 404 });
  const length = bytes.length;
  // no-cache plus an ETag means repeat views revalidate cheaply, while a
  // withdrawn sample still stops being served on the next request.
  const etag = '"' + createHash('sha256').update(bytes).digest('base64url').slice(0, 22) + '"';
  const headers = new Headers({
    'Content-Type': mime[file.split('.').pop()!]!,
    'Cache-Control': 'private, no-cache',
    'Accept-Ranges': 'bytes',
    ETag: etag,
    'X-Robots-Tag': 'noindex',
  });
  if (req.headers.get('if-none-match')?.includes(etag)) {
    headers.delete('Content-Type');
    return new Response(null, { status: 304, headers });
  }
  const ifRange = req.headers.get('if-range');
  const range = ifRange && ifRange !== etag ? null : req.headers.get('range');
  let start = 0;
  let end = length - 1;
  if (range) {
    const parts = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (parts?.[1]) {
      start = Number(parts[1]);
      if (parts[2]) end = Math.min(end, Number(parts[2]));
    } else {
      start = Math.max(0, length - Number(parts?.[2] || 0));
    }
    if (start > end) {
      headers.set('Content-Range', 'bytes */' + length);
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + length);
  }
  headers.set('Content-Length', String(end - start + 1));
  return new Response(new Uint8Array(bytes.subarray(start, end + 1)), {
    headers,
    status: range ? 206 : 200,
  });
}
