import { createElement, lazy, Suspense } from 'react';
import { COUNTRY_HUBS } from './data/countryHubs';
import {
  hasCollectionSlug,
  preloadCollectionItem,
  resolveProgrammaticTarget,
  setResolvedLabel,
} from './data/programmaticLoader';

// Shared route loaders used both for React.lazy() code splitting in App.jsx
// and for synchronous pre-resolution in main.jsx / entry-server.jsx before mounting,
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
export const loadExperimentsPage = () => import('./pages/ExperimentsPage');
export const loadPlaybooksPage = () => import('./pages/PlaybooksPage');
export const loadPlaybookDetailPage = () => import('./pages/PlaybookDetailPage');
export const loadResourcesPage = () => import('./pages/ResourcesPage');
export const loadBlogPage = () => import('./pages/BlogPage');
export const loadBlogArticlePage = () => import('./pages/BlogArticlePage');
export const loadContactPage = () => import('./pages/ContactPage');
export const loadServicePage = () => import('./pages/ServicePage');
export const loadIndustryPage = () => import('./pages/IndustryPage');
export const loadCaseStudiesPage = () => import('./pages/CaseStudiesPage');
export const loadCaseStudyDetailPage = () => import('./pages/CaseStudyDetailPage');
export const loadClientsHubPage = () => import('./pages/ClientsHubPage');
export const loadClientProfilePage = () => import('./pages/ClientProfilePage');
export const loadCountryHubPage = () => import('./pages/CountryHubPage');
export const loadToolsHubPage = () => import('./pages/ToolsHubPage');
export const loadToolDetailPage = () => import('./pages/ToolDetailPage');
export const loadSolutionsHubPage = () => import('./pages/SolutionsHubPage');
export const loadSolutionDetailPage = () => import('./pages/SolutionDetailPage');
export const loadGuidesHubPage = () => import('./pages/GuidesHubPage');
export const loadGuideDetailPage = () => import('./pages/GuideDetailPage');
export const loadCompareHubPage = () => import('./pages/CompareHubPage');
export const loadCompareDetailPage = () => import('./pages/CompareDetailPage');
export const loadGlossaryHubPage = () => import('./pages/GlossaryHubPage');
export const loadGlossaryDetailPage = () => import('./pages/GlossaryDetailPage');
export const loadLocationsHubPage = () => import('./pages/LocationsHubPage');
export const loadLocationDetailPage = () => import('./pages/LocationDetailPage');
export const loadLegacyLandingPage = () => import('./pages/LegacyLandingPage');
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
  PlaybookDetailPage: loadPlaybookDetailPage,
  ResourcesPage: loadResourcesPage,
  BlogPage: loadBlogPage,
  BlogArticlePage: loadBlogArticlePage,
  ContactPage: loadContactPage,
  ServicePage: loadServicePage,
  IndustryPage: loadIndustryPage,
  CaseStudiesPage: loadCaseStudiesPage,
  CaseStudyDetailPage: loadCaseStudyDetailPage,
  ClientsHubPage: loadClientsHubPage,
  ClientProfilePage: loadClientProfilePage,
  CountryHubPage: loadCountryHubPage,
  ToolsHubPage: loadToolsHubPage,
  ToolDetailPage: loadToolDetailPage,
  SolutionsHubPage: loadSolutionsHubPage,
  SolutionDetailPage: loadSolutionDetailPage,
  GuidesHubPage: loadGuidesHubPage,
  GuideDetailPage: loadGuideDetailPage,
  CompareHubPage: loadCompareHubPage,
  CompareDetailPage: loadCompareDetailPage,
  GlossaryHubPage: loadGlossaryHubPage,
  GlossaryDetailPage: loadGlossaryDetailPage,
  LocationsHubPage: loadLocationsHubPage,
  LocationDetailPage: loadLocationDetailPage,
  LegacyLandingPage: loadLegacyLandingPage,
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
  '/clients': 'ClientsHubPage',
  '/tools': 'ToolsHubPage',
  '/solutions': 'SolutionsHubPage',
  '/guides': 'GuidesHubPage',
  '/compare': 'CompareHubPage',
  '/glossary': 'GlossaryHubPage',
  '/locations': 'LocationsHubPage',
  '/privacy-policy': 'PrivacyPolicyPage',
  '/terms-of-service': 'TermsPage',
  '/mohammed-rahil-azeez': 'RahilProfilePage',
  '/mohammed-rian-azeez': 'RianProfilePage',
  '/syed-ahmed': 'AhmedProfilePage',
  '/mohammed-farhan-azeez': 'FarhanProfilePage',
  '/syed-ahmed-ali-shadab': 'ShadabProfilePage',
};

