// Build-blocking quality, anti-cannibalization, anti-spam & sitemap gate.
// Usage:
//   node scripts/validate-pseo.js --stage=source
//   node scripts/validate-pseo.js --stage=dist
//   node scripts/validate-pseo.js            (runs source, plus dist if dist/sitemap.xml exists)

import fs from 'fs';
import path from 'path';
import {
  COLLECTION_CONFIG,
  NOINDEX_ROUTES,
  REPO_ROOT,
  expandPattern,
  getExpandedRoutes,
  readJsonCollectionItems,
} from './routes.js';
import { COUNTRY_HUBS } from '../src/data/countryHubs.js';

const PUBLIC_DIR = path.join(REPO_ROOT, 'public');
const DIST_DIR = path.join(REPO_ROOT, 'dist');

const args = process.argv.slice(2);
const stageArg = args.find((a) => a.startsWith('--stage='))?.split('=')[1] || 'auto';

const PROGRAMMATIC_COLLECTIONS = [
  'tools',
  'solutions',
  'guides',
  'compare',
  'playbooks',
  'glossary',
  'locations',
  'strategic-locations',
  'legacy',
];

const FORBIDDEN_VERTICAL_SLUGS = new Set([
  'logistics',
  'manufacturing',
  'jewelry-retail',
  'jewellery-retail',
]);

// Exact disallowed external client domains from 04_client_domain_verification_register.csv ("NO — ...")
const DISALLOWED_DOMAINS = new Set([
  'aurora-realtors.com',
  'broadwaycafe.live',
  'cmrgroupofschools.in',
  'dentistpro.in',
  'etechrepair.in',
  'forklyft.io',
  'geotens.com',
  'geotens.in',
  'globalmetalscrapbuyers.com',
  'janasangarshana.com',
  'kekaschools.com',
  'khalijeb.com',
  'ladyfauziaco.com',
  'menu.hotelskyinternational.in',
  'nearmeeats.com',
  'newsadmin1.bestnearme.us',
  'offer.petstores.co.in',
  'old.cmrcp.ac.in',
  'old.cmrgroup.edu.in',
  'petstores.co.in',
  'polisiq.in',
  'promarkprojects.com',
  'shop.dentistpro.in',
  'teakwork.in',
  'teakworkindia.com',
  'xpressionsfl.com',
  'z6rshoes.com',
  'zilma.in',
  'admission.collegelibrary.info',
  'app.cmrhighschool.com',
  'app.mailprosolution.com',
  'broadwaycafe.in',
  'c.decentlodge.in',
  'cmrtl.besure.today',
  'collegelibrary.info',
  'luminaprism.com',
  'luxorinterior.com',
  'media39.com',
  'salsabilbeauty.com',
  'scrapdealerinhyderabad.com',
  'umahender.com',
  'bestnearme.us',
  'cmrgroup.org',
  'gitam.edu',
  'hotel.creativals.in',
  'teakstudio.in',
]);

const FORBIDDEN_CLAIM_PATTERNS = [
  { label: 'guaranteed #1', re: /\bguaranteed\s*#?\s*1\b/i },
  { label: 'guaranteed rank 1', re: /\bguaranteed\s+rank\s*1\b/i },
  { label: 'first-page guarantee', re: /\bfirst[- ]page\s+guarantee\b/i },
  { label: 'cheap seo', re: /\bcheap\s+seo\b/i },
  { label: 'unverified "more than 300" claim', re: /\bmore\s+than\s+300\b/i },
  { label: 'unverified "300+" claim', re: /\b300\+\s*(?:live|client|wordpress|wp|build|site|brand|project|website)/i },
  { label: 'fabricated +971 UAE phone', re: /\+971[\s-]?\d{2}/ },
];

const decodeEntities = (str = '') =>
  String(str)
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rarr;/g, '→');

const stripTags = (html = '') =>
  decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<header[\s\S]*?<\/header>/gi, ' ')
      .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
      .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

const tokenizeWords = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

