import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { articleSchema, faqSchema } from '../config/schema';
import {
  AuditConsultationBand,
  ChecklistCardsSection,
  ComparisonTableSection,
  FAQSection,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';

const CompareDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('compare', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Platform & Strategy Comparison | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Unbiased side-by-side platform, channel, and ROI comparison by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    ogType: 'article',
    noindex: !exists,
    schema: item
      ? [articleSchema({ ...item, slug, route: item.route || `/compare/${slug}` }, { basePath: '/compare' }), faqSchema(item.faqs)].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <h1 className="cx-display cx-h1">Comparison Not Found</h1>
          <p className="cx-lead" style={{ marginBottom: 24 }}>
            This comparison guide is not available yet.
          </p>
          <Link to="/compare" className="cx-btn cx-btn-ink">Browse Comparisons →</Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Side-by-Side Comparison'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Get Stack Recommendation →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! Looking at ${item.h1 || item.title} — can you advise on the right fit?`}
        breadcrumbBackTo="/compare"
        breadcrumbBackLabel="← Back to All Comparisons"
      />
      {item.table && (
        <ComparisonTableSection
          title={item.table.title || 'Decision Matrix'}
          subtitle={item.table.subtitle}
          columns={item.table.columns}
          rows={item.table.rows}
          secNum="01"
        />
      )}
      <NarrativeSections sections={item.sections} surface="cream" startNum={2} />
      <ChecklistCardsSection title={item.checklistTitle || 'Selection Rules'} items={item.steps || item.checklist} secNum="04" surface="white" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="compare" currentSlug={slug} />
      <AuditConsultationBand source={`compare:${slug}`} defaultGoal={item.defaultGoal || 'Website & E-Commerce Development'} />
    </div>
  );
};

export default CompareDetailPage;
