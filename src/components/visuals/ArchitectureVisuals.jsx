import React from 'react';
import { Link } from 'react-router-dom';
import { mono } from '../ui/primitives';

/** Reusable platform badge strip using compressed 64x64 .webp files inside public/logos/ */
const TECH_LOGOS = [
  { src: '/logos/shopify.webp', name: 'Shopify' },
  { src: '/logos/wordpress.webp', name: 'WordPress' },
  { src: '/logos/google-ads.webp', name: 'Google Ads' },
  { src: '/logos/google-analytics.webp', name: 'GA4' },
  { src: '/logos/meta-ads.webp', name: 'Meta Ads' },
  { src: '/logos/n8n.webp', name: 'n8n' },
  { src: '/logos/whatsapp.webp', name: 'WhatsApp API' },
  { src: '/logos/zapier.webp', name: 'Zapier' },
  { src: '/logos/google-business.webp', name: 'Google Business' },
  { src: '/logos/stripe.webp', name: 'Stripe' },
  { src: '/logos/mailchimp.webp', name: 'Mailchimp' },
  { src: '/logos/notion.webp', name: 'Notion' },
];

export function PlatformLogoStrip({ heading = 'Integrated Production Stack', items = TECH_LOGOS }) {
  return (
    <div>
      {heading && (
        <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(23,21,26,.72)', marginBottom: 14 })}>
          {heading}
        </div>
      )}
      <div className="cx-logostrip">
        {items.map((item) => (
          <div key={item.name} className="cx-logo-chip">
            <img
              src={item.src}
              alt={`${item.name} integration`}
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              style={{ width: 20, height: 20, objectFit: 'contain', display: 'block' }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 1. Custom Web & Multi-Device Speed Architecture Visual (responsive HTML/CSS) */
export function WebDeviceMockup({ compact = false }) {
  return (
    <div className="cx-arch-card" data-surface="dark" style={{ padding: compact ? 14 : 18 }}>
      <div className="cx-arch-head">
        <span style={{ color: '#FFD84D', fontWeight: 700 }}>Web Architecture · React / WP / Shopify</span>
        <span style={{ color: '#3DDC84', fontWeight: 600 }}>CWV Targets</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>Speed Benchmarks</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 8 }}>
            <div>
              <div style={{ fontWeight: 900, fontSize: 20, color: '#3DDC84', lineHeight: 1 }}>98</div>
              <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>PSI</div>
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 20, color: '#FFD84D', lineHeight: 1 }}>&lt;1.4s</div>
              <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>LCP</div>
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 20, color: '#3DDC84', lineHeight: 1 }}>0.00</div>
              <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>CLS</div>
            </div>
          </div>
          <div className="cx-arch-node-sub" style={{ marginTop: 10 }}>
            Clean prerendered HTML, zero bloated page-builder payloads.
          </div>
        </div>

        <div className="cx-arch-node cx-arch-node--accent">
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>Engineering Stack</div>
          <ul className="cx-arch-list">
            <li>Semantic HTML &amp; JSON-LD</li>
            <li>Mobile-first 0px overflow</li>
            <li>GA4 Key Events &amp; CRM hook</li>
          </ul>
        </div>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', marginTop: 10 }}>
        <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '9px 11px' }}>
          <div style={mono({ fontSize: 11, fontWeight: 700 })}>Custom React</div>
        </div>
        <div className="cx-arch-node cx-arch-node--yellow" style={{ padding: '9px 11px' }}>
          <div style={mono({ fontSize: 11, fontWeight: 700 })}>Gutenberg WP</div>
        </div>
        <div className="cx-arch-node" style={{ padding: '9px 11px', borderColor: '#3DDC84' }}>
          <div style={mono({ fontSize: 11, fontWeight: 700, color: '#3DDC84' })}>Shopify / Woo</div>
        </div>
      </div>
    </div>
  );
}

