import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/theme.css';

// Layout
import PageLayout from './layouts/PageLayout';
import ScrollToTop from './components/ScrollToTop';

// Homepage stays eager — most-visited entry, no second round-trip.
import HomePage from './pages/HomePage';
import { LazyPages } from './routeLoaders';
import { COUNTRY_HUBS } from './data/countryHubs';
import { getCollectionSlugs } from './data/programmaticLoader';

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
  PlaybookDetailPage,
  ResourcesPage,
  BlogPage,
  BlogArticlePage,
  ContactPage,
  ServicePage,
  IndustryPage,
  CaseStudiesPage,
  CaseStudyDetailPage,
  ClientsHubPage,
  ClientProfilePage,
  CountryHubPage,
  ToolsHubPage,
  ToolDetailPage,
  SolutionsHubPage,
  SolutionDetailPage,
  GuidesHubPage,
  GuideDetailPage,
  CompareHubPage,
  CompareDetailPage,
  GlossaryHubPage,
  GlossaryDetailPage,
  LocationsHubPage,
  LocationDetailPage,
  LegacyLandingPage,
  RianProfilePage,
  RahilProfilePage,
  AhmedProfilePage,
  FarhanProfilePage,
  ShadabProfilePage,
  PrivacyPolicyPage,
  TermsPage,
  NotFoundPage,
} = LazyPages;

export function AppRoutes() {
  const countryCodes = Object.keys(COUNTRY_HUBS);
  const strategicLocationSlugs = getCollectionSlugs('strategic-locations');
  const legacySlugs = getCollectionSlugs('legacy');

  return (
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
        <Route path="/industries/:slug" element={<IndustryPage />} />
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
        <Route path="/playbooks/:slug" element={<PlaybookDetailPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
        <Route path="/clients" element={<ClientsHubPage />} />
        <Route path="/clients/:slug" element={<ClientProfilePage />} />
        <Route path="/tools" element={<ToolsHubPage />} />
        <Route path="/tools/:slug" element={<ToolDetailPage />} />
        <Route path="/solutions" element={<SolutionsHubPage />} />
        <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/guides" element={<GuidesHubPage />} />
        <Route path="/guides/:slug" element={<GuideDetailPage />} />
        <Route path="/compare" element={<CompareHubPage />} />
        <Route path="/compare/:slug" element={<CompareDetailPage />} />
        <Route path="/glossary" element={<GlossaryHubPage />} />
        <Route path="/glossary/:slug" element={<GlossaryDetailPage />} />
        <Route path="/locations" element={<LocationsHubPage />} />
        <Route path="/locations/:slug" element={<LocationDetailPage collection="locations" />} />
        {countryCodes.map((code) => (
          <Route key={code} path={`/${code}`} element={<CountryHubPage marketCode={code} />} />
        ))}
        {strategicLocationSlugs.map((slug) => (
          <Route
            key={`strategic-${slug}`}
            path={`/${slug}`}
            element={<LocationDetailPage collection="strategic-locations" slugOverride={slug} />}
          />
        ))}
        {legacySlugs.map((slug) => (
          <Route
            key={`legacy-${slug}`}
            path={`/${slug}`}
            element={<LegacyLandingPage slugOverride={slug} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
