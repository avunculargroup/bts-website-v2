/**
 * Canonical facts about Bitcoin Treasury Solutions.
 *
 * Shared by the JSON-LD structured data, robots/llms.txt routes and anything
 * else that describes the business to search engines and AI assistants, so the
 * story stays consistent everywhere it is told.
 */

export const SITE_URL = 'https://bitcointreasurysolutions.com.au';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const site = {
  name: 'Bitcoin Treasury Solutions',
  alternateName: 'BTS',
  tagline: 'Corporate Bitcoin training and executive coaching',
  description:
    'In-house Bitcoin training and executive coaching for Australian companies, SMEs and accounting firms. Independent, tailored to each organisation and delivered in person.',
  summary:
    'Bitcoin Treasury Solutions (BTS) is a Melbourne-based Bitcoin education business. It runs in-house Bitcoin training for finance teams and boards, executive coaching for directors and senior leaders, and facilitation for organisations drafting a Bitcoin treasury policy. Its clients are Australian companies, SMEs and accounting firms. Each engagement is tailored to the organisation. BTS is independent: it sells no product and gives no financial advice.',
  email: 'enquiry@btreasury.com.au',
  bookingUrl: 'https://calendly.com/carri27/30min',
  logo: `${SITE_URL}/images/logo.svg`,
  ogImage: '/images/og/home.png',
  locale: 'en-AU',
  address: {
    streetAddress: '585 Little Collins Street, Suite 513',
    addressLocality: 'Melbourne',
    addressRegion: 'Victoria',
    postalCode: '3000',
    addressCountry: 'AU',
  },
  geo: { latitude: -37.8136, longitude: 144.9631 },
  parentOrganization: {
    name: 'Avuncular Group Pty Ltd',
    abn: '82 683 088 173',
  },
  sameAs: [
    'https://x.com/btreasuryau',
    'https://www.youtube.com/channel/UCfl6Ad-fNMLXRAN7rAGuTlQ',
    'https://www.linkedin.com/company/btreasury/',
  ],
  knowsAbout: [
    'Bitcoin',
    'Bitcoin education',
    'Corporate Bitcoin treasury',
    'Bitcoin treasury policy and governance',
    'Bitcoin self-custody for organisations',
    'Bitcoin security and key management',
    'Accepting Bitcoin payments in business',
    'Australian accounting and tax treatment of Bitcoin',
  ],
} as const;

export const founders = [
  {
    id: `${SITE_URL}/about#carri`,
    name: 'Carri Crawford',
    jobTitle: 'Director and executive coach',
    linkedin: 'https://www.linkedin.com/in/carolyn-carri-crawford-38305a5/',
    bio: 'Began her career in financial markets, then spent more than 30 years coaching leaders and technical experts to communicate clearly and with confidence. Understands the Bitcoin space well.',
  },
  {
    id: `${SITE_URL}/about#chris`,
    name: 'Chris Pollard',
    jobTitle: 'Director and Bitcoin specialist',
    linkedin: 'https://www.linkedin.com/in/chris-pollard-au/',
    bio: 'Deep technology expertise and years of Bitcoin study. Covers how the network works, custody and security, and how organisations hold and account for bitcoin.',
  },
] as const;

export const services = [
  {
    name: 'In-house Bitcoin training',
    serviceType: 'Corporate Bitcoin Training',
    url: `${SITE_URL}/training`,
    description:
      'In-person sessions for finance teams, boards and accounting firms, tailored to what your organisation needs to understand.',
    features: [
      'How Bitcoin works, the network and the asset',
      'Custody, security and key management for organisations',
      'Accounting, tax and reporting considerations in Australia',
      'Governance and treasury policy',
    ],
  },
  {
    name: 'Executive coaching',
    serviceType: 'Bitcoin Executive Coaching',
    url: `${SITE_URL}/coaching`,
    description:
      'One-on-one or small-group sessions for directors and senior leaders, over a series of meetings at your pace.',
    features: [
      'Working through your questions privately',
      'Preparing for board conversations',
      'Following the topic as it develops',
    ],
  },
  {
    name: 'Policy facilitation',
    serviceType: 'Bitcoin Treasury Policy Facilitation',
    url: `${SITE_URL}/training`,
    description:
      'Facilitated sessions that help your leadership team work through the questions a Bitcoin treasury policy needs to answer.',
    features: [
      'Purpose, limits and approvals',
      'Custody arrangements and responsibilities',
      'Reporting and review',
    ],
  },
] as const;

export const keyPages = [
  { path: '/', title: 'Home', description: 'Corporate Bitcoin training and executive coaching from BTS.' },
  { path: '/training', title: 'Training', description: 'In-house Bitcoin training for finance teams and boards, tailored to each organisation.' },
  { path: '/coaching', title: 'Coaching', description: 'Executive coaching on Bitcoin for directors and senior leaders.' },
  { path: '/accountants', title: 'For accountants', description: 'Bitcoin training for accounting firms whose clients are asking about it.' },
  { path: '/about', title: 'About', description: 'Who we are, how we work and our directors.' },
  { path: '/research', title: 'Research', description: 'Reports, videos and answers to common questions about Bitcoin.' },
  { path: '/values', title: 'Bitcoin through values', description: 'A short guide for explaining Bitcoin to a board or colleague in terms of what they value.' },
  { path: '/contact', title: 'Contact', description: 'Enquire about training or coaching, or book a call.' },
] as const;

/** Legal line shown in the footer. */
export const legalLine = `Bitcoin Treasury Solutions is a business name of Avuncular Group Pty Ltd, ABN 82 683 088 173.`;

/** Organization + WebSite + founder Person nodes, linked by @id. */
export function organizationGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': ORGANIZATION_ID,
        name: site.name,
        alternateName: site.alternateName,
        url: SITE_URL,
        logo: site.logo,
        image: site.logo,
        slogan: site.tagline,
        description: site.description,
        email: site.email,
        address: { '@type': 'PostalAddress', ...site.address },
        geo: { '@type': 'GeoCoordinates', ...site.geo },
        contactPoint: {
          '@type': 'ContactPoint',
          email: site.email,
          contactType: 'Customer Service',
          url: site.bookingUrl,
          areaServed: 'AU',
          availableLanguage: site.locale,
        },
        founder: founders.map(f => ({ '@id': f.id })),
        parentOrganization: {
          '@type': 'Organization',
          name: site.parentOrganization.name,
          legalName: site.parentOrganization.name,
          taxID: `ABN ${site.parentOrganization.abn}`,
        },
        areaServed: { '@type': 'Country', name: 'Australia' },
        knowsAbout: site.knowsAbout,
        sameAs: site.sameAs,
      },
      ...founders.map(f => ({
        '@type': 'Person',
        '@id': f.id,
        name: f.name,
        jobTitle: f.jobTitle,
        description: f.bio,
        worksFor: { '@id': ORGANIZATION_ID },
        sameAs: [f.linkedin],
      })),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: site.name,
        description: site.description,
        inLanguage: site.locale,
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}
