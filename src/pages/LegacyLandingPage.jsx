import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { faqSchema, serviceSchema } from '../config/schema';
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

const LegacyLandingPage = ({ slugOverride }) => {
  const params = useParams();
  const { pathname } = useLocation();
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const slug = slugOverride || params.slug || cleanPath.replace(/^\/+/, '');
  const { item, exists } = useProgrammaticItem('legacy', slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Growth & Digital Services | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Modernized digital marketing, SEO, paid search, and conversion engineering resource by Creativals.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists,
    schema: item
      ? [serviceSchema({ ...item, slug, route: item.route || `/${slug}` }, { basePath: '' }), faqSchema(item.faqs)].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Resource Not Found</h1>
            <p className="lede">
              Explore our full digital engineering and marketing capabilities.
            </p>
            <div className="phero-cta">
              <Link to="/services" className="btn btn-ink">Browse Services <Arr /></Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Creativals Capability Brief'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || 'Request Custom Scope →'}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! I'm interested in ${item.h1 || item.title}.`}
        breadcrumbBackTo="/services"
        breadcrumbBackLabel="← Back to All Services"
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
      <ChecklistCardsSection title={item.checklistTitle || 'Execution Framework'} items={item.steps || item.checklist} secNum="04" />
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection="legacy" currentSlug={slug} />
      <AuditConsultationBand source={`legacy:${slug}`} defaultGoal={item.defaultGoal || 'SEO & Organic Search Growth'} />
    </div>
  );
};

export default LegacyLandingPage;
