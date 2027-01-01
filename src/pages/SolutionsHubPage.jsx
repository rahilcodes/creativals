import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { getCollectionManifest } from '../data/programmaticLoader';
import {
  AuditConsultationBand,
  FAQSection,
  ProgrammaticHero,
} from '../components/ui/ProgrammaticSections';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { PROOF_FACTS } from '../config/organization';

const SERVICE_LABELS = {
  seo: 'SEO & Organic',
  'local-seo': 'Local SEO & Maps',
  'technical-seo': 'Technical SEO',
  'ai-seo-geo': 'AI Search (GEO)',
  'google-ads': 'Google Ads PPC',
  'meta-ads': 'Meta Paid Social',
  'social-media': 'Social Media',
  shopify: 'Shopify Stores',
  'custom-websites': 'Custom Websites',
  wordpress: 'WordPress',
  branding: 'Brand Identity',
  'whatsapp-automation': 'WhatsApp API',
  'crm-automation': 'CRM Automation',
  cro: 'Conversion (CRO)',
};

const VERTICAL_LABELS = {
  'schools-colleges': 'Schools & Colleges',
  healthcare: 'Healthcare & Clinics',
  dental: 'Dental Practices',
  'real-estate': 'Real Estate',
  'ecommerce-brands': 'E-Commerce & D2C',
  'hotels-resorts': 'Hotels & Resorts',
  restaurants: 'Restaurants & Cafes',
  'b2b-enterprise': 'B2B & Enterprise',
  'saas-tech': 'B2B SaaS & Tech',
  fitness: 'Fitness & Wellness',
  'travel-tourism': 'Travel & Tourism',
  'interior-design': 'Interior Design',
  automotive: 'Automotive',
  'professional-services': 'Legal & Advisory',
  coworking: 'Coworking Spaces',
};

const VERTICAL_PILLARS = [
  {
    kicker: 'Intent & Funnel Physics',
    title: 'Channel mechanics calibrated to buyer urgency',
    body: 'Emergency dental and lockout searches convert on mobile click-to-call within minutes, whereas CBSE school admissions, RERA luxury villas, and B2B SaaS evaluations require multi-touch landing pages, prospectus or floor-plan microsites, and CRM follow-up sequences across 30 to 120 days.',
  },
  {
    kicker: 'Regulatory Guardrails',
    title: 'Compliant copy, tracking & disclosures out of the box',
    body: 'Generic agencies trigger ad disapprovals and compliance risk. Our vertical blueprints embed NMC/HIPAA privacy hygiene for healthcare, RERA project numbers for property developers, CBSE/UGC transparency for institutions, FSSAI/OTA parity rules for hospitality, and Bar Council / ICAI standards for professional practices.',
  },
  {
    kicker: 'Margin & Unit Economics',
    title: 'KPIs tied to net contribution rather than vanity clicks',
    body: 'Restaurants and hotels cannot survive paying 25–30% aggregator commissions indefinitely, while Indian D2C brands bleed cash on unverified Cash-on-Delivery RTOs. Every blueprint aligns acquisition channels directly with direct booking share, COD confirmation rates, SQL pipeline cost, or enrolled seat value.',
  },
  {
    kicker: 'Engineering + AI Readiness',
    title: 'Fast Core Web Vitals and structured entity schema',
    body: 'Every solution pairs sub-2-second mobile rendering with clean JSON-LD schema (Service, FAQPage, LocalBusiness, Product) and unblocked AI crawler architecture so brands earn visibility across Google Search, Map Packs, ChatGPT, and Perplexity.',
  },
];

