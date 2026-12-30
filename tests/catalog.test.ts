import assert from 'node:assert/strict';
import test from 'node:test';
import { emailSubject, emailText, parseInquiry } from '@/lib/content/contact';
import { services } from '@/lib/services';
import { organizationGraph } from '@/lib/structuredData';

test('keeps the agreed service ids, starting prices and units', () => {
  assert.deepEqual(
    services.map(({ id, name, price, unit }) => [id, name, price, unit]),
    [
      ['video-clipping', 'Video Clipping', 150, '3 clips'],
      ['ai-video-ads', 'AI Video Ads', 300, '1 ad'],
      ['ai-ugc', 'AI UGC', 150, '1 video'],
    ],
  );
  for (const service of services) assert(service.unit.startsWith(service.quantity + ' '));
});

test('names the chosen service in the draft subject and body', () => {
  for (const service of services) {
    const { data, errors } = parseInquiry({
      name: 'Editor',
      email: 'editor@example.org',
      service: service.id,
      language: 'English',
      brief: 'A short launch video.',
    });
    assert.deepEqual(errors, {});
    assert.equal(emailSubject(data), 'Orcacast quote request - ' + service.name);
    assert(emailText(data).startsWith('Service: ' + service.name + '\n'));
  }
});

test('describes each offer as a minimum price with its quantity', () => {
  const graph = organizationGraph()['@graph'] as Record<string, any>[];
  const offers = graph.find((node) => node['@type'] === 'Organization')!.makesOffer;
  assert.deepEqual(
    offers.map((offer: any) => [
      offer.url,
      offer.priceSpecification.minPrice,
      offer.eligibleQuantity.value,
      offer.eligibleQuantity.unitText,
    ]),
    [
      ['https://www.orcacast.com/services/video-clipping', 150, 3, 'clips'],
      ['https://www.orcacast.com/services/ai-video-ads', 300, 1, 'ad'],
      ['https://www.orcacast.com/services/ai-ugc', 150, 1, 'video'],
    ],
  );
});
