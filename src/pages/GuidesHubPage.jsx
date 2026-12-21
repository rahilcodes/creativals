import React, { useMemo, useState } from 'react';
import { useSEO } from '../hooks/useSEO';
import { getCollectionManifest } from '../data/programmaticLoader';
import { faqSchema } from '../config/schema';
import {
  AuditConsultationBand,
  FAQSection,
  HubCardGrid,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';
import { Reveal, SecNum, mono } from '../components/ui/primitives';

const pillStyle = (active) => mono({
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '.05em',
  textTransform: 'uppercase',
  padding: '9px 14px',
  minHeight: 40,
  borderRadius: 6,
  border: '1.5px solid #17151A',
  background: active ? '#17151A' : '#FFFFFF',
  color: active ? '#FFD84D' : '#17151A',
  cursor: 'pointer',
});

const HUB_SECTIONS = [
  {
    id: 'pricing-and-strategy-methodology',
    eyebrow: 'Transparent Benchmarking',
    heading: 'Real Budgets, Diagnostic Checklists & Execution Timelines',
    paragraphs: [
      'Opaque agency pricing and generic marketing checklists cost founders months of wasted retainer spend. Our pricing and strategy guides break down verified INR, USD, and GBP scope ranges alongside the exact technical deliverables, team seniority, and measurement milestones required to generate measurable pipeline.',
      'Every guide is authored from live production audits conducted by our Kondapur HQ engineering, search, and performance teams across SaaS, D2C e-commerce, healthcare, education, real estate, and hospitality verticals. We detail what belongs in your internal checklist versus what requires senior engineering intervention.',
    ],
    bullets: [
      'Market-Calibrated Pricing: Clear cost tiers separating foundation setups, growth retainers, and full-stack custom engineering across India, US, and UK markets.',
      'Root-Cause Diagnostics: Step-by-step debugging sequences for slow LCP, low conversion rates, broken schema, and poor crawl efficiency.',
      'Industry-Specific Compliance: Practical guardrails covering healthcare ad restrictions, RERA property disclosures, edtech admission cycles, and international hreflang.',
      'Contract & Ownership Hygiene: Checklist items ensuring 100% ownership of source code, Google Analytics, Search Console, ad accounts, and CRM data.',
    ],
  },
  {
    id: 'how-to-apply-guides',
    eyebrow: 'Operator Execution',
    heading: 'Turning Benchmarks Into Quarterly Pipeline Deliverables',
    paragraphs: [
      'Whether you are budgeting an SEO retainer in India, scoping a Shopify conversion overhaul, or building a B2B SaaS organic pipeline from scratch, start by matching your revenue tier against the cost tables inside each guide. Avoid vendors quoting flat guarantees without inspecting your domain authority, technical debt, or unit economics.',
      'Pair these decision guides with our free interactive ROI calculators and technical playbooks to validate payback windows before allocating Q1–Q4 marketing capital.',
    ],
  },
];

const HUB_FAQS = [
  {
    q: 'How current are the INR, USD, and GBP pricing benchmarks in these guides?',
    a: 'All pricing ranges reflect active 2026 market scopes across Hyderabad/pan-India retainers (starting from ₹25,000/month baselines) and international USD/GBP milestone builds, updated alongside our live pricing framework.',
  },
  {
    q: 'Do these guides cover both organic SEO and paid acquisition budgeting?',
    a: 'Yes. You will find dedicated guides on Technical SEO audits, AI search (GEO), Core Web Vitals, Google Ads budgeting, B2B lead generation costs, WhatsApp CRM automation pricing, and industry-specific acquisition funnels.',
  },
  {
    q: 'Can we share these checklists with our in-house team or current agency?',
    a: 'Yes. Every diagnostic checklist and agency evaluation rubric is open-access so founders and marketing heads can benchmark proposals, verify deliverables, and prevent lock-in.',
  },
];

const HUB_LINKS = [
  {
    to: '/services/search-engine-optimization',
    tag: 'Organic Growth',
    label: 'Search Engine Optimization (SEO)',
    note: 'Technical, on-page, and authority systems engineered for commercial intent.',
  },
  {
    to: '/services/technical-seo',
    tag: 'Architecture',
    label: 'Technical SEO & Core Web Vitals',
    note: 'Crawlability, JavaScript rendering, schema, and LCP/INP hardening.',
  },
  {
    to: '/services/conversion-optimization',
    tag: 'CRO',
    label: 'Conversion Rate Optimization',
    note: 'Checkout friction fixes, landing UX, and funnel telemetry.',
  },
];

const GuidesHubPage = () => {
  const items = getCollectionManifest('guides');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = [...new Set(items.map((it) => it.category).filter(Boolean))].sort();
    return ['All', ...cats];
  }, [items]);

  const filtered = useMemo(
    () => (selectedCategory === 'All' ? items : items.filter((it) => it.category === selectedCategory)),
    [items, selectedCategory]
  );

  useSEO({
    title: 'Web, SEO & Marketing Growth Guides | Creativals',
    description: 'Actionable pricing, conversion, Core Web Vitals, and acquisition guides engineered from real production audits across India and global markets.',
    keywords: 'website cost guide, seo pricing guide, conversion optimization guide, website speed guide',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Operator Cost & Conversion Guides"
        h1="Practical Growth Guides"
        h1Accent="without agency fluff."
        heroSub="Clear cost benchmarks, diagnostic checklists, and technical implementation roadmaps for founders evaluating SEO, web builds, and acquisition funnels."
        stats={[
          { v: `${items.length || 24}+`, l: 'Pricing & Strategy Guides' },
          { v: 'INR / USD', l: 'Verified Cost Ranges' },
          { v: '2026', l: 'Updated Search Specs' },
          { v: '100%', l: 'Operator-Authored' },
        ]}
        primaryCtaLabel="Request Written Audit →"
        primaryCtaTo="/contact"
      />
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Decision & pricing guides" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Scope smarter.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Eliminate guesswork.</span>
            </h2>
            {items.length > 0 && (
              <div style={mono({ fontSize: 12, fontWeight: 700, opacity: 0.78 })}>
                {`Showing ${filtered.length} of ${items.length} Guides`}
              </div>
            )}
          </div>

          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }} role="group" aria-label="Filter guides by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={pillStyle(selectedCategory === cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <HubCardGrid
            items={filtered}
            emptyTitle="Growth Guides Directory Updating"
            emptyBody="Explore our blog insights and service pages while decision guides are published."
            ctaLabel="Read Guide →"
          />
        </div>
      </section>
      <NarrativeSections sections={HUB_SECTIONS} surface="white" startNum={2} />
      <FAQSection faqs={HUB_FAQS} secNum="04" />
      <RelatedLinksSection links={HUB_LINKS} title="Implementation Services" />
      <AuditConsultationBand source="guides_hub" />
    </div>
  );
};

export default GuidesHubPage;
