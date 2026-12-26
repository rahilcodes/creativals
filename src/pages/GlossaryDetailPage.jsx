import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { definedTermSchema, faqSchema } from '../config/schema';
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

const GlossaryDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('glossary', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Growth Glossary Entry | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Technical SEO, AI search, and web performance definition by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists,
    schema: item
      ? [definedTermSchema({ ...item, slug, route: item.route || `/glossary/${slug}` }), faqSchema(item.faqs)].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Term Not Found</h1>
            <p className="lede">
              This glossary entry is not available yet.
            </p>
            <div className="phero-cta">
              <Link to="/glossary" className="btn btn-ink">Browse Glossary <Arr /></Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Digital Growth Glossary'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Request Technical Audit →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I have a question about ${item.h1 || item.title} on our website.`}
        breadcrumbBackTo="/glossary"
        breadcrumbBackLabel="← Back to Glossary"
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
      <ChecklistCardsSection title={item.checklistTitle || 'Implementation Notes'} items={item.steps || item.checklist} secNum="04" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="glossary" currentSlug={slug} />
      <AuditConsultationBand source={`glossary:${slug}`} defaultGoal={item.defaultGoal || 'SEO & Organic Search Growth'} />
    </div>
  );
};

export default GlossaryDetailPage;
