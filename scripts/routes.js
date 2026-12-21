// Shared route derivation for build scripts (sitemap + prerender + validation).
// The router (src/App.jsx) is the single source of truth: static/param paths are
// parsed from it and dynamic patterns are expanded from the same data files
// and per-slug JSON collections the pages render from.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import industries from '../src/data/industries.js';
import baseServices from '../src/data/services.js';
import extraServices from '../src/data/servicesExtra.js';
import devServices from '../src/data/servicesDev.js';
import brandingServices from '../src/data/servicesBranding.js';
import blogArticles from '../src/data/blogArticles.js';
import caseStudies from '../src/data/caseStudies.js';
import verifiedClients from '../src/data/verifiedClients.js';
import { COUNTRY_HUBS } from '../src/data/countryHubs.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.join(__dirname, '..');

export const expandPattern = (pattern, params) =>
  pattern.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
    if (!(key in params)) throw new Error(`Missing param "${key}" for route ${pattern}`);
    return params[key];
  });

export const COLLECTION_CONFIG = {
  tools: {
    routePattern: '/tools/:slug',
    hubRoute: '/tools',
    sitemapGroup: 'tools',
    extra: ['src/pages/ToolDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  solutions: {
    routePattern: '/solutions/:slug',
    hubRoute: '/solutions',
    sitemapGroup: 'solutions',
    extra: ['src/pages/SolutionDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  guides: {
    routePattern: '/guides/:slug',
    hubRoute: '/guides',
    sitemapGroup: 'guides',
    extra: ['src/pages/GuideDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  compare: {
    routePattern: '/compare/:slug',
    hubRoute: '/compare',
    sitemapGroup: 'compare',
    extra: ['src/pages/CompareDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  playbooks: {
    routePattern: '/playbooks/:slug',
    hubRoute: '/playbooks',
    sitemapGroup: 'playbooks',
    extra: ['src/pages/PlaybookDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  glossary: {
    routePattern: '/glossary/:slug',
    hubRoute: '/glossary',
    sitemapGroup: 'glossary',
    extra: ['src/pages/GlossaryDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  locations: {
    routePattern: '/locations/:slug',
    hubRoute: '/locations',
    sitemapGroup: 'locations',
    extra: ['src/pages/LocationDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  'strategic-locations': {
    routePattern: '/:slug',
    hubRoute: '/locations',
    sitemapGroup: 'locations',
    extra: ['src/pages/LocationDetailPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
  legacy: {
    routePattern: '/:slug',
    hubRoute: null,
    sitemapGroup: 'core',
    extra: ['src/pages/LegacyLandingPage.jsx', 'src/components/ui/ProgrammaticSections.jsx'],
  },
};

export function readJsonCollectionItems(collection) {
  const dir = path.join(REPO_ROOT, 'src/data', collection, 'items');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((fileName) => {
      const slug = fileName.slice(0, -5);
      const absPath = path.join(dir, fileName);
      const relPath = `src/data/${collection}/items/${fileName}`;
      const raw = fs.readFileSync(absPath, 'utf8');
      const data = JSON.parse(raw);
      return { slug, fileName, absPath, relPath, data };
    });
}

export function computeNoindexRoutes() {
  const set = new Set(['/products', '/experiments', '/resources']);
  for (const col of ['tools', 'solutions', 'guides', 'compare', 'playbooks', 'glossary']) {
    if (readJsonCollectionItems(col).length === 0) {
      set.add(`/${col}`);
    }
  }
  if (
    readJsonCollectionItems('locations').length === 0 &&
    readJsonCollectionItems('strategic-locations').length === 0
  ) {
    set.add('/locations');
  }
  return set;
}

export const NOINDEX_ROUTES = computeNoindexRoutes();

// Legacy data-module slug sources
const SLUG_SOURCES = {
  '/services/:slug': [
    ...baseServices.map((s) => ({ slug: s.slug, file: 'src/data/services.js' })),
    ...extraServices.map((s) => ({ slug: s.slug, file: 'src/data/servicesExtra.js' })),
    ...devServices.map((s) => ({ slug: s.slug, file: 'src/data/servicesDev.js' })),
    ...brandingServices.map((s) => ({ slug: s.slug, file: 'src/data/servicesBranding.js' })),
  ],
  '/industries/:slug': industries.map((i) => ({ slug: i.slug, file: 'src/data/industries.js' })),
  '/blog/:slug': blogArticles.map((a) => ({ slug: a.slug, file: 'src/data/blogArticles.js' })),
  '/case-studies/:slug': caseStudies.map((c) => ({ slug: c.slug, file: 'src/data/caseStudies.js' })),
  '/clients/:slug': verifiedClients.map((c) => ({ slug: c.slug, file: 'src/data/verifiedClients.js' })),
};

const ROUTE_EXTRA_SOURCES = {
  '/services/:slug': ['src/templates/ServicePageTemplate.jsx', 'src/pages/ServicePage.jsx'],
  '/industries/:slug': ['src/templates/IndustryPageTemplate.jsx', 'src/pages/IndustryPage.jsx'],
  '/blog/:slug': ['src/templates/BlogArticleTemplate.jsx', 'src/pages/BlogArticlePage.jsx'],
  '/case-studies/:slug': ['src/pages/CaseStudyDetailPage.jsx'],
  '/clients/:slug': ['src/pages/ClientProfilePage.jsx'],
};

function sitemapGroupForStaticRoute(p) {
  if (p === '/services' || p.startsWith('/services/')) return 'services';
  if (p === '/industries' || p.startsWith('/industries/')) return 'industries';
  if (p === '/solutions' || p.startsWith('/solutions/')) return 'solutions';
  if (p === '/tools' || p.startsWith('/tools/')) return 'tools';
  if (p === '/guides' || p.startsWith('/guides/')) return 'guides';
  if (p === '/compare' || p.startsWith('/compare/')) return 'compare';
  if (p === '/locations' || p.startsWith('/locations/')) return 'locations';
  if (p === '/clients' || p.startsWith('/clients/')) return 'clients';
  if (p === '/case-studies' || p.startsWith('/case-studies/')) return 'case-studies';
  if (p === '/playbooks' || p.startsWith('/playbooks/')) return 'playbooks';
  if (p === '/glossary' || p.startsWith('/glossary/')) return 'glossary';
  if (p === '/blog' || p.startsWith('/blog/')) return 'blog';
  return 'core';
}

function readAppSource() {
  return fs.readFileSync(path.join(REPO_ROOT, 'src/App.jsx'), 'utf8');
}

function getComponentFiles(appSource) {
  const map = {};
  for (const m of appSource.matchAll(/import\s+(\w+)\s+from\s+'\.\/(pages\/[\w-]+)'/g)) {
    map[m[1]] = `src/${m[2]}.jsx`;
  }
  for (const m of appSource.matchAll(/const\s+(\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\('\.\/(pages\/[\w-]+)'\)\)/g)) {
    map[m[1]] = `src/${m[2]}.jsx`;
  }
  try {
    const loadersSource = fs.readFileSync(path.join(REPO_ROOT, 'src/routeLoaders.js'), 'utf8');
    const fnToFile = {};
    for (const m of loadersSource.matchAll(/export\s+const\s+(load\w+)\s*=\s*\(\)\s*=>\s*import\('\.\/(pages\/[\w-]+)'\)/g)) {
      fnToFile[m[1]] = `src/${m[2]}.jsx`;
    }
    for (const m of loadersSource.matchAll(/(\w+)\s*:\s*(load\w+)/g)) {
      if (fnToFile[m[2]]) map[m[1]] = fnToFile[m[2]];
    }
  } catch {
    /* ignore if routeLoaders.js absent */
  }
  return map;
}

// All concrete <Route path="..."> values from App.jsx plus dynamically derived
// country hubs, strategic locations, and legacy restorations.
export function getRoutePaths() {
  const appSource = readAppSource();
  const staticAndParamRoutes = [...appSource.matchAll(/<Route[\s\S]*?\bpath="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p !== '*');

  const set = new Set(staticAndParamRoutes);
  for (const code of Object.keys(COUNTRY_HUBS)) {
    set.add(`/${code}`);
  }
  for (const item of readJsonCollectionItems('strategic-locations')) {
    set.add(`/${item.slug}`);
  }
  for (const item of readJsonCollectionItems('legacy')) {
    set.add(`/${item.slug}`);
  }
  return [...set];
}

// Expands dynamic patterns & per-slug JSON collections into concrete URLs.
// Returns { routePaths, urls: [{ url, route, sources, sitemapGroup, lastmod? }], errors: [string] }.
export function getExpandedRoutes() {
  const appSource = readAppSource();
  const componentFiles = getComponentFiles(appSource);
  const routeComponents = Object.fromEntries(
    [...appSource.matchAll(/<Route[\s\S]*?\bpath="([^"]+)"[\s\S]*?\belement={<(\w+)/g)].map((m) => [m[1], m[2]])
  );

  const parsedAppPaths = [...appSource.matchAll(/<Route[\s\S]*?\bpath="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p !== '*');

  const routePaths = getRoutePaths();
  const urls = [];
  const errors = [];
  const seenUrls = new Set();

  const pushUrl = (entry) => {
    if (seenUrls.has(entry.url)) {
      errors.push(`Duplicate expanded URL "${entry.url}" (route: ${entry.route})`);
      return;
    }
    seenUrls.add(entry.url);
    urls.push(entry);
  };

  // Expand JSON collections mapped to prefixed patterns (/tools/:slug, etc.)
  const prefixedCollections = ['tools', 'solutions', 'guides', 'compare', 'playbooks', 'glossary', 'locations'];
  const collectionByPattern = Object.fromEntries(
    prefixedCollections.map((col) => [COLLECTION_CONFIG[col].routePattern, col])
  );

  for (const p of parsedAppPaths) {
    if (p.includes(':')) {
      if (collectionByPattern[p]) {
        const col = collectionByPattern[p];
        const cfg = COLLECTION_CONFIG[col];
        const items = readJsonCollectionItems(col);
        const seen = new Set();
        for (const item of items) {
          if (seen.has(item.slug)) errors.push(`Duplicate slug "${item.slug}" in ${col}`);
          seen.add(item.slug);
          const url = expandPattern(p, { slug: item.slug });
          pushUrl({
            url,
            route: p,
            sources: [item.relPath, ...cfg.extra],
            sitemapGroup: cfg.sitemapGroup,
            ...(item.data?.lastmod ? { lastmod: item.data.lastmod } : {}),
          });
        }
        continue;
      }

      const slugs = SLUG_SOURCES[p];
      if (!slugs) {
        errors.push(`Dynamic route "${p}" has no slug source in scripts/routes.js — add one.`);
        continue;
      }
      const extra = ROUTE_EXTRA_SOURCES[p] || [];
      const seen = new Set();
      const group = sitemapGroupForStaticRoute(p);
      for (const { slug, file } of slugs) {
        if (seen.has(slug)) errors.push(`Duplicate slug "${slug}" for route ${p}`);
        seen.add(slug);
        pushUrl({
          url: expandPattern(p, { slug }),
          route: p,
          sources: [file, ...extra],
          sitemapGroup: group,
        });
      }
    } else {
      const componentFile = componentFiles[routeComponents[p]];
      pushUrl({
        url: p,
        route: p,
        sources: componentFile ? [componentFile] : [],
        sitemapGroup: sitemapGroupForStaticRoute(p),
      });
    }
  }

  // Country hubs driven by COUNTRY_HUBS keys
  for (const code of Object.keys(COUNTRY_HUBS)) {
    const url = `/${code}`;
    pushUrl({
      url,
      route: url,
      sources: ['src/pages/CountryHubPage.jsx', 'src/data/countryHubs.js'],
      sitemapGroup: 'core',
    });
  }

  // Root-level strategic locations (separate dir from /locations/:slug)
  for (const item of readJsonCollectionItems('strategic-locations')) {
    const url = `/${item.slug}`;
    const cfg = COLLECTION_CONFIG['strategic-locations'];
    pushUrl({
      url,
      route: url,
      sources: [item.relPath, ...cfg.extra],
      sitemapGroup: cfg.sitemapGroup,
      ...(item.data?.lastmod ? { lastmod: item.data.lastmod } : {}),
    });
  }

  // Root-level legacy restorations
  for (const item of readJsonCollectionItems('legacy')) {
    const url = `/${item.slug}`;
    const cfg = COLLECTION_CONFIG.legacy;
    pushUrl({
      url,
      route: url,
      sources: [item.relPath, ...cfg.extra],
      sitemapGroup: cfg.sitemapGroup,
      ...(item.data?.lastmod ? { lastmod: item.data.lastmod } : {}),
    });
  }

  return { routePaths, urls, errors };
}
