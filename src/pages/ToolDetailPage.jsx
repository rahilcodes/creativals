import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { faqSchema, webApplicationSchema } from '../config/schema';
import {
  AuditConsultationBand,
  ChecklistCardsSection,
  ComparisonTableSection,
  FAQSection,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';
import ToolWorkspace from '../components/tools/ToolWorkspace';
import { Arr } from '../components/ui/ds';

const ToolDetailPage = ({ slugOverride }) => {
  const params = useParams();
  const slug = slugOverride || params.slug || '';
  const { item, exists } = useProgrammaticItem('tools', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Marketing & SEO Calculator | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Interactive ROI and digital engineering calculator by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists,
    schema: item ? [webApplicationSchema(item), faqSchema(item.faqs)].filter(Boolean) : undefined,
  });

  if (!item) {
    return (
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Tool Not Found</h1>
            <p className="lede">
              This calculator is not available yet. Explore our services or contact our team directly.
            </p>
            <div className="phero-cta">
              <Link to="/tools" className="btn btn-ink">Browse Tools <Arr /></Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Free Interactive Calculator'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Discuss Your Numbers →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I used the ${item.h1 || item.title} tool on Creativals and want a custom growth audit.`}
        breadcrumbBackTo="/tools"
        breadcrumbBackLabel="← Back to All Tools"
      />

      <section className="sec sec-tint nx">
        <div className="wrap">
          <ToolWorkspace item={item} slug={slug} />
        </div>
      </section>

      <NarrativeSections sections={item.sections} surface="white" startNum={1} />
      {item.table && (
        <ComparisonTableSection
          title={item.table.title}
          subtitle={item.table.subtitle}
          columns={item.table.columns}
          rows={item.table.rows}
          secNum="03"
        />
      )}
      <ChecklistCardsSection title={item.checklistTitle || 'Methodology & Benchmarks'} items={item.steps || item.checklist} secNum="04" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="tools" currentSlug={slug} />
      <AuditConsultationBand source={`tool:${slug}`} defaultGoal={item.defaultGoal || 'SEO & Organic Search Growth'} />
    </div>
  );
};

export default ToolDetailPage;
