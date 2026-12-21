import React from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { getAllArticles } from '../data/blogArticles';
import { getProjectsForService } from '../data/caseStudies';
import { Reveal, SecNum, waLink, CALENDLY_URL, mono } from '../components/ui/primitives';
import { PROOF_FACTS } from '../config/organization';
import DeepDiveSection from '../components/ui/DeepDiveSection';
import {
  WebDeviceMockup,
  SeoGeoVisual,
  AutomationFlowVisual,
  PaidAndCommerceVisual,
  BrandingCreativeVisual,
  FeaturedProjectGrid,
} from '../components/visuals/ArchitectureVisuals';

function pickServiceVisual(slug) {
  if (['search-engine-optimization', 'technical-seo', 'ai-seo-geo', 'local-maps-gbp'].includes(slug)) {
    return { Visual: SeoGeoVisual, label: 'Search + AI Citation Architecture Preview' };
  }
  if (['workflow-automations', 'ai-chatbots', 'crm-management', 'api-integrations'].includes(slug)) {
    return { Visual: AutomationFlowVisual, label: 'CRM + WhatsApp + AI Orchestration Flow' };
  }
  if (['brand-identity', 'logo-design', 'ui-ux-design', 'social-media-graphics', 'direct-response-video', 'short-form-content', 'photography', 'print-packaging', 'pitch-decks', 'copywriting-scripts'].includes(slug)) {
    return { Visual: BrandingCreativeVisual, label: 'Brand Identity, Design & Production System' };
  }
  if (['google-ads-ppc', 'paid-social-ads', 'conversion-optimization', 'lead-generation-funnels', 'email-marketing', 'whatsapp-sms-marketing', 'social-media-management', 'influencer-partnerships'].includes(slug)) {
    return { Visual: PaidAndCommerceVisual, label: 'Acquisition & Landing Page Conversion Funnel' };
  }
  return { Visual: WebDeviceMockup, label: 'Web Engineering & UX Performance Architecture' };
}

