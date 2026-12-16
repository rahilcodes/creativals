import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Reveal, Marquee, SecNum, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import { ALL_CLIENTS, INDUSTRIES, COUNTRIES, SERVICES, COUNTRY_CODES } from '../data/clientData';

const HERO_STATS = [
  { v: `${ALL_CLIENTS.length}+`, l: 'Client Accounts' },
  { v: '100+', l: 'Live Websites Audited' },
  { v: '7', l: 'Countries' },
  { v: '22+', l: 'Industries' },
];

const WINS = ALL_CLIENTS.filter((c) => c.badge).map((c) => `${c.name} — ${c.badge.text}`);
const PAGE_SIZE = 18;

const pillStyle = (active) => mono({
  fontSize: 11.5, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase',
  padding: '10px 16px', borderRadius: 999, border: '2px solid #17151A',
  background: active ? '#17151A' : '#FFFFFF',
  color: active ? '#FFD84D' : '#17151A',
  cursor: 'pointer', transition: 'background .15s,color .15s',
});

const ResultsPage = () => {
  useSEO({
    title: 'Client Portfolio: 192+ Reconciled Brands | Creativals',
    description: 'Explore 192+ reconciled client engagements across 7 countries and 22+ industries spanning web engineering, SEO, performance marketing, and AI automation.',
    keywords: 'creativals clients, client portfolio directory, web development portfolio, creativals client roster',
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
      {/* ── 01 · HERO — Compact so stats + CTAs stay ATF on 1440x900 ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 72, paddingBottom: 68 }}>
          <Reveal>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 22 })}>
              <span className="cx-dot" /> Verified client roster · Filterable index
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 20, maxWidth: 1050 }}>
              190+ brands scaled<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>across 7 countries.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 640, marginBottom: 34 }}>
              Explore engagements spanning B2B SaaS, D2C e-commerce, multi-campus education, healthcare clinics, hospitality, and real estate.
            </p>
          </Reveal>

          <ul id="revenue-generated" style={{ listStyle: 'none', padding: '26px 0 0', margin: '0 0 34px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 20, borderTop: '1px solid rgba(244,242,236,.3)' }}>
            {HERO_STATS.map((s) => (
              <li key={s.l}>
                <div style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(34px,3.8vw,48px)', lineHeight: 1, color: '#FFD84D' }}>{s.v}</div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .82, marginTop: 8 })}>{s.l}</div>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/case-studies" className="cx-btn cx-btn-yellow cx-btn-lg">View Featured Case Studies →</Link>
            <a href="#client-wall" className="cx-btn cx-btn-outline-cream cx-btn-lg">Browse Client Directory ↓</a>
          </div>
        </div>
      </section>

      {/* ── MARQUEE — yellow ticker of client wins ─────────────── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A', padding: '16px 0' }}>
        <Marquee speed={60} segStyle={mono({ fontSize: 13, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase' })}>
          {WINS.map((w) => (
            <React.Fragment key={w}>
              <span>{w}</span>
              <span aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </Marquee>
      </section>

      {/* ── 01 · PAGINATED CLIENT DIRECTORY — cream ────────────── */}
      <section id="client-wall" style={{ background: '#F4F2EC', color: '#17151A', scrollMarginTop: 72 }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Client directory" /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
              Filter by sector.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Inspect real engagements.</span>
            </h2>
          </Reveal>

          <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 12 })}>Filter by industry</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {INDUSTRIES.map((i) => (
              <button key={i} type="button" onClick={() => selectIndustry(i)} style={pillStyle(industry === i)}>{i}</button>
            ))}
          </div>

          <div id="geographic-reach" style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 12 })}>Filter by country</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            {COUNTRIES.map((c) => (
              <button key={c} type="button" onClick={() => selectCountry(c)} style={pillStyle(country === c)}>
                {c !== 'All' ? `${COUNTRY_CODES[c] || ''} · ${c}` : c}
              </button>
            ))}
          </div>

          <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 12 })}>Filter by capability delivered</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {SERVICES.map((s) => (
              <button key={s} type="button" onClick={() => selectService(s)} style={pillStyle(serviceFilter === s)}>
                {s}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div style={mono({ fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', opacity: .76 })}>
              {`Showing ${displayed.length} of ${filtered.length} matching accounts (${ALL_CLIENTS.length} total)`}
            </div>
            {(industry !== 'All' || country !== 'All' || serviceFilter !== 'All') && (
              <button type="button" onClick={() => { selectIndustry('All'); selectCountry('All'); selectService('All'); }} style={mono({ fontSize: 11, fontWeight: 700, textDecoration: 'underline', background: 'none', border: 'none', color: '#4F46E5', cursor: 'pointer', padding: 0 })}>
                Reset filters ×
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 18 }}>
            {displayed.map((c) => (
              <article key={`${c.name}-${c.industry}`} className="cx-card" style={{ padding: '24px 22px', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={mono({ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .72 })}>
                  <span>{c.industry}</span>
                  <span style={{ flex: 'none', background: '#F4F2EC', border: '1px solid rgba(23,21,26,.25)', borderRadius: 999, padding: '2px 8px', fontWeight: 700 }}>
                    {`${COUNTRY_CODES[c.country] || 'GL'} · ${c.country}`}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h3 style={{ fontWeight: 800, fontSize: 17.5, letterSpacing: '-0.01em', margin: 0 }}>{c.name}</h3>
                  {c.badge && <span className="cx-tag cx-tag-yellow">{c.badge.text}</span>}
                </div>
                {c.domain && (
                  <a href={`https://${c.domain}`} target="_blank" rel="noreferrer" style={mono({ fontSize: 10.5, fontWeight: 700, color: '#4F46E5', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                    {`${c.domain} ↗`}
                  </a>
                )}
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.76)', flex: 1 }}>{c.result}</p>
                {c.services.length > 0 && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {c.services.map((s) => (
                      <li key={s} style={mono({ fontSize: 10, letterSpacing: '.05em', textTransform: 'uppercase', border: '1px solid rgba(23,21,26,.3)', borderRadius: 999, padding: '3px 9px' })}>{s}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {remaining > 0 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 42 }}>
              <button type="button" onClick={() => setVisibleLimit((v) => v + PAGE_SIZE)} className="cx-btn cx-btn-ink">
                {`Load Next ${Math.min(PAGE_SIZE, remaining)} Clients →`}
              </button>
              <button type="button" onClick={() => setVisibleLimit(filtered.length)} className="cx-btn cx-btn-outline-ink">
                {`Show All ${filtered.length} Results`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── 02 · FINAL CTA — indigo ────────────────────────────── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 20 })}>
              Ready to scale?
            </div>
          </Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Want to see a similar roadmap<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>for your business?</span>
            </h2>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginTop: 32 }}>
              <Link to="/contact#audit-form" className="cx-btn cx-btn-lg cx-btn-yellow">Request Free Growth Audit →</Link>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-outline-cream">Book 30-Min Call</a>
              <a href={waLink('Hi! I saw your results page and want a free audit.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-outline-cream">WhatsApp Desk</a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ResultsPage;
