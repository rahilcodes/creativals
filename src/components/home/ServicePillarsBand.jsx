import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SecNum, mono } from '../ui/primitives';
import {
  PlatformLogoStrip,
  WebDeviceMockup,
  SeoGeoVisual,
  PaidAndCommerceVisual,
  AutomationFlowVisual,
} from '../visuals/ArchitectureVisuals';

const PILLARS = [
  {
    id: 'web',
    num: '01',
    title: 'Web & Storefront Engineering',
    tagline: 'Custom React, Clean WordPress & Shopify Builds Engineered for Speed',
    desc: 'Stop losing ad clicks and organic rankings to bloated page-builder themes. We ship conversion-focused storefronts and corporate architectures built for <1.5s LCP and Day-1 code ownership.',
    links: [
      { label: 'Custom Websites →', to: '/services/custom-websites' },
      { label: 'Shopify Development →', to: '/services/shopify-development' },
      { label: 'WordPress Engineering →', to: '/services/wordpress-development' },
    ],
    Visual: WebDeviceMockup,
  },
  {
    id: 'seo',
    num: '02',
    title: 'Search & AI Visibility (SEO + GEO)',
    tagline: 'Own Page-1 Commercial Search & AI Assistant Recommendations',
    desc: 'Structured technical SEO, international hreflang architecture, verified Maps/NAP authority, and entity-rich content designed to win clicks in Google Search, AI Overviews, ChatGPT, and Perplexity.',
    links: [
      { label: 'Search Engine Optimization →', to: '/services/search-engine-optimization' },
      { label: 'Technical SEO →', to: '/services/technical-seo' },
      { label: 'AI Search & GEO →', to: '/services/ai-seo-geo' },
    ],
    Visual: SeoGeoVisual,
  },
  {
    id: 'ads',
    num: '03',
    title: 'Paid Acquisition & CRO',
    tagline: 'High-Intent Demand Matched to High-Converting Destinations',
    desc: 'Full-funnel Google Search, Shopping, and Paid Social engineered around net qualified pipeline—paired with message-matched landing pages, A/B offer testing, and clean GA4 Key Event attribution.',
    links: [
      { label: 'Google Ads & PPC →', to: '/services/google-ads-ppc' },
      { label: 'Paid Social Ads →', to: '/services/paid-social-ads' },
      { label: 'Conversion Optimization →', to: '/services/conversion-optimization' },
    ],
    Visual: PaidAndCommerceVisual,
  },
  {
    id: 'ai',
    num: '04',
    title: 'AI, WhatsApp & CRM Automation',
    tagline: 'Respond in Seconds, Qualify Leads 24/7 & Plug Pipeline Leaks',
    desc: 'Every website form and ad enquiry routes automatically through n8n/Make into HubSpot, Zoho, or GoHighLevel—triggering instant WhatsApp/email qualification and Calendly self-booking.',
    links: [
      { label: 'Workflow Automations →', to: '/services/workflow-automations' },
      { label: 'AI Chatbots & Agents →', to: '/services/ai-chatbots' },
      { label: 'CRM Management →', to: '/services/crm-management' },
    ],
    Visual: AutomationFlowVisual,
  },
];

const ServicePillarsBand = () => {
  const [activeId, setActiveId] = useState('web');
  const active = PILLARS.find((p) => p.id === activeId) || PILLARS[0];
  const VisualComp = active.Visual;

  return (
    <section style={{ background: '#F4F2EC', color: '#17151A', borderBottom: '2px solid rgba(23,21,26,.12)' }}>
      <div className="cx-wrap" style={{ paddingTop: 42, paddingBottom: 76 }}>
        {/* Verified Platform / Integration Logo Strip */}
        <div style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 16, padding: '20px 24px', marginBottom: 56 }}>
          <PlatformLogoStrip heading="Verified Technology Stack & Growth Platforms We Engineer On" />
        </div>

        <SecNum n="01" label="Core capabilities" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 34 }}>
          <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
            Four integrated pillars.<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>One growth team.</span>
          </h2>
          <Link to="/services" className="cx-btn cx-btn-outline-ink cx-btn-sm">
            Explore All Services →
          </Link>
        </div>

        {/* 4 Interactive Pillar Selectors + Rich Architecture Detail Card */}
        <div className="cx-grid-calc" style={{ gap: 28, alignItems: 'stretch' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {PILLARS.map((p) => {
              const isSelected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  aria-pressed={isSelected}
                  style={{
                    textAlign: 'left',
                    padding: '18px 20px',
                    borderRadius: 14,
                    border: '2px solid #17151A',
                    background: isSelected ? '#17151A' : '#FFFFFF',
                    color: isSelected ? '#F4F2EC' : '#17151A',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    boxShadow: isSelected ? '6px 6px 0 #4F46E5' : 'none',
                    transition: 'transform .15s, background .15s',
                  }}
                >
                  <div>
                    <div style={mono({ fontSize: 10.5, fontWeight: 700, letterSpacing: '.12em', color: isSelected ? '#FFD84D' : '#4F46E5', marginBottom: 4 })}>
                      {`PILLAR ${p.num}`}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 18 }}>{p.title}</div>
                  </div>
                  <span style={mono({ fontSize: 16, fontWeight: 700, color: isSelected ? '#FFD84D' : '#17151A' })}>→</span>
                </button>
              );
            })}
          </div>

          <div className="cx-card" style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'space-between' }}>
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 8 })}>
                {`${active.num} · ${active.title}`}
              </div>
              <h3 style={{ margin: '0 0 10px', fontSize: 23, fontWeight: 900, letterSpacing: '-0.015em', lineHeight: 1.15 }}>
                {active.tagline}
              </h3>
              <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.76)' }}>
                {active.desc}
              </p>
              <VisualComp compact />
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
              {active.links.map((lk) => (
                <Link key={lk.to} to={lk.to} className="cx-btn cx-btn-sm cx-btn-yellow" style={{ padding: '10px 14px', fontSize: 11 }}>
                  {lk.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicePillarsBand;
