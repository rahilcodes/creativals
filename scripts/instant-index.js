// Master Instant Indexing Script for Creativals
//
// Submits indexable site URLs (excluding NOINDEX_ROUTES) to:
//   1. IndexNow API (Bing, Yandex, Seznam, Naver)
//   2. Google Indexing API (ONLY when explicitly passed --eligible-job-or-livestream,
//      per Google policy limiting v3/urlNotifications:publish to JobPosting / BroadcastEvent)
//
// Usage:
//   npm run instant-index
//   node scripts/instant-index.js --eligible-job-or-livestream

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { NOINDEX_ROUTES, getExpandedRoutes } from './routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(REPO_ROOT, 'public');
const HOST = 'creativals.com';
const BASE_URL = `https://${HOST}`;
const allowGoogleApi = process.argv.includes('--eligible-job-or-livestream');

console.log('🚀 Starting Instant Indexing for Creativals...\n');

// ── 1. Gather indexable site URLs (from <sitemapindex> or route expansion) ──
function collectIndexableUrls() {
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

const urlList = collectIndexableUrls();
console.log(`📌 Found ${urlList.length} indexable URLs (excluded ${NOINDEX_ROUTES.size} noindex routes).`);

// ── 2. IndexNow Submission (Bing, Yandex, Naver, Seznam) ─────────────────────
async function submitIndexNow() {
  console.log('\n--- 1/2: Submitting to IndexNow (Bing / Yandex / Naver) ---');

  const keyFile = fs.readdirSync(PUBLIC_DIR).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!keyFile) {
    console.error('⚠️ IndexNow skipped: No 32-hex key file found in public/');
    return;
  }

  const key = keyFile.replace('.txt', '');

  try {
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
      console.log(`✅ IndexNow accepted ${urlList.length} URLs (HTTP ${res.status})`);
    } else {
      const text = await res.text();
      console.error(`❌ IndexNow returned HTTP ${res.status}: ${text}`);
    }
  } catch (err) {
    console.error(`❌ IndexNow network error: ${err.message}`);
  }
}

// ── 3. Google Indexing API Submission (gated to eligible JobPosting/BroadcastEvent) ──
function base64url(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getGoogleAccessToken(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64url(
    JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );

  const signatureInput = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signatureInput);
  const signature = base64url(signer.sign(creds.private_key));
  const jwt = `${signatureInput}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google Auth Failed (HTTP ${tokenRes.status}): ${errText}`);
  }

  const data = await tokenRes.json();
  return data.access_token;
}

async function submitGoogleIndexing() {
  console.log('\n--- 2/2: Google Indexing API ---');
  if (!allowGoogleApi) {
    console.log(
      'ℹ️ Skipped Google Indexing API: only JobPosting/BroadcastEvent URLs are eligible. Pass --eligible-job-or-livestream only for eligible pages.'
    );
    return;
  }

  const keyPath = path.join(REPO_ROOT, 'google-service-account.json');
  let creds = null;

  if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY) {
    try {
      creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
    } catch {
      console.error('⚠️ Could not parse GOOGLE_SERVICE_ACCOUNT_KEY environment variable.');
    }
  } else if (fs.existsSync(keyPath)) {
    try {
      creds = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
    } catch {
      console.error(`⚠️ Could not parse file at ${keyPath}`);
    }
  }

  if (!creds || !creds.client_email || !creds.private_key) {
    console.log('ℹ️ Google Indexing API credentials (google-service-account.json) not found.');
    return;
  }

  try {
    const accessToken = await getGoogleAccessToken(creds);
    console.log(`🔑 Authenticated as ${creds.client_email}`);

    let successCount = 0;
    let failCount = 0;

    for (const url of urlList) {
      try {
        const res = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            url,
            type: 'URL_UPDATED',
          }),
        });

        if (res.ok) successCount++;
        else {
          failCount++;
          const errJson = await res.json().catch(() => ({}));
          console.warn(`   ⚠️ ${url} -> ${res.status}: ${errJson.error?.message || 'Failed'}`);
        }
      } catch {
        failCount++;
      }
    }

    console.log(`✅ Google Indexing complete: ${successCount} succeeded, ${failCount} failed.`);
  } catch (err) {
    console.error(`❌ Google Indexing failed: ${err.message}`);
  }
}

await submitIndexNow();
await submitGoogleIndexing();
console.log('\n🎉 Instant Indexing process completed!\n');
