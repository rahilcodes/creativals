import React from 'react';
import { Link } from 'react-router-dom';
import { mono } from '../ui/primitives';
import { Arr, Frame, frameAlts, noDash } from '../ui/ds';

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
        <div style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(23,21,26,.72)', marginBottom: 14 })}>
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
        <span style={{ color: 'var(--sun)', fontWeight: 700 }}>Web Architecture · React / WP / Shopify</span>
        <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Performance Focus</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>Core Web Vitals Focus</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 8 }}>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--ok)', lineHeight: 1.1 }}>LCP</div>
              <div style={mono({ fontSize: 12, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>Hero Preload</div>
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--sun)', lineHeight: 1.1 }}>CLS</div>
              <div style={mono({ fontSize: 12, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>Sized Media</div>
            </div>
            <div>
              <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--ok)', lineHeight: 1.1 }}>INP</div>
              <div style={mono({ fontSize: 12, color: 'rgba(244,242,236,.78)', marginTop: 3 })}>Lean JS</div>
            </div>
          </div>
          <div className="cx-arch-node-sub" style={{ marginTop: 10 }}>
            Clean semantic HTML, compressed assets, and minimal page-builder overhead.
          </div>
        </div>

        <div className="cx-arch-node cx-arch-node--accent">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>Engineering Stack</div>
          <ul className="cx-arch-list">
            <li>Semantic HTML &amp; JSON-LD</li>
            <li>Mobile-first 0px overflow</li>
            <li>GA4 Key Events &amp; CRM hook</li>
          </ul>
        </div>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', marginTop: 10 }}>
        <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '9px 11px' }}>
          <div style={mono({ fontSize: 12, fontWeight: 700 })}>Custom React</div>
        </div>
        <div className="cx-arch-node cx-arch-node--yellow" style={{ padding: '9px 11px' }}>
          <div style={mono({ fontSize: 12, fontWeight: 700 })}>Gutenberg WP</div>
        </div>
        <div className="cx-arch-node" style={{ padding: '9px 11px', borderColor: 'var(--ok)' }}>
          <div style={mono({ fontSize: 12, fontWeight: 700, color: 'var(--ok)' })}>Shopify / Woo</div>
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
        <span style={{ color: 'var(--sun)', fontWeight: 700 }}>Dual-Surface Visibility · Google + AI Search</span>
        <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Telemetry Ready</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', alignItems: 'stretch' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>01 · Technical Base</div>
          <ul className="cx-arch-list">
            <li>Clean canonicals</li>
            <li>JSON-LD + llms.txt</li>
            <li>Hreflang &amp; CWV</li>
            <li style={{ color: 'var(--ok)', borderLeft: '2px solid #3DDC84' }}>GSC + Bing indexing</li>
          </ul>
        </div>

        <div className="cx-arch-node cx-arch-node--accent" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>02 · Authority</div>
            <div className="cx-arch-node-title">BOFU Clusters &amp; Entities</div>
            <div className="cx-arch-node-sub">
              Verified NAP, review profiles, original benchmarks &amp; commercial pages.
            </div>
          </div>
          <div style={mono({ fontSize: 12, fontWeight: 700, color: 'var(--sun)', marginTop: 10 })}>→ High-intent SQLs</div>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '9px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>Google Search</div>
            <div style={mono({ fontSize: 12, color: 'var(--blue)', fontWeight: 600, marginTop: 2 })}>Page-1 &amp; Maps 3-Pack</div>
          </div>
          <div className="cx-arch-node cx-arch-node--yellow" style={{ padding: '9px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>AI Overviews</div>
            <div style={mono({ fontSize: 12, fontWeight: 600, marginTop: 2 })}>Structured Citations</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '9px 12px', borderColor: 'var(--ok)' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: 'var(--ok)' }}>ChatGPT / Perplexity</div>
            <div style={mono({ fontSize: 12, color: 'rgba(244,242,236,.84)', marginTop: 2 })}>Brand Entity Mentions</div>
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
        <span style={{ color: 'var(--ok)', fontWeight: 700 }}>Workflow · Webhook → AI → CRM</span>
        <span style={{ color: 'var(--sun)', fontWeight: 600 }}>&lt;60s Speed-to-Lead</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="cx-arch-node" style={{ borderColor: 'var(--sun)' }}>
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>01 · Lead Trigger</div>
          <div className="cx-arch-node-title">Form, Ads &amp; UTMs</div>
          <div className="cx-arch-node-sub">Source, keyword &amp; page intent preserved.</div>
        </div>
        <div className="cx-arch-node cx-arch-node--accent">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>02 · n8n / Make</div>
          <div className="cx-arch-node-title">AI Qualify &amp; Route</div>
          <div className="cx-arch-node-sub">Scores fit and assigns India, US, or UAE desk.</div>
        </div>
        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>HubSpot / Zoho / GHL</div>
            <div style={mono({ fontSize: 12, color: 'var(--blue)', marginTop: 2 })}>Deal + attribution saved</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '10px 12px', borderColor: 'var(--ok)' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: 'var(--ok)' }}>WhatsApp &amp; Email</div>
            <div style={mono({ fontSize: 12, color: 'rgba(244,242,236,.84)', marginTop: 2 })}>24/7 instant reply</div>
          </div>
        </div>
      </div>
      <div className="cx-arch-node cx-arch-node--yellow" style={{ marginTop: 10, padding: '11px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
        <span className="cx-arch-node-title" style={{ fontSize: 13 }}>Calendly Auto-Booking + Instant Team Alert</span>
        <span style={mono({ fontSize: 12, fontWeight: 700 })}>Zero silent lead drop-off</span>
      </div>
    </div>
  );
}

