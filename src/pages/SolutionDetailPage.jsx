import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { faqSchema, serviceSchema } from '../config/schema';
import caseStudies from '../data/caseStudies';
import VERIFIED_CLIENTS from '../data/verifiedClients';
import {
  AuditConsultationBand,
  ChecklistCardsSection,
  ComparisonTableSection,
  FAQSection,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';
import { Reveal, SecNum, mono } from '../components/ui/primitives';

const resolveProofCards = (slugs = []) => {
  if (!Array.isArray(slugs) || slugs.length === 0) return [];
  const seen = new Set();
  const cards = [];

  for (const slug of slugs) {
    if (!slug || seen.has(slug)) continue;
    const cs = caseStudies.find((c) => c.slug === slug);
    if (cs) {
      seen.add(slug);
      cards.push({
        slug: cs.slug,
        client: cs.client,
        industry: cs.industry,
        country: cs.country,
        stack: Array.isArray(cs.techStack) ? cs.techStack.slice(0, 3).join(' · ') : '',
        summary: cs.headline || cs.overview,
        img: cs.screenshotUrl || null,
        creditVerified: Boolean(cs.creditVerified),
        to: `/case-studies/${cs.slug}`,
        ctaLabel: 'Read Case Study →',
        badge: 'Flagship Case Study',
      });
      continue;
    }

    const cl = VERIFIED_CLIENTS.find((c) => c.slug === slug);
    if (cl) {
      seen.add(slug);
      cards.push({
        slug: cl.slug,
        client: cl.client,
        industry: cl.industry,
        country: cl.country,
        stack: cl.stack || '',
        summary: cl.summary,
        img: cl.desktopImg || null,
        creditVerified: Boolean(cl.creditVerified),
        to: `/clients/${cl.slug}`,
        ctaLabel: 'Inspect Client Profile →',
        badge: cl.creditVerified ? 'Verified Credit Live' : 'Verified Client Build',
      });
    }
  }

  return cards.slice(0, 3);
};

const SolutionDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('solutions', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Industry Growth Solution | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Vertical-specific digital growth, SEO, and web engineering solution by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists,
    schema: item
      ? [
          serviceSchema({ ...item, slug, route: item.route || `/solutions/${slug}` }, { basePath: '/solutions' }),
          faqSchema(item.faqs),
        ].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <h1 className="cx-display cx-h1">Solution Not Found</h1>
          <p className="cx-lead" style={{ marginBottom: 24 }}>
            This industry solution playbook is not available yet.
          </p>
          <Link to="/solutions" className="cx-btn cx-btn-ink">
            Browse Solutions →
          </Link>
        </div>
      </section>
    );
  }

  const proofCards = resolveProofCards(item.proofSlugs);
  const narrativeCount = Array.isArray(item.sections) ? item.sections.length : 0;
  let nextNum = narrativeCount + 1;
  const complianceNum = item.compliance ? String(nextNum++).padStart(2, '0') : null;
  const proofNum = proofCards.length > 0 ? String(nextNum++).padStart(2, '0') : null;
  const tableNum = item.table ? String(nextNum++).padStart(2, '0') : null;
  const stepsNum = String(nextNum++).padStart(2, '0');
  const faqNum = String(nextNum++).padStart(2, '0');

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Vertical Growth Solution'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Request Vertical Scope →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I want a scope for ${item.h1 || item.title}.`}
        breadcrumbBackTo="/solutions"
        breadcrumbBackLabel="← Back to All Solutions"
      />

      <NarrativeSections sections={item.sections} surface="cream" startNum={1} />

      {item.compliance && (
        <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal>
              <SecNum n={complianceNum} label="Sector compliance & guardrails" />
            </Reveal>
            <div
              className="cx-card"
              style={{
                background: '#FFF8E0',
                border: '2px solid #17151A',
                borderRadius: 16,
                padding: 'clamp(22px, 3vw, 34px)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 12 }}>
                <span
                  style={mono({
                    fontSize: 11,
                    fontWeight: 700,
                    background: '#17151A',
                    color: '#FFD84D',
                    borderRadius: 4,
                    padding: '4px 10px',
                    textTransform: 'uppercase',
                  })}
                >
                  {item.compliance.framework || 'Regulatory Guardrails'}
                </span>
              </div>
              <h2 className="cx-display cx-h2" style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', marginBottom: 12 }}>
                {item.compliance.title || 'Compliance & Platform Guardrails'}
              </h2>
              {item.compliance.summary && (
                <p style={{ margin: '0 0 18px', fontSize: 15.5, lineHeight: 1.65, color: 'rgba(23,21,26,.86)', maxWidth: 880 }}>
                  {item.compliance.summary}
                </p>
              )}
              {Array.isArray(item.compliance.rules) && item.compliance.rules.length > 0 && (
                <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                  {item.compliance.rules.map((rule, rIdx) => (
                    <li
                      key={rIdx}
                      style={{
                        background: '#FFFFFF',
                        border: '1.5px solid #17151A',
                        borderRadius: 10,
                        padding: '12px 14px',
                        fontSize: 14,
                        lineHeight: 1.5,
                      }}
                    >
                      <strong style={{ color: 'var(--indigo)', marginRight: 6 }}>✓</strong>
                      {rule}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {proofCards.length > 0 && (
        <section style={{ background: '#F4F2EC', color: '#17151A', borderTop: '2px solid #17151A' }}>
          <div className="cx-wrap cx-section">
            <Reveal>
              <SecNum n={proofNum} label="Verified vertical proof" />
            </Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Live Creativals Deployments
            </h2>
            <div className="cx-grid3" style={{ gap: 20 }}>
              {proofCards.map((p) => (
                <article
                  key={p.slug}
                  className="cx-card"
                  style={{
                    background: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  {p.img && (
                    <div style={{ borderRadius: 10, overflow: 'hidden', border: '1.5px solid #17151A', background: '#17151A', aspectRatio: '16 / 10' }}>
                      <img
                        src={p.img}
                        alt={`${p.client} — ${p.industry} preview`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={mono({ fontSize: 10.5, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase' })}>
                      {`${p.industry} · ${p.country}`}
                    </span>
                    <span
                      style={mono({
                        fontSize: 10,
                        fontWeight: 700,
                        background: '#FFF8E0',
                        border: '1px solid #17151A',
                        borderRadius: 4,
                        padding: '2px 7px',
                      })}
                    >
                      {p.badge}
                    </span>
                  </div>
                  <h3 style={{ margin: 0, fontWeight: 900, fontSize: 19, lineHeight: 1.25 }}>{p.client}</h3>
                  {p.stack && (
                    <div style={mono({ fontSize: 11, color: 'rgba(23,21,26,.7)' })}>
                      {p.stack}
                    </div>
                  )}
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.78)', flex: 1 }}>
                    {p.summary}
                  </p>
                  <Link to={p.to} className="cx-btn cx-btn-ink cx-btn-sm">
                    {p.ctaLabel}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {item.table && (
        <ComparisonTableSection
          title={item.table.title}
          subtitle={item.table.subtitle}
          columns={item.table.columns}
          rows={item.table.rows}
          secNum={tableNum}
        />
      )}

      <ChecklistCardsSection
        title={item.checklistTitle || 'Execution Blueprint'}
        items={item.steps || item.checklist}
        secNum={stepsNum}
      />

      <FAQSection faqs={item.faqs} secNum={faqNum} />

      <RelatedLinksSection links={item.relatedLinks} />

      <AuditConsultationBand
        source={`solution:${slug}`}
        defaultGoal={item.defaultGoal || 'Full-Service Growth Partner'}
      />
    </div>
  );
};

export default SolutionDetailPage;
