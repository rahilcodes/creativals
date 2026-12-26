import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import VERIFIED_CLIENTS, { CLIENT_MARKETS, CLIENT_INDUSTRIES } from '../data/verifiedClients';
import { CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Dot, SecLabel, noDash } from '../components/ui/ds';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';

const PAGE_STATS = [
  { v: `${VERIFIED_CLIENTS.length}`, l: 'Dedicated Client Profiles' },
  { v: `${VERIFIED_CLIENTS.filter((c) => c.desktopImg).length}`, l: 'Visual Website Captures' },
  { v: `${VERIFIED_CLIENTS.filter((c) => c.creditVerified).length}`, l: 'Live Footer Credits Verified' },
  { v: '18', l: 'Deep Flagship Case Studies' },
];

const ClientsHubPage = () => {
  const [market, setMarket] = useState('All');
  const [industry, setIndustry] = useState('All');

  useSEO({
    title: 'Verified Client Websites & Project Profiles | Creativals',
    description: 'Inspect 43+ domain-verified client websites and digital engineering builds across India, USA, Canada, Malaysia, and Guyana delivered by Creativals.',
    keywords: 'creativals client websites, verified digital agency portfolio, live web development builds, agency client projects',
  });

  const filtered = useMemo(
    () => VERIFIED_CLIENTS.filter((c) => (market === 'All' || c.country === market) && (industry === 'All' || c.industry === industry)),
    [market, industry]
  );

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow"><span>{`Live Domain-Verified Client Portfolio (${VERIFIED_CLIENTS.length} Profiles)`}</span></p>
            <h1 className="h1">
              43+ live client sites.<br />
              <em>Every domain checked<Dot /></em>
            </h1>
            <p className="lede">
              Dedicated project pages for verified websites, custom portals, e-commerce stores, and search systems, audited live with zero expired or staging URLs exposed.
            </p>

            <ul className="kv kv-4">
              {PAGE_STATS.map((s) => (
                <li key={s.l}>
                  <div className="kv-v">{s.v}</div>
                  <div className="kv-l">{s.l}</div>
                </li>
              ))}
            </ul>

            <div className="phero-cta">
              <Link className="btn btn-ink" to="/case-studies">View 18 Flagship Case Studies <Arr /></Link>
              <Link className="btn btn-line" to="/results">Browse Full 192+ Roster <Arr /></Link>
              <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer">Book 30-Min Call</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── VERIFIED CLIENT GRID ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <header className="sec-head">
            <SecLabel n="01">Filterable portfolio profiles</SecLabel>
            <h2 className="h2">
              Verified websites<br />
              <span className="dim">by sector &amp; market<Dot /></span>
            </h2>
            <div className="sec-side">
              <div className="fine">{`Showing ${filtered.length} of ${VERIFIED_CLIENTS.length} Verified Profiles`}</div>
            </div>
          </header>

          <div className="filter-l">Filter by Market</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            {CLIENT_MARKETS.map((m) => (
              <button key={m} type="button" onClick={() => setMarket(m)} aria-pressed={market === m} className={market === m ? 'is-on' : undefined}>
                {m}
              </button>
            ))}
          </div>

          <div className="filter-l">Filter by Industry</div>
          <div className="filters">
            {CLIENT_INDUSTRIES.map((ind) => (
              <button key={ind} type="button" onClick={() => setIndustry(ind)} aria-pressed={industry === ind} className={industry === ind ? 'is-on' : undefined}>
                {ind}
              </button>
            ))}
          </div>

          <div className="cases is-filtered">
            {filtered.map((c) => (
              <article className="case" key={c.slug}>
                <CasePreviewFrame
                  screenshotUrl={c.desktopImg}
                  mobileScreenshotUrl={c.mobileImg}
                  domain={c.domain}
                  creditVerified={c.creditVerified}
                  clientName={c.client}
                  categoryTag={c.industry.toUpperCase()}
                  highlightStat={c.stack}
                />
                <div className="case-body">
                  <div className="case-meta" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="case-tag">{c.industry}</span>
                    <span className="tag">{`${c.country} · ${c.domainStatus}`}</span>
                  </div>
                  <h3 className="case-t">{c.client}</h3>
                  <p className="case-p">{noDash(c.summary)}</p>
                  <div className="case-foot" style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: '10px 22px' }}>
                    <Link className="tlink" to={`/clients/${c.slug}`}>
                      Inspect Client Profile <Arr />
                    </Link>
                    {c.linkable && c.liveUrl && (
                      <a className="tlink" href={c.liveUrl} target="_blank" rel="noreferrer">
                        Visit <Arr />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientsHubPage;
