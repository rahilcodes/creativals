import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SecNum, mono } from '../ui/primitives';
import {
  CasePreviewFrame,
  SeoGeoVisual,
  PaidAndCommerceVisual,
  BrandingCreativeVisual,
  AutomationFlowVisual,
} from '../visuals/ArchitectureVisuals';
import { AGENCY_CATEGORIES } from '../../data/serviceCatalog';
import { PROOF_FACTS } from '../../config/organization';

const CATEGORY_VISUALS = {
  'web-ecommerce': null,
  'seo-organic': SeoGeoVisual,
  'digital-marketing': PaidAndCommerceVisual,
  'branding-creative': BrandingCreativeVisual,
  'ai-automation': AutomationFlowVisual,
};

const PRIORITY_HIGHLIGHTS = [
  { slug: 'custom-websites', cat: 'Web & E-Commerce', title: 'Custom Websites & Maintenance', desc: 'Fast business sites, custom WordPress, and web apps built for mobile conversion and Day-1 code ownership.', anchor: 'Scoped projects · India plans from ₹25,000/mo' },
  { slug: 'search-engine-optimization', cat: 'SEO & Organic', title: 'Technical, Local & AI Search (GEO)', desc: 'Core Web Vitals hygiene, Google Business Profile visibility, international hubs, and AI search citation readiness.', anchor: 'Weekly execution & GSC tracking' },
  { slug: 'google-ads-ppc', cat: 'Paid Marketing', title: 'Google Ads, Meta Ads & CRO', desc: 'High-intent campaigns paired with dedicated message-matched landing pages and conversion tracking.', anchor: 'Ad spend direct to your account' },
  { slug: 'shopify-development', cat: 'E-Commerce', title: 'Shopify & WooCommerce Stores', desc: 'Clean storefront engineering, mobile PDP checkout optimisation, and email/WhatsApp cart recovery.', anchor: 'Multi-currency INR/USD/GBP/AED ready' },
  { slug: 'brand-identity', cat: 'Branding & Creative', title: 'Brand Identity, Design & Video', desc: 'Cohesive logos, Figma UI/UX systems, social ad creatives, product photography, and packaging design.', anchor: 'Complete source & vector files' },
  { slug: 'workflow-automations', cat: 'AI & Systems', title: 'WhatsApp, CRM & n8n Automation', desc: 'Instant auto-qualification over WhatsApp API connected into HubSpot, Zoho, or GoHighLevel pipelines.', anchor: '24/7 response workflow setup' },
];

const ServicePillarsBand = () => {
  const [activeId, setActiveId] = useState(AGENCY_CATEGORIES[0].id);
  const active = AGENCY_CATEGORIES.find((c) => c.id === activeId) || AGENCY_CATEGORIES[0];
  const VisualComp = CATEGORY_VISUALS[active.id];

  return (
    <section id="services" style={{ background: '#F4F2EC', color: '#17151A', borderBottom: '1.5px solid rgba(23,21,26,.16)' }}>
      <div className="cx-wrap cx-section">
        <SecNum n="02" label="Full-service capabilities" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 30 }}>
          <div>
            <h2 className="cx-display cx-h2" style={{ margin: '0 0 12px' }}>
              Five core disciplines.<br />
              <span style={{ color: 'var(--indigo)' }}>One connected growth system.</span>
            </h2>
            <p className="cx-lead" style={{ maxWidth: 640 }}>
              Every website, search strategy, advertising campaign, brand system, and automation pipeline reinforces the others — eliminating handoff gaps across vendors.
            </p>
          </div>
          <Link to="/services" className="cx-btn cx-btn-ink cx-btn-sm">
            {`Explore All ${PROOF_FACTS.serviceCount} Services →`}
          </Link>
        </div>

        {/* Interactive 5-Category Selector + Detail Stage */}
        <div className="cx-grid-calc" style={{ gap: 24, alignItems: 'stretch', marginBottom: 52 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {AGENCY_CATEGORIES.map((c) => {
              const isSelected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  aria-pressed={isSelected}
                  style={{
                    textAlign: 'left',
                    padding: '15px 18px',
                    borderRadius: 8,
                    border: '1.5px solid #17151A',
                    borderLeftWidth: isSelected ? 5 : 1.5,
                    borderLeftColor: isSelected ? '#FFD84D' : '#17151A',
                    background: isSelected ? '#17151A' : '#FFFFFF',
                    color: isSelected ? '#F4F2EC' : '#17151A',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    minHeight: 44,
                    transition: 'background .15s ease-out, color .15s ease-out',
                  }}
                >
                  <div>
                    <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: isSelected ? '#FFD84D' : 'var(--indigo)', marginBottom: 3 })}>
                      {`${c.num} · ${c.services.length} Services`}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 16.5 }}>{c.title}</div>
                  </div>
                  <span aria-hidden="true" style={mono({ fontSize: 16, fontWeight: 700, color: isSelected ? '#FFD84D' : '#17151A' })}>→</span>
                </button>
              );
            })}
          </div>

          <div className="cx-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'space-between' }}>
            <div>
              <div style={mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 6 })}>
                {`${active.num} · ${active.title}`}
              </div>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.58, color: 'var(--ink-muted)' }}>
                {active.summary}
              </p>

              {VisualComp ? (
                <VisualComp />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
                  {active.showcase.map((sc) => (
                    <CasePreviewFrame
                      key={sc.slug}
                      screenshotUrl={sc.desktopImg}
                      mobileScreenshotUrl={sc.mobileImg}
                      domain={sc.domain}
                      creditVerified={sc.creditVerified}
                      eager
                      clientName={sc.client}
                      categoryTag={sc.industry.toUpperCase()}
                      highlightStat={sc.country}
                    />
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 4 }}>
              {active.services.slice(0, 5).map((srv) => (
                <Link key={srv.slug} to={`/services/${srv.slug}`} className="cx-btn cx-btn-sm cx-btn-yellow" style={{ padding: '10px 14px', fontSize: 11 }}>
                  {`${srv.title} →`}
                </Link>
              ))}
              <Link to={`/services#${active.id}`} className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '10px 14px', fontSize: 11 }}>
                All Category Services →
              </Link>
            </div>
          </div>
        </div>

        {/* Ruled Editorial Index — breaks up bordered card monotony */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 21, fontWeight: 900, letterSpacing: '-0.015em' }}>
            Priority Commercial Capabilities &amp; Transparent Starting Anchors
          </h3>
          <Link to="/pricing" style={mono({ fontSize: 11.5, fontWeight: 700, color: 'var(--indigo)', textDecoration: 'underline', textUnderlineOffset: 3 })}>
            Compare Engagement Tiers →
          </Link>
        </div>
        <div className="cx-grid3" style={{ gap: '0 34px' }}>
          {PRIORITY_HIGHLIGHTS.map((h) => (
            <Link
              key={h.slug}
              to={`/services/${h.slug}`}
              style={{
                borderTop: '1.5px solid #17151A',
                paddingTop: 18,
                paddingBottom: 24,
                color: '#17151A',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div>
                <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase', marginBottom: 6 })}>{h.cat}</div>
                <div style={{ fontWeight: 800, fontSize: 18, lineHeight: 1.25, marginBottom: 6 }}>{h.title}</div>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.58, color: 'var(--ink-muted)' }}>{h.desc}</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 10 }}>
                <span style={mono({ fontSize: 11, fontWeight: 600, color: 'rgba(23,21,26,.76)' })}>{h.anchor}</span>
                <span aria-hidden="true" style={mono({ fontSize: 13, fontWeight: 700, color: 'var(--indigo)' })}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicePillarsBand;
