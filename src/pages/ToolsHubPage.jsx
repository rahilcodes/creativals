import React, { useMemo, useState } from 'react';
import { useSEO } from '../hooks/useSEO';
import { getCollectionManifest } from '../data/programmaticLoader';
import { faqSchema } from '../config/schema';
import {
  AuditConsultationBand,
  ChecklistCardsSection,
  ComparisonTableSection,
  FAQSection,
  HubCardGrid,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';
import { Reveal, SecNum, mono } from '../components/ui/primitives';

const CATEGORIES = [
  'All Tools',
  'ROI & Budget',
  'Cost Estimators',
  'Technical SEO',
  'Campaign & UTM',
];

const HUB_SECTIONS = [
  {
    id: 'methodology',
    eyebrow: 'Engineering Methodology',
    heading: 'Why We Built Operator-Grade Growth Calculators Instead of Lead Traps',
    paragraphs: [
      'Most agency calculators ask for your work email before showing a single formula. Founders, CMOs, and performance marketers need immediate clarity on unit economics, engineering budgets, and technical SEO markup without waiting days for a discovery call or wading through generic spreadsheets.',
      'Every utility in the Creativals workspace runs 100% locally inside your browser with zero gated popups and zero server storage. Whether you are modeling paid search payback, Indian D2C Cash-on-Delivery RTO burn, Shopify versus WooCommerce three-year ownership costs, or Core Web Vitals conversion leaks, the math is transparent and immediately shareable via URL parameters.',
    ],
    bullets: [
      'Multi-currency support across INR, USD, GBP, AUD, and AED so regional teams and offshore engineering buyers compare budgets accurately.',
      'Conservative, finance-ready unit economics covering landed COGS, payment gateway fees, tax adjustments, RTO reverse-logistics losses, and gross-margin payback windows.',
      'Standards-compliant technical SEO and AI search generators producing copy-ready JSON-LD schema, robots.txt directives, llms.txt summaries, hreflang annotations, and GA4-normalized UTM URLs.',
    ],
  },
  {
    id: 'benchmarking',
    eyebrow: 'Decision Discipline',
    heading: 'How to Sequence ROI Modeling, Technical Audits, and Scope Budgeting',
    paragraphs: [
      'Before increasing paid acquisition budgets or commissioning a website rebuild, operators should stress-test three baselines in order: contribution margin first, conversion friction second, and channel acquisition efficiency third. Scaling ad spend into a slow checkout flow or unverified COD funnel compounds cash burn rather than profit.',
      'Start with the Break-Even ROAS Calculator and CAC-to-LTV Payback Calculator to establish hard ceiling bids. Next, quantify latent checkout leaks with the Page Speed Revenue Leak Calculator and compare build platforms using our India and Global Website Cost Estimators. Finally, lock down crawl hygiene and attribution using our Schema, Robots.txt, Hreflang, and UTM builders before launch.',
    ],
  },
];

const HUB_TABLE = {
  title: 'Tool Suite Reference & Formula Guide',
  subtitle: 'Select the right utility by commercial objective, primary inputs, and actionable decision output.',
  columns: ['Tool Category', 'Core Decision Answered', 'Primary Inputs Used', 'Recommended Next Action'],
  rows: [
    ['ROI & Budget', 'Can paid ads or SEO clear contribution margin?', 'CPC, CVR, AOV, COGS, RTO %, churn', 'Set bid caps & payback targets'],
    ['Cost Estimators', 'What does a custom build or speed fix cost vs return?', 'Stack, pages, market, LCP seconds, GMV', 'Compare scope quotes & sprints'],
    ['Technical SEO', 'Are crawlers, SERPs, and LLMs reading our pages cleanly?', 'Title/desc pixels, JSON-LD, crawl rules', 'Deploy validated head & root files'],
    ['Campaign & UTM', 'Is every ad click and international page attributed?', 'Source, medium, WA number, hreflang locales', 'Standardize GA4 & regional routing'],
  ],
};

const HUB_STEPS = [
  {
    title: 'Benchmark Current Unit Economics',
    desc: 'Enter verified AOV, landed COGS, shipping, and payment fees into the Break-Even ROAS or D2C COD RTO calculator before approving higher ad spend.',
  },
  {
    title: 'Quantify Speed & Platform Overhead',
    desc: 'Measure mobile LCP revenue loss and 3-year Shopify vs WooCommerce maintenance TCO so engineering budgets prioritize high-ROI bottlenecks.',
  },
  {
    title: 'Generate Validated SEO & Attribution Assets',
    desc: 'Export clean JSON-LD schema, robots.txt AI crawler policies, llms.txt markdown, hreflang clusters, and lowercase GA4 UTM links in one session.',
  },
  {
    title: 'Share Scenario Links With Stakeholders',
    desc: 'Use the Copy Shareable Link control inside any calculator to send exact pre-filled assumptions to finance, founders, or our Kondapur HQ engineering desk.',
  },
];

const HUB_FAQS = [
  {
    q: 'Are all Creativals marketing and SEO calculators free to use without registration?',
    a: 'Yes. Every calculator and technical generator runs client-side in your browser with no email gate, login wall, or usage cap. You can copy outputs or share parameterized scenario links directly.',
  },
  {
    q: 'Do these calculators store our revenue, ad spend, or client URLs on your servers?',
    a: 'No. All calculations, JSON-LD formatting, and SERP pixel checks execute locally in browser memory. Scenario sharing encodes parameters solely inside the URL query string.',
  },
  {
    q: 'How accurate are the India and Global website cost estimators?',
    a: 'Ranges reflect real Creativals engineering and creative delivery scopes across custom React/Next.js, WordPress, Shopify, and custom portals, benchmarked against domestic onshore agency overhead in USD, GBP, CAD, AUD, and AED.',
  },
  {
    q: 'Can Creativals implement the SEO schema, speed fixes, or ad funnels modeled here?',
    a: 'Yes. Once you model your numbers or generate your technical audit baseline, request a custom scope brief and our senior Hyderabad engineering and growth team will respond within 2 business hours.',
  },
];

const HUB_RELATED_LINKS = [
  { to: '/services/technical-seo', tag: 'Capability', label: 'Technical SEO & Core Web Vitals', note: 'Crawl architecture, schema & sub-2s mobile speed' },
  { to: '/services/google-ads-ppc', tag: 'Capability', label: 'Google Ads & PPC Management', note: 'Search & Shopping built around contribution margin' },
  { to: '/services/custom-websites', tag: 'Capability', label: 'Custom React & Next.js Builds', note: 'High-conversion architecture engineered from scratch' },
  { to: '/services/shopify-development', tag: 'Capability', label: 'Shopify & D2C Engineering', note: 'UPI, COD verification & checkout CRO optimization' },
  { to: '/pricing', tag: 'Scopes', label: 'Compare Monthly Retainer Plans', note: 'Transparent regional pricing across 5 markets' },
  { to: '/case-studies', tag: 'Proof', label: 'Verified Client Case Studies', note: '18 documented builds across 7 countries' },
];

const ToolsHubPage = () => {
  const items = getCollectionManifest('tools');
  const [activeCategory, setActiveCategory] = useState('All Tools');
  const [searchQuery, setSearchQuery] = useState('');

  useSEO({
    title: 'Free Marketing & SEO Calculators | Creativals',
    description: 'Interactive ROI calculators, website cost estimators, and technical SEO utilities built by Creativals for founders and growth teams.',
    keywords: 'seo roi calculator, ad budget calculator, website cost estimator, schema generator, creativals tools',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((it) => {
      const catMatch = activeCategory === 'All Tools' || it.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${it.h1 || ''} ${it.title || ''} ${it.heroSub || ''} ${it.primaryKeyword || ''} ${it.category || ''}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [items, activeCategory, searchQuery]);

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Free Interactive Growth Utilities"
        h1="Tools & ROI Calculators"
        h1Accent="built for operators."
        heroSub="Model ad spend payback, website build budgets, Core Web Vitals revenue impact, and technical SEO tags directly in your browser — zero email gates."
        stats={[
          { value: `${items.length || 16}`, label: 'Interactive Utilities' },
          { value: '0', label: 'Email Gates' },
          { value: '100%', label: 'Client-Side Math' },
        ]}
        primaryCtaLabel="Request Custom Audit →"
        primaryCtaTo="/contact"
      />

      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Interactive tools directory" /></Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
            <h2 className="cx-display cx-h2">Browse by Growth Discipline</h2>
            <div style={{ minWidth: 260, flex: '0 1 320px' }}>
              <label style={{ display: 'block' }}>
                <span className="cx-label">Filter Tools by Keyword</span>
                <input
                  type="search"
                  className="cx-input"
                  placeholder="Search ROI, Shopify, schema, UTM..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </label>
            </div>
          </div>

          <div className="cx-underline-tabs" role="tablist" aria-label="Tool categories" style={{ marginBottom: 28 }}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count = cat === 'All Tools' ? items.length : items.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`cx-underline-tab${isActive ? ' is-active' : ''}`}
                >
                  {items.length > 0 ? `${cat} (${count})` : cat}
                </button>
              );
            })}
          </div>

          {items.length > 0 && filteredItems.length === 0 ? (
            <div className="cx-card" style={{ background: '#FFFFFF', maxWidth: 640 }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>No matching tools found</h3>
              <p style={{ margin: '0 0 16px', fontSize: 15, color: 'rgba(23,21,26,.78)' }}>
                {`Clear your search filter or switch back to All Tools to view all ${items.length} calculators and generators.`}
              </p>
              <button
                type="button"
                className="cx-btn cx-btn-sm cx-btn-ink"
                onClick={() => {
                  setActiveCategory('All Tools');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <HubCardGrid
              items={filteredItems}
              emptyTitle="Interactive Calculators Directory"
              emptyBody="Our engineering team has published 16 free ROI calculators, schema builders, and cost estimators. Run the sitemap manifest sync to populate index cards."
              ctaLabel="Launch Tool →"
            />
          )}

          <div style={{ marginTop: 22, ...mono({ fontSize: 11.5, color: 'rgba(23,21,26,.72)' }) }}>
            {`Showing ${filteredItems.length} of ${items.length || 16} interactive growth utilities`}
          </div>
        </div>
      </section>

      <NarrativeSections sections={HUB_SECTIONS} surface="white" startNum={2} />
      <ComparisonTableSection
        title={HUB_TABLE.title}
        subtitle={HUB_TABLE.subtitle}
        columns={HUB_TABLE.columns}
        rows={HUB_TABLE.rows}
        secNum="04"
      />
      <ChecklistCardsSection
        title="How Operators Use This Toolkit"
        items={HUB_STEPS}
        secNum="05"
      />
      <FAQSection
        faqs={HUB_FAQS}
        heading="Tools & Calculator FAQs"
        subtitle="Common questions about our client-side formulas, benchmarks, and technical SEO outputs."
        secNum="06"
      />
      <RelatedLinksSection links={HUB_RELATED_LINKS} title="Explore Engineering & Growth Services" />
      <AuditConsultationBand source="tools_hub" />
    </div>
  );
};

export default ToolsHubPage;
