// ─── JSON-LD schema builders ─────────────────────────────────────────────────
// All structured data is built from the central org config (organization.js).
// Policy: Organization + LocalBusiness(ProfessionalService) on the homepage;
// Service / WebApplication / DefinedTerm / Article on content pages; BreadcrumbList
// sitewide; FAQPage only where a real FAQ block renders. NO fabricated
// Review/AggregateRating; Person author references link to the founder profile.

import { ORG, MAPS_DIRECTIONS_URL } from './organization.js';

const BASE = ORG.url;

const ORG_REF = {
  '@type': 'Organization',
  '@id': `${BASE}/#organization`,
  name: ORG.name,
  url: BASE,
};

// Single source of truth for countries served (matches all 8 country hubs in countryHubs.js).
const AREA_SERVED_COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'United Arab Emirates',
  'Australia',
  'Malaysia',
  'Guyana',
];

const GUIDE_SLUGS = new Set([
  'google-page-experience-guide',
  'franchise-marketing-guide',
  'what-is-digital-pr-and-how-can-it-impact-my-business',
  'request-for-proposal-rfp-templates',
]);

// Organization + LocalBusiness. ProfessionalService is a LocalBusiness subtype,
// so ["Organization","ProfessionalService"] covers both requirements on the homepage ONLY.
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
    areaServed: AREA_SERVED_COUNTRIES.map((name) => ({ '@type': 'Country', name })),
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
  const absUrl = pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`;
  const cleanSlug = (service.slug || pathUrl.replace(/^\/+/, '')).replace(/\/+$/, '');

  // Informational guide pages should be typed as Article, not Service (#108).
  if (GUIDE_SLUGS.has(cleanSlug)) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: service.h1 || service.title,
      description: service.metaDesc || service.description || service.heroSub,
      image: service.image || `${BASE}/og-default.png`,
      url: absUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl },
      author: ORG_REF,
      publisher: {
        ...ORG_REF,
        logo: { '@type': 'ImageObject', url: ORG.logo },
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title || service.h1,
    serviceType: service.serviceType || service.category || service.title || service.h1,
    description: service.metaDesc || service.description || service.heroSub,
    url: absUrl,
    provider: ORG_REF,
    areaServed: AREA_SERVED_COUNTRIES.map((name) => ({ '@type': 'Country', name })),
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

// Landing pages emit Service + areaServed referencing the single homepage Organization
// (#105, #106) instead of duplicating ProfessionalService/LocalBusiness entities.
export const localAgencySchema = ({
  path = '/digital-marketing-agency-hyderabad',
  name = `${ORG.name} — Hyderabad`,
  description = 'Hyderabad digital marketing, SEO, Google Ads, custom website, WordPress, Shopify, and AI automation agency headquartered in Kondapur, Hyderabad.',
} = {}) => {
  const pageUrl = `${BASE}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name,
    url: pageUrl,
    description,
    provider: ORG_REF,
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'City', name: 'Secunderabad' },
      { '@type': 'State', name: 'Telangana' },
      { '@type': 'Country', name: 'India' },
    ],
  };
};

export const countryHubSchema = (hub) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${BASE}${hub.path}#service`,
  name: `Digital marketing and web development for ${hub.countryName}`,
  url: `${BASE}${hub.path}`,
  description: hub.metaDesc,
  provider: ORG_REF,
  areaServed: {
    '@type': hub.code === 'fl' ? 'State' : 'Country',
    name: hub.countryName,
  },
  availableLanguage: ['English'],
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
    description: term.definition || term.heroSub || term.description || term.metaDesc,
    url: pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`,
    inDefinedTermSet: `${BASE}/glossary`,
  };
};

export const locationServiceSchema = (loc) => {
  const pathUrl = loc.route || `/locations/${loc.slug}`;
  const absUrl = pathUrl.startsWith('http') ? pathUrl : `${BASE}${pathUrl}`;
  const areaName = loc.areaServed || loc.locationName || loc.h1 || loc.title;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absUrl}#service`,
    name: `Digital marketing and web development for ${loc.locationName || loc.h1 || loc.title}`,
    description: loc.metaDesc || loc.description || loc.heroSub,
    url: absUrl,
    provider: ORG_REF,
    areaServed: { '@type': loc.areaServedType || 'Place', name: areaName },
  };
};
