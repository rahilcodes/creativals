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
    id: 'sop-architecture',
    eyebrow: 'Open-Source Execution SOPs',
    heading: 'Production Runbooks Built for Engineering & Growth Teams',
    paragraphs: [
      'Most marketing frameworks stop at high-level strategy slides. Our execution playbooks document the exact technical sequences, JSON-LD configurations, n8n webhook nodes, WhatsApp Business API templates, Core Web Vitals optimization steps, and GA4 attribution triggers our Kondapur HQ pods run across production engagements.',
      'Each playbook includes prerequisites, failure-mode checks, verification metrics, and step-by-step SOP checklists so internal developers, SEO leads, and RevOps managers can deploy repeatable systems without guesswork or vendor dependency.',
    ],
    bullets: [
      'Technical SEO & Migration SOPs: Log-file crawl budgeting, redirect mapping, canonical governance, and JavaScript SSR/prerender validation.',
      'AI Search & GEO Playbooks: Entity salience structuring, llms.txt governance, and citation-ready answer blocks for ChatGPT, Perplexity, and AI Overviews.',
      'n8n & WhatsApp Cloud API Workflows: Webhook deduplication, template approval compliance, CRM stage syncing, and SLA alert routing.',
      'Shopify & GA4 Conversion Rigs: Checkout drop-off instrumentation, server-side event validation, and structured merchandising audits.',
    ],
  },
  {
    id: 'governance-and-qa',
    eyebrow: 'QA Standards',
    heading: 'Every Playbook Ends With Automated Verification',
    paragraphs: [
      'Shipping changes without post-deploy verification introduces silent regressions: broken canonicals, unindexed sitemaps, dropped GA4 purchase events, or rate-limited WhatsApp templates. Every playbook concludes with concrete QA checks and monitoring thresholds.',
      'If your team prefers done-for-you deployment, our engineering and automation specialists can implement any playbook directly inside your Git repository, cloud hosting, and CRM workspace.',
    ],
  },
];

const HUB_FAQS = [
  {
    q: 'Are these playbooks ready for engineers and growth operators to execute in-house?',
    a: 'Yes. Every playbook outlines concrete prerequisites, configuration rules, edge cases, and verification checklists so your internal technical or marketing team can execute directly.',
  },
  {
    q: 'Which tech stacks do Creativals playbooks cover?',
    a: 'Our SOPs cover React/Vite/Next.js SSR, WordPress, Shopify, Google Business Profile, GA4 + GTM, n8n self-hosted workflows, Meta WhatsApp Cloud API, HubSpot, and Zoho CRM.',
  },
  {
    q: 'Can Creativals deploy these systems for our team under an ongoing sprint or fixed scope?',
    a: 'Yes. Use the audit desk below or click Deploy With Our Team on any playbook to scope a fixed-milestone implementation or monthly growth engineering pod.',
  },
];

const HUB_LINKS = [
  {
    to: '/services/workflow-automations',
    tag: 'Automation',
    label: 'n8n & Workflow Automations',
    note: 'Production webhook orchestration, CRM sync, and alert pipelines.',
  },
  {
    to: '/services/ai-seo-geo',
    tag: 'AI Visibility',
    label: 'AI Search Visibility (GEO)',
    note: 'Structured entity architecture for LLM citations and AI Overviews.',
  },
  {
    to: '/services/technical-seo',
    tag: 'Technical SEO',
    label: 'Technical SEO & Core Web Vitals',
    note: 'Crawl architecture, indexation governance, and speed engineering.',
  },
];

const PlaybooksPage = () => {
  const items = getCollectionManifest('playbooks');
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
    title: 'Growth Playbooks & Execution SOPs | Creativals',
    description: 'Step-by-step execution playbooks for Technical SEO, AI search (GEO), n8n automation, WhatsApp API, and Shopify conversion systems.',
    keywords: 'technical seo playbook, ai seo geo sop, n8n automation playbook, whatsapp cloud api workflow, shopify cro playbook',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Open-Source Execution Playbooks"
        h1="Steal our"
        h1Accent="frameworks."
        heroSub="Step-by-step SOPs and engineering runbooks covering Technical SEO, AI Search (GEO), n8n orchestration, WhatsApp Cloud API, Shopify CRO, and GA4 attribution."
        stats={[
          { v: `${items.length || 18}`, l: 'Execution Playbooks' },
          { v: 'SOP-Level', l: 'Step-by-Step Rigor' },
          { v: '0 Fluff', l: 'Production Verified' },
          { v: '100%', l: 'Open Access' },
        ]}
        primaryCtaLabel="Deploy With Our Team →"
        primaryCtaTo="/contact"
      />

      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The playbooks" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Step-by-step.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>No gatekeeping.</span>
            </h2>
            {items.length > 0 && (
              <div style={mono({ fontSize: 12, fontWeight: 700, opacity: 0.78 })}>
                {`Showing ${filtered.length} of ${items.length} Playbooks`}
              </div>
            )}
          </div>

          {categories.length > 1 && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }} role="group" aria-label="Filter playbooks by category">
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
            emptyTitle="Execution Playbooks Updating"
            emptyBody="Step-by-step Technical SEO, GEO, n8n, and CRO runbooks are being published here."
            ctaLabel="Open Playbook →"
          />
        </div>
      </section>

      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="The shortcut" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 0 }}>
              Why read the manual<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>when the architects can build it?</span>
            </h2>
          </Reveal>
        </div>
      </section>

      <NarrativeSections sections={HUB_SECTIONS} surface="white" startNum={3} />
      <FAQSection faqs={HUB_FAQS} secNum="05" />
      <RelatedLinksSection links={HUB_LINKS} title="Done-For-You Execution Services" />
      <AuditConsultationBand source="playbooks_hub" defaultGoal="AI, WhatsApp & CRM Automation" />
    </div>
  );
};

export default PlaybooksPage;
