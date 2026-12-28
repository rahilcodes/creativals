import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { orgSchema, webSiteSchema, faqSchema } from '../config/schema';
import { HREFLANG_ALTERNATES } from '../data/countryHubs';
import { HOME_FAQS } from '../components/home/FAQ';
import '../styles/home.css';
import Hero from '../components/home/Hero';
import HomeTrustStrip from '../components/home/HomeTrustStrip';
import ServicePillarsBand from '../components/home/ServicePillarsBand';
import ProofCards from '../components/home/ProofCards';
import SystemMethod from '../components/home/SystemMethod';
import IndustriesGrid from '../components/home/IndustriesGrid';
import LeadershipTrustBand from '../components/home/LeadershipTrustBand';
import GlobalMarketsBand from '../components/home/GlobalMarketsBand';
import FAQ from '../components/home/FAQ';
import FinalCTA from '../components/home/FinalCTA';

const HomePage = () => {
  useSEO({
    title: 'Web Development, SEO & Growth Agency Hyderabad | Creativals',
    description: 'Hyderabad-based web development, Shopify, technical SEO, Google Ads, branding & AI automation agency serving brands across India, US, UK, Canada & UAE.',
    keywords: 'web development company hyderabad, seo agency hyderabad, shopify ecommerce development, google ads ppc agency, branding creative ai automation, creativals',
    abstract: 'Creativals is a full-service web development, SEO, paid ads, branding, and AI automation agency founded in 2019 in Kondapur, Hyderabad, serving brands globally.',
    ogLocale: 'en_US',
    alternates: HREFLANG_ALTERNATES,
    schema: [orgSchema(), webSiteSchema(), faqSchema(HOME_FAQS)].filter(Boolean),
  });

  return (
    <>
      <Hero />
      <HomeTrustStrip />
      <ServicePillarsBand />
      <ProofCards />
      <SystemMethod />
      <IndustriesGrid />
      <LeadershipTrustBand />
      <GlobalMarketsBand />
      <FAQ />
      <FinalCTA />
    </>
  );
};

export default HomePage;
