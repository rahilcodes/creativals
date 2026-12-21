import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';
import { CasePreviewFrame } from '../visuals/ArchitectureVisuals';
import { PROOF_FACTS } from '../../config/organization';

const PORTFOLIO_FILTERS = [
  'All Categories',
  'Web & E-Commerce',
  'SEO & Growth',
  'Paid Marketing',
  'Branding & Creative',
  'AI & Automation',
];

const MULTI_SERVICE_CASES = [
  {
    to: '/case-studies/glampinn-valley',
    category: 'Web & E-Commerce',
    theme: 'indigo',
    domain: 'glampinnvalley.com',
    categoryTag: 'WEB ENGINEERING · HOSPITALITY',
    highlightStat: 'Custom Direct-Booking Build',
    clientName: 'Glampinn Valley',
    summary: 'Bespoke hospitality web architecture engineered around mobile speed and direct room enquiry conversion.',
    pills: ['Custom Website', 'Live Credit Verified'],
    screenshotUrl: '/work/glampinn-valley-desktop.webp',
    mobileScreenshotUrl: '/work/glampinn-valley-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/case-studies/shield-lock-and-key',
    category: 'SEO & Growth',
    theme: 'white',
    domain: 'shieldlockandkey.com.au',
    categoryTag: 'SEO & LOCAL GROWTH · PERTH AU',
    highlightStat: 'Suburb Search & Call Funnel',
    clientName: 'Shield Lock & Key Australia',
    summary: 'High-contrast Australian service site built around local search structure and instant click-to-call capture.',
    pills: ['Local SEO', 'Perth, Australia'],
    screenshotUrl: '/work/shield-lock-and-key-desktop.webp',
    mobileScreenshotUrl: '/work/shield-lock-and-key-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/case-studies/amego-home-studio',
    category: 'Paid Marketing',
    theme: 'ink',
    domain: 'amegohomestudio.com',
    categoryTag: 'PAID SEARCH & FUNNELS · INDIA',
    highlightStat: 'Google Ads + Estimator Funnel',
    clientName: 'Amego Home Studio',
    summary: 'Google Search acquisition connected directly to an interactive turnkey interior estimator and callback desk.',
    pills: ['Google Ads', 'Lead Funnel'],
    screenshotUrl: '/work/amego-home-studio-desktop.webp',
    mobileScreenshotUrl: '/work/amego-home-studio-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/clients/brewed-roots-coffee',
    category: 'Branding & Creative',
    theme: 'white',
    domain: 'brewedrootscoffee.com',
    categoryTag: 'BRANDING & SHOPIFY · USA',
    highlightStat: 'Brand System + Packaging UX',
    clientName: 'Brewed Roots Coffee',
    summary: 'Brand direction, specialty packaging storytelling, and Shopify commerce storefront for a US coffee brand.',
    pills: ['Brand Identity', 'Shopify D2C'],
    screenshotUrl: '/work/brewed-roots-coffee-desktop.webp',
    mobileScreenshotUrl: '/work/brewed-roots-coffee-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Inspect Client Work →',
  },
  {
    to: '/clients/the-hydi-calendar',
    category: 'AI & Automation',
    theme: 'indigo',
    domain: 'Private Operations Console',
    categoryTag: 'AI & WORKFLOW SYSTEMS · INDIA',
    highlightStat: 'WhatsApp Reservation Engine',
    clientName: 'The Hydi Booking Console',
    summary: 'Custom hospitality reservation software syncing room inventory with instant WhatsApp operational alerts.',
    pills: ['Web App', 'WhatsApp Ops'],
    screenshotUrl: '/work/the-hydi-calendar-desktop.webp',
    mobileScreenshotUrl: '/work/the-hydi-calendar-mobile.webp',
    creditVerified: false,
    ctaLabel: 'Inspect Automation →',
  },
  {
    to: '/clients/lady-fauzia',
    category: 'Web & E-Commerce',
    theme: 'white',
    domain: 'ladyfauzia.com',
    categoryTag: 'E-COMMERCE · SHOPIFY',
    highlightStat: 'Editorial Commerce Build',
    clientName: 'Lady Fauzia Co.',
    summary: 'Bespoke fashion storefront designed around editorial storytelling, size UX, and mobile checkout velocity.',
    pills: ['Shopify', 'Brand UI'],
    screenshotUrl: '/work/lady-fauzia-desktop.webp',
    mobileScreenshotUrl: '/work/lady-fauzia-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Inspect Client Work →',
  },
];

const ProofCards = () => {
  const [cat, setCat] = useState('All Categories');
  const shown = cat === 'All Categories'
    ? MULTI_SERVICE_CASES
    : MULTI_SERVICE_CASES.filter((c) => c.category === cat);

  return (
    <section id="proof" style={{ background: '#FFFFFF', color: '#17151A', borderBottom: '1.5px solid #17151A' }}>
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n="03" label="Multi-service portfolio" /></Reveal>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 24 }}>
          <div>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 10 }}>
              Real client outcomes.<br />
              <span style={{ color: 'var(--indigo)' }}>Across websites, search, brand &amp; AI.</span>
            </h2>
            <p className="cx-lead" style={{ maxWidth: 640 }}>
              Filter genuine work shipped across websites, e-commerce storefronts, local SEO, performance ads, branding, and workflow systems.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/case-studies" className="cx-btn cx-btn-yellow cx-btn-sm">
              {`Explore Full Work Hub (${PROOF_FACTS.flagshipCaseStudies} Cases) →`}
            </Link>
            <Link to="/clients" className="cx-btn cx-btn-outline-ink cx-btn-sm">
              {`${PROOF_FACTS.verifiedClientProfiles} Client Websites`}
            </Link>
          </div>
        </div>

        <div className="cx-underline-tabs" role="tablist" aria-label="Filter portfolio categories" style={{ marginBottom: 28 }}>
          {PORTFOLIO_FILTERS.map((f) => {
            const active = cat === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCat(f)}
                className={`cx-underline-tab${active ? ' is-active' : ''}`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="cx-grid3" style={{ gap: 22 }}>
          {shown.map((c) => (
            <article key={c.to} style={{ background: '#FFFFFF', color: '#17151A', border: '1.5px solid #17151A', borderRadius: 10, padding: '18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              <CasePreviewFrame
                screenshotUrl={c.screenshotUrl}
                mobileScreenshotUrl={c.mobileScreenshotUrl}
                domain={c.domain}
                creditVerified={c.creditVerified}
                clientName={c.clientName}
                categoryTag={c.categoryTag}
                highlightStat={c.highlightStat}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 5 })}>{c.categoryTag}</div>
                <h3 style={{ fontWeight: 900, fontSize: 20, letterSpacing: '-0.015em', margin: '0 0 8px' }}>{c.clientName}</h3>
                <p style={{ margin: '0 0 14px', fontSize: 14.5, lineHeight: 1.56, color: 'var(--ink-muted)', flex: 1 }}>{c.summary}</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                  {c.pills.map((p) => (
                    <span key={p} style={mono({ fontSize: 11, fontWeight: 600, background: '#F4F2EC', border: '1px solid rgba(23,21,26,.22)', borderRadius: 4, padding: '3px 8px', color: '#17151A' })}>{p}</span>
                  ))}
                </div>
                <Link to={c.to} className="cx-btn cx-btn-sm cx-btn-ink" style={{ width: '100%', boxSizing: 'border-box' }}>
                  {c.ctaLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofCards;
