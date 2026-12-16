import { createElement, lazy, Suspense } from 'react';

// Shared route loaders used both for React.lazy() code splitting in App.jsx
// and for synchronous pre-resolution in main.jsx before mounting,
// preventing <Suspense fallback={null}> from collapsing prerendered DOM.
export const loadServicesPage = () => import('./pages/ServicesPage');
export const loadHyderabadAgencyPage = () => import('./pages/HyderabadAgencyPage');
export const loadSeoCompanyHyderabadPage = () => import('./pages/SeoCompanyHyderabadPage');
export const loadWebDevHyderabadPage = () => import('./pages/WebDevHyderabadPage');
export const loadResultsPage = () => import('./pages/ResultsPage');
export const loadIndustriesPage = () => import('./pages/IndustriesPage');
export const loadPricingPage = () => import('./pages/PricingPage');
export const loadAboutPage = () => import('./pages/AboutPage');
export const loadApproachPage = () => import('./pages/ApproachPage');
export const loadJoinUsPage = () => import('./pages/JoinUsPage');
export const loadProductsPage = () => import('./pages/ProductsPage');
export const loadAutomationsPage = () => import('./pages/AutomationsPage');
export const loadExperimentsPage = () => import('./pages/ExperimentsPage');
export const loadAcademyPage = () => import('./pages/AcademyPage');
export const loadPlaybooksPage = () => import('./pages/PlaybooksPage');
export const loadResourcesPage = () => import('./pages/ResourcesPage');
export const loadBlogPage = () => import('./pages/BlogPage');
export const loadBlogArticlePage = () => import('./pages/BlogArticlePage');
export const loadContactPage = () => import('./pages/ContactPage');
export const loadServicePage = () => import('./pages/ServicePage');
export const loadIndustryPage = () => import('./pages/IndustryPage');
export const loadCaseStudiesPage = () => import('./pages/CaseStudiesPage');
export const loadCaseStudyDetailPage = () => import('./pages/CaseStudyDetailPage');
export const loadCountryHubPage = () => import('./pages/CountryHubPage');
export const loadRianProfilePage = () => import('./pages/RianProfilePage');
export const loadRahilProfilePage = () => import('./pages/RahilProfilePage');
export const loadAhmedProfilePage = () => import('./pages/AhmedProfilePage');
export const loadFarhanProfilePage = () => import('./pages/FarhanProfilePage');
export const loadShadabProfilePage = () => import('./pages/ShadabProfilePage');
export const loadPrivacyPolicyPage = () => import('./pages/PrivacyPolicyPage');
export const loadTermsPage = () => import('./pages/TermsPage');
export const loadNotFoundPage = () => import('./pages/NotFoundPage');

const LOADERS = {
  ServicesPage: loadServicesPage,
  HyderabadAgencyPage: loadHyderabadAgencyPage,
  SeoCompanyHyderabadPage: loadSeoCompanyHyderabadPage,
  WebDevHyderabadPage: loadWebDevHyderabadPage,
  ResultsPage: loadResultsPage,
  IndustriesPage: loadIndustriesPage,
  PricingPage: loadPricingPage,
  AboutPage: loadAboutPage,
  ApproachPage: loadApproachPage,
  JoinUsPage: loadJoinUsPage,
  ProductsPage: loadProductsPage,
  ExperimentsPage: loadExperimentsPage,
  PlaybooksPage: loadPlaybooksPage,
  ResourcesPage: loadResourcesPage,
  BlogPage: loadBlogPage,
  BlogArticlePage: loadBlogArticlePage,
  ContactPage: loadContactPage,
  ServicePage: loadServicePage,
  IndustryPage: loadIndustryPage,
  CaseStudiesPage: loadCaseStudiesPage,
  CaseStudyDetailPage: loadCaseStudyDetailPage,
  CountryHubPage: loadCountryHubPage,
  RianProfilePage: loadRianProfilePage,
  RahilProfilePage: loadRahilProfilePage,
  AhmedProfilePage: loadAhmedProfilePage,
  FarhanProfilePage: loadFarhanProfilePage,
  ShadabProfilePage: loadShadabProfilePage,
  PrivacyPolicyPage: loadPrivacyPolicyPage,
  TermsPage: loadTermsPage,
  NotFoundPage: loadNotFoundPage,
};

const RESOLVED = new Map();
const LAZY_CACHE = new Map();

function createResolvableRoute(key, loader) {
  return function RouteEntry(props) {
    const SyncComp = RESOLVED.get(key);
    if (SyncComp) return createElement(SyncComp, props);
    let LazyComp = LAZY_CACHE.get(key);
    if (!LazyComp) {
      LazyComp = lazy(() =>
        loader().then((mod) => {
          if (mod?.default) RESOLVED.set(key, mod.default);
          return mod;
        })
      );
      LAZY_CACHE.set(key, LazyComp);
    }
    return createElement(Suspense, { fallback: null }, createElement(LazyComp, props));
  };
}

export const LazyPages = Object.fromEntries(
  Object.entries(LOADERS).map(([key, loader]) => [key, createResolvableRoute(key, loader)])
);

const EXACT_KEYS = {
  '/services': 'ServicesPage',
  '/digital-marketing-agency-hyderabad': 'HyderabadAgencyPage',
  '/seo-company-hyderabad': 'SeoCompanyHyderabadPage',
  '/website-development-company-hyderabad': 'WebDevHyderabadPage',
  '/results': 'ResultsPage',
  '/industries': 'IndustriesPage',
  '/pricing': 'PricingPage',
  '/about-us': 'AboutPage',
  '/approach': 'ApproachPage',
  '/join-us': 'JoinUsPage',
  '/products': 'ProductsPage',
  '/experiments': 'ExperimentsPage',
  '/playbooks': 'PlaybooksPage',
  '/resources': 'ResourcesPage',
  '/blog': 'BlogPage',
  '/contact': 'ContactPage',
  '/case-studies': 'CaseStudiesPage',
  '/in': 'CountryHubPage',
  '/us': 'CountryHubPage',
  '/ae': 'CountryHubPage',
  '/privacy-policy': 'PrivacyPolicyPage',
  '/terms-of-service': 'TermsPage',
  '/mohammed-rahil-azeez': 'RahilProfilePage',
  '/mohammed-rian-azeez': 'RianProfilePage',
  '/syed-ahmed': 'AhmedProfilePage',
  '/mohammed-farhan-azeez': 'FarhanProfilePage',
  '/syed-ahmed-ali-shadab': 'ShadabProfilePage',
};

export async function preloadActiveRouteChunk(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') return true;
  let key = EXACT_KEYS[clean];
  if (!key) {
    if (clean.startsWith('/services/')) key = 'ServicePage';
    else if (clean.startsWith('/industries/')) key = 'IndustryPage';
    else if (clean.startsWith('/blog/')) key = 'BlogArticlePage';
    else if (clean.startsWith('/case-studies/')) key = 'CaseStudyDetailPage';
    else key = 'NotFoundPage';
  }
  const loader = LOADERS[key];
  if (!loader) return false;
  if (RESOLVED.has(key)) return true;
  for (const waitMs of [0, 150, 400]) {
    if (waitMs) await new Promise((r) => setTimeout(r, waitMs));
    try {
      const mod = await loader();
      if (mod?.default) {
        RESOLVED.set(key, mod.default);
        return true;
      }
    } catch {
      // Retry transiently failed dynamic import before falling back
    }
  }
  return RESOLVED.has(key);
}
