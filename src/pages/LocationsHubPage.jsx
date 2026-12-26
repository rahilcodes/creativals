import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { COUNTRY_HUBS } from '../data/countryHubs';
import { FULL_ADDRESS, MAPS_DIRECTIONS_URL } from '../config/organization';
import { getCollectionManifest, hasCollectionItems } from '../data/programmaticLoader';
import {
  AuditConsultationBand,
  FAQSection,
  ProgrammaticHero,
} from '../components/ui/ProgrammaticSections';
import { Arr, Dot, SecLabel, noDash } from '../components/ui/ds';
import '../styles/pages/hubs.css';

const HYDERABAD_HQ_PAGES = [
  {
    slug: 'digital-marketing-agency-hyderabad',
    route: '/digital-marketing-agency-hyderabad',
    h1: 'Digital Marketing Agency Hyderabad',
    category: 'Hyderabad HQ',
    heroSub: 'Full-stack growth, SEO, paid acquisition, web builds, and WhatsApp automation from our Kondapur headquarters.',
    tags: ['hyderabad', 'telangana', 'hq'],
  },
  {
    slug: 'seo-company-hyderabad',
    route: '/seo-company-hyderabad',
    h1: 'SEO Company in Hyderabad',
    category: 'Hyderabad HQ',
    heroSub: 'Technical SEO, Core Web Vitals, schema architecture, and local Map Pack growth for Hyderabad businesses.',
    tags: ['hyderabad', 'seo', 'hq'],
  },
  {
    slug: 'website-development-company-hyderabad',
    route: '/website-development-company-hyderabad',
    h1: 'Website Development Company Hyderabad',
    category: 'Hyderabad HQ',
    heroSub: 'Custom React, Next.js, Gutenberg WordPress, and Shopify engineering built for sub-1.5s speed.',
    tags: ['hyderabad', 'web-dev', 'hq'],
  },
];

const LOCATION_HUB_FAQS = [
  {
    q: 'Does Creativals maintain physical branch offices in every listed state or city?',
    a: `No. Creativals operates exclusively from our single headquarters at ${FULL_ADDRESS}. We never rent virtual coworking mailboxes or list synthetic street pins. Every Indian state, Union Territory, and global metro hub is served transparently by dedicated remote engineering and growth pods with scheduled time-zone overlap.`,
  },
  {
    q: 'How are the 69 regional location hubs organized from the 9 country hubs?',
    a: 'Our 9 primary hubs (/in, /us, /uk, /ca, /ae, /au, /my, /gy, /fl) cover national and cluster markets with regional currency scoping and verified client portfolios. Inside /locations, we organize 28 Indian States, 8 Union Territories, 18 Indian commercial metros, and 15 global metros so buyers can inspect vernacular search dynamics, sector priorities, and collaboration windows.',
  },
  {
    q: 'Do you support vernacular Indian language SEO and regional buyer journeys?',
    a: 'Yes. Across Indian states and Tier-1/Tier-2 metros, search and WhatsApp buying journeys frequently blend English commercial terms with Hindi, Telugu, Marathi, Tamil, Kannada, Malayalam, Gujarati, Bengali, Punjabi, or Odia intent. We build clean bilingual/regional metadata, localized landing funnels, and WhatsApp scripts tuned to local buyer trust.',
  },
  {
    q: 'How do international metros in North America, Europe, GCC, and APAC collaborate with Kondapur HQ?',
    a: 'Dubai and Abu Dhabi sit just 1.5 hours behind IST for full-day overlap. Singapore, Kuala Lumpur, and Perth run 2.5 hours ahead of IST. London (08:30–14:30 GMT/BST), Toronto, New York, Miami, and Guyana receive structured daily morning/afternoon live standups backed by our US/Global desk (+1 628 628 4743) and India/GCC desk (+91 799 700 1700).',
  },
  {
    q: 'What currencies and engagement models are supported across regions?',
    a: 'Indian clients are scoped transparently in INR (₹) starting at ₹25,000/month retainers or fixed-milestone builds. International clients are quoted cleanly in USD ($), GBP (£), EUR (€), CAD ($), AED, AUD ($), MYR (RM), or SGD ($) with Day-1 ownership over code repositories, domains, and ad accounts.',
  },
];

const REGION_FILTERS = [
  { id: 'all', label: 'All Markets' },
  { id: 'country-hubs', label: 'Country Hubs (9)' },
  { id: 'indian-states', label: 'Indian States (28)' },
  { id: 'indian-uts', label: 'Union Territories (8)' },
  { id: 'indian-metros', label: 'Indian Metros (18)' },
  { id: 'global-metros', label: 'Global Metros (15)' },
];

function LocationCompactGrid({ items = [], ctaLabel = 'Explore Hub' }) {
  if (!items.length) return null;
  return (
    <div className="pts">
      {items.map((item) => (
        <Link key={item.route || item.slug} to={item.route} className="pt">
          {item.category && (
            <div className="pt-k">{noDash(item.category)}</div>
          )}
          <h3 className="pt-t">{noDash(item.h1 || item.title)}</h3>
          {item.heroSub && (
            <p style={{ flex: 1 }}>{noDash(item.heroSub)}</p>
          )}
          <div className="tlink hb-go">{ctaLabel}<Arr /></div>
        </Link>
      ))}
    </div>
  );
}

