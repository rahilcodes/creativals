import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';
import { CasePreviewFrame } from '../visuals/ArchitectureVisuals';

const FEATURED_CASES = [
  {
    slug: 'glampinn-valley',
    theme: 'indigo',
    categoryTag: 'HOSPITALITY · 12 MONTHS',
    highlightStat: '30M+ Views · 30K Followers',
    clientName: 'Glampinn Valley',
    summary: 'Built end-to-end digital brand ecosystem and direct discovery engine for a destination resort starting from zero online presence.',
    pills: ['Content Engine', 'Direct Bookings'],
    screenshotUrl: null, // [PENDING FOUNDER ASSET] Add /work/glampinn-valley.webp once provided
  },
  {
    slug: 'hotel-sky-international',
    theme: 'white',
    categoryTag: 'HOTELS · HYDERABAD',
    highlightStat: '+92% Direct Revenue (Same Ad Spend)',
    clientName: 'Hotel Sky International',
    summary: 'Reduced OTA commission dependency by connecting high-intent search funnels to direct WhatsApp & booking workflows.',
    pills: ['Direct Search Funnel', 'WhatsApp Concierge'],
    screenshotUrl: null,
  },
  {
    slug: 'teak-studio',
    theme: 'ink',
    categoryTag: 'HIGH-TICKET RETAIL · INDIA',
    highlightStat: '10x Inbound Lead Volume',
    clientName: 'Teak Studio',
    summary: 'Transformed a showroom-only premium furniture studio into a repeatable digital enquiry machine.',
    pills: ['Performance Ads', 'Lead Capture UX'],
    screenshotUrl: null,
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
            Commercial outcomes.<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Real leadership.</span>
          </h2>
          <p className="cx-lead" style={{ maxWidth: 600 }}>
            Inspect documented engagement structures and meet the senior practitioners running every sprint from Kondapur HQ.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/case-studies" className="cx-btn cx-btn-ink cx-btn-sm">All Case Studies →</Link>
          <Link to="/results" className="cx-btn cx-btn-outline-ink cx-btn-sm">Filter 160+ Clients</Link>
        </div>
      </div>

      {/* 3 Visual-First Case Cards */}
      <div className="cx-grid3" style={{ gap: 22, marginBottom: 48 }}>
        {FEATURED_CASES.map((c) => {
          const t = THEMES[c.theme];
          return (
            <article key={c.slug} style={{ background: t.bg, color: t.fg, border: t.border, borderRadius: 18, padding: '22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <CasePreviewFrame
                screenshotUrl={c.screenshotUrl}
                clientName={c.clientName}
                categoryTag={c.categoryTag}
                highlightStat={c.highlightStat}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontWeight: 900, fontSize: 21, letterSpacing: '-0.015em', margin: '0 0 8px' }}>{c.clientName}</h3>
                <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.58, color: t.muted, flex: 1 }}>{c.summary}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                  {c.pills.map((p) => (
                    <span key={p} style={mono({ fontSize: 10.5, border: `1px solid ${t.pillBorder}`, borderRadius: 999, padding: '4px 10px' })}>{p}</span>
                  ))}
                </div>
                <Link to={`/case-studies/${c.slug}`} className={`cx-btn cx-btn-sm ${t.ctaCls}`} style={{ width: '100%', boxSizing: 'border-box' }}>
                  Inspect Full Case Study →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Leadership & HQ Authority Strip (renders all 5 real WebP photos on Homepage!) */}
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
