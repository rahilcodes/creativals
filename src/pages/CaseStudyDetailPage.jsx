import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getCaseStudyBySlug } from '../data/caseStudies';
import caseStudies from '../data/caseStudies';
import { getCaseStudySeo } from '../data/caseStudySeoData';
import { getRelatedServices } from '../data/allServices';
import { caseStudySchema, faqSchema } from '../config/schema';
import { CALENDLY_URL, Reveal, SecNum, mono } from '../components/ui/primitives';
import {
  CasePreviewFrame,
  WebDeviceMockup,
  SeoGeoVisual,
  AutomationFlowVisual,
  PaidAndCommerceVisual,
  BrandingCreativeVisual,
} from '../components/visuals/ArchitectureVisuals';

const VISUAL_MAP = {
  web: WebDeviceMockup,
  seo: SeoGeoVisual,
  automation: AutomationFlowVisual,
  commerce: PaidAndCommerceVisual,
  branding: BrandingCreativeVisual,
};

const CaseStudyDetailPage = () => {
  const { slug } = useParams();
  const cs = getCaseStudyBySlug(slug);
  const seo = cs ? getCaseStudySeo(cs.slug) : null;

  const cleanTitleClient = cs
    ? cs.client
        .replace(' (Regional Campaigns)', '')
        .replace(' (Seasonal Campaigns)', '')
        .replace(' Inc.', '')
    : 'Case Study';

  useSEO({
    title: seo?.seoTitle || `${cleanTitleClient} Case Study | Creativals`,
    description: seo?.seoDesc || (cs ? `${cs.client}: ${cs.headline}`.slice(0, 154) : ''),
    keywords: cs ? `${cs.client}, ${seo?.h1Sub || ''}, ${cs.industry}, ${cs.country} digital agency case study, creativals portfolio` : '',
    schema: cs
      ? [caseStudySchema(cs), seo?.faqs?.length ? faqSchema(seo.faqs) : null].filter(Boolean)
      : undefined,
  });

  if (slug === 'gmr-group-institutions') {
    return <Navigate to="/case-studies/cmr-group-institutions" replace />;
  }
  if (!cs) return <Navigate to="/case-studies" replace />;

  const related = getRelatedServices(cs.relatedServices || []);
  const VisualWidget = VISUAL_MAP[cs.visualType] || WebDeviceMockup;
  const curIdx = caseStudies.findIndex((c) => c.slug === cs.slug);
  const others = [1, 2, 3]
    .map((offset) => caseStudies[(curIdx + offset) % caseStudies.length])
    .filter((c) => c && c.slug !== cs.slug);

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 56, paddingBottom: 68 }}>
          <Link to="/case-studies" style={mono({ display: 'inline-block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#FFD84D', textDecoration: 'none', marginBottom: 22 })}>
            ← Back to All Case Studies
          </Link>

          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '6px 14px', marginBottom: 20 })}>
                {`${cs.industry} · ${cs.country}`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(30px, 4.1vw, 54px)', marginBottom: 14 }}>
                {cs.client}
                {seo?.h1Sub && (
                  <span style={{ display: 'block', fontSize: 'clamp(16px, 1.9vw, 22px)', fontWeight: 700, fontStretch: '100%', textTransform: 'none', letterSpacing: '-0.01em', lineHeight: 1.32, color: '#FFD84D', marginTop: 10 }}>
                    {seo.h1Sub}
                  </span>
                )}
              </h1>
              <p style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 700, lineHeight: 1.4, color: '#FFD84D' }}>
                {cs.headline}
              </p>
              <p style={{ margin: '0 0 24px', fontSize: 15.5, lineHeight: 1.6, color: 'rgba(244,242,236,.9)' }}>
                {cs.overview}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.28)', paddingTop: 18, marginBottom: 24 }}>
                {cs.metrics.map((m) => (
                  <div key={m.l}>
                    <div style={{ fontWeight: 900, fontSize: 'clamp(22px, 2.5vw, 32px)', lineHeight: 1, color: '#FFD84D' }}>{m.v}</div>
                    <div style={mono({ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .82, marginTop: 6 })}>{m.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Build')}`} className="cx-btn cx-btn-yellow">
                  Request Similar Architecture →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">
                  Book 30-Min Call
                </a>
                {cs.liveUrl && (
                  <a href={cs.liveUrl} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">
                    {`Visit ${cs.domain} ↗`}
                  </a>
                )}
              </div>
            </div>

            <div>
              <CasePreviewFrame
                screenshotUrl={cs.screenshotUrl}
                mobileScreenshotUrl={cs.mobileScreenshotUrl}
                domain={cs.domain}
                creditVerified={cs.creditVerified}
                clientName={cs.client}
                categoryTag={`${cs.tag.toUpperCase()} · VERIFIED CASE`}
                highlightStat={`${cs.metrics[0].v} ${cs.metrics[0].l}`}
              />
              {cs.capturedAt && cs.screenshotUrl && (
                <div style={mono({ fontSize: 11, textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.8)' })}>
                  {`Live Desktop + Mobile Capture (${cs.capturedAt}) · ${cs.domain}`}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM, GOALS & STRATEGY — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Problem, goals & architecture" /></Reveal>
          <div className="cx-grid2" style={{ gap: 24, marginBottom: 28 }}>
            <div className="cx-card" style={{ background: '#FFFFFF' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#B91C1C', marginBottom: 10, textTransform: 'uppercase' })}>
                Client Problem &amp; Friction
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>What held growth back</h2>
              <p style={{ margin: '0 0 16px', fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.82)' }}>{cs.challenge}</p>
              {cs.goals && cs.goals.length > 0 && (
                <>
                  <div style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', marginBottom: 8, textTransform: 'uppercase' })}>Business Goals</div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14, color: 'rgba(23,21,26,.8)' }}>
                    {cs.goals.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                </>
              )}
            </div>

            <div className="cx-card" style={{ background: '#17151A', color: '#F4F2EC' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#3DDC84', marginBottom: 10, textTransform: 'uppercase' })}>
                Strategy &amp; Outcome Scope
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>How Creativals approached it</h2>
              <p style={{ margin: '0 0 16px', fontSize: 15, lineHeight: 1.65, color: 'rgba(244,242,236,.88)' }}>{cs.strategy}</p>
              <div style={{ padding: '14px 16px', background: 'rgba(255,216,77,.12)', border: '1px solid rgba(255,216,77,.35)', borderRadius: 10 }}>
                <div style={{ fontWeight: 700, color: '#FFD84D', fontSize: 14.5, marginBottom: 4 }}>{cs.result}</div>
                <div style={mono({ fontSize: 11, color: 'rgba(244,242,236,.74)' })}>
                  {`Verification: ${cs.resultVerification} · Timeline: ${cs.timeline}`}
                </div>
              </div>
            </div>
          </div>

          <div className="cx-grid2" style={{ gap: 24, marginBottom: 38 }}>
            <div className="cx-card" style={{ background: '#FFFFFF' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', marginBottom: 10, textTransform: 'uppercase' })}>
                Design, UX &amp; Engineering Execution
              </div>
              <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.65, color: 'rgba(23,21,26,.82)' }}>{cs.designAndDev}</p>
              {cs.techStack && (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {cs.techStack.map((t) => (
                    <span key={t} style={mono({ fontSize: 11, fontWeight: 700, background: '#F4F2EC', border: '1.5px solid #17151A', borderRadius: 4, padding: '4px 10px' })}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="cx-card" style={{ background: '#FFFFFF' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', marginBottom: 10, textTransform: 'uppercase' })}>
                SEO, Content &amp; Acquisition Execution
              </div>
              <p style={{ margin: '0 0 16px', fontSize: 14.5, lineHeight: 1.65, color: 'rgba(23,21,26,.82)' }}>{cs.seoAndMarketing}</p>
              <div style={mono({ fontSize: 11, color: 'rgba(23,21,26,.65)' })}>
                {`Attribution Status: ${cs.creditVerified ? 'Live Creativals Attribution Verified' : 'Documented Client Engagement'}`}
              </div>
            </div>
          </div>

          <div className="cx-grid2" style={{ gap: 32, alignItems: 'center' }}>
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', marginBottom: 12, textTransform: 'uppercase' })}>
                Deliverables Executed
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>Systems Deployed on This Account</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cs.what_we_did.map((item, idx) => (
                  <li key={item} style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 12, padding: '14px 18px', fontWeight: 700, display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={mono({ fontSize: 12, fontWeight: 700, color: 'var(--indigo)' })}>{`0${idx + 1}`}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', marginBottom: 10, textTransform: 'uppercase' })}>
                System Architecture Diagram
              </div>
              <VisualWidget compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── EXECUTION DEEP DIVE, DELIVERY PHASES, KPIS & FAQS — White ── */}
      {seo && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="02" label="Execution deep dive" /></Reveal>
            <h2 className="cx-display cx-h2" style={{ margin: '0 0 18px', fontSize: 'clamp(26px, 3vw, 40px)' }}>
              {`Strategic Breakdown: ${cs.industry} in ${cs.country}`}
            </h2>
            <div className="cx-grid2" style={{ gap: 24, marginBottom: 42 }}>
              {seo.executionDeepDive.map((para, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: 15.5, lineHeight: 1.72, color: 'rgba(23,21,26,.86)' }}>
                  {para}
                </p>
              ))}
            </div>

            <Reveal><SecNum n="03" label="Delivery methodology" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 20px' }}>
              {`4-Phase Execution Framework (${cs.client})`}
            </h2>
            <div className="cx-grid2" style={{ gap: 18, marginBottom: 44 }}>
              {seo.buildPhases.map((ph) => (
                <div key={ph.step} className="cx-card" style={{ background: '#F4F2EC' }}>
                  <div style={mono({ fontSize: 11.5, fontWeight: 700, color: 'var(--indigo)', marginBottom: 6 })}>{`PHASE ${ph.step}`}</div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 18.5, fontWeight: 800 }}>{ph.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>{ph.detail}</p>
                </div>
              ))}
            </div>

            <Reveal><SecNum n="04" label="Measurement framework" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>
              {`How Success Is Measured on ${cs.industry} Engagements`}
            </h2>
            <div className="cx-grid3" style={{ gap: 16, marginBottom: 44 }}>
              {seo.kpiFramework.map((kpi) => (
                <div key={kpi.label} style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, padding: '20px 18px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 16.5, fontWeight: 800, color: '#FFD84D' }}>{kpi.label}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.58, color: 'rgba(244,242,236,.84)' }}>{kpi.desc}</p>
                </div>
              ))}
            </div>

            <Reveal><SecNum n="05" label="Case study FAQs" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>
              {`Questions About Builds Like ${cs.client}`}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 34 }}>
              {seo.faqs.map((f) => (
                <div key={f.q} style={{ background: '#F4F2EC', border: '2px solid #17151A', borderRadius: 12, padding: '18px 20px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800 }}>{f.q}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'rgba(23,21,26,.82)' }}>{f.a}</p>
                </div>
              ))}
            </div>

            {seo.relatedLinks?.length > 0 && (
              <div>
                <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: 'var(--indigo)', textTransform: 'uppercase', marginBottom: 12 })}>
                  Related Solutions, Guides &amp; Tools
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {seo.relatedLinks.map((rl) => (
                    <Link key={rl.to} to={rl.to} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                      {`${rl.label} →`}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── RELATED SERVICES & OTHER CASES — ink ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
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
            Explore More Verified Case Files
          </div>
          <div className="cx-grid3" style={{ gap: 20 }}>
            {others.map((o) => (
              <Link key={o.slug} to={`/case-studies/${o.slug}`} style={{ background: 'rgba(244,242,236,.06)', border: '1px solid rgba(244,242,236,.24)', borderRadius: 16, padding: '22px', textDecoration: 'none', color: '#F4F2EC', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={mono({ fontSize: 11, color: '#FFD84D', letterSpacing: '.1em' })}>{`${o.industry.toUpperCase()} · ${o.country.toUpperCase()}`}</div>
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
