import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Marquee, CALENDLY_URL, waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { ALL_CLIENTS, INDUSTRIES, COUNTRIES, SERVICES, COUNTRY_CODES } from '../data/clientData';
import { FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import { PROOF_FACTS } from '../config/organization';
import '../styles/pages/tools.css';

const RESULTS_FEATURED = [
  { slug: 'glampinn-valley', casePath: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', country: 'India', industry: 'Luxury Hospitality', summary: 'Luxury dome hospitality web architecture with live Creativals credit verified.', desktopImg: '/work/glampinn-valley-desktop.webp', mobileImg: '/work/glampinn-valley-mobile.webp', creditVerified: true },
  { slug: 'gore-rabell', casePath: '/case-studies/gore-rabell', client: 'Gore-Rabell Real Estate', domain: 'gore-rabell.com', country: 'USA', industry: 'Florida Real Estate', summary: 'Gainesville MLS real estate & portal platform running live Creativals attribution.', desktopImg: '/work/gore-rabell-desktop.webp', mobileImg: '/work/gore-rabell-mobile.webp', creditVerified: true },
  { slug: 'shield-lock-and-key', casePath: '/case-studies/shield-lock-and-key', client: 'Shield Lock & Key Australia', domain: 'shieldlockandkey.com.au', country: 'Australia', industry: 'Perth Local Services', summary: '24/7 Perth mobile call funnel with live footer credit verified on domain.', desktopImg: '/work/shield-lock-and-key-desktop.webp', mobileImg: '/work/shield-lock-and-key-mobile.webp', creditVerified: true },
];

const HERO_STATS = [
  { v: PROOF_FACTS.brandsServed, l: `Brands Served Since ${PROOF_FACTS.foundingYear}` },
  { v: `${PROOF_FACTS.verifiedClientProfiles}+`, l: 'Verified Client Profiles' },
  { v: `${PROOF_FACTS.countriesServedCount}`, l: 'Countries Delivered' },
  { v: `${PROOF_FACTS.industriesCount}`, l: 'Priority Industries' },
];

const WINS = ALL_CLIENTS.filter((c) => c.badge).map((c) => `${c.name}, ${c.badge.text}`);
const PAGE_SIZE = 18;

const ResultsPage = () => {
  useSEO({
    title: `${PROOF_FACTS.brandsServed} Brands & ${PROOF_FACTS.verifiedClientProfiles} Verified Client Projects | Creativals`,
    description: `Explore ${PROOF_FACTS.brandsServed} verified client engagements across ${PROOF_FACTS.countriesServedCount} countries spanning web engineering, SEO, paid ads, branding creative, and AI automation.`,
    keywords: 'creativals clients, client portfolio directory, full service digital agency roster',
  });

  const [industry, setIndustry] = useState('All');
  const [country, setCountry] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => ALL_CLIENTS.filter(
      (c) => (industry === 'All' || c.industry === industry)
        && (country === 'All' || c.country === country)
        && (serviceFilter === 'All' || c.services.includes(serviceFilter))
    ),
    [industry, country, serviceFilter]
  );

  const displayed = filtered.slice(0, visibleLimit);
  const remaining = Math.max(0, filtered.length - displayed.length);

  const selectIndustry = (val) => { setIndustry(val); setVisibleLimit(PAGE_SIZE); };
  const selectCountry = (val) => { setCountry(val); setVisibleLimit(PAGE_SIZE); };
  const selectService = (val) => { setServiceFilter(val); setVisibleLimit(PAGE_SIZE); };

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Verified client roster · Filterable index</p>
            <h1 className="h1">
              {`${PROOF_FACTS.brandsServed} brands scaled `}<br />
              <em>{`across ${PROOF_FACTS.countriesServedCount} countries`}<Dot /></em>
            </h1>
            <p className="lede">
              Explore engagements spanning B2B SaaS, D2C e-commerce, multi-campus education, healthcare clinics, hospitality, and real estate.
            </p>

            <ul id="revenue-generated" className="kv kv-4">
              {HERO_STATS.map((s) => (
                <li key={s.l}>
                  <div className="kv-v">{s.v}</div>
                  <div className="kv-l">{s.l}</div>
                </li>
              ))}
            </ul>

            <div className="phero-cta">
              <Link to="/clients" className="btn btn-ink">Browse Dedicated Client Profiles <Arr /></Link>
              <Link to="/case-studies" className="btn btn-line">Flagship Case Studies</Link>
              <a href="#client-wall" className="btn btn-line">Filter Full 192+ Directory <Arr down /></a>
            </div>
          </div>
        </div>
      </section>

      {/* ── VERIFIED VISUAL SHOWCASE STRIP ── */}
      <section className="sec nx">
        <div className="wrap">
          <div className="fine" style={{ marginBottom: 22 }}>
            LIVE VERIFIED CLIENT WEBSITES · DESKTOP &amp; MOBILE CAPTURES
          </div>
          <FeaturedProjectGrid items={RESULTS_FEATURED} columns={3} />
        </div>
      </section>

      {/* ── TICKER of client wins ── */}
      <section className="win-strip nx">
        <Marquee speed={60} segStyle={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--mute)' }}>
          {WINS.map((w) => (
            <React.Fragment key={w}>
              <span>{w}</span>
              <span aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </Marquee>
      </section>

      {/* ── 01 · PAGINATED CLIENT DIRECTORY ── */}
      <section id="client-wall" className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Client directory</SecLabel>
            <h2 className="h2">
              Filter by sector.<br />
              <span className="dim">Inspect real engagements<Dot /></span>
            </h2>
          </Rv>

          <div className="filter-l">Filter by industry</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            {INDUSTRIES.map((i) => (
              <button key={i} type="button" onClick={() => selectIndustry(i)} aria-pressed={industry === i} className={industry === i ? 'is-on' : undefined}>{i}</button>
            ))}
          </div>

          <div id="geographic-reach" className="filter-l">Filter by country</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            {COUNTRIES.map((c) => (
              <button key={c} type="button" onClick={() => selectCountry(c)} aria-pressed={country === c} className={country === c ? 'is-on' : undefined}>
                {c !== 'All' ? `${COUNTRY_CODES[c] || ''} · ${c}` : c}
              </button>
            ))}
          </div>

          <div className="filter-l">Filter by capability delivered</div>
          <div className="filters">
            {SERVICES.map((s) => (
              <button key={s} type="button" onClick={() => selectService(s)} aria-pressed={serviceFilter === s} className={serviceFilter === s ? 'is-on' : undefined}>
                {s}
              </button>
            ))}
          </div>

          <div className="sec-row">
            <div className="fine">
              {`Showing ${displayed.length} of ${filtered.length} matching accounts (${ALL_CLIENTS.length} total)`}
            </div>
            {(industry !== 'All' || country !== 'All' || serviceFilter !== 'All') && (
              <button type="button" className="tlink" onClick={() => { selectIndustry('All'); selectCountry('All'); selectService('All'); }}>
                Reset filters ×
              </button>
            )}
          </div>

          <div className="pts">
            {displayed.map((c) => (
              <article key={`${c.name}-${c.industry}`} className="pt">
                <div className="pt-top">
                  <span className="pt-k">{c.industry}</span>
                  <span className="tag">
                    {`${COUNTRY_CODES[c.country] || 'GL'} · ${c.country}`}
                  </span>
                </div>
                <div className="pt-top" style={{ justifyContent: 'flex-start' }}>
                  <h3 className="pt-t">{c.name}</h3>
                  {c.badge && <span className="tag">{noDash(c.badge.text)}</span>}
                </div>
                {c.domain && (
                  <a href={`https://${c.domain}`} target="_blank" rel="noreferrer" className="tlink" style={{ marginTop: 6, fontSize: 15 }}>
                    {c.domain}<Arr />
                  </a>
                )}
                <p style={{ flex: 1 }}>{noDash(c.result)}</p>
                {c.services.length > 0 && (
                  <ul className="pills">
                    {c.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {remaining > 0 && (
            <div className="sec-end" style={{ justifyContent: 'center' }}>
              <button type="button" onClick={() => setVisibleLimit((v) => v + PAGE_SIZE)} className="btn btn-ink">
                {`Load Next ${Math.min(PAGE_SIZE, remaining)} Clients`}<Arr />
              </button>
              <button type="button" onClick={() => setVisibleLimit(filtered.length)} className="btn btn-line">
                {`Show All ${filtered.length} Results`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Ready to scale?</SecLabel>
          <h2 className="h2 h2-xl">
            Want to see a similar roadmap<br />
            <span className="dim">for your business?</span>
          </h2>
          <div className="cta-row">
            <Link to="/contact#audit-form" className="btn btn-paper">Request Free Growth Audit <Arr /></Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn btn-ghost">Book 30-Min Call</a>
            <a href={waLink('Hi! I saw your results page and want a free audit.')} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp Desk</a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default ResultsPage;