export function resolveRouteKey(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') return null;
  if (EXACT_KEYS[clean]) return EXACT_KEYS[clean];
  if (clean.startsWith('/services/')) return 'ServicePage';
  if (clean.startsWith('/industries/')) return 'IndustryPage';
  if (clean.startsWith('/blog/')) return 'BlogArticlePage';
  if (clean.startsWith('/case-studies/')) return 'CaseStudyDetailPage';
  if (clean.startsWith('/clients/')) return 'ClientProfilePage';
  if (clean.startsWith('/tools/')) return 'ToolDetailPage';
  if (clean.startsWith('/solutions/')) return 'SolutionDetailPage';
  if (clean.startsWith('/guides/')) return 'GuideDetailPage';
  if (clean.startsWith('/compare/')) return 'CompareDetailPage';
  if (clean.startsWith('/playbooks/')) return 'PlaybookDetailPage';
  if (clean.startsWith('/glossary/')) return 'GlossaryDetailPage';
  if (clean.startsWith('/locations/')) return 'LocationDetailPage';

  const rootSlug = clean.slice(1);
  if (rootSlug && !rootSlug.includes('/')) {
    if (Object.prototype.hasOwnProperty.call(COUNTRY_HUBS, rootSlug)) {
      return 'CountryHubPage';
    }
    if (hasCollectionSlug('strategic-locations', rootSlug)) {
      return 'LocationDetailPage';
    }
    if (hasCollectionSlug('legacy', rootSlug)) {
      return 'LegacyLandingPage';
    }
  }
  return 'NotFoundPage';
}

async function preloadStaticLabel(clean) {
  try {
    if (clean.startsWith('/services/')) {
      const slug = clean.slice('/services/'.length);
      const { getServiceBySlug } = await import('./data/allServices');
      const title = getServiceBySlug(slug)?.title;
      if (title) setResolvedLabel(clean, title);
    } else if (clean.startsWith('/industries/')) {
      const slug = clean.slice('/industries/'.length);
      const { getIndustryBySlug } = await import('./data/industries');
      const title = getIndustryBySlug(slug)?.title;
      if (title) setResolvedLabel(clean, title);
    } else if (clean.startsWith('/blog/')) {
      const slug = clean.slice('/blog/'.length);
      const { getArticleBySlug } = await import('./data/blogArticles');
      const title = getArticleBySlug(slug)?.title;
      if (title) setResolvedLabel(clean, title);
    } else if (clean.startsWith('/case-studies/')) {
      const slug = clean.slice('/case-studies/'.length);
      const { getCaseStudyBySlug } = await import('./data/caseStudies');
      const cs = getCaseStudyBySlug(slug);
      if (cs?.client) setResolvedLabel(clean, cs.client);
    } else if (clean.startsWith('/clients/')) {
      const slug = clean.slice('/clients/'.length);
      const { getVerifiedClientBySlug } = await import('./data/verifiedClients');
      const cl = getVerifiedClientBySlug(slug);
      if (cl?.client) setResolvedLabel(clean, cl.client);
    }
  } catch {
    // Non-fatal fallback to titleCase in useBreadcrumbSchema
  }
}

export async function preloadActiveRouteChunk(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/') return true;
  const key = resolveRouteKey(clean);
  const loader = key ? LOADERS[key] : null;
  if (!loader) return false;

  const needsProgrammaticData = Boolean(resolveProgrammaticTarget(clean));
  const dataTask = preloadCollectionItem(clean).catch(() => null);
  const labelTask = preloadStaticLabel(clean);

  if (RESOLVED.has(key)) {
    const [dataRes] = await Promise.all([dataTask, labelTask]);
    return needsProgrammaticData ? Boolean(dataRes) : true;
  }

  for (const waitMs of [0, 150, 400]) {
    if (waitMs) await new Promise((r) => setTimeout(r, waitMs));
    try {
      const [mod, dataRes] = await Promise.all([
        loader(),
        waitMs ? preloadCollectionItem(clean).catch(() => null) : dataTask,
        labelTask,
      ]);
      if (mod?.default) {
        RESOLVED.set(key, mod.default);
        if (!needsProgrammaticData || dataRes) return true;
      }
    } catch {
      // Retry transiently failed dynamic import before falling back
    }
  }
  return false;
}
