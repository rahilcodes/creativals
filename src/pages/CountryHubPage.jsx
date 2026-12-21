import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { countryHubSchema, faqSchema } from '../config/schema';
import { COUNTRY_HUBS, HREFLANG_ALTERNATES } from '../data/countryHubs';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { CALENDLY_URL, Reveal, SecNum, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import {
  CasePreviewFrame,
  PlatformLogoStrip,
  FeaturedProjectGrid,
} from '../components/visuals/ArchitectureVisuals';
import { saveMarketPreference } from '../utils/marketPreference';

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
    alternates: HREFLANG_ALTERNATES,
    schema: [countryHubSchema(hub), faqSchema(hub.faqs)].filter(Boolean),
  });

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 'clamp(34px, 4vw, 52px)', paddingBottom: 'clamp(42px, 5vw, 62px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
            <div style={mono({ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 9, color: 'rgba(244,242,236,.9)' })}>
              {hub.eyebrow}
            </div>
            <nav aria-label="Select regional hub" style={{ display: 'flex', gap: '6px 14px', flexWrap: 'wrap' }}>
              {MARKET_SWITCH_LINKS.map((m) => {
                const active = m.to === hub.path;
                return (
                  <Link
                    key={m.to}
                    to={m.to}
                    onClick={() => saveMarketPreference(m.code)}
                    style={mono({
                      fontSize: 11, fontWeight: active ? 700 : 500, padding: '4px 0', textDecoration: 'none',
                      borderBottom: active ? '2px solid #FFD84D' : '1px solid transparent',
                      color: active ? '#FFD84D' : 'rgba(244,242,236,.9)',
                    })}
                  >
                    {m.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="cx-split-hero">
            <div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.3vw, 58px)', marginBottom: 18, lineHeight: .94 }}>
                <span style={{ display: 'block' }}>{hub.heroLine1}</span>
                <span style={{ display: 'block', color: '#FFD84D', fontStyle: 'italic' }}>{hub.heroAccent}</span>
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 560, marginBottom: 24 }}>
                {hub.heroSub}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
                <a href={`#hub-audit-${hub.code}`} className="cx-btn cx-btn-yellow" style={{ padding: '16px 24px', fontSize: 13 }}>
                  {`Request ${hub.countryName} Scope →`}
                </a>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`hub_hero_calendly:${hub.code}`} className="cx-btn cx-btn-outline-cream" style={{ padding: '15px 22px', fontSize: 13 }}>
                  Book 30-Min Call
                </a>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.28)', paddingTop: 16 }}>
                {hub.stats.map((s) => (
                  <div key={s.l}>
                    <div style={{ fontWeight: 900, fontSize: 'clamp(20px, 2.2vw, 28px)', color: '#FFD84D' }}>{s.v}</div>
                    <div style={mono({ fontSize: 11, opacity: .82, marginTop: 4, textTransform: 'uppercase' })}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {heroCases.length > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <div className="cx-tab-bar" role="tablist" aria-label={`Explore ${hub.countryName} verified websites`}>
                    {heroCases.map((hc, idx) => (
                      <button
                        key={hc.slug}
                        type="button"
                        role="tab"
                        aria-selected={safeHeroIdx === idx}
                        onClick={() => setHeroIdx(idx)}
                        className={`cx-tab-btn${safeHeroIdx === idx ? ' is-active' : ''}`}
                      >
                        {hc.client}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeHeroCase && (
                <div style={{ background: '#17151A', border: '2px solid #17151A', borderRadius: 16, padding: 12, boxShadow: '10px 10px 0 rgba(23,21,26,.35)' }}>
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                    <span style={mono({ fontSize: 11, color: '#FFD84D', letterSpacing: '.06em' })}>
                      {hub.heroShowcaseLabel}
                    </span>
                    {activeHeroCase.casePath && (
                      <Link to={activeHeroCase.casePath} style={mono({ fontSize: 11, fontWeight: 700, color: '#F4F2EC', textDecoration: 'underline', textUnderlineOffset: 3 })}>
                        Inspect Build →
                      </Link>
                    )}
                  </div>
                </div>
              )}

              <div style={mono({ fontSize: 11, textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.85)' })}>
                {hub.timezoneWindow}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE SERVICES FOR THIS MARKET — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <div style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 16, padding: '16px 22px', marginBottom: 40 }}>
            <PlatformLogoStrip heading={`Production Stack Delivered Across ${hub.countryName}`} />
          </div>

          <Reveal><SecNum n="01" label={`${hub.countryName} focus areas`} /></Reveal>
          <div className="cx-bento-2" style={{ gap: 28, alignItems: 'start', marginBottom: 50 }}>
            <div>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 16 }}>
                Highest-ROI capabilities<br />
                <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>{`in ${hub.countryName}.`}</span>
              </h2>
              <p className="cx-lead" style={{ marginBottom: 18 }}>{hub.currencyNote}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.76)' }}>{hub.localProofNote}</p>
              <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/pricing" onClick={() => saveMarketPreference(hub.code)} className="cx-btn cx-btn-ink cx-btn-sm">
                  View Scopes &amp; Pricing →
                </Link>
                <Link to="/clients" className="cx-btn cx-btn-outline-ink cx-btn-sm">Client Websites Hub</Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {hub.topServices.map((srv) => (
                <Link
                  key={srv.slug}
                  to={`/services/${srv.slug}`}
                  className="cx-card-invert"
                  style={{ padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 17.5 }}>{srv.title}</div>
                    <div style={{ fontSize: 13.5, opacity: .78, marginTop: 4 }}>{srv.note}</div>
                  </div>
                  <span style={{ fontWeight: 900, fontSize: 20 }}>→</span>
                </Link>
              ))}
            </div>
          </div>

          <Reveal><SecNum n="02" label="Priority verticals" /></Reveal>
          <div className="cx-bento-2">
            {hub.priorityVerticals.map((v) => (
              <Link
                key={v.slug}
                to={`/industries/${v.slug}`}
                className="cx-card"
                style={{ padding: '22px 24px', textDecoration: 'none', color: '#17151A', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: 19 }}>{v.name}</div>
                  <div style={{ fontSize: 14, color: 'rgba(23,21,26,.74)', marginTop: 4 }}>{v.note}</div>
                </div>
                <span style={{ fontWeight: 900, color: 'var(--indigo)', fontSize: 20 }}>→</span>
              </Link>
            ))}
          </div>

          {hubProjects.length > 0 && (
            <div style={{ marginTop: 50 }}>
              <Reveal><SecNum n="02b" label="Verified project proof" /></Reveal>
              <h3 className="cx-display" style={{ fontSize: 'clamp(26px, 3vw, 38px)', margin: '0 0 22px' }}>
                {hub.projectsHeading || `Verified Builds Delivered Across ${hub.countryName} & International Markets`}
              </h3>
              <FeaturedProjectGrid items={hubProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── REGIONAL FAQ SECTION — white ── */}
      {hub.faqs?.length > 0 && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <div className="cx-grid-faq">
              <div>
                <Reveal><SecNum n="02c" label={`${hub.countryName} buyer questions`} /></Reveal>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
                  {`${hub.countryName} delivery`}<br />
                  <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>answered clearly.</span>
                </h2>
                <p className="cx-lead" style={{ marginBottom: 22 }}>
                  Billing currency, time-zone overlap, privacy &amp; compliance, and IP ownership tailored to your market.
                </p>
                <DirectoryTrustBadges compact />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {hub.faqs.map((f, idx) => (
                  <details key={f.q} className="cx-faq" open={idx === 0}>
                    <summary>
                      <h3>{f.q}</h3>
                      <span className="plus">+</span>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── REGIONAL AUDIT FORM — indigo ── */}
      <section id={`hub-audit-${hub.code}`} style={{ background: 'var(--indigo)', color: '#F4F2EC', scrollMarginTop: 72 }}>
        <div className="cx-wrap cx-section">
          <div className="cx-grid2" style={{ gap: 40, alignItems: 'start' }}>
            <div>
              <SecNum n="03" label={`${hub.countryName} consultation`} dark />
              <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
                Discuss your<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>{`${hub.countryName} roadmap.`}</span>
              </h2>
              <p className="cx-lead cx-lead-light" style={{ marginBottom: 24 }}>
                {`Submit your domain and commercial priorities to connect directly with our ${hub.countryName} overlapping engineering & growth desk.`}
              </p>
              <div style={{ background: 'rgba(23,21,26,.28)', border: '1px solid rgba(244,242,236,.25)', borderRadius: 14, padding: '18px 20px' }}>
                <div style={mono({ fontSize: 11, color: '#FFD84D', marginBottom: 6 })}>REGIONAL DESK LINE</div>
                <div style={{ fontWeight: 800, fontSize: 18 }}>{hub.deskPhone}</div>
                <div style={mono({ fontSize: 11, opacity: .82, marginTop: 4 })}>{hub.timezoneWindow}</div>
              </div>
            </div>

            <QuickAuditBox
              source={`country_hub:${hub.code}`}
              defaultGoal={hub.auditGoalDefault}
              heading={`Request ${hub.countryName} Scope Brief`}
              subtitle="Logged cleanly with instant Calendly option — zero dropped WhatsApp redirects."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CountryHubPage;
