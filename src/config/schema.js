// ─── JSON-LD schema builders ─────────────────────────────────────────────────
// All structured data is built from the central org config (organization.js).
// Policy: Organization + LocalBusiness(ProfessionalService) on the homepage;
// Service / WebApplication / DefinedTerm / Article on content pages; BreadcrumbList
// sitewide; FAQPage only where a real FAQ block renders. NO fabricated
// Review/AggregateRating; Person author references link to the founder profile.

import { ORG, MAPS_DIRECTIONS_URL } from './organization.js';

const BASE = ORG.url;

// Organization + LocalBusiness. ProfessionalService is a LocalBusiness subtype,
// so ["Organization","ProfessionalService"] covers both requirements.
export const orgSchema = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${BASE}/#organization`,
    name: ORG.name,
    url: BASE,
    logo: ORG.logo,
    image: ORG.logo,
    description: ORG.description,
    foundingDate: ORG.foundingDate,
    hasMap: MAPS_DIRECTIONS_URL,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    address: { '@type': 'PostalAddress', ...ORG.address },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Australia' },
    ],
    ...(ORG.geo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: ORG.geo.latitude,
            longitude: ORG.geo.longitude,
          },
        }
      : {}),
    sameAs: ORG.sameAs,
    knowsAbout: [
      'Website & E-Commerce Development',
      'SEO & Organic Growth',
      'Technical SEO & AI Search Optimization (GEO)',
      'Google Ads & Paid Social Advertising',
      'Branding & Creative Design',
      'AI Chatbots, CRM & n8n Workflow Automation',
      'Conversion Rate Optimization',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Creativals Full-Service Digital Growth Categories',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website & E-Commerce Development (Custom, WordPress, Shopify)', url: `${BASE}/services/custom-websites` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO & Organic Growth (Technical, Local & AI Search GEO)', url: `${BASE}/services/search-engine-optimization` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Marketing & Paid Advertising (Google Ads, Meta Ads, CRO)', url: `${BASE}/services/google-ads-ppc` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Branding & Creative Services (Identity, UI/UX, Photography & Packaging)', url: `${BASE}/services/brand-identity` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Automation & Business Systems (n8n, WhatsApp API & CRM)', url: `${BASE}/services/workflow-automations` } },
      ],
    },
  };
  if (ORG.email) schema.email = ORG.email;
  if (ORG.phone) schema.telephone = ORG.phone;
  return schema;
};

export const webSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE}/#website`,
  url: `${BASE}/`,
  name: `${ORG.name} — Global Digital Marketing & Web Agency`,
  description: ORG.description,
  publisher: { '@id': `${BASE}/#organization` },
  inLanguage: 'en',
});

export const serviceSchema = (service, { basePath = '/services' } = {}) => {
  const pathUrl = service.route || `${basePath}/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title || service.h1,
    serviceType: service.serviceType || service.title || service.h1,
    description: service.metaDesc || service.description || service.heroSub,
    url: pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`,
    provider: {
      '@type': 'Organization',
      '@id': `${BASE}/#organization`,
      name: ORG.name,
      url: BASE,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Australia' },
    ],
  };
};

// items: [{ name, path }] — path is site-relative ('/services/seo')
export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.path === '/' ? `${BASE}/` : `${BASE}${it.path}`,
  })),
});

// ContactPage schema — references the canonical Organization by @id instead of
// duplicating org data (the full object lives on the homepage).
export const contactPageSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${BASE}/contact`,
  url: `${BASE}/contact`,
  name: `Contact ${ORG.name}`,
  about: { '@id': `${BASE}/#organization` },
});

export const aboutPageSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${BASE}/about-us`,
  url: `${BASE}/about-us`,
  name: `About ${ORG.name}`,
  about: { '@id': `${BASE}/#organization` },
});

export const localAgencySchema = ({
  path = '/digital-marketing-agency-hyderabad',
  name = `${ORG.name} — Hyderabad`,
  description = 'Hyderabad digital marketing, SEO, Google Ads, custom website, WordPress, Shopify, and AI automation agency headquartered in Kondapur, Hyderabad.',
} = {}) => {
  const pageUrl = `${BASE}${path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${pageUrl}#localbusiness`,
    name,
    url: pageUrl,
    logo: ORG.logo,
    image: ORG.logo,
    description,
    hasMap: MAPS_DIRECTIONS_URL,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    address: { '@type': 'PostalAddress', ...ORG.address },
    ...(ORG.geo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: ORG.geo.latitude,
            longitude: ORG.geo.longitude,
          },
        }
      : {}),
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Secunderabad' },
      { '@type': 'State', name: 'Telangana' },
      { '@type': 'Country', name: 'India' },
    ],
    parentOrganization: { '@id': `${BASE}/#organization` },
    sameAs: ORG.sameAs,
  };
  if (ORG.email) schema.email = ORG.email;
  if (ORG.phone) schema.telephone = ORG.phone;
  return schema;
};

