import type { Metadata } from 'next';

export const siteUrl = 'https://www.orcacast.com';
export const siteName = 'Orcacast';
export const contactEmail = 'contact@orcacast.com';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = siteUrl + path;
  const fullTitle = title + ' | ' + siteName;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: fullTitle, siteName, description },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  };
}
