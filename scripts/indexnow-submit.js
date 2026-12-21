// IndexNow submission — run MANUALLY after a deploy is live, never during build:
//
//   node scripts/indexnow-submit.js
//
// Reads indexable URLs from public/sitemap.xml (<sitemapindex> + child sitemaps)
// or route expansion, always excluding NOINDEX_ROUTES.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { NOINDEX_ROUTES, getExpandedRoutes } from './routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '../public');
const HOST = 'creativals.com';
const BASE_URL = `https://${HOST}`;

function collectSitemapUrls() {
  const indexPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  if (fs.existsSync(indexPath)) {
    const xml = fs.readFileSync(indexPath, 'utf8');
    if (/<sitemapindex\b/i.test(xml)) {
      const childLocs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
      const out = [];
      for (const loc of childLocs) {
        const rel = new URL(loc).pathname.replace(/^\/+/, '');
        const childPath = path.join(PUBLIC_DIR, rel);
        if (!fs.existsSync(childPath)) continue;
        const childXml = fs.readFileSync(childPath, 'utf8');
        for (const m of childXml.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
          const u = m[1].trim();
          const pathname = new URL(u).pathname.replace(/\/+$/, '') || '/';
          if (!NOINDEX_ROUTES.has(pathname)) out.push(u);
        }
      }
      if (out.length) return [...new Set(out)];
    } else if (/<urlset\b/i.test(xml)) {
      const out = [];
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
        const u = m[1].trim();
        const pathname = new URL(u).pathname.replace(/\/+$/, '') || '/';
        if (!NOINDEX_ROUTES.has(pathname)) out.push(u);
      }
      if (out.length) return [...new Set(out)];
    }
  }

  const { urls, errors } = getExpandedRoutes();
  if (errors.length) {
    console.error('❌ Route expansion failed:');
    errors.forEach((e) => console.error('   - ' + e));
    process.exit(1);
  }
  return urls
    .filter(({ url }) => !NOINDEX_ROUTES.has(url))
    .map(({ url }) => `${BASE_URL}${url === '/' ? '/' : url}`);
}

const keyFile = fs
  .readdirSync(PUBLIC_DIR)
  .find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('❌ No IndexNow key file (32-hex .txt) found in public/');
  process.exit(1);
}
const key = keyFile.replace('.txt', '');
const urlList = collectSitemapUrls();

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key,
    keyLocation: `${BASE_URL}/${keyFile}`,
    urlList,
  }),
});

if (res.status === 200 || res.status === 202) {
  console.log(`✅ IndexNow accepted ${urlList.length} indexable URLs (HTTP ${res.status})`);
} else {
  console.error(`❌ IndexNow rejected the submission: HTTP ${res.status} ${await res.text()}`);
  process.exit(1);
}
