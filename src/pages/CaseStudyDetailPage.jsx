import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getCaseStudyBySlug } from '../data/caseStudies';
import caseStudies from '../data/caseStudies';
import { getRelatedServices } from '../data/allServices';
import { CALENDLY_URL, Reveal, SecNum, mono } from '../components/ui/primitives';
import {
  CasePreviewFrame,
  WebDeviceMockup,
  SeoGeoVisual,
  AutomationFlowVisual,
  PaidAndCommerceVisual,
} from '../components/visuals/ArchitectureVisuals';

const VISUAL_MAP = {
  web: WebDeviceMockup,
  seo: SeoGeoVisual,
  automation: AutomationFlowVisual,
  commerce: PaidAndCommerceVisual,
};

const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const cs = getCaseStudyBySlug(slug);

  useSEO({
    title: cs ? `${cs.client.replace(' (Regional Campaigns)', '')} Case Study | Creativals` : 'Case Study | Creativals',
    description: cs ? `${cs.client}: ${cs.headline} Engineered by Creativals.` : '',
    keywords: cs ? `${cs.client}, ${cs.industry} case study, digital growth case study, creativals portfolio` : '',
  });

  if (!cs) return <Navigate to="/case-studies" replace />;

  const related = getRelatedServices(cs.relatedServices || []);
  const VisualWidget = VISUAL_MAP[cs.visualType] || WebDeviceMockup;
  const others = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 56, paddingBottom: 68 }}>
          <Link to="/case-studies" style={mono({ display: 'inline-block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#FFD84D', textDecoration: 'none', marginBottom: 22 })}>
            ← Back to All Case Studies
          </Link>

          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 999, padding: '6px 14px', marginBottom: 20 })}>
                {`${cs.industry} · Verified Case File`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)', marginBottom: 16 }}>
                {cs.client}
              </h1>
              <p style={{ margin: '0 0 26px', fontSize: 19, fontWeight: 700, lineHeight: 1.45, color: '#FFD84D' }}>
                {cs.headline}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.28)', paddingTop: 20, marginBottom: 26 }}>
                {cs.metrics.map((m) => (
                  <div key={m.l}>
                    <div style={{ fontWeight: 900, fontSize: 'clamp(24px, 2.8vw, 36px)', lineHeight: 1, color: '#FFD84D' }}>{m.v}</div>
                    <div style={mono({ fontSize: 10.5, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .82, marginTop: 6 })}>{m.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Build')}`} className="cx-btn cx-btn-yellow">
                  Request Similar Architecture →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">
                  Book 30-Min Strategy Call
                </a>
              </div>
            </div>

            <div>
              <CasePreviewFrame
                screenshotUrl={cs.screenshotUrl}
                clientName={cs.client}
                categoryTag={`${cs.tag.toUpperCase()} · CASE VISUAL`}
                highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CHALLENGE / SOLUTION / OUTCOME — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Situation & architecture" /></Reveal>
          <div className="cx-grid2" style={{ gap: 26, marginBottom: 44 }}>
            <div className="cx-card" style={{ background: '#FFFFFF' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#B91C1C', marginBottom: 12, textTransform: 'uppercase' })}>
                Before · The Bottleneck
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>What held growth back</h2>
              <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(23,21,26,.8)' }}>{cs.challenge}</p>
            </div>
            <div className="cx-card" style={{ background: '#17151A', color: '#F4F2EC' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#3DDC84', marginBottom: 12, textTransform: 'uppercase' })}>
                After · Engineered System
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>How Creativals solved it</h2>
              <p style={{ margin: '0 0 14px', fontSize: 15.5, lineHeight: 1.65, color: 'rgba(244,242,236,.88)' }}>{cs.solution}</p>
              <div style={{ paddingTop: 12, borderTop: '1px solid rgba(244,242,236,.18)', fontWeight: 700, color: '#FFD84D', fontSize: 15 }}>
                {cs.result}
              </div>
            </div>
          </div>

          <div className="cx-grid2" style={{ gap: 32, alignItems: 'center' }}>
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#4F46E5', marginBottom: 12, textTransform: 'uppercase' })}>
                Deliverables Executed
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>Systems Deployed on This Account</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cs.what_we_did.map((item, idx) => (
                  <li key={item} style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 12, padding: '14px 18px', fontWeight: 700, display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={mono({ fontSize: 12, fontWeight: 700, color: '#4F46E5' })}>{`0${idx + 1}`}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#4F46E5', marginBottom: 10, textTransform: 'uppercase' })}>
                System Architecture Diagram
              </div>
              <VisualWidget compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES & OTHER CASES — ink ── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          {related.length > 0 && (
            <div style={{ marginBottom: 56 }}>
              <div style={mono({ fontSize: 11, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 16 })}>
                Core Services Deployed
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {related.map((srv) => (
                  <Link key={srv.slug} to={`/services/${srv.slug}`} className="cx-btn cx-btn-sm cx-btn-cream">
                    {`${srv.title} →`}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div style={mono({ fontSize: 11, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase', marginBottom: 20 })}>
            Explore More Case Files
          </div>
          <div className="cx-grid3" style={{ gap: 20 }}>
            {others.map((o) => (
              <Link key={o.slug} to={`/case-studies/${o.slug}`} style={{ background: 'rgba(244,242,236,.06)', border: '1px solid rgba(244,242,236,.24)', borderRadius: 16, padding: '22px', textDecoration: 'none', color: '#F4F2EC', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={mono({ fontSize: 10.5, color: '#FFD84D', letterSpacing: '.1em' })}>{o.industry.toUpperCase()}</div>
                <div style={{ fontWeight: 900, fontSize: 20 }}>{o.client}</div>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(244,242,236,.78)', flex: 1 }}>{o.headline}</p>
                <span style={mono({ fontSize: 11, color: '#FFD84D', fontWeight: 700 })}>Read Case File →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetailPage;
