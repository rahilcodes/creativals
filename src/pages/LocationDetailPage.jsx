import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { useProgrammaticItem } from '../hooks/useProgrammaticItem';
import { faqSchema, locationServiceSchema } from '../config/schema';
import { FULL_ADDRESS, MAPS_DIRECTIONS_URL, ORG } from '../config/organization';
import {
  AuditConsultationBand,
  ChecklistCardsSection,
  ComparisonTableSection,
  FAQSection,
  NarrativeSections,
  ProgrammaticHero,
  RelatedLinksSection,
} from '../components/ui/ProgrammaticSections';
import { mono } from '../components/ui/primitives';

const LocationDetailPage = ({ collection: propCollection, slugOverride }) => {
  const params = useParams();
  const { pathname } = useLocation();
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const collection = propCollection || (cleanPath.startsWith('/locations/') ? 'locations' : 'strategic-locations');
  const slug = slugOverride || params.slug || cleanPath.replace(/^\/+/, '');
  const { item, exists } = useProgrammaticItem(collection, slug);
  const marketLabel = item?.locationName || item?.h1 || item?.title || slug;

  useSEO({
    title: item?.metaTitle || item?.title || 'Regional Digital Agency Hub | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Full-stack digital marketing, SEO, custom web development, and AI automation delivered from Creativals Hyderabad HQ.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists,
    schema: item
      ? [
          locationServiceSchema({
            ...item,
            slug,
            route: item.route || (collection === 'locations' ? `/locations/${slug}` : `/${slug}`),
          }),
          faqSchema(item.faqs),
        ].filter(Boolean)
      : undefined,
  });

  if (!item) {
    return (
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <h1 className="cx-display cx-h1">Location Hub Not Found</h1>
          <p className="cx-lead" style={{ marginBottom: 24 }}>
            Explore our active regional delivery hubs and global market pages.
          </p>
          <Link to="/locations" className="cx-btn cx-btn-ink">Browse Locations →</Link>
        </div>
      </section>
    );
  }

  return (
    <div>
      <ProgrammaticHero
        eyebrow={item.eyebrow || 'Regional Growth & Web Engineering Desk'}
        h1={item.h1 || item.title}
        h1Accent={item.h1Accent}
        heroSub={item.heroSub}
        stats={item.stats}
        badges={item.badges}
        primaryCtaLabel={item.primaryCtaLabel || `Request ${item.locationName || 'Market'} Scope →`}
        primaryCtaTo={`/contact#service=${encodeURIComponent(item.h1 || item.title)}`}
        waMessage={`Hi! Looking for digital growth and web engineering in ${marketLabel}.`}
        breadcrumbBackTo="/locations"
        breadcrumbBackLabel="← Back to All Locations"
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
      <ChecklistCardsSection title={item.checklistTitle || 'Delivery & Collaboration Cadence'} items={item.steps || item.checklist} secNum="04" />
      <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '2px solid #17151A' }}>
        <div className="cx-wrap" style={{ paddingTop: 36, paddingBottom: 36 }}>
          <div className="cx-card" style={{ background: '#F4F2EC', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
            <div style={{ maxWidth: 760 }}>
              <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', color: 'var(--indigo)', marginBottom: 8 })}>
                HONEST HEADQUARTERS DISCLOSURE · ZERO VIRTUAL BRANCHES
              </div>
              <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 900 }}>
                {`How ${ORG.name} delivers for ${marketLabel}`}
              </h2>
              <p style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>
                {`${ORG.name} serves ${marketLabel} directly from our sole physical headquarters in Kondapur, Hyderabad — with zero rented coworking pins or synthetic local storefronts.`}
              </p>
              <address style={{ fontStyle: 'normal', fontSize: 14, lineHeight: 1.55, color: '#17151A', fontWeight: 600 }}>
                {FULL_ADDRESS}
              </address>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-ink cx-btn-sm">
                Verify Kondapur HQ →
              </a>
              <Link to="/locations" className="cx-btn cx-btn-outline-ink cx-btn-sm">
                All Markets
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FAQSection faqs={item.faqs} secNum="05" />
      <RelatedLinksSection links={item.relatedLinks} collection={collection} currentSlug={slug} />
      <AuditConsultationBand source={`location:${slug}`} defaultGoal={item.defaultGoal || 'Full-Service Growth Partner'} />
    </div>
  );
};

export default LocationDetailPage;
