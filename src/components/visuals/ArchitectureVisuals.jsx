import React from 'react';
import { mono } from '../ui/primitives';

/** Reusable platform badge strip using real normalized files inside public/logos/ */
const TECH_LOGOS = [
  { src: '/logos/shopify.png', name: 'Shopify' },
  { src: '/logos/wordpress.png', name: 'WordPress' },
  { src: '/logos/google-ads.png', name: 'Google Ads' },
  { src: '/logos/google-analytics.png', name: 'GA4' },
  { src: '/logos/meta-ads.png', name: 'Meta Ads' },
  { src: '/logos/n8n.png', name: 'n8n' },
  { src: '/logos/whatsapp.png', name: 'WhatsApp API' },
  { src: '/logos/zapier.png', name: 'Zapier' },
  { src: '/logos/google-business.png', name: 'Google Business' },
  { src: '/logos/stripe.png', name: 'Stripe' },
  { src: '/logos/mailchimp.png', name: 'Mailchimp' },
  { src: '/logos/notion.png', name: 'Notion' },
];

export function PlatformLogoStrip({ heading = 'Integrated Production Stack', items = TECH_LOGOS }) {
  return (
    <div>
      {heading && (
        <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.15em', textTransform: 'uppercase', color: 'rgba(23,21,26,.65)', marginBottom: 16 })}>
          {heading}
        </div>
      )}
      <div className="cx-logostrip">
        {items.map((item) => (
          <div key={item.name} className="cx-logo-chip">
            <img
              src={item.src}
              alt={`${item.name} integration`}
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              style={{ width: 20, height: 20, objectFit: 'contain', display: 'block' }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 1. Custom Web & Multi-Device Speed Architecture Visual */
export function WebDeviceMockup({ compact = false }) {
  return (
    <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, border: '2px solid #17151A', overflow: 'hidden', padding: compact ? 14 : 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(244,242,236,.15)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#FF5F57' }} />
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#FFD84D' }} />
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#3DDC84' }} />
        </div>
        <span style={mono({ fontSize: 10, letterSpacing: '.1em', color: 'rgba(244,242,236,.7)' })}>
          ARCHITECTURE PREVIEW · REACT / WP / SHOPIFY
        </span>
      </div>
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="Multi-device website speed and conversion architecture schematic" style={{ display: 'block' }}>
        {/* Desktop Browser Wireframe */}
        <rect x="6" y="8" width="320" height="202" rx="10" fill="#221F28" stroke="rgba(244,242,236,.28)" strokeWidth="1.5" />
        <rect x="18" y="22" width="170" height="14" rx="4" fill="#FFD84D" />
        <rect x="18" y="44" width="196" height="24" rx="4" fill="#F4F2EC" />
        <rect x="18" y="76" width="145" height="9" rx="3" fill="rgba(244,242,236,.45)" />
        <rect x="18" y="92" width="128" height="9" rx="3" fill="rgba(244,242,236,.35)" />
        <rect x="18" y="114" width="104" height="26" rx="13" fill="#4F46E5" stroke="#FFD84D" strokeWidth="1.5" />
        <text x="70" y="131" textAnchor="middle" fill="#F4F2EC" fontSize="9.5" fontFamily="monospace" fontWeight="700">BOOK DEMO →</text>
        {/* Speed + CWV Box inside desktop */}
        <rect x="224" y="22" width="88" height="118" rx="8" fill="#17151A" stroke="#3DDC84" strokeWidth="1.5" />
        <text x="268" y="44" textAnchor="middle" fill="#3DDC84" fontSize="18" fontFamily="sans-serif" fontWeight="900">98</text>
        <text x="268" y="57" textAnchor="middle" fill="#F4F2EC" fontSize="8" fontFamily="monospace">MOBILE PSI</text>
        <line x1="234" y1="68" x2="302" y2="68" stroke="rgba(244,242,236,.18)" />
        <text x="268" y="84" textAnchor="middle" fill="#FFD84D" fontSize="12" fontFamily="sans-serif" fontWeight="800">&lt;1.4s</text>
        <text x="268" y="96" textAnchor="middle" fill="rgba(244,242,236,.7)" fontSize="7.5" fontFamily="monospace">LCP TARGET</text>
        <text x="268" y="116" textAnchor="middle" fill="#3DDC84" fontSize="11" fontFamily="sans-serif" fontWeight="800">0.00</text>
        <text x="268" y="128" textAnchor="middle" fill="rgba(244,242,236,.7)" fontSize="7.5" fontFamily="monospace">CLS SHIFT</text>
        {/* Bottom bento blocks */}
        <rect x="18" y="152" width="90" height="44" rx="6" fill="rgba(244,242,236,.08)" stroke="rgba(244,242,236,.18)" />
        <rect x="118" y="152" width="94" height="44" rx="6" fill="rgba(244,242,236,.08)" stroke="rgba(244,242,236,.18)" />
        <rect x="222" y="152" width="90" height="44" rx="6" fill="rgba(79,70,229,.35)" stroke="#4F46E5" />
        <text x="63" y="178" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">SCHEMA OK</text>
        <text x="165" y="178" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">SSR/PRERENDER</text>
        <text x="267" y="178" textAnchor="middle" fill="#FFD84D" fontSize="8.5" fontFamily="monospace">CRM HOOKED</text>
        {/* Overlapping Mobile Device Frame */}
        <rect x="342" y="24" width="108" height="186" rx="14" fill="#F4F2EC" stroke="#FFD84D" strokeWidth="2.5" />
        <rect x="378" y="32" width="36" height="4" rx="2" fill="#17151A" />
        <rect x="352" y="46" width="88" height="42" rx="6" fill="#4F46E5" />
        <text x="396" y="65" textAnchor="middle" fill="#FFD84D" fontSize="8" fontFamily="monospace" fontWeight="700">MOBILE FIRST</text>
        <text x="396" y="79" textAnchor="middle" fill="#F4F2EC" fontSize="9.5" fontFamily="sans-serif" fontWeight="800">0px OVERFLOW</text>
        <rect x="352" y="96" width="88" height="22" rx="11" fill="#FFD84D" />
        <text x="396" y="110" textAnchor="middle" fill="#17151A" fontSize="8" fontFamily="monospace" fontWeight="700">2-STEP AUDIT</text>
        <rect x="352" y="126" width="88" height="32" rx="6" fill="#FFFFFF" stroke="#17151A" strokeWidth="1" />
        <text x="396" y="146" textAnchor="middle" fill="#17151A" fontSize="8" fontFamily="monospace">GA4 KEY EVENT</text>
        <rect x="352" y="164" width="88" height="32" rx="6" fill="#17151A" />
        <text x="396" y="184" textAnchor="middle" fill="#3DDC84" fontSize="8" fontFamily="monospace">INSTANT CALENDLY</text>
      </svg>
    </div>
  );
}

/** 2. SEO + AI Search (ChatGPT / Perplexity / Google AIO) Visibility Visual */
export function SeoGeoVisual() {
  return (
    <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, border: '2px solid #17151A', padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(244,242,236,.15)' }}>
        <span style={mono({ fontSize: 10, letterSpacing: '.1em', color: '#FFD84D' })}>DUAL-SURFACE VISIBILITY · GOOGLE + AI SEARCH</span>
        <span style={mono({ fontSize: 10, color: '#3DDC84' })}>TELEMETRY READY</span>
      </div>
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="Technical SEO and Generative AI Search entity citation diagram" style={{ display: 'block' }}>
        {/* Left Node: Technical Foundation */}
        <rect x="10" y="20" width="136" height="178" rx="10" fill="#221F28" stroke="rgba(244,242,236,.3)" strokeWidth="1.5" />
        <text x="78" y="42" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">01 TECHNICAL BASE</text>
        <rect x="22" y="54" width="112" height="26" rx="5" fill="rgba(79,70,229,.45)" />
        <text x="78" y="71" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">CLEAN CANONICALS</text>
        <rect x="22" y="88" width="112" height="26" rx="5" fill="rgba(79,70,229,.45)" />
        <text x="78" y="105" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">JSON-LD + LLMS.TXT</text>
        <rect x="22" y="122" width="112" height="26" rx="5" fill="rgba(79,70,229,.45)" />
        <text x="78" y="139" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">DISAVOW + HREFLANG</text>
        <rect x="22" y="156" width="112" height="26" rx="5" fill="rgba(61,220,132,.2)" stroke="#3DDC84" />
        <text x="78" y="173" textAnchor="middle" fill="#3DDC84" fontSize="8.5" fontFamily="monospace">GSC + BING + CWV</text>

        {/* Arrows */}
        <line x1="146" y1="80" x2="176" y2="80" stroke="#FFD84D" strokeWidth="2" />
        <line x1="146" y1="140" x2="176" y2="140" stroke="#FFD84D" strokeWidth="2" />

        {/* Center Node: Entity Consensus & Content Clusters */}
        <rect x="176" y="34" width="128" height="150" rx="10" fill="#4F46E5" stroke="#FFD84D" strokeWidth="2" />
        <text x="240" y="56" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">02 AUTHORITY</text>
        <text x="240" y="80" textAnchor="middle" fill="#F4F2EC" fontSize="10" fontFamily="sans-serif" fontWeight="800">BOFU Clusters</text>
        <text x="240" y="102" textAnchor="middle" fill="#F4F2EC" fontSize="10" fontFamily="sans-serif" fontWeight="800">Verified NAP</text>
        <text x="240" y="124" textAnchor="middle" fill="#F4F2EC" fontSize="10" fontFamily="sans-serif" fontWeight="800">Clutch / Reviews</text>
        <text x="240" y="146" textAnchor="middle" fill="#F4F2EC" fontSize="10" fontFamily="sans-serif" fontWeight="800">Original Studies</text>
        <text x="240" y="170" textAnchor="middle" fill="#FFD84D" fontSize="8" fontFamily="monospace">→ HIGH INTENT SQLs</text>

        {/* Arrows Right */}
        <line x1="304" y1="68" x2="332" y2="54" stroke="#3DDC84" strokeWidth="2" />
        <line x1="304" y1="110" x2="332" y2="110" stroke="#3DDC84" strokeWidth="2" />
        <line x1="304" y1="152" x2="332" y2="166" stroke="#3DDC84" strokeWidth="2" />

        {/* Right Surfaces */}
        <rect x="332" y="24" width="118" height="48" rx="8" fill="#F4F2EC" />
        <text x="391" y="45" textAnchor="middle" fill="#17151A" fontSize="10" fontFamily="sans-serif" fontWeight="900">GOOGLE SEARCH</text>
        <text x="391" y="60" textAnchor="middle" fill="#4F46E5" fontSize="8.5" fontFamily="monospace">Page-1 + Maps 3-Pack</text>

        <rect x="332" y="84" width="118" height="48" rx="8" fill="#FFD84D" />
        <text x="391" y="105" textAnchor="middle" fill="#17151A" fontSize="10" fontFamily="sans-serif" fontWeight="900">AI OVERVIEWS</text>
        <text x="391" y="120" textAnchor="middle" fill="#17151A" fontSize="8.5" fontFamily="monospace">Structured Citations</text>

        <rect x="332" y="144" width="118" height="48" rx="8" fill="#221F28" stroke="#3DDC84" strokeWidth="1.5" />
        <text x="391" y="165" textAnchor="middle" fill="#3DDC84" fontSize="10" fontFamily="sans-serif" fontWeight="900">CHATGPT / PERPLEXITY</text>
        <text x="391" y="180" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="monospace">Brand Entity Mentions</text>
      </svg>
    </div>
  );
}

/** 3. AI, n8n, WhatsApp & CRM Automation Node Workflow Visual */
export function AutomationFlowVisual() {
  return (
    <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, border: '2px solid #17151A', padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(244,242,236,.15)' }}>
        <span style={mono({ fontSize: 10, letterSpacing: '.1em', color: '#3DDC84' })}>WORKFLOW ORCHESTRATION · WEBHOOK -&gt; AI -&gt; CRM</span>
        <span style={mono({ fontSize: 10, color: '#FFD84D' })}>&lt;60S SPEED-TO-LEAD</span>
      </div>
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="Automated lead qualification pipeline connecting web form, AI agent, WhatsApp API, and CRM" style={{ display: 'block' }}>
        <rect x="12" y="34" width="96" height="62" rx="8" fill="#221F28" stroke="#FFD84D" strokeWidth="1.5" />
        <text x="60" y="60" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">LEAD TRIGGER</text>
        <text x="60" y="77" textAnchor="middle" fill="#F4F2EC" fontSize="9" fontFamily="sans-serif">Form / Ads / UTM</text>

        <line x1="108" y1="65" x2="132" y2="65" stroke="#FFD84D" strokeWidth="2" />

        <rect x="132" y="34" width="102" height="62" rx="8" fill="#4F46E5" stroke="#F4F2EC" strokeWidth="1.5" />
        <text x="183" y="60" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">N8N / MAKE</text>
        <text x="183" y="77" textAnchor="middle" fill="#F4F2EC" fontSize="9" fontFamily="sans-serif">AI Qualify + Route</text>

        <line x1="234" y1="65" x2="258" y2="65" stroke="#3DDC84" strokeWidth="2" />

        <rect x="258" y="20" width="190" height="44" rx="8" fill="#F4F2EC" />
        <text x="353" y="40" textAnchor="middle" fill="#17151A" fontSize="9.5" fontFamily="sans-serif" fontWeight="900">HUBSPOT / ZOHO / GHL CRM</text>
        <text x="353" y="53" textAnchor="middle" fill="#4F46E5" fontSize="8" fontFamily="monospace">Deal Created + Attribution Saved</text>

        <rect x="258" y="74" width="190" height="44" rx="8" fill="#221F28" stroke="#3DDC84" strokeWidth="1.5" />
        <text x="353" y="94" textAnchor="middle" fill="#3DDC84" fontSize="9.5" fontFamily="sans-serif" fontWeight="900">WHATSAPP &amp; EMAIL REPLY</text>
        <text x="353" y="107" textAnchor="middle" fill="#F4F2EC" fontSize="8" fontFamily="monospace">24/7 Instant Qualification</text>

        <line x1="183" y1="96" x2="183" y2="144" stroke="#FFD84D" strokeWidth="2" />
        <rect x="44" y="144" width="372" height="54" rx="10" fill="#FFD84D" />
        <text x="230" y="167" textAnchor="middle" fill="#17151A" fontSize="10.5" fontFamily="sans-serif" fontWeight="900">CALENDLY AUTO-BOOKING + FOUNDER SLACK/WA ALERT</text>
        <text x="230" y="183" textAnchor="middle" fill="#17151A" fontSize="8.5" fontFamily="monospace">ZERO SILENT LEAD LOSS ACROSS INDIA, US &amp; UAE DESKS</text>
      </svg>
    </div>
  );
}

/** 4. Paid Search & Shopify Conversion Funnel Visual */
export function PaidAndCommerceVisual() {
  return (
    <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, border: '2px solid #17151A', padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid rgba(244,242,236,.15)' }}>
        <span style={mono({ fontSize: 10, letterSpacing: '.1em', color: '#FFD84D' })}>SHOPIFY PDP + PAID SEARCH CONVERSION LOOP</span>
        <span style={mono({ fontSize: 10, color: '#3DDC84' })}>CRO ENGINEERED</span>
      </div>
      <svg viewBox="0 0 460 220" width="100%" role="img" aria-label="Paid acquisition to Shopify product page conversion optimization visual" style={{ display: 'block' }}>
        <rect x="14" y="20" width="194" height="178" rx="10" fill="#F4F2EC" stroke="#FFD84D" strokeWidth="2" />
        <rect x="26" y="34" width="84" height="84" rx="6" fill="#4F46E5" />
        <text x="68" y="80" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">PDP HERO</text>
        <rect x="118" y="34" width="76" height="14" rx="3" fill="#17151A" />
        <rect x="118" y="54" width="58" height="10" rx="3" fill="#4F46E5" />
        <rect x="118" y="72" width="76" height="22" rx="11" fill="#FFD84D" />
        <text x="156" y="86" textAnchor="middle" fill="#17151A" fontSize="8" fontFamily="monospace" fontWeight="700">ADD TO BAG</text>
        <rect x="26" y="128" width="168" height="26" rx="5" fill="#FFF8E0" stroke="#17151A" />
        <text x="110" y="145" textAnchor="middle" fill="#17151A" fontSize="8" fontFamily="monospace">TRUST + SHIPPING + 1-TAP CHECKOUT</text>
        <rect x="26" y="162" width="168" height="22" rx="5" fill="#17151A" />
        <text x="110" y="177" textAnchor="middle" fill="#3DDC84" fontSize="8" fontFamily="monospace">MOBILE CHECKOUT OPTIMIZED</text>

        <rect x="234" y="20" width="212" height="52" rx="8" fill="#221F28" stroke="rgba(244,242,236,.3)" />
        <text x="340" y="42" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">HIGH-INTENT SEARCH &amp; SHOPPING</text>
        <text x="340" y="58" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="sans-serif">Negative shields + SKAG / PMax control</text>

        <rect x="234" y="84" width="212" height="52" rx="8" fill="#4F46E5" />
        <text x="340" y="106" textAnchor="middle" fill="#FFD84D" fontSize="9.5" fontFamily="monospace" fontWeight="700">MESSAGE MATCH LANDING PAGES</text>
        <text x="340" y="122" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="sans-serif">Higher Quality Score + Lower CPC</text>

        <rect x="234" y="148" width="212" height="50" rx="8" fill="#221F28" stroke="#3DDC84" strokeWidth="1.5" />
        <text x="340" y="170" textAnchor="middle" fill="#3DDC84" fontSize="9.5" fontFamily="monospace" fontWeight="700">KLAVIYO + WHATSAPP RETENTION</text>
        <text x="340" y="185" textAnchor="middle" fill="#F4F2EC" fontSize="8.5" fontFamily="sans-serif">Abandoned cart + repeat LTV recovery</text>
      </svg>
    </div>
  );
}

/** 5. Portfolio / Case Visual Slot (real desktop + optional overlapping mobile device frame) */
export function CasePreviewFrame({
  screenshotUrl = null,
  mobileScreenshotUrl = null,
  domain = null,
  creditVerified = false,
  eager = false,
  clientName,
  categoryTag,
  highlightStat,
}) {
  if (screenshotUrl) {
    return (
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', border: '2px solid #17151A', background: '#17151A', aspectRatio: '16 / 10' }}>
        {/* Compact browser toolbar */}
        <div style={{ height: 24, background: '#221F28', borderBottom: '1px solid rgba(244,242,236,.16)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF5F57' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FFD84D' }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3DDC84' }} />
            {domain && (
              <span style={mono({ fontSize: 9, color: 'rgba(244,242,236,.78)', marginLeft: 4, letterSpacing: '.04em' })}>
                {domain}
              </span>
            )}
          </div>
          <span style={mono({ fontSize: 8.5, fontWeight: 700, color: creditVerified ? '#3DDC84' : '#FFD84D', letterSpacing: '.06em' })}>
            {creditVerified ? 'CREATIVALS CREDIT' : 'LIVE SITE'}
          </span>
        </div>
        <img
          src={screenshotUrl}
          alt={`${clientName} website design and development desktop screenshot by Creativals`}
          width={640}
          height={400}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          style={{ width: '100%', height: 'calc(100% - 24px)', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
        />
        {mobileScreenshotUrl && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              width: '21%',
              aspectRatio: '9 / 17',
              borderRadius: 8,
              border: '2px solid #FFD84D',
              background: '#17151A',
              overflow: 'hidden',
              boxShadow: '0 6px 18px rgba(0,0,0,.45)',
            }}
          >
            <img
              src={mobileScreenshotUrl}
              alt=""
              width={160}
              height={320}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ borderRadius: 12, overflow: 'hidden', border: '2px solid rgba(23,21,26,.28)', background: '#F4F2EC', color: '#17151A', padding: '16px 18px', aspectRatio: '16 / 10', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <span style={mono({ fontSize: 9.5, fontWeight: 700, letterSpacing: '.08em', background: '#17151A', color: '#FFD84D', padding: '3px 8px', borderRadius: 999 })}>
          {categoryTag}
        </span>
        <span style={mono({ fontSize: 9, letterSpacing: '.06em', color: '#4F46E5', fontWeight: 700 })}>
          CAMPAIGN ARCHIVE
        </span>
      </div>
      <div>
        <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: '-0.02em', color: '#4F46E5', lineHeight: 1.05 }}>{highlightStat}</div>
        <div style={{ fontWeight: 800, fontSize: 15, marginTop: 4 }}>{clientName}</div>
      </div>
      <div style={mono({ fontSize: 9.5, color: 'rgba(23,21,26,.65)', borderTop: '1px solid rgba(23,21,26,.15)', paddingTop: 7 })}>
        {domain ? `${domain} · Campaign Scope` : 'Verified Acquisition / Growth Campaign'}
      </div>
    </div>
  );
}

/** 6. Reusable Portfolio Showcase Grid for Services, Industries, Regional Hubs & Work */
export function FeaturedProjectGrid({ items = [], dark = false, columns = 3 }) {
  if (!items || items.length === 0) return null;
  const gridCls = columns === 2 ? 'cx-bento-2' : 'cx-grid3';
  return (
    <div className={gridCls} style={{ gap: 22 }}>
      {items.map((item) => (
        <article
          key={item.slug || item.client}
          style={{
            background: dark ? '#221F28' : '#FFFFFF',
            color: dark ? '#F4F2EC' : '#17151A',
            border: `2px solid ${dark ? 'rgba(244,242,236,.24)' : '#17151A'}`,
            borderRadius: 16,
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            boxSizing: 'border-box',
          }}
        >
          <CasePreviewFrame
            screenshotUrl={item.desktopImg || item.screenshotUrl}
            mobileScreenshotUrl={item.mobileImg || item.mobileScreenshotUrl}
            domain={item.domain}
            creditVerified={Boolean(item.creditVerified)}
            clientName={item.client}
            categoryTag={(item.industry || 'CLIENT BUILD').toUpperCase()}
            highlightStat={item.domain || item.country || 'VERIFIED'}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={mono({ fontSize: 10, fontWeight: 700, color: dark ? '#FFD84D' : '#4F46E5', textTransform: 'uppercase' })}>
              {item.industry}
            </span>
            <span style={mono({ fontSize: 10, opacity: .74, textTransform: 'uppercase' })}>
              {item.country}
            </span>
          </div>
          <h3 style={{ margin: 0, fontWeight: 900, fontSize: 19, letterSpacing: '-0.015em' }}>{item.client}</h3>
          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: dark ? 'rgba(244,242,236,.8)' : 'rgba(23,21,26,.76)', flex: 1 }}>
            {item.headline || item.summary}
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 4 }}>
            {item.casePath ? (
              <a href={item.casePath} style={mono({ fontSize: 11, fontWeight: 700, color: dark ? '#FFD84D' : '#4F46E5', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                Inspect Case Study →
              </a>
            ) : item.url ? (
              <a href={item.url} target="_blank" rel="noreferrer" style={mono({ fontSize: 11, fontWeight: 700, color: dark ? '#FFD84D' : '#4F46E5', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                {`Visit ${item.domain} →`}
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
