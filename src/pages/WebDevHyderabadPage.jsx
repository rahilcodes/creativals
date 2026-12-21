import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { localAgencySchema, faqSchema } from '../config/schema';
import { Reveal, SecNum, WA_INDIA, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import HyderabadHqBand from '../components/hyderabad/HyderabadHqBand';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import { ORG } from '../config/organization';

const WEB_HYD_CASES = [
  { slug: 'learniz', casePath: '/case-studies/learniz', client: 'Learniz EdTech SaaS', domain: 'learniz.in', country: 'India', industry: 'EdTech SaaS', summary: 'Custom interactive product experience comparing classroom workflows — verified live Creativals footer credit.', desktopImg: '/work/learniz-desktop.webp', mobileImg: '/work/learniz-mobile.webp', creditVerified: true },
  { slug: 'curlvee', casePath: '/case-studies/curlvee', client: 'CurlVee Techno Labs', domain: 'curlvee.co.in', country: 'India', industry: 'B2B Engineering', summary: 'Enterprise multi-physics simulation site with crisp industrial aesthetics & live Creativals attribution.', desktopImg: '/work/curlvee-desktop.webp', mobileImg: '/work/curlvee-mobile.webp', creditVerified: true },
  { slug: 'karthikeya-books', casePath: '/case-studies/karthikeya-books', client: 'Karthikeya Book Distributors', domain: 'karthikeyabooks.com', country: 'India', industry: 'Education Commerce', summary: 'Modern high-speed Next.js catalog storefront engineered for multi-school seasonal demand.', desktopImg: '/work/karthikeya-books-desktop.webp', mobileImg: '/work/karthikeya-books-mobile.webp', creditVerified: false },
];

const ENGINEERING_STACKS = [
  {
    to: '/services/wordpress-development',
    tag: 'CUSTOM GUTENBERG',
    title: 'Custom Gutenberg WordPress',
    body: 'Zero slow page builders like heavy theme bloat. Custom PHP/Gutenberg block architecture engineered for 95+ PageSpeed, strict plugin hygiene, and effortless internal team publishing.',
  },
  {
    to: '/services/custom-websites',
    tag: 'SUB-1.5S SPEED',
    title: 'Custom React & Next.js Sites',
    body: 'Static-prerendered React/Vite and Next.js marketing platforms with self-hosted fonts, zero render-blocking CSS, semantic schema, and conversion-tuned interactive flows.',
  },
  {
    to: '/services/shopify-development',
    tag: 'D2C COMMERCE',
    title: 'Shopify & WooCommerce Stores',
    body: 'Custom Liquid storefronts and scalable WooCommerce builds wired with Razorpay, Cashfree, Stripe, Shiprocket, GST invoicing, and WhatsApp OTP COD verification to cut RTO losses.',
  },
  {
    to: '/services/portal-development',
    tag: 'ENTERPRISE SYSTEMS',
    title: 'Web Portals & SaaS Platforms',
    body: 'High-concurrency B2B vendor portals, travel engines, educational LMS/admission systems, and role-based web apps built on React, Node.js, and PostgreSQL.',
  },
];

const LAUNCH_CHECKLIST = [
  'Core Web Vitals verified (<1.5s LCP, near-zero layout shift CLS across mobile 4G)',
  'Full WhatsApp Business API, CRM webhooks (Zoho/HubSpot), and GA4 conversion tracking wired pre-launch',
  'Clean URL hierarchy, XML sitemap generation, canonical tags, Open Graph cards & JSON-LD structured data',
  'Full repository & cloud infrastructure ownership handed to your company with zero vendor lock-in',
];

const STACK_FIT = [
  { useCase: 'Fast Corporate & Service Websites, Blogs, EdTech Content', recommended: 'Custom Gutenberg WordPress (Zero Page Builder Bloat)' },
  { useCase: 'High-Speed SaaS Marketing, Interactive Calculators & Multi-Market Hubs', recommended: 'Custom React / Next.js Prerendered Build' },
  { useCase: 'Indian & Global D2C Brands Scaling Paid Social Checkout', recommended: 'Custom Shopify 2.0 Store + Razorpay/WhatsApp Retention' },
  { useCase: 'Custom Matrimonial, B2B Portal, Dealer Dashboard & Workflows', recommended: 'Custom React + Node.js/PostgreSQL Portal Architecture' },
];

const WEB_HYD_FAQS = [
  {
    q: 'Why choose custom WordPress or React over cheap ₹15,000 Elementor templates?',
    a: 'Heavy pre-built templates load 30–50 unused scripts and stylesheets on every mobile visit, hurting Core Web Vitals, Google rankings, and ad Quality Scores. Our clean custom Gutenberg WordPress and React builds stay lightweight, secure, and conversion-focused.',
  },
  {
    q: 'How long does a business website take to design, build, and launch in Hyderabad?',
    a: 'Focused campaign landing pages launch in 5–7 business days. Custom WordPress and marketing websites typically ship in 3–6 weeks, while complex e-commerce catalogs, API integrations, or custom portals scope across 6–16 weeks.',
  },
  {
    q: 'Will we own the full source code, domain, and hosting accounts?',
    a: '100%. Every repository, WordPress theme, Shopify store, domain registrar, and cloud hosting environment sits under your business ownership with complete admin credentials and handover documentation.',
  },
  {
    q: 'Can you integrate Razorpay, Shiprocket, Zoho CRM, and WhatsApp API?',
    a: 'Yes. Every Hyderabad web development build includes end-to-end form-to-CRM wiring, WhatsApp lead notifications, Google Analytics 4 event triggers, and regional payment/shipping gateways where applicable.',
  },
  {
    q: 'How does SEO get built into the website from Day 1?',
    a: 'Our web engineering desk collaborates directly with our technical SEO team before launch — implementing semantic H1–H3 structure, static pre-rendering, Breadcrumb/Service/FAQ schema, image dimensions/WebP compression, and clean 301 redirect rules if migrating from an older domain.',
  },
];

const WEB_SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Development & WordPress Engineering in Hyderabad',
  serviceType: 'Website Design and Development',
  description:
    'Custom React, Next.js, Gutenberg WordPress, Shopify, WooCommerce, and web portal engineering in Hyderabad engineered for speed and conversions.',
  url: `${ORG.url}/website-development-company-hyderabad`,
  provider: { '@id': `${ORG.url}/#organization` },
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'State', name: 'Telangana' },
    { '@type': 'Country', name: 'India' },
  ],
};