const make5Grams = (words) => {
  const grams = new Set();
  if (words.length < 5) return grams;
  for (let i = 0; i <= words.length - 5; i++) {
    grams.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]} ${words[i + 4]}`);
  }
  return grams;
};

const jaccardSimilarity = (setA, setB) => {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  const [smaller, larger] = setA.size <= setB.size ? [setA, setB] : [setB, setA];
  for (const g of smaller) {
    if (larger.has(g)) inter++;
  }
  const union = setA.size + setB.size - inter;
  return union > 0 ? inter / union : 0;
};

function isDisallowedHref(href = '') {
  if (!/^https?:\/\//i.test(href)) return null;
  try {
    const host = new URL(href).hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'hostingersite.com' || host.endsWith('.hostingersite.com')) return host;
    if (DISALLOWED_DOMAINS.has(host)) return host;
  } catch {
    return null;
  }
  return null;
}

function checkForbiddenText(text, contextLabel, errors) {
  for (const { label, re } of FORBIDDEN_CLAIM_PATTERNS) {
    if (re.test(text)) {
      errors.push(`${contextLabel}: forbidden claim (${label})`);
    }
  }
}

function extractJsonText(itemData) {
  const parts = [];
  if (itemData.h1) parts.push(itemData.h1);
  if (itemData.heroSub) parts.push(itemData.heroSub);
  if (Array.isArray(itemData.sections)) {
    for (const sec of itemData.sections) {
      if (sec.heading) parts.push(sec.heading);
      if (sec.body) parts.push(stripTags(sec.body));
      if (Array.isArray(sec.paragraphs)) parts.push(...sec.paragraphs);
      if (Array.isArray(sec.bullets)) parts.push(...sec.bullets);
    }
  }
  if (itemData.table) {
    if (itemData.table.title) parts.push(itemData.table.title);
    if (itemData.table.subtitle) parts.push(itemData.table.subtitle);
    if (Array.isArray(itemData.table.rows)) {
      for (const row of itemData.table.rows) {
        parts.push(...(Array.isArray(row) ? row : Object.values(row)));
      }
    }
  }
  const listItems = itemData.steps || itemData.checklist;
  if (Array.isArray(listItems)) {
    for (const it of listItems) {
      if (typeof it === 'string') parts.push(it);
      else {
        if (it.title) parts.push(it.title);
        if (it.step) parts.push(it.step);
        if (it.desc) parts.push(it.desc);
        if (it.body) parts.push(it.body);
      }
    }
  }
  if (Array.isArray(itemData.faqs)) {
    for (const f of itemData.faqs) {
      if (f.q) parts.push(f.q);
      if (f.a) parts.push(f.a);
    }
  }
  return parts.join(' ');
}

function validateSitemapDirectory(baseDir, errors) {
  const indexPath = path.join(baseDir, 'sitemap.xml');
  if (!fs.existsSync(indexPath)) {
    errors.push(`${path.relative(REPO_ROOT, indexPath)} does not exist`);
    return;
  }
  const indexXml = fs.readFileSync(indexPath, 'utf8');
  if (!/<sitemapindex\b/i.test(indexXml)) {
    errors.push(`${path.relative(REPO_ROOT, indexPath)} must be a <sitemapindex>`);
    return;
  }
  const childLocs = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
  if (childLocs.length === 0) {
    errors.push(`${path.relative(REPO_ROOT, indexPath)} references 0 child sitemaps`);
    return;
  }

  for (const loc of childLocs) {
    let pathname;
    try {
      pathname = new URL(loc).pathname.replace(/^\/+/, '');
    } catch {
      errors.push(`Invalid child sitemap <loc>: ${loc}`);
      continue;
    }
    const childPath = path.join(baseDir, pathname);
    if (!fs.existsSync(childPath)) {
      errors.push(`Missing child sitemap file: ${path.relative(REPO_ROOT, childPath)}`);
      continue;
    }
    const childXml = fs.readFileSync(childPath, 'utf8');
    if (!/<urlset\b/i.test(childXml)) {
      errors.push(`Child sitemap ${pathname} is not a valid <urlset>`);
      continue;
    }
    const urlLocs = [...childXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
    if (urlLocs.length === 0) {
      errors.push(`Child sitemap ${pathname} has 0 URLs (empty child sitemaps must be omitted)`);
    }
    for (const u of urlLocs) {
      try {
        const p = new URL(u).pathname.replace(/\/+$/, '') || '/';
        if (NOINDEX_ROUTES.has(p)) {
          errors.push(`Noindex route ${p} leaked into ${pathname}`);
        }
      } catch {
        errors.push(`Invalid URL <loc> in ${pathname}: ${u}`);
      }
    }
  }
}

function validateSource() {
  const errors = [];
  const { urls, errors: routeErrors } = getExpandedRoutes();
  errors.push(...routeErrors);

  // Check for forbidden industry slugs in routes
  for (const { url } of urls) {
    for (const bad of FORBIDDEN_VERTICAL_SLUGS) {
      if (url === `/industries/${bad}` || url.endsWith(`-for-${bad}`)) {
        errors.push(`Forbidden vertical route detected: ${url}`);
      }
    }
  }

  const seenKeywords = new Map();
  const seenTitles = new Map();
  const seenDescs = new Map();

  for (const col of PROGRAMMATIC_COLLECTIONS) {
    const items = readJsonCollectionItems(col);
    const cfg = COLLECTION_CONFIG[col];
    const gramsList = [];

    for (const { slug, relPath, data } of items) {
      const route = data.route || expandPattern(cfg.routePattern, { slug });
      const title = decodeEntities(data.metaTitle || data.title || '');
      const desc = decodeEntities(data.metaDesc || data.description || '');
      const kw = (data.primaryKeyword || '').trim().toLowerCase();

      for (const bad of FORBIDDEN_VERTICAL_SLUGS) {
        if (
          slug.includes(bad) ||
          (data.vertical && String(data.vertical).toLowerCase() === bad)
        ) {
          errors.push(`${relPath}: forbidden vertical "${bad}"`);
        }
      }

      if (!title) errors.push(`${relPath}: missing metaTitle/title`);
      else {
        if (title.length > 60) errors.push(`${relPath}: title exceeds 60 chars (${title.length})`);
        if (seenTitles.has(title)) errors.push(`${relPath}: duplicate title with ${seenTitles.get(title)}`);
        seenTitles.set(title, route);
      }

      if (!desc) errors.push(`${relPath}: missing metaDesc/description`);
      else {
        if (desc.length > 155) errors.push(`${relPath}: description exceeds 155 chars (${desc.length})`);
        if (seenDescs.has(desc)) errors.push(`${relPath}: duplicate description with ${seenDescs.get(desc)}`);
        seenDescs.set(desc, route);
      }

      if (!kw) {
        errors.push(`${relPath}: missing primaryKeyword`);
      } else {
        if (seenKeywords.has(kw)) {
          errors.push(`${relPath}: primaryKeyword "${kw}" cannibalizes ${seenKeywords.get(kw)}`);
        }
        seenKeywords.set(kw, route);
      }

      const fullText = extractJsonText(data);
      const words = tokenizeWords(fullText);
      const minWords = col === 'tools' ? 400 : 650;
      if (words.length < minWords) {
        errors.push(`${relPath}: word count ${words.length} < ${minWords} minimum`);
      }

      checkForbiddenText(`${title} ${desc} ${fullText}`, relPath, errors);

      const rawJson = JSON.stringify(data);
      for (const m of rawJson.matchAll(/https?:\/\/[^\s"'<>\\]+/gi)) {
        const badHost = isDisallowedHref(m[0]);
        if (badHost) errors.push(`${relPath}: disallowed external domain "${badHost}"`);
      }

      gramsList.push({ slug, relPath, grams: make5Grams(words) });
    }

    // Pairwise 5-gram Jaccard within collection
    for (let i = 0; i < gramsList.length; i++) {
      for (let j = i + 1; j < gramsList.length; j++) {
        const sim = jaccardSimilarity(gramsList[i].grams, gramsList[j].grams);
        if (sim >= 0.4) {
          errors.push(
            `${col}: 5-gram Jaccard ${sim.toFixed(3)} >= 0.40 between ${gramsList[i].slug} and ${gramsList[j].slug}`
          );
        }
      }
    }
  }

  // Scan public/sitemap.xml
  validateSitemapDirectory(PUBLIC_DIR, errors);

  // Scan core source data files for forbidden claims & disallowed hrefs
  const dataDir = path.join(REPO_ROOT, 'src/data');
  if (fs.existsSync(dataDir)) {
    for (const file of fs.readdirSync(dataDir)) {
      if (!file.endsWith('.js')) continue;
      const abs = path.join(dataDir, file);
      const content = fs.readFileSync(abs, 'utf8');
      checkForbiddenText(content, `src/data/${file}`, errors);
      for (const m of content.matchAll(/https?:\/\/[^\s"'`<>\\]+/gi)) {
        const badHost = isDisallowedHref(m[0]);
        if (badHost) errors.push(`src/data/${file}: disallowed domain reference "${badHost}"`);
      }
    }
  }

  return errors;
}

