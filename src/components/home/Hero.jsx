import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, mono } from '../ui/primitives';
import { CasePreviewFrame, SeoGeoVisual, AutomationFlowVisual, PaidAndCommerceVisual, BrandingCreativeVisual } from '../visuals/ArchitectureVisuals';
import { MARKET_OPTIONS, saveMarketPreference } from '../../utils/marketPreference';
import { AGENCY_CATEGORIES } from '../../data/serviceCatalog';
import { PROOF_FACTS } from '../../config/organization';

const HERO_VIEWS = [
  {
    id: 'web-ecommerce',
    tabLabel: 'Web & E-Com',
    type: 'websites',
    caption: 'Custom React, WordPress & Shopify stores engineered for speed and conversion',
    sites: [
      {
        id: 'glampinn',
        label: 'Glampinn · IN',
        to: '/case-studies/glampinn-valley',
        client: 'Glampinn Valley',
        domain: 'glampinnvalley.com',
        categoryTag: 'CUSTOM WEB · HOSPITALITY',
        highlightStat: 'Direct Booking UX',
        screenshotUrl: '/work/glampinn-valley-desktop.webp',
        mobileScreenshotUrl: '/work/glampinn-valley-mobile.webp',
        creditVerified: true,
      },
      {
        id: 'lady-fauzia',
        label: 'Lady Fauzia · Shopify',
        to: '/clients/lady-fauzia',
        client: 'Lady Fauzia Co.',
        domain: 'ladyfauzia.com',
        categoryTag: 'SHOPIFY STOREFRONT',
        highlightStat: 'Editorial E-Commerce',
        screenshotUrl: '/work/lady-fauzia-desktop.webp',
        mobileScreenshotUrl: '/work/lady-fauzia-mobile.webp',
        creditVerified: true,
      },
      {
        id: 'gorerabell',
        label: 'Gore-Rabell · US',
        to: '/case-studies/gore-rabell',
        client: 'Gore-Rabell Real Estate',
        domain: 'gore-rabell.com',
        categoryTag: 'REAL ESTATE · FLORIDA',
        highlightStat: 'MLS Search Portal',
        screenshotUrl: '/work/gore-rabell-desktop.webp',
        mobileScreenshotUrl: '/work/gore-rabell-mobile.webp',
        creditVerified: true,
      },
    ],
  },
  {
    id: 'seo-organic',
    tabLabel: 'SEO & GEO',
    type: 'visual',
    Visual: SeoGeoVisual,
    linkTo: '/services/search-engine-optimization',
    linkLabel: 'Explore SEO & AI Visibility →',
    metaLine: 'Technical SEO · Local Maps · International Hreflang · GEO',
    caption: 'Rank higher across Google Search, Map Pack, and AI assistants',
  },
  {
    id: 'digital-marketing',
    tabLabel: 'Paid & Social',
    type: 'visual',
    Visual: PaidAndCommerceVisual,
    linkTo: '/services/google-ads-ppc',
    linkLabel: 'Explore Paid & Social Growth →',
    metaLine: 'Google Ads · Meta Ads · Social Marketing · Conversion CRO',
    caption: 'Turn search and social clicks into tracked sales conversations',
  },
  {
    id: 'branding-creative',
    tabLabel: 'Brand & Design',
    type: 'visual',
    Visual: BrandingCreativeVisual,
    linkTo: '/services/brand-identity',
    linkLabel: 'Explore Branding & Creative →',
    metaLine: 'Brand Identity · Logos · Packaging · Photography · UI/UX',
    caption: 'Cohesive brand identities, campaign visuals, and product photography',
  },
  {
    id: 'ai-automation',
    tabLabel: 'AI & CRM',
    type: 'visual',
    Visual: AutomationFlowVisual,
    linkTo: '/services/workflow-automations',
    linkLabel: 'Explore AI & CRM Workflows →',
    metaLine: 'n8n · WhatsApp API · HubSpot/Zoho · AI Qualification Bots',
    caption: 'Respond in seconds and route qualified leads straight into your CRM',
  },
];

