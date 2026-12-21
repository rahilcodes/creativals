import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import VERIFIED_CLIENTS, { CLIENT_MARKETS, CLIENT_INDUSTRIES } from '../data/verifiedClients';
import { Reveal, SecNum, CALENDLY_URL, mono } from '../components/ui/primitives';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';

const PAGE_STATS = [
  { v: `${VERIFIED_CLIENTS.length}`, l: 'Dedicated Client Profiles' },
  { v: `${VERIFIED_CLIENTS.filter((c) => c.desktopImg).length}`, l: 'Visual Website Captures' },
  { v: `${VERIFIED_CLIENTS.filter((c) => c.creditVerified).length}`, l: 'Live Footer Credits Verified' },
  { v: '18', l: 'Deep Flagship Case Studies' },
];

const pillStyle = (active) => mono({
  fontSize: 11, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase',
  padding: '9px 14px', minHeight: 40, borderRadius: 6, border: '1.5px solid #17151A',
  background: active ? '#17151A' : '#FFFFFF',
  color: active ? '#FFD84D' : '#17151A',
  cursor: 'pointer',
});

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
      {/* ── HERO — Indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 72, paddingBottom: 64 }}>
          <Reveal>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11.5, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 20 })}>
              <span>{`Live Domain-Verified Client Portfolio (${VERIFIED_CLIENTS.length} Profiles)`}</span>
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 20 }}>
              43+ live client sites.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Every domain checked.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 660, marginBottom: 32 }}>
              Dedicated project pages for verified websites, custom portals, e-commerce stores, and search systems — audited live with zero expired or staging URLs exposed.
            </p>
          </Reveal>

          <ul style={{ listStyle: 'none', padding: '24px 0 0', margin: '0 0 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 20, borderTop: '1px solid rgba(244,242,236,.3)' }}>
            {PAGE_STATS.map((s) => (
              <li key={s.l}>
                <div style={{ fontWeight: 900, fontSize: 'clamp(28px, 3.2vw, 44px)', lineHeight: 1, color: '#FFD84D' }}>{s.v}</div>
                <div style={mono({ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', opacity: .82, marginTop: 6 })}>{s.l}</div>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/case-studies" className="cx-btn cx-btn-yellow">View 18 Flagship Case Studies →</Link>
            <Link to="/results" className="cx-btn cx-btn-outline-cream">Browse Full 192+ Roster →</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">Book 30-Min Call</a>
          </div>
        </div>
      </section>

      {/* ── VERIFIED CLIENT GRID — Cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Filterable portfolio profiles" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 24 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Verified websites<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>by sector &amp; market.</span>
            </h2>
            <div style={mono({ fontSize: 12, fontWeight: 700, opacity: .78 })}>
              {`Showing ${filtered.length} of ${VERIFIED_CLIENTS.length} Verified Profiles`}
            </div>
          </div>

          <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 8, opacity: .72 })}>Filter by Market</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            {CLIENT_MARKETS.map((m) => (
              <button key={m} type="button" onClick={() => setMarket(m)} style={pillStyle(market === m)}>
                {m}
              </button>
            ))}
          </div>

          <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 8, opacity: .72 })}>Filter by Industry</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 34 }}>
            {CLIENT_INDUSTRIES.map((ind) => (
              <button key={ind} type="button" onClick={() => setIndustry(ind)} style={pillStyle(industry === ind)}>
                {ind}
              </button>
            ))}
          </div>

          <div className="cx-grid3" style={{ gap: 22 }}>
            {filtered.map((c) => (
              <article
                key={c.slug}
                style={{
                  background: '#FFFFFF',
                  color: '#17151A',
                  border: '2px solid #17151A',
                  borderRadius: 16,
                  padding: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  boxSizing: 'border-box',
                }}
              >
                <CasePreviewFrame
                  screenshotUrl={c.desktopImg}
                  mobileScreenshotUrl={c.mobileImg}
                  domain={c.domain}
                  creditVerified={c.creditVerified}
                  clientName={c.client}
                  categoryTag={c.industry.toUpperCase()}
                  highlightStat={c.stack}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase' })}>
                    {c.industry}
                  </span>
                  <span style={mono({ fontSize: 11, fontWeight: 600, background: '#FFF8E0', border: '1px solid #17151A', borderRadius: 4, padding: '2px 8px' })}>
                    {`${c.country} · ${c.domainStatus}`}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontWeight: 900, fontSize: 20, letterSpacing: '-0.015em' }}>{c.client}</h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.76)', flex: 1 }}>
                  {c.summary}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Link to={`/clients/${c.slug}`} className="cx-btn cx-btn-ink cx-btn-sm" style={{ flex: '1 1 auto' }}>
                    Inspect Client Profile →
                  </Link>
                  {c.linkable && c.liveUrl && (
                    <a href={c.liveUrl} target="_blank" rel="noreferrer" style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textDecoration: 'underline' })}>
                      Visit ↗
                    </a>
                  )}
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