const EXEMPT_SHORT_EXACT = new Set([
  '/contact',
  '/join-us',
  '/blog',
  '/privacy-policy',
  '/terms-of-service',
]);

const NEW_GEO_HUBS = new Set(['/au', '/my', '/gy', '/fl']);

function isPseoWordGateRoute(route) {
  if (NOINDEX_ROUTES.has(route)) return false;
  if (NEW_GEO_HUBS.has(route) && Object.prototype.hasOwnProperty.call(COUNTRY_HUBS, route.slice(1))) {
    return true;
  }
  const prefixes = ['/tools/', '/solutions/', '/guides/', '/compare/', '/playbooks/', '/glossary/', '/locations/'];
  if (prefixes.some((p) => route.startsWith(p))) return true;
  const hubs = ['/tools', '/solutions', '/guides', '/compare', '/playbooks', '/glossary', '/locations'];
  if (hubs.includes(route)) return true;

  // Root-level strategic locations & legacy restorations
  const slug = route.slice(1);
  if (slug && !slug.includes('/')) {
    const stratPath = path.join(REPO_ROOT, 'src/data/strategic-locations/items', `${slug}.json`);
    const legPath = path.join(REPO_ROOT, 'src/data/legacy/items', `${slug}.json`);
    if (fs.existsSync(stratPath) || fs.existsSync(legPath)) return true;
  }
  return false;
}

