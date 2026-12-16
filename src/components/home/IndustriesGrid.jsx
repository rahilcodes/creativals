import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';

const PRIORITY_INDUSTRIES = [
  { slug: 'saas-tech', title: 'B2B SaaS & Tech', badge: 'GLOBAL HIGH LTV', body: 'Custom marketing sites, technical SEO/GEO for ChatGPT comparisons, PLG demo CRO, and HubSpot pipeline automation.' },
  { slug: 'ecommerce-brands', title: 'E-Commerce & D2C', badge: 'SHOPIFY · CRO · ROAS', body: 'Sub-2s Shopify/Woo storefronts, checkout optimization, paid Shopping funnels, and automated retention flows.' },
  { slug: 'healthcare', title: 'Healthcare & Clinics', badge: 'PATIENT BOOKING SYSTEMS', body: 'HIPAA/privacy-aware clinic sites, local Maps dominance, procedure SEO, and WhatsApp patient scheduling.' },
  { slug: 'schools-colleges', title: 'Schools, Colleges & EdTech', badge: 'PROVEN ADMISSIONS TRACK', body: 'High-concurrency admission portals, parent search visibility, and automated counselor follow-up workflows.' },
  { slug: 'real-estate', title: 'Real Estate & Developers', badge: 'HIGH-INTENT QUALIFICATION', body: 'Project microsites, buyer search campaigns, and WhatsApp site-visit qualification across Hyderabad & Dubai.' },
  { slug: 'hotels-resorts', title: 'Hotels & Resorts', badge: 'DIRECT BOOKING ENGINE', body: 'Reduce OTA fee leakage with direct-booking hospitality UX, local search authority, and visual demand.' },
];

const IndustriesGrid = () => (
  <section id="industries" style={{ background: '#F4F2EC', color: '#17151A' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n="06" label="Priority industries" /></Reveal>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 44 }}>
        <div>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 14 }}>
            Engineered around<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>high-intent verticals.</span>
          </h2>
          <p className="cx-lead" style={{ maxWidth: 620 }}>
            Every vertical buys differently. Explore dedicated funnel, SEO, and automation playbooks built for your business model.
          </p>
        </div>
        <Link to="/industries" className="cx-btn cx-btn-outline-ink cx-btn-sm">
          View All Industries →
        </Link>
      </div>

      <div className="cx-grid3" style={{ gap: 20 }}>
        {PRIORITY_INDUSTRIES.map((ind) => (
          <Link key={ind.slug} to={`/industries/${ind.slug}`} className="cx-card-invert" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', height: '100%', boxSizing: 'border-box' }}>
            <div style={{ fontWeight: 800, fontSize: 21, letterSpacing: '-0.01em', marginBottom: 10 }}>{ind.title}</div>
            <p style={{ margin: '0 0 20px', fontSize: 14.5, lineHeight: 1.6, opacity: .8, flex: 1 }}>{ind.body}</p>
            <div style={mono({ fontSize: 10.5, fontWeight: 700, alignSelf: 'flex-start', background: '#FFD84D', color: '#17151A', padding: '6px 12px', borderRadius: 999 })}>
              {ind.badge}
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesGrid;
