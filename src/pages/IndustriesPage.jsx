import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import industries from '../data/industries';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import { faqSchema } from '../config/schema';
import { PROOF_FACTS } from '../config/organization';

const INDUSTRY_BUILDS = [
  { slug: 'ansera', casePath: '/clients/ansera', client: 'Ansera AI (SaaS)', domain: 'ansera.ai', country: 'USA', industry: 'B2B SaaS & Tech', summary: 'AI Answer Engine web presence engineered for conversion & product clarity.', desktopImg: '/work/ansera-desktop.webp', mobileImg: '/work/ansera-mobile.webp', creditVerified: false },
  { slug: 'cmr-group-institutions', casePath: '/case-studies/cmr-group-institutions', client: 'CMR Group (Education)', domain: 'cmrgroup.edu.in', country: 'India', industry: 'Multi-Campus Education', summary: 'Multi-campus institutional web ecosystem engineered for admissions scale.', desktopImg: '/work/cmr-group-desktop.webp', mobileImg: '/work/cmr-group-mobile.webp', creditVerified: true },
  { slug: 'dr-keertis-dental', casePath: '/clients/dr-keertis-dental', client: "Dr. Keerti's Dental", domain: 'drkeertisdental.com', country: 'India', industry: 'Healthcare & Clinics', summary: 'Specialty clinical booking experience paired with local Maps visibility.', desktopImg: '/work/dr-keertis-dental-desktop.webp', mobileImg: '/work/dr-keertis-dental-mobile.webp', creditVerified: false },
];

const INDUSTRY_PILLARS = [
  {
    title: 'Channel Fit Before Spend',
    body: 'Education and healthcare capture demand through Google Search and Maps first, while restaurants and DTC ecommerce scale faster on visual Reels and catalog retargeting.',
  },
  {
    title: 'Vertical Landing Pages',
    body: 'Instead of routing paid clicks to generic pages, each industry receives conversion funnels structured around campus tours, OPD bookings, floor plans, or direct room rates.',
  },
  {
    title: 'Lead Quality & CRM Loop',
    body: 'Cost per lead drops in value when sales teams waste hours on junk inquiries. We wire WhatsApp routing, CRM stages, and offline conversion signals into ad optimization.',
  },
  {
    title: 'Compounding Organic Authority',
    body: 'Paid campaigns deliver velocity within weeks while local SEO, structured schema, and buyer guides lower blended acquisition cost quarter over quarter.',
  },
];

const INDUSTRY_FAQS = [
  {
    q: 'Why does Creativals split growth strategy by industry vertical?',
    a: 'Buyer trust, compliance rules, sales cycle length, and unit economics vary sharply across hospitals, real estate developers, schools, and ecommerce stores. Vertical-specific funnels outperform generic templates because messaging matches exact buyer objections.',
  },
  {
    q: 'How do you handle high-consideration vs impulse buying cycles?',
    a: 'For high-consideration sectors like real estate, B2B software, and colleges, we combine search intent capture with multi-touch WhatsApp, case study proof, and CRM follow-ups. For restaurants, hospitality, and ecommerce, we optimize visual hook velocity and direct checkout friction.',
  },
  {
    q: 'Do industry engagements include both website engineering and paid media?',
    a: 'Yes. We pair technical web engineering (fast landing pages, Shopify or custom portals, Core Web Vitals optimization) with Google Ads, Meta Ads, and organic SEO under one attribution dashboard.',
  },
  {
    q: 'Does Creativals work with both local and international brands in each vertical?',
    a: 'Yes. Operating from our Kondapur, Hyderabad headquarters, our vertical playbooks serve regional Indian hospitals, schools, real estate developers, and hospitality groups alongside D2C and SaaS brands across the US, UK, Canada, UAE, and Australia.',
  },
];

