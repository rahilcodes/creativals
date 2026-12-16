import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import caseStudies from '../data/caseStudies';
import { Reveal, SecNum, CALENDLY_URL, waLink, mono } from '../components/ui/primitives';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';

const TAGS = ['All', 'Hotels', 'Auto', 'Education', 'Food', 'Retail'];

const KEY_NUMBERS = [
  { v: '160+', l: 'Clients Served' },
  { v: '300+', l: 'Web Builds' },
  { v: '500M+', l: 'Campaign Views' },
  { v: '7', l: 'Countries' },
];

const CaseStudiesPage = () => {
  const [activeTag, setActiveTag] = useState('All');

  useSEO({
    title: 'Portfolio & Client Case Studies | Creativals',
    description: 'Explore Creativals case studies across hospitality, retail, auto, and multi-campus education combining web speed, SEO, paid ads, and CRM automation.',
    keywords: 'digital marketing case studies, web development portfolio, hospitality growth results, admission marketing case study',
  });

  const filtered = activeTag === 'All' ? caseStudies : caseStudies.filter((c) => c.tag === activeTag);

  return (
    <div>
      {/* ── HERO — indigo ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 84, paddingBottom: 72 }}>
          <Reveal>
            <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 24 })}>
              <span className="cx-dot" /> Visual Portfolio &amp; Commercial Outcomes
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 22 }}>
              Proof, not promises.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Case files that convert.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 640, marginBottom: 38 }}>
              Inspect how Creativals connects website architecture, technical search, direct-response media, and WhatsApp/CRM automation across high-intent verticals.
            </p>
          </Reveal>
          <ul style={{ listStyle: 'none', padding: '28px 0 0', margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 22, borderTop: '1px solid rgba(244,242,236,.3)' }}>
            {KEY_NUMBERS.map((s) => (
              <li key={s.l}>
                <div style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(30px,3.6vw,48px)', lineHeight: 1, color: '#FFD84D' }}>{s.v}</div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .8, marginTop: 8 })}>{s.l}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VISUAL CASE GRID — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Portfolio & case studies" /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 34 }}>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>
              Real transformations.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Full system breakdowns.</span>
            </h2>
            <Link to="/results" className="cx-btn cx-btn-outline-ink cx-btn-sm">
              Browse 160+ Client Index →
            </Link>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40 }}>
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActiveTag(t)}
                style={mono({
                  fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
                  padding: '10px 18px', borderRadius: 999, border: '2px solid #17151A',
                  background: activeTag === t ? '#17151A' : '#FFFFFF',
                  color: activeTag === t ? '#FFD84D' : '#17151A',
                  cursor: 'pointer',
                })}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="cx-bento-2">
            {filtered.map((cs) => (
              <article key={cs.slug} className="cx-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 18, background: '#FFFFFF' }}>
                <CasePreviewFrame
                  screenshotUrl={cs.screenshotUrl}
                  clientName={cs.client}
                  categoryTag={cs.tag.toUpperCase()}
                  highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span style={mono({ fontSize: 11, fontWeight: 700, color: '#4F46E5', textTransform: 'uppercase' })}>{cs.industry}</span>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {cs.metrics.map((m) => (
                      <span key={m.l} style={mono({ fontSize: 10.5, fontWeight: 700, background: '#FFF8E0', border: '1px solid #17151A', padding: '3px 8px', borderRadius: 999 })}>
                        {`${m.v} ${m.l}`}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 style={{ fontWeight: 900, fontSize: 24, letterSpacing: '-0.02em', margin: 0 }}>{cs.client}</h3>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: '#4F46E5', lineHeight: 1.45 }}>{cs.headline}</p>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.76)', flex: 1 }}>{cs.result}</p>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 8 }}>
                  <Link to={`/case-studies/${cs.slug}`} className="cx-btn cx-btn-sm cx-btn-yellow" style={{ flex: 1 }}>
                    Open Full Case Study →
                  </Link>
                  <Link to={`/contact#service=${encodeURIComponent(cs.client + ' Case Request')}`} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                    Request Similar Audit
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA — ink ── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal><div style={{ display: 'flex', justifyContent: 'center' }}><SecNum n="02" label="Next case study" dark /></div></Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
            Ready to engineer your<br />
            <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>measurable growth story?</span>
          </h2>
          <p className="cx-lead cx-lead-light" style={{ maxWidth: 540, margin: '0 auto 32px' }}>
            Book a 30-minute architecture call or request a written website and funnel diagnostic.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact#audit-form" className="cx-btn cx-btn-yellow cx-btn-lg">Request Free Audit →</Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">Book 30-Min Call</a>
            <a href={waLink('Hi! I reviewed your case studies and want to scope a project.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream cx-btn-lg">WhatsApp Desk</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
