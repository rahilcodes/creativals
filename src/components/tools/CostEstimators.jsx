import React from 'react';
import {
  CURRENCIES,
  MetricTile,
  ShareScenarioBar,
  clampNum,
  formatMoney,
  formatNumber,
  useToolQueryState,
} from './toolUtils';
import { mono } from '../ui/primitives';

const darkBoxStyle = {
  background: '#17151A',
  color: '#F4F2EC',
  borderRadius: 12,
  padding: 20,
};

const INDIA_BUILD_BASES = {
  business: { label: 'Business / Corporate Website', base: 45000, weeks: 3, maintenance: 4500 },
  wordpress: { label: 'Custom WordPress CMS Build', base: 65000, weeks: 4, maintenance: 6500 },
  shopify: { label: 'Shopify / D2C Storefront', base: 85000, weeks: 5, maintenance: 9000 },
  custom_react: { label: 'Custom React / Next.js Architecture', base: 125000, weeks: 6, maintenance: 12000 },
  portal: { label: 'Custom Web App / Client Portal', base: 220000, weeks: 10, maintenance: 18000 },
};

export function WebsiteCostEstimatorIndia() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    siteType: 'custom_react',
    pagesCount: 12,
    designTier: 'custom_ui',
    seoFoundation: true,
    whatsappCrm: true,
    paymentGateway: false,
    multilingual: false,
  });

  const baseObj = INDIA_BUILD_BASES[state.siteType] || INDIA_BUILD_BASES.custom_react;
  const pages = clampNum(state.pagesCount, 1, 250);
  const extraPages = Math.max(0, pages - 6);
  const pageCost = extraPages * 2500;
  const designMultiplier = state.designTier === 'bespoke_motion' ? 1.35 : state.designTier === 'custom_ui' ? 1.15 : 1.0;

  let addons = 0;
  let extraWeeks = 0;
  if (state.seoFoundation) addons += 18000;
  if (state.whatsappCrm) {
    addons += 22000;
    extraWeeks += 1;
  }
  if (state.paymentGateway) {
    addons += 16000;
    extraWeeks += 1;
  }
  if (state.multilingual) {
    addons += 28000;
    extraWeeks += 1;
  }

  const lowEst = Math.round((baseObj.base * designMultiplier + pageCost + addons) / 1000) * 1000;
  const highEst = Math.round((lowEst * 1.25) / 1000) * 1000;
  const weeks = baseObj.weeks + extraWeeks + Math.floor(extraPages / 15);

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Architecture Type</span>
          <select className="cx-input" value={state.siteType} onChange={(e) => update('siteType', e.target.value)}>
            {Object.entries(INDIA_BUILD_BASES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Unique Page / Template Count</span>
          <input
            type="number"
            min={1}
            max={250}
            step={1}
            className="cx-input"
            value={state.pagesCount}
            onChange={(e) => update('pagesCount', clampNum(e.target.value, 1, 250))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">UI / UX Design Scope</span>
          <select className="cx-input" value={state.designTier} onChange={(e) => update('designTier', e.target.value)}>
            <option value="clean_system">Clean Brand-Aligned Layout (1.0x)</option>
            <option value="custom_ui">Custom Figma Design System (1.15x)</option>
            <option value="bespoke_motion">Flagship Interactive & Visuals (1.35x)</option>
          </select>
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, alignItems: 'center', paddingTop: 18 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={Boolean(state.seoFoundation)} onChange={(e) => update('seoFoundation', e.target.checked)} />
            Technical SEO + Schema
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={Boolean(state.whatsappCrm)} onChange={(e) => update('whatsappCrm', e.target.checked)} />
            WhatsApp + CRM Sync
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={Boolean(state.paymentGateway)} onChange={(e) => update('paymentGateway', e.target.checked)} />
            Razorpay / UPI Checkout
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={Boolean(state.multilingual)} onChange={(e) => update('multilingual', e.target.checked)} />
            Multilingual / Hreflang
          </label>
        </div>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          India Engineering Budget &amp; Delivery Estimate
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Estimated Build Range"
            value={`${formatMoney(lowEst, 'INR')} – ${formatMoney(highEst, 'INR')}`}
            accent="#FFD84D"
            sub="Excludes 18% GST · 100% code ownership"
          />
          <MetricTile label="Delivery Sprint Timeline" value={`${weeks}–${weeks + 2} weeks`} accent="#3DDC84" sub="Design, build, Core Web Vitals QA" />
          <MetricTile label="Recommended Care Retainer" value={`${formatMoney(baseObj.maintenance, 'INR')}/mo`} sub="Backups, uptime, security & speed checks" />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

const GLOBAL_MARKET_RATES = {
  USD: { label: 'United States (USD)', rate: 1.0, localMult: 2.8 },
  GBP: { label: 'United Kingdom (GBP)', rate: 0.79, localMult: 2.7 },
  CAD: { label: 'Canada (CAD)', rate: 1.36, localMult: 2.6 },
  AUD: { label: 'Australia (AUD)', rate: 1.52, localMult: 2.6 },
  AED: { label: 'UAE / GCC (AED)', rate: 3.67, localMult: 2.3 },
};

const GLOBAL_SCOPES = {
  marketing_site: { label: 'Conversion Marketing Website (10–20 pages)', usdBase: 3200, weeks: 4 },
  shopify_store: { label: 'International Shopify / E-Commerce Build', usdBase: 4800, weeks: 6 },
  custom_nextjs: { label: 'Custom React / Next.js + Headless CMS', usdBase: 6500, weeks: 7 },
  saas_portal: { label: 'Web Application / B2B SaaS Portal', usdBase: 11500, weeks: 11 },
};

export function WebsiteCostEstimatorGlobal() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    market: 'USD',
    scope: 'custom_nextjs',
    complexity: 'standard',
    compliancePack: 'none',
    postLaunchSeo: true,
  });

  const market = GLOBAL_MARKET_RATES[state.market] || GLOBAL_MARKET_RATES.USD;
  const scope = GLOBAL_SCOPES[state.scope] || GLOBAL_SCOPES.custom_nextjs;
  const compMult = state.complexity === 'enterprise' ? 1.45 : state.complexity === 'growth' ? 1.2 : 1.0;
  const complianceAdd = state.compliancePack === 'hipaa_soc' ? 1800 : state.compliancePack === 'wcag_gdpr' ? 950 : 0;
  const seoAdd = state.postLaunchSeo ? 1100 : 0;

  const usdTotal = scope.usdBase * compMult + complianceAdd + seoAdd;
  const localConverted = Math.round((usdTotal * market.rate) / 100) * 100;
  const localHigh = Math.round((localConverted * 1.25) / 100) * 100;
  const onshoreAgencyAvg = Math.round((localConverted * market.localMult) / 100) * 100;
  const currencyKey = state.market === 'CAD' ? 'USD' : state.market;
  const prefix = state.market === 'CAD' ? 'CA$' : '';

  const fmt = (val) => (prefix ? `${prefix}${formatNumber(val)}` : formatMoney(val, currencyKey));

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Target Market &amp; Currency</span>
          <select className="cx-input" value={state.market} onChange={(e) => update('market', e.target.value)}>
            {Object.entries(GLOBAL_MARKET_RATES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Build Scope</span>
          <select className="cx-input" value={state.scope} onChange={(e) => update('scope', e.target.value)}>
            {Object.entries(GLOBAL_SCOPES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Integration Complexity</span>
          <select className="cx-input" value={state.complexity} onChange={(e) => update('complexity', e.target.value)}>
            <option value="standard">Standard APIs &amp; Analytics (1.0x)</option>
            <option value="growth">CRM + Multi-Region Localization (1.2x)</option>
            <option value="enterprise">ERP / SSO / Custom Middleware (1.45x)</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Compliance &amp; Accessibility Pack</span>
          <select className="cx-input" value={state.compliancePack} onChange={(e) => update('compliancePack', e.target.value)}>
            <option value="none">Standard HTTPS &amp; Privacy Notice</option>
            <option value="wcag_gdpr">WCAG 2.1 AA + GDPR Consent Mode v2</option>
            <option value="hipaa_soc">Healthcare / Regulated Lead Routing</option>
          </select>
        </label>
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, marginBottom: 18, cursor: 'pointer' }}>
        <input type="checkbox" checked={Boolean(state.postLaunchSeo)} onChange={(e) => update('postLaunchSeo', e.target.checked)} />
        Include Technical SEO Migration, Redirect Map &amp; Core Web Vitals Launch Pack
      </label>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Global Engineering vs Domestic Agency Benchmark ({state.market})
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Senior Hybrid Agency Scope"
            value={`${fmt(localConverted)} – ${fmt(localHigh)}`}
            accent="#FFD84D"
            sub="Dedicated Kondapur HQ pod · overlap hours"
          />
          <MetricTile
            label="Typical Onshore Agency Quote"
            value={fmt(onshoreAgencyAvg)}
            sub={`~${market.localMult}x local agency overhead`}
          />
          <MetricTile
            label="Estimated Delivery Window"
            value={`${scope.weeks}–${scope.weeks + 2} weeks`}
            accent="#3DDC84"
            sub="Weekly staging demos & Git handover"
          />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function ShopifyVsWooCommerceTcoCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'INR',
    annualGmv: 12000000,
    shopifyPlan: 'shopify',
    paidAppsMonthly: 6500,
    wooHostingMonthly: 3500,
    devHoursPerMonth: 8,
    hourlyDevRate: 1800,
  });

  const gmv = clampNum(state.annualGmv, 0);
  const appsMo = clampNum(state.paidAppsMonthly, 0);
  const wooHostMo = clampNum(state.wooHostingMonthly, 0);
  const devHrs = clampNum(state.devHoursPerMonth, 0);
  const devRate = clampNum(state.hourlyDevRate, 0);

  const isInr = state.currency === 'INR';
  const shopifyPlans = isInr
    ? { basic: 1994, shopify: 7447, advanced: 30164 }
    : { basic: 39, shopify: 105, advanced: 399 };
  const thirdPartyTxRates = { basic: 0.02, shopify: 0.01, advanced: 0.006 };

  const shopifyPlanMonthly = shopifyPlans[state.shopifyPlan] || shopifyPlans.shopify;
  const shopifyTxFeeAnnual = gmv * (thirdPartyTxRates[state.shopifyPlan] || 0.01);
  const shopifyYear1 = shopifyPlanMonthly * 12 + appsMo * 12 + shopifyTxFeeAnnual + devHrs * 0.4 * devRate * 12;
  const shopify3Yr = shopifyYear1 * 3;

  const wooPluginsAnnual = appsMo * 0.45 * 12;
  const wooYear1 = wooHostMo * 12 + wooPluginsAnnual + devHrs * devRate * 12;
  const woo3Yr = wooYear1 * 3;

  const diff3Yr = Math.abs(shopify3Yr - woo3Yr);
  const lowerPlatform = shopify3Yr <= woo3Yr ? 'Shopify' : 'WooCommerce';

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select className="cx-input" value={state.currency} onChange={(e) => update('currency', e.target.value)}>
            <option value="INR">INR (₹)</option>
            <option value="USD">USD ($)</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Annual Store GMV ({state.currency})</span>
          <input
            type="number"
            min={10000}
            step={100000}
            className="cx-input"
            value={state.annualGmv}
            onChange={(e) => update('annualGmv', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Shopify Plan Tier</span>
          <select className="cx-input" value={state.shopifyPlan} onChange={(e) => update('shopifyPlan', e.target.value)}>
            <option value="basic">Basic Shopify (2.0% external gateway fee)</option>
            <option value="shopify">Grow / Shopify (1.0% external gateway fee)</option>
            <option value="advanced">Advanced Shopify (0.6% external gateway fee)</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Shopify App Subscriptions ({state.currency})</span>
          <input
            type="number"
            min={0}
            step={500}
            className="cx-input"
            value={state.paidAppsMonthly}
            onChange={(e) => update('paidAppsMonthly', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Managed WooCommerce Hosting ({state.currency}/mo)</span>
          <input
            type="number"
            min={0}
            step={500}
            className="cx-input"
            value={state.wooHostingMonthly}
            onChange={(e) => update('wooHostingMonthly', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Dev &amp; Maintenance Hours (Woo)</span>
          <input
            type="number"
            min={0}
            max={120}
            step={1}
            className="cx-input"
            value={state.devHoursPerMonth}
            onChange={(e) => update('devHoursPerMonth', clampNum(e.target.value, 0, 120))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          3-Year Total Cost of Ownership (TCO) Comparison
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Shopify 3-Year TCO"
            value={formatMoney(shopify3Yr, state.currency)}
            accent="#FFD84D"
            sub={`${formatMoney(shopifyYear1, state.currency)}/yr incl. external tx fee`}
          />
          <MetricTile
            label="WooCommerce 3-Year TCO"
            value={formatMoney(woo3Yr, state.currency)}
            accent="#3DDC84"
            sub={`${formatMoney(wooYear1, state.currency)}/yr incl. hosting & dev ops`}
          />
          <MetricTile
            label="3-Year Cost Advantage"
            value={`${lowerPlatform} saves ${formatMoney(diff3Yr, state.currency)}`}
            sub="Excludes initial store build fee"
          />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function PageSpeedRevenueLeakCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'INR',
    monthlySessions: 45000,
    currentLcpSec: 4.2,
    targetLcpSec: 1.8,
    currentCvr: 1.9,
    aov: 3200,
    grossMarginPct: 55,
  });

  const sessions = clampNum(state.monthlySessions, 0);
  const currentLcp = clampNum(state.currentLcpSec, 0.5, 20);
  const targetLcp = clampNum(state.targetLcpSec, 0.5, 20);
  const currentCvr = clampNum(state.currentCvr, 0.05, 50);
  const aov = clampNum(state.aov, 0);
  const marginPct = clampNum(state.grossMarginPct, 1, 100);

  const lcpDelta = Math.max(0, currentLcp - targetLcp);
  // Conservative conversion elasticity: ~4.2% relative CVR uplift per 1.0s LCP improvement (capped at 45%)
  const relUpliftPct = Math.min(45, lcpDelta * 4.2);
  const projectedCvr = currentCvr * (1 + relUpliftPct / 100);
  const currentOrders = (sessions * currentCvr) / 100;
  const projectedOrders = (sessions * projectedCvr) / 100;
  const extraOrdersMonthly = Math.max(0, projectedOrders - currentOrders);
  const monthlyRevenueLeak = extraOrdersMonthly * aov;
  const annualRevenueLeak = monthlyRevenueLeak * 12;
  const annualGrossProfitRecovered = (annualRevenueLeak * marginPct) / 100;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select className="cx-input" value={state.currency} onChange={(e) => update('currency', e.target.value)}>
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Organic &amp; Paid Sessions</span>
          <input
            type="number"
            min={100}
            step={1000}
            className="cx-input"
            value={state.monthlySessions}
            onChange={(e) => update('monthlySessions', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Current Mobile LCP (Seconds)</span>
          <input
            type="number"
            min={0.5}
            max={15}
            step={0.1}
            className="cx-input"
            value={state.currentLcpSec}
            onChange={(e) => update('currentLcpSec', clampNum(e.target.value, 0.5, 20))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Target Mobile LCP (Seconds)</span>
          <input
            type="number"
            min={0.5}
            max={10}
            step={0.1}
            className="cx-input"
            value={state.targetLcpSec}
            onChange={(e) => update('targetLcpSec', clampNum(e.target.value, 0.5, 20))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Current Conversion Rate (%)</span>
          <input
            type="number"
            min={0.1}
            max={30}
            step={0.1}
            className="cx-input"
            value={state.currentCvr}
            onChange={(e) => update('currentCvr', clampNum(e.target.value, 0.05, 50))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Average Order / Lead Value ({state.currency})</span>
          <input
            type="number"
            min={10}
            step={100}
            className="cx-input"
            value={state.aov}
            onChange={(e) => update('aov', clampNum(e.target.value, 0))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Core Web Vitals Latency &amp; Revenue Recovery Estimate
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Annual Revenue Leak"
            value={formatMoney(annualRevenueLeak, state.currency)}
            accent="#FCA5A5"
            sub={`${formatMoney(monthlyRevenueLeak, state.currency)}/mo recoverable`}
          />
          <MetricTile
            label="Projected CVR Lift"
            value={`${currentCvr.toFixed(2)}% → ${projectedCvr.toFixed(2)}%`}
            accent="#3DDC84"
            sub={`+${relUpliftPct.toFixed(1)}% relative conversion gain`}
          />
          <MetricTile
            label="Annual Gross Profit Upside"
            value={formatMoney(annualGrossProfitRecovered, state.currency)}
            accent="#FFD84D"
            sub={`+${formatNumber(extraOrdersMonthly)} extra orders/mo`}
          />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}