/** 2. SEO + AI Search (ChatGPT / Perplexity / Google AIO) Visibility Visual */
export function SeoGeoVisual() {
  return (
    <div className="cx-arch-card" data-surface="dark">
      <div className="cx-arch-head">
        <span style={{ color: '#FFD84D', fontWeight: 700 }}>Dual-Surface Visibility · Google + AI Search</span>
        <span style={{ color: '#3DDC84', fontWeight: 600 }}>Telemetry Ready</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', alignItems: 'stretch' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>01 · Technical Base</div>
          <ul className="cx-arch-list">
            <li>Clean canonicals</li>
            <li>JSON-LD + llms.txt</li>
            <li>Hreflang &amp; CWV</li>
            <li style={{ color: '#3DDC84', borderLeft: '2px solid #3DDC84' }}>GSC + Bing indexing</li>
          </ul>
        </div>

        <div className="cx-arch-node cx-arch-node--accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>02 · Authority</div>
            <div className="cx-arch-node-title">BOFU Clusters &amp; Entities</div>
            <div className="cx-arch-node-sub">
              Verified NAP, review profiles, original benchmarks &amp; commercial pages.
            </div>
          </div>
          <div style={mono({ fontSize: 11, fontWeight: 700, color: '#FFD84D', marginTop: 10 })}>→ High-intent SQLs</div>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '9px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>Google Search</div>
            <div style={mono({ fontSize: 11, color: '#4338CA', fontWeight: 600, marginTop: 2 })}>Page-1 &amp; Maps 3-Pack</div>
          </div>
          <div className="cx-arch-node cx-arch-node--yellow" style={{ padding: '9px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>AI Overviews</div>
            <div style={mono({ fontSize: 11, fontWeight: 600, marginTop: 2 })}>Structured Citations</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '9px 12px', borderColor: '#3DDC84' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: '#3DDC84' }}>ChatGPT / Perplexity</div>
            <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.84)', marginTop: 2 })}>Brand Entity Mentions</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 3. AI, n8n, WhatsApp & CRM Automation Node Workflow Visual */
export function AutomationFlowVisual() {
  return (
    <div className="cx-arch-card" data-surface="dark">
      <div className="cx-arch-head">
        <span style={{ color: '#3DDC84', fontWeight: 700 }}>Workflow · Webhook → AI → CRM</span>
        <span style={{ color: '#FFD84D', fontWeight: 600 }}>&lt;60s Speed-to-Lead</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="cx-arch-node" style={{ borderColor: '#FFD84D' }}>
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>01 · Lead Trigger</div>
          <div className="cx-arch-node-title">Form, Ads &amp; UTMs</div>
          <div className="cx-arch-node-sub">Source, keyword &amp; page intent preserved.</div>
        </div>
        <div className="cx-arch-node cx-arch-node--accent">
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>02 · n8n / Make</div>
          <div className="cx-arch-node-title">AI Qualify &amp; Route</div>
          <div className="cx-arch-node-sub">Scores fit and assigns India, US, or UAE desk.</div>
        </div>
        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>HubSpot / Zoho / GHL</div>
            <div style={mono({ fontSize: 11, color: '#4338CA', marginTop: 2 })}>Deal + attribution saved</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '10px 12px', borderColor: '#3DDC84' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: '#3DDC84' }}>WhatsApp &amp; Email</div>
            <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.84)', marginTop: 2 })}>24/7 instant reply</div>
          </div>
        </div>
      </div>
      <div className="cx-arch-node cx-arch-node--yellow" style={{ marginTop: 10, padding: '11px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
        <span className="cx-arch-node-title" style={{ fontSize: 13 }}>Calendly Auto-Booking + Instant Team Alert</span>
        <span style={mono({ fontSize: 11, fontWeight: 700 })}>Zero silent lead drop-off</span>
      </div>
    </div>
  );
}

/** 4. Paid Search, Social Ads & Conversion Funnel Visual */
export function PaidAndCommerceVisual() {
  return (
    <div className="cx-arch-card" data-surface="dark">
      <div className="cx-arch-head">
        <span style={{ color: '#FFD84D', fontWeight: 700 }}>Paid Acquisition · CRO Funnel Loop</span>
        <span style={{ color: '#3DDC84', fontWeight: 600 }}>Full Attribution</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))' }}>
        <div className="cx-arch-node cx-arch-node--cream" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div className="cx-arch-node-kicker" style={{ color: '#4338CA' }}>Conversion Asset</div>
            <div className="cx-arch-node-title">Message-Matched Ad &amp; Offer</div>
            <div className="cx-arch-node-sub">Direct-response creative paired with frictionless quote or WhatsApp CTA.</div>
          </div>
          <div style={{ background: '#17151A', color: '#3DDC84', padding: '7px 10px', borderRadius: 4, ...mono({ fontSize: 11, fontWeight: 700 }) }}>
            GA4 + Conversion Pixels
          </div>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-kicker" style={{ color: '#FFD84D', marginBottom: 2 }}>Google Search &amp; Meta Ads</div>
            <div className="cx-arch-node-sub">Intent segmentation &amp; weekly creative tests</div>
          </div>
          <div className="cx-arch-node cx-arch-node--accent" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-kicker" style={{ color: '#FFD84D', marginBottom: 2 }}>Dedicated Landing Pages</div>
            <div className="cx-arch-node-sub">Fast A/B-tested UX built to close leads</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '10px 12px', borderColor: '#3DDC84' }}>
            <div className="cx-arch-node-kicker" style={{ color: '#3DDC84', marginBottom: 2 }}>Email &amp; WhatsApp Lifecycle</div>
            <div className="cx-arch-node-sub">Automated follow-up &amp; retention flows</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 4b. Branding, Identity, Creative & UI/UX Design Architecture Visual */
