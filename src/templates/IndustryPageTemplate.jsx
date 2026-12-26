import React from 'react';
import { Link } from 'react-router-dom';
import { getRelatedServices } from '../data/allServices';
import { getProjectsForIndustry } from '../data/caseStudies';
import { waLink, CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Dot, EndDot, Rv, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">{`Vertical Playbook · ${industry.title}`}</p>
            <h1 className="h1">
              {noDash(headLine1)}<br />
              <em><EndDot>{headLine2}</EndDot></em>
            </h1>
            <p className="lede">{noDash(industry.heroSub)}</p>
            <div className="phero-cta">
              <Link className="btn btn-ink" to={`/contact#industry=${encodeURIComponent(industry.title)}`} data-track-location={`industry_hero_scope:${industry.slug}`}>
                Request Industry Audit <Arr />
              </Link>
              <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`industry_hero_calendly:${industry.slug}`}>
                Book 30-Min Call
              </a>
              <a className="tlink" href={waLink(waMsg)} target="_blank" rel="noreferrer" data-track-location={`industry_hero:${industry.slug}`}>
                OR WHATSAPP <Arr />
              </a>
            </div>
          </div>

          <div>
            <HeroVisual compact />
          </div>
        </div>
      </section>

      {/* ── 01 · PAIN POINTS ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The problem</SecLabel>
            <h2 className="h2">
              {`Why most ${industry.problemHeadingNoun || `${industry.title.toLowerCase()} businesses`}`}<br />
              <span className="dim">leave money on the table<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">{noDash(industry.industryProblem)}</p>
            </div>
          </Rv>

          <div className="pts">
            {industry.painPoints.map((p, i) => (
              <Rv className="pt" key={p}>
                <div className="pt-k">{`✕ LEAK ${String(i + 1).padStart(2, '0')}`}</div>
                <div className="pt-t" style={{ fontSize: 'clamp(18px, 1.5vw, 21px)', lineHeight: 1.35, letterSpacing: '-.015em' }}>{noDash(p)}</div>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── 02 · STATS ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Architecture benchmarks</SecLabel>
            <h2 className="h2">
              {`${industry.title} system`}<br />
              <span className="dim">deliverables &amp; targets<Dot /></span>
            </h2>
          </Rv>

          <div className="stats">
            {industry.metrics.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{noDash(m.label)}</div>
              </Rv>
            ))}
          </div>

          {/* Case studies render only with verified entries (CLAUDE.md content policy) */}
          {industry.caseStudies.length > 0 && (
          <div className="duo gap-top">
            {industry.caseStudies.map((cs) => (
              <Rv className="panel" key={cs.client}>
                <div className="panel-k">Engagement scope</div>
                <div className="rules-a" style={{ fontSize: 21 }}>{cs.client}</div>
                <div className="shift" style={{ margin: '12px 0 14px' }}>
                  <s>{noDash(cs.before)}</s>
                  <span>→</span>
                  <b>{noDash(cs.after)}</b>
                </div>
                <div className="fine">{`SYSTEM: ${cs.system.toUpperCase()}`}</div>
              </Rv>
            ))}
          </div>
          )}

          {industryProjects.length > 0 && (
            <div>
              <div className="sub-h">{`Verified ${industry.title} Websites & Launches`}</div>
              <FeaturedProjectGrid items={industryProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── 03 · THE SYSTEM ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="03">How we fix it</SecLabel>
            <h2 className="h2">
              {`Full-stack system for`}<br />
              <span className="dim">{industry.title.toLowerCase()}<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">{noDash(industry.systemApproach)}</p>
            </div>
          </Rv>

          <Rv className="nlist">
            {industry.systemSteps.map((step, i) => (
              <div key={step}>
                <span className="nlist-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="nlist-t">{noDash(step)}</span>
              </div>
            ))}
          </Rv>

          <div className="pts gap-top" style={{ borderTopColor: 'rgba(29,26,138,.2)' }}>
            {industry.useCases.map((uc, i) => (
              <Rv className="pt" key={uc.title}>
                <div className="pt-k">{String(i + 1).padStart(2, '0')}</div>
                <div className="pt-t">{noDash(uc.title)}</div>
                <p>{noDash(uc.desc)}</p>
              </Rv>
            ))}
          </div>

          <Rv className="panel panel-navy gap-top">
            <div className="panel-k">Why it works</div>
            <p className="panel-lead" style={{ maxWidth: '44em' }}>{noDash(industry.mechanism)}</p>
          </Rv>
        </div>
      </section>

      {/* ── OPTIONAL STRATEGY DEEP-DIVE ── */}
      <DeepDiveSection deepDive={industry.deepDive} secNum="04" label="Strategy & Scope" tone="" />

      {/* ── FAQ ── */}
      {industry.faqs && industry.faqs.length > 0 && (
        <section className={`sec nx${hasDeepDive ? ' sec-tint' : ''}`}>
          <div className="wrap faq">
            <Rv className="faq-side">
              <SecLabel n={faqSec}>Questions</SecLabel>
              <h2 className="h2">
                {`Things ${industry.faqSubject || `${industry.title.toLowerCase()} owners`}`}<br />
                <span className="dim">owners ask us<Dot /></span>
              </h2>
            </Rv>
            <div className="faq-list">
              {industry.faqs.map((f) => (
                <details key={f.q} className="qa" name="industry-faq">
                  <summary><h3>{noDash(f.q)}</h3><span className="qa-i">+</span></summary>
                  <p>{noDash(f.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SYSTEMS FOR THIS INDUSTRY ── */}
      {relatedServices.length > 0 && (
        <section className={`sec nx${hasDeepDive ? '' : ' sec-tint'}`}>
          <div className="wrap">
            <Rv as="header" className="sec-head">
              <SecLabel n={relSec}>Systems for this industry</SecLabel>
              <h2 className="h2">
                What we deploy for<br />
                <span className="dim">{industry.title.toLowerCase()}<Dot /></span>
              </h2>
            </Rv>
            <div className="linkgrid">
              {relatedServices.map((r) => (
                <Link key={r.slug} to={`/services/${r.slug}`}>{r.title}<Arr /></Link>
              ))}
            </div>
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
            <SecLabel n={ctaSec}>Free · No commitment</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to grow your<br />
              <span className="dim">{`${industry.title.toLowerCase()} business?`}</span>
            </h2>
            <p className="lede">
              One conversation. We'll audit your current setup and tell you exactly where the growth opportunity
              is, at zero cost.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href={waLink(waMsg)} target="_blank" rel="noreferrer" data-track-location={`industry_final_wa:${industry.slug}`}>
                Chat on WhatsApp, it's free <Arr />
              </a>
              <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`industry_final_calendly:${industry.slug}`}>
                Book 30-Min Call <Arr />
              </a>
              <Link className="btn btn-ghost" to="/pricing">View Plans <Arr /></Link>
            </div>
            <p className="fine" style={{ marginTop: 22 }}>NO COMMITMENT · NO PITCH · JUST REAL HELP</p>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default IndustryPageTemplate;
