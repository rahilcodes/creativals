import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { clientProjectSchema, faqSchema } from '../config/schema';
import VERIFIED_CLIENTS, { getVerifiedClientBySlug } from '../data/verifiedClients';
import { getClientSeo } from '../data/clientSeoData';
import { getRelatedServices } from '../data/allServices';
import { CALENDLY_URL } from '../components/ui/primitives';
import { Arr, Rv, SecLabel, noDash } from '../components/ui/ds';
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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap">
          <Link className="back" to="/clients">← Back to Verified Client Portfolio</Link>

          <div className="phero-in">
            <div>
              <p className="eyebrow">{`${client.industry} · ${client.country} · ${client.domainStatus}`}</p>
              <h1 className="h1">
                {client.client}
                {seo?.h1Sub && (
                  <span className="h1-sub">{noDash(seo.h1Sub)}</span>
                )}
              </h1>
              <p className="lede">{noDash(client.summary)}</p>

              <div className="kv">
                <div>
                  <div className="kv-v">{client.stack}</div>
                  <div className="kv-l">ARCHITECTURE</div>
                </div>
                <div>
                  <div className="kv-v">{client.creditVerified ? 'Credit Verified' : 'Live Audited'}</div>
                  <div className="kv-l">{`CHECKED ${client.verifiedAt}`}</div>
                </div>
                <div>
                  <div className="kv-v">{client.country}</div>
                  <div className="kv-l">TARGET MARKET</div>
                </div>
              </div>

              <div className="phero-cta">
                <Link className="btn btn-ink" to={`/contact#service=${encodeURIComponent(`${client.client} Similar System`)}`}>
                  Request Similar Build <Arr />
                </Link>
                <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer">
                  Book 30-Min Call
                </a>
                {client.linkable && client.liveUrl && (
                  <a className="tlink" href={client.liveUrl} target="_blank" rel="noreferrer">
                    {`Visit ${client.domain}`}<Arr />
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
              <p className="phero-note">
                {client.linkable
                  ? `Domain Status: ${client.domainStatus} (${client.domain}) · Audited ${client.verifiedAt}`
                  : `Operational Tool / Portal (${client.domain}) · External public linking restricted`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · PROBLEM, SOLUTION & DELIVERABLES ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <SecLabel n="01">Scope &amp; engineering breakdown</SecLabel>
          <div className="duo" style={{ marginTop: 22 }}>
            <Rv className="panel">
              <div className="panel-k">Business Challenge Addressed</div>
              <h2 className="panel-t">What needed solving</h2>
              <p>{noDash(client.problem)}</p>
            </Rv>

            <Rv className="panel panel-navy">
              <div className="panel-k">Solution Shipped</div>
              <h2 className="panel-t">How Creativals built it</h2>
              <p style={{ flex: 1 }}>{noDash(client.solution)}</p>
              <div className="fine">
                Client Privacy: Additional metrics &amp; analytics are shared privately during client discovery with client permission.
              </div>
            </Rv>
          </div>

          <div className="duo gap-top" style={{ alignItems: 'start' }}>
            <div>
              <h3 className="panel-t">Verified Deliverables &amp; Services</h3>
              <ul className="rules is-list" style={{ marginTop: 18 }}>
                {client.deliverables.map((d, i) => (
                  <li key={d}>
                    <span className="rules-n">{`0${i + 1}`}</span>
                    {noDash(d)}
                  </li>
                ))}
              </ul>
              {relatedServices.length > 0 && (
                <div className="more" style={{ marginTop: 24, paddingTop: 0, borderTop: 0 }}>
                  {relatedServices.map((srv) => (
                    <Link key={srv.slug} to={`/services/${srv.slug}`}>{srv.title}<Arr /></Link>
                  ))}
                </div>
              )}
            </div>

            <QuickAuditBox
              source={`client_profile:${client.slug}`}
              defaultGoal={`Build Similar System (${client.industry})`}
              heading="Want a Similar Build?"
              subtitle={`Share your URL and target market, we'll map a tailored scope referencing architectures like ${client.client}.`}
            />
          </div>
        </div>
      </section>

      {/* ── ARCHITECTURE, DELIVERY PHASES, KPI FRAMEWORK & FAQS ── */}
      {seo && (
        <>
          <section className="sec nx">
            <div className="wrap">
              <header className="sec-head">
                <SecLabel n="02">Architecture &amp; search strategy</SecLabel>
                <h2 className="h2 h2-sm">{`${client.stack} Strategy for ${client.industry}`}</h2>
              </header>
              <div className="cols2">
                {seo.architectureNotes.map((para, idx) => (
                  <p key={idx}>{noDash(para)}</p>
                ))}
              </div>
              <div className="note">{noDash(seo.marketContext)}</div>
            </div>
          </section>

          <section className="sec sec-lav nx">
            <div className="wrap">
              <header className="sec-head">
                <SecLabel n="03">4-phase delivery roadmap</SecLabel>
                <h2 className="h2 h2-sm">{`How We Approach ${client.industry} Builds`}</h2>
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
                <SecLabel n="04">Measurement framework (no fabricated stats)</SecLabel>
                <h2 className="h2 h2-sm">{`KPIs Tracked for ${client.country} ${client.industry} Projects`}</h2>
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
                  <SecLabel n="05">Project &amp; architecture FAQs</SecLabel>
                  <h2 className="h2 h2-sm">{`Frequently Asked Questions: ${client.client}`}</h2>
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

      {/* ── MORE VERIFIED CLIENTS ── */}
      <section className="sec nx">
        <div className="wrap">
          <div className="sec-row">
            <div className="sub-h">More Live Verified Client Profiles</div>
            <Link className="tlink" to="/clients">{`Explore All ${VERIFIED_CLIENTS.length} Client Profiles`}<Arr /></Link>
          </div>
          <div className="pts pts-2">
            {peers.map((p) => (
              <Link className="pt" key={p.slug} to={`/clients/${p.slug}`}>
                <div className="pt-k">{`${p.industry.toUpperCase()} · ${p.country.toUpperCase()}`}</div>
                <div className="pt-t">{p.client}</div>
                <p style={{ flex: 1 }}>{noDash(p.summary)}</p>
                <span className="tlink" style={{ marginTop: 16, alignSelf: 'flex-start' }}>Inspect Profile <Arr /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientProfilePage;
