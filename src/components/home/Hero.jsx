import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, Marquee, mono } from '../ui/primitives';
import {
  WebDeviceMockup,
  SeoGeoVisual,
  AutomationFlowVisual,
} from '../visuals/ArchitectureVisuals';

const CONSOLE_TABS = [
  { id: 'web', label: '01 · Web & Storefronts', caption: 'React / Shopify / Clean WordPress built for <1.5s LCP & conversion', View: WebDeviceMockup },
  { id: 'seo', label: '02 · SEO & AI Search', caption: 'Technical SEO, Maps 3-Pack & ChatGPT/Perplexity entity architecture', View: SeoGeoVisual },
  { id: 'ai', label: '03 · AI & CRM Ops', caption: 'Server-persisted forms, n8n routing, HubSpot/Zoho & WhatsApp workflows', View: AutomationFlowVisual },
];

const Hero = () => {
  const [tab, setTab] = useState('web');
  const activeTab = CONSOLE_TABS.find((t) => t.id === tab) || CONSOLE_TABS[0];
  const ActiveVisual = activeTab.View;

  return (
    <section id="top" style={{ background: '#4F46E5', color: '#F4F2EC', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div className="cx-wrap" style={{ width: '100%', boxSizing: 'border-box', paddingTop: 'clamp(28px, 3.8vw, 48px)', paddingBottom: 'clamp(34px, 4vw, 52px)' }}>
        <div className="cx-split-hero">
          {/* LEFT: Global Agency Value Proposition + Dual High-Intent CTAs */}
          <div>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.14em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(23,21,26,.28)', border: '1px solid rgba(244,242,236,.25)', borderRadius: 999, padding: '7px 14px', marginBottom: 22 })}>
              <span className="cx-dot" />
              Global Growth &amp; Web Engineering · India, US, UAE, CA &amp; AU
            </div>

            <h1 className="cx-display cx-h1" style={{ margin: '0 0 22px', fontSize: 'clamp(34px, 4.7vw, 66px)', lineHeight: .92 }}>
              <span style={{ display: 'block' }}>Revenue Websites,</span>
              <span style={{ display: 'block', color: '#FFD84D', fontStyle: 'italic' }}>Search &amp; AI</span>
              <span style={{ display: 'block' }}>
                <span style={{ marginRight: '0.24em' }}>Growth</span>
                <span style={{ position: 'relative', display: 'inline-block' }}>
                  Systems.
                  <svg viewBox="0 0 260 18" style={{ position: 'absolute', left: 0, bottom: -10, width: '100%' }} preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4,11 C 70,3 190,15 256,6" fill="none" stroke="#FFD84D" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                </span>
              </span>
            </h1>

            <p style={{ margin: '0 0 28px', maxWidth: 560, fontSize: 17.5, lineHeight: 1.58, color: 'rgba(244,242,236,.94)', textWrap: 'pretty' }}>
              Creativals engineers high-converting custom websites, technical SEO &amp; AI search visibility,
              paid acquisition, and 24/7 CRM/WhatsApp automation under one senior roof—turning visitors into tracked pipeline.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 26 }}>
              <Link to="/contact#audit-form" data-track-location="hero_scope_cta" className="cx-btn cx-btn-lg cx-btn-yellow" style={{ padding: '17px 26px', fontSize: 13 }}>
                Request Free Growth Audit →
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="hero_calendly" className="cx-btn cx-btn-lg cx-btn-outline-cream" style={{ padding: '16px 24px', fontSize: 13 }}>
                Book 30-Min Call
              </a>
              <Link to="/case-studies" style={mono({ fontSize: 11.5, letterSpacing: '.08em', color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 4, padding: '6px 4px' })}>
                VIEW CASE WORK →
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.24)', paddingTop: 18, maxWidth: 520 }}>
              {[
                { v: '192+', l: 'Brands Reconciled' },
                { v: '100+', l: 'Audited Web Builds' },
                { v: 'Est. 2019', l: 'Senior Pods' },
              ].map((s) => (
                <div key={s.l}>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: 1.05, color: '#FFD84D' }}>{s.v}</div>
                  <div style={mono({ fontSize: 10.5, letterSpacing: '.09em', opacity: .82, marginTop: 4, textTransform: 'uppercase' })}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Interactive 3-Tab Growth Architecture Console */}
          <div>
            <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
              <div className="cx-tab-bar" role="tablist" aria-label="Explore Creativals system pillars">
                {CONSOLE_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={`cx-tab-btn${tab === t.id ? ' is-active' : ''}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <ActiveVisual compact />
            <div style={mono({ fontSize: 10.5, letterSpacing: '.08em', textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.84)' })}>
              {activeTab.caption}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {[
                { label: 'Glampinn Valley', to: '/case-studies/glampinn-valley' },
                { label: 'CurlVee Labs', to: '/case-studies/curlvee' },
                { label: 'Shield AU', to: '/case-studies/shield-lock-and-key' },
                { label: 'Gore-Rabell US', to: '/case-studies/gore-rabell' },
              ].map((b) => (
                <Link
                  key={b.to}
                  to={b.to}
                  style={mono({
                    fontSize: 9.5,
                    fontWeight: 700,
                    letterSpacing: '.06em',
                    color: '#FFD84D',
                    background: 'rgba(23,21,26,.34)',
                    border: '1px solid rgba(255,216,77,.35)',
                    borderRadius: 999,
                    padding: '4px 10px',
                    textDecoration: 'none',
                  })}
                >
                  {`${b.label} ↗`}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Marquee */}
      <div style={{ background: '#17151A', color: '#F4F2EC', borderTop: '3px solid #17151A' }}>
        <Marquee speed={26} segStyle={{ fontWeight: 900, fontStretch: '118%', textTransform: 'uppercase', fontSize: 18, letterSpacing: '0em', padding: '14px 30px 14px 0' }}>
          <span>Custom React &amp; WordPress Engineering</span><span style={{ color: '#FFD84D' }}>✦</span>
          <span>Shopify CRO &amp; Speed</span><span style={{ color: '#FFD84D' }}>✦</span>
          <span>Technical SEO &amp; AI Search (GEO)</span><span style={{ color: '#FFD84D' }}>✦</span>
          <span>Google &amp; Meta Performance Ads</span><span style={{ color: '#FFD84D' }}>✦</span>
          <span>n8n · WhatsApp · CRM Automation</span><span style={{ color: '#FFD84D' }}>✦</span>
        </Marquee>
      </div>
    </section>
  );
};

export default Hero;