export const countryHubSchema = (hub) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE}${hub.path}#regionalhub`,
  name: `${ORG.name} — ${hub.countryName}`,
  url: `${BASE}${hub.path}`,
  description: hub.metaDesc,
  logo: ORG.logo,
  image: ORG.logo,
  areaServed: { '@type': 'Country', name: hub.countryName },
  availableLanguage: ['English'],
  address: { '@type': 'PostalAddress', ...ORG.address },
  parentOrganization: { '@id': `${BASE}/#organization` },
  sameAs: ORG.sameAs,
  ...(ORG.email ? { email: ORG.email } : {}),
  ...(hub.deskPhone ? { telephone: hub.deskPhone.replace(/\s+/g, '') } : {}),
});

export const clientProjectSchema = (client) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${BASE}/clients/${client.slug}#work`,
  name: `${client.client} — ${client.industry} Project Profile`,
  description: client.summary || client.overview,
  url: `${BASE}/clients/${client.slug}`,
  ...(client.desktopImg ? { image: `${BASE}${client.desktopImg}` } : {}),
  creator: { '@id': `${BASE}/#organization` },
  about: {
    '@type': 'Organization',
    name: client.client,
    ...(client.linkable && client.liveUrl ? { url: client.liveUrl } : {}),
  },
});

export const caseStudySchema = (cs) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${BASE}/case-studies/${cs.slug}#case-study`,
  name: `${cs.client} — ${cs.industry} Case Study`,
  headline: cs.headline,
  description: cs.overview || cs.result,
  url: `${BASE}/case-studies/${cs.slug}`,
  ...(cs.screenshotUrl ? { image: `${BASE}${cs.screenshotUrl}` } : { image: `${BASE}/og-default.png` }),
  creator: { '@id': `${BASE}/#organization` },
  about: {
    '@type': 'Organization',
    name: cs.client,
    ...(cs.liveUrl ? { url: cs.liveUrl } : {}),
  },
});

// Returns null when there are no FAQs so callers can .filter(Boolean).
export const faqSchema = (faqs) =>
  Array.isArray(faqs) && faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
    : null;

// Article schema for blog posts, guides, comparisons & playbooks.
export const articleSchema = (article, { basePath = '/blog' } = {}) => {
  const pathUrl = article.route || `${basePath}/${article.slug}`;
  const absUrl = pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1 || article.title,
    description: article.metaDesc || article.description || article.excerpt || article.heroSub,
    image: article.image || `${BASE}/og-default.png`,
    datePublished: article.date || article.lastmod || '2026-12-20',
    dateModified: article.lastmod || article.date || '2026-12-20',
    url: absUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl },
    author: {
      '@type': 'Person',
      '@id': `${BASE}/mohammed-rahil-azeez#person`,
      name: 'Mohammed Rahil Azeez',
      url: `${BASE}/mohammed-rahil-azeez`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${BASE}/#organization`,
      name: ORG.name,
      url: BASE,
      logo: { '@type': 'ImageObject', url: ORG.logo },
    },
  };
};

export const webApplicationSchema = (tool) => {
  const pathUrl = tool.route || `/tools/${tool.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.h1 || tool.title,
    description: tool.metaDesc || tool.description || tool.heroSub,
    url: pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`,
    applicationCategory: tool.applicationCategory || 'BusinessApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: { '@id': `${BASE}/#organization` },
  };
};

export const definedTermSchema = (term) => {
  const pathUrl = term.route || `/glossary/${term.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: term.term || term.h1 || term.title,
    description: term.metaDesc || term.definition || term.description || term.heroSub,
    url: pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`,
    inDefinedTermSet: `${BASE}/glossary`,
  };
};

export const locationServiceSchema = (loc) => {
  const pathUrl = loc.route || `/locations/${loc.slug}`;
  const absUrl = pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${absUrl}#locationservice`,
    name: `${ORG.name} — ${loc.locationName || loc.h1 || loc.title}`,
    description: loc.metaDesc || loc.description || loc.heroSub,
    url: absUrl,
    logo: ORG.logo,
    image: ORG.logo,
    address: { '@type': 'PostalAddress', ...ORG.address },
    areaServed: loc.areaServed
      ? { '@type': loc.areaServedType || 'Place', name: loc.areaServed }
      : { '@type': 'Place', name: loc.locationName || loc.h1 },
    parentOrganization: { '@id': `${BASE}/#organization` },
    sameAs: ORG.sameAs,
    ...(ORG.email ? { email: ORG.email } : {}),
    ...(ORG.phone ? { telephone: ORG.phone } : {}),
  };
};
