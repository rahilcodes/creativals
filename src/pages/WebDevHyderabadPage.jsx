import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { localAgencySchema, faqSchema } from '../config/schema';
import { WA_INDIA, CALENDLY_URL, waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import HyderabadHqBand from '../components/hyderabad/HyderabadHqBand';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import { ORG } from '../config/organization';
import '../styles/pages/hubs.css';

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
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">43+ Verified Client Profiles · Custom WordPress, React &amp; Shopify · Hyderabad HQ</p>
            <h1 className="h1">
              Website development company <br />
              <em>in Hyderabad<Dot /></em>
            </h1>
            <p className="lede">
              From our Kondapur engineering studio, we provide full-stack website design and development services across India and global markets, combining lightweight custom WordPress builds, React platforms, Shopify stores, and CRM-connected portals engineered to pass Core Web Vitals out of the box.
            </p>
            <div className="phero-cta">
              <a
                className="btn btn-ink"
                href={waLink('Hi Creativals! We are looking to build or rebuild our website cleanly.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="webdev_hyderabad_hero"
              >
                Scope Your Website Build <Arr />
              </a>
              <Link className="btn btn-line" to="/blog/wordpress-vs-custom-website-development-hyderabad">
                WordPress vs Custom Web Guide <Arr />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · ENGINEERING STACKS ──────────────────────────────── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Platforms &amp; Engineering</SecLabel>
            <h2 className="h2">
              Built for speed, SEO<br />
              <span className="dim">&amp; high-intent leads<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Every business model has a right-sized architecture. Choose clean code tailored to your catalog size, team workflow, and paid or organic growth goals.
              </p>
            </div>
          </Rv>

          <div className="pts pts-2">
            {ENGINEERING_STACKS.map((stk) => (
              <Link key={stk.to} to={stk.to} className="pt">
                <div className="pt-k">{stk.tag}</div>
                <h3 className="pt-t">{stk.title}</h3>
                <p>{stk.body}</p>
                <span className="tlink hb-go">Explore engineering specs <Arr /></span>
              </Link>
            ))}
          </div>

          <Rv className="more">
            <Link to="/services/custom-websites">Global Custom Web Services <Arr /></Link>
            <Link to="/services/website-maintenance">Website Maintenance &amp; Care <Arr /></Link>
            <Link to="/services/ui-ux-design">Enterprise UI/UX Product Design <Arr /></Link>
            <Link to="/branding-agency-hyderabad">Branding Agency Hyderabad <Arr /></Link>
            <Link to="/graphic-design-agency-hyderabad">Graphic Design Agency Hyderabad <Arr /></Link>
            <Link to="/digital-marketing-agency-for-small-businesses">Small Business Digital Marketing <Arr /></Link>
            <Link to="/blog/app-development-companies-hyderabad-guide">Hyderabad App &amp; Web Buyers Guide <Arr /></Link>
            <Link to="/pricing">Build &amp; Retainer Pricing <Arr /></Link>
          </Rv>
        </div>
      </section>

      {/* ── 02 · STACK SELECTOR & LAUNCH STANDARDS ───────────────── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Architecture Fit &amp; QA</SecLabel>
            <h2 className="h2">
              Right stack. Zero bloat.<br />
              <span className="dim">Production-verified launch<Dot /></span>
            </h2>
          </Rv>

          <div className="hb-split">
            <Rv className="pts pts-1">
              {STACK_FIT.map((row) => (
                <div className="pt" key={row.useCase}>
                  <div className="pt-k">{row.recommended}</div>
                  <p>{row.useCase}</p>
                </div>
              ))}
            </Rv>

            <Rv className="panel">
              <div className="panel-k">
                STANDARD ON EVERY CREATIVALS BUILD
              </div>
              <ul className="ticks">
                {LAUNCH_CHECKLIST.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="hb-acts">
                <Link className="btn btn-ink" to="/seo-company-hyderabad">Pair With Hyderabad SEO <Arr /></Link>
                <Link className="btn btn-line" to="/digital-marketing-agency-hyderabad">Hyderabad Marketing Hub <Arr /></Link>
              </div>
            </Rv>
          </div>
          <div>
            <div className="sub-h">
              SHIPPED HYDERABAD CUSTOM WEB, SAAS &amp; E-COMMERCE BUILDS
            </div>
            <FeaturedProjectGrid items={WEB_HYD_CASES} columns={3} />
          </div>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ MAP BAND ────────────────────────────── */}
      <HyderabadHqBand
        secNum="03"
        contextNote="Sit down with our engineering and design leads in Kondapur to audit your current site speed, conversion funnel, or platform migration plan."
      />

      {/* ── 04 · FAQ ─────────────────────────────────────────────── */}
      <section className="sec nx">
        <div className="wrap faq">
          <Rv className="faq-side">
            <SecLabel n="04">Clear Answers</SecLabel>
            <h2 className="h2">
              Web engineering<br />
              <span className="dim">questions answered<Dot /></span>
            </h2>
            <p className="lede">
              Clarity on WordPress vs custom builds, code ownership, launch timelines, and mobile performance guarantees.
            </p>
            <a className="btn btn-ink" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="webdev_hyderabad_faq">
              Ask Our Tech Lead on WhatsApp <Arr />
            </a>
          </Rv>
          <div className="faq-list">
            {WEB_HYD_FAQS.map((f, i) => (
              <details key={f.q} className="qa" open={i === 0}>
                <summary><h3>{noDash(f.q)}</h3><span className="qa-i">+</span></summary>
                <p>{noDash(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · SCOPE YOUR WEBSITE BUILD: closing band ──────────── */}
      <section className="cta nx">
        <div className="wrap">
          <div className="hb-split">
            <Rv>
              <SecLabel n="05">Scope &amp; Speed Audit</SecLabel>
              <h2 className="h2">
                Ready to build a<br />
                <span className="dim">faster website?</span>
              </h2>
              <p className="lede">
                Tell us whether you need custom WordPress, Shopify D2C, React/Next.js, or enterprise portal architecture, we will send a clear scope breakdown.
              </p>
              <div className="cta-row">
                <Link className="btn btn-paper" to="/pricing">View Retainer Plans <Arr /></Link>
                <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="webdev_hyd_bottom_calendly">Book 30-Min Call <Arr /></a>
              </div>
            </Rv>
            <QuickAuditBox
              source="webdev_hyderabad_inline_audit"
              defaultGoal="Website / WordPress / Shopify Build"
              heading="Scope Your Website or App Build"
            />
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default WebDevHyderabadPage;
