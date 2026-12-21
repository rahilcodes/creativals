// Shared programmatic JSON loader supporting:
// 1. Synchronous preloaded map (RESOLVED_DATA) for zero-mismatch SSR + hydrateRoot
// 2. Lazy per-slug dynamic import via import.meta.glob('./*/items/*.json') for SPA navigation
// 3. Lightweight build-generated collection manifests (./*/manifest.json) for hubs

const ITEM_LOADERS = import.meta.glob('./*/items/*.json');
const MANIFEST_MODULES = import.meta.glob('./*/manifest.json', { eager: true });

const RESOLVED_DATA = new Map();
const RESOLVED_LABELS = new Map();

const COLLECTION_INDEX = new Map();
for (const key of Object.keys(ITEM_LOADERS)) {
  const m = key.match(/^\.\/([^/]+)\/items\/([^/]+)\.json$/);
  if (!m) continue;
  const [, collection, slug] = m;
  if (!COLLECTION_INDEX.has(collection)) COLLECTION_INDEX.set(collection, new Set());
  COLLECTION_INDEX.get(collection).add(slug);
}

export const PREFIX_TO_COLLECTION = {
  '/tools/': 'tools',
  '/solutions/': 'solutions',
  '/guides/': 'guides',
  '/compare/': 'compare',
  '/playbooks/': 'playbooks',
  '/glossary/': 'glossary',
  '/locations/': 'locations',
};

export function getCollectionSlugs(collection) {
  const set = COLLECTION_INDEX.get(collection);
  return set ? [...set].sort() : [];
}

export function hasCollectionSlug(collection, slug) {
  return Boolean(COLLECTION_INDEX.get(collection)?.has(slug));
}

export function hasCollectionItems(collection) {
  return (COLLECTION_INDEX.get(collection)?.size || 0) > 0;
}

export function getCollectionManifest(collection) {
  const mod = MANIFEST_MODULES[`./${collection}/manifest.json`];
  const list = mod?.default ?? mod;
  return Array.isArray(list) ? list : [];
}

export function setResolvedLabel(pathname, label) {
  if (!pathname || !label) return;
  const clean = pathname.replace(/\/+$/, '') || '/';
  RESOLVED_LABELS.set(clean, label);
}

export function getResolvedLabel(pathname) {
  if (!pathname) return null;
  const clean = pathname.replace(/\/+$/, '') || '/';
  return RESOLVED_LABELS.get(clean) || null;
}

export function getPreloadedItem(collection, slug) {
  if (!collection || !slug) return null;
  return RESOLVED_DATA.get(`${collection}:${slug}`) || null;
}

export function setPreloadedItem(collection, slug, data, routePath) {
  if (!collection || !slug || !data) return;
  RESOLVED_DATA.set(`${collection}:${slug}`, data);
  const label = data.breadcrumbLabel || data.shortTitle || data.h1 || data.title;
  if (label) {
    if (routePath) setResolvedLabel(routePath, label);
    if (data.route) setResolvedLabel(data.route, label);
  }
}

export async function loadItem(collection, slug) {
  if (!collection || !slug) return null;
  const cached = getPreloadedItem(collection, slug);
  if (cached) return cached;
  const loader = ITEM_LOADERS[`./${collection}/items/${slug}.json`];
  if (!loader) return null;
  const mod = await loader();
  const data = mod?.default ?? mod;
  if (data) setPreloadedItem(collection, slug, data);
  return data || null;
}

export function resolveProgrammaticTarget(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  for (const [prefix, collection] of Object.entries(PREFIX_TO_COLLECTION)) {
    if (clean.startsWith(prefix)) {
      const slug = clean.slice(prefix.length);
      if (slug && !slug.includes('/')) return { collection, slug, route: clean };
    }
  }
  const rootSlug = clean.slice(1);
  if (rootSlug && !rootSlug.includes('/')) {
    if (hasCollectionSlug('strategic-locations', rootSlug)) {
      return { collection: 'strategic-locations', slug: rootSlug, route: clean };
    }
    if (hasCollectionSlug('legacy', rootSlug)) {
      return { collection: 'legacy', slug: rootSlug, route: clean };
    }
  }
  return null;
}

export async function preloadCollectionItem(pathname) {
  const target = resolveProgrammaticTarget(pathname);
  if (!target) return null;
  const data = await loadItem(target.collection, target.slug);
  if (data) setPreloadedItem(target.collection, target.slug, data, target.route);
  return data;
}
