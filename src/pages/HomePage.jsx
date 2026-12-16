import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { orgSchema, webSiteSchema, faqSchema } from '../config/schema';
import { HOME_FAQS } from '../components/home/FAQ';
import { ScrollProgress } from '../components/ui/primitives';
import Hero from '../components/home/Hero';
import Problem from '../components/home/Problem';
import LeakCalculator from '../components/home/LeakCalculator';
import SystemMethod from '../components/home/SystemMethod';
import ClientTicker from '../components/home/ClientTicker';
import ProofCards from '../components/home/ProofCards';
import Difference from '../components/home/Difference';
import IndustriesGrid from '../components/home/IndustriesGrid';
import FAQ from '../components/home/FAQ';
import FinalCTA from '../components/home/FinalCTA';

const HomePage = () => {
  useSEO({
    title: 'Global Digital Marketing & Web Agency | Creativals',
    description: 'Creativals is a global digital marketing and web agency building SEO, paid ads, custom websites, and automation systems that turn visitors into customers.',
    keywords: 'global digital marketing agency, international web development agency, seo and growth agency, custom website development, ai automation agency',
    abstract: 'Creativals is a global digital marketing, custom web development, and AI growth agency founded in 2019. Serving 160+ brands across 7 countries with SEO, paid acquisition, websites, CRM, and automation.',
    ogLocale: 'en_US',
    // Org + LocalBusiness(ProfessionalService) from the central config, plus
    // FAQPage mirroring the rendered FAQ block. Person schema deferred.
    schema: [orgSchema(), webSiteSchema(), faqSchema(HOME_FAQS)].filter(Boolean),
  });

  return (
    <>
      <ScrollProgress />
      <Hero />
      <Problem />
      <LeakCalculator />
      <SystemMethod />
      <ClientTicker />
      <ProofCards />
      <Difference />
      <IndustriesGrid />
      <FAQ />
      <FinalCTA />
    </>
  );
};

export default HomePage;
