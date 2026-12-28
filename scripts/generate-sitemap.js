// Sitemap + robots.txt + programmatic manifest generator — runs automatically before every build ("prebuild").
//
// The router (src/App.jsx) and per-slug JSON collections (src/data/*/items/*.json)
// are the single source of truth. Never hand-edit public/sitemap.xml or child sitemaps.

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import {
  COLLECTION_CONFIG,
  NOINDEX_ROUTES,
  REPO_ROOT,
  expandPattern,
  getExpandedRoutes,
  readJsonCollectionItems,
} from './routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://creativals.com';

const SITEMAP_GROUPS = [
  'core',
  'services',
  'industries',
  'solutions',
  'tools',
  'guides',
  'compare',
  'locations',
  'clients',
  'case-studies',
  'playbooks',
  'glossary',
  'blog',
];

// ── 0. Generate lightweight hub manifests (src/data/<collection>/manifest.json) ──
for (const [collection, cfg] of Object.entries(COLLECTION_CONFIG)) {
  const items = readJsonCollectionItems(collection);
  const manifest = items.map(({ slug, data }) => ({
    slug,
    route: data.route || expandPattern(cfg.routePattern, { slug }),
    title: data.title || data.metaTitle || data.h1 || slug,
    h1: data.h1 || data.title || slug,
    eyebrow: data.eyebrow || '',
    heroSub: data.heroSub || data.metaDesc || '',
    category: data.category || data.vertical || data.service || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    primaryKeyword: data.primaryKeyword || '',
  }));
  const colDir = path.join(REPO_ROOT, 'src/data', collection);
  fs.mkdirSync(colDir, { recursive: true });
  fs.writeFileSync(path.join(colDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}

// ── 1+2. Routes from the router + dynamic collections ────────────────────────
const { routePaths, urls: allUrls, errors } = getExpandedRoutes();

// v3.7 reversible crawl-budget focus: exclude 28 zero-impression (90d GSC)
// /locations/* URLs from sitemap-locations.xml (they also emit noindex, follow
// in src/pages/LocationDetailPage.jsx). Remove entries to re-enable anytime.
const DEFERRED_ZERO_IMPRESSION_LOCATIONS = new Set([
  '/locations/abu-dhabi',
  '/locations/andaman-and-nicobar-islands',
  '/locations/andhra-pradesh',
  '/locations/assam',
  '/locations/coimbatore',
  '/locations/dadra-and-nagar-haveli-and-daman-and-diu',
  '/locations/delhi-ncr',
  '/locations/goa',
  '/locations/haryana',
  '/locations/jharkhand',
  '/locations/kolkata',
  '/locations/madhya-pradesh',
  '/locations/maharashtra',
  '/locations/manipur',
  '/locations/meghalaya',
  '/locations/mizoram',
  '/locations/odisha',
  '/locations/puducherry',
  '/locations/punjab',
  '/locations/rajasthan',
  '/locations/surat',
  '/locations/tamil-nadu',
  '/locations/telangana',
  '/locations/uttar-pradesh',
  '/locations/uttarakhand',
  '/locations/vijayawada',
  '/locations/visakhapatnam',
  '/locations/west-bengal',
]);

// Exclude noindex thin/teaser/unpopulated hub routes + deferred 0-impression locations from sitemaps
const urls = allUrls.filter(({ url }) => !NOINDEX_ROUTES.has(url) && !DEFERRED_ZERO_IMPRESSION_LOCATIONS.has(url));

// ── Real <lastmod> from git: single git log pass + dirtyFiles override ───────
const today = new Date().toISOString().split('T')[0];

let dirtyFiles = new Set();
try {
  dirtyFiles = new Set(
    execSync('git status --porcelain', { cwd: REPO_ROOT, encoding: 'utf8' })
      .split(/\r?\n/)
      .map((l) => l.slice(3).trim().replace(/^"|"$/g, '').replace(/\\/g, '/'))
      .filter(Boolean)
  );
} catch {
  /* not a git checkout — every lastmod falls back to today */
}

const gitFileDates = new Map();
try {
  const logOut = execSync('git log --name-only --format=GITDATE:%cI', {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
  let currentDate = today;
  for (const line of logOut.split(/\r?\n/)) {
    if (line.startsWith('GITDATE:')) {
      currentDate = line.slice(8).trim().split('T')[0] || today;
    } else if (line.trim()) {
      const rel = line.trim().replace(/^"|"$/g, '').replace(/\\/g, '/');
      if (!gitFileDates.has(rel)) {
        gitFileDates.set(rel, currentDate);
      }
    }
  }
} catch {
  /* fall through to today */
}

const gitLastTouched = (file) => {
  if (dirtyFiles.has(file)) return today;
  return gitFileDates.get(file) || today;
};

const lastmodFor = (sources, itemLastmod) => {
  if (itemLastmod && /^\d{4}-\d{2}-\d{2}/.test(itemLastmod)) {
    return itemLastmod.slice(0, 10);
  }
  const dates = (sources || []).map(gitLastTouched);
  return dates.length ? dates.sort().at(-1) : today;
};

// ── 3. Validate: every sitemap URL must match a real router route ────────────
const matchesRoute = (url, route) => {
  if (!route.includes(':')) return url === route;
  const regex = new RegExp(
    '^' +
      route
        .split('/')
        .map((seg) => (seg.startsWith(':') ? '[^/]+' : seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
        .join('/') +
      '$'
  );
  return regex.test(url);
};

const rows = urls.map(({ url, route, sources, sitemapGroup, lastmod }) => ({
  url,
  route,
  sitemapGroup: sitemapGroup || 'core',
  lastmod: lastmodFor(sources, lastmod),
  ok: routePaths.some((r) => matchesRoute(url, r)),
}));
rows.filter((r) => !r.ok).forEach((r) => errors.push(`Sitemap URL ${r.url} matches no route`));

if (errors.length) {
  console.error('❌ Sitemap generation failed:');
  errors.forEach((e) => console.error('   - ' + e));
  process.exit(1);
}

// ── 4. Write segmented child sitemaps + <sitemapindex> in public/sitemap.xml ─
const publicDir = path.join(__dirname, '../public');
fs.mkdirSync(publicDir, { recursive: true });

const grouped = new Map();
for (const g of SITEMAP_GROUPS) grouped.set(g, []);
for (const row of rows) {
  const g = grouped.has(row.sitemapGroup) ? row.sitemapGroup : 'core';
  grouped.get(g).push(row);
}

const activeSitemaps = [];
for (const group of SITEMAP_GROUPS) {
  const groupRows = grouped.get(group) || [];
  const fileName = `sitemap-${group}.xml`;
  const filePath = path.join(publicDir, fileName);

  if (groupRows.length === 0) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    continue;
  }

  const entries = groupRows
    .map(
      ({ url, lastmod }) => `  <url>
    <loc>${BASE_URL}${url === '/' ? '/' : url}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const childXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
  fs.writeFileSync(filePath, childXml);

  const maxLastmod = groupRows.map((r) => r.lastmod).sort().at(-1) || today;
  activeSitemaps.push({ fileName, lastmod: maxLastmod, count: groupRows.length });
}

const indexEntries = activeSitemaps
  .map(
    ({ fileName, lastmod }) => `  <sitemap>
    <loc>${BASE_URL}/${fileName}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
  )
  .join('\n');

const sitemapIndexXML = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexEntries}
</sitemapindex>
`;
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapIndexXML);

// ── 5. Write robots.txt ──────────────────────────────────────────────────────
fs.writeFileSync(
  path.join(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${BASE_URL}/sitemap.xml\n`
);

// ── 6. Report ────────────────────────────────────────────────────────────────
console.log(`✅ sitemap.xml (<sitemapindex>) — ${activeSitemaps.length} child sitemaps, ${urls.length} total indexable URLs:`);
for (const sm of activeSitemaps) {
  console.log(`   - ${sm.fileName.padEnd(28)} ${String(sm.count).padStart(4)} URLs (lastmod ${sm.lastmod})`);
}
if (NOINDEX_ROUTES.size > 0) {
  console.log(`ℹ️ Excluded ${NOINDEX_ROUTES.size} noindex route(s): ${[...NOINDEX_ROUTES].join(', ')}`);
}
console.log('✅ robots.txt regenerated');
