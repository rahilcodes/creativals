import React, { useMemo, useState, useSyncExternalStore } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { CALENDLY_URL, waLink } from '../components/ui/primitives';
import { Arr, Dot, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Unified Agency Portfolio · 7 Disciplines</p>
            <h1 className="h1">
              Full-service work. <br />
              <em>Verified client craft<Dot /></em>
            </h1>
            <p className="lede">
              Browse verified case studies and client builds organized by discipline, spanning Website Development, E-Commerce, SEO, Paid Marketing, Branding &amp; Creative, and AI Automation.
            </p>
            <div className="phero-cta">
              <Link className="btn btn-ink" to="/clients">
                {`Explore ${PROOF_FACTS.verifiedClientProfiles} Domain-Verified Client Profiles`}<Arr />
              </Link>
              <Link className="btn btn-line" to="/results#client-wall">
                {`Full Client Roster (${PROOF_FACTS.brandsServed})`}
              </Link>
            </div>
            <ul className="kv kv-4">
              {KEY_NUMBERS.map((s) => (
                <li key={s.l}>
                  <div className="kv-v">{s.v}</div>
                  <div className="kv-l">{s.l}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── TIER 1 · MULTI-SERVICE FILTERABLE WORK HUB ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <header className="sec-head">
            <SecLabel n="01">Filter work by service category &amp; market</SecLabel>
            <h2 className="h2">
              Real client projects<br />
              <span className="dim">across every discipline<Dot /></span>
            </h2>
            <div className="sec-side">
              <Link className="btn btn-line btn-sm" to="/results">
                {`Browse All ${PROOF_FACTS.brandsServed} Client Accounts`}<Arr />
              </Link>
            </div>
          </header>

          <div className="filter-bar">
            <div className="filters" role="tablist" aria-label="Filter work by service category">
              {WORK_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === cat}
                  onClick={() => setSearchParams(cat === 'All Work' ? {} : { category: cat }, { replace: true })}
                  className={activeCat === cat ? 'is-on' : undefined}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="filter-pick">
              <label htmlFor="cs-market-filter">Market:</label>
              <select
                id="cs-market-filter"
                className="cx-input"
                value={activeMarket}
                onChange={(e) => setActiveMarket(e.target.value)}
              >
                {MARKETS.map((m) => (
                  <option key={m} value={m}>{m === 'All' ? 'All Markets' : m}</option>
                ))}
              </select>
            </div>
          </div>

          {disciplineBlock && DisciplineVisual && (
            <div className="panel" style={{ marginBottom: 'clamp(30px, 3.6vw, 48px)' }}>
              <div className="duo" style={{ alignItems: 'center' }}>
                <div>
                  <div className="panel-k">{`${activeCat} · Service & Workflow Evidence`}</div>
                  <h3 className="panel-t">{disciplineBlock.title}</h3>
                  <p style={{ marginBottom: 18 }}>{noDash(disciplineBlock.subtitle)}</p>
                  <Link className="btn btn-ink btn-sm" to={disciplineBlock.ctaTo}>
                    {disciplineBlock.ctaLabel.replace(/\s*→$/, '')}<Arr />
                  </Link>
                </div>
                <DisciplineVisual />
              </div>
            </div>
          )}

          {filteredCases.length > 0 ? (
            <div className="cases cases-2 is-filtered">
              {filteredCases.map((cs) => (
                <article className="case" key={cs.slug}>
                  <CasePreviewFrame
                    screenshotUrl={cs.screenshotUrl}
                    mobileScreenshotUrl={cs.mobileScreenshotUrl}
                    domain={cs.domain}
                    creditVerified={cs.creditVerified}
                    clientName={cs.client}
                    categoryTag={`${cs.tag.toUpperCase()} · ${cs.country.toUpperCase()}`}
                    highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
                  />
                  <div className="case-body">
                    <div className="case-meta" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="case-tag" style={{ color: 'var(--blue)' }}>{`${cs.industry} · ${cs.country}`}</span>
                      <div className="pills">
                        {cs.metrics.slice(0, 2).map((m) => (
                          <span key={m.l}>{`${m.v} ${m.l}`}</span>
                        ))}
                      </div>
                    </div>
                    <h3 className="case-t">{cs.client}</h3>
                    <p className="case-p" style={{ color: 'var(--navy)', fontWeight: 500 }}>{noDash(cs.headline)}</p>
                    <p className="case-p">{noDash(cs.result)}</p>
                    <div className="case-foot" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: '10px 22px' }}>
                      <Link className="btn btn-ink btn-sm" to={`/case-studies/${cs.slug}`}>
                        Open Full Case Study <Arr />
                      </Link>
                      {cs.liveUrl ? (
                        <a className="tlink" href={cs.liveUrl} target="_blank" rel="noreferrer">
                          Visit Site <Arr />
                        </a>
                      ) : (
                        <Link className="tlink" to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Project')}`}>
                          Request Similar Scope
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="panel">
              <p style={{ fontWeight: 600, color: 'var(--ink)' }}>
                No archived flagship breakdown matches both selected filters simultaneously, inspect matching live client profiles below or switch to All Markets.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── TIER 2 · FEATURED LIVE CLIENT WEBSITES ── */}
      {filteredFeatured.length > 0 && (
        <section className="sec nx">
          <div className="wrap">
            <header className="sec-head">
              <SecLabel n="02">Verified live client builds</SecLabel>
              <h2 className="h2">
                Live websites<br />
                <span className="dim">{`across ${PROOF_FACTS.countriesServedCount} countries`}<Dot /></span>
              </h2>
              <div className="sec-side">
                <p className="lede">
                  Desktop and mobile interfaces verified live across India, the USA, Canada, Guyana, Australia, and Malaysia.
                </p>
                <div className="btn-row" style={{ marginTop: 18 }}>
                  <Link className="btn btn-ink btn-sm" to="/clients">
                    {`All ${PROOF_FACTS.verifiedClientProfiles} Client Profiles`}<Arr />
                  </Link>
                  <Link className="btn btn-line btn-sm" to="/results">
                    {`${PROOF_FACTS.brandsServed} Directory`}<Arr />
                  </Link>
                </div>
              </div>
            </header>
            <FeaturedProjectGrid items={filteredFeatured.map((p) => ({ ...p, casePath: `/clients/${p.slug}` }))} columns={3} />
          </div>
        </section>
      )}

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel n="03">Next case study</SecLabel>
          <h2 className="h2 h2-xl">
            Ready to build your<br />
            <span className="dim">measurable growth system?</span>
          </h2>
          <p className="lede">
            Book a 30-minute strategy session or submit your website or campaign goals for a written diagnostic plan.
          </p>
          <div className="cta-row">
            <Link className="btn btn-paper" to="/contact#audit-form">Request Free Audit <Arr /></Link>
            <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer">Book 30-Min Call</a>
            <a className="btn btn-ghost" href={waLink('Hi! I reviewed your portfolio and want to scope a project.')} target="_blank" rel="noreferrer">WhatsApp Desk</a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default CaseStudiesPage;
