import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import industries from '../data/industries';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">{`${industries.length} industries · ${PROOF_FACTS.brandsServed} brands served since ${PROOF_FACTS.foundingYear}`}</p>
            <h1 className="h1">
              Industry growth systems. <br />
              <em>Built for real buyer intent<Dot /></em>
            </h1>
            <p className="lede">
              Every industry has a different customer journey, a different sales cycle, and a different way people
              decide to buy. We've built systems for all of it.
            </p>
          </div>
        </div>
      </section>

      {/* ── 01 · INDUSTRIES GRID ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Pick your industry</SecLabel>
            <h2 className="h2">
              Battle-tested systems.<br />
              <span className="dim">Built for your market<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Choose your industry to see the exact playbook: the problems we fix, the system we deploy, and the
                numbers it produces.
              </p>
            </div>
          </Rv>

          <div className="pts">
            {industries.map((ind, i) => (
              <Link className="pt" key={ind.slug} to={`/industries/${ind.slug}`}>
                <div className="pt-k">{String(i + 1).padStart(2, '0')}</div>
                <div className="pt-t">{ind.title}</div>
                <p style={{ flex: 1 }}>{noDash(ind.heroSub)}</p>
                <div className="pt-go" style={{ marginTop: 18 }}>
                  <span className="tag">{`${ind.metrics[0].value} ${ind.metrics[0].label}`}</span>
                  <Arr />
                </div>
              </Link>
            ))}
          </div>

          <div>
            <div className="sub-h">PRODUCTION WEBSITES SHIPPED ACROSS VERTICALS</div>
            <FeaturedProjectGrid items={INDUSTRY_BUILDS} columns={3} />
          </div>
        </div>
      </section>

      {/* ── 02 · PLAYBOOK + FAQ ── */}
      <section className="sec nx">
        <div className="wrap">
          <div className="faq">
            <div className="faq-side">
              <SecLabel n="02">Vertical playbook &amp; FAQ</SecLabel>
              <h2 className="h2">
                Why industry-specific growth architecture wins
              </h2>
              <p className="lede">
                A hospital network, a luxury hotel, a CBSE campus, and a D2C apparel label buy traffic differently and close revenue differently. We map search intent, paid creative, conversion pages, and CRM automation to each industry.
              </p>
              <div className="more" style={{ marginTop: 24, paddingTop: 0, borderTop: 0 }}>
                <Link to="/services/search-engine-optimization">
                  Search Engine Optimization
                </Link>
                <Link to="/services/paid-social-ads">
                  Meta & Social Ads
                </Link>
                <Link to="/services/custom-websites">
                  Custom Web Engineering
                </Link>
                <Link to="/digital-marketing-agency-hyderabad">
                  Hyderabad Agency Hub
                </Link>
              </div>
            </div>
            <div className="pts pts-2">
              {INDUSTRY_PILLARS.map((item, idx) => (
                <div className="pt" key={item.title}>
                  <p className="pt-k" style={{ margin: 0 }}>
                    {`0${idx + 1}`}
                  </p>
                  <h3 className="pt-t">{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pts pts-2 gap-top">
            {INDUSTRY_FAQS.map((faq) => (
              <div className="pt" key={faq.q}>
                <h3 className="pt-t" style={{ marginTop: 0 }}>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>

          <div>
            <div className="sub-h">PRODUCTION WEBSITES SHIPPED ACROSS VERTICALS</div>
            <FeaturedProjectGrid items={INDUSTRY_BUILDS} columns={3} />
          </div>
        </div>
      </section>

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel n="03">Not listed?</SecLabel>
            <h2 className="h2 h2-xl">
              Your industry<br />
              <span className="dim">isn't listed?</span>
            </h2>
            <p className="lede">
              Tell us what you do. If there's growth to be had, we'll find it.
            </p>
            <div className="cta-row">
              <a
                className="btn btn-paper"
                href={waLink("Hi! I want to discuss growth for my business.")}
                target="_blank" rel="noreferrer"
              >
                Let's talk <Arr />
              </a>
              <span className="fine">FREE AUDIT · NO CONTRACTS</span>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default IndustriesPage;
