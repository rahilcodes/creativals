import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { localAgencySchema, faqSchema } from '../config/schema';
import { Reveal, SecNum, WA_INDIA, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import HyderabadHqBand from '../components/hyderabad/HyderabadHqBand';
import { FeaturedProjectGrid, PlatformLogoStrip } from '../components/visuals/ArchitectureVisuals';
import { FULL_ADDRESS } from '../config/organization';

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
      {/* ── HERO — indigo ─────────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal immediate>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11.5, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '8px 16px', marginBottom: 30 })}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#17151A' }} />Kondapur, Hyderabad HQ · Est. 2019 · 192+ Brands Served
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 28, maxWidth: 1020 }}>
              Digital marketing agency<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>in Hyderabad.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 660, marginBottom: 38 }}>
              Creativals helps Hyderabad businesses replace disconnected marketing vendors with one unified growth system: SEO, Google &amp; Meta Ads, fast custom websites, WordPress/Shopify builds, CRM, and 24/7 WhatsApp lead qualification.
            </p>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
              <a
                href={waLink('Hi Creativals Hyderabad! I want a free digital marketing & website audit.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="hyderabad_hero"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                Get Free Hyderabad Audit →
              </a>
              <Link to="/pricing" className="cx-btn cx-btn-lg cx-btn-outline-cream">View INR Pricing →</Link>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-track-location="hyderabad_hero_calendly"
                className="cx-btn cx-btn-lg cx-btn-outline-cream"
              >
                Book 30-Min Call →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · HYDERABAD SERVICES MATRIX — cream ────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Core Capabilities" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 920 }}>
              Everything required to rank,<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>convert &amp; scale in Hyderabad.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="cx-lead" style={{ maxWidth: 680, marginBottom: 46 }}>
              Most agencies in Hyderabad either run ads to a slow site or write generic blog copy with zero technical SEO. We engineer every stage — from Kondapur Map Pack signals to lightning-fast checkout &amp; WhatsApp response.
            </p>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22 }}>
            {HYD_SERVICES.map((svc, idx) => (
              <Reveal key={svc.to} delay={(idx % 3) * 60}>
                <Link
                  to={svc.to}
                  className="cx-card-invert"
                  style={{ display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box', textDecoration: 'none' }}
                >
                  <div className="cx-badge" style={{ marginBottom: 18, alignSelf: 'flex-start' }}>{svc.tag}</div>
                  <h3 style={{ fontSize: 21, fontWeight: 800, margin: '0 0 12px', letterSpacing: '-0.01em' }}>{svc.title}</h3>
                  <p style={{ margin: '0 0 22px', fontSize: 14.5, lineHeight: 1.6, opacity: .78, flex: 1 }}>{svc.body}</p>
                  <span style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.08em' })}>Explore service →</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ marginTop: 42, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/seo-company-hyderabad" className="cx-btn cx-btn-ink">Dedicated Hyderabad SEO Page →</Link>
              <Link to="/website-development-company-hyderabad" className="cx-btn cx-btn-outline-ink">Hyderabad Website Dev Page →</Link>
              <Link to="/services/brand-identity" className="cx-btn cx-btn-outline-ink">Branding Agency &amp; Identity Systems →</Link>
              <Link to="/services/ui-ux-design" className="cx-btn cx-btn-outline-ink">UI/UX Product Design →</Link>
              <Link to="/blog/digital-marketing-pricing-hyderabad-2026" className="cx-btn cx-btn-outline-ink">2026 Hyderabad Agency Pricing Guide →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 02 · VERIFIED LOCAL PROOF & INDUSTRIES — ink ──────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Industries & Local Proof" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 36, flexWrap: 'wrap', marginBottom: 48 }}>
            <Reveal delay={60}>
              <h2 className="cx-display cx-h2" style={{ margin: 0, maxWidth: 820 }}>
                Built for competitive<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Hyderabad markets.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <div style={{ border: '2px solid rgba(255,216,77,.45)', borderRadius: 16, padding: '20px 24px', maxWidth: 420 }}>
                <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#FFD84D', marginBottom: 6 })}>VERIFIED HYDERABAD PORTFOLIO</div>
                <div style={{ fontWeight: 900, fontSize: 28, color: '#F4F2EC' }}>Custom Web &amp; Direct Funnels</div>
                <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.55, color: 'rgba(244,242,236,.78)' }}>
                  Engineered live production platforms across Hyderabad including Glampinn Valley, Hotel Sky International, CMR Group of Institutions, CurlVee, and NexHouz.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="cx-grid3" style={{ gap: 20 }}>
            {HYD_INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.to} delay={(i % 3) * 60}>
                <Link
                  to={ind.to}
                  style={{
                    display: 'block', textDecoration: 'none', color: '#F4F2EC',
                    border: '1px solid rgba(244,242,236,.22)', borderRadius: 16, padding: '24px 24px',
                    background: 'rgba(255,255,255,.03)', height: '100%', boxSizing: 'border-box',
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 10, color: '#FFD84D' }}>{ind.name}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(244,242,236,.75)' }}>{ind.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          {/* Real Verified Hyderabad Client Websites + Stack Strip */}
          <div style={{ marginTop: 44, marginBottom: 18 }}>
            <div style={{ background: '#FFFFFF', color: '#17151A', border: '2px solid #FFD84D', borderRadius: 16, padding: '18px 22px', marginBottom: 28 }}>
              <PlatformLogoStrip heading="Full-Stack Tools Running Our Hyderabad Acquisition & Web Builds" />
            </div>
            <FeaturedProjectGrid items={HYD_SHOWCASE} dark columns={3} />
          </div>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ & MAP — cream ────────────────────────── */}
      <HyderabadHqBand secNum="03" />

      {/* ── 04 · FAQ — white ──────────────────────────────────────── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="04" label="Clear Answers" /></Reveal>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
                  Hyderabad agency<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>questions answered.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="cx-lead" style={{ marginBottom: 28 }}>
                  Straight answers on pricing, SEO timelines, WordPress builds, and how we measure qualified local leads.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="hyderabad_faq" className="cx-btn cx-btn-ink">
                  Ask us on WhatsApp →
                </a>
              </Reveal>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {HYD_FAQS.map((f, i) => (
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
      {/* ── 05 · START YOUR HYDERABAD AUDIT (indigo) ──────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Free Strategy Audit" dark /></Reveal>
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Ready to scale your<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Hyderabad growth?</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520, marginBottom: 28 }}>
                  Share your website or campaign goal. Pick an instant WhatsApp brief, email audit summary, or book a 30-min call directly with our Kondapur team.
                </p>
              </Reveal>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/pricing" className="cx-btn cx-btn-yellow">Explore Pricing Tiers →</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="hyderabad_bottom_calendly" className="cx-btn cx-btn-outline-cream">Book 30-Min Call →</a>
              </div>
            </div>
            <Reveal delay={100}>
              <QuickAuditBox
                source="hyderabad_hub_inline_audit"
                defaultGoal="Growth Engine (₹55,000/mo)"
                heading="Request Your Hyderabad Growth Audit"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HyderabadAgencyPage;
