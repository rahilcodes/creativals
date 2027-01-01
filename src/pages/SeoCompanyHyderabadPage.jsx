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
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Kondapur HQ · Technical &amp; Local SEO · Telangana</p>
            <h1 className="h1">
              SEO company <br />
              <em>in Hyderabad<Dot /></em>
            </h1>
            <p className="lede">
              Backed by global engineering standards, our Kondapur SEO team fixes mobile Core Web Vitals, reclaims lost search equity, optimizes Google Maps visibility across Hyderabad, and builds compounding non-branded organic pipeline, without fake #1 guarantees.
            </p>
            <div className="phero-cta">
              <a
                className="btn btn-ink"
                href={waLink('Hi Creativals! I want a technical & local SEO audit for our Hyderabad business.')}
                target="_blank"
                rel="noreferrer"
                data-track-location="seo_hyderabad_hero"
              >
                Request Hyderabad SEO Audit <Arr />
              </a>
              <Link className="btn btn-line" to="/services/search-engine-optimization">
                Global SEO Capabilities <Arr />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · SIX-LAYER SEO ARCHITECTURE ──────────────────────── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">SEO Methodology</SecLabel>
            <h2 className="h2">
              Search architecture built for<br />
              <span className="dim">Google &amp; AI answers<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                High-competition Hyderabad sectors reward websites that load in under 1.5 seconds, eliminate duplicate URL cannibalization, align local NAP citations, and answer real buyer intent cleanly.
              </p>
            </div>
          </Rv>

          <div className="pts">
            {SEO_PILLARS.map((item) => (
              <Rv className="pt" key={item.tag}>
                <div className="pt-k">{item.tag}</div>
                <h3 className="pt-t">{item.title}</h3>
                <p>{item.body}</p>
              </Rv>
            ))}
          </div>

          <Rv className="more">
            <Link to="/blog/ranking-local-commercial-keywords-hyderabad">
              How We Rank Commercial Local Keywords <Arr />
            </Link>
            <Link to="/services/local-maps-gbp">
              Local Maps &amp; GBP Service <Arr />
            </Link>
            <Link to="/industries/schools-colleges">
              Schools &amp; Admission SEO <Arr />
            </Link>
            <Link to="/pricing">
              SEO Retainer Pricing <Arr />
            </Link>
          </Rv>
        </div>
      </section>

      {/* ── 02 · CORRIDOR TARGETING & 6-MONTH HORIZON ────────────── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Telangana Coverage &amp; Cadence</SecLabel>
            <h2 className="h2">
              Realistic timeline.<br />
              <span className="dim">Hyper-local precision<Dot /></span>
            </h2>
          </Rv>

          <div className="pts">
            {TIMELINE.map((t) => (
              <Rv className="pt" key={t.phase}>
                <div className="pt-k">{t.phase}</div>
                <h3 className="pt-t">{t.title}</h3>
                <p>{t.desc}</p>
              </Rv>
            ))}
          </div>

          <div className="pts pts-2 gap-top">
            {HYD_CORRIDORS.map((c) => (
              <Rv className="pt" key={c.area}>
                <div className="pt-t" style={{ marginTop: 0 }}>{c.area}</div>
                <p>{c.focus}</p>
              </Rv>
            ))}
          </div>

          <div>
            <div className="sub-h">
              VERIFIED HYDERABAD WEBSITES BACKED BY CLEAN SEO ARCHITECTURE
            </div>
            <FeaturedProjectGrid items={SEO_HYD_CASES} columns={3} />
          </div>

          <Rv className="more">
            <Link className="is-all" to="/digital-marketing-agency-hyderabad">
              Hyderabad Full-Funnel Marketing Hub <Arr />
            </Link>
            <Link to="/website-development-company-hyderabad">
              Hyderabad Website Engineering <Arr />
            </Link>
            <Link to="/digital-marketing-agency-for-small-businesses">
              Small Business Digital Marketing <Arr />
            </Link>
            <Link to="/branding-agency-hyderabad">
              Branding Agency Hyderabad <Arr />
            </Link>
            <Link to="/social-media-marketing-agency-hyderabad">
              Social Media Marketing Hyderabad <Arr />
            </Link>
            <Link to="/services/website-maintenance">
              Website Maintenance &amp; Care <Arr />
            </Link>
          </Rv>
        </div>
      </section>

      {/* ── 03 · KONDAPUR HQ MAP BAND ────────────────────────────── */}
      <HyderabadHqBand
        secNum="03"
        contextNote="Review your current Search Console data, technical crawl audit, and local Map Pack opportunities directly with our Hyderabad SEO specialists."
      />

      {/* ── 04 · SEO HYDERABAD FAQ ───────────────────────────────── */}
      <section className="sec nx">
        <div className="wrap faq">
          <Rv className="faq-side">
            <SecLabel n="04">Clear Answers</SecLabel>
            <h2 className="h2">
              Hyderabad SEO<br />
              <span className="dim">questions answered<Dot /></span>
            </h2>
            <p className="lede">
              Straight engineering answers on Core Web Vitals, timelines, toxic link recovery, and transparent monthly pricing.
            </p>
            <div className="btn-row">
              <a className="btn btn-ink" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="seo_hyderabad_faq">
                Discuss SEO on WhatsApp <Arr />
              </a>
              <Link className="btn btn-line" to="/blog/digital-marketing-pricing-hyderabad-2026">
                View 2026 Cost Guide <Arr />
              </Link>
            </div>
          </Rv>
          <div className="faq-list">
            {SEO_HYD_FAQS.map((f, i) => (
              <details key={f.q} className="qa" open={i === 0}>
                <summary><h3>{noDash(f.q)}</h3><span className="qa-i">+</span></summary>
                <p>{noDash(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · TECHNICAL & LOCAL SEO AUDIT: closing band ───────── */}
      <section className="cta nx">
        <div className="wrap">
          <div className="hb-split">
            <Rv>
              <SecLabel n="05">Technical SEO Audit</SecLabel>
              <h2 className="h2">
                Get a real SEO<br />
                <span className="dim">crawl &amp; ranking plan<Dot /></span>
              </h2>
              <p className="lede">
                Send your domain for a free Core Web Vitals, redirect equity, Map Pack, and commercial keyword breakdown, or schedule a 30-min call directly.
              </p>
              <div className="cta-row">
                <Link className="btn btn-paper" to="/pricing">Compare SEO Plans <Arr /></Link>
                <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="seo_hyd_bottom_calendly">Book 30-Min Call <Arr /></a>
              </div>
            </Rv>
            <QuickAuditBox
              source="seo_hyderabad_inline_audit"
              defaultGoal="Technical & Local SEO Audit"
              heading="Request a Free Hyderabad SEO Audit"
            />
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default SeoCompanyHyderabadPage;
