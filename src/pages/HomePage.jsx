import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { orgSchema, webSiteSchema, faqSchema } from '../config/schema';
import { HOME_FAQS } from '../components/home/FAQ';
import { ScrollProgress } from '../components/ui/primitives';
import Hero from '../components/home/Hero';
import ServicePillarsBand from '../components/home/ServicePillarsBand';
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
    title: 'Global Digital Growth & Web Engineering | Creativals',
    description: 'Creativals engineers fast custom websites, Shopify/WordPress builds, technical SEO & AI search (GEO), paid ads, and CRM/WhatsApp automation.',
    keywords: 'global digital marketing agency, custom web development agency, technical seo ai search geo, shopify wordpress development, ai crm automation agency',
    abstract: 'Creativals is a global digital growth and web engineering agency founded in 2019 in Hyderabad, serving SaaS, e-commerce, healthcare, education, and B2B brands worldwide.',
    ogLocale: 'en_US',
    schema: [orgSchema(), webSiteSchema(), faqSchema(HOME_FAQS)].filter(Boolean),
  });

  return (
    <>
      <ScrollProgress />
      <Hero />
      <ServicePillarsBand />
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
