import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { clientProjectSchema, faqSchema } from '../config/schema';
import VERIFIED_CLIENTS, { getVerifiedClientBySlug } from '../data/verifiedClients';
import { getClientSeo } from '../data/clientSeoData';
import { getRelatedServices } from '../data/allServices';
import { CALENDLY_URL, Reveal, SecNum, mono } from '../components/ui/primitives';
import { CasePreviewFrame } from '../components/visuals/ArchitectureVisuals';
import QuickAuditBox from '../components/ui/QuickAuditBox';

const htmlLen = (str = '') => str.replace(/[&<>"']/g, 'xxxxxx').length;

const formatClientTitle = (name = '') => {
  for (const suffix of [' Project Profile | Creativals', ' Project | Creativals', ' | Creativals']) {
    const candidate = `${name}${suffix}`;
    if (htmlLen(candidate) <= 59) return candidate;
  }
  let clean = name.slice(0, 42).replace(/\s+\S*$/, '');
  while (htmlLen(`${clean} | Creativals`) > 59 && clean.includes(' ')) {
    clean = clean.slice(0, clean.lastIndexOf(' '));
  }
  return `${clean.slice(0, 38).trimEnd()} | Creativals`;
};

const formatClientDesc = (client) => {
  const raw = `${client.client} (${client.industry}, ${client.country}): ${client.summary}`;
  if (htmlLen(raw) <= 152) return raw;
  let cut = raw.slice(0, 146).replace(/\s+\S*$/, '');
  while (htmlLen(`${cut}...`) > 152 && cut.includes(' ')) {
    cut = cut.slice(0, cut.lastIndexOf(' '));
  }
  return `${cut.replace(/[\s,.;:]+$/, '')}...`;
};

const ClientProfilePage = () => {
  const { slug } = useParams();
  const client = getVerifiedClientBySlug(slug);
  const seo = client ? getClientSeo(client.slug) : null;

  useSEO({
    title: seo?.seoTitle || (client ? formatClientTitle(client.client) : 'Client Portfolio | Creativals'),
    description: seo?.seoDesc || (client ? formatClientDesc(client) : ''),
    keywords: client ? `${client.client}, ${seo?.h1Sub || ''}, ${client.industry}, ${client.country} web design seo portfolio, creativals` : '',
    schema: client
      ? [clientProjectSchema(client), seo?.faqs?.length ? faqSchema(seo.faqs) : null].filter(Boolean)
      : undefined,
  });

  if (!client) return <Navigate to="/clients" replace />;

  const relatedServices = getRelatedServices(client.relatedServices || []);
  const curIdx = VERIFIED_CLIENTS.findIndex((c) => c.slug === client.slug);
  const peers = [1, 2, 3, 4]
    .map((off) => VERIFIED_CLIENTS[(curIdx + off) % VERIFIED_CLIENTS.length])
    .filter((c) => c && c.slug !== client.slug);

  return (
    <div>
      {/* ── SPLIT HERO — Indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 52, paddingBottom: 64 }}>
          <Link to="/clients" style={mono({ display: 'inline-block', fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#FFD84D', textDecoration: 'none', marginBottom: 20 })}>
            ← Back to Verified Client Portfolio
          </Link>

          <div className="cx-split-hero">
            <div>
              <div style={mono({ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', background: '#FFD84D', color: '#17151A', borderRadius: 4, padding: '6px 14px', marginBottom: 18 })}>
                {`${client.industry} · ${client.country} · ${client.domainStatus}`}
              </div>
              <h1 className="cx-display cx-h1" style={{ fontSize: 'clamp(30px, 4vw, 52px)', marginBottom: 14 }}>
                {client.client}
                {seo?.h1Sub && (
                  <span style={{ display: 'block', fontSize: 'clamp(16px, 1.9vw, 22px)', fontWeight: 700, fontStretch: '100%', textTransform: 'none', letterSpacing: '-0.01em', lineHeight: 1.32, color: '#FFD84D', marginTop: 10 }}>
                    {seo.h1Sub}
                  </span>
                )}
              </h1>
              <p style={{ margin: '0 0 20px', fontSize: 17.5, lineHeight: 1.58, color: 'rgba(244,242,236,.92)' }}>
                {client.summary}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 14, borderTop: '1px solid rgba(244,242,236,.28)', paddingTop: 16, marginBottom: 22 }}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: '#FFD84D' }}>{client.stack}</div>
                  <div style={mono({ fontSize: 11, opacity: .82, marginTop: 4 })}>ARCHITECTURE</div>
                </div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: '#FFD84D' }}>{client.creditVerified ? 'Credit Verified' : 'Live Audited'}</div>
                  <div style={mono({ fontSize: 11, opacity: .82, marginTop: 4 })}>{`CHECKED ${client.verifiedAt}`}</div>
                </div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 18, color: '#FFD84D' }}>{client.country}</div>
                  <div style={mono({ fontSize: 11, opacity: .82, marginTop: 4 })}>TARGET MARKET</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to={`/contact#service=${encodeURIComponent(`${client.client} Similar System`)}`} className="cx-btn cx-btn-yellow">
                  Request Similar Build →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">
                  Book 30-Min Call
                </a>
                {client.linkable && client.liveUrl && (
                  <a href={client.liveUrl} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream">
                    {`Visit ${client.domain} ↗`}
                  </a>
                )}
              </div>
            </div>

            <div>
              <CasePreviewFrame
                screenshotUrl={client.desktopImg}
                mobileScreenshotUrl={client.mobileImg}
                domain={client.domain}
                creditVerified={client.creditVerified}
                eager
                clientName={client.client}
                categoryTag={`${client.industry.toUpperCase()} · ${client.country.toUpperCase()}`}
                highlightStat={client.stack}
              />
              <div style={mono({ fontSize: 11, textAlign: 'center', marginTop: 10, color: 'rgba(244,242,236,.82)' })}>
                {client.linkable
                  ? `Domain Status: ${client.domainStatus} (${client.domain}) · Audited ${client.verifiedAt}`
                  : `Operational Tool / Portal (${client.domain}) · External public linking restricted`}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM, SOLUTION & DELIVERABLES — Cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Scope & engineering breakdown" /></Reveal>
          <div className="cx-grid2" style={{ gap: 24, marginBottom: 34 }}>
            <div className="cx-card" style={{ background: '#FFFFFF' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#B91C1C', marginBottom: 10, textTransform: 'uppercase' })}>
                Business Challenge Addressed
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>What needed solving</h2>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.82)' }}>{client.problem}</p>
            </div>

            <div className="cx-card" style={{ background: '#17151A', color: '#F4F2EC' }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', color: '#3DDC84', marginBottom: 10, textTransform: 'uppercase' })}>
                Solution Shipped
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 12px' }}>How Creativals built it</h2>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.65, color: 'rgba(244,242,236,.88)' }}>{client.solution}</p>
              <div style={mono({ fontSize: 11, color: '#FFD84D' })}>
                Client Privacy: Additional metrics &amp; analytics are shared privately during client discovery with client permission.
              </div>
            </div>
          </div>

          <div className="cx-grid2" style={{ gap: 30, alignItems: 'start' }}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 16px' }}>Verified Deliverables &amp; Services</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {client.deliverables.map((d, i) => (
                  <li key={d} style={{ background: '#FFFFFF', border: '2px solid #17151A', borderRadius: 12, padding: '14px 18px', fontWeight: 700, display: 'flex', gap: 12 }}>
                    <span style={mono({ fontSize: 12, fontWeight: 700, color: 'var(--indigo)' })}>{`0${i + 1}`}</span>
                    {d}
                  </li>
                ))}
              </ul>
              {relatedServices.length > 0 && (
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {relatedServices.map((srv) => (
                    <Link key={srv.slug} to={`/services/${srv.slug}`} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                      {`${srv.title} →`}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <QuickAuditBox
              source={`client_profile:${client.slug}`}
              defaultGoal={`Build Similar System (${client.industry})`}
              heading="Want a Similar Build?"
              subtitle={`Share your URL and target market — we'll map a tailored scope referencing architectures like ${client.client}.`}
            />
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE, DELIVERY PHASES, KPI FRAMEWORK & FAQS — White/Cream ── */}
      {seo && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal><SecNum n="02" label="Architecture & search strategy" /></Reveal>
            <h2 className="cx-display cx-h2" style={{ margin: '0 0 18px', fontSize: 'clamp(26px, 3vw, 40px)' }}>
              {`${client.stack} Strategy for ${client.industry}`}
            </h2>
            <div className="cx-grid2" style={{ gap: 24, marginBottom: 24 }}>
              {seo.architectureNotes.map((para, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: 15.5, lineHeight: 1.72, color: 'rgba(23,21,26,.86)' }}>
                  {para}
                </p>
              ))}
            </div>
            <div style={{ padding: '16px 20px', background: '#FFF8E0', border: '2px solid #17151A', borderRadius: 12, fontSize: 14.5, lineHeight: 1.6, fontWeight: 600, marginBottom: 44 }}>
              {seo.marketContext}
            </div>

            <Reveal><SecNum n="03" label="4-phase delivery roadmap" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 20px' }}>
              {`How We Approach ${client.industry} Builds`}
            </h2>
            <div className="cx-grid2" style={{ gap: 18, marginBottom: 46 }}>
              {seo.buildPhases.map((ph) => (
                <div key={ph.step} className="cx-card" style={{ background: '#F4F2EC' }}>
                  <div style={mono({ fontSize: 11.5, fontWeight: 700, color: 'var(--indigo)', marginBottom: 6 })}>{`PHASE ${ph.step}`}</div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 18.5, fontWeight: 800 }}>{ph.title}</h3>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>{ph.detail}</p>
                </div>
              ))}
            </div>

            <Reveal><SecNum n="04" label="Measurement framework (no fabricated stats)" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>
              {`KPIs Tracked for ${client.country} ${client.industry} Projects`}
            </h2>
            <div className="cx-grid3" style={{ gap: 16, marginBottom: 46 }}>
              {seo.kpiFramework.map((kpi) => (
                <div key={kpi.label} style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 14, padding: '20px 18px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 16.5, fontWeight: 800, color: '#FFD84D' }}>{kpi.label}</h3>
                  <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.58, color: 'rgba(244,242,236,.84)' }}>{kpi.desc}</p>
                </div>
              ))}
            </div>

            <Reveal><SecNum n="05" label="Project & architecture FAQs" /></Reveal>
            <h2 style={{ fontSize: 24, fontWeight: 900, margin: '0 0 18px' }}>
              {`Frequently Asked Questions: ${client.client}`}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 38 }}>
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

      {/* ── MORE VERIFIED CLIENTS — Ink ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
            <div style={mono({ fontSize: 11, letterSpacing: '.14em', color: '#FFD84D', textTransform: 'uppercase' })}>
              More Live Verified Client Profiles
            </div>
            <Link to="/clients" style={mono({ fontSize: 11.5, color: '#F4F2EC', textDecoration: 'underline' })}>
              {`Explore All ${VERIFIED_CLIENTS.length} Client Profiles →`}
            </Link>
          </div>
          <div className="cx-grid2" style={{ gap: 18 }}>
            {peers.map((p) => (
              <Link
                key={p.slug}
                to={`/clients/${p.slug}`}
                style={{ background: 'rgba(244,242,236,.06)', border: '1px solid rgba(244,242,236,.24)', borderRadius: 16, padding: '20px', textDecoration: 'none', color: '#F4F2EC', display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <div style={mono({ fontSize: 11, color: '#FFD84D' })}>{`${p.industry.toUpperCase()} · ${p.country.toUpperCase()}`}</div>
                <div style={{ fontWeight: 900, fontSize: 20 }}>{p.client}</div>
                <p style={{ margin: 0, fontSize: 14, color: 'rgba(244,242,236,.78)' }}>{p.summary}</p>
                <span style={mono({ fontSize: 11, color: '#FFD84D', fontWeight: 700, marginTop: 4 })}>Inspect Profile →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientProfilePage;
