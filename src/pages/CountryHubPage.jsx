import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { COUNTRY_HUBS, HREFLANG_ALTERNATES } from '../data/countryHubs';
import caseStudies, { FEATURED_PROJECTS } from '../data/caseStudies';
import { CALENDLY_URL, Reveal, SecNum, mono } from '../components/ui/primitives';
import QuickAuditBox from '../components/ui/QuickAuditBox';
import { WebDeviceMockup, PlatformLogoStrip, FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';

const CountryHubPage = ({ marketCode = 'us' }) => {
  const hub = COUNTRY_HUBS[marketCode] || COUNTRY_HUBS.us;
  const hubProjects = (hub.featuredSlugs || []).map((slug) => {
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
        casePath: null,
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
  }).filter(Boolean);

  useSEO({
    title: hub.metaTitle,
    description: hub.metaDesc,
    ogLocale: hub.ogLocale,
    keywords: `digital marketing agency ${hub.countryName}, web development ${hub.countryName}, seo services ${hub.countryName}, creativals ${hub.countryName}`,
    alternates: HREFLANG_ALTERNATES,
  });

  return (
    <div>
      {/* ── SPLIT HERO — indigo ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 56, paddingBottom: 68 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.14em', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(23,21,26,.28)', border: '1px solid rgba(244,242,236,.25)', borderRadius: 999, padding: '7px 14px' })}>
              <span className="cx-dot" />
              {hub.eyebrow}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { to: '/in', label: 'India (₹)' },
                { to: '/us', label: 'USA ($)' },
                { to: '/ae', label: 'UAE (AED)' },
              ].map((m) => {
                const active = m.to === hub.path;
                return (
                  <Link
                    key={m.to}
                    to={m.to}
                    style={mono({
                      fontSize: 10.5, fontWeight: 700, padding: '6px 12px', borderRadius: 999, textDecoration: 'none',
                      border: '1px solid rgba(244,242,236,.35)',
                      background: active ? '#FFD84D' : 'transparent',
                      color: active ? '#17151A' : '#F4F2EC',
                    })}
                  >
                    {m.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="cx-split-hero">
            <div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)', marginBottom: 20 }}>
                <span style={{ display: 'block' }}>{hub.heroLine1}</span>
                <span style={{ display: 'block', color: '#FFD84D', fontStyle: 'italic' }}>{hub.heroAccent}</span>
              </h1>
              <p className="cx-lead cx-lead-light" style={{ maxWidth: 560, marginBottom: 28 }}>
                {hub.heroSub}
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 26 }}>
                <a href={`#hub-audit-${hub.code}`} className="cx-btn cx-btn-yellow cx-btn-lg">
                  {`Request ${hub.countryName} Scope →`}
                </a>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`hub_hero_calendly:${hub.code}`} className="cx-btn cx-btn-outline-cream cx-btn-lg">
                  Book 30-Min Strategy Call
                </a>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.28)', paddingTop: 18 }}>
                {hub.stats.map((s) => (
                  <div key={s.l}>
                    <div style={{ fontWeight: 900, fontSize: 'clamp(20px, 2.2vw, 28px)', color: '#FFD84D' }}>{s.v}</div>
                    <div style={mono({ fontSize: 10, opacity: .82, marginTop: 4, textTransform: 'uppercase' })}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <WebDeviceMockup compact />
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
          <div style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 16, padding: '18px 24px', marginBottom: 44 }}>
            <PlatformLogoStrip heading={`Production Stack Delivered Across ${hub.countryName}`} />
          </div>

          <Reveal><SecNum n="01" label={`${hub.countryName} focus areas`} /></Reveal>
          <div className="cx-bento-2" style={{ gap: 28, alignItems: 'start', marginBottom: 56 }}>
            <div>
              <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
                Highest-ROI capabilities<br />
                <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>{`in ${hub.countryName}.`}</span>
              </h2>
              <p className="cx-lead" style={{ marginBottom: 20 }}>{hub.currencyNote}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.76)' }}>{hub.localProofNote}</p>
              <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/pricing" className="cx-btn cx-btn-ink cx-btn-sm">View Scopes &amp; Models →</Link>
                <Link to="/case-studies" className="cx-btn cx-btn-outline-ink cx-btn-sm">Case Studies</Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {hub.topServices.map((srv) => (
                <Link
                  key={srv.slug}
                  to={`/services/${srv.slug}`}
                  className="cx-card-invert"
                  style={{ padding: '20px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}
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
                <span style={{ fontWeight: 900, color: '#4F46E5', fontSize: 20 }}>→</span>
              </Link>
            ))}
          </div>

          {hubProjects.length > 0 && (
            <div style={{ marginTop: 52 }}>
              <Reveal><SecNum n="02b" label="Verified project proof" /></Reveal>
              <h3 className="cx-display" style={{ fontSize: 'clamp(26px, 3vw, 38px)', margin: '0 0 22px' }}>
                {hub.projectsHeading || `Verified Builds Delivered Across ${hub.countryName} & International Markets`}
              </h3>
              <FeaturedProjectGrid items={hubProjects} columns={3} />
            </div>
          )}
        </div>
      </section>

      {/* ── REGIONAL AUDIT FORM — indigo ── */}
      <section id={`hub-audit-${hub.code}`} style={{ background: '#4F46E5', color: '#F4F2EC', scrollMarginTop: 72 }}>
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
