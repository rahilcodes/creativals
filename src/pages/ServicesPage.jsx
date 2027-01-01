import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { CALENDLY_URL, waLink } from '../components/ui/primitives';
import { Arr, Dot, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">{`${PROOF_FACTS.serviceCategoriesCount} Core Categories · ${PROOF_FACTS.serviceCount} Capabilities · Global & India`}</p>
            <h1 className="h1">
              Five capabilities. <br />
              <em>One full-service agency<Dot /></em>
            </h1>
            <p className="lede">
              Instead of coordinating disconnected web developers, SEO vendors, ad agencies, and automation contractors, partner with one senior team spanning development, search, paid media, creative, and CRM ops.
            </p>
            <div className="phero-cta">
              <Link className="btn btn-ink" to="/contact#audit-form">Request Free Growth Audit <Arr /></Link>
              <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer">Book 30-Min Call</a>
            </div>
          </div>

          <div>
            <PaidAndCommerceVisual />
          </div>
        </div>
      </section>

      {/* ── 5-CATEGORY SERVICE ARCHITECTURE ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <div className="panel" style={{ marginBottom: 'clamp(26px, 3vw, 40px)' }}>
            <PlatformLogoStrip heading="Verified Technology Stack & Channels Integrated Across Every Engagement" />
          </div>

          <div className="filters" role="tablist" aria-label="Filter service categories">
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
                  className={active ? 'is-on' : undefined}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visibleCategories.map((cat) => {
            const VisualComp = CATEGORY_VISUAL_MAP[cat.id] || WebDeviceMockup;
            return (
              <div className="cat" key={cat.id} id={cat.id}>
                <SecLabel n={cat.num}>{cat.title}</SecLabel>
                <div className="cat-top">
                  <div>
                    <h2 className="h2">{cat.title}</h2>
                    <p className="lede">{noDash(cat.summary)}</p>
                    <ul className="ticks">
                      {cat.highlights.map((h) => <li key={h}>{noDash(h)}</li>)}
                    </ul>
                  </div>
                  <VisualComp compact />
                </div>

                <div className="linkgrid">
                  {cat.services.map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`}>
                      <span>{s.title}</span>
                      <span className="lg-m">
                        {s.tag && <span className="tag">{s.tag[0]}</span>}
                        <Arr />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── ALL 5 REGIONAL & LOCAL HUBS ── */}
      <section className="sec nx">
        <div className="wrap">
          <SecLabel n="06">Regional execution hubs</SecLabel>
          <div className="linkgrid" style={{ marginTop: 22 }}>
            {[
              { to: '/in', title: 'India National Hub', sub: 'INR tiers · Hyd / BLR / MUM / DEL' },
              { to: '/us', title: 'United States Desk', sub: 'USD scopes · EST / PST overlap' },
              { to: '/uk', title: 'United Kingdom Desk', sub: 'GBP scopes · GMT / BST overlap' },
              { to: '/ca', title: 'Canada Market Hub', sub: 'CAD scopes · Burnaby / Toronto sync' },
              { to: '/ae', title: 'UAE / Dubai Hub', sub: 'AED scopes · WhatsApp & GST sync' },
              { to: '/digital-marketing-agency-hyderabad', title: 'Hyderabad HQ Hub', sub: 'Local SEO, Ads, Branding & Web' },
            ].map((item) => (
              <Link key={item.to} to={item.to}>
                <div>
                  <div>{item.title}</div>
                  <div className="lg-s">{item.sub}</div>
                </div>
                <Arr />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECIALIZED GUIDES, TOOLS & LEGACY AUDITS ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <header className="sec-head">
            <SecLabel n="06b">Growth resources &amp; deep dives</SecLabel>
            <h2 className="h2">
              Tools, Playbooks &amp; <span className="dim">Specialized Audits<Dot /></span>
            </h2>
          </header>
          <div className="more" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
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
              ['/branding-agency-hyderabad', 'Branding Agency Hyderabad'],
              ['/social-media-marketing-agency-hyderabad', 'Social Media Marketing Hyderabad'],
              ['/graphic-design-agency-hyderabad', 'Graphic Design Agency Hyderabad'],
              ['/digital-marketing-agency-for-small-businesses', 'Small Business Digital Marketing'],
              ['/services/website-maintenance', 'Website Maintenance & Care'],
            ].map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sec nx">
        <div className="wrap faq">
          <div className="faq-side">
            <SecLabel n="07">Common questions</SecLabel>
            <h2 className="h2">
              Scoped clearly.<br />
              <span className="dim">Delivered on schedule<Dot /></span>
            </h2>
            <a className="btn btn-line btn-sm" style={{ marginTop: 22 }} href={waLink('Hi! I want to scope a service package with Creativals.')} target="_blank" rel="noreferrer">
              Quick Question on WhatsApp <Arr />
            </a>
          </div>
          <div className="faq-list">
            {SERVICES_FAQS.map((f, i) => (
              <details key={f.q} className="qa" open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="qa-i">+</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
