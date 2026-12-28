import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { serviceSchema, faqSchema } from '../config/schema';
import { ORG } from '../config/organization';
import { getServiceBySlug } from '../data/allServices';
import ServicePageTemplate from '../templates/ServicePageTemplate';
import NotFoundPage from './NotFoundPage';

const ServicePageContent = ({ service }) => {
  // Template keeps every title ≤60 chars (longest service title is 32 chars) and
  // mentions the service once. Data files may override via metaTitle/metaDesc
  // (used by the keyword-mapped on-page pass). Title case preserved — never
  // lowercase service names (breaks SEO/UI/UX/CRM/API/AI casing).
  const serviceTitle = service.metaTitle || `${service.title} Agency | Creativals`;
  const serviceDesc =
    service.metaDesc ||
    `${service.title} systems by Creativals — strategy, execution, and measurable lead generation for global and Indian businesses.`;

  useSEO({
    title: serviceTitle.length > 60 ? `${service.title} | Creativals` : serviceTitle,
    description: serviceDesc,
    keywords: `${service.title}, ${service.title} agency, ${service.title} services, creativals`,
    canonical: `${ORG.url}/services/${service.slug}`,
    // Service schema + FAQPage (every service page renders a real FAQ block)
    schema: [serviceSchema(service), faqSchema(service.faqs)].filter(Boolean),
  });

  const deliverablesTable = Array.isArray(service.deliverablesTable?.rows) && service.deliverablesTable.rows.length > 0
    ? service.deliverablesTable
    : null;

  return (
    <>
      <ServicePageTemplate service={service} />
      {deliverablesTable && (
        <section className="sec nx" aria-label={`${service.title} deliverables`}>
          <div className="wrap">
            <h2 className="h2">{deliverablesTable.title || `${service.title} Deliverables`}</h2>
            {deliverablesTable.subtitle && <p className="lede">{deliverablesTable.subtitle}</p>}
            <div className="panel" style={{ overflowX: 'auto', marginTop: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {(deliverablesTable.columns || []).map((col) => (
                      <th key={col} style={{ textAlign: 'left', padding: '12px 14px', borderBottom: '1px solid rgba(15,23,42,.12)' }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {deliverablesTable.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ padding: '12px 14px', borderBottom: '1px solid rgba(15,23,42,.08)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <section className="sec sec-tint nx" aria-label="Request a scoped quote">
        <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p className="eyebrow" style={{ marginBottom: 4 }}>Direct Service Inquiry</p>
            <p style={{ margin: 0, fontWeight: 600 }}>Need a written scope and timeline for {service.title}?</p>
          </div>
          <Link
            className="btn btn-ink"
            to={`/contact?service=${encodeURIComponent(service.slug)}`}
            data-track-location={`service_inline_cta:${service.slug}`}
          >
            Request {service.title} Scope →
          </Link>
        </div>
      </section>
    </>
  );
};

const ServicePage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  return <ServicePageContent service={service} />;
};

export default ServicePage;
