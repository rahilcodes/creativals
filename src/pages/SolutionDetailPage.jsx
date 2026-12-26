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
import { Arr, Rv, SecLabel, noDash } from '../components/ui/ds';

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
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Solution Not Found</h1>
            <p className="lede">
              This industry solution playbook is not available yet.
            </p>
            <div className="phero-cta">
              <Link to="/solutions" className="btn btn-ink">Browse Solutions <Arr /></Link>
            </div>
          </div>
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
        <section className="sec nx">
          <div className="wrap">
            <Rv>
              <SecLabel n={complianceNum}>Sector compliance &amp; guardrails</SecLabel>
            </Rv>
            <div className="panel" style={{ marginTop: 22 }}>
              <div className="panel-k">
                <span>{noDash(item.compliance.framework || 'Regulatory Guardrails')}</span>
              </div>
              <h2 className="panel-t">
                {noDash(item.compliance.title || 'Compliance & Platform Guardrails')}
              </h2>
              {item.compliance.summary && (
                <p style={{ maxWidth: '54em' }}>
                  {noDash(item.compliance.summary)}
                </p>
              )}
              {Array.isArray(item.compliance.rules) && item.compliance.rules.length > 0 && (
                <ul className="ticks pg-ticks2" style={{ marginTop: 20 }}>
                  {item.compliance.rules.map((rule, rIdx) => (
                    <li key={rIdx}>{noDash(rule)}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {proofCards.length > 0 && (
        <section className="sec sec-tint nx">
          <div className="wrap">
            <Rv as="header" className="sec-head">
              <SecLabel n={proofNum}>Verified vertical proof</SecLabel>
              <h2 className="h2 h2-sm">
                Live Creativals Deployments
              </h2>
            </Rv>
            <div className="cases is-filtered">
              {proofCards.map((p) => (
                <article key={p.slug} className="case">
                  {p.img && (
                    <div className="frame-shot">
                      <img
                        src={p.img}
                        alt={`${p.client} — ${p.industry} preview`}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="case-body" style={p.img ? undefined : { marginTop: 0 }}>
                    <div className="case-meta" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="case-tag">
                        {`${p.industry} · ${p.country}`}
                      </span>
                      <span className="tag">
                        {p.badge}
                      </span>
                    </div>
                    <h3 className="case-t">{p.client}</h3>
                    {p.stack && (
                      <div className="case-p" style={{ fontSize: 14 }}>
                        {p.stack}
                      </div>
                    )}
                    <p className="case-p">
                      {noDash(p.summary)}
                    </p>
                    <div className="case-foot">
                      <Link to={p.to} className="tlink">
                        {p.ctaLabel.replace(/\s*→$/, '')}
                        <Arr />
                      </Link>
                    </div>
                  </div>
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
