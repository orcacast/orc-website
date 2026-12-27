import { renderOgImage, ogSize, ogContentType } from '@/lib/ogImage';
export const alt = 'Orcacast privacy';
export const size = ogSize;
export const contentType = ogContentType;
export default function Image() {
  return renderOgImage({
    title: 'How your brief and materials are handled.',
    subtitle: 'Video Clipping · AI Video Ads · AI UGC',
  });
}
