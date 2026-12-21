import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';

const PRIORITY_INDUSTRIES = [
  {
    slug: 'saas-tech',
    title: 'B2B SaaS & Tech',
    badge: 'GLOBAL HIGH LTV',
    thumb: '/work/ansera-desktop.webp',
    proofLabel: 'Ansera AI · Learniz',
    body: 'Custom marketing sites, technical SEO/GEO for AI Overviews, PLG demo CRO, and HubSpot pipeline automation.',
  },
  {
    slug: 'ecommerce-brands',
    title: 'E-Commerce & D2C',
    badge: 'SHOPIFY · CRO · ROAS',
    thumb: '/work/lady-fauzia-desktop.webp',
    proofLabel: 'Lady Fauzia Co. · Motoysss',
    body: 'Sub-2s Shopify/Woo storefronts, PDP checkout optimization, Shopping funnels, and automated retention flows.',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare & Clinics',
    badge: 'PATIENT BOOKING SYSTEMS',
    thumb: '/work/dr-keertis-dental-desktop.webp',
    proofLabel: "Dr. Keerti's Dental · Embun Teratai",
    body: 'Privacy-aware clinic sites, local Map Pack dominance, specialty SEO pages, and WhatsApp patient scheduling.',
  },
  {
    slug: 'schools-colleges',
    title: 'Schools, Colleges & EdTech',
    badge: 'ADMISSION PORTALS',
    thumb: '/work/cmr-group-desktop.webp',
    proofLabel: 'CMR Group · Saadhya Global',
    body: 'High-concurrency campus portals, parent search visibility, and automated counselor admissions workflows.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Developers',
    badge: 'HIGH-INTENT QUALIFICATION',
    thumb: '/work/nexhouz-desktop.webp',
    proofLabel: 'NexHouz · Gore-Rabell USA',
    body: 'Project microsites, MLS portals, buyer search campaigns, and instant WhatsApp qualification across India & global corridors.',
  },
  {
    slug: 'hotels-resorts',
    title: 'Hotels & Resorts',
    badge: 'DIRECT BOOKING ENGINE',
    thumb: '/work/glampinn-valley-desktop.webp',
    proofLabel: 'Glampinn Valley · Decent Lodge',
    body: 'Reduce OTA commission leakage with direct-booking hospitality UX, local search authority, and booking funnels.',
  },
];

const MORE_VERTICALS = [
  { to: '/industries/restaurants', label: 'Restaurants & Cafes' },
  { to: '/industries/b2b-enterprise', label: 'B2B & Enterprise' },
  { to: '/industries/fitness', label: 'Fitness & Wellness' },
  { to: '/industries', label: 'View All 9 Industry Playbooks' },
];

const IndustriesGrid = () => (
  <section id="industries" style={{ background: '#F4F2EC', color: '#17151A', borderTop: '2px solid #17151A' }}>
    <div className="cx-wrap cx-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 28 }}>
        <div>
          <Reveal><SecNum n="05" label="Industries we serve" /></Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 0 }}>
            Engineered around<br />
            <span style={{ color: 'var(--indigo)' }}>high-intent verticals.</span>
          </h2>
        </div>
        <Link to="/industries" className="cx-btn cx-btn-ink cx-btn-sm">
          Explore All 9 Industry Playbooks →
        </Link>
      </div>

      <div className="cx-grid3" style={{ gap: 20, marginBottom: 28 }}>
        {PRIORITY_INDUSTRIES.map((ind) => (
          <Link
            key={ind.slug}
            to={`/industries/${ind.slug}`}
            style={{
              display: 'flex',
              flexDirection: 'column',
              textDecoration: 'none',
              color: '#17151A',
              background: '#FFFFFF',
              border: '1.5px solid #17151A',
              borderRadius: 10,
              overflow: 'hidden',
              height: '100%',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#26232C' }}>
              <img
                src={ind.thumb}
                srcSet={ind.thumb.endsWith('-desktop.webp') ? `${ind.thumb.replace('-desktop.webp', '-desktop-sm.webp')} 640w, ${ind.thumb} 1280w` : undefined}
                sizes="(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 420px"
                alt={`${ind.title} verified project preview: ${ind.proofLabel}`}
                width={480}
                height={270}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            </div>
            {/* Proof caption bar sits below the screenshot so client UI stays unobstructed */}
            <div style={{ padding: '7px 16px', background: '#F4F2EC', borderTop: '1px solid #17151A', borderBottom: '1px solid rgba(23,21,26,.14)', ...mono({ fontSize: 11, fontWeight: 600, color: 'rgba(23,21,26,.82)' }) }}>
              {ind.proofLabel}
            </div>
            <div style={{ padding: '18px 18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ fontWeight: 900, fontSize: 19, letterSpacing: '-0.01em', marginBottom: 8 }}>{ind.title}</div>
              <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.56, color: 'var(--ink-muted)', flex: 1 }}>{ind.body}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={mono({ fontSize: 11, fontWeight: 700, background: '#FFD84D', color: '#17151A', padding: '4px 9px', borderRadius: 4 })}>
                  {ind.badge}
                </span>
                <span aria-hidden="true" style={{ fontWeight: 900, color: 'var(--indigo)', fontSize: 17 }}>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Sibling vertical links ensuring all industry pages get strong homepage internal linking */}
      <div style={{ borderTop: '1px solid rgba(23,21,26,.2)', paddingTop: 20, display: 'flex', alignItems: 'center', gap: '8px 20px', flexWrap: 'wrap' }}>
        <span style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', letterSpacing: '.08em', textTransform: 'uppercase' })}>
          More Verticals:
        </span>
        {MORE_VERTICALS.map((mv) => (
          <Link
            key={mv.to}
            to={mv.to}
            style={mono({
              fontSize: 11.5,
              fontWeight: 600,
              color: '#17151A',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
              padding: '6px 0',
            })}
          >
            {`${mv.label} →`}
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesGrid;
