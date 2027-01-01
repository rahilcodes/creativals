import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { getAllArticles } from '../data/blogArticles';
import { getProjectsForService } from '../data/caseStudies';
import { waLink, CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Dot, EndDot, Rv, SecLabel, noDash, useStepsRail } from '../components/ui/ds';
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
  const stepsRef = useRef(null);
  useStepsRail(stepsRef);
  // Bands alternate plain and tinted all the way down, with or without the deep dive.
  const faqTone = hasDeepDive ? '' : ' sec-tint';
  const relTone = hasDeepDive ? ' sec-tint' : '';

  return (
    <div>
      {/* ── HERO: label, H1, lede, actions + capability diagram ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">{`${service.category} · ${service.title}`}</p>
            <h1 className="h1">
              {headRest.length > 0 ? `${noDash(headLine1)} ` : <EndDot>{headLine1}</EndDot>}
              {headRest.length > 0 && (
                <>
                  <br />
                  <em><EndDot>{headRest.join(' ')}</EndDot></em>
                </>
              )}
            </h1>
            <p className="lede">{noDash(service.heroSub)}</p>
            <div className="phero-cta">
              <Link className="btn btn-ink" to={`/contact#service=${encodeURIComponent(service.title)}`} data-track-location={`service_hero_scope:${service.slug}`}>
                Request Scope Brief <Arr />
              </Link>
              <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`service_hero_calendly:${service.slug}`}>
                Book 30-Min Call
              </a>
              <a className="tlink" href={wa} target="_blank" rel="noreferrer" data-track-location={`service_hero:${service.slug}`}>
                OR WHATSAPP DESK <Arr />
              </a>
            </div>
          </div>

          <div>
            <CategoryVisual compact />
            <p className="phero-note">{visualCaption}</p>
          </div>
        </div>
      </section>

      {/* ── 01 FAIL REASONS ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The diagnosis</SecLabel>
            <h2 className="h2">
              {`Why ${service.title} ${service.title.trim().endsWith('s') && !service.title.trim().endsWith('ss') ? 'fail' : 'fails'}`}<br />
              <span className="dim">without a connected system<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">If any of these bottlenecks look familiar, your budget is leaking before enquiries reach your team.</p>
            </div>
          </Rv>
          <div className="pts">
            {service.failReasons.map((f, i) => (
              <Rv className="pt" key={f.title}>
                <div className="pt-k">{`Failure 0${i + 1}`}</div>
                <h3 className="pt-t">{noDash(f.title)}</h3>
                <p>{noDash(f.desc)}</p>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 METRICS + INDUSTRY PROOF ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Execution standards</SecLabel>
            <h2 className="h2">
              {`${service.title} architecture`}<br />
              <span className="dim">standards &amp; sector fit<Dot /></span>
            </h2>
          </Rv>
          <div className="stats">
            {service.metrics.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{noDash(m.label)}</div>
              </Rv>
            ))}
          </div>
          <div className={`duo${service.caseStudies.length > 0 ? '' : ' is-solo'}`} style={{ marginTop: 'clamp(36px, 4.4vw, 64px)' }}>
            <Rv className="panel">
              <div className="panel-k">Sector application</div>
              <div className="rules">
                {service.industries.map((ind) => (
                  <div key={ind.name}>
                    <span className="rules-a">{noDash(ind.name)}</span>
                    <span className="rules-b">{noDash(ind.result)}</span>
                  </div>
                ))}
              </div>
            </Rv>
            {/* Case-study card renders only with verified entries (CLAUDE.md content policy) */}
            {service.caseStudies.length > 0 && (
              <Rv className="panel">
                <div className="panel-k">Verified case scope</div>
                <div className="rules">
                  {service.caseStudies.map((cs) => (
                    <div key={cs.client} style={{ display: 'block' }}>
                      <div className="rules-a">{cs.client}</div>
                      <div className="shift">
                        <s>{noDash(cs.before)}</s>
                        <span aria-hidden="true">→</span>
                        <b>{noDash(cs.after)}</b>
                      </div>
                      <span className="shift-tag">{noDash(cs.system)}</span>
                    </div>
                  ))}
                </div>
              </Rv>
            )}
          </div>

          {serviceProjects.length > 0 && (
            <div>
              <div className="sub-h">Verified Live Builds &amp; Case Examples</div>
              <FeaturedProjectGrid items={serviceProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── 03 SYSTEM STEPS ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="03">The method</SecLabel>
            <h2 className="h2">
              {`How our ${service.title} system`}<br />
              <span className="dim">turns intent into enquiries<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">{noDash(service.systemApproach)}</p>
            </div>
          </Rv>
          <div className="steps" ref={stepsRef} style={{ '--n': service.systemSteps.length }}>
            <div className="steps-rail" aria-hidden="true"><span /></div>
            {service.systemSteps.map((s, i) => (
              <div className="step" key={s.step}>
                <div className="step-n">{String(i + 1).padStart(2, '0')}</div>
                <div className="step-t">{noDash(s.step)}</div>
                <div className="step-b">{noDash(s.desc)}</div>
                <div className="step-tag">{`Step ${i + 1}/${service.systemSteps.length}`}</div>
              </div>
            ))}
          </div>
          <Rv className="steps-cta">
            <a className="btn btn-paper" href={wa} target="_blank" rel="noreferrer">Build this for my business <Arr /></a>
            <span className="fine">FREE AUDIT · NO COMMITMENT · REPLY IN 2 HRS</span>
          </Rv>
        </div>
      </section>

      {/* ── 04 OUTCOMES + MECHANISM ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="04">What you get</SecLabel>
            <h2 className="h2">
              {`${service.title} deliverables`}<br />
              <span className="dim">and why each step converts<Dot /></span>
            </h2>
          </Rv>
          <div className="duo">
            <Rv className="panel">
              <div className="panel-k">What you get</div>
              <ul className="rules is-list">
                {service.outcomes.map((o, i) => (
                  <li key={o}>
                    <span className="rules-n" aria-hidden="true">{`0${i + 1}`}</span>
                    {noDash(o)}
                  </li>
                ))}
              </ul>
            </Rv>
            <Rv className="panel panel-navy">
              <div className="panel-k">Why this works</div>
              <p className="panel-lead">{noDash(service.mechanism)}</p>
              <div className="panel-foot">
                <div className="panel-foot-t">
                  {isOrganicSeo ? 'Transparent KPI accountability' : 'Milestone SLAs & Day-1 Asset Ownership'}
                </div>
                <p>
                  {isOrganicSeo
                    ? 'Weekly execution logs, Google Search Console before-and-after benchmarks, and realistic milestone tracking, zero black-box promises.'
                    : 'Documented weekly sprint milestones, Core Web Vitals & conversion telemetry verification, full ownership of all code/ad accounts, and no 12-month lock-in.'}
                </p>
              </div>
            </Rv>
          </div>
        </div>
      </section>

      {/* ── OPTIONAL DEEP-DIVE GUIDE ── */}
      <DeepDiveSection deepDive={service.deepDive} secNum="05" label="Strategy & Scope" />

      {/* ── FAQ ── */}
      <section className={`sec${faqTone} nx`}>
        <div className="wrap faq">
          <Rv className="faq-side">
            <SecLabel n={faqSecNum}>Questions</SecLabel>
            <h2 className="h2">
              {`${service.title} questions`}<br />
              <span className="dim">answered clearly<Dot /></span>
            </h2>
            <p className="lede">Everything founders usually ask before we start. Anything else, ask us on WhatsApp.</p>
          </Rv>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details className="qa" key={faq.q} name="service-faq">
                <summary><h3>{noDash(faq.q)}</h3><span className="qa-i">+</span></summary>
                <p>{noDash(faq.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED SYSTEMS ── */}
      {(related.length > 0 || relatedGuides.length > 0) && (
        <section className={`sec${relTone} nx`}>
          <div className="wrap">
            <Rv as="header" className="sec-head">
              <SecLabel n={relSecNum}>Related systems</SecLabel>
              <h2 className="h2">
                Systems that scale alongside<br />
                <span className="dim">{service.title.toLowerCase()}<Dot /></span>
              </h2>
            </Rv>
            {related.length > 0 && (
              <div className="linkgrid">
                {related.map((r) => (
                  <Link key={r.slug} to={`/services/${r.slug}`}>{r.title}<Arr /></Link>
                ))}
              </div>
            )}
            {relatedGuides.length > 0 && (
              <div>
                <div className="sub-h">Technical guides &amp; cost breakdowns</div>
                <div className="pts pts-2">
                  {relatedGuides.slice(0, 4).map((g) => (
                    <Link className="pt" key={g.slug} to={`/blog/${g.slug}`}>
                      <span className="pt-k">{`${g.category} · ${g.readTime}`}</span>
                      <span className="pt-t pt-go"><span>{noDash(g.title)}</span><Arr /></span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <Rv className="sec-end">
              <Link className="btn btn-line" to="/services">{`View all ${PROOF_FACTS.serviceCount} services`}<Arr /></Link>
            </Rv>
          </div>
        </section>
      )}

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <h2 className="h2 h2-xl">
              Ready to build your<br />
              <span className="dim">{`${service.title.toLowerCase()} system?`}</span>
            </h2>
            <p className="lede">Free audit. No commitment. Just clarity on exactly what to fix.</p>
            <div className="cta-row">
              <a className="btn btn-paper" href={wa} target="_blank" rel="noreferrer" data-track-location={`service_final_wa:${service.slug}`}>Get Free Audit on WhatsApp <Arr /></a>
              <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`service_final_calendly:${service.slug}`}>Book 30-Min Call <Arr /></a>
              <Link className="btn btn-ghost" to={`/contact#service=${encodeURIComponent(service.title)}`}>Written Scope <Arr /></Link>
            </div>
            <p className="fine" style={{ marginTop: 22, color: 'rgba(255,255,255,.72)' }}>Takes 30 seconds · No spam · Just real help</p>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default ServicePageTemplate;