const PROOF_CLUSTERS = [
  {
    sector: 'Education & EdTech',
    summary: 'Multi-campus engineering portals, CBSE K-12 admissions funnels, NEP 2020 EdTech product UX, and school bundle commerce.',
    links: [
      { to: '/case-studies/cmr-group-institutions', label: 'CMR Group (6+ Campuses)' },
      { to: '/clients/saadhya-global-school', label: 'Saadhya Global School' },
      { to: '/case-studies/aakash-institute', label: 'Aakash Regional Funnels' },
      { to: '/case-studies/learniz', label: 'Learniz EdTech' },
    ],
  },
  {
    sector: 'Healthcare & Dental',
    summary: 'Trust-first multispeciality clinic UX, treatment Map Pack SEO, and sanctuary postnatal care websites across India and Malaysia.',
    links: [
      { to: '/clients/dr-keertis-dental', label: "Dr. Keerti's Dental" },
      { to: '/case-studies/embun-teratai', label: 'Embun Teratai (MY)' },
    ],
  },
  {
    sector: 'Real Estate & Interiors',
    summary: 'Next.js RERA-verified property portals, US MLS brokerages, Guyana commercial real estate, and interactive interior price calculators.',
    links: [
      { to: '/case-studies/nexhouz', label: 'NexHouz PropTech' },
      { to: '/case-studies/one-stop-realty', label: 'One Stop Realty (GY)' },
      { to: '/case-studies/gore-rabell', label: 'Gore-Rabell (FL, US)' },
      { to: '/case-studies/amego-home-studio', label: 'Amego Home Studio' },
      { to: '/clients/elite-architecture', label: 'Elite Architecture' },
    ],
  },
  {
    sector: 'Hospitality, Dining & Travel',
    summary: 'OTA-independent hotel booking sites, Shamshabad airport stays, seasonal F&B bursts, Florida dining, and pilgrimage/city tour funnels.',
    links: [
      { to: '/case-studies/glampinn-valley', label: 'Glampinn Valley' },
      { to: '/case-studies/hotel-sky-international', label: 'Hotel Sky International' },
      { to: '/case-studies/pista-house', label: 'Pista House Campaigns' },
      { to: '/clients/crazee-marios', label: 'Crazee Marios (US)' },
      { to: '/clients/tour-hyderabad', label: 'Tour Hyderabad' },
      { to: '/clients/rawdah-express', label: 'Rawdah Express (US)' },
    ],
  },
  {
    sector: 'E-Commerce, Auto & Fitness',
    summary: 'Shopify D2C fashion & specialty coffee stores, WooCommerce retail, dealership video CRM funnels, and Malaysian sports league hubs.',
    links: [
      { to: '/clients/brewed-roots-coffee', label: 'Brewed Roots Coffee (US)' },
      { to: '/clients/lady-fauzia', label: 'Lady Fauzia Shopify' },
      { to: '/clients/motoysss', label: 'Motoysss Retail' },
      { to: '/case-studies/mra-motors', label: 'MRA Motors Auto' },
      { to: '/clients/bpl-baseball', label: 'BPL Baseball (MY)' },
    ],
  },
  {
    sector: 'B2B, SaaS, Legal & Coworking',
    summary: 'AI answer-engine interfaces, FEA/CFD technical B2B sites, Bar Council compliant law firms, CPA portals, and Kondapur coworking hubs.',
    links: [
      { to: '/clients/ansera', label: 'Ansera AI (US)' },
      { to: '/case-studies/curlvee', label: 'CurlVee Techno Labs' },
      { to: '/clients/quadri-law-firm', label: 'Quadri Law Firm' },
      { to: '/clients/dg-consultancy', label: 'DG Consultancy (GY)' },
      { to: '/clients/nexdesk', label: 'Nexdesk Coworking' },
    ],
  },
];

const HUB_FAQS = [
  {
    q: 'Why does Creativals publish separate blueprints for each Service and Industry pair?',
    a: 'Channel tactics break when copied blindly across sectors. Ranking a multispeciality dental clinic in Google Maps requires different schema, E-E-A-T credentials, and booking UX than scaling a Shopify apparel store or generating RERA-compliant real estate site visits. Each solution page documents the exact compliance rules, KPI benchmarks, and conversion architecture for that intersection.',
  },
  {
    q: 'Are these industry playbooks backed by real Creativals client deployments?',
    a: 'Yes. We restrict our solutions matrix strictly to the 15 verticals backed by verified live builds and campaign deployments in our 43+ client portfolio and 18 flagship case studies across India, the USA, Canada, Malaysia, Australia, and Guyana.',
  },
  {
    q: 'Can we combine multiple services for our industry into one retainer?',
    a: 'Yes. Most clients pair a foundational web or CRO build (Custom React/Next.js, WordPress, or Shopify) with organic acquisition (SEO, Local Maps, or AI Search GEO) and automated WhatsApp/CRM lead routing so no paid or organic inquiry leaks after hours.',
  },
  {
    q: 'How do you handle regulated sectors like healthcare, legal, finance, and real estate?',
    a: 'Every regulated vertical blueprint builds statutory compliance directly into site copy, disclaimers, ad creative review, and lead-capture consent—including NMC/HIPAA boundaries, Bar Council / ICAI rules, RERA registration visibility, and GDPR/DPDP consent logging.',
  },
  {
    q: 'What happens after we request a vertical scope brief?',
    a: 'Our senior engineering and growth leads in Kondapur, Hyderabad review your current domain, competitor visibility, and funnel bottlenecks, then respond within 2 business hours with a scoped 90-day roadmap and transparent monthly or sprint pricing.',
  },
];

