import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { samples, concepts } from './samples';

export const mediaFolder = join(process.cwd(), 'media');
const preview =
  process.env.STUDIO_PREVIEW === 'true' ||
  (process.env.NODE_ENV === 'development' && process.env.STUDIO_PREVIEW !== 'false');
const approved = (process.env.APPROVED_SAMPLES ?? '').split(',').map((s) => s.trim());

// The offer stays available even if rights to one example are withdrawn.
export const sampleFiles = new Set<string>();
export const visibleSlugs = [...samples, ...concepts]
  .filter((item) => {
    if (!preview && !approved.includes(item.slug)) return false;
    const files = [item.slug + '.webp'];
    if ('duration' in item) files.push(item.slug + '.mp4', item.slug + '.vtt');
    if (item.slug === 'coffee') files.push('coffee-source.m4a');
    if (!files.every((file) => existsSync(join(mediaFolder, file)))) return false;
    for (const file of files) sampleFiles.add(file);
    return true;
  })
  .map((item) => item.slug);
// Hosting previews should stay out of search without exposing unapproved samples.
export const live = !preview && process.env.VERCEL_ENV !== 'preview';
export const turnaroundConfirmed = process.env.TURNAROUND_CONFIRMED === 'true';
export const requestLabel =
  process.env.STUDIO_FULL === 'true' ? 'Ask for the next opening' : 'Get a quote';
export const mailEnabled = Boolean(
  process.env.INQUIRIES_ENABLED === 'true' && process.env.RESEND_API_KEY && process.env.INQUIRY_FROM,
);