const IndustriesPage = () => {
  useSEO({
    title: 'Industry-Specific Digital Growth Systems | Creativals',
    description: 'Custom marketing, SEO, web, and conversion architecture built for healthcare, real estate, education, hospitality, ecommerce, and B2B brands worldwide.',
    keywords: 'industry digital marketing agency, healthcare marketing, real estate lead generation, education marketing agency, ecommerce growth systems',
    schema: [faqSchema(INDUSTRY_FAQS)].filter(Boolean),
  });

  return (
    <div>
      {/* ── 01 · HERO (indigo) ─────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 140, paddingBottom: 96 }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 34 })}>
              {`${industries.length} industries · ${PROOF_FACTS.brandsServed} brands served since ${PROOF_FACTS.foundingYear}`}
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="cx-display cx-h1" style={{ maxWidth: 1000 }}>
              Industry growth systems.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Built for real buyer intent.</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 620, marginTop: 30 }}>
              Every industry has a different customer journey, a different sales cycle, and a different way people
              decide to buy. We've built systems for all of it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 02 · INDUSTRIES GRID (cream) ───────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Pick your industry" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Battle-tested systems.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Built for your market.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="cx-lead" style={{ maxWidth: 620, marginBottom: 60 }}>
              Choose your industry to see the exact playbook — the problems we fix, the system we deploy, and the
              numbers it produces.
            </p>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22 }}>
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 3) * 60}>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="cx-card-invert"
                  style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', height: '100%', boxSizing: 'border-box' }}
                >
                  <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(23,21,26,.78)', marginBottom: 14 })}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.01em', marginBottom: 12 }}>{ind.title}</div>
                  <p style={{ margin: '0 0 22px', fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.82)', flex: 1 }}>{ind.heroSub}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <span className="cx-badge">{`${ind.metrics[0].value} ${ind.metrics[0].label}`}</span>
                    <span style={{ fontWeight: 900, fontSize: 20 }}>→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 52 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', textTransform: 'uppercase', marginBottom: 16 })}>
              PRODUCTION WEBSITES SHIPPED ACROSS VERTICALS
            </div>
            <FeaturedProjectGrid items={INDUSTRY_BUILDS} columns={3} />
          </div>
        </div>
      </section>

      {/* ── 03 · FINAL CTA (ink) ───────────────────────────────── */}
      <section style={{ background: '#FFFFFF', color: '#17151A' }} className="py-20 md:py-28 px-6 md:px-14 border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <Reveal><SecNum n="02" label="Vertical playbook & FAQ" /></Reveal>
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ letterSpacing: '-0.025em' }}>
                Why industry-specific growth architecture wins
              </h2>
              <p className="mt-4 text-base text-[#17151A]/70 leading-relaxed">
                A hospital network, a luxury hotel, a CBSE campus, and a D2C apparel label buy traffic differently and close revenue differently. We map search intent, paid creative, conversion pages, and CRM automation to each industry.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/services/search-engine-optimization"
                  className="inline-flex items-center px-4 py-2 text-xs rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  style={mono()}
                >
                  Search Engine Optimization
                </Link>
                <Link
                  to="/services/paid-social-ads"
                  className="inline-flex items-center px-4 py-2 text-xs rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  style={mono()}
                >
                  Meta & Social Ads
                </Link>
                <Link
                  to="/services/custom-websites"
                  className="inline-flex items-center px-4 py-2 text-xs rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  style={mono()}
                >
                  Custom Web Engineering
                </Link>
                <Link
                  to="/digital-marketing-agency-hyderabad"
                  className="inline-flex items-center px-4 py-2 text-xs rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  style={mono()}
                >
                  Hyderabad Agency Hub
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {INDUSTRY_PILLARS.map((item, idx) => (
                <div key={item.title} className="p-6 rounded-2xl border border-black/10 bg-[#F4F2EC]">
                  <p className="text-xs uppercase tracking-widest text-[#17151A]/45" style={mono()}>
                    {`0${idx + 1}`}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#17151A]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#17151A]/70 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-black/10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRY_FAQS.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl border border-black/10 bg-[#F4F2EC]/70">
                <h3 className="text-base font-semibold text-[#17151A]">{faq.q}</h3>
                <p className="mt-2 text-sm text-[#17151A]/75 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 52 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', textTransform: 'uppercase', marginBottom: 16 })}>
              PRODUCTION WEBSITES SHIPPED ACROSS VERTICALS
            </div>
            <FeaturedProjectGrid items={INDUSTRY_BUILDS} columns={3} />
          </div>
        </div>
      </section>

      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Not listed?" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Your industry<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>isn't listed?</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520 }}>
                  Tell us what you do. If there's growth to be had, we'll find it.
                </p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <a
                  href={waLink("Hi! I want to discuss growth for my business.")}
                  target="_blank" rel="noreferrer"
                  className="cx-btn cx-btn-lg cx-btn-yellow"
                >
                  Let's talk →
                </a>
                <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .6 })}>FREE AUDIT · NO CONTRACTS</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
