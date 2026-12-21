import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';
import { saveMarketPreference } from '../../utils/marketPreference';

const HUBS = [
  { code: 'in', to: '/in', country: 'India', badge: 'INR (₹) · HQ', desc: 'Hyderabad headquarters & pan-India web, SEO, paid ads, and WhatsApp growth systems.', cta: 'Explore India Hub' },
  { code: 'us', to: '/us', country: 'United States', badge: 'USD ($) · EST/PST', desc: 'Fixed-milestone web builds, Technical SEO/GEO, and HubSpot/n8n ops with EST/PST overlap.', cta: 'Explore US Desk' },
  { code: 'uk', to: '/uk', country: 'United Kingdom', badge: 'GBP (£) · GMT/BST', desc: 'Bespoke websites, UK search architecture, and compliant CRM pipelines during London hours.', cta: 'Explore UK Desk' },
  { code: 'ca', to: '/ca', country: 'Canada', badge: 'CAD ($) · EST/PST', desc: 'Fast Next.js/WordPress builds, Canadian local SEO, and Shopify CRO anchored by BC work.', cta: 'Explore Canada Hub' },
  { code: 'ae', to: '/ae', country: 'UAE & Dubai', badge: 'AED · GST +04:00', desc: 'Dubai-aligned web engineering, search/paid funnels, and 24/7 WhatsApp API qualification.', cta: 'Explore UAE Hub' },
];

const GlobalMarketsBand = () => (
  <section id="markets" style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n="07" label="International delivery desks" yellow /></Reveal>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 34 }}>
        <div>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 10 }}>
            Built in Hyderabad.<br />
            <span style={{ color: 'var(--indigo)' }}>Aligned to your time zone.</span>
          </h2>
          <p className="cx-lead" style={{ maxWidth: 640 }}>
            Select a dedicated regional hub for relevant currency scopes, live client proof, overlapping working hours, and local growth playbooks.
          </p>
        </div>
        <Link to="/pricing" className="cx-btn cx-btn-ink cx-btn-sm">Compare Regional Scopes →</Link>
      </div>

      {/* Ruled 5-column desk ledger — zero rounded card boxes or pills */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: '28px 26px' }}>
        {HUBS.map((h) => (
          <Link
            key={h.code}
            to={h.to}
            onClick={() => saveMarketPreference(h.code)}
            style={{
              borderTop: '2px solid #17151A',
              paddingTop: 18,
              textDecoration: 'none',
              color: '#17151A',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 8 })}>
                {h.badge}
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 900, letterSpacing: '-0.015em' }}>{h.country}</h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.56, color: 'rgba(23,21,26,.86)' }}>{h.desc}</p>
            </div>
            <span style={mono({ fontSize: 11.5, fontWeight: 700, color: '#17151A', textDecoration: 'underline', textUnderlineOffset: 3 })}>{`${h.cta} →`}</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default GlobalMarketsBand;