const Hero = () => {
  const [viewId, setViewId] = useState('web-ecommerce');
  const [siteIdx, setSiteIdx] = useState(0);
  const activeView = HERO_VIEWS.find((v) => v.id === viewId) || HERO_VIEWS[0];
  const activeSite = activeView.sites ? (activeView.sites[siteIdx] || activeView.sites[0]) : null;
  const ActiveVisual = activeView.Visual;

  return (
    <section id="top" data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC', position: 'relative', overflow: 'hidden' }}>
      <div className="cx-wrap" style={{ paddingTop: 'clamp(24px, 3vw, 40px)', paddingBottom: 'clamp(32px, 3.8vw, 50px)' }}>
        <div className="cx-split-hero">
          {/* LEFT: Full-Service Agency Positioning + 5 Discipline Entry Doors */}
          <div>
            <div style={mono({ fontSize: 11.5, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 9, color: 'rgba(244,242,236,.9)', marginBottom: 14 })}>
              {`Full-Service Digital Growth Agency · Est. ${PROOF_FACTS.foundingYear}`}
            </div>

            <h1 className="cx-display cx-h1" style={{ margin: '0 0 16px', fontSize: 'clamp(30px, 3.9vw, 54px)', lineHeight: .97 }}>
              <span style={{ display: 'block' }}>Full-Service Digital</span>
              <span style={{ display: 'block', color: '#FFD84D', fontStyle: 'italic' }}>Growth Partner</span>
              <span style={{ display: 'block' }}>That Scales Revenue.</span>
            </h1>

            <p style={{ margin: '0 0 18px', maxWidth: 560, fontSize: 16.5, lineHeight: 1.58, color: 'rgba(244,242,236,.94)', textWrap: 'pretty' }}>
              Websites &amp; e-commerce, technical &amp; local SEO, performance ads, branding &amp; creative, and AI CRM automation — unified under one senior team for businesses in India, the US, UK, Canada, and UAE.
            </p>

            {/* Immediate 5-Category Discovery Strip (clean inline editorial links) */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 14px', marginBottom: 22, paddingTop: 12, borderTop: '1px solid rgba(244,242,236,.22)' }}>
              {AGENCY_CATEGORIES.map((cat, idx) => (
                <React.Fragment key={cat.id}>
                  <Link
                    to={`/services#${cat.id}`}
                    style={mono({
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: '#FFD84D',
                      textDecoration: 'none',
                      padding: '4px 0',
                      borderBottom: '1px solid rgba(255,216,77,.42)',
                    })}
                  >
                    {cat.shortTitle}
                  </Link>
                  {idx < AGENCY_CATEGORIES.length - 1 && (
                    <span aria-hidden="true" style={{ color: 'rgba(244,242,236,.35)', fontSize: 12 }}>·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
              <Link to="/contact#audit-form" data-track-location="hero_scope_cta" className="cx-btn cx-btn-yellow" style={{ padding: '14px 22px', fontSize: 12.5 }}>
                Get Free Growth Audit →
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="hero_calendly" className="cx-btn cx-btn-outline-cream" style={{ padding: '14px 20px', fontSize: 12.5 }}>
                Book 30-Min Call
              </a>
              <Link to="/case-studies" style={mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 4, padding: '10px 4px' })}>
                Explore Work →
              </Link>
            </div>

            {/* Quiet inline market hub links */}
            <nav aria-label="Choose market hub" style={{ display: 'flex', gap: '8px 14px', flexWrap: 'wrap', alignItems: 'center', borderTop: '1px solid rgba(244,242,236,.22)', paddingTop: 12 }}>
              <span style={mono({ fontSize: 11, fontWeight: 600, color: 'rgba(244,242,236,.82)', marginRight: 2 })}>Markets:</span>
              {MARKET_OPTIONS.map((m) => (
                <Link
                  key={m.code}
                  to={m.path}
                  onClick={() => saveMarketPreference(m.code)}
                  style={mono({
                    fontSize: 11.5,
                    fontWeight: m.code === 'global' ? 700 : 500,
                    padding: '4px 0',
                    textDecoration: 'none',
                    borderBottom: m.code === 'global' ? '2px solid #FFD84D' : '1px solid transparent',
                    color: m.code === 'global' ? '#FFD84D' : 'rgba(244,242,236,.9)',
                  })}
                >
                  {m.shortLabel}
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT: 5-Discipline Interactive Agency Console */}
          <div>
            <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'center' }}>
              <div className="cx-tab-bar" role="tablist" aria-label="Explore Creativals 5 agency service capabilities">
                {HERO_VIEWS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={viewId === v.id}
                    onClick={() => setViewId(v.id)}
                    className={`cx-tab-btn${viewId === v.id ? ' is-active' : ''}`}
                    style={{ padding: '7px 11px', fontSize: 11 }}
                  >
                    {v.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            {activeView.type === 'websites' && activeSite ? (
              <div className="cx-device-frame" style={{ padding: 12 }}>
                <CasePreviewFrame
                  screenshotUrl={activeSite.screenshotUrl}
                  mobileScreenshotUrl={activeSite.mobileScreenshotUrl}
                  domain={activeSite.domain}
                  creditVerified={activeSite.creditVerified}
                  eager
                  clientName={activeSite.client}
                  categoryTag={activeSite.categoryTag}
                  highlightStat={activeSite.highlightStat}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {activeView.sites.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSiteIdx(idx)}
                        style={mono({
                          fontSize: 11,
                          fontWeight: 600,
                          padding: '6px 10px',
                          borderRadius: 4,
                          border: siteIdx === idx ? '1px solid #FFD84D' : '1px solid rgba(244,242,236,.28)',
                          background: siteIdx === idx ? '#FFD84D' : 'rgba(244,242,236,.08)',
                          color: siteIdx === idx ? '#17151A' : '#F4F2EC',
                          cursor: 'pointer',
                        })}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <Link to={activeSite.to} style={mono({ fontSize: 11.5, fontWeight: 700, color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                    View Case Study ↗
                  </Link>
                </div>
              </div>
            ) : ActiveVisual ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <ActiveVisual />
                <div data-surface="dark" style={{ background: '#17151A', border: '1.5px solid rgba(244,242,236,.22)', borderRadius: 8, padding: '11px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={mono({ fontSize: 11, color: '#F4F2EC' })}>{activeView.metaLine}</span>
                  <Link to={activeView.linkTo} style={mono({ fontSize: 11.5, fontWeight: 700, color: '#FFD84D', textDecoration: 'underline' })}>
                    {activeView.linkLabel}
                  </Link>
                </div>
              </div>
            ) : null}

            <div style={mono({ fontSize: 11, letterSpacing: '.03em', textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.9)' })}>
              {activeView.caption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
