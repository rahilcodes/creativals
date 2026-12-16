import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { Reveal, SecNum, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import { CasePreviewFrame, FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';

const TAGS = ['All', 'Hospitality', 'Education', 'Tech', 'Real Estate', 'International', 'Food', 'Auto'];
const MARKETS = ['All', 'India', 'USA', 'Canada', 'Australia', 'Guyana', 'Malaysia'];

const KEY_NUMBERS = [
  { v: '14', l: 'Flagship Case Files' },
  { v: '34+', l: 'Live Website Showcases' },
  { v: '190+', l: 'Client Accounts Reconciled' },
  { v: '7', l: 'Countries Delivered' },
];

const CaseStudiesPage = () => {
  const [activeTag, setActiveTag] = useState('All');
  const [activeMarket, setActiveMarket] = useState('All');

  useSEO({
    title: 'Portfolio & Verified Case Studies | Creativals',
    description: 'Explore Creativals portfolio and 14 flagship web, SEO, and growth case studies across India, USA, Canada, Australia, Malaysia, and Guyana.',
    keywords: 'digital marketing portfolio, web development case studies, international digital agency portfolio, creativals work',
  });

  const filteredCases = useMemo(() => caseStudies.filter((c) => {
    const tagMatch = activeTag === 'All' || c.tag === activeTag || (activeTag === 'International' && c.country !== 'India');
    const marketMatch = activeMarket === 'All' || c.country === activeMarket;
    return tagMatch && marketMatch;
  }), [activeTag, activeMarket]);

  const filteredFeatured = useMemo(() => FEATURED_PROJECTS.filter((p) => {
    const tagMatch = activeTag === 'All' || p.tag === activeTag || p.industry.toLowerCase().includes(activeTag.toLowerCase()) || (activeTag === 'International' && p.country !== 'India');
    const marketMatch = activeMarket === 'All' || p.country === activeMarket;
    return tagMatch && marketMatch;
  }), [activeTag, activeMarket]);

  return (
    <div>
      {/* ── HERO — indigo ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 84, paddingBottom: 72 }}>
          <Reveal>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 24 })}>
              <span className="cx-dot" /> Visual Portfolio &amp; Commercial Proof
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 22 }}>
              Real builds.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Case files that convert.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 660, marginBottom: 38 }}>
              Inspect live websites, desktop and mobile interfaces, custom Next.js/WordPress architectures, and verified digital campaigns delivered across India and international markets.
            </p>
          </Reveal>
          <ul style={{ listStyle: 'none', padding: '28px 0 0', margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 22, borderTop: '1px solid rgba(244,242,236,.3)' }}>
            {KEY_NUMBERS.map((s) => (
              <li key={s.l}>
                <div style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(30px,3.6vw,48px)', lineHeight: 1, color: '#FFD84D' }}>{s.v}</div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .82, marginTop: 8 })}>{s.l}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── TIER 1 · FLAGSHIP CASE STUDIES — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Tier 1 · Flagship case files" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 30 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Deep architectural<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>case breakdowns.</span>
            </h2>
            <Link to="/results" className="cx-btn cx-btn-outline-ink cx-btn-sm">
              Browse All 190+ Client Accounts →
            </Link>
          </div>

          <div style={{ marginBottom: 14, ...mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .72 }) }}>
            Filter by Industry / Track
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTag(t)}
                style={mono({
                  fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
                  padding: '9px 16px', borderRadius: 999, border: '2px solid #17151A',
                  background: activeTag === t ? '#17151A' : '#FFFFFF',
                  color: activeTag === t ? '#FFD84D' : '#17151A',
                  cursor: 'pointer',
                })}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 12, ...mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .72 }) }}>
            Filter by Market
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 38 }}>
            {MARKETS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setActiveMarket(m)}
                style={mono({
                  fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
                  padding: '7px 14px', borderRadius: 999, border: '1.5px solid #17151A',
                  background: activeMarket === m ? '#4F46E5' : '#FFFFFF',
                  color: activeMarket === m ? '#F4F2EC' : '#17151A',
                  cursor: 'pointer',
                })}
              >
                {m}
              </button>
            ))}
          </div>

          {filteredCases.length > 0 ? (
            <div className="cx-bento-2">
              {filteredCases.map((cs) => (
                <article key={cs.slug} className="cx-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, background: '#FFFFFF' }}>
                  <CasePreviewFrame
                    screenshotUrl={cs.screenshotUrl}
                    mobileScreenshotUrl={cs.mobileScreenshotUrl}
                    domain={cs.domain}
                    creditVerified={cs.creditVerified}
                    clientName={cs.client}
                    categoryTag={`${cs.tag.toUpperCase()} · ${cs.country.toUpperCase()}`}
                    highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
                  />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span style={mono({ fontSize: 11, fontWeight: 700, color: '#4F46E5', textTransform: 'uppercase' })}>
                      {`${cs.industry} · ${cs.country}`}
                    </span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {cs.metrics.slice(0, 2).map((m) => (
                        <span key={m.l} style={mono({ fontSize: 10, fontWeight: 700, background: '#FFF8E0', border: '1px solid #17151A', padding: '3px 8px', borderRadius: 999 })}>
                          {`${m.v} ${m.l}`}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 style={{ fontWeight: 900, fontSize: 23, letterSpacing: '-0.02em', margin: 0 }}>{cs.client}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600, color: '#4F46E5', lineHeight: 1.45 }}>{cs.headline}</p>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'rgba(23,21,26,.76)', flex: 1 }}>{cs.result}</p>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 6 }}>
                    <Link to={`/case-studies/${cs.slug}`} className="cx-btn cx-btn-sm cx-btn-yellow" style={{ flex: 1 }}>
                      Open Full Case Study →
                    </Link>
                    {cs.liveUrl ? (
                      <a href={cs.liveUrl} target="_blank" rel="noreferrer" className="cx-btn cx-btn-sm cx-btn-outline-ink">
                        Visit Site ↗
                      </a>
                    ) : (
                      <Link to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Project')}`} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                        Similar Audit
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="cx-card" style={{ padding: '28px 24px', background: '#FFFFFF' }}>
              <p style={{ margin: 0, fontWeight: 700 }}>No Tier-1 case file matches both filters — view featured builds below or reset filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── TIER 2 · FEATURED LIVE PRODUCTION BUILDS — white ── */}
      {filteredFeatured.length > 0 && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="02" label="Tier 2 · Featured live websites" /></Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap', marginBottom: 34 }}>
              <div>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 10 }}>
                  Live websites<br />
                  <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>across 6 countries.</span>
                </h2>
                <p className="cx-lead" style={{ maxWidth: 620 }}>
                  Desktop and mobile interfaces verified live in December 2026 across India, the USA, Canada, Guyana, and Malaysia.
                </p>
              </div>
              <Link to="/results" className="cx-btn cx-btn-ink cx-btn-sm">
                Full 190+ Client Roster →
              </Link>
            </div>
            <FeaturedProjectGrid items={filteredFeatured} columns={3} />
          </div>
        </section>
      )}

      {/* ── CTA — ink ── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal><div style={{ display: 'flex', justifyContent: 'center' }}><SecNum n="03" label="Next case study" dark /></div></Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
            Ready to engineer your<br />
            <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>measurable growth system?</span>
          </h2>
          <p className="cx-lead cx-lead-light" style={{ maxWidth: 540, margin: '0 auto 32px' }}>
            Book a 30-minute architecture call or submit your website URL for a written teardown.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact#audit-form" className="cx-btn cx-btn-yellow cx-btn-lg">Request Free Audit →</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">Book 30-Min Call</a>
            <a href={waLink('Hi! I reviewed your portfolio and want to scope a project.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">WhatsApp Desk</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
