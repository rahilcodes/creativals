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
  AutomationFlowVisual,
} from '../components/visuals/ArchitectureVisuals';

const SERVICE_PILLARS = [
  {
    n: '01',
    id: 'web',
    head: 'Web & Storefront Engineering',
    sub: 'Custom React/Vite · Clean WordPress · Shopify CRO · Speed',
    Visual: WebDeviceMockup,
    core: [
      { slug: 'custom-websites', title: 'Custom Websites', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'shopify-development', title: 'Shopify Development', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'wordpress-development', title: 'WordPress Development', tag: ['PROVEN', 'indigo'] },
      { slug: 'landing-pages', title: 'High-Converting Landing Pages' },
      { slug: 'ecommerce-development', title: 'E-commerce Development' },
      { slug: 'woocommerce-development', title: 'WooCommerce Development' },
      { slug: 'web-app-development', title: 'Web Application Dev' },
      { slug: 'portal-development', title: 'Portal Development' },
      { slug: 'mobile-applications', title: 'Mobile Applications' },
      { slug: 'hosting-server-ops', title: 'Hosting, Speed & Care Ops' },
    ],
  },
  {
    n: '02',
    id: 'seo',
    head: 'Search & AI Visibility (SEO + GEO)',
    sub: 'Technical SEO · AI Search · Organic Clusters · Google Maps',
    Visual: SeoGeoVisual,
    core: [
      { slug: 'search-engine-optimization', title: 'Search Engine Optimization', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'technical-seo', title: 'Technical SEO & CWV', tag: ['NEW', 'indigo'] },
      { slug: 'ai-seo-geo', title: 'AI Search & GEO Optimization', tag: ['NEW', 'indigo'] },
      { slug: 'local-maps-gbp', title: 'Local Maps & GBP' },
    ],
  },
  {
    n: '03',
    id: 'ads',
    head: 'Paid Acquisition & Conversion (CRO)',
    sub: 'Google Search · Paid Social · Funnel Architecture · CRO',
    Visual: PaidAndCommerceVisual,
    core: [
      { slug: 'google-ads-ppc', title: 'Google Ads & PPC', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'paid-social-ads', title: 'Paid Social Ads', tag: ['POPULAR', 'indigo'] },
      { slug: 'conversion-optimization', title: 'Conversion Optimization (CRO)' },
      { slug: 'lead-generation-funnels', title: 'Lead Generation Funnels' },
      { slug: 'email-marketing', title: 'Email Lifecycle Marketing' },
      { slug: 'whatsapp-sms-marketing', title: 'WhatsApp & SMS Marketing' },
      { slug: 'social-media-management', title: 'Social Media Management' },
      { slug: 'influencer-partnerships', title: 'Influencer Partnerships' },
    ],
  },
  {
    n: '04',
    id: 'automation',
    head: 'AI Workflows, CRM & Creative Systems',
    sub: 'n8n Pipelines · AI Chatbots · CRM Ops · Brand & UX UI',
    Visual: AutomationFlowVisual,
    core: [
      { slug: 'workflow-automations', title: 'Workflow Automations (n8n/API)', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'ai-chatbots', title: 'AI Chatbots & Agents', tag: ['HIGH ROI', 'indigo'] },
      { slug: 'crm-management', title: 'CRM Management (HubSpot/Zoho)' },
      { slug: 'api-integrations', title: 'API & Webhook Integrations' },
      { slug: 'ui-ux-design', title: 'UI / UX Interface Design' },
      { slug: 'brand-identity', title: 'Brand Identity Systems' },
      { slug: 'direct-response-video', title: 'Direct Response Video' },
      { slug: 'copywriting-scripts', title: 'Copywriting & Scripts' },
      { slug: 'short-form-content', title: 'Short-Form Content' },
      { slug: 'logo-design', title: 'Logo Design' },
      { slug: 'social-media-graphics', title: 'Social Media Graphics' },
      { slug: 'pitch-decks', title: 'Pitch Decks' },
      { slug: 'photography', title: 'Brand Photography' },
      { slug: 'print-packaging', title: 'Print & Packaging' },
    ],
  },
];

const SERVICES_FAQS = [
  {
    q: 'Do you engineer both websites and acquisition systems under one team?',
    a: 'Yes. We combine custom React, WordPress, and Shopify engineering with Technical SEO, AI Search (GEO), Google Ads, Paid Social, and n8n/CRM automation so paid and organic traffic lands on fast pages built to convert.',
  },
  {
    q: 'Can international teams in the US, UK, UAE, or Canada engage Creativals cleanly?',
    a: 'Yes. From Kondapur, Hyderabad we maintain daily US (EST/PST), UAE (GST), and UK (GMT) overlap desks, bill cleanly across USD, AED, GBP, or INR, and give 100% source code & ad account ownership from Day 1.',
  },
  {
    q: 'Which core services should we start with first?',
    a: 'Most companies start with our Flagship core: a sub-2s Website / Shopify overhaul paired with CRM-backed lead capture, high-intent Search Ads or Technical SEO/GEO depending on runway.',
  },
  {
    q: 'How are deliverables tracked without long-term lock-ins?',
    a: 'Every engagement ships against clear bi-weekly sprint milestones, GA4 Key Event telemetry, and transparent CRM pipeline attribution before moving month-to-month after initial onboarding.',
  },
];

