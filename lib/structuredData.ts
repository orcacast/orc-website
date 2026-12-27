import { siteName, siteUrl, contactEmail } from './seo';
import { services } from './services';

export type JsonLdNode = Record<string, unknown>;
export function organizationGraph(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: siteName, url: siteUrl },
      {
        '@type': 'Organization',
        name: siteName,
        url: siteUrl,
        email: contactEmail,
        makesOffer: services.map((service) => ({
          '@type': 'Offer',
          url: siteUrl + '/#' + service.id,
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: service.price,
            priceCurrency: 'USD',
          },
          eligibleQuantity: {
            '@type': 'QuantitativeValue',
            value: service.quantity,
            unitText: service.unit.replace(/^\d+ /, ''),
          },
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.summary + ' ' + service.unit + ' per project.',
          },
        })),
      },
    ],
  };
}
