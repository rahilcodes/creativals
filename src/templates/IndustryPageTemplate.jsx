import React from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { getProjectsForIndustry } from '../data/caseStudies';
import { Reveal, SecNum, waLink, CALENDLY_URL, mono } from '../components/ui/primitives';
import { PROOF_FACTS } from '../config/organization';
import DeepDiveSection from '../components/ui/DeepDiveSection';
import { SeoGeoVisual, PaidAndCommerceVisual, AutomationFlowVisual, FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';

function pickIndustryVisual(slug) {
  if (['ecommerce-brands', 'hotels-resorts', 'restaurants'].includes(slug)) return PaidAndCommerceVisual;
  if (['saas-tech', 'b2b-enterprise', 'real-estate'].includes(slug)) return AutomationFlowVisual;
  return SeoGeoVisual;
}

const IndustryPageTemplate = ({ industry }) => {
  const waMsg = `Hi! I run a business in the ${industry.title} industry. I want a free growth audit.`;
  const [headLine1, headLine2] = industry.heroHeadline.split('\n');
  const relatedServices = getRelatedServices(industry.relatedServices || []);
  const hasDeepDive = Boolean(industry.deepDive);
  const faqSec = hasDeepDive ? '05' : '04';
  const relSec = hasDeepDive ? '06' : '05';
  const ctaSec = hasDeepDive ? (relatedServices.length > 0 ? '07' : '06') : (relatedServices.length > 0 ? '06' : '05');
  const HeroVisual = pickIndustryVisual(industry.slug);
  const industryProjects = getProjectsForIndustry(industry.slug, 3);

  return (
    <div>
      {/* ── SPLIT HERO (indigo) ────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 'clamp(42px, 5vw, 68px)', paddingBottom: 'clamp(48px, 6vw, 76px)' }}>
          <div className="cx-split-hero">
            <div>
              <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 9, color: 'rgba(244,242,236,.9)', marginBottom: 20 })}>
                {`Vertical Playbook · ${industry.title}`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.5vw, 60px)', marginBottom: 20 }}>
                {headLine1}<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{headLine2}</span>
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 580, marginBottom: 28 }}>{industry.heroSub}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link
                  to={`/contact#industry=${encodeURIComponent(industry.title)}`}
                  data-track-location={`industry_hero_scope:${industry.slug}`}
                  className="cx-btn cx-btn-lg cx-btn-yellow"
                >
                  Request Industry Audit →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`industry_hero_calendly:${industry.slug}`} className="cx-btn cx-btn-lg cx-btn-outline-cream">
                  Book 30-Min Call
                </a>
                <a href={waLink(waMsg)} target="_blank" rel="noreferrer" data-track-location={`industry_hero:${industry.slug}`} style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline', padding: '6px 4px' })}>
                  OR WHATSAPP →
                </a>
              </div>
            </div>

            <div>
              <HeroVisual compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · PAIN POINTS (cream) ───────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The problem" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24, maxWidth: 980 }}>
              {`Why most ${industry.problemHeadingNoun || `${industry.title.toLowerCase()} businesses`}`}<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>leave money on the table.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="cx-lead" style={{ maxWidth: 680, marginBottom: 56 }}>{industry.industryProblem}</p>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22 }}>
            {industry.painPoints.map((p, i) => (
              <Reveal key={p} delay={(i % 3) * 60}>
                <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box', padding: '30px 28px' }}>
                  <div style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', color: '#B91C1C', marginBottom: 14 })}>
                    {`✕ LEAK ${String(i + 1).padStart(2, '0')}`}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16.5, lineHeight: 1.45 }}>{p}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 · STATS BAND (yellow) ───────────────────────────── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Architecture benchmarks" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 56 }}>
              {`${industry.title} system`}<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>deliverables &amp; targets.</span>
            </h2>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22, marginBottom: 56 }}>
            {industry.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 80}>
                <div style={{ borderTop: '4px solid #17151A', paddingTop: 22 }}>
                  <div style={{ fontWeight: 900, fontStretch: '122%', fontSize: 'clamp(52px,6vw,84px)', lineHeight: .9, letterSpacing: '-0.03em' }}>{m.value}</div>
                  <div style={mono({ fontSize: 12, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', marginTop: 14, opacity: .82 })}>{m.label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Case studies render only with verified entries (CLAUDE.md content policy) */}
          {industry.caseStudies.length > 0 && (
          <div className="cx-grid2" style={{ gap: 22 }}>
            {industry.caseStudies.map((cs, i) => (
              <Reveal key={cs.client} delay={i * 80}>
                <div className="cx-card-ink" style={{ height: '100%', boxSizing: 'border-box' }}>
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 14 })}>Engagement scope</div>
                  <div style={{ fontWeight: 800, fontSize: 21, marginBottom: 18 }}>{cs.client}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
                    <span style={mono({ fontSize: 12.5, padding: '6px 12px', borderRadius: 4, border: '1px solid rgba(244,242,236,.35)', color: 'rgba(244,242,236,.7)' })}>{cs.before}</span>
                    <span style={{ fontWeight: 900 }}>→</span>
                    <span style={mono({ fontSize: 12.5, fontWeight: 600, padding: '6px 12px', borderRadius: 4, background: '#FFD84D', color: '#17151A' })}>{cs.after}</span>
                  </div>
                  <div style={mono({ fontSize: 11.5, letterSpacing: '.06em', opacity: .82 })}>{`SYSTEM: ${cs.system.toUpperCase()}`}</div>
                </div>
              </Reveal>
            ))}
          </div>
          )}

          {industryProjects.length > 0 && (
            <div style={{ marginTop: 44 }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 16 })}>
                {`Verified ${industry.title} Websites & Launches`}
              </div>
              <FeaturedProjectGrid items={industryProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── 03 · THE SYSTEM (ink) ──────────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="How we fix it" dark /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              {`Full-stack system for`}<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{`${industry.title.toLowerCase()}.`}</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 680, marginBottom: 56 }}>{industry.systemApproach}</p>
          </Reveal>

          <Reveal delay={180}>
            <div>
              {industry.systemSteps.map((step, i) => (
                <div
                  key={step}
                  style={{
                    display: 'flex', alignItems: 'baseline', gap: 'clamp(20px,4vw,48px)',
                    padding: '26px 0',
                    borderTop: '1px solid rgba(244,242,236,.25)',
                    borderBottom: i === industry.systemSteps.length - 1 ? '1px solid rgba(244,242,236,.25)' : 'none',
                  }}
                >
                  <span style={mono({ fontSize: 13, fontWeight: 600, color: '#FFD84D', flex: 'none' })}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontWeight: 900, fontStretch: '118%', textTransform: 'uppercase', fontSize: 'clamp(22px,3.2vw,40px)', letterSpacing: '-0.02em' }}>{step}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="cx-grid3" style={{ gap: 22, marginTop: 64 }}>
            {industry.useCases.map((uc, i) => (
              <Reveal key={uc.title} delay={i * 80}>
                <div style={{ border: '1px solid rgba(244,242,236,.35)', borderRadius: 16, padding: '28px 26px', height: '100%', boxSizing: 'border-box' }}>
                  <div style={{ fontWeight: 900, fontSize: 34, fontStretch: '120%', color: '#FFD84D', marginBottom: 12 }}>{String(i + 1).padStart(2, '0')}</div>
                  <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>{uc.title}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(244,242,236,.75)' }}>{uc.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ marginTop: 64, border: '1px solid rgba(244,242,236,.35)', borderRadius: 18, padding: 'clamp(28px,4vw,44px)' }}>
              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 16 })}>Why it works</div>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: 'rgba(244,242,236,.85)', maxWidth: 880 }}>{industry.mechanism}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OPTIONAL STRATEGY DEEP-DIVE — white ──────────────── */}
      <DeepDiveSection deepDive={industry.deepDive} secNum="04" label="Strategy & Scope" />

      {/* ── FAQ (cream) ───────────────────────────────────────── */}
      {industry.faqs && industry.faqs.length > 0 && (
        <section style={{ background: '#F4F2EC', color: '#17151A' }}>
          <div className="cx-wrap cx-section">
            <div className="cx-grid-faq">
              <div>
                <Reveal><SecNum n={faqSec} label="Questions" /></Reveal>
                <Reveal delay={60}>
                  <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                    {`Things ${industry.faqSubject || `${industry.title.toLowerCase()} owners`}`}<br />
                    <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>owners ask us.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={120}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {industry.faqs.map((f) => (
                    <details key={f.q} className="cx-faq">
                      <summary><h3>{f.q}</h3><span className="plus">+</span></summary>
                      <p>{f.a}</p>
                    </details>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ── SYSTEMS FOR THIS INDUSTRY (cream) ─────────────────── */}
      {relatedServices.length > 0 && (
        <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n={relSec} label="Systems for this industry" /></Reveal>
            <Reveal delay={60}>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 48 }}>
                What we deploy for<br />
                <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>{`${industry.title.toLowerCase()}.`}</span>
              </h2>
            </Reveal>
            <div className="cx-grid2" style={{ gap: 18 }}>
              {relatedServices.map((r, i) => (
                <Reveal key={r.slug} delay={i * 80}>
                  <Link
                    to={`/services/${r.slug}`}
                    className="cx-card-invert"
                    style={{ padding: '22px 24px', height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 16.5, letterSpacing: '-0.01em' }}>{r.title}</span>
                    <span aria-hidden="true" style={{ fontWeight: 900, fontSize: 18, flex: 'none' }}>→</span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center' }}>
                <Link to="/services" className="cx-btn cx-btn-outline-ink">{`View all ${PROOF_FACTS.serviceCount} services →`}</Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── FINAL CTA (indigo) ────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n={ctaSec} label="Free · No commitment" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Ready to grow your<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{`${industry.title.toLowerCase()} business?`}</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520 }}>
                  One conversation. We'll audit your current setup and tell you exactly where the growth opportunity
                  is — at zero cost.
                </p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <a href={waLink(waMsg)} target="_blank" rel="noreferrer" data-track-location={`industry_final_wa:${industry.slug}`} className="cx-btn cx-btn-lg cx-btn-yellow">
                  Chat on WhatsApp — it's free →
                </a>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`industry_final_calendly:${industry.slug}`} className="cx-btn cx-btn-lg cx-btn-outline-cream">
                  Book 30-Min Call →
                </a>
                <Link to="/pricing" className="cx-btn cx-btn-lg cx-btn-outline-cream">View Plans →</Link>
              </div>
              <div style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .82, marginTop: 14 })}>NO COMMITMENT · NO PITCH · JUST REAL HELP</div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustryPageTemplate;