const SCHEMA = [
  localAgencySchema({
    path: '/website-development-company-hyderabad',
    name: `${ORG.name} — Website Development Company in Hyderabad`,
    description:
      'Custom website development company in Hyderabad delivering fast React, Next.js, custom WordPress, Shopify stores, and enterprise web portals.',
  }),
  WEB_SERVICE_SCHEMA,
  faqSchema(WEB_HYD_FAQS),
].filter(Boolean);

const WebDevHyderabadPage = () => {
  useSEO({
    title: 'Website Development Company Hyderabad | Creativals',
    description:
      'Website design and development services in Hyderabad by Creativals. Custom WordPress engineering, fast React sites, Shopify D2C stores & portals.',
    keywords:
      'website development company in hyderabad, website design and development services, web design company in hyderabad, wordpress development hyderabad, shopify development hyderabad, custom web development hyderabad',
    ogLocale: 'en_IN',
    ogAlt: 'Creativals — Website Development Company in Kondapur, Hyderabad',
    schema: SCHEMA,
  });

  return (
    <div>
      {/* ── HERO — indigo ─────────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal immediate>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '8px 16px', marginBottom: 30 })}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#17151A' }} />
              43+ Verified Client Profiles · Custom WordPress, React &amp; Shopify · Hyderabad HQ
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 28, maxWidth: 1040 }}>
              Website development company<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>in Hyderabad.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 680, marginBottom: 38 }}>
              From our Kondapur engineering studio, we provide full-stack website design and development services across India and global markets — combining lightweight custom WordPress builds, React platforms, Shopify stores, and CRM-connected portals engineered to pass Core Web Vitals out of the box.
            </p>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
              <a
                href={waLink('Hi Creativals! We are looking to build or rebuild our website cleanly.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="webdev_hyderabad_hero"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                Scope Your Website Build →
              </a>
              <Link to="/blog/wordpress-vs-custom-website-development-hyderabad" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                WordPress vs Custom Web Guide →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · ENGINEERING STACKS — cream ───────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Platforms & Engineering" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 920 }}>
              Built for speed, SEO<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>&amp; high-intent leads.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="cx-lead" style={{ maxWidth: 700, marginBottom: 46 }}>
              Every business model has a right-sized architecture. Choose clean code tailored to your catalog size, team workflow, and paid or organic growth goals.
            </p>
          </Reveal>

          <div className="cx-grid2" style={{ gap: 22 }}>
            {ENGINEERING_STACKS.map((stk, idx) => (
              <Reveal key={stk.to} delay={(idx % 2) * 70}>
                <Link
                  to={stk.to}
                  className="cx-card-invert"
                  style={{ display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', textDecoration: 'none' }}
                >
                  <div className="cx-badge" style={{ marginBottom: 18, alignSelf: 'flex-start' }}>{stk.tag}</div>
                  <h3 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px', letterSpacing: '-0.01em' }}>{stk.title}</h3>
                  <p style={{ margin: '0 0 22px', fontSize: 14.5, lineHeight: 1.65, opacity: .78, flex: 1 }}>{stk.body}</p>
                  <span style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.08em' })}>Explore engineering specs →</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ marginTop: 42, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/services/custom-websites" className="cx-btn cx-btn-outline-ink">Global Custom Web Services →</Link>
              <Link to="/services/ui-ux-design" className="cx-btn cx-btn-outline-ink">Enterprise UI/UX Product Design →</Link>
              <Link to="/blog/app-development-companies-hyderabad-guide" className="cx-btn cx-btn-outline-ink">Hyderabad App &amp; Web Buyers Guide →</Link>
              <Link to="/pricing" className="cx-btn cx-btn-outline-ink">Build &amp; Retainer Pricing →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 02 · STACK SELECTOR & LAUNCH STANDARDS — ink ──────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Architecture Fit & QA" dark /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 40, maxWidth: 920 }}>
              Right stack. Zero bloat.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Production-verified launch.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ gap: 28, alignItems: 'start' }}>
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {STACK_FIT.map((row) => (
                  <div key={row.useCase} style={{ border: '1px solid rgba(244,242,236,.18)', borderRadius: 16, padding: '20px 22px', background: 'rgba(255,255,255,.03)' }}>
                    <div style={mono({ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 6 })}>{row.recommended}</div>
                    <div style={{ fontSize: 15, lineHeight: 1.55, color: 'rgba(244,242,236,.84)' }}>{row.useCase}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div style={{ border: '2px solid rgba(255,216,77,.45)', borderRadius: 18, padding: '30px 28px', background: 'rgba(255,255,255,.04)' }}>
                <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#FFD84D', marginBottom: 14 })}>
                  STANDARD ON EVERY CREATIVALS BUILD
                </div>
                <ul style={{ margin: '0 0 26px', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 14, fontSize: 15, lineHeight: 1.6, color: 'rgba(244,242,236,.88)' }}>
                  {LAUNCH_CHECKLIST.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link to="/seo-company-hyderabad" className="cx-btn cx-btn-yellow">Pair With Hyderabad SEO →</Link>
                  <Link to="/digital-marketing-agency-hyderabad" className="cx-btn cx-btn-outline-cream">Hyderabad Marketing Hub →</Link>
                </div>
              </div>
            </Reveal>
          </div>
          <div style={{ marginTop: 42 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 16 })}>
              SHIPPED HYDERABAD CUSTOM WEB, SAAS &amp; E-COMMERCE BUILDS
            </div>
            <FeaturedProjectGrid items={WEB_HYD_CASES} dark columns={3} />
          </div>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ MAP BAND ────────────────────────────── */}
      <HyderabadHqBand
        secNum="03"
        contextNote="Sit down with our engineering and design leads in Kondapur to audit your current site speed, conversion funnel, or platform migration plan."
      />

      {/* ── 04 · FAQ — white ──────────────────────────────────────── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="04" label="Clear Answers" /></Reveal>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
                  Web engineering<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>questions answered.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="cx-lead" style={{ marginBottom: 28 }}>
                  Clarity on WordPress vs custom builds, code ownership, launch timelines, and mobile performance guarantees.
                </p>
              </Reveal>
              <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="webdev_hyderabad_faq" className="cx-btn cx-btn-ink">
                Ask Our Tech Lead on WhatsApp →
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {WEB_HYD_FAQS.map((f, i) => (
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
      {/* ── 05 · SCOPE YOUR WEBSITE BUILD — indigo ─────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Scope & Speed Audit" dark /></Reveal>
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Ready to build a<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>faster website?</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520, marginBottom: 28 }}>
                  Tell us whether you need custom WordPress, Shopify D2C, React/Next.js, or enterprise portal architecture — we will send a clear scope breakdown.
                </p>
              </Reveal>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/pricing" className="cx-btn cx-btn-yellow">View Retainer Plans →</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="webdev_hyd_bottom_calendly" className="cx-btn cx-btn-outline-cream">Book 30-Min Call →</a>
              </div>
            </div>
            <Reveal delay={100}>
              <QuickAuditBox
                source="webdev_hyderabad_inline_audit"
                defaultGoal="Website / WordPress / Shopify Build"
                heading="Scope Your Website or App Build"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WebDevHyderabadPage;