/** 4. Paid Search, Social Ads & Conversion Funnel Visual */
export function PaidAndCommerceVisual() {
  return (
    <div className="cx-arch-card" data-surface="dark">
      <div className="cx-arch-head">
        <span style={{ color: 'var(--sun)', fontWeight: 700 }}>Paid Acquisition · CRO Funnel Loop</span>
        <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Full Attribution</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))' }}>
        <div className="cx-arch-node cx-arch-node--cream" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
          <div>
            <div className="cx-arch-node-kicker" style={{ color: 'var(--blue)' }}>Conversion Asset</div>
            <div className="cx-arch-node-title">Message-Matched Ad &amp; Offer</div>
            <div className="cx-arch-node-sub">Direct-response creative paired with frictionless quote or WhatsApp CTA.</div>
          </div>
          <div style={{ background: 'var(--band)', color: 'var(--ok)', padding: '7px 10px', borderRadius: 4, ...mono({ fontSize: 12, fontWeight: 700 }) }}>
            GA4 + Conversion Pixels
          </div>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)', marginBottom: 2 }}>Google Search &amp; Meta Ads</div>
            <div className="cx-arch-node-sub">Intent segmentation &amp; weekly creative tests</div>
          </div>
          <div className="cx-arch-node cx-arch-node--accent" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)', marginBottom: 2 }}>Dedicated Landing Pages</div>
            <div className="cx-arch-node-sub">Fast A/B-tested UX built to close leads</div>
          </div>
          <div className="cx-arch-node" style={{ padding: '10px 12px', borderColor: 'var(--ok)' }}>
            <div className="cx-arch-node-kicker" style={{ color: 'var(--ok)', marginBottom: 2 }}>Email &amp; WhatsApp Lifecycle</div>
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
        <span style={{ color: 'var(--sun)', fontWeight: 700 }}>Brand System · Creative &amp; UI/UX</span>
        <span style={{ color: 'var(--ok)', fontWeight: 600 }}>Vector + Web Ready</span>
      </div>
      <div className="cx-arch-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--sun)' }}>Identity &amp; Logo</div>
          <ul className="cx-arch-list">
            <li>Typography &amp; color tokens</li>
            <li>Usage brand guidelines</li>
            <li style={{ color: 'var(--ok)', borderLeft: '2px solid #3DDC84' }}>Figma + vector masters</li>
          </ul>
        </div>

        <div className="cx-arch-grid" style={{ gap: 8 }}>
          <div className="cx-arch-node cx-arch-node--cream" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5 }}>Campaign Creative</div>
            <div style={mono({ fontSize: 12, color: 'var(--blue)', marginTop: 2 })}>Ad graphics &amp; reels</div>
          </div>
          <div className="cx-arch-node cx-arch-node--accent" style={{ padding: '10px 12px' }}>
            <div className="cx-arch-node-title" style={{ fontSize: 12.5, color: 'var(--sun)' }}>UI / UX Design</div>
            <div style={mono({ fontSize: 12, color: 'var(--bg)', marginTop: 2 })}>Mobile-first systems</div>
          </div>
        </div>

        <div className="cx-arch-node">
          <div className="cx-arch-node-kicker" style={{ color: 'var(--ok)' }}>Production</div>
          <div className="cx-arch-grid" style={{ gap: 6, marginTop: 6 }}>
            <div style={{ background: 'var(--sun)', color: 'var(--band)', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 12, fontWeight: 700 }) }}>Packaging</div>
            <div style={{ background: 'var(--bg)', color: 'var(--band)', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 12, fontWeight: 700 }) }}>Product Shoots</div>
            <div style={{ background: 'var(--blue)', color: 'var(--bg)', padding: '6px 9px', borderRadius: 4, ...mono({ fontSize: 12, fontWeight: 700 }) }}>Pitch Decks</div>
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
      <Frame
        url={domain || clientName}
        verified={creditVerified}
        desk={screenshotUrl}
        mob={mobileScreenshotUrl}
        eager={eager}
        {...frameAlts(clientName, categoryTag)}
      />
    );
  }

  return (
    <div style={{ borderRadius: 8, overflow: 'hidden', border: '1.5px solid rgba(23,21,26,.28)', background: 'var(--bg)', color: 'var(--band)', padding: '16px 18px', aspectRatio: '16 / 10', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.05em', background: 'var(--band)', color: 'var(--sun)', padding: '3px 8px', borderRadius: 4 })}>
          {categoryTag}
        </span>
        <span style={mono({ fontSize: 12, letterSpacing: '.04em', color: 'var(--blue)', fontWeight: 700 })}>
          Archive
        </span>
      </div>
      <div>
        <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: '-0.02em', color: 'var(--blue)', lineHeight: 1.08 }}>{highlightStat}</div>
        <div style={{ fontWeight: 800, fontSize: 15, marginTop: 4 }}>{clientName}</div>
      </div>
      <div style={mono({ fontSize: 12, color: 'rgba(23,21,26,.72)', borderTop: '1px solid rgba(23,21,26,.16)', paddingTop: 7, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 })}>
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
  return (
    <div className={`cases nx${columns === 2 ? ' cases-2' : ''}${dark ? ' on-dark' : ''}`}>
      {items.map((item) => (
        <article className="case" key={item.slug || item.client}>
          <CasePreviewFrame
            screenshotUrl={item.desktopImg || item.screenshotUrl}
            mobileScreenshotUrl={item.mobileImg || item.mobileScreenshotUrl}
            domain={item.domain}
            creditVerified={Boolean(item.creditVerified)}
            clientName={item.client}
            categoryTag={(item.industry || 'CLIENT BUILD').toUpperCase()}
            highlightStat={item.domain || item.country || 'VERIFIED'}
          />
          <div className="case-body">
            <p className="case-meta">
              <span className="case-tag">{item.industry}</span>
              <span className="case-tag">{item.country}</span>
            </p>
            <h3 className="case-t">{item.client}</h3>
            <p className="case-p">{noDash(item.headline || item.summary)}</p>
            <div className="case-foot">
              {item.casePath ? (
                <Link className="tlink" to={item.casePath}>
                  {item.casePath.startsWith('/clients/') ? 'Inspect Client Profile' : 'Inspect Case Study'}<Arr />
                </Link>
              ) : item.url ? (
                <a className="tlink" href={item.url} target="_blank" rel="noreferrer">{`Visit ${item.domain}`}<Arr /></a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
