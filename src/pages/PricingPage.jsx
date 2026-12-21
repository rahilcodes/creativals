import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { PRICING_BY_MARKET, CURRENCIES } from '../config/pricingConfig';
import { Reveal, SecNum, waLink, CALENDLY_URL, CONTACT_EMAIL, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import { PRICING_KEY_BY_MARKET, saveMarketPreference, useMarketPreference } from '../utils/marketPreference';
import { PROOF_FACTS } from '../config/organization';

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
    details: 'India retainers start from ₹25,000/mo; standalone website, e-commerce, and international milestone quotes (INR / USD / GBP / CAD / AED) are tailored upfront in a written proposal.',
    timeline: 'Typical delivery: 3–8 weeks',
    to: '/contact#service=Website%20%26%20E-Commerce%20Build',
    cta: 'Request Project Quote',
  },
  {
    cat: '02 · Ongoing Monthly Systems',
    title: 'SEO, Digital Ads, Social & AI Ops',
    desc: 'Compounding organic search, Google & Meta acquisition, creative content, and CRM/WhatsApp automation running on clear monthly sprints.',
    details: 'India retainers start at ₹25,000/mo (Foundation) and ₹55,000/mo (Growth Engine). International retainers are scoped around channel breadth and timezone overlap.',
    timeline: 'Month-to-month post-onboarding',
    to: '/contact#service=Full-Service%20Growth%20Retainer',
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

const PricingPage = () => {
  const [storedMarketCode] = useMarketPreference('global');
  const [manualMarket, setManualMarket] = useState(null);
  const market = manualMarket || PRICING_KEY_BY_MARKET[storedMarketCode] || 'global';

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
      {/* ── HERO (indigo) ──────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 76, paddingBottom: 68 }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 })}>
              {`Scoped by Market & Scope · Zero Lock-In · ${PROOF_FACTS.replySla}`}
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 20 }}>
              Clear project &amp; growth pricing.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Full Day-1 ownership.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 660, marginBottom: 26 }}>
              No opaque retainers, zero hidden ad spend markups, and no 12-month lock-in traps. Select your market below to compare ongoing growth plans and standalone project models.
            </p>
          </Reveal>
          <div style={{ marginBottom: 26 }}>
            <DirectoryTrustBadges dark compact />
          </div>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <a href="#pricing-audit" className="cx-btn cx-btn-lg cx-btn-yellow">Request Written Quote ↓</a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_hero_calendly" className="cx-btn cx-btn-lg cx-btn-outline-cream">Book 30-Min Call →</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · MARKET SWITCHER + PRICING CARDS (cream) ───────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Engagement models by region" /></Reveal>
          <div style={{ marginBottom: 24 }}>
            <h2 className="cx-display cx-h2" style={{ margin: '0 0 22px' }}>
              Compare scopes.<br />
              <span style={{ color: 'var(--indigo)' }}>Select your currency desk.</span>
            </h2>
            <div className="cx-underline-tabs" role="tablist" aria-label="Select pricing market">
              {CURRENCIES.map((c) => {
                const active = market === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectMarketTab(c.id)}
                    className={`cx-underline-tab${active ? ' is-active' : ''}`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p style={{ margin: '0 0 36px', maxWidth: 720, fontSize: 16, lineHeight: 1.6, color: 'rgba(23,21,26,.84)' }}>
            {activePricing.intro}
          </p>

          <div className="cx-grid3" style={{ gap: 22, alignItems: 'stretch', marginBottom: 56 }}>
            {activePricing.tiers.map((tier, i) => (
              <div
                key={tier.name}
                className={tier.popular ? 'cx-card-indigo' : 'cx-card'}
                data-surface={tier.popular ? 'dark' : undefined}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', ...(tier.popular ? { border: '1.5px solid #17151A', boxShadow: '0 0 0 3px rgba(255,216,77,.45)' } : {}) }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
                  <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: tier.popular ? '#F4F2EC' : 'rgba(23,21,26,.84)' })}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  {tier.popular && <span className="cx-tag cx-tag-yellow">MOST SELECTED</span>}
                  {!tier.popular && tier.badge && <span className="cx-tag cx-tag-indigo">{tier.badge.toUpperCase()}</span>}
                </div>
                <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.01em', marginBottom: 8 }}>{tier.name}</div>
                <p style={{ margin: '0 0 20px', fontSize: 14.5, lineHeight: 1.6 }}>{tier.desc}</p>
                <div style={{ marginBottom: 22 }}>
                  <span style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(28px,2.8vw,38px)', letterSpacing: '-0.02em', display: 'block', lineHeight: 1.05 }}>{tier.price}</span>
                  <span style={mono({ fontSize: 11.5, display: 'block', marginTop: 6, color: tier.popular ? 'rgba(244,242,236,.9)' : 'rgba(23,21,26,.8)' })}>{tier.period}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14.5, lineHeight: 1.5 }}>
                      <span style={mono({ fontSize: 13, fontWeight: 700, color: tier.popular ? '#FFD84D' : 'var(--indigo)', flex: 'none' })}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact#plan=${encodeURIComponent(tier.scopeParam)}&market=${market === 'india' ? 'india' : 'global'}`}
                  data-track-location={`pricing_card_scope:${tier.name}`}
                  className={`cx-btn ${tier.popular ? 'cx-btn-yellow' : 'cx-btn-outline-ink'}`}
                  style={{ display: 'block' }}
                >
                  {`${tier.cta} →`}
                </Link>
              </div>
            ))}
          </div>

          {/* Standalone Project & Maintenance Engagement Clarity */}
          <div style={{ borderTop: '2px solid rgba(23,21,26,.16)', paddingTop: 44 }}>
            <Reveal><SecNum n="02" label="Fixed-milestone projects & maintenance" /></Reveal>
            <h2 className="cx-display" style={{ fontSize: 'clamp(26px, 3.2vw, 40px)', margin: '0 0 24px' }}>
              Need a website build, <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>rebrand, or ongoing care?</span>
            </h2>
            <div className="cx-grid3" style={{ gap: 20 }}>
              {PROJECT_MODELS.map((pm) => (
                <article key={pm.title} className="cx-card" style={{ padding: '24px', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase' })}>{pm.cat}</div>
                  <h3 style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{pm.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: 'rgba(23,21,26,.84)' }}>{pm.desc}</p>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, padding: '12px 14px', background: '#FFF8E0', borderRadius: 10, border: '1px solid #17151A', color: '#17151A', flex: 1 }}>
                    {pm.details}
                  </p>
                  <div style={mono({ fontSize: 11, fontWeight: 700, color: 'rgba(23,21,26,.8)' })}>{pm.timeline}</div>
                  <Link to={pm.to} className="cx-btn cx-btn-ink cx-btn-sm" style={{ width: '100%', boxSizing: 'border-box' }}>
                    {`${pm.cta} →`}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · COMPARISON STRIP (ink) ────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Architecture comparison" dark /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 38, maxWidth: 900 }}>
              Compare capability.<br />
              <span style={{ color: '#FFD84D' }}>Stage by stage.</span>
            </h2>
          </Reveal>

          <div style={{ borderRadius: 10, overflow: 'hidden', border: '1.5px solid rgba(244,242,236,.42)' }}>
            <div className="cx-cmp-row cx-cmp-head" style={mono({ gridTemplateColumns: '1.1fr 1fr 1fr 1fr', fontSize: 11.5, letterSpacing: '.1em', textTransform: 'uppercase', background: '#17151A', color: '#F4F2EC', borderTop: 'none' })}>
              <div style={{ padding: '18px 24px', color: '#F4F2EC' }}>Capability Area</div>
              <div style={{ padding: '18px 24px', color: 'rgba(244,242,236,.85)' }}>Foundation / Sprint</div>
              <div style={{ padding: '18px 24px', background: '#FFD84D', color: '#17151A', fontWeight: 700 }}>Growth Engine</div>
              <div style={{ padding: '18px 24px', color: 'rgba(244,242,236,.85)' }}>Dedicated Pod</div>
            </div>
            {CMP_ROWS.map(([label, a, b, c]) => (
              <div key={label} className="cx-cmp-row" style={{ gridTemplateColumns: '1.1fr 1fr 1fr 1fr' }}>
                <div className="cx-cmp-t" style={{ fontWeight: 800 }}>{label}</div>
                <div className="cx-cmp-c" data-col="Foundation / Sprint" style={{ color: 'rgba(23,21,26,.84)' }}>{a}</div>
                <div className="cx-cmp-c" data-col="Growth Engine" style={{ fontWeight: 700, background: '#FFF8E0', color: '#17151A' }}>{b}</div>
                <div className="cx-cmp-c" data-col="Dedicated Pod" style={{ color: 'rgba(23,21,26,.84)' }}>{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · SINGLE CLEAN PRODUCTION PROOF BAND (white) ───── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="04" label="Verified builds across markets" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18, flexWrap: 'wrap', marginBottom: 28 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Real client work <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>behind our scopes.</span>
            </h2>
            <Link to="/case-studies" className="cx-btn cx-btn-outline-ink cx-btn-sm">
              Explore Full Portfolio →
            </Link>
          </div>
          <FeaturedProjectGrid items={PRICING_SHOWCASE} columns={3} />
        </div>
      </section>

      {/* ── 05 · SLAs & OWNERSHIP BAND (yellow) ────────────────── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Client protections" yellow /></Reveal>
          <div style={{ border: '3px solid #17151A', borderRadius: 18, padding: 'clamp(28px,4vw,44px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap', background: '#FFF8E0' }}>
            <div>
              <h2 style={{ fontWeight: 900, fontStretch: '120%', textTransform: 'uppercase', fontSize: 'clamp(22px,3vw,32px)', letterSpacing: '-0.01em', margin: '0 0 10px' }}>
                Zero Lock-Ins. Full IP &amp; Account Ownership.
              </h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.58, maxWidth: 700, color: 'rgba(23,21,26,.86)' }}>
                Your website codebase, domain, Google Ads, Meta Business Manager, GA4 property, and CRM pipeline always stay in your name. Every milestone is documented and verified before handoff.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/contact#audit-form" data-track-location="pricing_sla_scope" className="cx-btn cx-btn-ink" style={{ whiteSpace: 'nowrap', color: '#FFD84D' }}>
                Request Scope Audit →
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_sla_calendly" className="cx-btn cx-btn-outline-ink" style={{ whiteSpace: 'nowrap' }}>
                Book 30-Min Call →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 · FAQ (cream) ───────────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="06" label="Pricing questions" /></Reveal>
              <Reveal>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
                  Clear answers.<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>No surprises.</span>
                </h2>
              </Reveal>
              <p className="cx-lead" style={{ maxWidth: 400 }}>
                Straightforward terms on billing currency, ad spend, contract lock-ins, and standalone projects.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {FAQS.map((f, idx) => (
                <details key={f.q} className="cx-faq" open={idx === 0}>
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

      {/* ── 07 · FINAL CTA + INLINE AUDIT BUILDER (indigo) ─────── */}
      <section id="pricing-audit" style={{ background: 'var(--indigo)', color: '#F4F2EC', scrollMarginTop: 72 }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="07" label="Scope your project" dark /></Reveal>
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 22 }}>
                Need a custom<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth scope?</span>
              </h2>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 520, marginBottom: 24 }}>
                Share your goals and target currency desk. We review your current digital footprint and send a tailored fixed-project or monthly proposal.
              </p>
              <div style={{ marginBottom: 24 }}>
                <DirectoryTrustBadges dark compact />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 22 }}>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_bottom_calendly" className="cx-btn cx-btn-yellow">
                  Book 30-Min Call →
                </a>
                <a href={waLink('Hi! I want to scope a project with Creativals.')} target="_blank" rel="noreferrer" data-track-location="pricing_cta" className="cx-btn cx-btn-outline-cream">
                  WhatsApp Desk →
                </a>
              </div>
              <div style={mono({ fontSize: 11.5, letterSpacing: '.06em', color: 'rgba(244,242,236,.92)', lineHeight: 1.7 })}>
                <span>{'WRITTEN PROPOSALS & RFP BRIEFS: '}</span>
                <a href={`mailto:${CONTACT_EMAIL}`} data-track-location="pricing_bottom_email" style={{ color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 }}>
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
      </section>
    </div>
  );
};

export default PricingPage;
