import { renderOgImage, ogSize, ogContentType } from '@/lib/ogImage';
export const alt = 'About Orcacast';
export const size = ogSize;
export const contentType = ogContentType;
export default function Image() {
  return renderOgImage({
    title: 'A founder-run video studio in Indonesia.',
    subtitle: 'Video Clipping · AI Video Ads · AI UGC',
  });
}
