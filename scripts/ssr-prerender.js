// Hybrid SSR + Puppeteer snapshot prerendering — runs automatically after every build ("postbuild").
//
// 1. Compiles src/entry-server.jsx into dist-ssr/ via Vite SSR build.
// 2. Renders programmatic & detail routes via Node renderToString (fast: < 10s for 600+ routes).
// 3. Renders core interactive/flagship pages + collection hubs + 404.html via Puppeteer.
// 4. Strips shell default meta tags before injecting per-route <head>, traverses
//    dist/.vite/manifest.json for modulepreload + inlined CSS, and validates raw output.

import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build as viteBuild } from 'vite';
import puppeteer from 'puppeteer';
import { NOINDEX_ROUTES, getExpandedRoutes } from './routes.js';
import { COUNTRY_HUBS } from '../src/data/countryHubs.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, '..');
const DIST = path.join(REPO_ROOT, 'dist');
const DIST_SSR = path.join(REPO_ROOT, 'dist-ssr');
const PORT = 4179;
const CONCURRENCY = 4;

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif',
  '.mp4': 'video/mp4', '.json': 'application/json', '.xml': 'application/xml',
  '.txt': 'text/plain', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

const ROUTE_KEY_TO_PAGE_FILE = {
  ServicesPage: 'src/pages/ServicesPage.jsx',
  HyderabadAgencyPage: 'src/pages/HyderabadAgencyPage.jsx',
  SeoCompanyHyderabadPage: 'src/pages/SeoCompanyHyderabadPage.jsx',
  WebDevHyderabadPage: 'src/pages/WebDevHyderabadPage.jsx',
  ResultsPage: 'src/pages/ResultsPage.jsx',
  IndustriesPage: 'src/pages/IndustriesPage.jsx',
  PricingPage: 'src/pages/PricingPage.jsx',
  AboutPage: 'src/pages/AboutPage.jsx',
  ApproachPage: 'src/pages/ApproachPage.jsx',
  JoinUsPage: 'src/pages/JoinUsPage.jsx',
  ProductsPage: 'src/pages/ProductsPage.jsx',
  ExperimentsPage: 'src/pages/ExperimentsPage.jsx',
  PlaybooksPage: 'src/pages/PlaybooksPage.jsx',
  PlaybookDetailPage: 'src/pages/PlaybookDetailPage.jsx',
  ResourcesPage: 'src/pages/ResourcesPage.jsx',
  BlogPage: 'src/pages/BlogPage.jsx',
  BlogArticlePage: 'src/pages/BlogArticlePage.jsx',
  ContactPage: 'src/pages/ContactPage.jsx',
  ServicePage: 'src/pages/ServicePage.jsx',
  IndustryPage: 'src/pages/IndustryPage.jsx',
  CaseStudiesPage: 'src/pages/CaseStudiesPage.jsx',
  CaseStudyDetailPage: 'src/pages/CaseStudyDetailPage.jsx',
  ClientsHubPage: 'src/pages/ClientsHubPage.jsx',
  ClientProfilePage: 'src/pages/ClientProfilePage.jsx',
  CountryHubPage: 'src/pages/CountryHubPage.jsx',
  ToolsHubPage: 'src/pages/ToolsHubPage.jsx',
  ToolDetailPage: 'src/pages/ToolDetailPage.jsx',
  SolutionsHubPage: 'src/pages/SolutionsHubPage.jsx',
  SolutionDetailPage: 'src/pages/SolutionDetailPage.jsx',
  GuidesHubPage: 'src/pages/GuidesHubPage.jsx',
  GuideDetailPage: 'src/pages/GuideDetailPage.jsx',
  CompareHubPage: 'src/pages/CompareHubPage.jsx',
  CompareDetailPage: 'src/pages/CompareDetailPage.jsx',
  GlossaryHubPage: 'src/pages/GlossaryHubPage.jsx',
  GlossaryDetailPage: 'src/pages/GlossaryDetailPage.jsx',
  LocationsHubPage: 'src/pages/LocationsHubPage.jsx',
  LocationDetailPage: 'src/pages/LocationDetailPage.jsx',
  LegacyLandingPage: 'src/pages/LegacyLandingPage.jsx',
  RianProfilePage: 'src/pages/RianProfilePage.jsx',
  RahilProfilePage: 'src/pages/RahilProfilePage.jsx',
  AhmedProfilePage: 'src/pages/AhmedProfilePage.jsx',
  FarhanProfilePage: 'src/pages/FarhanProfilePage.jsx',
  ShadabProfilePage: 'src/pages/ShadabProfilePage.jsx',
  PrivacyPolicyPage: 'src/pages/PrivacyPolicyPage.jsx',
  TermsPage: 'src/pages/TermsPage.jsx',
  NotFoundPage: 'src/pages/NotFoundPage.jsx',
};

