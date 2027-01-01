import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { countryHubSchema, faqSchema } from '../config/schema';
import { COUNTRY_HUBS, HREFLANG_ALTERNATES } from '../data/countryHubs';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Dot, EndDot, Rv, SecLabel, noDash } from '../components/ui/ds';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import {
  CasePreviewFrame,
  PlatformLogoStrip,
  FeaturedProjectGrid,
} from '../components/visuals/ArchitectureVisuals';
import { saveMarketPreference } from '../utils/marketPreference';
import '../styles/pages/hubs.css';

const resolveProjectCard = (slug) => {
  const cs = caseStudies.find((c) => c.slug === slug);
  if (cs) {
    return {
      slug: cs.slug,
      casePath: `/case-studies/${cs.slug}`,
      client: cs.client,
      domain: cs.domain,
      country: cs.country,
      industry: cs.industry,
      headline: cs.headline,
      desktopImg: cs.screenshotUrl,
      mobileImg: cs.mobileScreenshotUrl,
      creditVerified: cs.creditVerified,
    };
  }
  const fp = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (fp) {
    return {
      slug: fp.slug,
      casePath: `/clients/${fp.slug}`,
      url: fp.url,
      client: fp.client,
      domain: fp.domain,
      country: fp.country,
      industry: fp.industry,
      headline: fp.summary,
      desktopImg: fp.desktopImg,
      mobileImg: fp.mobileImg,
      creditVerified: fp.creditVerified,
    };
  }
  return null;
};

const MARKET_SWITCH_LINKS = [
  { code: 'global', to: '/', label: 'Global' },
  { code: 'in', to: '/in', label: 'India (₹)' },
  { code: 'us', to: '/us', label: 'USA ($)' },
  { code: 'uk', to: '/uk', label: 'UK (£)' },
  { code: 'ca', to: '/ca', label: 'Canada ($)' },
  { code: 'ae', to: '/ae', label: 'UAE (AED)' },
];

