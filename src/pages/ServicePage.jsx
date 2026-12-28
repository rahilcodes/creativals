import React from 'react';
import { useParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { serviceSchema, faqSchema } from '../config/schema';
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
    // Service schema + FAQPage (every service page renders a real FAQ block)
    schema: [serviceSchema(service), faqSchema(service.faqs)].filter(Boolean),
  });

  return <ServicePageTemplate service={service} />;
};

const ServicePage = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFoundPage />;

  return <ServicePageContent service={service} />;
};

export default ServicePage;