const PUPPETEER_CORE_ROUTES = new Set([
  '/',
  '/services',
  '/pricing',
  '/contact',
  '/case-studies',
  '/clients',
  '/tools',
  '/solutions',
  '/guides',
  '/compare',
  '/playbooks',
  '/glossary',
  '/locations',
  ...Object.keys(COUNTRY_HUBS).map((c) => `/${c}`),
]);

const escAttr = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escHtml = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const snapshotPath = (route) =>
  route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.slice(1) + '.html');

function collectManifestAssets(chunkKey, manifest, seen = new Set(), jsAssets = new Set(), cssAssets = new Set()) {
  if (!chunkKey || seen.has(chunkKey) || !manifest[chunkKey]) return;
  seen.add(chunkKey);
  const entry = manifest[chunkKey];
  if (entry.file && entry.file.endsWith('.js') && !entry.isEntry) {
    jsAssets.add('/' + entry.file);
  }
  if (Array.isArray(entry.css)) {
    for (const c of entry.css) cssAssets.add('/' + c);
  }
  if (Array.isArray(entry.imports)) {
    for (const imp of entry.imports) {
      collectManifestAssets(imp, manifest, seen, jsAssets, cssAssets);
    }
  }
}

function finalizePuppeteerHtml(rawHtml, cssCache) {
  let out = '<!doctype html>\n' + rawHtml.replace(/^<!doctype html>/i, '').trim();
  // Strip Puppeteer-triggered live GTM script tag so the deferred loader runs normally for real visitors
  out = out.replace(/<script\b[^>]*googletagmanager\.com\/gtm\.js[^>]*><\/script>/gi, '');

  // Relocate large JSON-LD schema blocks to just before </head> so title, description,
  // robots, canonical, and hreflang remain in the first few KB of HTML.
  const collectedSchemas = [];
  out = out.replace(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, (m) => {
    collectedSchemas.push(m);
    return '';
  });

  const collectedCss = [];
  out = out.replace(
    /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["'](\/assets\/[^"']+\.css)["'])[^>]*>/gi,
    (full, href) => {
      if (!cssCache.has(href)) {
        const cssFile = path.join(DIST, href.slice(1));
        cssCache.set(href, fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : null);
      }
      const css = cssCache.get(href);
      if (css) {
        collectedCss.push(css);
        return '';
      }
      return full;
    }
  );
  const tailHead = [
    ...collectedSchemas,
    ...(collectedCss.length ? [`<style data-inlined-css="1">${collectedCss.join('\n')}</style>`] : []),
  ].join('\n');
  if (tailHead) {
    out = out.replace('</head>', `${tailHead}\n  </head>`);
  }
  return out;
}

