import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Includes Googlebot, Bingbot and OAI-SearchBot. Keep the same API exclusion for all.
        userAgent: '*',
        allow: '/',
        // Nothing to index behind the contact handler.
        disallow: ['/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
