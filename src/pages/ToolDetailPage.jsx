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
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <h1 className="cx-display cx-h1">Tool Not Found</h1>
          <p className="cx-lead" style={{ marginBottom: 24 }}>
            This calculator is not available yet. Explore our services or contact our team directly.
          </p>
          <Link to="/tools" className="cx-btn cx-btn-ink">Browse Tools →</Link>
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

      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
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
