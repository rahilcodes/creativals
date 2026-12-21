import React from 'react';
import {
  CopyButton,
  OutputCodeBox,
  ShareScenarioBar,
  useToolQueryState,
} from './toolUtils';
import { mono } from '../ui/primitives';

function estimatePixelWidth(text = '', mode = 'title') {
  const avgWide = mode === 'title' ? 10.6 : 7.4;
  const avgNarrow = mode === 'title' ? 5.2 : 3.8;
  let total = 0;
  for (const ch of String(text)) {
    if ('ilIjtfr.,:;!| '.includes(ch)) total += avgNarrow;
    else if ('MWQG@%&'.includes(ch)) total += avgWide * 1.25;
    else total += avgWide;
  }
  return Math.round(total);
}

export function MetaTitleSerpPreview() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    title: 'Technical SEO & Core Web Vitals Agency | Creativals',
    description:
      'Fix crawl waste, JavaScript rendering, structured data, and Core Web Vitals with Creativals technical SEO engineering.',
    url: 'https://creativals.com/services/technical-seo',
    keyword: 'technical seo agency',
    device: 'desktop',
  });

  const titlePx = estimatePixelWidth(state.title, 'title');
  const descPx = estimatePixelWidth(state.description, 'desc');
  const titleChars = (state.title || '').length;
  const descChars = (state.description || '').length;
  const titleMaxPx = state.device === 'mobile' ? 560 : 600;
  const descMaxPx = state.device === 'mobile' ? 680 : 920;

  const kwLower = (state.keyword || '').trim().toLowerCase();
  const hasKwInTitle = kwLower ? (state.title || '').toLowerCase().includes(kwLower) : true;
  const hasKwInDesc = kwLower ? (state.description || '').toLowerCase().includes(kwLower) : true;

  let displayHost = 'creativals.com';
  let displayPath = 'services › technical-seo';
  try {
    const parsed = new URL((state.url || '').startsWith('http') ? state.url : `https://${state.url}`);
    displayHost = parsed.hostname;
    const segs = parsed.pathname.split('/').filter(Boolean);
    displayPath = segs.length ? segs.join(' › ') : '';
  } catch {
    displayHost = 'creativals.com';
  }

  const headSnippet = `<title>${state.title}</title>\n<meta name="description" content="${state.description.replace(/"/g, '&quot;')}" />`;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Target Primary Keyword</span>
          <input
            type="text"
            className="cx-input"
            value={state.keyword}
            onChange={(e) => update('keyword', e.target.value)}
            placeholder="e.g. technical seo agency"
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Preview Viewport</span>
          <select className="cx-input" value={state.device} onChange={(e) => update('device', e.target.value)}>
            <option value="desktop">Desktop Google SERP (600px title / 920px desc)</option>
            <option value="mobile">Mobile Google SERP (560px title / 680px desc)</option>
          </select>
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Canonical URL</span>
          <input
            type="text"
            className="cx-input"
            value={state.url}
            onChange={(e) => update('url', e.target.value)}
          />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">
            SEO Title ({titleChars} chars · ~{titlePx}px / {titleMaxPx}px)
          </span>
          <input
            type="text"
            className="cx-input"
            value={state.title}
            onChange={(e) => update('title', e.target.value)}
          />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">
            Meta Description ({descChars} chars · ~{descPx}px / {descMaxPx}px)
          </span>
          <textarea
            rows={3}
            className="cx-input"
            value={state.description}
            onChange={(e) => update('description', e.target.value)}
          />
        </label>
      </div>

      <div style={{ background: '#FFFFFF', border: '1.5px solid #17151A', borderRadius: 12, padding: 20, marginBottom: 18 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <span style={mono({ fontSize: 11, color: 'var(--indigo)', fontWeight: 700, textTransform: 'uppercase' })}>
            Live Google {state.device === 'mobile' ? 'Mobile' : 'Desktop'} Snippet Preview
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className={`cx-tag ${titleChars <= 60 && titlePx <= titleMaxPx ? 'cx-tag-yellow' : 'cx-tag-ink'}`}>
              Title {titleChars <= 60 && titlePx <= titleMaxPx ? 'OK' : 'Risk of Truncation'}
            </span>
            <span className={`cx-tag ${descChars <= 155 && descPx <= descMaxPx ? 'cx-tag-indigo' : 'cx-tag-ink'}`}>
              Desc {descChars <= 155 && descPx <= descMaxPx ? 'OK' : 'Long'}
            </span>
          </div>
        </div>

        <div style={{ maxWidth: state.device === 'mobile' ? 380 : 620, fontFamily: 'Arial, sans-serif' }}>
          <div style={{ fontSize: 12, color: '#202124', marginBottom: 4 }}>
            {displayHost}{displayPath ? ` › ${displayPath}` : ''}
          </div>
          <div style={{ fontSize: state.device === 'mobile' ? 18 : 20, lineHeight: 1.3, color: '#1a0dab', fontWeight: 400, marginBottom: 4 }}>
            {titlePx > titleMaxPx ? `${state.title.slice(0, 56)}…` : state.title}
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.5, color: '#4d5156' }}>
            {descPx > descMaxPx ? `${state.description.slice(0, 148)}…` : state.description}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(23,21,26,.12)', fontSize: 13 }}>
          <span>Keyword in Title: <strong>{hasKwInTitle ? 'Yes' : 'Missing'}</strong></span>
          <span>Keyword in Description: <strong>{hasKwInDesc ? 'Yes' : 'Missing'}</strong></span>
        </div>
      </div>

      <OutputCodeBox title="HTML Head Tags" code={headSnippet} />
      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function SchemaMarkupGenerator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    schemaType: 'FAQPage',
    name: 'Creativals Digital Agency',
    url: 'https://creativals.com',
    description: 'Full-stack web development, technical SEO, and AI workflow automation agency.',
    city: 'Hyderabad',
    country: 'IN',
    phone: '+91-90000-00000',
    faqQ1: 'How long does technical SEO take to impact crawl indexing?',
    faqA1: 'Clean canonicals, XML sitemaps, and Core Web Vitals fixes typically reflect in Search Console within 2 to 6 weeks.',
    faqQ2: 'Do you validate JSON-LD schema before deployment?',
    faqA2: 'Yes. Every structured data block is tested against Schema.org and Google Rich Results validation.',
  });

  let schemaObj;
  if (state.schemaType === 'LocalBusiness') {
    schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: state.name,
      url: state.url,
      description: state.description,
      telephone: state.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: state.city,
        addressCountry: state.country,
      },
    };
  } else if (state.schemaType === 'Service') {
    schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: state.name,
      url: state.url,
      description: state.description,
      provider: {
        '@type': 'Organization',
        name: state.name,
        url: state.url,
      },
      areaServed: state.country,
    };
  } else if (state.schemaType === 'Organization') {
    schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: state.name,
      url: state.url,
      description: state.description,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: state.phone,
        contactType: 'sales',
      },
    };
  } else {
    schemaObj = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: state.faqQ1,
          acceptedAnswer: { '@type': 'Answer', text: state.faqA1 },
        },
        {
          '@type': 'Question',
          name: state.faqQ2,
          acceptedAnswer: { '@type': 'Answer', text: state.faqA2 },
        },
      ],
    };
  }

  const scriptTag = `<script type="application/ld+json">\n${JSON.stringify(schemaObj, null, 2)}\n</script>`;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Schema.org Type</span>
          <select className="cx-input" value={state.schemaType} onChange={(e) => update('schemaType', e.target.value)}>
            <option value="FAQPage">FAQPage JSON-LD</option>
            <option value="LocalBusiness">ProfessionalService / LocalBusiness</option>
            <option value="Organization">Organization</option>
            <option value="Service">Service Offer</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Entity / Service Name</span>
          <input type="text" className="cx-input" value={state.name} onChange={(e) => update('name', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Canonical URL</span>
          <input type="text" className="cx-input" value={state.url} onChange={(e) => update('url', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">City &amp; Country Code</span>
          <input type="text" className="cx-input" value={state.city} onChange={(e) => update('city', e.target.value)} />
        </label>
        {state.schemaType === 'FAQPage' ? (
          <>
            <label style={{ display: 'block', gridColumn: '1 / -1' }}>
              <span className="cx-label">Question 1</span>
              <input type="text" className="cx-input" value={state.faqQ1} onChange={(e) => update('faqQ1', e.target.value)} />
            </label>
            <label style={{ display: 'block', gridColumn: '1 / -1' }}>
              <span className="cx-label">Answer 1</span>
              <textarea rows={2} className="cx-input" value={state.faqA1} onChange={(e) => update('faqA1', e.target.value)} />
            </label>
            <label style={{ display: 'block', gridColumn: '1 / -1' }}>
              <span className="cx-label">Question 2</span>
              <input type="text" className="cx-input" value={state.faqQ2} onChange={(e) => update('faqQ2', e.target.value)} />
            </label>
            <label style={{ display: 'block', gridColumn: '1 / -1' }}>
              <span className="cx-label">Answer 2</span>
              <textarea rows={2} className="cx-input" value={state.faqA2} onChange={(e) => update('faqA2', e.target.value)} />
            </label>
          </>
        ) : (
          <>
            <label style={{ display: 'block' }}>
              <span className="cx-label">Telephone</span>
              <input type="text" className="cx-input" value={state.phone} onChange={(e) => update('phone', e.target.value)} />
            </label>
            <label style={{ display: 'block' }}>
              <span className="cx-label">Country ISO (e.g. IN, US, GB)</span>
              <input type="text" className="cx-input" value={state.country} onChange={(e) => update('country', e.target.value)} />
            </label>
            <label style={{ display: 'block', gridColumn: '1 / -1' }}>
              <span className="cx-label">Description</span>
              <textarea rows={2} className="cx-input" value={state.description} onChange={(e) => update('description', e.target.value)} />
            </label>
          </>
        )}
      </div>

      <OutputCodeBox title="Validated JSON-LD Script Tag" code={scriptTag} filename="schema.jsonld.html" />
      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function RobotsTxtGenerator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    preset: 'custom_react',
    sitemapUrl: 'https://creativals.com/sitemap.xml',
    disallowPaths: '/api/\n/admin/\n/cart/\n/*?sort=*',
    allowGptBot: true,
    allowClaudeBot: true,
    allowPerplexityBot: true,
    blockCcBot: false,
  });

  const handlePresetChange = (preset) => {
    const map = {
      custom_react: '/api/\n/admin/\n/preview/',
      wordpress: '/wp-admin/\n/wp-includes/\n/?s=\n/search/',
      shopify: '/admin\n/cart\n/orders\n/checkouts/\n/*?*sort_by=*',
      saas_app: '/app/\n/dashboard/\n/api/\n/auth/',
    };
    update('preset', preset);
    if (map[preset]) update('disallowPaths', map[preset]);
  };

  const lines = ['User-agent: *', 'Allow: /'];
  const disallows = (state.disallowPaths || '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const p of disallows) {
    lines.push(`Disallow: ${p.startsWith('/') ? p : `/${p}`}`);
  }

  lines.push('');
  lines.push('# AI Search & Answer Engine Crawlers');
  lines.push(`User-agent: GPTBot\n${state.allowGptBot ? 'Allow: /' : 'Disallow: /'}`);
  lines.push(`User-agent: ClaudeBot\n${state.allowClaudeBot ? 'Allow: /' : 'Disallow: /'}`);
  lines.push(`User-agent: PerplexityBot\n${state.allowPerplexityBot ? 'Allow: /' : 'Disallow: /'}`);
  if (state.blockCcBot) {
    lines.push('User-agent: CCBot\nDisallow: /');
  }
  if (state.sitemapUrl && state.sitemapUrl.trim()) {
    lines.push('');
    lines.push(`Sitemap: ${state.sitemapUrl.trim()}`);
  }

  const output = lines.join('\n') + '\n';

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">CMS / Stack Preset</span>
          <select className="cx-input" value={state.preset} onChange={(e) => handlePresetChange(e.target.value)}>
            <option value="custom_react">Custom React / Next.js Site</option>
            <option value="wordpress">WordPress / WooCommerce</option>
            <option value="shopify">Shopify Storefront</option>
            <option value="saas_app">B2B SaaS Marketing + App</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">XML Sitemap Index URL</span>
          <input
            type="text"
            className="cx-input"
            value={state.sitemapUrl}
            onChange={(e) => update('sitemapUrl', e.target.value)}
          />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Disallowed Paths (One per line)</span>
          <textarea
            rows={4}
            className="cx-input"
            value={state.disallowPaths}
            onChange={(e) => update('disallowPaths', e.target.value)}
          />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, marginBottom: 18 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={Boolean(state.allowGptBot)} onChange={(e) => update('allowGptBot', e.target.checked)} />
          Allow GPTBot (OpenAI Search)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={Boolean(state.allowClaudeBot)} onChange={(e) => update('allowClaudeBot', e.target.checked)} />
          Allow ClaudeBot (Anthropic)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={Boolean(state.allowPerplexityBot)} onChange={(e) => update('allowPerplexityBot', e.target.checked)} />
          Allow PerplexityBot
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
          <input type="checkbox" checked={Boolean(state.blockCcBot)} onChange={(e) => update('blockCcBot', e.target.checked)} />
          Disallow CCBot (Common Crawl)
        </label>
      </div>

      <OutputCodeBox title="Generated robots.txt" code={output} filename="robots.txt" />
      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function LlmsTxtGenerator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    brandName: 'Creativals',
    domain: 'https://creativals.com',
    tagline: 'Full-stack digital marketing, SEO, custom web engineering, and AI automation agency headquartered in Hyderabad, serving India, US, UK, Canada, UAE, and Australia.',
    coreLinks: 'Services Directory | https://creativals.com/services | Core web, SEO, paid ads, and automation capabilities\nFree SEO & ROI Tools | https://creativals.com/tools | Interactive calculators and technical SEO utilities\nCase Studies | https://creativals.com/case-studies | Verified multi-market digital transformation builds',
    docsLinks: 'Pricing & Scopes | https://creativals.com/pricing | Transparent regional retainer tiers\nContact Desk | https://creativals.com/contact | Request technical scope brief',
    contactEmail: 'hello@creativals.com',
  });

  const formatBulletLines = (raw) =>
    (raw || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [title, url, desc] = line.split('|').map((s) => (s || '').trim());
        if (!url) return `- ${title}`;
        return `- [${title}](${url})${desc ? `: ${desc}` : ''}`;
      })
      .join('\n');

  const md = `# ${state.brandName}\n\n> ${state.tagline}\n\nCanonical URL: ${state.domain}\nContact: ${state.contactEmail}\n\n## Core Capabilities & Pages\n${formatBulletLines(state.coreLinks)}\n\n## Commercial & Documentation\n${formatBulletLines(state.docsLinks)}\n`;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Brand / Organization Name</span>
          <input type="text" className="cx-input" value={state.brandName} onChange={(e) => update('brandName', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Root Domain</span>
          <input type="text" className="cx-input" value={state.domain} onChange={(e) => update('domain', e.target.value)} />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">One-Paragraph Grounded Summary</span>
          <textarea rows={2} className="cx-input" value={state.tagline} onChange={(e) => update('tagline', e.target.value)} />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Primary URLs (Format: Title | URL | Note)</span>
          <textarea rows={4} className="cx-input" value={state.coreLinks} onChange={(e) => update('coreLinks', e.target.value)} />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Secondary / Docs URLs (Format: Title | URL | Note)</span>
          <textarea rows={3} className="cx-input" value={state.docsLinks} onChange={(e) => update('docsLinks', e.target.value)} />
        </label>
      </div>

      <OutputCodeBox title="Standard /llms.txt Markdown" code={md} filename="llms.txt" />
      <ShareScenarioBar
        onCopyShare={buildShareUrl}
        onReset={reset}
        extraActions={<CopyButton text={md} label="Copy Markdown" />}
      />
    </div>
  );
}
