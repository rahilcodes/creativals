import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { breadcrumbSchema } from '../config/schema.js';
import { useHeadCollector } from '../context/HeadCollectorContext.jsx';
import { getResolvedLabel, loadItem, PREFIX_TO_COLLECTION } from '../data/programmaticLoader.js';

const STATIC_LABELS = {
  services: 'Services',
  'digital-marketing-agency-hyderabad': 'Digital Marketing Agency Hyderabad',
  'seo-company-hyderabad': 'SEO Company Hyderabad',
  'website-development-company-hyderabad': 'Web Development Hyderabad',
  industries: 'Industries',
  results: 'Results',
  pricing: 'Pricing',
  'about-us': 'About Us',
  approach: 'Approach',
  'join-us': 'Join Us',
  products: 'Products',
  automations: 'Automations',
  experiments: 'Experiments',
  academy: 'Academy',
  playbooks: 'Playbooks',
  resources: 'Resources',
  blog: 'Blog',
  contact: 'Contact',
  'case-studies': 'Case Studies',
  clients: 'Verified Clients',
  tools: 'Tools & Calculators',
  solutions: 'Solutions',
  guides: 'Growth Guides',
  compare: 'Comparisons',
  glossary: 'Glossary',
  locations: 'Locations',
  in: 'India',
  us: 'United States',
  uk: 'United Kingdom',
  ca: 'Canada',
  ae: 'United Arab Emirates',
  au: 'Australia',
  my: 'Malaysia',
  gy: 'Guyana',
  fl: 'Florida',
  'mohammed-rahil-azeez': 'Mohammed Rahil Azeez',
  'mohammed-rian-azeez': 'Mohammed Rian Azeez',
  'syed-ahmed': 'Syed Ahmed',
  'mohammed-farhan-azeez': 'Mohammed Farhan Azeez',
  'syed-ahmed-ali-shadab': 'Syed Ahmed Ali Shadab',
  'privacy-policy': 'Privacy Policy',
  'terms-of-service': 'Terms of Service',
};

const titleCase = (slug) =>
  slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function buildSyncBreadcrumbs(pathname) {
  const segments = (pathname || '/').split('/').filter(Boolean);
  const items = [{ name: 'Home', path: '/' }];
  let path = '';
  for (let i = 0; i < segments.length; i++) {
    path += `/${segments[i]}`;
    const name = getResolvedLabel(path) || STATIC_LABELS[segments[i]] || titleCase(segments[i]);
    items.push({ name, path });
  }
  return items;
}

// Injects a BreadcrumbList JSON-LD script for the current route. Mounted once
// in PageLayout so every page carries breadcrumbs without per-page wiring.
export const useBreadcrumbSchema = () => {
  const { pathname } = useLocation();
  const pushHead = useHeadCollector();
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const isHome = cleanPath === '/';

  if (pushHead && !isHome) {
    pushHead({ breadcrumbSchema: JSON.stringify(breadcrumbSchema(buildSyncBreadcrumbs(pathname))) });
  }

  useEffect(() => {
    if (isHome) {
      const existing = document.getElementById('breadcrumb-schema');
      if (existing) existing.remove();
      return undefined;
    }

    let cancelled = false;

    const resolveName = async (seg, prevSeg, fullPath) => {
      const preloaded = getResolvedLabel(fullPath);
      if (preloaded) return preloaded;
      if (STATIC_LABELS[seg]) return STATIC_LABELS[seg];
      if (prevSeg === 'services') {
        const { getServiceBySlug } = await import('../data/allServices');
        return getServiceBySlug(seg)?.title;
      }
      if (prevSeg === 'industries') {
        const { getIndustryBySlug } = await import('../data/industries');
        return getIndustryBySlug(seg)?.title;
      }
      const prefix = prevSeg ? `/${prevSeg}/` : null;
      const collection = prefix ? PREFIX_TO_COLLECTION[prefix] : null;
      if (collection) {
        const item = await loadItem(collection, seg);
        return item?.breadcrumbLabel || item?.shortTitle || item?.h1 || item?.title;
      }
      return null;
    };

    (async () => {
      const segments = pathname.split('/').filter(Boolean);
      const items = [{ name: 'Home', path: '/' }];
      let path = '';
      for (let i = 0; i < segments.length; i++) {
        path += `/${segments[i]}`;
        const name = await resolveName(segments[i], segments[i - 1], path);
        items.push({ name: name || titleCase(segments[i]), path });
      }
      if (cancelled) return;

      let tag = document.getElementById('breadcrumb-schema');
      if (!tag) {
        tag = document.createElement('script');
        tag.id = 'breadcrumb-schema';
        tag.type = 'application/ld+json';
        document.head.appendChild(tag);
      }
      tag.text = JSON.stringify(breadcrumbSchema(items));
    })();

    return () => { cancelled = true; };
  }, [pathname, isHome]);
};
