import React from 'react';
import {
  AdBudgetRoiCalculator,
  CacLtvPaybackCalculator,
  D2cCodRtoMarginCalculator,
  RoasBreakevenCalculator,
  SeoRoiCalculator,
} from './RoiCalculators';
import {
  PageSpeedRevenueLeakCalculator,
  ShopifyVsWooCommerceTcoCalculator,
  WebsiteCostEstimatorGlobal,
  WebsiteCostEstimatorIndia,
} from './CostEstimators';
import {
  LlmsTxtGenerator,
  MetaTitleSerpPreview,
  RobotsTxtGenerator,
  SchemaMarkupGenerator,
} from './SeoGenerators';
import {
  HreflangTagGenerator,
  UtmCampaignBuilder,
  WhatsappLinkGenerator,
} from './CampaignBuilders';
import '../../styles/pages/tools.css';

const TOOL_REGISTRY = {
  'ad-budget-roi-calculator': AdBudgetRoiCalculator,
  'seo-roi-calculator': SeoRoiCalculator,
  'roas-breakeven-calculator': RoasBreakevenCalculator,
  'cac-ltv-payback-calculator': CacLtvPaybackCalculator,
  'd2c-cod-rto-margin-calculator': D2cCodRtoMarginCalculator,
  'website-cost-estimator-india': WebsiteCostEstimatorIndia,
  'website-cost-estimator-global': WebsiteCostEstimatorGlobal,
  'shopify-vs-woocommerce-tco-calculator': ShopifyVsWooCommerceTcoCalculator,
  'page-speed-revenue-leak-calculator': PageSpeedRevenueLeakCalculator,
  'meta-title-serp-preview': MetaTitleSerpPreview,
  'schema-markup-generator': SchemaMarkupGenerator,
  'robots-txt-generator': RobotsTxtGenerator,
  'llms-txt-generator': LlmsTxtGenerator,
  'whatsapp-link-generator': WhatsappLinkGenerator,
  'utm-campaign-builder': UtmCampaignBuilder,
  'hreflang-tag-generator': HreflangTagGenerator,
};

export default function ToolWorkspace({ item, slug }) {
  const ActiveTool = TOOL_REGISTRY[slug] || AdBudgetRoiCalculator;

  return (
    <div data-tool-interactive="1" className="tl nx">
      <div className="tl-top">
        <span className="tl-k">
          {item?.category ? `${item.category} · Interactive Workspace` : 'Interactive Workspace'}
        </span>
        <span className="tag">Live Browser Engine</span>
      </div>
      <h2 className="h3 tl-h">
        {item?.calculatorTitle || `${item?.h1 || item?.title} Workspace`}
      </h2>
      <ActiveTool />
    </div>
  );
}
