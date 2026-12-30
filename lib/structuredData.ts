import { siteName, siteUrl, contactEmail } from './seo';
import { services, servicePath, type Service } from './services';

export type JsonLdNode = Record<string, unknown>;

const studio = {
  '@type': 'Organization',
  '@id': siteUrl + '/#studio',
  name: siteName,
  url: siteUrl + '/',
  logo: siteUrl + '/icon-512.png',
  email: contactEmail,
  description: 'Short-form video studio in Indonesia working in English and Bahasa Indonesia.',
};

function offer(service: Service) {
  const url = siteUrl + servicePath(service.id);
  return {
    '@type': 'Offer',
    '@id': url + '#offer',
    url,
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
      '@id': url + '#service',
      url,
      name: service.name,
      serviceType: service.name,
      description: service.summary,
      provider: { '@id': studio['@id'] },
    },
  };
}

export function organizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': siteUrl + '/#website',
        name: siteName,
        url: siteUrl + '/',
        inLanguage: 'en',
        publisher: { '@id': studio['@id'] },
      },
      { ...studio, makesOffer: services.map(offer) },
    ],
  };
}

export function serviceGraph(service: Service) {
  const { itemOffered, ...terms } = offer(service);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      studio,
      { ...itemOffered, offers: terms, mainEntityOfPage: terms.url },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: studio.url },
          { '@type': 'ListItem', position: 2, name: service.name, item: terms.url },
        ],
      },
    ],
  };
}