export function BrandingCreativeVisual() {
  return (
    <div className="cx-arch-card" data-surface="dark">
      <div className="cx-arch-head">
        <span style={{ color: '#FFD84D', fontWeight: 700 }}>Brand System · Creative &amp; UI/UX</span>
        <span style={{ color: '#3DDC84', fontWeight: 600 }}>Vector + Web Ready</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: '#FFD84D' }}>Identity &amp; Logo</div>
          <ul className="cx-arch-list">
            <li>Typography &amp; color tokens</li>
            <li>Usage brand guidelines</li>
            <li style={{ color: '#3DDC84', borderLeft: '2px solid #3DDC84' }}>Figma + vector masters</li>
          </ul>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>Campaign Creative</div>
            <div style={mono({ fontSize: 11, color: '#4338CA', marginTop: 2 })}>Ad graphics &amp; reels</div>
          </div>
          <div className="cx-arch-node cx-arch-node--accent" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: '#FFD84D' }}>UI / UX Design</div>
            <div style={mono({ fontSize: 11, color: '#F4F2EC', marginTop: 2 })}>Mobile-first systems</div>
          </div>
        </div>

        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: '#3DDC84' }}>Production</div>
          <div className="cx-arch-grid" style={{ gap: 6, marginTop: 6 }}>
            <div style={{ background: '#FFD84D', color: '#17151A', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 11, fontWeight: 700 }) }}>Packaging</div>
            <div style={{ background: '#F4F2EC', color: '#17151A', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 11, fontWeight: 700 }) }}>Product Shoots</div>
            <div style={{ background: '#4338CA', color: '#F4F2EC', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 11, fontWeight: 700 }) }}>Pitch Decks</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 5. Portfolio / Case Visual Slot (real desktop + optional overlapping mobile device frame) */
