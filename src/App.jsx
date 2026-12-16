import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/theme.css';

// Layout
import PageLayout from './layouts/PageLayout';
import ScrollToTop from './components/ScrollToTop';

// Homepage stays eager — most-visited entry, no second round-trip.
import HomePage from './pages/HomePage';
import { LazyPages } from './routeLoaders';

const {
  ServicesPage,
  HyderabadAgencyPage,
  SeoCompanyHyderabadPage,
  WebDevHyderabadPage,
  ResultsPage,
  IndustriesPage,
  PricingPage,
  AboutPage,
  ApproachPage,
  JoinUsPage,
  ProductsPage,
  ExperimentsPage,
  PlaybooksPage,
  ResourcesPage,
  BlogPage,
  BlogArticlePage,
  ContactPage,
  ServicePage,
  IndustryPage,
  CaseStudiesPage,
  CaseStudyDetailPage,
  CountryHubPage,
  RianProfilePage,
  RahilProfilePage,
  AhmedProfilePage,
  FarhanProfilePage,
  ShadabProfilePage,
  PrivacyPolicyPage,
  TermsPage,
  NotFoundPage,
} = LazyPages;

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/digital-marketing-agency-hyderabad" element={<HyderabadAgencyPage />} />
            <Route path="/seo-company-hyderabad" element={<SeoCompanyHyderabadPage />} />
            <Route path="/website-development-company-hyderabad" element={<WebDevHyderabadPage />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/mohammed-rahil-azeez" element={<RahilProfilePage />} />
            <Route path="/mohammed-rian-azeez" element={<RianProfilePage />} />
            <Route path="/syed-ahmed" element={<AhmedProfilePage />} />
            <Route path="/mohammed-farhan-azeez" element={<FarhanProfilePage />} />
            <Route path="/syed-ahmed-ali-shadab" element={<ShadabProfilePage />} />
            <Route path="/approach" element={<ApproachPage />} />
            <Route path="/join-us" element={<JoinUsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/experiments" element={<ExperimentsPage />} />
            <Route path="/playbooks" element={<PlaybooksPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
            <Route path="/in" element={<CountryHubPage marketCode="in" />} />
            <Route path="/us" element={<CountryHubPage marketCode="us" />} />
            <Route path="/ae" element={<CountryHubPage marketCode="ae" />} />
            <Route path="/industries/:slug" element={<IndustryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}

export default App;
