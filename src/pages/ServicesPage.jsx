import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { Reveal, SecNum, WA_INDIA, mono } from '../components/ui/primitives';

/* Same slug/title mapping as the Navbar services mega-menu */
const SERVICE_COLS = [
  {
    n: '01',
    head: 'Marketing & Growth',
    sub: 'Paid Ads · SEO · WhatsApp · Email · Lead Gen',
    items: [
      { slug: 'paid-social-ads', title: 'Paid Social Ads', tag: ['POPULAR', 'yellow'] },
      { slug: 'google-ads-ppc', title: 'Google Ads & PPC' },
      { slug: 'search-engine-optimization', title: 'Search Engine Optimization' },
      { slug: 'local-maps-gbp', title: 'Local Maps & GBP', tag: ['HIGH ROI', 'indigo'] },
      { slug: 'social-media-management', title: 'Social Media Management' },
      { slug: 'email-marketing', title: 'Email Marketing' },
      { slug: 'whatsapp-sms-marketing', title: 'WhatsApp & SMS' },
      { slug: 'lead-generation-funnels', title: 'Lead Generation Funnels', tag: ['MOST USED', 'ink'] },
      { slug: 'conversion-optimization', title: 'Conversion Optimization' },
      { slug: 'influencer-partnerships', title: 'Influencer Partnerships' },
    ],
  },
  {
    n: '02',
    head: 'Development & Systems',
    sub: 'Websites · Apps · Automations · CRM · AI',
    items: [
      { slug: 'custom-websites', title: 'Custom Websites', tag: ['POPULAR', 'yellow'] },
      { slug: 'landing-pages', title: 'High-Converting Landings' },
      { slug: 'ecommerce-development', title: 'E-commerce Development' },
      { slug: 'wordpress-development', title: 'WordPress Development' },
      { slug: 'shopify-development', title: 'Shopify Development' },
      { slug: 'woocommerce-development', title: 'WooCommerce Development' },
      { slug: 'web-app-development', title: 'Web Application Development', tag: ['HIGH ROI', 'indigo'] },
      { slug: 'portal-development', title: 'Portal Development' },
      { slug: 'mobile-applications', title: 'Mobile Applications' },
      { slug: 'crm-management', title: 'CRM Management' },
      { slug: 'workflow-automations', title: 'Workflow Automations', tag: ['MOST USED', 'ink'] },
      { slug: 'api-integrations', title: 'API Integrations' },
      { slug: 'ai-chatbots', title: 'AI Chatbots' },
      { slug: 'hosting-server-ops', title: 'Hosting & Server Ops' },
    ],
  },
  {
    n: '03',
    head: 'Branding & Creative',
    sub: 'Identity · Video · Content · Design · Copy',
    items: [
      { slug: 'brand-identity', title: 'Brand Identity', tag: ['POPULAR', 'yellow'] },
      { slug: 'logo-design', title: 'Logo Design & Animation' },
      { slug: 'direct-response-video', title: 'Direct Response Video' },
      { slug: 'short-form-content', title: 'Short-Form Content', tag: ['HIGH ROI', 'indigo'] },
      { slug: 'social-media-graphics', title: 'Social Media Graphics' },
      { slug: 'ui-ux-design', title: 'UI / UX Interface Design' },
      { slug: 'copywriting-scripts', title: 'Copywriting & Scripts', tag: ['MOST USED', 'ink'] },
      { slug: 'photography', title: 'Photography' },
      { slug: 'pitch-decks', title: 'Pitch Decks' },
      { slug: 'print-packaging', title: 'Print & Packaging' },
    ],
  },
];

const SERVICES_FAQS = [
  {
    q: 'Do you build both websites and digital marketing campaigns under one roof?',
    a: 'Yes. Across 34 growth systems we combine custom React, WordPress (300+ client builds), Shopify, and WooCommerce engineering with technical SEO, Google Ads, Paid Social, and WhatsApp/CRM automation so traffic never lands on slow or disconnected pages.',
  },
  {
    q: 'Do you serve international clients alongside Indian businesses?',
    a: 'Yes. While our headquarters operates out of Kondapur, Hyderabad, Creativals is a global digital agency partnering with clients across India (Hyderabad, Bengaluru, Mumbai, Delhi, Chennai) and international markets including the USA, UK, Canada, UAE, Malaysia, and Australia.',
  },
  {
    q: 'Can businesses hire Creativals for individual services or full retainers?',
    a: 'Both. You can start with a targeted web development, SEO, or Google Ads scope or engage our team on a monthly Growth System retainer (starting at ₹25,000/month Starter System and ₹55,000/month Growth Engine, plus custom international retainers).',
  },
  {
    q: 'How long before SEO and paid campaigns produce measurable outcomes?',
    a: 'Google Ads, Meta Ads, and landing-page conversion systems generally capture initial enquiries within 7–14 days of launch. Organic SEO compounds over 3–6 months through technical speed fixes, keyword-mapped landing pages, internal link architecture, and authoritative citations.',
  },
  {
    q: 'Are there long-term lock-in contracts?',
    a: 'No. Monthly growth retainers operate month-to-month with transparent weekly execution tracking across Google Search Console, GA4, and CRM enquiry volume.',
  },
];