const SERVICES_SCHEMA = [faqSchema(SERVICES_FAQS)].filter(Boolean);

const ServicesPage = () => {
  const [filter, setFilter] = useState('all');
  const visiblePillars = filter === 'all' ? SERVICE_PILLARS : SERVICE_PILLARS.filter((p) => p.id === filter);

  useSEO({
    title: 'Web Engineering, SEO/GEO, Ads & AI Systems | Creativals',
    description: 'Explore Creativals 4 growth pillars: custom Web, Shopify & WordPress builds, Technical SEO & AI Search (GEO), Paid Ads/CRO, and CRM automation.',
    keywords: 'digital marketing agency services, custom web development, shopify development, technical seo agency, ai seo geo optimization, ai workflow automation',
    ogLocale: 'en_US',
    schema: SERVICES_SCHEMA,
  });

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 56, paddingBottom: 72 }}>
          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 999, padding: '7px 14px', marginBottom: 22 })}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#17151A' }} />
                4 Core Pillars · 36 Systems · Global &amp; India Delivery
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)', marginBottom: 20 }}>
                Full-stack growth.<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Engineered as one system.</span>
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 580, marginBottom: 28 }}>
                Instead of fragmented freelancers across web, SEO, ads, and CRM, partner with integrated senior pods executing everything under unified pipeline attribution.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact#audit-form" className="cx-btn cx-btn-lg cx-btn-yellow">Request Scope Audit →</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-outline-cream">Book 30-Min Call</a>
              </div>
            </div>

            <div>
              <PaidAndCommerceVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4-PILLAR CATALOG — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <div style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 16, padding: '18px 24px', marginBottom: 44 }}>
            <PlatformLogoStrip heading="Technologies & Channels Integrated Across Every Engagement" />
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 44 }}>
            {[
              { id: 'all', label: 'All 4 Pillars' },
              { id: 'web', label: '01 · Web & Storefronts' },
              { id: 'seo', label: '02 · SEO & AI Search' },
              { id: 'ads', label: '03 · Paid Ads & CRO' },
              { id: 'automation', label: '04 · AI, CRM & Brand' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  style={mono({
                    fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
                    padding: '10px 16px', borderRadius: 999, border: '2px solid #17151A',
                    background: active ? '#17151A' : '#FFFFFF',
                    color: active ? '#FFD84D' : '#17151A',
                    cursor: 'pointer',
                  })}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visiblePillars.map((pillar, ci) => {
            const VisualComp = pillar.Visual;
            return (
              <div key={pillar.id} style={{ marginBottom: ci < visiblePillars.length - 1 ? 68 : 0 }}>
                <Reveal><SecNum n={pillar.n} label={pillar.head} /></Reveal>
                <div className="cx-grid2" style={{ gap: 28, alignItems: 'center', marginBottom: 28 }}>
                  <div>
                    <h2 className="cx-display" style={{ fontSize: 'clamp(28px,3.2vw,44px)', marginBottom: 10 }}>{pillar.head}</h2>
                    <div className="cx-mega-colhead" style={{ marginBottom: 0 }}>{pillar.sub}</div>
                  </div>
                  <VisualComp compact />
                </div>

                <div className="cx-grid3" style={{ gap: 16 }}>
                  {pillar.core.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="cx-card-invert"
                      style={{ padding: '20px 22px', height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontWeight: 800, fontSize: 16, letterSpacing: '-0.01em' }}>
                        {s.title}
                        {s.tag && <span className={`cx-tag cx-tag-${s.tag[1]}`}>{s.tag[0]}</span>}
                      </span>
                      <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 18, flex: 'none' }}>→</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── REGIONAL & MARKET HUBS — white ── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Regional execution hubs" /></Reveal>
          <div className="cx-grid3" style={{ gap: 18 }}>
            {[
              { to: '/in', title: 'India National Hub', sub: 'INR tiers · Hyd / BLR / MUM / DEL' },
              { to: '/us', title: 'United States Desk', sub: 'USD scopes · EST / PST overlap' },
              { to: '/ae', title: 'UAE / Dubai Hub', sub: 'AED scopes · WhatsApp & GST sync' },
              { to: '/digital-marketing-agency-hyderabad', title: 'Hyderabad Growth Agency', sub: 'Kondapur HQ local execution' },
              { to: '/seo-company-hyderabad', title: 'SEO Company Hyderabad', sub: 'Maps 3-Pack & local commercial SEO' },
              { to: '/website-development-company-hyderabad', title: 'Web Development Hyderabad', sub: 'React, WordPress & Shopify engineering' },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="cx-card" style={{ padding: '22px', textDecoration: 'none', color: '#17151A', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, background: '#F4F2EC' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17 }}>{item.title}</div>
                  <div style={mono({ fontSize: 11, color: '#4F46E5', marginTop: 4 })}>{item.sub}</div>
                </div>
                <span style={{ fontWeight: 900, fontSize: 20 }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ & CTA ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="06" label="Common questions" /></Reveal>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
                Scoped clearly.<br />
                <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Delivered on schedule.</span>
              </h2>
              <a href={waLink('Hi! I want to scope a service package with Creativals.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-ink cx-btn-sm">
                Quick Question on WhatsApp →
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
