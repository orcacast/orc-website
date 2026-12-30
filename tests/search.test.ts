import assert from 'node:assert/strict';
import test from 'node:test';
import { GET } from '@/app/llms.txt/route';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { servicePages } from '@/lib/content/servicePages';
import { siteUrl } from '@/lib/seo';
import { services, servicePath, startingPrice } from '@/lib/services';
import { organizationGraph, serviceGraph } from '@/lib/structuredData';

test('public discovery surfaces link to the same service pages at current prices', async () => {
  const urls = sitemap().map(({ url }) => url);
  const directory = await GET().text();
  assert.equal(new Set(urls).size, services.length + 3);
  const graph = organizationGraph()['@graph'];
  const studio = graph.find((item) => 'makesOffer' in item);
  assert(studio && 'makesOffer' in studio);
  for (const service of services) {
    const url = siteUrl + servicePath(service.id);
    assert(urls.includes(url));
    assert(directory.includes(`[${service.name}](${url}) — ${startingPrice(service)}.`));
    const offer: (typeof studio.makesOffer)[number] | undefined = studio.makesOffer.find(
      (entry) => entry.url === url,
    );
    assert(offer);
    const nodes = serviceGraph(service)['@graph'];
    const detail = nodes.find((node) => 'offers' in node);
    assert(detail && 'offers' in detail && detail.offers);
    assert.equal(detail['@id'], offer.itemOffered['@id']);
    assert.equal(detail.provider['@id'], studio['@id']);
    assert.equal(detail.offers.priceSpecification.minPrice, service.price);
    assert.equal(detail.offers.eligibleQuantity.value, service.quantity);
    const trail = nodes.find((node) => 'itemListElement' in node);
    assert(trail && 'itemListElement' in trail);
    assert.equal(trail.itemListElement?.at(-1)?.item, url);
    assert(servicePages[service.id].questions.length > 0);
  }
});

test('general and AI search crawlers can read the site while the form endpoint stays excluded', () => {
  const rules = robots();
  assert.equal(rules.sitemap, siteUrl + '/sitemap.xml');
  assert.deepEqual(rules.rules, [{ userAgent: '*', allow: '/', disallow: ['/api/'] }]);
  assert(sitemap().every(({ url }) => url.startsWith(siteUrl + '/') && !url.includes('#')));
});