function matchesLocationQuery(item, normalizedQuery) {
  if (!normalizedQuery) return true;
  const hay = [
    item.h1,
    item.title,
    item.slug,
    item.category,
    item.heroSub,
    ...(Array.isArray(item.tags) ? item.tags : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return hay.includes(normalizedQuery);
}

const LocationsHubPage = () => {
  const [regionFilter, setRegionFilter] = useState('all');
  const [query, setQuery] = useState('');

  const strategic = getCollectionManifest('strategic-locations');
  const regional = getCollectionManifest('locations');
  const hasAnyLocations = hasCollectionItems('locations') || hasCollectionItems('strategic-locations');

  const countryItems = useMemo(
    () =>
      Object.values(COUNTRY_HUBS).map((h) => ({
        slug: h.code,
        route: h.path,
        h1: `${h.countryName} Hub (${h.path})`,
        category: h.eyebrow.split('·')[0].trim(),
        heroSub: h.heroSub,
        tags: [h.code, h.countryName.toLowerCase()],
      })),
    []
  );

  const flagshipItems = useMemo(() => [...HYDERABAD_HQ_PAGES, ...strategic], [strategic]);

  const { states, uts, indianMetros, globalMetros } = useMemo(() => {
    const groups = { states: [], uts: [], indianMetros: [], globalMetros: [] };
    for (const item of regional) {
      const cat = (item.category || '').toLowerCase();
      if (cat === 'indian state') groups.states.push(item);
      else if (cat === 'indian union territory') groups.uts.push(item);
      else if (cat === 'indian commercial metro') groups.indianMetros.push(item);
      else if (cat === 'global commercial metro') groups.globalMetros.push(item);
      else groups.indianMetros.push(item);
    }
    return groups;
  }, [regional]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredCountries = useMemo(() => countryItems.filter((it) => matchesLocationQuery(it, normalizedQuery)), [countryItems, normalizedQuery]);
  const filteredFlagships = useMemo(() => flagshipItems.filter((it) => matchesLocationQuery(it, normalizedQuery)), [flagshipItems, normalizedQuery]);
  const filteredStates = useMemo(() => states.filter((it) => matchesLocationQuery(it, normalizedQuery)), [states, normalizedQuery]);
  const filteredUts = useMemo(() => uts.filter((it) => matchesLocationQuery(it, normalizedQuery)), [uts, normalizedQuery]);
  const filteredIndianMetros = useMemo(() => indianMetros.filter((it) => matchesLocationQuery(it, normalizedQuery)), [indianMetros, normalizedQuery]);
  const filteredGlobalMetros = useMemo(() => globalMetros.filter((it) => matchesLocationQuery(it, normalizedQuery)), [globalMetros, normalizedQuery]);

  const showGroup = (id) => regionFilter === 'all' || regionFilter === id;

  useSEO({
    title: 'Service Locations & Regional Growth Hubs | Creativals',
    description:
      'Explore Creativals web engineering, SEO/GEO, and automation coverage across 28 Indian states, 8 UTs, 33 commercial metros, and 9 global hubs.',
    keywords:
      'digital marketing agency india locations, seo agency hyderabad bengaluru mumbai, indian states digital growth, global web engineering hubs',
    noindex: !hasAnyLocations,
  });

  return (
    <div>
      <ProgrammaticHero
        eyebrow="Kondapur, Hyderabad HQ · 36 Indian States/UTs · 33 Commercial Metros · 9 Market Hubs"
        h1="Markets & Regional"
        h1Accent="Delivery Directory."
        heroSub="Headquartered in Kondapur, Hyderabad, Creativals partners with healthcare networks, schools, real estate developers, Shopify D2C labels, hospitality brands, and B2B SaaS firms across India and global time zones with zero fake branch offices."
        stats={[
          { v: '36', l: 'Indian States & UTs' },
          { v: '33', l: 'Commercial Metros' },
          { v: '9', l: 'Country & Cluster Hubs' },
          { v: '1 HQ', l: 'Honest Kondapur Base' },
        ]}
        primaryCtaLabel="Discuss Your Market →"
        primaryCtaTo="/contact"
      />

      {/* ── SEARCH & REGION FILTER CONTROLS ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <header className="sec-head">
            <SecLabel n="01">Filter regional markets &amp; hubs</SecLabel>
            <h2 className="h2">
              Browse every state,<br />
              <span className="dim">metro &amp; country desk<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Filter by market tier or search any Indian state, Union Territory, metro corridor, or international desk to inspect local sector priorities, vernacular search behavior, and collaboration overlap.
              </p>
              <div className="hb-search">
                <label htmlFor="location-search" className="cx-label">Search State, UT, Metro or Country</label>
                <input
                  id="location-search"
                  type="search"
                  className="cx-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Karnataka, Mumbai, Dubai, Florida, Guyana..."
                />
              </div>
            </div>
          </header>

          <div className="filters" role="tablist" aria-label="Filter locations by tier">
            {REGION_FILTERS.map((rf) => (
              <button
                key={rf.id}
                type="button"
                role="tab"
                aria-selected={regionFilter === rf.id}
                onClick={() => setRegionFilter(rf.id)}
                className={regionFilter === rf.id ? 'is-on' : undefined}
              >
                {rf.label}
              </button>
            ))}
          </div>

          {showGroup('country-hubs') && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Country & Cluster Hubs (${filteredCountries.length})`}
              </h2>
              <LocationCompactGrid items={filteredCountries} ctaLabel="Open Country Hub" />
            </div>
          )}

          {regionFilter === 'all' && filteredFlagships.length > 0 && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Hyderabad HQ & Strategic City Hubs (${filteredFlagships.length})`}
              </h2>
              <LocationCompactGrid items={filteredFlagships} ctaLabel="Open Flagship Hub" />
            </div>
          )}

          {showGroup('indian-metros') && filteredIndianMetros.length > 0 && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Indian Commercial Metros (${filteredIndianMetros.length})`}
              </h2>
              <LocationCompactGrid items={filteredIndianMetros} ctaLabel="Explore Metro" />
            </div>
          )}

          {showGroup('global-metros') && filteredGlobalMetros.length > 0 && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Global Commercial Metros (${filteredGlobalMetros.length})`}
              </h2>
              <LocationCompactGrid items={filteredGlobalMetros} ctaLabel="Explore Metro" />
            </div>
          )}

          {showGroup('indian-states') && filteredStates.length > 0 && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Indian States (${filteredStates.length})`}
              </h2>
              <LocationCompactGrid items={filteredStates} ctaLabel="Explore State Hub" />
            </div>
          )}

          {showGroup('indian-uts') && filteredUts.length > 0 && (
            <div className="hb-group">
              <h2 className="h2 h2-sm">
                {`Indian Union Territories (${filteredUts.length})`}
              </h2>
              <LocationCompactGrid items={filteredUts} ctaLabel="Explore UT Hub" />
            </div>
          )}
        </div>
      </section>

      {/* ── TRANSPARENT REMOTE DELIVERY ARCHITECTURE ── */}
      <section className="sec nx">
        <div className="wrap">
          <div className="hb-split">
            <div>
              <SecLabel n="02">How our tiered geo delivery works</SecLabel>
              <h2 className="h2">
                One real headquarters.<br />
                <span className="dim">Zero fake branch pins<Dot /></span>
              </h2>
              <p className="lede">
                Many agencies publish hundreds of cloned city pages claiming physical offices in every tier-2 town. Creativals takes the opposite path: complete operational honesty anchored in Kondapur, Hyderabad alongside market-specific research for every state and metro we serve.
              </p>
              <div className="panel" style={{ marginTop: 26 }}>
                <div className="panel-k">
                  OFFICIAL HEADQUARTERS ADDRESS
                </div>
                <address className="hb-addr" style={{ marginTop: 0 }}>
                  <strong>Creativals</strong><br />
                  {FULL_ADDRESS}
                </address>
                <div className="hb-acts">
                  <a className="btn btn-ink" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">
                    View on Google Maps <Arr />
                  </a>
                </div>
              </div>
            </div>

            <div className="pts pts-1">
              <div className="pt">
                <div className="pt-k">
                  01 · VERNACULAR &amp; CORRIDOR SEARCH
                </div>
                <h3 className="pt-t">Regional Language &amp; Intent Architecture</h3>
                <p>
                  Each state and metro page accounts for real commercial clusters, local Map Pack behavior, and bilingual buyer queries across Telugu, Hindi, Marathi, Tamil, Kannada, Malayalam, Gujarati, Bengali, Punjabi, Odia, Arabic, and Spanish markets.
                </p>
              </div>
              <div className="pt">
                <div className="pt-k">
                  02 · VERIFIED VERTICAL CAPABILITIES
                </div>
                <h3 className="pt-t">Proof-Backed Sector Execution</h3>
                <p>
                  We execute exclusively in verticals backed by our 192+ brand archive and 43 live client profiles, spanning healthcare and dental clinics, K-12 schools and higher education, real estate and interiors, Shopify/WooCommerce D2C, hospitality, and B2B SaaS.
                </p>
              </div>
              <div className="pt">
                <div className="pt-k">
                  03 · TIME-ZONE &amp; CURRENCY ALIGNMENT
                </div>
                <h3 className="pt-t">Live Overlap Pods &amp; Transparent Billing</h3>
                <p>
                  Indian brands collaborate in IST (10:00–19:00 Mon–Sat) with INR (₹) retainers from ₹25,000/month, while GCC, APAC, UK, Canadian, and US teams receive daily live sprint windows billed cleanly in local currency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={LOCATION_HUB_FAQS}
        heading="Regional Coverage Questions"
        subtitle="Transparent headquarters disclosure, vernacular SEO approach, and international time-zone coordination."
        secNum="03"
      />
      <AuditConsultationBand source="locations_hub" />
    </div>
  );
};

export default LocationsHubPage;