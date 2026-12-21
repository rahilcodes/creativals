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
    id: 'operator-glossary-standard',
    eyebrow: 'Shared Engineering Vocabulary',
    heading: 'Why Precise Definitions Matter in Search, Performance & Automation',
    paragraphs: [
      'Digital agencies often obscure poor execution behind ambiguous buzzwords. Misunderstanding the difference between Largest Contentful Paint (LCP) and Time to First Byte (TTFB), or confusing canonical tags with 301 redirects, leads to expensive engineering rework and stalled organic rankings.',
      'This technical glossary defines 50+ foundational concepts across Technical SEO, Generative Engine Optimization (GEO), Core Web Vitals, Conversion Rate Optimization, Analytics, Paid Acquisition, and CRM/n8n Automation—complete with calculation formulas, target thresholds, and direct implementation links.',
    ],
    bullets: [
      'Search & Crawl Mechanics: Crawl budget, log-file telemetry, hreflang matrices, canonicalization, and orphan page remediation.',
      'AI Search & Entity Engineering (GEO): Retrieval-augmented citations, llms.txt governance, semantic triples, and Schema.org entity graphs.',
      'Web Performance & Core Web Vitals: LCP, INP, CLS, hydration timing, critical CSS inlining, and asset compression standards.',
      'Attribution & RevOps Systems: Server-side tagging, conversion APIs, UTM taxonomy, webhook idempotency, and WhatsApp session windows.',
    ],
  },
  {
    id: 'how-glossary-connects-to-delivery',
    eyebrow: 'From Definition to Deployment',
    heading: 'Every Term Maps Directly to Production Deliverables',
    paragraphs: [
      'Each glossary entry is structured with a clear definition, technical mechanics, common failure modes observed in client audits, diagnostic tables, and direct links to the Creativals service or engineering playbook that solves it in production.',
      'Bookmark this reference for onboarding new marketing hires, reviewing developer pull requests, or auditing third-party agency deliverables.',
    ],
  },
];

const HUB_FAQS = [
  {
    q: 'Who is the Creativals Technical & Growth Glossary written for?',
    a: 'It is written for founders, product managers, in-house marketers, and full-stack developers who want unambiguous definitions, exact metric thresholds, and practical debugging guidance instead of dictionary summaries.',
  },
  {
    q: 'Does every glossary page include Structured Data and actionable implementation steps?',
    a: 'Yes. Every glossary term emits DefinedTerm and FAQPage JSON-LD structured data and pairs the conceptual definition with diagnostic tables, failure-mode checks, and implementation steps.',
  },
  {
    q: 'How can we get help fixing an issue like poor INP, crawl waste, or broken GA4 attribution?',
    a: 'Every term links directly to the corresponding Creativals service page, or you can submit your URL via the audit box below for a senior engineering review within 2 business hours.',
  },
];

const HUB_LINKS = [
  {
    to: '/services/technical-seo',
    tag: 'Technical SEO',
    label: 'Technical SEO & Core Web Vitals',
    note: 'Fix crawl waste, indexation bloat, LCP, INP, and schema errors.',
  },
  {
    to: '/services/ai-seo-geo',
    tag: 'AI Search (GEO)',
    label: 'AI Search Visibility (GEO)',
    note: 'Entity clarity and structured citations for modern answer engines.',
  },
  {
    to: '/services/crm-management',
    tag: 'RevOps',
    label: 'CRM Architecture & Sync',
    note: 'Clean attribution, lead routing, and lifecycle tracking.',
  },
];

const GlossaryHubPage = () => {
  const items = getCollectionManifest('glossary');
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
    title: 'Digital Marketing & SEO Glossary | Creativals',
    description: 'Plain-English definitions, formulas, and implementation notes covering Technical SEO, AI search (GEO), Core Web Vitals, CRO, and CRM automation.',
    keywords: 'seo glossary, technical seo terms, geo ai search terms, web performance glossary',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Technical SEO, Web & Automation Reference"
        h1="Digital Growth"
        h1Accent="Glossary."
        heroSub="Clear, operator-level definitions, formulas, and debugging thresholds across Technical SEO, AI Search (GEO), Core Web Vitals, CRO, Analytics, and RevOps automation."
        stats={[
          { v: `${items.length || 50}`, l: 'Defined Terms' },
          { v: 'DefinedTerm', l: 'Schema Validated' },
          { v: '5 Pillars', l: 'Web · SEO · GEO · Ads · AI' },
          { v: '100%', l: 'Production Grounded' },
        ]}
        primaryCtaLabel="Request Technical Audit →"
        primaryCtaTo="/contact"
      />
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Defined terms" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Technical vocabulary.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Plain-English precision.</span>
            </h2>
            {items.length > 0 && (
              <div style={mono({ fontSize: 12, fontWeight: 700, opacity: 0.78 })}>
                {`Showing ${filtered.length} of ${items.length} Terms`}
              </div>
            )}
          </div>

          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }} role="group" aria-label="Filter glossary terms by category">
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
            emptyTitle="Glossary Index Updating"
            emptyBody="Technical SEO, AI search, and automation reference entries are being published here."
            ctaLabel="Read Definition →"
          />
        </div>
      </section>
      <NarrativeSections sections={HUB_SECTIONS} surface="white" startNum={2} />
      <FAQSection faqs={HUB_FAQS} secNum="04" />
      <RelatedLinksSection links={HUB_LINKS} title="Apply These Concepts With Our Team" />
      <AuditConsultationBand source="glossary_hub" />
    </div>
  );
};

export default GlossaryHubPage;