const CountryHubPage = ({ marketCode = 'us' }) => {
  const hub = COUNTRY_HUBS[marketCode] || COUNTRY_HUBS.us;
  const heroCases = (hub.heroShowcaseSlugs || []).map(resolveProjectCard).filter(Boolean);
  const hubProjects = (hub.featuredSlugs || []).map(resolveProjectCard).filter(Boolean);
  const [heroIdx, setHeroIdx] = useState(0);
  const safeHeroIdx = heroIdx < heroCases.length ? heroIdx : 0;
  const activeHeroCase = heroCases[safeHeroIdx] || hubProjects[0];

  useEffect(() => {
    saveMarketPreference(hub.code);
  }, [hub.code]);

  useSEO({
    title: hub.metaTitle,
    description: hub.metaDesc,
    ogLocale: hub.ogLocale,
    keywords: `digital marketing agency ${hub.countryName}, web development ${hub.countryName}, seo services ${hub.countryName}, branding automation ${hub.countryName}, creativals`,
    // /fl is a US sub-region with no ISO country hreflang; omit non-reciprocal alternates (#112).
    alternates: hub.code === 'fl' ? null : HREFLANG_ALTERNATES,
    schema: [countryHubSchema(hub), faqSchema(hub.faqs)].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap">
          <div className="hb-top">
            <p className="eyebrow">{noDash(hub.eyebrow)}</p>
            <nav className="hb-switch" aria-label="Select regional hub">
              {MARKET_SWITCH_LINKS.map((m) => {
                const active = m.to === hub.path;
                return (
                  <Link
                    key={m.to}
                    to={m.to}
                    onClick={() => saveMarketPreference(m.code)}
                    className={active ? 'is-on' : undefined}
                  >
                    {m.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="phero-in">
            <div>
              <h1 className="h1">
                {`${noDash(hub.heroLine1)} `}<br />
                <em><EndDot>{hub.heroAccent}</EndDot></em>
              </h1>
              <p className="lede">{noDash(hub.heroSub)}</p>

              <div className="phero-cta">
                <a className="btn btn-ink" href={`#hub-audit-${hub.code}`}>
                  {`Request ${hub.countryName} Scope`}<Arr />
                </a>
                <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`hub_hero_calendly:${hub.code}`}>
                  Book 30-Min Call
                </a>
              </div>

              <div className="kv">
                {hub.stats.map((s) => (
                  <div key={s.l}>
                    <div className="kv-v">{s.v}</div>
                    <div className="kv-l">{noDash(s.l)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {heroCases.length > 1 && (
                <div className="filters hb-tabs" role="tablist" aria-label={`Explore ${hub.countryName} verified websites`}>
                  {heroCases.map((hc, idx) => (
                    <button
                      key={hc.slug}
                      type="button"
                      role="tab"
                      aria-selected={safeHeroIdx === idx}
                      onClick={() => setHeroIdx(idx)}
                      className={safeHeroIdx === idx ? 'is-on' : undefined}
                    >
                      {hc.client}
                    </button>
                  ))}
                </div>
              )}

              {activeHeroCase && (
                <div>
                  <CasePreviewFrame
                    screenshotUrl={activeHeroCase.desktopImg}
                    mobileScreenshotUrl={activeHeroCase.mobileImg}
                    domain={activeHeroCase.domain}
                    creditVerified={activeHeroCase.creditVerified}
                    eager
                    clientName={activeHeroCase.client}
                    categoryTag={`${activeHeroCase.industry} · ${activeHeroCase.country}`}
                    highlightStat={activeHeroCase.domain}
                  />
                  <div className="hb-shot-foot">
                    <span className="fine">{noDash(hub.heroShowcaseLabel)}</span>
                    {activeHeroCase.casePath && (
                      <Link className="tlink" to={activeHeroCase.casePath}>
                        Inspect Build <Arr />
                      </Link>
                    )}
                  </div>
                </div>
              )}

              <p className="phero-note">{noDash(hub.timezoneWindow)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE SERVICES FOR THIS MARKET ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <div className="panel" style={{ marginBottom: 'clamp(30px, 3.8vw, 56px)' }}>
            <PlatformLogoStrip heading={`Production Stack Delivered Across ${hub.countryName}`} />
          </div>

          <div className="hb-split">
            <Rv>
              <SecLabel n="01">{`${hub.countryName} focus areas`}</SecLabel>
              <h2 className="h2">
                Highest-ROI capabilities<br />
                <span className="dim">{`in ${hub.countryName}`}<Dot /></span>
              </h2>
              <p className="lede">{noDash(hub.currencyNote)}</p>
              <p className="hb-body">{noDash(hub.localProofNote)}</p>
              {hub.code === 'in' && (
                <div className="more">
                  <Link to="/branding-agency-hyderabad">Branding Agency Hyderabad <Arr /></Link>
                  <Link to="/social-media-marketing-agency-hyderabad">Social Media Marketing Hyderabad <Arr /></Link>
                  <Link to="/graphic-design-agency-hyderabad">Graphic Design Agency Hyderabad <Arr /></Link>
                  <Link to="/digital-marketing-agency-for-small-businesses">Small Business Digital Marketing <Arr /></Link>
                  <Link to="/services/website-maintenance">Website Maintenance &amp; Care <Arr /></Link>
                </div>
              )}
              {hub.cityLinks?.length > 0 && (
                <div className="more">
                  {hub.cityLinks.map((c) => (
                    <Link key={c.to} to={c.to}>{noDash(c.label)}<Arr /></Link>
                  ))}
                </div>
              )}
              <div className="sec-end">
                <Link className="btn btn-ink" to="/pricing" onClick={() => saveMarketPreference(hub.code)}>
                  View Scopes &amp; Pricing <Arr />
                </Link>
                <Link className="btn btn-line" to="/clients">Client Websites Hub</Link>
              </div>
            </Rv>

            <div className="pts pts-1">
              {hub.topServices.map((srv) => (
                <Link key={srv.slug} to={`/services/${srv.slug}`} className="pt">
                  <div className="pt-t pt-go" style={{ marginTop: 0 }}>{noDash(srv.title)}<Arr /></div>
                  <p>{noDash(srv.note)}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="gap-top">
            <Rv className="hb-label"><SecLabel n="02">Priority verticals</SecLabel></Rv>
            <div className="pts pts-2">
              {hub.priorityVerticals.map((v) => (
                <Link key={v.slug} to={`/industries/${v.slug}`} className="pt">
                  <div className="pt-t pt-go" style={{ marginTop: 0 }}>{noDash(v.name)}<Arr /></div>
                  <p>{noDash(v.note)}</p>
                </Link>
              ))}
            </div>
          </div>

          {hubProjects.length > 0 && (
            <div className="gap-top">
              <SecLabel n="02b">Verified project proof</SecLabel>
              <h3 className="h3" style={{ margin: '18px 0 clamp(26px, 3vw, 40px)' }}>
                {noDash(hub.projectsHeading || `Verified Builds Delivered Across ${hub.countryName} & International Markets`)}
              </h3>
              <FeaturedProjectGrid items={hubProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── REGIONAL FAQ SECTION ── */}
      {hub.faqs?.length > 0 && (
        <section className="sec nx">
          <div className="wrap faq">
            <Rv className="faq-side">
              <SecLabel n="02c">{`${hub.countryName} buyer questions`}</SecLabel>
              <h2 className="h2">
                {`${hub.countryName} delivery`}<br />
                <span className="dim">answered clearly<Dot /></span>
              </h2>
              <p className="lede">
                Billing currency, time-zone overlap, privacy &amp; compliance, and IP ownership tailored to your market.
              </p>
              <DirectoryTrustBadges compact />
            </Rv>
            <div className="faq-list">
              {hub.faqs.map((f, idx) => (
                <details key={f.q} className="qa" open={idx === 0}>
                  <summary><h3>{noDash(f.q)}</h3><span className="qa-i">+</span></summary>
                  <p>{noDash(f.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── REGIONAL AUDIT FORM: closing band ── */}
      <section id={`hub-audit-${hub.code}`} className="cta nx" style={{ scrollMarginTop: 72 }}>
        <div className="wrap">
          <div className="hb-split">
            <div>
              <SecLabel n="03">{`${hub.countryName} consultation`}</SecLabel>
              <h2 className="h2">
                Discuss your<br />
                <span className="dim">{`${hub.countryName} roadmap`}<Dot /></span>
              </h2>
              <p className="lede">
                {`Submit your domain and commercial priorities to connect directly with our ${hub.countryName} overlapping engineering & growth desk.`}
              </p>
              <div className="hb-desk">
                <div className="fine">REGIONAL DESK LINE</div>
                <div className="hb-desk-v">{hub.deskPhone}</div>
                <div className="fine">{noDash(hub.timezoneWindow)}</div>
              </div>
            </div>

            <QuickAuditBox
              source={`country_hub:${hub.code}`}
              defaultGoal={hub.auditGoalDefault}
              heading={`Request ${hub.countryName} Scope Brief`}
              subtitle="Logged cleanly with instant Calendly option, zero dropped WhatsApp redirects."
            />
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default CountryHubPage;