const SERVICES_SCHEMA = [faqSchema(SERVICES_FAQS)].filter(Boolean);

const ServicesPage = () => {
  useSEO({
    title: 'Digital Marketing, Web & AI Growth Services | Creativals',
    description: 'Explore 34 full-stack digital marketing, SEO, WordPress, Shopify, paid ads, and AI automation systems engineered for global and Indian businesses.',
    keywords: 'digital marketing services, seo agency, wordpress development agency, shopify development, custom websites, ai workflow automation',
    ogLocale: 'en_US',
    schema: SERVICES_SCHEMA,
  });

  return (
    <div>
      {/* ── HERO — indigo ─────────────────────────────────────── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal immediate>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 999, padding: '8px 16px', marginBottom: 30 })}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#17151A' }} />34 Growth Systems · Global Delivery · Hyderabad HQ
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 28 }}>
              Full-stack marketing<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>&amp; web growth systems.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 640, marginBottom: 38 }}>
              Full-stack digital marketing and engineering systems — SEO, Google Ads, social media, custom websites,
              WordPress, Shopify, and AI automations built to convert traffic into qualified leads worldwide.
            </p>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <a href={WA_INDIA} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">Get a Free System Audit →</a>
              <span style={mono({ fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', opacity: .94 })}>
                Traffic → Conversion → Closing
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ALL 34 SYSTEMS — cream ────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          {SERVICE_COLS.map((col, ci) => (
            <div key={col.head} style={{ marginBottom: ci < SERVICE_COLS.length - 1 ? 72 : 0 }}>
              <Reveal><SecNum n={col.n} label={col.head} /></Reveal>
              <Reveal delay={60}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap', marginBottom: 30 }}>
                  <h2 className="cx-display" style={{ fontSize: 'clamp(26px,3vw,40px)' }}>{col.head}</h2>
                  <span className="cx-mega-colhead" style={{ marginBottom: 0 }}>{col.sub}</span>
                </div>
              </Reveal>
              <div className="cx-grid3" style={{ gap: 18 }}>
                {col.items.map((s, i) => (
                  <Reveal key={s.slug} delay={(i % 3) * 60}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="cx-card-invert"
                      style={{ padding: '22px 24px', height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', fontWeight: 800, fontSize: 16.5, letterSpacing: '-0.01em' }}>
                        {s.title}
                        {s.tag && <span className={`cx-tag cx-tag-${s.tag[1]}`}>{s.tag[0]}</span>}
                      </span>
                      <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 18, flex: 'none' }}>→</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 04 CONNECTED SYSTEM ARCHITECTURE — white ─────────────── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="04" label="How systems plug together" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 920 }}>
              Built as one revenue stack.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Zero vendor gaps.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="cx-lead" style={{ maxWidth: 740, marginBottom: 42 }}>
              {'Running isolated campaigns rarely compounds. From our Kondapur, Hyderabad HQ, we partner with global brands across the US, UK, Canada, UAE, and Australia as well as regional companies via our dedicated '}
              <Link to="/digital-marketing-agency-hyderabad" style={{ color: '#4F46E5', fontWeight: 700 }}>
                Hyderabad digital marketing
              </Link>
              {', '}
              <Link to="/seo-company-hyderabad" style={{ color: '#4F46E5', fontWeight: 700 }}>
                Hyderabad SEO
              </Link>
              {', and '}
              <Link to="/website-development-company-hyderabad" style={{ color: '#4F46E5', fontWeight: 700 }}>
                Hyderabad website development
              </Link>
              {' pages. Every layer connects cleanly into the next:'}
            </p>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 24 }}>
            <Reveal delay={40}>
              <div className="cx-card" style={{ background: '#F4F2EC', height: '100%', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px' }}>01 · Demand &amp; Search Capture</h3>
                <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.78)' }}>
                  {'Pair compounding '}
                  <Link to="/services/search-engine-optimization" style={{ color: '#4F46E5', fontWeight: 600 }}>SEO services</Link>
                  {' and '}
                  <Link to="/services/local-maps-gbp" style={{ color: '#4F46E5', fontWeight: 600 }}>Local Maps visibility</Link>
                  {' with high-intent '}
                  <Link to="/services/google-ads-ppc" style={{ color: '#4F46E5', fontWeight: 600 }}>Google Ads</Link>
                  {' and '}
                  <Link to="/services/social-media-management" style={{ color: '#4F46E5', fontWeight: 600 }}>social media systems</Link>
                  {' so buyers find you at every stage.'}
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="cx-card" style={{ background: '#F4F2EC', height: '100%', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px' }}>02 · High-Speed Web &amp; Storefronts</h3>
                <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.78)' }}>
                  {'Backed by 300+ '}
                  <Link to="/services/wordpress-development" style={{ color: '#4F46E5', fontWeight: 600 }}>WordPress</Link>
                  {', '}
                  <Link to="/services/shopify-development" style={{ color: '#4F46E5', fontWeight: 600 }}>Shopify</Link>
                  {', and '}
                  <Link to="/services/custom-websites" style={{ color: '#4F46E5', fontWeight: 600 }}>custom web engineering</Link>
                  {' builds optimized for Core Web Vitals, mobile UX, and instant GA4 attribution.'}
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="cx-card" style={{ background: '#F4F2EC', height: '100%', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px' }}>03 · CRM, Retention &amp; AI</h3>
                <p style={{ margin: '0 0 18px', fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.78)' }}>
                  {'Connect every form and ad click directly into '}
                  <Link to="/services/crm-management" style={{ color: '#4F46E5', fontWeight: 600 }}>CRM pipelines</Link>
                  {', '}
                  <Link to="/services/ai-chatbots" style={{ color: '#4F46E5', fontWeight: 600 }}>AI chatbots</Link>
                  {', and '}
                  <Link to="/services/workflow-automations" style={{ color: '#4F46E5', fontWeight: 600 }}>workflow automations</Link>
                  {' — backed by transparent packages on our '}
                  <Link to="/pricing" style={{ color: '#4F46E5', fontWeight: 600 }}>pricing page</Link>
                  {'.'}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <div style={{ marginTop: 48, paddingTop: 38, borderTop: '1px solid rgba(23,21,26,.12)' }}>
              <div style={mono({ fontSize: 11.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 18 })}>
                Recommended Engineering &amp; Growth Playbooks
              </div>
              <div className="cx-grid3" style={{ gap: 16 }}>
                {[
                  { to: '/blog/enterprise-web-portal-architecture', label: 'Web Portal Development Hyderabad', cat: 'Web Portals' },
                  { to: '/blog/ranking-local-commercial-keywords-hyderabad', label: 'Commercial Local SEO Strategy', cat: 'SEO & Local' },
                  { to: '/blog/custom-web-development-vs-templates', label: 'Custom Web Dev vs. Templates', cat: 'Web Engineering' },
                  { to: '/blog/shopify-vs-woocommerce-conversion-breakdown', label: 'Shopify vs. WooCommerce Guide', cat: 'E-commerce' },
                  { to: '/blog/speed-and-conversion-flaws-mobile-traffic', label: 'Mobile Speed & UX Fixes', cat: 'Conversion' },
                  { to: '/blog/digital-marketing-pricing-hyderabad-2026', label: '2026 Agency Pricing & ROI', cat: 'Pricing Guide' },
                ].map((guide) => (
                  <Link
                    key={guide.to}
                    to={guide.to}
                    className="cx-card"
                    style={{
                      background: '#F4F2EC',
                      border: '2px solid #17151A',
                      borderRadius: 14,
                      padding: '18px 20px',
                      textDecoration: 'none',
                      color: '#17151A',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <span style={mono({ fontSize: 10.5, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: '#4F46E5' })}>
                      {guide.cat}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.35, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <span>{guide.label}</span>
                      <span aria-hidden="true" style={{ fontWeight: 900, flex: 'none' }}>→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 05 SERVICES FAQ — cream ───────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="05" label="Common questions" /></Reveal>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
                  Choosing the right<br />
                  <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>growth system.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="cx-lead" style={{ marginBottom: 28 }}>
                  Answers on scope, WordPress &amp; web delivery, monthly retainers, and how campaigns start producing enquiries.
                </p>
              </Reveal>
              <Link to="/digital-marketing-agency-hyderabad" className="cx-btn cx-btn-outline-ink">
                Explore Hyderabad Agency Hub →
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SERVICES_FAQS.map((f, i) => (
                <Reveal key={f.q} delay={i * 50}>
                  <details className="cx-faq" open={i === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <span className="plus">+</span>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA — ink ───────────────────────────────────── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 22 }}>
              Not sure which<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>system you need?</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 560, margin: '0 auto 36px' }}>
              Tell us your goal. We'll map the exact system in 30 minutes — free.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <a href={WA_INDIA} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">Book Free Audit on WhatsApp →</a>
              <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .55, textTransform: 'uppercase' })}>Free audit · No commitment · Reply in 2 hrs</span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
