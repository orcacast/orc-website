import { renderOgImage, ogSize, ogContentType } from '@/lib/ogImage';
export const alt = 'Orcacast AI video creative studio';
export const size = ogSize;
export const contentType = ogContentType;
export default function Image() {
  return renderOgImage({
    title: 'Short-form videos built around your brand.',
    subtitle: 'Video Clipping · AI Video Ads · AI UGC',
  });
}
