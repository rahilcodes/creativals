import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { orgSchema, webSiteSchema, faqSchema } from '../config/schema';
import { HREFLANG_ALTERNATES } from '../data/countryHubs';
import { HOME_FAQS } from '../components/home/FAQ';
import { ScrollProgress } from '../components/ui/primitives';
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
    title: 'AI & Full-Service Digital Growth Agency | Creativals',
    description: 'Full-service digital growth agency for custom websites, Shopify, technical & local SEO, paid ads, branding & creative, and AI CRM automation.',
    keywords: 'full service digital growth agency, web development seo branding ads agency, custom websites shopify wordpress, technical seo geo ai automation, creativals',
    abstract: 'Creativals is a full-service digital growth agency founded in 2019 in Hyderabad, serving SaaS, e-commerce, healthcare, education, and B2B brands globally.',
    ogLocale: 'en_US',
    alternates: HREFLANG_ALTERNATES,
    schema: [orgSchema(), webSiteSchema(), faqSchema(HOME_FAQS)].filter(Boolean),
  });

  return (
    <>
      <ScrollProgress />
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
