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
import { Arr, noDash } from '../components/ui/ds';
import '../styles/pages/hubs.css';

// v3.7 reversible crawl-budget focus: 28 /locations/* slugs with 0 impressions
// in GSC 90d (2026-09-27 to 2026-12-26). They remain live (HTTP 200) with
// noindex, follow and are excluded from sitemap-locations.xml. Remove a slug
// here and in scripts/generate-sitemap.js to re-enable indexing anytime.
const NOINDEX_ZERO_IMPRESSION_LOCATIONS = new Set([
  'abu-dhabi',
  'andaman-and-nicobar-islands',
  'andhra-pradesh',
  'assam',
  'coimbatore',
  'dadra-and-nagar-haveli-and-daman-and-diu',
  'delhi-ncr',
  'goa',
  'haryana',
  'jharkhand',
  'kolkata',
  'madhya-pradesh',
  'maharashtra',
  'manipur',
  'meghalaya',
  'mizoram',
  'odisha',
  'puducherry',
  'punjab',
  'rajasthan',
  'surat',
  'tamil-nadu',
  'telangana',
  'uttar-pradesh',
  'uttarakhand',
  'vijayawada',
  'visakhapatnam',
  'west-bengal',
]);

const LocationDetailPage = ({ collection: propCollection, slugOverride }) => {
  const params = useParams();
  const { pathname } = useLocation();
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const collection = propCollection || (cleanPath.startsWith('/locations/') ? 'locations' : 'strategic-locations');
  const slug = slugOverride || params.slug || cleanPath.replace(/^\/+/, '');
  const { item, exists } = useProgrammaticItem(collection, slug);
  const marketLabel = item?.locationName || item?.h1 || item?.title || slug;
  const isDeferredLocation = collection === 'locations' && NOINDEX_ZERO_IMPRESSION_LOCATIONS.has(slug);

  useSEO({
    title: item?.metaTitle || item?.title || 'Regional Digital Agency Hub | Creativals',
    description:
      item?.metaDesc ||
      item?.description ||
      item?.heroSub ||
      'Full-stack digital marketing, SEO, custom web development, and AI automation delivered from Creativals Hyderabad HQ.',
    keywords: item?.keywords || item?.primaryKeyword || '',
    noindex: !exists || isDeferredLocation,
    robotsContent: !exists || isDeferredLocation ? 'noindex, follow' : undefined,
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
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <h1 className="h1">Location Hub Not Found</h1>
            <p className="lede">
              Explore our active regional delivery hubs and global market pages.
            </p>
            <div className="phero-cta">
              <Link className="btn btn-ink" to="/locations">Browse Locations <Arr /></Link>
            </div>
          </div>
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
      <section className="sec nx">
        <div className="wrap">
          <div className="panel">
            <div className="panel-k">
              DELIVERY MODEL · HYDERABAD HEADQUARTERS
            </div>
            <h2 className="panel-t">
              {noDash(`How ${ORG.name} delivers for ${marketLabel}`)}
            </h2>
            <p style={{ maxWidth: '52em' }}>
              {noDash(`${ORG.name} serves ${marketLabel} remotely from our headquarters in Kondapur, Hyderabad.`)}
            </p>
            <address className="hb-addr" style={{ fontWeight: 600 }}>
              {FULL_ADDRESS}
            </address>
            <div className="hb-acts">
              <a className="btn btn-ink" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">
                Verify Kondapur HQ <Arr />
              </a>
              <Link className="btn btn-line" to="/locations">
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
