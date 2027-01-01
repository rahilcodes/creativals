import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { localAgencySchema, faqSchema } from '../config/schema';
import { WA_INDIA, CALENDLY_URL, waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import HyderabadHqBand from '../components/hyderabad/HyderabadHqBand';
import { FeaturedProjectGrid, PlatformLogoStrip } from '../components/visuals/ArchitectureVisuals';
import { FULL_ADDRESS } from '../config/organization';
import '../styles/pages/hubs.css';

const HYD_SHOWCASE = [
  { slug: 'glampinn-valley', casePath: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', country: 'India', industry: 'Luxury Hospitality', summary: 'Built custom geodesic-dome retreat platform & direct availability booking UX from zero.', desktopImg: '/work/glampinn-valley-desktop.webp', mobileImg: '/work/glampinn-valley-mobile.webp', creditVerified: true },
  { slug: 'amego-home-studio', casePath: '/case-studies/amego-home-studio', client: 'Amego Home Studio', domain: 'amegohomestudio.com', country: 'India', industry: 'Turnkey Interiors', summary: 'Co-branded interior platform featuring interactive quote calculator and paid search funnels.', desktopImg: '/work/amego-home-studio-desktop.webp', mobileImg: '/work/amego-home-studio-mobile.webp', creditVerified: true },
  { slug: 'nexhouz', casePath: '/case-studies/nexhouz', client: 'NexHouz', domain: 'nexhouz.com', country: 'India', industry: 'Real Estate PropTech', summary: 'High-contrast Next.js real estate discovery experience engineered for corridor buyer search.', desktopImg: '/work/nexhouz-desktop.webp', mobileImg: '/work/nexhouz-mobile.webp', creditVerified: false },
];

const HYD_SERVICES = [
  {
    to: '/services/search-engine-optimization',
    title: 'SEO Services in Hyderabad',
    tag: 'COMPOUNDING ROI',
    body: 'Technical SEO, Core Web Vitals optimization, schema markup, and local commercial keyword architecture built to rank Hyderabad businesses without fake ranking promises.',
  },
  {
    to: '/services/google-ads-ppc',
    title: 'Google Ads & PPC Management',
    tag: 'HIGH INTENT',
    body: 'Search, Display, and dedicated high-converting landing pages that capture ready-to-buy customers across Hyderabad and Telangana.',
  },
  {
    to: '/services/social-media-management',
    title: 'Social Media Marketing Agency in Hyderabad',
    tag: 'DEMAND & TRUST',
    body: 'Full-funnel social media marketing services across Instagram Reels, LinkedIn authority, paid Meta campaigns, and DM-to-WhatsApp qualification for Hyderabad D2C, real estate, and local brands.',
  },
  {
    to: '/services/wordpress-development',
    title: 'WordPress & Custom Web Development',
    tag: 'CUSTOM WP + REACT',
    body: 'Fast, clean custom React/Next.js websites and page-builder-free Gutenberg WordPress engineering tailored for speed and conversions.',
  },
  {
    to: '/services/local-maps-gbp',
    title: 'Local Maps & Google Business Profile',
    tag: 'LOCAL PACK',
    body: 'Kondapur, Madhapur, Jubilee Hills, Banjara Hills, Gachibowli, and Secunderabad local pack visibility with consistent NAP citations and review workflows.',
  },
  {
    to: '/services/workflow-automations',
    title: 'AI Chatbots & CRM Automation',
    tag: '24/7 FOLLOW-UP',
    body: 'Instant WhatsApp auto-replies, CRM pipeline tracking, and AI lead qualification so no late-night enquiry drops off.',
  },
];

const HYD_INDUSTRIES = [
  { to: '/industries/healthcare', name: 'Hospitals & Clinics', desc: 'Patient booking funnels, doctor reputation & local Maps dominance across Hyderabad.' },
  { to: '/industries/real-estate', name: 'Real Estate & Builders', desc: 'RERA-ready project landing pages, Google/Meta buyer campaigns & WhatsApp site-visit scheduling.' },
  { to: '/industries/schools-colleges', name: 'Schools & Colleges', desc: 'Admission lead-generation campaigns, fast WordPress/portal builds & automated parent follow-ups.' },
  { to: '/industries/hotels-resorts', name: 'Hotels & Hospitality', desc: 'Direct booking systems built to cut OTA commissions across Telangana and pan-India properties.' },
  { to: '/industries/ecommerce-brands', name: 'E-commerce & D2C', desc: 'Shopify/WooCommerce optimization, Razorpay/COD RTO flows, and lifecycle email/WhatsApp retention.' },
  { to: '/industries/restaurants', name: 'Restaurants & Cafes', desc: 'Local discovery campaigns, Google Maps growth, and direct reservation/order flows.' },
];

const HYD_FAQS = [
  {
    q: 'Where is Creativals located in Hyderabad?',
    a: `Our headquarters is at ${FULL_ADDRESS} (near Kothaguda X Road and AMB Mall, Kondapur — minutes from HITEC City and Gachibowli). You can book an in-person strategy session or a WhatsApp/video call Mon–Sat, 10 AM–7 PM IST.`,
  },
  {
    q: 'How much do digital marketing services cost in Hyderabad?',
    a: 'Our transparent monthly retainers start at ₹25,000/month (Starter System) and ₹55,000/month (Growth Engine), alongside custom Full Stack development, SEO, and performance scopes. Compare exact inclusions on our pricing page or request a custom scope.',
  },
  {
    q: 'Do you guarantee first-page Google rankings in Hyderabad?',
    a: 'No reputable agency can ethically promise fixed #1 Google rankings, because search algorithms are controlled by Google. Instead, we provide weekly execution logs, before-and-after Google Search Console metrics, Core Web Vitals accountability, and a realistic 3–6 month compounding SEO roadmap alongside faster PPC & conversion wins.',
  },
  {
    q: 'Can you build both the website and run ads/SEO under one roof?',
    a: 'Yes. With verified production builds across custom WordPress, React, Shopify, and custom web portals, we unite design, development, SEO, paid ads, branding, and CRM/WhatsApp automation under one senior team in Hyderabad.',
  },
  {
    q: 'Does Creativals operate as a branding and social media marketing agency in Hyderabad?',
    a: 'Yes. Alongside SEO and Google Ads, our Kondapur team works as a full-stack branding agency in Hyderabad and social media marketing agency in Hyderabad — building visual identity systems, Instagram Reels, LinkedIn demand generation, and WhatsApp DM lead funnels.',
  },
  {
    q: 'Which areas of Hyderabad and Telangana do you work with?',
    a: 'From our Kondapur HQ we serve businesses across HITEC City, Madhapur, Gachibowli, Jubilee Hills, Banjara Hills, Secunderabad, Kukatpally, and Uppal — as well as pan-India and international clients remotely.',
  },
];

const SCHEMA = [localAgencySchema(), faqSchema(HYD_FAQS)].filter(Boolean);

const HyderabadAgencyPage = () => {
  useSEO({
    title: 'Digital Marketing Agency in Hyderabad | Creativals',
    description: 'Results-driven digital marketing, branding & social media marketing agency in Hyderabad. SEO, Google Ads, custom web dev & AI automation.',
    keywords: 'digital marketing agency in hyderabad, digital marketing in hyderabad, best digital marketing services in hyderabad, social media marketing agency in hyderabad, branding agency in hyderabad, seo company in hyderabad',
    ogLocale: 'en_IN',
    ogAlt: 'Creativals — Digital Marketing Agency in Kondapur, Hyderabad',
    schema: SCHEMA,
  });

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Kondapur, Hyderabad HQ · Est. 2019 · 192+ Brands Served</p>
            <h1 className="h1">
              Digital marketing agency <br />
              <em>in Hyderabad<Dot /></em>
            </h1>
            <p className="lede">
              Creativals helps Hyderabad businesses replace disconnected marketing vendors with one unified growth system: SEO, Google &amp; Meta Ads, fast custom websites, WordPress/Shopify builds, CRM, and 24/7 WhatsApp lead qualification.
            </p>
            <div className="phero-cta">
              <a
                className="btn btn-ink"
                href={waLink('Hi Creativals Hyderabad! I want a free digital marketing & website audit.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="hyderabad_hero"
              >
                Get Free Hyderabad Audit <Arr />
              </a>
              <Link className="btn btn-line" to="/pricing?market=in">View INR Pricing <Arr /></Link>
              <a
                className="tlink"
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-track-location="hyderabad_hero_calendly"
              >
                Book 30-Min Call <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · HYDERABAD SERVICES MATRIX ───────────────────────── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Core Capabilities</SecLabel>
            <h2 className="h2">
              Everything required to rank,<br />
              <span className="dim">convert &amp; scale in Hyderabad<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Most agencies in Hyderabad either run ads to a slow site or write generic blog copy with zero technical SEO. We engineer every stage, from Kondapur Map Pack signals to lightning-fast checkout &amp; WhatsApp response.
              </p>
            </div>
          </Rv>

          <div className="pts">
            {HYD_SERVICES.map((svc) => (
              <Link key={svc.to} to={svc.to} className="pt">
                <div className="pt-k">{svc.tag}</div>
                <h3 className="pt-t">{svc.title}</h3>
                <p>{svc.body}</p>
                <span className="tlink hb-go">Explore service <Arr /></span>
              </Link>
            ))}
          </div>

          <Rv className="more">
            <Link className="is-all" to="/seo-company-hyderabad">Dedicated Hyderabad SEO Page <Arr /></Link>
            <Link to="/website-development-company-hyderabad">Hyderabad Website Dev Page <Arr /></Link>
            <Link to="/branding-agency-hyderabad">Branding Agency Hyderabad <Arr /></Link>
            <Link to="/social-media-marketing-agency-hyderabad">Social Media Marketing Hyderabad <Arr /></Link>
            <Link to="/graphic-design-agency-hyderabad">Graphic Design Agency Hyderabad <Arr /></Link>
            <Link to="/digital-marketing-agency-for-small-businesses">Small Business Digital Marketing <Arr /></Link>
            <Link to="/services/website-maintenance">Website Maintenance &amp; Care <Arr /></Link>
            <Link to="/services/brand-identity">Branding Agency &amp; Identity Systems <Arr /></Link>
            <Link to="/services/ui-ux-design">UI/UX Product Design <Arr /></Link>
            <Link to="/blog/digital-marketing-pricing-hyderabad-2026">2026 Hyderabad Agency Pricing Guide <Arr /></Link>
          </Rv>
        </div>
      </section>

      {/* ── 02 · VERIFIED LOCAL PROOF & INDUSTRIES ───────────────── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Industries &amp; Local Proof</SecLabel>
            <h2 className="h2">
              Built for competitive<br />
              <span className="dim">Hyderabad markets<Dot /></span>
            </h2>
          </Rv>

          <Rv className="panel">
            <div className="panel-k">VERIFIED HYDERABAD PORTFOLIO</div>
            <div className="panel-t">Custom Web &amp; Direct Funnels</div>
            <p style={{ maxWidth: '52em' }}>
              Engineered live production platforms across Hyderabad including Glampinn Valley, Hotel Sky International, CMR Group of Institutions, CurlVee, and NexHouz.
            </p>
          </Rv>

          <div className="pts gap-top">
            {HYD_INDUSTRIES.map((ind) => (
              <Link key={ind.to} to={ind.to} className="pt">
                <div className="pt-t pt-go" style={{ marginTop: 0 }}>{ind.name}<Arr /></div>
                <p>{ind.desc}</p>
              </Link>
            ))}
          </div>

          {/* Real Verified Hyderabad Client Websites + Stack Strip */}
          <div className="gap-top">
            <div className="panel" style={{ marginBottom: 'clamp(30px, 3.8vw, 56px)' }}>
              <PlatformLogoStrip heading="Full-Stack Tools Running Our Hyderabad Acquisition & Web Builds" />
            </div>
            <FeaturedProjectGrid items={HYD_SHOWCASE} columns={3} />
          </div>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ & MAP ───────────────────────────────── */}
      <HyderabadHqBand secNum="03" />

      {/* ── 04 · FAQ ─────────────────────────────────────────────── */}
      <section className="sec nx">
        <div className="wrap faq">
          <Rv className="faq-side">
            <SecLabel n="04">Clear Answers</SecLabel>
            <h2 className="h2">
              Hyderabad agency<br />
              <span className="dim">questions answered<Dot /></span>
            </h2>
            <p className="lede">
              Straight answers on pricing, SEO timelines, WordPress builds, and how we measure qualified local leads.
            </p>
            <a className="btn btn-ink" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="hyderabad_faq">
              Ask us on WhatsApp <Arr />
            </a>
          </Rv>
          <div className="faq-list">
            {HYD_FAQS.map((f, i) => (
              <details key={f.q} className="qa" open={i === 0}>
                <summary><h3>{noDash(f.q)}</h3><span className="qa-i">+</span></summary>
                <p>{noDash(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · START YOUR HYDERABAD AUDIT: closing band ────────── */}
      <section className="cta nx">
        <div className="wrap">
          <div className="hb-split">
            <Rv>
              <SecLabel n="05">Free Strategy Audit</SecLabel>
              <h2 className="h2">
                Ready to scale your<br />
                <span className="dim">Hyderabad growth?</span>
              </h2>
              <p className="lede">
                Share your website or campaign goal. Pick an instant WhatsApp brief, email audit summary, or book a 30-min call directly with our Kondapur team.
              </p>
              <div className="cta-row">
                <Link className="btn btn-paper" to="/pricing?market=in">Explore Pricing Tiers <Arr /></Link>
                <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="hyderabad_bottom_calendly">Book 30-Min Call <Arr /></a>
              </div>
            </Rv>
            <QuickAuditBox
              source="hyderabad_hub_inline_audit"
              defaultGoal="Growth Engine (₹55,000/mo)"
              heading="Request Your Hyderabad Growth Audit"
            />
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default HyderabadAgencyPage;
