import React, { useMemo, useState, useSyncExternalStore } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { Reveal, SecNum, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import {
  CasePreviewFrame,
  FeaturedProjectGrid,
  SeoGeoVisual,
  PaidAndCommerceVisual,
  BrandingCreativeVisual,
  AutomationFlowVisual,
} from '../components/visuals/ArchitectureVisuals';
import { PROOF_FACTS } from '../config/organization';

const WORK_CATEGORIES = [
  'All Work',
  'Website Development',
  'E-Commerce Development',
  'SEO & Organic Growth',
  'Digital Marketing',
  'Branding & Graphic Design',
  'Creative & Photography',
  'AI Automation',
];

const MARKETS = ['All', 'India', 'USA', 'Canada', 'Australia', 'Guyana', 'Malaysia'];

const KEY_NUMBERS = [
  { v: `${PROOF_FACTS.flagshipCaseStudies}`, l: 'Flagship Case Studies' },
  { v: `${PROOF_FACTS.verifiedClientProfiles}`, l: 'Verified Client Websites' },
  { v: PROOF_FACTS.brandsServed, l: 'Brands Served Since 2019' },
  { v: `${PROOF_FACTS.countriesServedCount}`, l: 'Countries Delivered' },
];

const mapServiceToWorkCats = (services = [], industry = '') => {
  const out = new Set();
  const s = services.join(' ');
  if (/custom-websites|wordpress-development|portal-development|web-app-development|mobile-applications|hosting-server-ops/.test(s)) out.add('Website Development');
  if (/ecommerce|shopify|woocommerce/.test(s) || /retail|d2c|commerce/i.test(industry)) out.add('E-Commerce Development');
  if (/search-engine-optimization|technical-seo|local-maps-gbp|ai-seo-geo/.test(s)) out.add('SEO & Organic Growth');
  if (/google-ads-ppc|paid-social-ads|social-media-management|conversion-optimization|lead-generation-funnels/.test(s)) out.add('Digital Marketing');
  if (/brand-identity|logo-design|ui-ux-design|print-packaging|pitch-decks/.test(s)) out.add('Branding & Graphic Design');
  if (/direct-response-video|short-form-content|social-media-graphics|photography|copywriting-scripts/.test(s) || /hospitality|venues|dining|food/i.test(industry)) out.add('Creative & Photography');
  if (/workflow-automations|ai-chatbots|crm-management|api-integrations|whatsapp-sms-marketing/.test(s) || /ai saas|operations/i.test(industry)) out.add('AI Automation');
  if (out.size === 0) out.add('Website Development');
  return Array.from(out);
};

const DISCIPLINE_SHOWCASE = {
  'SEO & Organic Growth': {
    title: 'SEO & Search Visibility Proof',
    subtitle: 'Technical Core Web Vitals, clean canonicals, Google Business Profile Map Pack, and international hreflang architecture — backed by verified search engagements.',
    Visual: SeoGeoVisual,
    ctaTo: '/services/search-engine-optimization',
    ctaLabel: 'Explore SEO & AI Visibility Services →',
  },
  'Digital Marketing': {
    title: 'Performance Ads & Funnel Proof',
    subtitle: 'Google Search, Meta Lead Generation, and conversion landing pages connected straight to tracked CRM stages.',
    Visual: PaidAndCommerceVisual,
    ctaTo: '/services/google-ads-ppc',
    ctaLabel: 'Explore Digital Marketing Services →',
  },
  'Branding & Graphic Design': {
    title: 'Brand Identity & Design Systems',
    subtitle: 'Strategic visual identities, custom vector logos, UI systems, and packaging direction built to unify ads, storefronts, and physical touchpoints.',
    Visual: BrandingCreativeVisual,
    ctaTo: '/services/brand-identity',
    ctaLabel: 'Explore Branding & Design Services →',
  },
  'Creative & Photography': {
    title: 'Campaign Creative, Video & Production Craft',
    subtitle: 'Honest craft disclosure: we publish live digital client work alongside our photography/video capability framework while offline client shoot releases are finalized.',
    Visual: BrandingCreativeVisual,
    ctaTo: '/services/photography',
    ctaLabel: 'Explore Creative & Photography →',
  },
  'AI Automation': {
    title: 'n8n, WhatsApp API & AI Operations',
    subtitle: 'Custom reservation consoles, automated WhatsApp buyer qualification, and zero-drop CRM routing workflows.',
    Visual: AutomationFlowVisual,
    ctaTo: '/services/workflow-automations',
    ctaLabel: 'Explore AI & Workflow Automation →',
  },
};

const subscribeNoop = () => () => {};
const getTrueClient = () => true;
const getFalseHydrate = () => false;

const CaseStudiesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isClient = useSyncExternalStore(subscribeNoop, getTrueClient, getFalseHydrate);
  const paramCat = isClient ? searchParams.get('category') : null;
  const activeCat = paramCat && WORK_CATEGORIES.includes(paramCat) ? paramCat : 'All Work';
  const [activeMarket, setActiveMarket] = useState('All');

  useSEO({
    title: 'Our Work & Multi-Service Portfolio | Creativals',
    description: `Explore Creativals portfolio across Web, E-Commerce, SEO, Digital Marketing, Branding, Creative & AI Automation (${PROOF_FACTS.flagshipCaseStudies} case files, ${PROOF_FACTS.verifiedClientProfiles} verified sites).`,
    keywords: 'creativals portfolio, multi-service digital agency work, web seo branding ai automation case studies',
  });

  const filteredCases = useMemo(() => caseStudies.filter((c) => {
    const cats = mapServiceToWorkCats(c.relatedServices, c.industry);
    const catMatch = activeCat === 'All Work' || cats.includes(activeCat);
    const marketMatch = activeMarket === 'All' || c.country === activeMarket;
    return catMatch && marketMatch;
  }), [activeCat, activeMarket]);

  const filteredFeatured = useMemo(() => FEATURED_PROJECTS.filter((p) => {
    const cats = mapServiceToWorkCats(p.services || [], p.industry);
    const catMatch = activeCat === 'All Work' || cats.includes(activeCat);
    const marketMatch = activeMarket === 'All' || p.country === activeMarket;
    return catMatch && marketMatch;
  }), [activeCat, activeMarket]);

  const disciplineBlock = DISCIPLINE_SHOWCASE[activeCat] || null;
  const DisciplineVisual = disciplineBlock?.Visual;

  return (
    <div>
      {/* ── HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 68, paddingBottom: 64 }}>
          <Reveal>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 20 })}>
              Unified Agency Portfolio · 7 Disciplines
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 20 }}>
              Full-service work.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Verified client craft.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 680, marginBottom: 30 }}>
              Browse verified case studies and client builds organized by discipline — spanning Website Development, E-Commerce, SEO, Paid Marketing, Branding &amp; Creative, and AI Automation.
            </p>
          </Reveal>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 34 }}>
            <Link to="/clients" className="cx-btn cx-btn-yellow cx-btn-sm">
              {`Explore ${PROOF_FACTS.verifiedClientProfiles} Domain-Verified Client Profiles →`}
            </Link>
            <Link to="/results#client-wall" className="cx-btn cx-btn-outline-cream cx-btn-sm">
              {`Full Client Roster (${PROOF_FACTS.brandsServed})`}
            </Link>
          </div>

          <ul style={{ listStyle: 'none', padding: '26px 0 0', margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 22, borderTop: '1px solid rgba(244,242,236,.3)' }}>
            {KEY_NUMBERS.map((s) => (
              <li key={s.l}>
                <div style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(30px,3.6vw,46px)', lineHeight: 1, color: '#FFD84D' }}>{s.v}</div>
                <div style={mono({ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(244,242,236,.9)', marginTop: 8 })}>{s.l}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── TIER 1 · MULTI-SERVICE FILTERABLE WORK HUB — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Filter work by service category & market" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 26 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Real client projects<br />
              <span style={{ color: 'var(--indigo)' }}>across every discipline.</span>
            </h2>
            <Link to="/results" className="cx-btn cx-btn-outline-ink cx-btn-sm">
              {`Browse All ${PROOF_FACTS.brandsServed} Client Accounts →`}
            </Link>
          </div>

          {/* Single-row underline tabs + compact market select (replaces 15-pill wall) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px 24px', flexWrap: 'wrap', marginBottom: 32 }}>
            <div className="cx-underline-tabs" role="tablist" aria-label="Filter work by service category" style={{ flex: '1 1 560px', minWidth: 0 }}>
              {WORK_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === cat}
                  onClick={() => setSearchParams(cat === 'All Work' ? {} : { category: cat }, { replace: true })}
                  className={`cx-underline-tab${activeCat === cat ? ' is-active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 'none' }}>
              <label htmlFor="cs-market-filter" style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(23,21,26,.78)', whiteSpace: 'nowrap' })}>
                Market:
              </label>
              <select
                id="cs-market-filter"
                className="cx-input"
                value={activeMarket}
                onChange={(e) => setActiveMarket(e.target.value)}
                style={{ width: 'auto', minWidth: 138, padding: '8px 12px', minHeight: 44, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}
              >
                {MARKETS.map((m) => (
                  <option key={m} value={m}>{m === 'All' ? 'All Markets' : m}</option>
                ))}
              </select>
            </div>
          </div>

          {disciplineBlock && DisciplineVisual && (
            <div className="cx-grid2" style={{ gap: 26, alignItems: 'center', marginBottom: 36, background: '#FFFFFF', border: '1.5px solid #17151A', borderRadius: 10, padding: 24 }}>
              <div>
                <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase', marginBottom: 8 })}>
                  {`${activeCat} · Service & Workflow Evidence`}
                </div>
                <h3 style={{ margin: '0 0 10px', fontSize: 24, fontWeight: 900 }}>{disciplineBlock.title}</h3>
                <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>{disciplineBlock.subtitle}</p>
                <Link to={disciplineBlock.ctaTo} className="cx-btn cx-btn-yellow cx-btn-sm">
                  {disciplineBlock.ctaLabel}
                </Link>
              </div>
              <DisciplineVisual />
            </div>
          )}

          {filteredCases.length > 0 ? (
            <div className="cx-bento-2">
              {filteredCases.map((cs) => (
                <article key={cs.slug} className="cx-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, background: '#FFFFFF' }}>
                  <CasePreviewFrame
                    screenshotUrl={cs.screenshotUrl}
                    mobileScreenshotUrl={cs.mobileScreenshotUrl}
                    domain={cs.domain}
                    creditVerified={cs.creditVerified}
                    clientName={cs.client}
                    categoryTag={`${cs.tag.toUpperCase()} · ${cs.country.toUpperCase()}`}
                    highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
                  />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase' })}>
                      {`${cs.industry} · ${cs.country}`}
                    </span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {cs.metrics.slice(0, 2).map((m) => (
                        <span key={m.l} style={mono({ fontSize: 11, fontWeight: 700, background: '#FFF8E0', border: '1px solid #17151A', padding: '3px 9px', borderRadius: 4 })}>
                          {`${m.v} ${m.l}`}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 style={{ fontWeight: 900, fontSize: 22, letterSpacing: '-0.02em', margin: 0 }}>{cs.client}</h3>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--indigo)', lineHeight: 1.45 }}>{cs.headline}</p>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.82)', flex: 1 }}>{cs.result}</p>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
                    <Link to={`/case-studies/${cs.slug}`} className="cx-btn cx-btn-sm cx-btn-yellow" style={{ flex: 1 }}>
                      Open Full Case Study →
                    </Link>
                    {cs.liveUrl ? (
                      <a href={cs.liveUrl} target="_blank" rel="noreferrer" className="cx-btn cx-btn-sm cx-btn-outline-ink">
                        Visit Site ↗
                      </a>
                    ) : (
                      <Link to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Project')}`} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                        Request Similar Scope
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cx-card" style={{ padding: '28px 24px', background: '#FFFFFF' }}>
              <p style={{ margin: 0, fontWeight: 700 }}>
                No archived flagship breakdown matches both selected filters simultaneously — inspect matching live client profiles below or switch to All Markets.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── TIER 2 · FEATURED LIVE CLIENT WEBSITES — white ── */}
      {filteredFeatured.length > 0 && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="02" label="Verified live client builds" /></Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 34 }}>
              <div>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 10 }}>
                  Live websites<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>{`across ${PROOF_FACTS.countriesServedCount} countries.`}</span>
                </h2>
                <p className="cx-lead" style={{ maxWidth: 620 }}>
                  Desktop and mobile interfaces verified live across India, the USA, Canada, Guyana, Australia, and Malaysia.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/clients" className="cx-btn cx-btn-yellow cx-btn-sm">
                  {`All ${PROOF_FACTS.verifiedClientProfiles} Client Profiles →`}
                </Link>
                <Link to="/results" className="cx-btn cx-btn-ink cx-btn-sm">
                  {`${PROOF_FACTS.brandsServed} Directory →`}
                </Link>
              </div>
            </div>
            <FeaturedProjectGrid items={filteredFeatured.map((p) => ({ ...p, casePath: `/clients/${p.slug}` }))} columns={3} />
          </div>
        </section>
      )}

      {/* ── CTA — ink ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal><div style={{ display: 'flex', justifyContent: 'center' }}><SecNum n="03" label="Next case study" dark /></div></Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
            Ready to build your<br />
            <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>measurable growth system?</span>
          </h2>
          <p className="cx-lead cx-lead-light" style={{ maxWidth: 540, margin: '0 auto 32px' }}>
            Book a 30-minute strategy session or submit your website or campaign goals for a written diagnostic plan.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact#audit-form" className="cx-btn cx-btn-yellow cx-btn-lg">Request Free Audit →</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">Book 30-Min Call</a>
            <a href={waLink('Hi! I reviewed your portfolio and want to scope a project.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">WhatsApp Desk</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
