import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { getCaseStudyBySlug } from '../data/caseStudies';
import caseStudies from '../data/caseStudies';
import { getCaseStudySeo } from '../data/caseStudySeoData';
import { getRelatedServices } from '../data/allServices';
import { caseStudySchema, faqSchema } from '../config/schema';
import { CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Rv, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap">
          <Link className="back" to="/case-studies">← Back to All Case Studies</Link>

          <div className="phero-in">
            <div>
              <p className="eyebrow">{`${cs.industry} · ${cs.country}`}</p>
              <h1 className="h1">
                {cs.client}
                {seo?.h1Sub && (
                  <span className="h1-sub">{noDash(seo.h1Sub)}</span>
                )}
              </h1>
              <p className="lede lede-strong">{noDash(cs.headline)}</p>
              <p className="lede">{noDash(cs.overview)}</p>

              <div className="kv">
                {cs.metrics.map((m) => (
                  <div key={m.l}>
                    <div className="kv-v">{m.v}</div>
                    <div className="kv-l">{noDash(m.l)}</div>
                  </div>
                ))}
              </div>

              <div className="phero-cta">
                <Link className="btn btn-ink" to={`/contact#service=${encodeURIComponent(cs.client + ' Similar Build')}`}>
                  Request Similar Architecture <Arr />
                </Link>
                <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer">
                  Book 30-Min Call
                </a>
                {cs.liveUrl && (
                  <a className="tlink" href={cs.liveUrl} target="_blank" rel="noreferrer">
                    {`Visit ${cs.domain}`}<Arr />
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
                <p className="phero-note">{`Live Desktop + Mobile Capture (${cs.capturedAt}) · ${cs.domain}`}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · PROBLEM, GOALS & STRATEGY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <SecLabel n="01">Problem, goals &amp; architecture</SecLabel>
          <div className="duo" style={{ marginTop: 22 }}>
            <Rv className="panel">
              <div className="panel-k">Client Problem &amp; Friction</div>
              <h2 className="panel-t">What held growth back</h2>
              <p>{noDash(cs.challenge)}</p>
              {cs.goals && cs.goals.length > 0 && (
                <>
                  <div className="panel-k" style={{ margin: '18px 0 0' }}>Business Goals</div>
                  <ul className="ticks">
                    {cs.goals.map((g) => <li key={g}>{noDash(g)}</li>)}
                  </ul>
                </>
              )}
            </Rv>

            <Rv className="panel panel-navy">
              <div className="panel-k">Strategy &amp; Outcome Scope</div>
              <h2 className="panel-t">How Creativals approached it</h2>
              <p style={{ flex: 1 }}>{noDash(cs.strategy)}</p>
              <div className="panel-foot">
                <div className="panel-foot-t">{noDash(cs.result)}</div>
                <div className="fine">{`Verification: ${cs.resultVerification} · Timeline: ${cs.timeline}`}</div>
              </div>
            </Rv>
          </div>

          <div className="duo" style={{ marginTop: 'clamp(20px, 2.4vw, 36px)' }}>
            <Rv className="panel">
              <div className="panel-k">Design, UX &amp; Engineering Execution</div>
              <p>{noDash(cs.designAndDev)}</p>
              {cs.techStack && (
                <div className="pills">
                  {cs.techStack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
            </Rv>

            <Rv className="panel">
              <div className="panel-k">SEO, Content &amp; Acquisition Execution</div>
              <p>{noDash(cs.seoAndMarketing)}</p>
              <div className="fine">{`Attribution Status: ${cs.creditVerified ? 'Live Creativals Attribution Verified' : 'Documented Client Engagement'}`}</div>
            </Rv>
          </div>

          <div className="duo gap-top" style={{ alignItems: 'center' }}>
            <div>
              <div className="panel-k">Deliverables Executed</div>
              <h3 className="panel-t">Systems Deployed on This Account</h3>
              <ul className="rules is-list" style={{ marginTop: 18 }}>
                {cs.what_we_did.map((item, idx) => (
                  <li key={item}>
                    <span className="rules-n">{`0${idx + 1}`}</span>
                    {noDash(item)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="panel-k">System Architecture Diagram</div>
              <VisualWidget compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── EXECUTION DEEP DIVE, DELIVERY PHASES, KPIS & FAQS ── */}
      {seo && (
        <>
          <section className="sec nx">
            <div className="wrap">
              <header className="sec-head">
                <SecLabel n="02">Execution deep dive</SecLabel>
                <h2 className="h2 h2-sm">{`Strategic Breakdown: ${cs.industry} in ${cs.country}`}</h2>
              </header>
              <div className="cols2">
                {seo.executionDeepDive.map((para, idx) => (
                  <p key={idx}>{noDash(para)}</p>
                ))}
              </div>
            </div>
          </section>

          <section className="sec sec-lav nx">
            <div className="wrap">
              <header className="sec-head">
                <SecLabel n="03">Delivery methodology</SecLabel>
                <h2 className="h2 h2-sm">{`4-Phase Execution Framework (${cs.client})`}</h2>
              </header>
              <div className="pts pts-2" style={{ borderTopColor: 'rgba(29,26,138,.2)' }}>
                {seo.buildPhases.map((ph) => (
                  <div className="pt" key={ph.step}>
                    <div className="pt-k">{`PHASE ${ph.step}`}</div>
                    <h3 className="pt-t">{noDash(ph.title)}</h3>
                    <p>{noDash(ph.detail)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sec nx">
            <div className="wrap">
              <header className="sec-head">
                <SecLabel n="04">Measurement framework</SecLabel>
                <h2 className="h2 h2-sm">{`How Success Is Measured on ${cs.industry} Engagements`}</h2>
              </header>
              <div className="pts">
                {seo.kpiFramework.map((kpi) => (
                  <div className="pt" key={kpi.label}>
                    <h3 className="pt-t" style={{ marginTop: 0 }}>{noDash(kpi.label)}</h3>
                    <p>{noDash(kpi.desc)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="sec sec-tint nx">
            <div className="wrap">
              <div className="faq">
                <div className="faq-side">
                  <SecLabel n="05">Case study FAQs</SecLabel>
                  <h2 className="h2 h2-sm">{`Questions About Builds Like ${cs.client}`}</h2>
                </div>
                <div className="pts pts-1">
                  {seo.faqs.map((f) => (
                    <div className="pt" key={f.q}>
                      <h3 className="pt-t" style={{ marginTop: 0 }}>{noDash(f.q)}</h3>
                      <p>{noDash(f.a)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {seo.relatedLinks?.length > 0 && (
                <div className="more">
                  <span className="more-l">Related Solutions, Guides &amp; Tools</span>
                  {seo.relatedLinks.map((rl) => (
                    <Link key={rl.to} to={rl.to}>{noDash(rl.label)}<Arr /></Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* ── RELATED SERVICES & OTHER CASES ── */}
      <section className="sec nx">
        <div className="wrap">
          {related.length > 0 && (
            <div className="more" style={{ marginTop: 0, paddingTop: 0, borderTop: 0, marginBottom: 'clamp(36px, 4.4vw, 64px)' }}>
              <span className="more-l">Core Services Deployed</span>
              {related.map((srv) => (
                <Link key={srv.slug} to={`/services/${srv.slug}`}>{srv.title}<Arr /></Link>
              ))}
            </div>
          )}

          <div className="sub-h" style={{ marginTop: 0 }}>Explore More Verified Case Files</div>
          <div className="pts">
            {others.map((o) => (
              <Link className="pt" key={o.slug} to={`/case-studies/${o.slug}`}>
                <div className="pt-k">{`${o.industry.toUpperCase()} · ${o.country.toUpperCase()}`}</div>
                <div className="pt-t">{o.client}</div>
                <p style={{ flex: 1 }}>{noDash(o.headline)}</p>
                <span className="tlink" style={{ marginTop: 16, alignSelf: 'flex-start' }}>Read Case File <Arr /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetailPage;
