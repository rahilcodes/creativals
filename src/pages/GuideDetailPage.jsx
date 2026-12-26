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
import { Arr } from '../components/ui/ds';

const GuideDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('guides', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Growth & Cost Guide | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Operator-level digital marketing, web engineering, and conversion guide by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    ogType: 'article',
    noindex: !exists,
    schema: item
      ? [articleSchema({ ...item, slug, route: item.route || `/guides/${slug}` }, { basePath: '/guides' }), faqSchema(item.faqs)].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Guide Not Found</h1>
            <p className="lede">
              This growth guide could not be found.
            </p>
            <div className="phero-cta">
              <Link to="/guides" className="btn btn-ink">Browse Guides <Arr /></Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Operator Growth Guide'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Request Audit Brief →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I just read ${item.h1 || item.title} and want help implementing it.`}
        breadcrumbBackTo="/guides"
        breadcrumbBackLabel="← Back to All Guides"
      />
      <NarrativeSections sections={item.sections} surface="cream" startNum={1} />
      {item.table && (
        <ComparisonTableSection
          title={item.table.title}
          subtitle={item.table.subtitle}
          columns={item.table.columns}
          rows={item.table.rows}
          secNum="03"
        />
      )}
      <ChecklistCardsSection title={item.checklistTitle || 'Diagnostic Action Checklist'} items={item.steps || item.checklist} secNum="04" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="guides" currentSlug={slug} />
      <AuditConsultationBand source={`guide:${slug}`} defaultGoal={item.defaultGoal || 'SEO & Organic Search Growth'} />
    </div>
  );
};

export default GuideDetailPage;