export function CasePreviewFrame({
  screenshotUrl = null,
  mobileScreenshotUrl = null,
  domain = null,
  creditVerified = false,
  eager = false,
  clientName,
  categoryTag,
  highlightStat,
}) {
  if (screenshotUrl) {
    return (
      <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '1.5px solid #17151A', background: '#26232C', aspectRatio: '16 / 10' }}>
        {/* Clean single-line domain caption bar (no fake macOS dots) */}
        <div style={{ height: 28, background: '#17151A', borderBottom: '1px solid rgba(244,242,236,.14)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px', gap: 8 }}>
          <span style={mono({ fontSize: 11, color: 'rgba(244,242,236,.88)', letterSpacing: '.02em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' })}>
            {domain || clientName}
          </span>
          <span style={mono({ fontSize: 11, fontWeight: 600, color: creditVerified ? '#3DDC84' : '#FFD84D', flex: 'none' })}>
            {creditVerified ? 'Verified' : 'Live'}
          </span>
        </div>
        <img
          src={screenshotUrl}
          srcSet={screenshotUrl.endsWith('-desktop.webp') ? `${screenshotUrl.replace('-desktop.webp', '-desktop-sm.webp')} 640w, ${screenshotUrl} 1280w` : undefined}
          sizes={screenshotUrl.endsWith('-desktop.webp') ? '(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 440px' : undefined}
          alt={`${clientName}${categoryTag ? ` — ${categoryTag.replace(/·/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase()}` : ''} desktop website built by Creativals`}
          width={640}
          height={400}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          style={{ width: '100%', height: 'calc(100% - 28px)', objectFit: 'cover', objectPosition: 'top center', display: 'block', background: '#26232C' }}
        />
        {mobileScreenshotUrl && (
          <div
            style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              width: '21%',
              aspectRatio: '9 / 17',
              borderRadius: 6,
              border: '1.5px solid #FFD84D',
              background: '#26232C',
              overflow: 'hidden',
              boxShadow: '0 4px 14px rgba(0,0,0,.38)',
            }}
          >
            <img
              src={mobileScreenshotUrl}
              alt={`${clientName}${categoryTag ? ` (${categoryTag.replace(/·/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase()})` : ''} mobile responsive layout by Creativals`}
              width={160}
              height={320}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ borderRadius: 8, overflow: 'hidden', border: '1.5px solid rgba(23,21,26,.28)', background: '#F4F2EC', color: '#17151A', padding: '16px 18px', aspectRatio: '16 / 10', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.05em', background: '#17151A', color: '#FFD84D', padding: '3px 8px', borderRadius: 4 })}>
          {categoryTag}
        </span>
        <span style={mono({ fontSize: 11, letterSpacing: '.04em', color: '#4338CA', fontWeight: 700 })}>
          Archive
        </span>
      </div>
      <div>
        <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: '-0.02em', color: '#4338CA', lineHeight: 1.08 }}>{highlightStat}</div>
        <div style={{ fontWeight: 800, fontSize: 15, marginTop: 4 }}>{clientName}</div>
      </div>
      <div style={mono({ fontSize: 11, color: 'rgba(23,21,26,.72)', borderTop: '1px solid rgba(23,21,26,.16)', paddingTop: 7, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 })}>
        <span>{domain ? `${domain} · Campaign` : 'Verified Growth Campaign'}</span>
        <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}>
          <img src="/logos/google-ads.webp" alt={`${clientName} campaign stack badge`} width={16} height={16} loading="lazy" style={{ width: 16, height: 16, borderRadius: 3 }} />
          <img src="/logos/google-analytics.webp" alt={`${clientName} GA4 measurement badge`} width={16} height={16} loading="lazy" style={{ width: 16, height: 16, borderRadius: 3 }} />
        </span>
      </div>
    </div>
  );
}

/** 6. Reusable Portfolio Showcase Grid for Services, Industries, Regional Hubs & Work */
export function FeaturedProjectGrid({ items = [], dark = false, columns = 3 }) {
  if (!items || items.length === 0) return null;
  const gridCls = columns === 2 ? 'cx-bento-2' : 'cx-grid3';
  return (
    <div className={gridCls} style={{ gap: 22 }}>
      {items.map((item) => (
        <article
          key={item.slug || item.client}
          style={{
            background: dark ? '#221F28' : '#FFFFFF',
            color: dark ? '#F4F2EC' : '#17151A',
            border: `1.5px solid ${dark ? 'rgba(244,242,236,.24)' : '#17151A'}`,
            borderRadius: 10,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            boxSizing: 'border-box',
          }}
        >
          <CasePreviewFrame
            screenshotUrl={item.desktopImg || item.screenshotUrl}
            mobileScreenshotUrl={item.mobileImg || item.mobileScreenshotUrl}
            domain={item.domain}
            creditVerified={Boolean(item.creditVerified)}
            clientName={item.client}
            categoryTag={(item.industry || 'CLIENT BUILD').toUpperCase()}
            highlightStat={item.domain || item.country || 'VERIFIED'}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={mono({ fontSize: 11, fontWeight: 700, color: dark ? '#FFD84D' : '#4338CA', textTransform: 'uppercase' })}>
              {item.industry}
            </span>
            <span style={mono({ fontSize: 11, color: dark ? 'rgba(244,242,236,.78)' : 'rgba(23,21,26,.72)', textTransform: 'uppercase' })}>
              {item.country}
            </span>
          </div>
          <h3 style={{ margin: 0, fontWeight: 900, fontSize: 19, letterSpacing: '-0.015em' }}>{item.client}</h3>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: dark ? 'rgba(244,242,236,.84)' : 'rgba(23,21,26,.78)', flex: 1 }}>
            {item.headline || item.summary}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 4 }}>
            {item.casePath ? (
              <Link to={item.casePath} style={mono({ fontSize: 11.5, fontWeight: 700, color: dark ? '#FFD84D' : '#4338CA', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                {item.casePath.startsWith('/clients/') ? 'Inspect Client Profile →' : 'Inspect Case Study →'}
              </Link>
            ) : item.url ? (
              <a href={item.url} target="_blank" rel="noreferrer" style={mono({ fontSize: 11.5, fontWeight: 700, color: dark ? '#FFD84D' : '#4338CA', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                {`Visit ${item.domain} →`}
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
