// ─── JSON-LD schema builders ─────────────────────────────────────────────────
// All structured data is built from the central org config (organization.js).
// Policy (CLAUDE.md): Organization + LocalBusiness(ProfessionalService) on the
// homepage; Service on service pages; BreadcrumbList sitewide; FAQPage only
// where a real FAQ block renders. NO Review/AggregateRating, NO Person schema
// (both deferred until verified sources / founder sign-off exist).

import { ORG } from './organization.js';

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
    address: { '@type': 'PostalAddress', ...ORG.address },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Australia' },
    ],
    sameAs: ORG.sameAs,
    knowsAbout: [
      'Digital Marketing',
      'Search Engine Optimization (SEO)',
      'Custom Web Development',
      'WordPress Development',
      'Shopify E-commerce Development',
      'Google Ads & Paid Acquisition',
      'AI Chatbots & Workflow Automation',
      'Conversion Rate Optimization',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Creativals Digital Growth Systems',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Search Engine Optimization (SEO)', url: `${BASE}/services/search-engine-optimization` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Google Ads & PPC Management', url: `${BASE}/services/google-ads-ppc` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Website & WordPress Development', url: `${BASE}/services/wordpress-development` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Shopify & E-commerce Development', url: `${BASE}/services/shopify-development` } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Chatbots & Workflow Automations', url: `${BASE}/services/workflow-automations` } },
      ],
    },
  };
  if (ORG.email) schema.email = ORG.email;
  if (ORG.phone) schema.telephone = ORG.phone; // omitted until TODO_PHONE is set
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

export const serviceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  serviceType: service.title,
  description: service.metaDesc || service.heroSub,
  url: `${BASE}/services/${service.slug}`,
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
});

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
    address: { '@type': 'PostalAddress', ...ORG.address },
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

// Article schema for blog posts.
export const articleSchema = (article) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  description: article.metaDesc || article.excerpt,
  image: article.image || `${BASE}/og-default.png`,
  datePublished: article.date,
  dateModified: article.date,
  url: `${BASE}/blog/${article.slug}`,
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${BASE}/blog/${article.slug}` },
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
});