const parseSolutionMeta = (item) => {
  const parts = (item.slug || '').split('-for-');
  const serviceKey = parts.length === 2 ? parts[0] : '';
  const verticalKey = parts.length === 2 ? parts[1] : '';
  return {
    ...item,
    serviceKey,
    verticalKey,
    serviceLabel: SERVICE_LABELS[serviceKey] || item.tags?.[0] || 'Growth System',
    verticalLabel: VERTICAL_LABELS[verticalKey] || item.category || item.tags?.[1] || 'Verified Vertical',
  };
};

const SolutionsHubPage = () => {
  const rawItems = getCollectionManifest('solutions');
  const items = useMemo(() => rawItems.map(parseSolutionMeta), [rawItems]);

  const [selectedService, setSelectedService] = useState('all');
  const [selectedVertical, setSelectedVertical] = useState('all');

  useSEO({
    title: 'Industry Growth Solutions Matrix | Creativals',
    description:
      'Explore 75 vertical-specific SEO, Google Ads, custom web, Shopify, and WhatsApp automation blueprints backed by verified Creativals client proof.',
    keywords:
      'industry seo solutions, vertical web development, sector digital marketing agency, creativals solutions matrix',
    noindex: items.length === 0,
    schema: [faqSchema(HUB_FAQS)].filter(Boolean),
  });

  const serviceOptions = useMemo(() => {
    const keys = Array.from(new Set(items.map((i) => i.serviceKey).filter(Boolean)));
    const ordered = Object.keys(SERVICE_LABELS).filter((k) => keys.includes(k));
    return ordered.map((k) => ({ key: k, label: SERVICE_LABELS[k] }));
  }, [items]);

  const verticalOptions = useMemo(() => {
    const keys = Array.from(new Set(items.map((i) => i.verticalKey).filter(Boolean)));
    const ordered = Object.keys(VERTICAL_LABELS).filter((k) => keys.includes(k));
    return ordered.map((k) => ({ key: k, label: VERTICAL_LABELS[k] }));
  }, [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (it) =>
          (selectedService === 'all' || it.serviceKey === selectedService) &&
          (selectedVertical === 'all' || it.verticalKey === selectedVertical)
      ),
    [items, selectedService, selectedVertical]
  );

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Service × Verified Industry Matrix"
        h1="Growth Solutions"
        h1Accent="tailored by vertical."
        heroSub="Sector-engineered blueprints pairing Creativals web architecture, SEO/GEO, paid acquisition, and WhatsApp/CRM automation with your industry's compliance rules, buyer cycle, and margin structure."
        primaryCtaLabel="Request Vertical Scope →"
        primaryCtaTo="/contact"
        stats={[
          { v: `${items.length || 75}`, l: 'Vertical Blueprints' },
          { v: '14', l: 'Core Capabilities' },
          { v: '15', l: 'Verified Industries' },
          { v: '43+', l: 'Live Client Builds' },
        ]}
      />

      {/* ── SECTION 01: FILTERABLE SOLUTIONS MATRIX ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <header className="sec-head">
            <SecLabel n="01">Filterable service × industry directory</SecLabel>
            <h2 className="h2">
              Find your exact<br />
              <span className="dim">channel × sector playbook<Dot /></span>
            </h2>
            <div className="sec-side">
              <div className="pg-count">
                <span className="fine">
                  {`Showing ${filtered.length} of ${items.length} Solutions`}
                </span>
                {(selectedService !== 'all' || selectedVertical !== 'all') && (
                  <button
                    type="button"
                    className="btn btn-line btn-sm"
                    onClick={() => {
                      setSelectedService('all');
                      setSelectedVertical('all');
                    }}
                  >
                    Reset Filters ×
                  </button>
                )}
              </div>
            </div>
          </header>

          {serviceOptions.length > 0 && (
            <div>
              <div className="filter-l">
                {`Filter by Capability (${serviceOptions.length})`}
              </div>
              <div className="filters" style={{ marginBottom: 20 }}>
                <button
                  type="button"
                  onClick={() => setSelectedService('all')}
                  aria-pressed={selectedService === 'all'}
                  className={selectedService === 'all' ? 'is-on' : undefined}
                >
                  All Services
                </button>
                {serviceOptions.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedService(opt.key)}
                    aria-pressed={selectedService === opt.key}
                    className={selectedService === opt.key ? 'is-on' : undefined}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {verticalOptions.length > 0 && (
            <div>
              <div className="filter-l">
                {`Filter by Verified Vertical (${verticalOptions.length})`}
              </div>
              <div className="filters">
                <button
                  type="button"
                  onClick={() => setSelectedVertical('all')}
                  aria-pressed={selectedVertical === 'all'}
                  className={selectedVertical === 'all' ? 'is-on' : undefined}
                >
                  All Verticals
                </button>
                {verticalOptions.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedVertical(opt.key)}
                    aria-pressed={selectedVertical === opt.key}
                    className={selectedVertical === opt.key ? 'is-on' : undefined}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="panel" style={{ maxWidth: 740 }}>
              <h3 className="panel-t">
                {items.length === 0 ? 'Vertical Solutions Directory Updating' : 'No Matching Combination'}
              </h3>
              <p>
                {items.length === 0
                  ? `Browse our ${PROOF_FACTS.serviceCount} core services and verified industry pages while the full solutions index builds.`
                  : 'Try clearing one filter or request a tailored custom scope directly from our Kondapur engineering & growth desk.'}
              </p>
              <div className="btn-row" style={{ marginTop: 20 }}>
                <Link to="/services" className="btn btn-ink btn-sm">
                  Browse Services <Arr />
                </Link>
                <Link to="/industries" className="btn btn-line btn-sm">
                  Browse Industries <Arr />
                </Link>
              </div>
            </div>
          ) : (
            <div className="pts">
              {filtered.map((item) => (
                <Link key={item.slug || item.route} to={item.route} className="pt">
                  <div className="pg-row">
                    <span className="pt-k">
                      {item.serviceLabel}
                    </span>
                    <span className="tag">
                      {item.verticalLabel}
                    </span>
                  </div>
                  <h3 className="pt-t">
                    {noDash(item.h1 || item.title)}
                  </h3>
                  {item.heroSub && (
                    <p>
                      {noDash(item.heroSub)}
                    </p>
                  )}
                  <span className="pg-go">
                    Inspect Blueprint <Arr />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 02: VERTICAL ENGINEERING METHODOLOGY ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Why vertical specialization wins</SecLabel>
            <h2 className="h2">
              Built around sector compliance,<br />
              <span className="dim">not generic checklists<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                {`Every vertical in our matrix combines live deployment insights from our ${PROOF_FACTS.brandsServed} brand engagements across ${PROOF_FACTS.countriesServedCount} countries (India, the USA, Canada, the UAE, Malaysia, Australia, and Guyana), eliminating wasted ad spend, slow mobile experiences, and regulatory friction.`}
              </p>
            </div>
          </Rv>
          <div className="pts pts-2">
            {VERTICAL_PILLARS.map((pillar) => (
              <Rv key={pillar.title} className="pt">
                <div className="pt-k">
                  {pillar.kicker}
                </div>
                <h3 className="pt-t">
                  {pillar.title}
                </h3>
                <p>
                  {pillar.body}
                </p>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 03: VERIFIED PROOF SUMMARY BY VERTICAL ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="03">Verified portfolio backing</SecLabel>
            <h2 className="h2">
              Real builds across<br />
              <span className="dim">every listed sector<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Inspect live client profiles and flagship case studies behind our 15 vertical tracks, every domain verified and audited with zero fabricated case numbers or unbacked industries.
              </p>
            </div>
          </Rv>
          <div className="pts">
            {PROOF_CLUSTERS.map((cluster) => (
              <div key={cluster.sector} className="pt">
                <div className="pt-k">
                  {cluster.sector}
                </div>
                <p>
                  {cluster.summary}
                </p>
                <div className="pg-links">
                  {cluster.links.map((lnk) => (
                    <Link key={lnk.to} to={lnk.to}>
                      {lnk.label}
                      <Arr />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        faqs={HUB_FAQS}
        secNum="04"
        heading="Solutions Matrix FAQs"
        subtitle="How Creativals structures vertical execution, compliance guardrails, and verified proof across 14 growth services."
      />

      <AuditConsultationBand source="solutions_hub" />
    </div>
  );
};

export default SolutionsHubPage;
