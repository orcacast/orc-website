import { contactEmail, siteName, siteUrl } from '@/lib/seo';
import { servicePath, services, startingPrice } from '@/lib/services';

export const dynamic = 'force-static';

// Optional directory for tools that read Markdown. All offers also appear in HTML.
export function GET() {
  const directory = [
    '# ' + siteName,
    '',
    '> Short-form video studio based in Indonesia. Each order is in English or Bahasa Indonesia.',
    '',
    '## Services',
    '',
    ...services.map((service) =>
      `- [${service.name}](${siteUrl}${servicePath(service.id)}) — ${startingPrice(service)}. ${service.summary}`,
    ),
    '',
    '## Studio',
    '',
    `- [About Orcacast](${siteUrl}/about)`,
    `- [Compare packages](${siteUrl}/#pricing) — One revision round and private delivery. Clients publish their own videos.`,
    `- [Request a quote](${siteUrl}/#contact) — ${contactEmail}`,
    `- [Privacy](${siteUrl}/privacy)`,
    '',
  ];
  return new Response(directory.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
