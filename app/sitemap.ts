import type { MetadataRoute } from 'next';
import { services, servicePath } from '@/lib/services';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', ...services.map(({ id }) => servicePath(id)), '/about', '/privacy'];
  return paths.map((path) => ({ url: siteUrl + path }));
}