const ServicePageTemplate = ({ service }) => {
  const related = getRelatedServices(service.relatedServices || []);
  const relatedGuides = getAllArticles().filter((a) => (a.relatedServices || []).includes(service.slug));
  const wa = waLink(`Hi! I'm interested in ${service.title} for my business.`);
  const [headLine1, ...headRest] = service.heroHeadline.split('\n');
  const isOrganicSeo = ['search-engine-optimization', 'technical-seo', 'ai-seo-geo', 'local-maps-gbp'].includes(service.slug);
  const hasDeepDive = Boolean(service.deepDive);
  const faqSecNum = hasDeepDive ? '06' : '05';
  const relSecNum = hasDeepDive ? '07' : '06';
  const { Visual: CategoryVisual, label: visualCaption } = pickServiceVisual(service.slug);
  const serviceProjects = getProjectsForService(service.slug, 3);

  return (
    <div>
      {/* ── SPLIT HERO — indigo ───────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 'clamp(42px, 5vw, 68px)', paddingBottom: 'clamp(48px, 6vw, 78px)' }}>
          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 9, fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '6px 12px', marginBottom: 22 })}>
                <span style={{ width: 6, height: 6, borderRadius: 2, background: '#17151A' }} />{`${service.category} · ${service.title}`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.5vw, 62px)', marginBottom: 20 }}>
                {headLine1}
                {headRest.length > 0 && (
                  <>
                    <br />
                    <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{headRest.join(' ')}</span>
                  </>
                )}
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 580, marginBottom: 28 }}>{service.heroSub}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Link
                  to={`/contact#service=${encodeURIComponent(service.title)}`}
                  data-track-location={`service_hero_scope:${service.slug}`}
                  className="cx-btn cx-btn-lg cx-btn-yellow"
                >
                  Request Scope Brief →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`service_hero_calendly:${service.slug}`} className="cx-btn cx-btn-lg cx-btn-outline-cream">
                  Book 30-Min Call
                </a>
                <a href={wa} target="_blank" rel="noreferrer" data-track-location={`service_hero:${service.slug}`} style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline', padding: '6px 4px' })}>
                  OR WHATSAPP DESK →
                </a>
              </div>
            </div>

            <div>
              <CategoryVisual compact />
              <div style={mono({ fontSize: 11, textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.84)' })}>
                {visualCaption}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 FAIL REASONS — cream ───────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The diagnosis" /></Reveal>
          <div style={{ marginBottom: 56 }}>
            <Reveal delay={60}>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                {`Why ${service.title} ${service.title.trim().endsWith('s') && !service.title.trim().endsWith('ss') ? 'fail' : 'fails'}`}<br />
                <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>without a connected system.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="cx-lead" style={{ maxWidth: 620 }}>
                If any of these bottlenecks look familiar, your budget is leaking before enquiries reach your team.
              </p>
            </Reveal>
          </div>
          <div className="cx-grid3">
            {service.failReasons.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box' }}>
                  <div style={mono({ display: 'inline-block', fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', background: '#B91C1C', color: '#FFFFFF', borderRadius: 4, padding: '4px 10px', marginBottom: 18 })}>
                    {`Failure 0${i + 1}`}
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: 21, letterSpacing: '-0.01em', margin: '0 0 12px' }}>{f.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.78)' }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 METRICS + INDUSTRY PROOF — yellow ──────────────── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Execution standards" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 56 }}>
              {`${service.title} architecture`}<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>standards &amp; sector fit.</span>
            </h2>
          </Reveal>
          <div className="cx-grid3" style={{ marginBottom: 64 }}>
            {service.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 100}>
                <div style={{ borderTop: '3px solid #17151A', paddingTop: 22 }}>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(52px,6vw,84px)', fontStretch: '122%', lineHeight: .95, letterSpacing: '-0.02em' }}>{m.value}</div>
                  <div style={mono({ fontSize: 12, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', marginTop: 14, opacity: .75 })}>{m.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className={service.caseStudies.length > 0 ? 'cx-grid2' : undefined} style={{ gap: 26 }}>
            <Reveal>
              <div style={{ border: '2px solid #17151A', borderRadius: 18, padding: '28px 26px', background: '#FFF8E0', height: '100%', boxSizing: 'border-box' }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 20, opacity: .7 })}>Sector application</div>
                {service.industries.map((ind, i) => (
                  <div key={ind.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '13px 0', borderTop: i > 0 ? '1px solid rgba(23,21,26,.18)' : 'none' }}>
                    <span style={{ fontWeight: 800, fontSize: 16 }}>{ind.name}</span>
                    <span style={mono({ fontSize: 12.5, fontWeight: 600, color: 'var(--indigo)', textAlign: 'right' })}>{ind.result}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            {/* Case-study card renders only with verified entries (CLAUDE.md content policy) */}
            {service.caseStudies.length > 0 && (
              <Reveal delay={100}>
                <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 18, padding: '28px 26px', height: '100%', boxSizing: 'border-box' }}>
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 20, color: '#FFD84D' })}>Verified case scope</div>
                  {service.caseStudies.map((cs, i) => (
                    <div key={cs.client} style={{ padding: '14px 0', borderTop: i > 0 ? '1px solid rgba(244,242,236,.2)' : 'none' }}>
                      <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 8 }}>{cs.client}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                        <span style={mono({ fontSize: 12, opacity: .6, textDecoration: 'line-through' })}>{cs.before}</span>
                        <span aria-hidden="true" style={{ color: '#FFD84D', fontWeight: 900 }}>→</span>
                        <span style={mono({ fontSize: 13.5, fontWeight: 600, color: '#FFD84D' })}>{cs.after}</span>
                      </div>
                      <span style={mono({ display: 'inline-block', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', border: '1px solid rgba(244,242,236,.35)', borderRadius: 4, padding: '5px 11px', opacity: .85 })}>{cs.system}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {serviceProjects.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#17151A', marginBottom: 16 })}>
                Verified Live Builds &amp; Case Examples
              </div>
              <FeaturedProjectGrid items={serviceProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── 03 SYSTEM STEPS — ink ─────────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="The method" dark /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
              {`How our ${service.title} system`}<br />
              <span style={{ color: '#FFD84D' }}>turns intent into enquiries.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="cx-lead cx-lead-light" style={{ margin: '0 0 56px', maxWidth: 620 }}>{service.systemApproach}</p>
          </Reveal>
          <div>
            {service.systemSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 70} className="cx-sysrow">
                <div style={{ fontWeight: 900, fontSize: 44, fontStretch: '112%', color: '#FFD84D' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div style={{ fontWeight: 800, fontSize: 23, letterSpacing: '-0.01em' }}>{s.step}</div>
                <div className="cx-sysdesc" style={{ fontSize: 15, lineHeight: 1.58, color: 'rgba(244,242,236,.84)' }}>{s.desc}</div>
                <div className="cx-systag" style={mono({ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', border: '1px solid rgba(244,242,236,.4)', borderRadius: 4, padding: '6px 12px', whiteSpace: 'nowrap' })}>
                  {`Step ${i + 1}/${service.systemSteps.length}`}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ marginTop: 52, display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <a href={wa} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-cream">Build this for my business →</a>
              <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .82 })}>FREE AUDIT · NO COMMITMENT · REPLY IN 2 HRS</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 04 OUTCOMES + MECHANISM — cream ───────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="04" label="What you get" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 56 }}>
              {`${service.title} deliverables`}<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>and why each step converts.</span>
            </h2>
          </Reveal>
          <div className="cx-grid2">
            <Reveal>
              <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box' }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 22 })}>What you get</div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                  {service.outcomes.map((o, i) => (
                    <li key={o} style={{ display: 'flex', gap: 14, alignItems: 'baseline', padding: '12px 0', borderTop: i > 0 ? '1px solid rgba(23,21,26,.12)' : 'none', fontSize: 15.5, fontWeight: 600, lineHeight: 1.5 }}>
                      <span aria-hidden="true" style={mono({ fontSize: 12, color: 'var(--indigo)', fontWeight: 600 })}>{`0${i + 1}`}</span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="cx-card-indigo" style={{ height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 22 })}>Why this works</div>
                <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.7, color: 'rgba(244,242,236,.9)', flex: 1 }}>{service.mechanism}</p>
                <div style={{ marginTop: 28, borderTop: '1px solid rgba(244,242,236,.25)', paddingTop: 20 }}>
                  <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>
                    {isOrganicSeo ? 'Transparent KPI accountability' : 'Milestone SLAs & Day-1 Asset Ownership'}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'rgba(244,242,236,.82)' }}>
                    {isOrganicSeo
                      ? 'Weekly execution logs, Google Search Console before-and-after benchmarks, and realistic milestone tracking — zero black-box promises.'
                      : 'Documented weekly sprint milestones, Core Web Vitals & conversion telemetry verification, full ownership of all code/ad accounts, and no 12-month lock-in.'}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── OPTIONAL DEEP-DIVE GUIDE — white ───────────────────── */}
      <DeepDiveSection deepDive={service.deepDive} secNum="05" label="Strategy & Scope" />

      {/* ── FAQ — cream ────────────────────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid-faq">
            <div>
              <Reveal><SecNum n={faqSecNum} label="Questions" /></Reveal>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  {`${service.title} questions`}<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>answered clearly.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead" style={{ maxWidth: 420 }}>
                  Everything founders usually ask before we start. Anything else — ask us on WhatsApp.
                </p>
              </Reveal>
            </div>
            <div style={{ borderBottom: '1.5px solid rgba(23,21,26,.22)' }}>
              {service.faqs.map((faq, i) => (
                <Reveal key={faq.q} delay={i * 40}>
                  <details className="cx-faq">
                    <summary><h3>{faq.q}</h3><span className="plus">+</span></summary>
                    <p>{faq.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED SYSTEMS — white (breaks adjacent cream rhythm) ─ */}
      {(related.length > 0 || relatedGuides.length > 0) && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1.5px solid rgba(23,21,26,.16)' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n={relSecNum} label="Related systems" /></Reveal>
            <Reveal delay={60}>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 48 }}>
                Systems that scale alongside<br />
                <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>{`${service.title.toLowerCase()}.`}</span>
              </h2>
            </Reveal>
            {related.length > 0 && (
              <div className="cx-grid3" style={{ gap: 18 }}>
                {related.map((r, i) => (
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
            )}
            {relatedGuides.length > 0 && (
              <div style={{ marginTop: related.length > 0 ? 34 : 0 }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 14 })}>
                  Technical guides &amp; cost breakdowns
                </div>
                <div className="cx-grid2" style={{ gap: 16 }}>
                  {relatedGuides.slice(0, 4).map((g) => (
                    <Link
                      key={g.slug}
                      to={`/blog/${g.slug}`}
                      className="cx-card"
                      style={{
                        background: '#FFFFFF',
                        border: '2px solid #17151A',
                        borderRadius: 14,
                        padding: '18px 22px',
                        textDecoration: 'none',
                        color: '#17151A',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <span style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--indigo)' })}>
                        {`${g.category} · ${g.readTime}`}
                      </span>
                      <span style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.35, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                        <span>{g.title}</span>
                        <span aria-hidden="true" style={{ fontWeight: 900, flex: 'none' }}>→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <Reveal>
              <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center' }}>
                <Link to="/services" className="cx-btn cx-btn-outline-ink">{`View all ${PROOF_FACTS.serviceCount} services →`}</Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── FINAL CTA — indigo ────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section" style={{ textAlign: 'center' }}>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 22 }}>
              Ready to build your<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{`${service.title.toLowerCase()} system?`}</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 540, margin: '0 auto 36px' }}>
              Free audit. No commitment. Just clarity on exactly what to fix.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
                <a href={wa} target="_blank" rel="noreferrer" data-track-location={`service_final_wa:${service.slug}`} className="cx-btn cx-btn-lg cx-btn-yellow">Get Free Audit on WhatsApp →</a>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`service_final_calendly:${service.slug}`} className="cx-btn cx-btn-lg cx-btn-outline-cream">Book 30-Min Call →</a>
                <Link to={`/contact#service=${encodeURIComponent(service.title)}`} className="cx-btn cx-btn-lg cx-btn-outline-cream">Written Scope →</Link>
              </div>
              <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .82, textTransform: 'uppercase' })}>Takes 30 seconds · No spam · Just real help</span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ServicePageTemplate;
