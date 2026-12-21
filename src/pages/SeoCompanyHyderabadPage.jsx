import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { localAgencySchema, faqSchema } from '../config/schema';
import { Reveal, SecNum, WA_INDIA, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import HyderabadHqBand from '../components/hyderabad/HyderabadHqBand';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import { ORG } from '../config/organization';

const SEO_HYD_CASES = [
  { slug: 'cmr-group-institutions', casePath: '/case-studies/cmr-group-institutions', client: 'CMR Group of Institutions', domain: 'cmrgroup.edu.in', country: 'India', industry: 'Education & Campuses', summary: 'Multi-campus institutional web ecosystem engineered for structured admissions visibility.', desktopImg: '/work/cmr-group-desktop.webp', mobileImg: '/work/cmr-group-mobile.webp', creditVerified: true },
  { slug: 'saadhya-global-school', casePath: '/clients/saadhya-global-school', client: 'Saadhya Global School', domain: 'saadhyaglobalschool.com', country: 'India', industry: 'CBSE K-12', summary: 'Miyapur CBSE school web architecture paired with local Map Pack and parent admissions search.', desktopImg: '/work/saadhya-global-school-desktop.webp', mobileImg: '/work/saadhya-global-school-mobile.webp', creditVerified: false },
  { slug: 'nexdesk', casePath: '/clients/nexdesk', client: 'NexDesk Coworking', domain: 'nexdesk.in', country: 'India', industry: 'Coworking · Kondapur', summary: 'Kondapur & Gachibowli local search storefront with verified Creativals footer credit.', desktopImg: '/work/nexdesk-desktop.webp', mobileImg: '/work/nexdesk-mobile.webp', creditVerified: true },
];

const SEO_PILLARS = [
  {
    tag: '01 · TECHNICAL SEO',
    title: 'Core Web Vitals & Crawl Hygiene',
    body: 'Eliminate render-blocking CSS, mobile layout shift (CLS), slow LCP, orphan pages, duplicate URLs, and 404 link bleed using 301 redirect recovery and static/SSR pre-rendering.',
  },
  {
    tag: '02 · LOCAL PACK & MAPS',
    title: 'Hyderabad Map Pack & Corridor Visibility',
    body: 'Category-tuned Google Business Profiles, clean Kondapur/HITEC City/Gachibowli/Madhapur/Jubilee Hills location signals, NAP alignment, and steady WhatsApp review velocity.',
  },
  {
    tag: '03 · COMMERCIAL INTENT',
    title: 'Non-Cannibalizing Keyword Mapping',
    body: 'Map high-intent commercial keywords across service, industry, and local hubs so Google knows which page should rank instead of splitting authority across thin duplicates.',
  },
  {
    tag: '04 · AI & ENTITY SEARCH',
    title: 'Schema, llms.txt & Author E-E-A-T',
    body: 'Implement clean Organization, Service, FAQPage, and Breadcrumb JSON-LD alongside authoritative directory citations so Google AI Overviews, ChatGPT, and Perplexity ground your brand cleanly.',
  },
  {
    tag: '05 · AUTHORITY LINKS',
    title: 'White-Hat Citations & Digital PR',
    body: 'Zero PBNs, link farms, or spam anchors. We clean toxic backlink footprints, standardize Clutch/DesignRush/GoodFirms profiles, and build data-backed guides that attract organic editorial links.',
  },
  {
    tag: '06 · ATTRIBUTION',
    title: 'GSC + GA4 Enquiry Tracking',
    body: 'Measure weekly non-branded query impressions, clicks, average positions, and real WhatsApp/form/phone conversions inside Google Search Console and GA4 rather than vanity traffic PDFs.',
  },
];

const HYD_CORRIDORS = [
  { area: 'Kondapur · HITEC City · Gachibowli', focus: 'B2B SaaS, IT services, enterprise portals, multi-specialty dental & dermatology clinics' },
  { area: 'Kokapet · Tellapur · Financial District', focus: 'High-ticket residential builders, gated villa communities & NRI real estate buyer search' },
  { area: 'Madhapur · Jubilee Hills · Banjara Hills', focus: 'Aesthetic clinics, luxury hospitality, boutique dining & flagship retail storefronts' },
  { area: 'Secunderabad · Kukatpally · Pan-Telangana', focus: 'K-12 schools, degree colleges, coaching admissions & multi-branch healthcare networks' },
];

const TIMELINE = [
  { phase: 'Month 1', title: 'Technical Recovery & Indexing', desc: 'Resolve mobile CWV bottlenecks, clean 301 redirects, fix sitemaps/canonicals, configure GA4 key events, and deploy structured JSON-LD & GBP alignment.' },
  { phase: 'Month 2', title: 'Commercial Hubs & Content Depth', desc: 'Rewrite thin money pages around verified search intent, publish decision-stage pricing & comparison guides, and remove duplicate internal cannibalization.' },
  { phase: 'Months 3–6', title: 'Authority & Compounding Rankings', desc: 'Earn legitimate regional and industry citations, build review velocity across Hyderabad locations, and expand winning topical clusters across Telangana and India.' },
];

const SEO_HYD_FAQS = [
  {
    q: 'How long does it take to see measurable SEO results in Hyderabad?',
    a: 'Technical fixes, redirect recovery, and quick-win title alignment typically improve crawl health and Search Console impressions within the first 30 days. Competitive commercial keywords across Hyderabad generally compound over 3 to 6 months depending on competition and domain history.',
  },
  {
    q: 'Do you guarantee #1 Google rankings?',
    a: 'No reputable SEO agency can guarantee #1 search rankings because algorithms are controlled by Google. Instead, we guarantee transparent weekly deliverables, 100/100 technical crawl hygiene, before-and-after Google Search Console telemetry, and tracked enquiry attribution.',
  },
  {
    q: 'What makes a technical SEO audit different from basic on-page SEO?',
    a: 'Basic SEO swaps title tags. Technical SEO fixes the engineering bottlenecks holding your whole domain back — slow mobile LCP, Suspense/JavaScript hydration CLS spikes, unindexed routes, 404 equity leaks from old site migrations, and broken schema markup.',
  },
  {
    q: 'How is this Hyderabad SEO page different from your main Digital Marketing page?',
    a: 'While Creativals operates globally across full-stack marketing and engineering, this page focuses strictly on our dedicated Hyderabad & Telangana organic search, local Google Maps, and technical SEO methodology — with Kondapur HQ support.',
  },
  {
    q: 'Can you fix damaged rankings or spam backlinks from an earlier agency?',
    a: 'Yes. We audit historical Google Search Console traffic cliffs for missing 301 redirects, review toxic PBN or automated spam backlink anchors for disavow readiness, and repair conflicting NAP listings on Clutch, DesignRush, and Google Business Profile.',
  },
];

const SEO_SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'SEO Company & Technical SEO Services in Hyderabad',
  serviceType: 'Search Engine Optimization',
  description:
    'Technical SEO, Core Web Vitals optimization, Google Business Profile Map Pack visibility, schema markup, and clean authority building for businesses in Hyderabad and Telangana.',
  url: `${ORG.url}/seo-company-hyderabad`,
  provider: { '@id': `${ORG.url}/#organization` },
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'State', name: 'Telangana' },
    { '@type': 'Country', name: 'India' },
  ],
};

