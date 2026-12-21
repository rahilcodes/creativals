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
    id: 'evaluation-methodology',
    eyebrow: 'Engineering Decision Framework',
    heading: 'How We Benchmark Platforms, Channels & Delivery Models',
    paragraphs: [
      'Most vendor comparison articles recycle feature checklists written by affiliate marketers who have never maintained a production codebase or scaled an organic acquisition engine. Every comparison published by our Kondapur HQ engineering and growth team is grounded in live production deployments across custom React builds, WordPress, Shopify, Google Ads, Meta Ads, HubSpot, Zoho, and n8n automation pipelines.',
      'Instead of declaring a universal winner, each breakdown isolates the exact revenue stage, internal team capacity, latency budget, total cost of ownership (TCO), and compliance constraints where one architecture outperforms the alternative. Whether you are migrating a slow page-builder site to Vite or Next.js, weighing WhatsApp Cloud API against a BSP wrapper, or deciding between server-side GTM and client-side tagging, the trade-offs are quantified with concrete thresholds.',
    ],
    bullets: [
      'Total Cost of Ownership (TCO): We calculate 24-month licensing, developer maintenance, plugin/app bloat, and transaction fee drag in INR and USD.',
      'Search & Core Web Vitals Readiness: Every CMS and frontend comparison evaluates TTFB, LCP, INP, DOM size, and structured data control.',
      'Attribution & Pipeline Velocity: Paid media and CRM comparisons map lead-to-close latency, spam filtering, and native webhook reliability.',
      'Migration & Lock-In Risk: We document export paths, URL redirect preservation, and source-code ownership clauses before you commit.',
    ],
  },
  {
    id: 'when-to-switch',
    eyebrow: 'Architecture Triggers',
    heading: 'Clear Signals It Is Time to Re-Platform or Reallocate Spend',
    paragraphs: [
      'Switching stacks prematurely wastes engineering sprints; staying on an underperforming architecture compounds customer acquisition cost every quarter. Use our decision matrices to separate surface-level UX complaints from structural bottlenecks that cannot be patched with plugins or ad creative refreshes.',
      'For high-traffic commercial teams, pairing platform selection with Technical SEO migration planning ensures existing search equity transfers cleanly via 1-to-1 301 redirects, canonical parity, and clean XML sitemaps.',
    ],
  },
];

const HUB_FAQS = [
  {
    q: 'Are Creativals comparisons sponsored by SaaS vendors or affiliate networks?',
    a: 'No. We publish zero affiliate links or vendor-sponsored placements. Our engineering and growth pods implement WordPress, Shopify, React, Next.js, Zoho, HubSpot, and n8n across client stacks, so our trade-offs reflect real operational maintenance and ROI.',
  },
  {
    q: 'How should founders use these comparisons before signing an agency or software contract?',
    a: 'Start with the Decision Matrix table on each page to identify your non-negotiable constraints—such as INR payment gateway fees, multi-region hreflang support, or WhatsApp CRM triggers—then review the Selection Rules checklist before issuing an RFP.',
  },
  {
    q: 'Can Creativals audit our current stack and recommend a migration path?',
    a: 'Yes. Share your domain and growth targets through the audit desk below, and our senior Kondapur HQ architects will deliver a written stack recommendation and TCO comparison within 2 business hours.',
  },
];

const HUB_LINKS = [
  {
    to: '/services/custom-websites',
    tag: 'Engineering',
    label: 'Custom React & Next.js Websites',
    note: 'Sub-1.5s performance architecture built without theme bloat.',
  },
  {
    to: '/services/shopify-development',
    tag: 'E-Commerce',
    label: 'Shopify Store Engineering',
    note: 'High-converting D2C storefronts, checkout CRO, and app hygiene.',
  },
  {
    to: '/services/workflow-automations',
    tag: 'Automation',
    label: 'n8n & CRM Workflow Systems',
    note: 'Self-hosted orchestration replacing brittle SaaS glue.',
  },
];

const CompareHubPage = () => {
  const items = getCollectionManifest('compare');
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
    title: 'Marketing & Tech Stack Comparisons | Creativals',
    description: 'Side-by-side comparisons of platforms, acquisition channels, and delivery models so you choose the right stack before spending.',
    keywords: 'seo vs ppc, shopify vs woocommerce, wordpress vs custom react, n8n vs zapier, agency comparisons',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Unbiased Platform & Channel Matrix"
        h1="Stack & Strategy"
        h1Accent="side by side."
        heroSub="Engineering-backed trade-offs across CMS platforms, paid vs organic channels, CRM tools, analytics, and agency delivery models."
        stats={[
          { v: `${items.length || 24}+`, l: 'BOFU Comparisons' },
          { v: '0%', l: 'Affiliate Bias' },
          { v: 'TCO + SEO', l: 'Evaluation Lens' },
          { v: '2h', l: 'Architecture Reply SLA' },
        ]}
        primaryCtaLabel="Get Architecture Advice →"
        primaryCtaTo="/contact"
      />
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Comparison briefs" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Choose the right architecture<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>before you spend.</span>
            </h2>
            {items.length > 0 && (
              <div style={mono({ fontSize: 12, fontWeight: 700, opacity: 0.78 })}>
                {`Showing ${filtered.length} of ${items.length} Comparisons`}
              </div>
            )}
          </div>

          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }} role="group" aria-label="Filter comparisons by category">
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
            emptyTitle="Comparison Matrix Updating"
            emptyBody="Side-by-side stack and channel comparisons are being published here."
            ctaLabel="Compare Options →"
          />
        </div>
      </section>
      <NarrativeSections sections={HUB_SECTIONS} surface="white" startNum={2} />
      <FAQSection faqs={HUB_FAQS} secNum="04" />
      <RelatedLinksSection links={HUB_LINKS} title="Core Engineering & Growth Services" />
      <AuditConsultationBand source="compare_hub" />
    </div>
  );
};

export default CompareHubPage;
