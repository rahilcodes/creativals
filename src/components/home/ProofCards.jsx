import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';
import { CasePreviewFrame } from '../visuals/ArchitectureVisuals';

const FEATURED_CASES = [
  {
    slug: 'glampinn-valley',
    theme: 'indigo',
    domain: 'glampinnvalley.com',
    categoryTag: 'HOSPITALITY · INDIA',
    highlightStat: 'Luxury Direct-Booking UX',
    clientName: 'Glampinn Valley',
    summary: 'Built a luxury geodesic-dome hospitality website, availability flow, and discovery funnel from zero.',
    pills: ['Custom Web UX', 'Live Footer Credit'],
    screenshotUrl: '/work/glampinn-valley-desktop.webp',
    mobileScreenshotUrl: '/work/glampinn-valley-mobile.webp',
    creditVerified: true,
  },
  {
    slug: 'learniz',
    theme: 'white',
    domain: 'learniz.in',
    categoryTag: 'EDTECH SAAS · INDIA',
    highlightStat: 'Persona Demo Architecture',
    clientName: 'Learniz',
    summary: 'Persona-switched EdTech platform comparing traditional vs interactive classrooms for school leaders.',
    pills: ['Custom UI/UX', 'Live Footer Credit'],
    screenshotUrl: '/work/learniz-desktop.webp',
    mobileScreenshotUrl: '/work/learniz-mobile.webp',
    creditVerified: true,
  },
  {
    slug: 'curlvee',
    theme: 'ink',
    domain: 'curlvee.co.in',
    categoryTag: 'B2B ENGINEERING · INDIA',
    highlightStat: 'FEA / CFD Simulation Hub',
    clientName: 'CurlVee Techno Labs',
    summary: 'Enterprise multi-physics simulation website with workstation visuals and structured R&D brief intake.',
    pills: ['Enterprise B2B', 'Live Footer Credit'],
    screenshotUrl: '/work/curlvee-desktop.webp',
    mobileScreenshotUrl: '/work/curlvee-mobile.webp',
    creditVerified: true,
  },
  {
    slug: 'shield-lock-and-key',
    theme: 'white',
    domain: 'shieldlockandkey.com.au',
    categoryTag: 'LOCAL SERVICES · AUSTRALIA',
    highlightStat: 'Perth 24/7 Call Funnel',
    clientName: 'Shield Lock & Key Australia',
    summary: 'Dark high-contrast Perth trade website built around mobile emergency call conversions and suburb SEO.',
    pills: ['Perth, AU', 'Live Footer Credit'],
    screenshotUrl: '/work/shield-lock-and-key-desktop.webp',
    mobileScreenshotUrl: '/work/shield-lock-and-key-mobile.webp',
    creditVerified: true,
  },
  {
    slug: 'amego-home-studio',
    theme: 'indigo',
    domain: 'amegohomestudio.com',
    categoryTag: 'LUXURY INTERIORS · INDIA',
    highlightStat: 'Estimator + 2-Hr Callback',
    clientName: 'Amego Home Studio',
    summary: 'Co-branded turnkey interior platform featuring an interactive Price Calculator and paid search landing pages.',
    pills: ['Paid Funnel + Web', 'Live Footer Credit'],
    screenshotUrl: '/work/amego-home-studio-desktop.webp',
    mobileScreenshotUrl: '/work/amego-home-studio-mobile.webp',
    creditVerified: true,
  },
  {
    slug: 'gore-rabell',
    theme: 'white',
    domain: 'gore-rabell.com',
    categoryTag: 'REAL ESTATE · FLORIDA, USA',
    highlightStat: 'MLS Search + Portals',
    clientName: 'Gore-Rabell Real Estate',
    summary: 'Gainesville FL brokerage and property management platform uniting For Sale, Rental, and Portal journeys.',
    pills: ['Florida, USA', 'Live Footer Credit'],
    screenshotUrl: '/work/gore-rabell-desktop.webp',
    mobileScreenshotUrl: '/work/gore-rabell-mobile.webp',
    creditVerified: true,
  },
];

