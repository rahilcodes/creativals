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
import { mono } from '../ui/primitives';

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
    <div
      data-tool-interactive="1"
      className="cx-card"
      style={{ background: '#FFFFFF', maxWidth: 980, padding: '28px 26px', margin: '0 auto' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', textTransform: 'uppercase', letterSpacing: '.08em' })}>
          {item?.category ? `${item.category} · Interactive Workspace` : 'Interactive Workspace'}
        </span>
        <span className="cx-tag cx-tag-yellow">Live Browser Engine</span>
      </div>
      <h2 className="cx-display" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', margin: '0 0 20px' }}>
        {item?.calculatorTitle || `${item?.h1 || item?.title} Workspace`}
      </h2>
      <ActiveTool />
    </div>
  );
}
