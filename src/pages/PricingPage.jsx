import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { PRICING_BY_MARKET, CURRENCIES } from '../config/pricingConfig';
import { Reveal, SecNum, waLink, CALENDLY_URL, CONTACT_EMAIL, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';

const CMP_ROWS = [
  ['Website & Landing Speed', 'Focused single landing page', 'Multi-page conversion funnels', 'Custom React/Shopify/WP architecture'],
  ['Search & AI Visibility', 'Baseline on-page hygiene', 'Technical SEO + GEO + Local Maps', 'Full international & topic-cluster engine'],
  ['CRM & Follow-up Automation', 'Structured form + WhatsApp routing', 'CRM pipeline + Email/WA flows', 'Custom n8n / API / AI agent systems'],
  ['Reporting & Telemetry', 'Monthly performance snapshot', 'Weekly telemetry + GA4 attribution', 'Bi-weekly executive calls + custom BI'],
  ['Accountability Model', 'Documented sprint deliverables', 'Milestone SLAs + A/B testing', 'Dedicated pod + Day-1 full ownership'],
];

const FAQS = [
  { q: 'What is included in the free diagnostic audit?', a: 'We review your website Core Web Vitals, conversion leaks, search/AI visibility, and lead follow-up architecture—giving you a prioritized 30-day technical and commercial roadmap with zero obligation.' },
  { q: 'Do you lock clients into 12-month contracts?', a: 'No. We align on clear initial onboarding and implementation milestones (typically 60–90 days), after which retainers run month-to-month with transparent deliverable accountability.' },
  { q: 'How are international engagements priced compared to India plans?', a: 'India SME plans carry transparent INR base tiers, while international engagements (US, UK, UAE, Canada, Australia) are scoped in USD, GBP, CAD, or AED around dedicated engineering capacity, timezone overlap, and technical complexity.' },
  { q: 'What if agreed milestones are missed?', a: 'Every scope documents explicit technical benchmarks (speed targets, tracking accuracy, clean deployment, sprint cadence) and ownership terms upfront. You own 100% of your code, ad accounts, and analytics from Day 1.' },
  { q: 'Can we start with a standalone website or Shopify rebuild?', a: 'Yes. Many partners engage Creativals first for a fixed-milestone Custom Web, WordPress, or Shopify performance build before layering ongoing SEO/GEO, paid acquisition, or CRM automation.' },
];

const PricingPage = () => {
  const [market, setMarket] = useState('global');
  const activePricing = PRICING_BY_MARKET[market] || PRICING_BY_MARKET.global;

  useSEO({
    title: 'Engagement Tiers & Scoped Pricing | Creativals',
    description: 'Transparent digital growth retainers and custom web engineering scopes tailored for international (USD/GBP/AED) and Indian (INR) businesses.',
    keywords: 'digital marketing agency pricing, custom web development cost, seo retainer pricing, international growth agency scopes',
    schema: faqSchema(FAQS),
  });

  return (
    <div>
      {/* ── HERO (indigo) ──────────────────────────────────────── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 108, paddingBottom: 84 }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 })}>
              <span className="cx-dot" />
              Scoped by market &amp; commercial complexity · Zero lock-in
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1">
              Invest in pipeline.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Own every asset.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 640, marginTop: 26 }}>
              No opaque retainers, no 12-month lock-ins, and zero hidden ad markups. Select your market below to view how Creativals scopes builds and recurring growth systems.
            </p>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 32 }}>
              {['DAY-1 CODE & AD OWNERSHIP', 'MILESTONE SLAs', 'FREE DIAGNOSTIC AUDIT'].map((t) => (
                <span key={t} style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', border: '1px solid rgba(244,242,236,.4)', borderRadius: 999, padding: '8px 14px' })}>{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 30, flexWrap: 'wrap' }}>
              <a href="#pricing-audit" className="cx-btn cx-btn-lg cx-btn-yellow">
                Request Custom Scope ↓
              </a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_hero_calendly" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Book 30-Min Call →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · MARKET SWITCHER + PRICING CARDS (cream) ───────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Engagement models" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 28 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Clear scopes.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Built for ROI.</span>
            </h2>
            <div role="tablist" aria-label="Select pricing market" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {CURRENCIES.map((c) => {
                const active = market === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMarket(c.id)}
                    style={{
                      ...mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }),
                      padding: '11px 16px',
                      borderRadius: 999,
                      border: '2px solid #17151A',
                      background: active ? '#17151A' : '#FFFFFF',
                      color: active ? '#FFD84D' : '#17151A',
                      cursor: 'pointer',
                    }}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p style={{ margin: '0 0 40px', maxWidth: 680, fontSize: 16, lineHeight: 1.6, color: 'rgba(23,21,26,.8)' }}>
            {activePricing.intro}
          </p>

          <div className="cx-grid3" style={{ gap: 22, alignItems: 'stretch' }}>
            {activePricing.tiers.map((tier, i) => (
              <div
                key={tier.name}
                className={tier.popular ? 'cx-card-indigo' : 'cx-card'}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', ...(tier.popular ? { border: '2px solid #17151A' } : {}) }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: tier.popular ? 'rgba(244,242,236,.84)' : 'rgba(23,21,26,.78)' })}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  {tier.popular && <span className="cx-tag cx-tag-yellow">MOST SELECTED</span>}
                  {!tier.popular && tier.badge && <span className="cx-tag cx-tag-indigo">{tier.badge.toUpperCase()}</span>}
                </div>
                <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.01em', marginBottom: 8 }}>{tier.name}</div>
                <p style={{ margin: '0 0 22px', fontSize: 14.5, lineHeight: 1.6, opacity: .9 }}>{tier.desc}</p>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(28px,2.8vw,38px)', letterSpacing: '-0.02em', display: 'block', lineHeight: 1.05 }}>{tier.price}</span>
                  <span style={mono({ fontSize: 11.5, opacity: .82, display: 'block', marginTop: 6 })}>{tier.period}</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', display: 'flex', flexDirection: 'column', gap: 11, flex: 1 }}>
                  {tier.features.map((f) => (
                    <li key={f} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 14.5, lineHeight: 1.5 }}>
                      <span style={mono({ fontSize: 13, fontWeight: 600, color: tier.popular ? '#FFD84D' : '#4F46E5', flex: 'none' })}>✓</span>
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
        </div>
      </section>

      {/* ── 02 · COMPARISON STRIP (ink) ────────────────────────── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Architecture tiers" dark /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 48, maxWidth: 900 }}>
              Compare capability.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Stage by stage.</span>
            </h2>
          </Reveal>

          <div style={{ borderRadius: 18, overflow: 'hidden', border: '2px solid #F4F2EC' }}>
            <div className="cx-cmp-row cx-cmp-head" style={mono({ gridTemplateColumns: '1.1fr 1fr 1fr 1fr', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', background: '#17151A', color: '#F4F2EC', borderTop: 'none' })}>
              <div style={{ padding: '18px 26px', opacity: .82 }}>Capability Area</div>
              <div style={{ padding: '18px 26px', opacity: .82 }}>Foundation / Sprint</div>
              <div style={{ padding: '18px 26px', background: '#FFD84D', color: '#17151A', fontWeight: 600 }}>Growth Engine</div>
              <div style={{ padding: '18px 26px', opacity: .82 }}>Dedicated Pod</div>
            </div>
            {CMP_ROWS.map(([label, a, b, c]) => (
              <div key={label} className="cx-cmp-row" style={{ gridTemplateColumns: '1.1fr 1fr 1fr 1fr' }}>
                <div className="cx-cmp-t" style={{ fontWeight: 800 }}>{label}</div>
                <div className="cx-cmp-c" data-col="Foundation / Sprint" style={{ color: 'rgba(23,21,26,.78)' }}>{a}</div>
                <div className="cx-cmp-c" data-col="Growth Engine" style={{ fontWeight: 600, background: '#FFF8E0' }}>{b}</div>
                <div className="cx-cmp-c" data-col="Dedicated Pod" style={{ color: 'rgba(23,21,26,.78)' }}>{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · SLAs & OWNERSHIP BAND (yellow) ────────────────── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Client protections" yellow /></Reveal>
          <div style={{ border: '3px solid #17151A', borderRadius: 18, padding: 'clamp(28px,4vw,44px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 36, flexWrap: 'wrap', background: '#FFF8E0' }}>
            <div>
              <div style={{ fontWeight: 900, fontStretch: '120%', textTransform: 'uppercase', fontSize: 'clamp(22px,3vw,32px)', letterSpacing: '-0.01em', marginBottom: 10 }}>
                Zero Lock-Ins. Full IP &amp; Account Ownership.
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, maxWidth: 700, color: 'rgba(23,21,26,.84)' }}>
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

      {/* ── 04 · FAQ (cream) ───────────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="04" label="Pricing questions" /></Reveal>
              <Reveal>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Clear answers.<br />
                  <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>No surprises.</span>
                </h2>
              </Reveal>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {FAQS.map((f) => (
                <details key={f.q} className="cx-faq">
                  <summary>{f.q}<span className="plus">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 · FINAL CTA + INLINE AUDIT BUILDER (indigo) ─────── */}
      <section id="pricing-audit" style={{ background: '#4F46E5', color: '#F4F2EC', scrollMarginTop: 72 }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Scope your project" dark /></Reveal>
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                Need a custom<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth scope?</span>
              </h2>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 520, marginBottom: 28 }}>
                Share your website URL and target region. We inspect technical performance, conversion flow, and search demand—then prepare a tailored proposal.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 24 }}>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="pricing_bottom_calendly" className="cx-btn cx-btn-yellow">
                  Book 30-Min Call →
                </a>
                <a href={waLink('Hi! I want to scope a project with Creativals.')} target="_blank" rel="noreferrer" data-track-location="pricing_cta" className="cx-btn cx-btn-outline-cream">
                  WhatsApp Desk →
                </a>
              </div>
              <div style={mono({ fontSize: 11.5, letterSpacing: '.08em', opacity: .88, lineHeight: 1.7 })}>
                <span>{'WRITTEN PROPOSALS & RFP BRIEFS: '}</span>
                <a href={`mailto:${CONTACT_EMAIL}`} data-track-location="pricing_bottom_email" style={{ color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 }}>
                  {CONTACT_EMAIL.toUpperCase()}
                </a>
              </div>
            </div>

            <QuickAuditBox
              source="pricing_inline_audit"
              defaultGoal="Full-Stack Growth Retainer"
              heading="Request Scoped Proposal"
              subtitle="Logged straight to our growth desk with optional calendar booking and email summary."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
