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

const PlaybookDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('playbooks', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Execution Playbook | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Step-by-step SEO, automation, and conversion execution playbook by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    ogType: 'article',
    noindex: !exists,
    schema: item
      ? [articleSchema({ ...item, slug, route: item.route || `/playbooks/${slug}` }, { basePath: '/playbooks' }), faqSchema(item.faqs)].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Playbook Not Found</h1>
            <p className="lede">
              This execution playbook is not available yet.
            </p>
            <div className="phero-cta">
              <Link to="/playbooks" className="btn btn-ink">Back to Playbooks <Arr /></Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'SOP & Execution Playbook'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Deploy With Our Team →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I want to deploy the ${item.h1 || item.title} playbook.`}
        breadcrumbBackTo="/playbooks"
        breadcrumbBackLabel="← Back to Playbooks"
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
      <ChecklistCardsSection title={item.checklistTitle || 'Playbook Steps'} items={item.steps || item.checklist} secNum="04" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="playbooks" currentSlug={slug} />
      <AuditConsultationBand source={`playbook:${slug}`} defaultGoal={item.defaultGoal || 'AI, WhatsApp & CRM Automation'} />
    </div>
  );
};

export default PlaybookDetailPage;