function getCollectionForDistRoute(route) {
  for (const [col, cfg] of Object.entries(COLLECTION_CONFIG)) {
    if (col === 'strategic-locations' || col === 'legacy') {
      const slug = route.slice(1);
      if (slug && !slug.includes('/') && fs.existsSync(path.join(REPO_ROOT, 'src/data', col, 'items', `${slug}.json`))) {
        return col;
      }
    } else {
      const prefix = cfg.routePattern.replace(':slug', '');
      if (route.startsWith(prefix)) return col;
    }
  }
  return null;
}

function validateDist() {
  const errors = [];
  if (!fs.existsSync(DIST_DIR)) {
    errors.push('dist/ directory does not exist — run "npm run build" first');
    return errors;
  }

  validateSitemapDirectory(DIST_DIR, errors);

  // Check dist/404.html robots meta count === 1
  const notFoundPath = path.join(DIST_DIR, '404.html');
  if (!fs.existsSync(notFoundPath)) {
    errors.push('dist/404.html is missing');
  } else {
    const nfHtml = fs.readFileSync(notFoundPath, 'utf8');
    const robotsTags = nfHtml.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/gi) || [];
    if (robotsTags.length !== 1) {
      errors.push(`dist/404.html must have exactly 1 <meta name="robots"> tag (found ${robotsTags.length})`);
    } else if (!/noindex/i.test(robotsTags[0])) {
      errors.push(`dist/404.html robots meta must contain noindex: ${robotsTags[0]}`);
    }
  }

  const { urls } = getExpandedRoutes();
  const seenTitles = new Map();
  const seenDescs = new Map();
  const collectionMains = new Map();

  for (const { url: route } of urls) {
    const snapFile = route === '/' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, route.slice(1) + '.html');
    if (!fs.existsSync(snapFile)) {
      errors.push(`Missing prerendered snapshot: ${path.relative(REPO_ROOT, snapFile)}`);
      continue;
    }
    const raw = fs.readFileSync(snapFile, 'utf8');
    const isNoindex = NOINDEX_ROUTES.has(route);

    const title = decodeEntities((raw.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').trim();
    const desc = decodeEntities(
      (raw.match(/<meta\b[^>]*\bname=["']description["'][^>]*\bcontent=["']([^"']*)["']/i) ||
        raw.match(/<meta\b[^>]*\bcontent=["']([^"']*)["'][^>]*\bname=["']description["']/i) ||
        [])[1] || ''
    ).trim();
    const h1Count = (raw.match(/<h1[\s>]/gi) || []).length;

    if (h1Count !== 1) {
      errors.push(`${route}: expected 1 <h1>, found ${h1Count}`);
    }

    if (!isNoindex) {
      if (!title) errors.push(`${route}: missing <title>`);
      else {
        if (title.length > 60) errors.push(`${route}: <title> ${title.length} chars (> 60): "${title}"`);
        if (seenTitles.has(title)) errors.push(`${route}: duplicate <title> with ${seenTitles.get(title)}`);
        seenTitles.set(title, route);
      }

      if (!desc) errors.push(`${route}: missing <meta name="description">`);
      else {
        if (desc.length > 155) errors.push(`${route}: description ${desc.length} chars (> 155)`);
        if (seenDescs.has(desc)) errors.push(`${route}: duplicate description with ${seenDescs.get(desc)}`);
        seenDescs.set(desc, route);
      }
    }

    // Extract <main> for word count, Jaccard, and claim checks
    const mainMatch = raw.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : raw;
    const mainText = stripTags(mainHtml);
    const mainWords = tokenizeWords(mainText);

    if (isPseoWordGateRoute(route) && !EXEMPT_SHORT_EXACT.has(route)) {
      const isToolDetail = route.startsWith('/tools/');
      const minWords = isToolDetail ? 400 : 650;
      if (mainWords.length < minWords) {
        errors.push(`${route}: <main> word count ${mainWords.length} < ${minWords} minimum`);
      }
      if (isToolDetail) {
        const hasInteractiveMarker = /data-tool-interactive/i.test(mainHtml);
        const hasInteractiveControl = /<(?:input|select|button)\b/i.test(mainHtml);
        if (!hasInteractiveMarker || !hasInteractiveControl) {
          errors.push(`${route}: tool page missing interactive state ([data-tool-interactive] + input/select/button)`);
        }
      }

      const col = getCollectionForDistRoute(route);
      if (col) {
        if (!collectionMains.has(col)) collectionMains.set(col, []);
        collectionMains.get(col).push({ route, grams: make5Grams(mainWords) });
      }
    }

    // Disallowed <a href> check in rendered HTML
    for (const m of raw.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
      const badHost = isDisallowedHref(m[1]);
      if (badHost) errors.push(`${route}: rendered <a href> links to disallowed domain "${badHost}"`);
    }

    checkForbiddenText(mainText, route, errors);
  }

  // Pairwise 5-gram Jaccard on rendered <main> text within each collection
  for (const [col, entries] of collectionMains.entries()) {
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const sim = jaccardSimilarity(entries[i].grams, entries[j].grams);
        if (sim >= 0.4) {
          errors.push(
            `${col} (dist <main>): 5-gram Jaccard ${sim.toFixed(3)} >= 0.40 between ${entries[i].route} and ${entries[j].route}`
          );
        }
      }
    }
  }

  return errors;
}

const runSource = stageArg === 'source' || stageArg === 'auto';
const runDist = stageArg === 'dist' || (stageArg === 'auto' && fs.existsSync(path.join(DIST_DIR, 'sitemap.xml')));

const allErrors = [];
if (runSource) {
  console.log('🔍 Running validate-pseo (--stage=source)...');
  allErrors.push(...validateSource());
}
if (runDist) {
  console.log('🔍 Running validate-pseo (--stage=dist)...');
  allErrors.push(...validateDist());
}

if (allErrors.length) {
  console.error(`\n❌ validate-pseo failed with ${allErrors.length} error(s):`);
  allErrors.forEach((e) => console.error('   - ' + e));
  process.exit(1);
}

console.log('✅ validate-pseo passed cleanly.');
