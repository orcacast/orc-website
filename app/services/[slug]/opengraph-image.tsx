import { notFound } from 'next/navigation';
import { servicePages } from '@/lib/content/servicePages';
import { renderOgImage, ogSize, ogContentType } from '@/lib/ogImage';
import { findService, startingPrice } from '@/lib/services';

export const size = ogSize;
export const contentType = ogContentType;
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return renderOgImage({
    title: servicePages[service.id].title,
    subtitle: startingPrice(service) + ' · English or Bahasa Indonesia',
  });
}