function buildSsrHtml(route, { html, head }, shellHtml, manifest, cssCache, routeKey) {
  // Strip shell default metadata so per-route tags are never duplicated
  let out = shellHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\b[^>]*\bname=["'](?:description|keywords|abstract|robots|twitter:[^"']+)["'][^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*\bproperty=["']og:[^"']+["'][^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, '')
    .replace(/<link\b[^>]*\bdata-cx-hreflang=["']1["'][^>]*>\s*/gi, '');

  const canonical = head.canonical || `https://creativals.com${route === '/' ? '/' : route}`;
  const ogUrl = head.ogUrl || canonical;
  const ogImage = head.image || 'https://creativals.com/og-default.png';
  const robots = head.robotsContent || (head.noindex || NOINDEX_ROUTES.has(route) ? 'noindex, follow' : '');

  const headLines = [];
  if (head.title) headLines.push(`    <title>${escHtml(head.title)}</title>`);
  if (head.description) headLines.push(`    <meta name="description" content="${escAttr(head.description)}" />`);
  if (head.keywords) headLines.push(`    <meta name="keywords" content="${escAttr(head.keywords)}" />`);
  if (head.abstract) headLines.push(`    <meta name="abstract" content="${escAttr(head.abstract)}" />`);
  if (robots) headLines.push(`    <meta name="robots" content="${escAttr(robots)}" />`);
  headLines.push(`    <link rel="canonical" href="${escAttr(canonical)}" />`);

  if (Array.isArray(head.alternates)) {
    for (const alt of head.alternates) {
      if (alt?.hreflang && alt?.href) {
        headLines.push(
          `    <link rel="alternate" hreflang="${escAttr(alt.hreflang)}" href="${escAttr(alt.href)}" data-cx-hreflang="1" />`
        );
      }
    }
  }

  headLines.push(`    <meta property="og:type" content="${escAttr(head.ogType || 'website')}" />`);
  headLines.push(`    <meta property="og:site_name" content="Creativals" />`);
  headLines.push(`    <meta property="og:url" content="${escAttr(ogUrl)}" />`);
  headLines.push(`    <meta property="og:locale" content="${escAttr(head.ogLocale || 'en_IN')}" />`);
  if (head.title) headLines.push(`    <meta property="og:title" content="${escAttr(head.title)}" />`);
  if (head.description) headLines.push(`    <meta property="og:description" content="${escAttr(head.description)}" />`);
  headLines.push(`    <meta property="og:image" content="${escAttr(ogImage)}" />`);
  headLines.push(`    <meta property="og:image:width" content="1200" />`);
  headLines.push(`    <meta property="og:image:height" content="630" />`);
  if (head.ogAlt) headLines.push(`    <meta property="og:image:alt" content="${escAttr(head.ogAlt)}" />`);
  headLines.push(`    <meta name="twitter:card" content="summary_large_image" />`);
  if (head.title) headLines.push(`    <meta name="twitter:title" content="${escAttr(head.title)}" />`);
  if (head.description) headLines.push(`    <meta name="twitter:description" content="${escAttr(head.description)}" />`);
  headLines.push(`    <meta name="twitter:image" content="${escAttr(ogImage)}" />`);

  // Traverse manifest for entry + route page chunk CSS and JS modulepreload
  const jsAssets = new Set();
  const cssAssets = new Set();
  const seen = new Set();
  const entryKey = Object.keys(manifest).find((k) => manifest[k]?.isEntry) || 'index.html';
  collectManifestAssets(entryKey, manifest, seen, jsAssets, cssAssets);
  const pageFile = routeKey ? ROUTE_KEY_TO_PAGE_FILE[routeKey] : null;
  if (pageFile && manifest[pageFile]) {
    collectManifestAssets(pageFile, manifest, seen, jsAssets, cssAssets);
  }

  for (const href of [...jsAssets].sort()) {
    if (!out.includes(`href="${href}"`) && !out.includes(`src="${href}"`)) {
      headLines.push(`    <link rel="modulepreload" crossorigin="" href="${escAttr(href)}" />`);
    }
  }

  // Inline matched CSS from shell + manifest
  const collectedCss = [];
  const inlinedHrefs = new Set();
  out = out.replace(
    /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["'](\/assets\/[^"']+\.css)["'])[^>]*>\s*/gi,
    (full, href) => {
      cssAssets.add(href);
      return '';
    }
  );
  for (const href of cssAssets) {
    if (inlinedHrefs.has(href)) continue;
    inlinedHrefs.add(href);
    if (!cssCache.has(href)) {
      const cssFile = path.join(DIST, href.slice(1));
      cssCache.set(href, fs.existsSync(cssFile) ? fs.readFileSync(cssFile, 'utf8') : null);
    }
    const css = cssCache.get(href);
    if (css) collectedCss.push(css);
  }

  // Inject early SEO head tags right after theme-color meta (within first 2KB)
  const earlyBlock = headLines.join('\n');
  if (out.includes('<meta name="theme-color"')) {
    out = out.replace(/(<meta\b[^>]*name=["']theme-color["'][^>]*>)/i, `$1\n${earlyBlock}`);
  } else {
    out = out.replace('</head>', `${earlyBlock}\n  </head>`);
  }

  // Tail of <head>: JSON-LD schemas + inlined CSS
  const tailLines = [];
  if (head.breadcrumbSchema) {
    tailLines.push(`<script id="breadcrumb-schema" type="application/ld+json">${head.breadcrumbSchema}</script>`);
  }
  if (head.dynamicSchema) {
    tailLines.push(`<script id="dynamic-schema" type="application/ld+json">${head.dynamicSchema}</script>`);
  }
  if (collectedCss.length) {
    tailLines.push(`<style data-inlined-css="1">${collectedCss.join('\n')}</style>`);
  }
  if (tailLines.length) {
    out = out.replace('</head>', `${tailLines.join('\n')}\n  </head>`);
  }

  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  return out;
}

async function run() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    console.error('❌ dist/index.html not found — run "vite build" first.');
    process.exit(1);
  }

  const manifestPath = path.join(DIST, '.vite/manifest.json');
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : {};

  const { urls, errors } = getExpandedRoutes();
  if (errors.length) {
    errors.forEach((e) => console.error('❌ ' + e));
    process.exit(1);
  }

  const routes = urls.map((u) => u.url);
  const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  const cssCache = new Map();

  // Build SSR entry bundle
  console.log('🔨 Building SSR entry (src/entry-server.jsx)...');
  await viteBuild({
    root: REPO_ROOT,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
  });

  const ssrEntryUrl = pathToFileURL(path.join(DIST_SSR, 'entry-server.js')).href;
  const ssrEntry = await import(ssrEntryUrl);
  const { renderRoute: renderSsrRoute } = ssrEntry;

  // resolveRouteKey maps a route to its page chunk so that chunk's CSS is inlined
  // and its JS is modulepreloaded. Take it from the SSR bundle: the source module
  // uses extensionless imports that plain Node cannot resolve, so importing it
  // directly always failed and silently skipped every page chunk.
  const { resolveRouteKey } = typeof ssrEntry.resolveRouteKey === 'function'
    ? ssrEntry
    : await import(pathToFileURL(path.join(REPO_ROOT, 'src/routeLoaders.js')).href).catch(() => ({
        resolveRouteKey: () => null,
      }));
  if (typeof resolveRouteKey !== 'function' || !resolveRouteKey('/services')) {
    console.warn('⚠️  resolveRouteKey unavailable: page chunk CSS will not be inlined for SSR routes.');
  }

  const puppeteerRoutes = routes.filter((r) => PUPPETEER_CORE_ROUTES.has(r));
  const ssrRoutes = routes.filter((r) => !PUPPETEER_CORE_ROUTES.has(r));

  console.log(`⚡ SSR-rendering ${ssrRoutes.length} routes in Node...`);
  const statusMap = new Map();

  for (const route of ssrRoutes) {
    const rendered = await renderSsrRoute(route);
    const routeKey = typeof resolveRouteKey === 'function' ? resolveRouteKey(route) : null;
    const finalHtml = buildSsrHtml(route, rendered, shell, manifest, cssCache, routeKey);
    const file = snapshotPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, finalHtml);
    statusMap.set(route, 200);
  }

  // Puppeteer crawl for core flagship/interactive/hub routes + 404.html
  console.log(`🌐 Prerendering ${puppeteerRoutes.length} core/hub routes + 404 page in Puppeteer...`);
  const server = http.createServer((req, res) => {
    const reqPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const safe = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(DIST, safe);
    if (!filePath.startsWith(DIST)) {
      res.writeHead(403);
      res.end();
      return;
    }
    let serveFile = null;
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) serveFile = filePath;
    else if (fs.existsSync(filePath + '.html')) serveFile = filePath + '.html';

    if (serveFile) {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(serveFile)] || 'application/octet-stream' });
      fs.createReadStream(serveFile).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(shell);
    }
  });

  await new Promise((resolve) => server.listen(PORT, resolve));
  const browser = await puppeteer.launch({ headless: 'shell' });
  const results = new Map();
  const failures = [];

  const crawlRoute = async (route) => {
    const page = await browser.newPage();
    try {
      await page.setViewport({ width: 1280, height: 800 });
      const loadedChunks = new Set();
      page.on('response', (res) => {
        try {
          const u = new URL(res.url());
          if (
            u.origin === `http://localhost:${PORT}` &&
            u.pathname.startsWith('/assets/') &&
            u.pathname.endsWith('.js') &&
            res.status() === 200
          ) {
            loadedChunks.add(u.pathname);
          }
        } catch {
          // ignore
        }
      });
      await page.setRequestInterception(true);
      page.on('request', (req) => {
        const url = req.url();
        if (
          url.startsWith('https://www.googletagmanager.com/') ||
          url.startsWith('https://www.google-analytics.com/') ||
          url.startsWith('https://analytics.google.com/')
        ) {
          req.respond({ status: 200, contentType: 'application/javascript', body: '' });
        } else {
          req.continue();
        }
      });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      const resp = await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: 'networkidle2',
        timeout: 45000,
      });
      await page.waitForFunction(
        (isHome) =>
          (isHome || document.getElementById('breadcrumb-schema')) &&
          document.querySelector('link[rel="canonical"]') &&
          document.querySelector('main h1'),
        { timeout: 15000 },
        route === '/'
      );
      await new Promise((r) => setTimeout(r, 200));
      const rawHtml = await page.content();
      const preloads = [...loadedChunks]
        .filter((p) => !rawHtml.includes(`href="${p}"`) && !rawHtml.includes(`src="${p}"`))
        .sort()
        .map((p) => `    <link rel="modulepreload" crossorigin="" href="${p}">`)
        .join('\n');
      const html = preloads ? rawHtml.replace('</head>', `${preloads}\n  </head>`) : rawHtml;
      results.set(route, { html, status: resp.status() });
      statusMap.set(route, resp.status());
      console.log(`  ✓ ${route}`);
    } catch (e) {
      failures.push(`${route}: ${e.message.split('\n')[0]}`);
      console.error(`  ✗ ${route}: ${e.message.split('\n')[0]}`);
    } finally {
      await page.close();
    }
  };

  const NOT_FOUND_ROUTE = '/__creativals-404__';
  const queue = [...puppeteerRoutes, NOT_FOUND_ROUTE];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length) await crawlRoute(queue.shift());
    })
  );

  await browser.close();
  server.close();

  if (failures.length) {
    console.error(`\n❌ ${failures.length} route(s) failed to render — aborting.`);
    process.exit(1);
  }

  for (const route of puppeteerRoutes.filter((r) => r !== '/')) {
    const file = snapshotPath(route);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, finalizePuppeteerHtml(results.get(route).html, cssCache));
  }
  fs.writeFileSync(snapshotPath('/'), finalizePuppeteerHtml(results.get('/').html, cssCache));

  // 404 page: strip canonical, breadcrumb, and any pre-existing robots meta, then emit single noindex, nofollow
  const notFoundHtml = finalizePuppeteerHtml(results.get(NOT_FOUND_ROUTE).html, cssCache)
    .replace(/<link[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(/<script[^>]*id=["']breadcrumb-schema["'][^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<meta[^>]*name=["']robots["'][^>]*>/gi, '')
    .replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);
  if (!/Page Not Found/i.test(notFoundHtml)) {
    console.error('❌ dist/404.html does not contain the Not Found page');
    process.exit(1);
  }

  // Verify raw HTML snapshots across all routes
  const hardErrors = [];
  const warnings = [];
  const report = [];

  for (const route of routes) {
    const raw = fs.readFileSync(snapshotPath(route), 'utf8');
    const status = statusMap.get(route) || 200;
    const title = (raw.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    const desc =
      (raw.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/) || [])[1] || '';
    const canonical =
      (raw.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/) || [])[1] || '';
    const h1Count = (raw.match(/<h1[\s>]/g) || []).length;
    const schemaTypes = [
      ...raw.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g),
    ].flatMap((m) => {
      try {
        const parsed = JSON.parse(m[1]);
        return (Array.isArray(parsed) ? parsed : [parsed]).map((s) =>
          Array.isArray(s['@type']) ? s['@type'].join('+') : s['@type']
        );
      } catch {
        return ['PARSE-ERROR'];
      }
    });
    const bodyText = raw
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&[a-z]+;/g, ' ');
    const words = bodyText.split(/\s+/).filter(Boolean).length;

    if (status !== 200) hardErrors.push(`${route}: HTTP ${status}`);
    if (!title) hardErrors.push(`${route}: missing <title>`);
    if (!desc && !NOINDEX_ROUTES.has(route)) hardErrors.push(`${route}: missing meta description`);
    if (!canonical) hardErrors.push(`${route}: missing canonical`);
    if (!schemaTypes.length || schemaTypes.includes('PARSE-ERROR')) {
      hardErrors.push(`${route}: JSON-LD missing or invalid`);
    }
    const expectedCanonical = `https://creativals.com${route === '/' ? '/' : route}`;
    if (canonical && canonical !== expectedCanonical) {
      hardErrors.push(`${route}: canonical is ${canonical}`);
    }
    if (h1Count !== 1) warnings.push(`${route}: ${h1Count} H1 tags`);
    if (title.length > 60) warnings.push(`${route}: title ${title.length} chars (>60)`);
    if (desc.length > 155) warnings.push(`${route}: description ${desc.length} chars (>155)`);

    report.push({
      route,
      status,
      titleLen: title.length,
      descLen: desc.length,
      h1Count,
      words,
      schemaTypes,
    });
  }

  const pad = (s, n) => String(s).padEnd(n).slice(0, n);
  console.log('\nCRAWL REPORT (from raw snapshot HTML — no JS executed)');
  console.log(pad('ROUTE', 46) + pad('ST', 4) + pad('TITLE', 9) + pad('DESC', 6) + pad('H1', 4) + pad('WORDS', 7) + 'SCHEMA');
  for (const r of report) {
    console.log(
      pad(r.route, 46) +
        pad(r.status, 4) +
        pad(`ok(${r.titleLen})`, 9) +
        pad(r.descLen, 6) +
        pad(r.h1Count, 4) +
        pad(r.words, 7) +
        r.schemaTypes.join(', ')
    );
  }

  if (warnings.length) {
    console.log(`\n⚠ ${warnings.length} warning(s):`);
    warnings.forEach((w) => console.log('  - ' + w));
  }
  if (hardErrors.length) {
    console.error(`\n❌ ${hardErrors.length} hard error(s):`);
    hardErrors.forEach((e) => console.error('  - ' + e));
    process.exit(1);
  }
  console.log(`\n✅ ${routes.length} routes prerendered into dist/ (${ssrRoutes.length} SSR + ${puppeteerRoutes.length} Puppeteer) + 404.html.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
