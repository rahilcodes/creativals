import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { Reveal, SecNum, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import {
  PlatformLogoStrip,
  WebDeviceMockup,
  SeoGeoVisual,
  PaidAndCommerceVisual,
  BrandingCreativeVisual,
  AutomationFlowVisual,
} from '../components/visuals/ArchitectureVisuals';
import { AGENCY_CATEGORIES } from '../data/serviceCatalog';
import { PROOF_FACTS } from '../config/organization';

const CATEGORY_VISUAL_MAP = {
  'web-ecommerce': WebDeviceMockup,
  'seo-organic': SeoGeoVisual,
  'digital-marketing': PaidAndCommerceVisual,
  'branding-creative': BrandingCreativeVisual,
  'ai-automation': AutomationFlowVisual,
};

const SERVICES_FAQS = [
  {
    q: 'Do you engineer websites, SEO, paid marketing, branding, and automation under one roof?',
    a: 'Yes. Across 5 integrated categories we deliver websites & e-commerce (including maintenance), technical & local SEO, paid ads & social marketing, branding & creative design, and CRM/WhatsApp workflow automation.',
  },
  {
    q: 'Can international teams in the US, UK, UAE, or Canada work smoothly with Creativals?',
    a: 'Yes. From our Kondapur, Hyderabad HQ we maintain daily US (EST/PST), UK (GMT/BST), Canada (EST/PST), and UAE (GST) overlap hours, scope cleanly in INR, USD, GBP, CAD, or AED, and grant 100% client ownership from Day 1.',
  },
  {
    q: 'Which core services should businesses start with first?',
    a: 'Businesses needing immediate leads pair high-intent Google/Meta Ads with conversion landing fixes; businesses building long-term compounding demand invest in custom websites, technical SEO/GEO, brand identity, and WhatsApp CRM automation.',
  },
  {
    q: 'How are deliverables structured without long-term contracts?',
    a: 'Every scope documents explicit deliverables, sprint milestones, GA4 Key Events, and CRM tracking upfront. Ongoing retainers operate month-to-month after initial onboarding with zero lock-in clauses.',
  },
];

const SERVICES_SCHEMA = [faqSchema(SERVICES_FAQS)].filter(Boolean);

const ServicesPage = () => {
  const [filter, setFilter] = useState('all');
  const visibleCategories = filter === 'all'
    ? AGENCY_CATEGORIES
    : AGENCY_CATEGORIES.filter((c) => c.id === filter);

  useSEO({
    title: `${PROOF_FACTS.serviceCount} Digital Growth, Web, SEO & AI Services | Creativals`,
    description: `Explore Creativals 5 agency categories (${PROOF_FACTS.serviceCount} services): Websites & E-Commerce, SEO & GEO, Paid Marketing, Branding & AI Automation.`,
    keywords: 'full service digital agency, website development ecommerce, technical seo local seo geo, google ads meta ads, branding creative agency, ai whatsapp crm automation',
    ogLocale: 'en_US',
    schema: SERVICES_SCHEMA,
  });

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 52, paddingBottom: 68 }}>
          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '6px 12px', marginBottom: 20 })}>
                <span style={{ width: 6, height: 6, borderRadius: 2, background: '#17151A' }} />
                {`${PROOF_FACTS.serviceCategoriesCount} Core Categories · ${PROOF_FACTS.serviceCount} Capabilities · Global & India`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.3vw, 58px)', marginBottom: 18 }}>
                Five capabilities.<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>One full-service agency.</span>
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 580, marginBottom: 26 }}>
                Instead of coordinating disconnected web developers, SEO vendors, ad agencies, and automation contractors, partner with one senior team spanning development, search, paid media, creative, and CRM ops.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact#audit-form" className="cx-btn cx-btn-lg cx-btn-yellow">Request Free Growth Audit →</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-outline-cream">Book 30-Min Call</a>
              </div>
            </div>

            <div>
              <PaidAndCommerceVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ── 5-CATEGORY SERVICE ARCHITECTURE — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <div style={{ background: '#FFFFFF', border: '1.5px solid #17151A', borderRadius: 10, padding: '18px 22px', marginBottom: 34 }}>
            <PlatformLogoStrip heading="Verified Technology Stack & Channels Integrated Across Every Engagement" />
          </div>

          <div className="cx-underline-tabs" role="tablist" aria-label="Filter service categories" style={{ marginBottom: 42 }}>
            {[
              { id: 'all', label: `All 5 Categories (${PROOF_FACTS.serviceCount})` },
              ...AGENCY_CATEGORIES.map((c) => ({ id: c.id, label: `${c.num} · ${c.shortTitle}` })),
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`cx-underline-tab${active ? ' is-active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visibleCategories.map((cat, ci) => {
            const VisualComp = CATEGORY_VISUAL_MAP[cat.id] || WebDeviceMockup;
            return (
              <div key={cat.id} id={cat.id} style={{ scrollMarginTop: 90, marginBottom: ci < visibleCategories.length - 1 ? 68 : 0 }}>
                <Reveal><SecNum n={cat.num} label={cat.title} /></Reveal>
                <div className="cx-grid2" style={{ gap: 28, alignItems: 'center', marginBottom: 28 }}>
                  <div>
                    <h2 className="cx-display" style={{ fontSize: 'clamp(28px,3.2vw,44px)', marginBottom: 12 }}>{cat.title}</h2>
                    <p style={{ margin: '0 0 14px', fontSize: 15.5, lineHeight: 1.6, color: 'var(--ink-muted)' }}>{cat.summary}</p>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 14, color: 'var(--ink-muted)', fontWeight: 600 }}>
                      {cat.highlights.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  </div>
                  <VisualComp compact />
                </div>

                {/* Ruled editorial index — zero uneven tablet card heights */}
                <div className="cx-ruled-list">
                  {cat.services.map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`} className="cx-ruled-row">
                      <span className="rr-title">{s.title}</span>
                      <span className="rr-meta">
                        {s.tag && <span className={`cx-tag cx-tag-${s.tag[1]}`}>{s.tag[0]}</span>}
                        <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 16 }}>→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── ALL 5 REGIONAL & LOCAL HUBS — white ── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1.5px solid rgba(23,21,26,.16)' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="06" label="Regional execution hubs" /></Reveal>
          <div className="cx-grid3" style={{ gap: '0 32px' }}>
            {[
              { to: '/in', title: 'India National Hub', sub: 'INR tiers · Hyd / BLR / MUM / DEL' },
              { to: '/us', title: 'United States Desk', sub: 'USD scopes · EST / PST overlap' },
              { to: '/uk', title: 'United Kingdom Desk', sub: 'GBP scopes · GMT / BST overlap' },
              { to: '/ca', title: 'Canada Market Hub', sub: 'CAD scopes · Burnaby / Toronto sync' },
              { to: '/ae', title: 'UAE / Dubai Hub', sub: 'AED scopes · WhatsApp & GST sync' },
              { to: '/digital-marketing-agency-hyderabad', title: 'Hyderabad HQ Hub', sub: 'Local SEO, Ads, Branding & Web' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="cx-ruled-row" style={{ borderTop: '1.5px solid #17151A', borderBottom: 'none', paddingTop: 18, paddingBottom: 22 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17 }}>{item.title}</div>
                  <div style={mono({ fontSize: 11.5, fontWeight: 600, color: 'var(--indigo)', marginTop: 4 })}>{item.sub}</div>
                </div>
                <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 18 }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECIALIZED GUIDES, TOOLS & LEGACY AUDITS ── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1.5px solid rgba(23,21,26,.16)' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="06b" label="Growth resources & deep dives" /></Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
            Tools, Playbooks &amp; <span style={{ color: 'var(--indigo)' }}>Specialized Audits.</span>
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
            {[
              ['/tools', 'Free Calculators & Tools'],
              ['/solutions', 'Industry × Service Solutions'],
              ['/guides', 'Pricing & Strategy Guides'],
              ['/compare', 'Side-by-Side Comparisons'],
              ['/playbooks', 'Execution Playbooks'],
              ['/glossary', 'Technical & SEO Glossary'],
              ['/locations', 'India States & Global Hubs'],
              ['/cro-services', 'CRO Services Audit'],
              ['/youtube-ads-management', 'YouTube Ads Strategy'],
              ['/franchise-seo-audit', 'Franchise SEO Audit'],
              ['/google-ads-management', 'Google Ads Management'],
              ['/enterprise-seo-audit', 'Enterprise SEO Audit'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="cx-btn cx-btn-outline-ink cx-btn-sm"
                style={{ fontSize: 11.5 }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ & CTA ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '1.5px solid rgba(23,21,26,.16)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="07" label="Common questions" /></Reveal>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
                Scoped clearly.<br />
                <span style={{ color: 'var(--indigo)' }}>Delivered on schedule.</span>
              </h2>
              <a href={waLink('Hi! I want to scope a service package with Creativals.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-ink cx-btn-sm">
                Quick Question on WhatsApp →
              </a>
            </div>
            <div style={{ borderBottom: '1.5px solid rgba(23,21,26,.22)' }}>
              {SERVICES_FAQS.map((f, i) => (
                <details key={f.q} className="cx-faq" open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className="plus">+</span>
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
