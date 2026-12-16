import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { getIndustryBySlug } from '../data/industries';
import IndustryPageTemplate from '../templates/IndustryPageTemplate';

const IndustryPage = () => {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);

  const industryTitle = industry ? industry.metaTitle || `${industry.title} Marketing Agency | Creativals` : '';
  const industryDesc = industry
    ? industry.metaDesc || `We build custom growth systems for ${industry.title} businesses worldwide. See how Creativals drives qualified leads, bookings, and sustainable scale.`
    : '';

  useSEO({
    title: industryTitle.length > 60 ? `${industry.title} Marketing | Creativals` : industryTitle,
    description: industryDesc,
    keywords: industry ? `${industry.title} marketing, ${industry.title} digital marketing agency, grow ${industry.title} business` : '',
    // FAQPage only — every industry page renders a real FAQ block
    schema: industry ? faqSchema(industry.faqs) : null,
  });

  if (!industry) return <Navigate to="/industries" replace />;

  return <IndustryPageTemplate industry={industry} />;
};

export default IndustryPage;