const LEADERS = [
  { name: 'Mohammed Rahil Azeez', role: 'Founder & CEO', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
  { name: 'Mohammed Rian Azeez', role: 'Head of Engineering', img: '/rian.webp', to: '/mohammed-rian-azeez' },
  { name: 'Syed Ahmed', role: 'Head of Growth', img: '/ahmed.webp', to: '/syed-ahmed' },
  { name: 'Mohammed Farhan Azeez', role: 'Creative Director', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
  { name: 'Syed Ahmed Ali Shadab', role: 'Chief Marketing Officer', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
];

const THEMES = {
  indigo: { bg: '#4F46E5', fg: '#F4F2EC', muted: 'rgba(244,242,236,.85)', pillBorder: 'rgba(244,242,236,.35)', border: '2px solid #17151A', ctaCls: 'cx-btn-yellow' },
  ink: { bg: '#17151A', fg: '#F4F2EC', muted: 'rgba(244,242,236,.82)', pillBorder: 'rgba(244,242,236,.32)', border: '2px solid #17151A', ctaCls: 'cx-btn-yellow' },
  white: { bg: '#FFFFFF', fg: '#17151A', muted: 'rgba(23,21,26,.76)', pillBorder: 'rgba(23,21,26,.3)', border: '2px solid #17151A', ctaCls: 'cx-btn-ink' },
};

const ProofCards = () => (
  <section id="proof" style={{ background: '#F4F2EC', color: '#17151A' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n="04" label="Verified portfolio & leadership" /></Reveal>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 42 }}>
        <div>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 14 }}>
            Real client websites.<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Real leadership.</span>
          </h2>
          <p className="cx-lead" style={{ maxWidth: 620 }}>
            Inspect verified production websites delivered across India, the USA, and Australia — alongside the senior team running every sprint from Kondapur HQ.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/case-studies" className="cx-btn cx-btn-ink cx-btn-sm">Explore 34+ Visual Builds →</Link>
          <Link to="/results" className="cx-btn cx-btn-outline-ink cx-btn-sm">Browse 190+ Clients</Link>
        </div>
      </div>

      {/* 6 Verified Real-Screenshot Project Cards (Desktop + Mobile Device Frames) */}
      <div className="cx-grid3" style={{ gap: 22, marginBottom: 48 }}>
        {FEATURED_CASES.map((c) => {
          const t = THEMES[c.theme];
          return (
            <article key={c.slug} style={{ background: t.bg, color: t.fg, border: t.border, borderRadius: 18, padding: '22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <CasePreviewFrame
                screenshotUrl={c.screenshotUrl}
                mobileScreenshotUrl={c.mobileScreenshotUrl}
                domain={c.domain}
                creditVerified={c.creditVerified}
                eager
                clientName={c.clientName}
                categoryTag={c.categoryTag}
                highlightStat={c.highlightStat}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={mono({ fontSize: 10, opacity: .76, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 4 })}>{c.categoryTag}</div>
                <h3 style={{ fontWeight: 900, fontSize: 21, letterSpacing: '-0.015em', margin: '0 0 8px' }}>{c.clientName}</h3>
                <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.58, color: t.muted, flex: 1 }}>{c.summary}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                  {c.pills.map((p) => (
                    <span key={p} style={mono({ fontSize: 10.5, border: `1px solid ${t.pillBorder}`, borderRadius: 999, padding: '4px 10px' })}>{p}</span>
                  ))}
                </div>
                <Link to={`/case-studies/${c.slug}`} className={`cx-btn cx-btn-sm ${t.ctaCls}`} style={{ width: '100%', boxSizing: 'border-box' }}>
                  Inspect Case Study →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Leadership & HQ Authority Strip (eager WebP portraits) */}
      <div style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 18, padding: '26px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 20 }}>
          <div>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: '#4F46E5', textTransform: 'uppercase' })}>
              Senior Leadership Team · Kondapur, Hyderabad HQ
            </div>
            <div style={{ fontWeight: 800, fontSize: 19, marginTop: 4 }}>
              Zero junior handoffs — senior strategists &amp; engineers directly accountable for delivery
            </div>
          </div>
          <Link to="/about-us" style={mono({ fontSize: 11.5, fontWeight: 700, color: '#4F46E5', textDecoration: 'underline' })}>
            About Our Agency →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          {LEADERS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
                border: '1.5px solid rgba(23,21,26,.16)', borderRadius: 12,
                textDecoration: 'none', color: '#17151A', background: '#F4F2EC',
              }}
            >
              <img
                src={l.img}
                alt={`${l.name}, ${l.role} at Creativals`}
                width={48}
                height={48}
                loading="eager"
                decoding="async"
                style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: '1.5px solid #17151A', flex: 'none' }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 13.5, lineHeight: 1.2 }}>{l.name}</div>
                <div style={mono({ fontSize: 10, opacity: .72, marginTop: 3 })}>{l.role}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProofCards;
