import React, { useState, useSyncExternalStore } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { PRICING_BY_MARKET, CURRENCIES } from '../config/pricingConfig';
import { waLink, CALENDLY_URL, CONTACT_EMAIL } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import { PRICING_KEY_BY_MARKET, saveMarketPreference, useMarketPreference } from '../utils/marketPreference';
import { PROOF_FACTS } from '../config/organization';
import '../styles/pages/convert.css';

const PRICING_SHOWCASE = [
  { slug: 'glampinn-valley', casePath: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', country: 'India', industry: 'Hospitality', summary: 'Custom hospitality build & availability funnel from zero (INR tier reference).', desktopImg: '/work/glampinn-valley-desktop.webp', mobileImg: '/work/glampinn-valley-mobile.webp', creditVerified: true },
  { slug: 'gore-rabell', casePath: '/case-studies/gore-rabell', client: 'Gore-Rabell Real Estate', domain: 'gore-rabell.com', country: 'USA', industry: 'Real Estate', summary: 'Florida brokerage portal & MLS journey (USD scoped web + search).', desktopImg: '/work/gore-rabell-desktop.webp', mobileImg: '/work/gore-rabell-mobile.webp', creditVerified: true },
  { slug: 'quick-cell-repairs', casePath: '/case-studies/quick-cell-repairs', client: 'Quick Cell Repairs', domain: 'quickcellrepairs.ca', country: 'Canada', industry: 'Local Service & Repair', summary: 'Fast Next.js repair platform serving Burnaby / Vancouver (CAD scope).', desktopImg: '/work/quick-cell-repairs-desktop.webp', mobileImg: '/work/quick-cell-repairs-mobile.webp', creditVerified: false },
];

const PROJECT_MODELS = [
  {
    cat: '01 · Fixed-Scope Projects',
    title: 'Websites, E-Commerce & Brand Identity',
    desc: 'Custom websites, WordPress builds, Shopify stores, web apps, or complete visual branding delivered against milestone schedules.',
    details: 'India project ranges: business websites ₹45,000–₹1,10,000 (2–4 wks), Shopify/WooCommerce ₹85,000–₹2,60,000 (3–6 wks), custom React/Next.js ₹1,20,000–₹2,80,000 (4–7 wks), web portals ₹3,00,000–₹8,50,000+ (8–14 wks). International USD hybrid builds start at $3,200.',
    timeline: 'Typical delivery: 2–14 weeks by scope',
    to: '/contact?service=Website%20%26%20E-Commerce%20Development',
    cta: 'Request Project Quote',
  },
  {
    cat: '02 · Ongoing Monthly Systems',
    title: 'SEO, Digital Ads, Social & AI Ops',
    desc: 'Compounding organic search, Google & Meta acquisition, creative content, and CRM/WhatsApp automation running on clear monthly sprints.',
    details: 'India retainers start at ₹25,000/mo (Foundation) and ₹55,000/mo (Growth Engine). International retainers are scoped around channel breadth and timezone overlap.',
    timeline: 'Month-to-month post-onboarding',
    to: '/contact?service=Full-Service%20Growth%20Partner',
    cta: 'Request Retainer Scope',
  },
  {
    cat: '03 · Maintenance & Support',
    title: 'Website Care, Speed & Server Ops',
    desc: 'Ongoing cloud security hardening, automated daily backups, Core Web Vitals optimization, content updates, and urgent uptime support.',
    details: 'Protects WordPress, WooCommerce, Shopify, and custom React applications from plugin bloat, security threats, and campaign slowdowns.',
    timeline: 'Ongoing proactive care plan',
    to: '/services/hosting-server-ops',
    cta: 'Explore Website Care',
  },
];

// Documented ranges from guides/website-development-cost-india-2026.json & tools/website-cost-estimator-*.json
const PROJECT_PRICE_ROWS = [
  ['Business / Service Website', '₹45,000 – ₹1,10,000', '$3,200 – $5,000', '2–4 weeks'],
  ['Shopify / WooCommerce Store', '₹85,000 – ₹2,60,000', '$4,800 – $7,500', '3–6 weeks'],
  ['Custom React / Next.js Site', '₹1,20,000 – ₹2,80,000', '$6,500 – $11,500', '4–7 weeks'],
  ['Web App / Multi-Role Portal', '₹3,00,000 – ₹8,50,000+', '$11,500 – $20,000', '8–14 weeks'],
];

const MARKET_PARAM_MAP = {
  in: 'india',
  india: 'india',
  inr: 'india',
  us: 'global',
  usa: 'global',
  usd: 'global',
  global: 'global',
  uk: 'uk',
  gbp: 'uk',
  ca: 'canada',
  canada: 'canada',
  cad: 'canada',
  ae: 'uae',
  uae: 'uae',
  aed: 'uae',
};

const CMP_ROWS = [
  ['Web & Storefront Scope', 'High-converting landing page or audit', 'Multi-page conversion funnels & CRO', 'Custom React, Shopify, or WP architecture'],
  ['Search & AI Visibility', 'Technical SEO & Maps hygiene', 'SEO + GEO + local/commercial clusters', 'Full international & topic-cluster engine'],
  ['Paid Ads, Brand & Creative', 'Single channel setup + ad creative kit', 'Google + Meta Ads + ongoing creative tests', 'Dedicated creative, photo, video & omnichannel media'],
  ['CRM & Automation', 'Structured form + WhatsApp routing', 'CRM stages + WhatsApp/Email nurture flows', 'Custom n8n / AI agents / API integrations'],
  ['Client Protections', 'Documented sprint deliverables', 'GA4 Key Events & weekly logs', 'Dedicated pod · Day-1 code & ad ownership'],
];

const FAQS = [
  { q: 'What is included in the free diagnostic audit?', a: 'We review your website performance, UX/conversion bottlenecks, Google Search & AI visibility, brand presentation, and lead follow-up flow — giving you a prioritized 30-day roadmap with zero obligation.' },
  { q: 'Do you lock clients into 12-month contracts?', a: 'No. We align on clear initial onboarding and implementation milestones (typically 60–90 days), after which ongoing retainers run month-to-month with transparent deliverable accountability.' },
  { q: 'Why do USD, GBP, CAD, and AED tabs show scoped models instead of flat public prices?', a: 'India SME plans carry transparent INR base tiers (₹25,000/mo and ₹55,000/mo), while international websites and multi-channel retainers vary significantly by page count, custom engineering, and media volume. We provide an exact fixed-milestone or monthly quote in your chosen currency after a 30-minute scope call.' },
  { q: 'What happens with ad spend and platform accounts?', a: 'Ad spend is always billed directly by Google or Meta to your own business account — zero hidden agency percentage markups. You own 100% of your website code, domain, GA4, ad accounts, and CRM from Day 1.' },
  { q: 'Can we start with a standalone website, brand redesign, or maintenance plan?', a: 'Yes. Many partners engage Creativals first for a fixed-milestone website, Shopify build, branding suite, or website care plan before adding ongoing SEO, Google Ads, or workflow automation.' },
];

const subscribeEmpty = () => () => {};
const getClientTrue = () => true;
const getServerFalse = () => false;

const PricingPage = () => {
  const [searchParams] = useSearchParams();
  const [storedMarketCode] = useMarketPreference('global');
  const [manualMarket, setManualMarket] = useState(null);
  // Gate query-param reading on hydration so initial client render matches SSR byte-for-byte (fixes React #418).
  const isHydrated = useSyncExternalStore(subscribeEmpty, getClientTrue, getServerFalse);
  const rawQueryMarket = isHydrated ? (searchParams.get('market') || searchParams.get('currency') || '').toLowerCase() : '';
  const urlMarketKey = MARKET_PARAM_MAP[rawQueryMarket] || null;

  const market = manualMarket || urlMarketKey || PRICING_KEY_BY_MARKET[storedMarketCode] || 'global';

  const selectMarketTab = (id) => {
    setManualMarket(id);
    const reverseMap = { india: 'in', global: 'us', uk: 'uk', canada: 'ca', uae: 'ae' };
    saveMarketPreference(reverseMap[id] || 'global');
  };

  const activePricing = PRICING_BY_MARKET[market] || PRICING_BY_MARKET.global;

  useSEO({
    title: 'Digital Agency Pricing (₹25K/mo & USD) | Creativals',
    description: 'Transparent digital growth retainers (India INR tiers from ₹25K/mo), website project models, and international scoping in USD, GBP, CAD, and AED.',
    keywords: 'digital marketing agency pricing, website development cost, seo retainer pricing india, international web agency scopes',
    schema: faqSchema(FAQS),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">{`Scoped by Market & Scope · Zero Lock-In · ${PROOF_FACTS.replySla}`}</p>
            <h1 className="h1">
              Clear project &amp; growth pricing. <br />
              <em>Full Day-1 ownership<Dot /></em>
            </h1>
            <p className="lede">
              No opaque retainers, zero hidden ad spend markups, and no 12-month lock-in traps. Select your market below to compare ongoing growth plans and standalone project models.
            </p>
            <div style={{ marginTop: 24 }}>
              <DirectoryTrustBadges compact />
            </div>
            <div className="phero-cta">
              <a href="#pricing-audit" className="btn btn-ink">Request Written Quote <Arr down /></a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_hero_calendly" className="btn btn-line">Book 30-Min Call <Arr /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · MARKET SWITCHER + PRICING TIERS ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Engagement models by region</SecLabel>
            <h2 className="h2">
              Compare scopes.<br />
              <span className="dim">Select your currency desk<Dot /></span>
            </h2>
          </Rv>
          <div className="filters" role="tablist" aria-label="Select pricing market" style={{ marginBottom: 22 }}>
            {CURRENCIES.map((c) => {
              const active = market === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectMarketTab(c.id)}
                  className={active ? 'is-on' : undefined}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <p className="lede" style={{ maxWidth: '44em', marginBottom: 'clamp(26px, 3vw, 40px)' }}>
            {noDash(activePricing.intro)}
          </p>

          <div className="tiers">
            {activePricing.tiers.map((tier, i) => (
              <div key={tier.name} className={`panel tier${tier.popular ? ' panel-navy' : ''}`}>
                <div className="tier-top">
                  <div className="panel-k">{String(i + 1).padStart(2, '0')}</div>
                  {tier.popular && <span className="tag">MOST SELECTED</span>}
                  {!tier.popular && tier.badge && <span className="tag">{tier.badge.toUpperCase()}</span>}
                </div>
                <div className="panel-t">{tier.name}</div>
                <p>{tier.desc}</p>
                <div>
                  <span className="tier-price">{tier.price}</span>
                  <span className="tier-per">{tier.period}</span>
                </div>
                <ul className="rules is-list">
                  {tier.features.map((f) => (
                    <li key={f}>
                      <span className="rules-n">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact#plan=${encodeURIComponent(tier.scopeParam)}&market=${market === 'india' ? 'india' : 'global'}`}
                  data-track-location={`pricing_card_scope:${tier.name}`}
                  className={`btn ${tier.popular ? 'btn-paper' : 'btn-line'}`}
                >
                  {tier.cta}<Arr />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 · STANDALONE PROJECTS & MAINTENANCE ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Fixed-milestone projects &amp; maintenance</SecLabel>
            <h2 className="h2 h2-sm">
              Need a website build, <span className="dim">rebrand, or ongoing care?</span>
            </h2>
          </Rv>
          <div className="pts">
            {PROJECT_MODELS.map((pm) => (
              <article key={pm.title} className="pt">
                <div className="pt-k">{pm.cat}</div>
                <h3 className="pt-t">{pm.title}</h3>
                <p>{pm.desc}</p>
                <p className="note">{pm.details}</p>
                <div className="fine">{pm.timeline}</div>
                <Link to={pm.to} className="btn btn-line btn-sm">
                  {pm.cta}<Arr />
                </Link>
              </article>
            ))}
          </div>

          <div className="cmp cmp-4" style={{ marginTop: 'clamp(34px, 4vw, 56px)' }}>
            <div className="cmp-row cmp-head">
              <div>Project Type</div>
              <div className="cmp-us">India (INR) Range</div>
              <div>Global Hybrid (USD)</div>
              <div>Typical Timeline</div>
            </div>
            {PROJECT_PRICE_ROWS.map(([type, inr, usd, timeline]) => (
              <div key={type} className="cmp-row">
                <div className="cmp-a">{type}</div>
                <div className="cmp-us" data-col="India (INR) Range">{inr}</div>
                <div className="cmp-b" data-col="Global Hybrid (USD)">{usd}</div>
                <div className="cmp-b" data-col="Typical Timeline">{timeline}</div>
              </div>
            ))}
          </div>
          <div className="own">
            <p className="fine" style={{ margin: 0 }}>
              Indicative build ranges exclude 18% GST (India) and third-party hosting, domain, or SaaS licenses.
            </p>
            <div className="btn-row">
              <Link to={market === 'india' ? '/tools/website-cost-estimator-india' : '/tools/website-cost-estimator-global'} className="btn btn-line btn-sm">
                Estimate Your Build Cost <Arr />
              </Link>
              <Link to="/guides/website-development-cost-india-2026" className="btn btn-line btn-sm">
                Read 2026 Cost Guide <Arr />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · COMPARISON ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="03">Architecture comparison</SecLabel>
            <h2 className="h2">
              Compare capability.<br />
              <span className="dim">Stage by stage<Dot /></span>
            </h2>
          </Rv>

          <div className="cmp cmp-4 cmp-flush">
            <div className="cmp-row cmp-head">
              <div>Capability Area</div>
              <div>Foundation / Sprint</div>
              <div className="cmp-us">Growth Engine</div>
              <div>Dedicated Pod</div>
            </div>
            {CMP_ROWS.map(([label, a, b, c]) => (
              <div key={label} className="cmp-row">
                <div className="cmp-a">{label}</div>
                <div className="cmp-b" data-col="Foundation / Sprint">{a}</div>
                <div className="cmp-us" data-col="Growth Engine">{b}</div>
                <div className="cmp-b" data-col="Dedicated Pod">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · PRODUCTION PROOF ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="04">Verified builds across markets</SecLabel>
            <h2 className="h2">
              Real client work <span className="dim">behind our scopes<Dot /></span>
            </h2>
            <div className="sec-side">
              <Link to="/case-studies" className="btn btn-line btn-sm">
                Explore Full Portfolio <Arr />
              </Link>
            </div>
          </Rv>
          <FeaturedProjectGrid items={PRICING_SHOWCASE} columns={3} />
        </div>
      </section>

      {/* ── 05 · SLAs & OWNERSHIP ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="05">Client protections</SecLabel>
            <h2 className="h2 h2-sm">
              Zero Lock-Ins. <span className="dim">Full IP &amp; Account Ownership<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Your website codebase, domain, Google Ads, Meta Business Manager, GA4 property, and CRM pipeline always stay in your name. Every milestone is documented and verified before handoff.
              </p>
            </div>
          </Rv>
          <div className="sec-end" style={{ marginTop: 0 }}>
            <Link to="/contact#audit-form" data-track-location="pricing_sla_scope" className="btn btn-ink">
              Request Scope Audit <Arr />
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_sla_calendly" className="btn btn-line">
              Book 30-Min Call <Arr />
            </a>
          </div>
        </div>
      </section>

      {/* ── 06 · FAQ ── */}
      <section className="sec nx">
        <div className="wrap faq">
          <Rv className="faq-side">
            <SecLabel n="06">Pricing questions</SecLabel>
            <h2 className="h2">
              Clear answers.<br />
              <span className="dim">No surprises<Dot /></span>
            </h2>
            <p className="lede">
              Straightforward terms on billing currency, ad spend, contract lock-ins, and standalone projects.
            </p>
          </Rv>
          <div className="faq-list">
            {FAQS.map((f, idx) => (
              <details key={f.q} className="qa" open={idx === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span className="qa-i">+</span>
                </summary>
                <p>{noDash(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 07 · FINAL CTA + INLINE AUDIT BUILDER (closing band) ── */}
      <section id="pricing-audit" className="cta nx">
        <div className="wrap">
          <div className="cta-duo">
            <div>
              <SecLabel n="07">Scope your project</SecLabel>
              <h2 className="h2">
                Need a custom<br />
                <span className="dim">growth scope?</span>
              </h2>
              <p className="lede">
                Share your goals and target currency desk. We review your current digital footprint and send a tailored fixed-project or monthly proposal.
              </p>
              <DirectoryTrustBadges dark compact />
              <div className="cta-row">
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_bottom_calendly" className="btn btn-paper">
                  Book 30-Min Call <Arr />
                </a>
                <a href={waLink('Hi! I want to scope a project with Creativals.')} target="_blank" rel="noreferrer" data-track-location="pricing_cta" className="btn btn-ghost">
                  WhatsApp Desk <Arr />
                </a>
              </div>
              <div className="fine">
                <span>{'WRITTEN PROPOSALS & RFP BRIEFS: '}</span>
                <a href={`mailto:${CONTACT_EMAIL}`} data-track-location="pricing_bottom_email" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, textDecoration: 'underline', textUnderlineOffset: 4 }}>
                  {CONTACT_EMAIL.toUpperCase()}
                </a>
              </div>
            </div>

            <QuickAuditBox
              source="pricing_inline_audit"
              defaultGoal="Full-Service Growth Partner"
              heading="Request Written Proposal"
              subtitle={`${PROOF_FACTS.replySla} · Saved directly to our engineering & growth desk.`}
            />
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default PricingPage;
