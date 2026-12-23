import { ORGANIZATION_ID, services } from '@/lib/site';

/** Service nodes for the home page, linked to the Organization node in the root layout. */
export function HomePageStructuredData() {
  const serviceSchemas = services.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.serviceType,
    name: service.name,
    description: service.description,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'Country', name: 'Australia' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.name} topics`,
      itemListElement: service.features.map((feature) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: feature },
      })),
    },
    availableChannel: { '@type': 'ServiceChannel', serviceUrl: service.url },
  }));

  return (
    <>
      {serviceSchemas.map((schema, index) => (
        <script key={index} type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  );
}