const SCHEMA = [
  localAgencySchema({
    path: '/seo-company-hyderabad',
    name: `${ORG.name} — SEO Company in Hyderabad`,
    description:
      'Dedicated Hyderabad SEO company offering technical Core Web Vitals optimization, Google Map Pack visibility, commercial keyword architecture, and clean authority building.',
  }),
  SEO_SERVICE_SCHEMA,
  faqSchema(SEO_HYD_FAQS),
].filter(Boolean);

const SeoCompanyHyderabadPage = () => {
  useSEO({
    title: 'SEO Company in Hyderabad | Technical SEO | Creativals',
    description:
      'Trusted SEO company in Hyderabad delivering Core Web Vitals, Google Map Pack SEO & GSC-verified organic growth across Telangana.',
    keywords:
      'seo company in hyderabad, seo services in hyderabad, seo marketing hyderabad, technical seo agency hyderabad, local seo company hyderabad',
    ogLocale: 'en_IN',
    ogAlt: 'Creativals — SEO Company in Kondapur, Hyderabad',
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
              Kondapur HQ · Technical &amp; Local SEO · Telangana
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 28, maxWidth: 1020 }}>
              SEO company<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>in Hyderabad.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 680, marginBottom: 38 }}>
              Backed by global engineering standards, our Kondapur SEO team fixes mobile Core Web Vitals, reclaims lost search equity, optimizes Google Maps visibility across Hyderabad, and builds compounding non-branded organic pipeline — without fake #1 guarantees.
            </p>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
              <a
                href={waLink('Hi Creativals! I want a technical & local SEO audit for our Hyderabad business.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="seo_hyderabad_hero"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                Request Hyderabad SEO Audit →
              </a>
              <Link to="/services/search-engine-optimization" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Global SEO Capabilities →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · SIX-LAYER SEO ARCHITECTURE — cream ───────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="SEO Methodology" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 920 }}>
              Search architecture built for<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Google &amp; AI answers.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="cx-lead" style={{ maxWidth: 700, marginBottom: 46 }}>
              High-competition Hyderabad sectors reward websites that load in under 1.5 seconds, eliminate duplicate URL cannibalization, align local NAP citations, and answer real buyer intent cleanly.
            </p>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22 }}>
            {SEO_PILLARS.map((item, idx) => (
              <Reveal key={item.tag} delay={(idx % 3) * 60}>
                <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                  <div className="cx-badge" style={{ marginBottom: 18, alignSelf: 'flex-start' }}>{item.tag}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px', letterSpacing: '-0.01em' }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'rgba(23,21,26,.76)' }}>{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ marginTop: 42, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/blog/ranking-local-commercial-keywords-hyderabad" className="cx-btn cx-btn-outline-ink">
                How We Rank Commercial Local Keywords →
              </Link>
              <Link to="/services/local-maps-gbp" className="cx-btn cx-btn-outline-ink">
                Local Maps &amp; GBP Service →
              </Link>
              <Link to="/industries/schools-colleges" className="cx-btn cx-btn-outline-ink">
                Schools &amp; Admission SEO →
              </Link>
              <Link to="/pricing" className="cx-btn cx-btn-outline-ink">
                SEO Retainer Pricing →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 02 · CORRIDOR TARGETING & 6-MONTH HORIZON — ink ──────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Telangana Coverage & Cadence" dark /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 44, maxWidth: 920 }}>
              Realistic timeline.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Hyper-local precision.</span>
            </h2>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 20, marginBottom: 48 }}>
            {TIMELINE.map((t, i) => (
              <Reveal key={t.phase} delay={i * 70}>
                <div style={{ border: '1px solid rgba(255,216,77,.35)', borderRadius: 16, padding: '28px 26px', background: 'rgba(255,255,255,.03)', height: '100%', boxSizing: 'border-box' }}>
                  <div style={mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 10 })}>{t.phase}</div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px', color: '#F4F2EC' }}>{t.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'rgba(244,242,236,.75)' }}>{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="cx-grid2" style={{ gap: 20 }}>
            {HYD_CORRIDORS.map((c, idx) => (
              <Reveal key={c.area} delay={(idx % 2) * 60}>
                <div style={{ border: '1px solid rgba(244,242,236,.18)', borderRadius: 16, padding: '22px 24px', background: 'rgba(255,255,255,.02)' }}>
                  <div style={{ fontWeight: 800, fontSize: 17, color: '#FFD84D', marginBottom: 8 }}>{c.area}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(244,242,236,.78)' }}>{c.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 42 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 16 })}>
              VERIFIED HYDERABAD WEBSITES BACKED BY CLEAN SEO ARCHITECTURE
            </div>
            <FeaturedProjectGrid items={SEO_HYD_CASES} dark columns={3} />
          </div>

          <Reveal>
            <div style={{ marginTop: 40, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/digital-marketing-agency-hyderabad" className="cx-btn cx-btn-yellow">
                Hyderabad Full-Funnel Marketing Hub →
              </Link>
              <Link to="/website-development-company-hyderabad" className="cx-btn cx-btn-outline-cream">
                Hyderabad Website Engineering →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ MAP BAND ────────────────────────────── */}
      <HyderabadHqBand
        secNum="03"
        contextNote="Review your current Search Console data, technical crawl audit, and local Map Pack opportunities directly with our Hyderabad SEO specialists."
      />

      {/* ── 04 · SEO HYDERABAD FAQ — white ──────────────────────── */}
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n="04" label="Clear Answers" /></Reveal>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
                  Hyderabad SEO<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>questions answered.</span>
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="cx-lead" style={{ marginBottom: 28 }}>
                  Straight engineering answers on Core Web Vitals, timelines, toxic link recovery, and transparent monthly pricing.
                </p>
              </Reveal>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="seo_hyderabad_faq" className="cx-btn cx-btn-ink">
                  Discuss SEO on WhatsApp →
                </a>
                <Link to="/blog/digital-marketing-pricing-hyderabad-2026" className="cx-btn cx-btn-outline-ink">
                  View 2026 Cost Guide →
                </Link>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {SEO_HYD_FAQS.map((f, i) => (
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
      {/* ── 05 · TECHNICAL & LOCAL SEO AUDIT — indigo ──────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="05" label="Technical SEO Audit" dark /></Reveal>
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Get a real SEO<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>crawl &amp; ranking plan.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520, marginBottom: 28 }}>
                  Send your domain for a free Core Web Vitals, redirect equity, Map Pack, and commercial keyword breakdown — or schedule a 30-min call directly.
                </p>
              </Reveal>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/pricing" className="cx-btn cx-btn-yellow">Compare SEO Plans →</Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="seo_hyd_bottom_calendly" className="cx-btn cx-btn-outline-cream">Book 30-Min Call →</a>
              </div>
            </div>
            <Reveal delay={100}>
              <QuickAuditBox
                source="seo_hyderabad_inline_audit"
                defaultGoal="Technical & Local SEO Audit"
                heading="Request a Free Hyderabad SEO Audit"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeoCompanyHyderabadPage;
