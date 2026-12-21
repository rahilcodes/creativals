import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, WA_INDIA, mono } from '../ui/primitives';
import { PROOF_FACTS } from '../../config/organization';

const LEADERS = [
  { name: 'Mohammed Rahil Azeez', role: 'Founder & CEO', focus: 'Growth Strategy & Client Accounts', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
  { name: 'Mohammed Rian Azeez', role: 'Head of Engineering', focus: 'React, WordPress & Speed Ops', img: '/rian.webp', to: '/mohammed-rian-azeez' },
  { name: 'Syed Ahmed', role: 'Head of Growth', focus: 'SEO, GEO & Paid Funnels', img: '/ahmed.webp', to: '/syed-ahmed' },
  { name: 'Mohammed Farhan Azeez', role: 'Creative Director', focus: 'Brand Systems & UI/UX', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
  { name: 'Syed Ahmed Ali Shadab', role: 'Chief Marketing Officer', focus: 'Direct Response & Retention', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
];

const BENCHMARK_ROWS = [
  ['How strategy is built', 'Disconnected ad & web vendors', 'Unified Web, SEO, Paid Ads, Brand & AI system'],
  ['Website & speed foundation', 'Slow page-builder templates', 'Custom React, Gutenberg WP & Shopify builds'],
  ['Measurement & reporting', 'Vanity impressions & clicks', 'GA4 Key Events, CRM tracking & clear milestone logs'],
  ['Client protections', '6–12 month contract lock-ins', 'Month-to-month post-onboarding · Day-1 asset ownership'],
];

const LeadershipTrustBand = () => (
  <section id="difference" data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n="06" label="Why Creativals & senior team" dark /></Reveal>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 30 }}>
        <div>
          <h2 className="cx-display cx-h2" style={{ margin: '0 0 12px', maxWidth: 860 }}>
            Senior specialists do the work.<br />
            <span style={{ color: '#FFD84D' }}>You own every asset from Day 1.</span>
          </h2>
          <p className="cx-lead cx-lead-light" style={{ maxWidth: 660 }}>
            Partner directly with Creativals&apos; senior engineering, SEO, paid media, creative, and CRM leaders in Hyderabad — zero junior handoffs across India or overseas engagements.
          </p>
        </div>
        <Link to="/about-us" className="cx-btn cx-btn-yellow cx-btn-sm">
          About Kondapur HQ &amp; Team →
        </Link>
      </div>

      {/* Equal-height Senior Leadership Portrait Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: 14, marginBottom: 28, alignItems: 'stretch' }}>
        {LEADERS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '15px 16px',
              background: '#17151A',
              color: '#F4F2EC',
              border: '1.5px solid rgba(255,216,77,.42)',
              borderRadius: 10,
              textDecoration: 'none',
              height: '100%',
              boxSizing: 'border-box',
            }}
          >
            <img
              src={l.img}
              alt={`${l.name}, ${l.role} at Creativals`}
              width={60}
              height={60}
              loading="lazy"
              decoding="async"
              style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover', objectPosition: 'top center', border: '1.5px solid #FFD84D', flex: 'none' }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#FFD84D', lineHeight: 1.2 }}>{l.name}</div>
              <div style={mono({ fontSize: 11, letterSpacing: '.04em', textTransform: 'uppercase', color: '#F4F2EC', marginTop: 4 })}>{l.role}</div>
              <div style={{ fontSize: 12.5, color: 'rgba(244,242,236,.84)', marginTop: 3 }}>{l.focus}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Clear Plain-English Agency Comparison Table */}
      <div style={{ borderRadius: 10, overflow: 'hidden', border: '1.5px solid #17151A' }}>
        <div className="cx-cmp-row cx-cmp-head" style={mono({ fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase', background: '#17151A', color: '#F4F2EC', borderTop: 'none' })}>
          <div style={{ padding: '14px 24px', color: '#F4F2EC' }}>Agency Standard</div>
          <div style={{ padding: '14px 24px', color: 'rgba(244,242,236,.84)' }}>Typical Vendor</div>
          <div style={{ padding: '14px 24px', background: '#FFD84D', color: '#17151A', fontWeight: 700 }}>Creativals Standard</div>
        </div>
        {BENCHMARK_ROWS.map(([label, them, us]) => (
          <div key={label} className="cx-cmp-row">
            <div className="cx-cmp-t" style={{ fontWeight: 800 }}>{label}</div>
            <div className="cx-cmp-c" data-col="Typical Vendor" style={{ color: 'var(--ink-muted)' }}>{them}</div>
            <div className="cx-cmp-c" data-col="Creativals Standard" style={{ fontWeight: 700, background: '#FFF8E0', color: '#17151A' }}>{us}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', background: '#FFD84D', color: '#17151A', border: '1.5px solid #17151A', borderRadius: 10, padding: '18px 24px' }}>
        <div style={{ fontWeight: 800, fontSize: 16 }}>
          {`100% ownership of your code, domains, GA4, ad accounts & CRM data · ${PROOF_FACTS.replySla}.`}
        </div>
        <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="difference_sla" className="cx-btn cx-btn-ink cx-btn-sm" style={{ whiteSpace: 'nowrap' }}>
          Request Free Audit →
        </a>
      </div>
    </div>
  </section>
);

export default LeadershipTrustBand;
