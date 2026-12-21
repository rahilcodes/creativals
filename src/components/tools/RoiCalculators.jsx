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

export function AdBudgetRoiCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'INR',
    channel: 'Google Search',
    monthlyBudget: 80000,
    cpc: 32,
    lpCvr: 4.5,
    closeRate: 18,
    dealValue: 25000,
    grossMargin: 60,
  });

  const budget = clampNum(state.monthlyBudget, 0);
  const cpc = clampNum(state.cpc, 0.1);
  const lpCvr = clampNum(state.lpCvr, 0, 100);
  const closeRate = clampNum(state.closeRate, 0, 100);
  const dealValue = clampNum(state.dealValue, 0);
  const grossMargin = clampNum(state.grossMargin, 0, 100);

  const clicks = cpc > 0 ? Math.round(budget / cpc) : 0;
  const leads = Math.round((clicks * lpCvr) / 100);
  const customers = Math.round((leads * closeRate) / 100);
  const grossRevenue = customers * dealValue;
  const grossProfit = (grossRevenue * grossMargin) / 100;
  const netContribution = grossProfit - budget;
  const roas = budget > 0 ? (grossRevenue / budget).toFixed(2) : '0.00';
  const cpl = leads > 0 ? budget / leads : 0;
  const cac = customers > 0 ? budget / customers : 0;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 20 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select
            className="cx-input"
            value={state.currency}
            onChange={(e) => update('currency', e.target.value)}
          >
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>{c} ({CURRENCIES[c].symbol.trim()})</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Ad Channel Mix</span>
          <select
            className="cx-input"
            value={state.channel}
            onChange={(e) => update('channel', e.target.value)}
          >
            <option value="Google Search">Google Search Ads</option>
            <option value="Meta Ads">Meta (Instagram & Facebook) Ads</option>
            <option value="LinkedIn ABM">LinkedIn B2B Ads</option>
            <option value="Blended Paid">Blended Search + Social</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Ad Spend ({state.currency})</span>
          <input
            type="number"
            min={500}
            step={1000}
            className="cx-input"
            value={state.monthlyBudget}
            onChange={(e) => update('monthlyBudget', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Estimated Cost Per Click ({state.currency})</span>
          <input
            type="number"
            min={1}
            step={1}
            className="cx-input"
            value={state.cpc}
            onChange={(e) => update('cpc', clampNum(e.target.value, 0.1))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Landing Page Conversion Rate (%)</span>
          <input
            type="number"
            min={0.1}
            max={100}
            step={0.5}
            className="cx-input"
            value={state.lpCvr}
            onChange={(e) => update('lpCvr', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Sales Lead-to-Close Rate (%)</span>
          <input
            type="number"
            min={0.5}
            max={100}
            step={1}
            className="cx-input"
            value={state.closeRate}
            onChange={(e) => update('closeRate', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Average Deal / Order Value ({state.currency})</span>
          <input
            type="number"
            min={10}
            step={500}
            className="cx-input"
            value={state.dealValue}
            onChange={(e) => update('dealValue', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Gross Margin (%)</span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            className="cx-input"
            value={state.grossMargin}
            onChange={(e) => update('grossMargin', clampNum(e.target.value, 0, 100))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Projected {state.channel} Funnel Model
        </div>
        <div className="cx-grid3" style={{ gap: 16, marginBottom: 18 }}>
          <MetricTile label="Estimated Clicks" value={formatNumber(clicks)} sub={`${formatMoney(cpc, state.currency)} avg CPC`} />
          <MetricTile label="Projected Leads" value={formatNumber(leads)} sub={leads > 0 ? `${formatMoney(cpl, state.currency)} CPL` : 'Increase CVR or spend'} />
          <MetricTile label="Closed Customers" value={formatNumber(customers)} sub={customers > 0 ? `${formatMoney(cac, state.currency)} CAC` : '0 closed deals'} />
        </div>
        <div className="cx-grid3" style={{ gap: 16, paddingTop: 16, borderTop: '1px solid rgba(244,242,236,.16)' }}>
          <MetricTile label="Gross Revenue" value={formatMoney(grossRevenue, state.currency)} accent="#3DDC84" />
          <MetricTile
            label="Net Contribution Profit"
            value={formatMoney(netContribution, state.currency)}
            accent={netContribution >= 0 ? '#3DDC84' : '#FCA5A5'}
            sub={`${grossMargin}% gross margin minus ad spend`}
          />
          <MetricTile label="Blended ROAS" value={`${roas}x`} accent="#FFD84D" sub="Gross revenue / ad spend" />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function SeoRoiCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'INR',
    monthlyInvestment: 45000,
    monthlySearchDemand: 30000,
    targetTrafficShare: 18,
    organicCvr: 3.2,
    customerLtv: 22000,
    avgPaidCpc: 42,
    rampMonths: 4,
  });

  const spend = clampNum(state.monthlyInvestment, 0);
  const demand = clampNum(state.monthlySearchDemand, 0);
  const share = clampNum(state.targetTrafficShare, 0, 100);
  const cvr = clampNum(state.organicCvr, 0, 100);
  const ltv = clampNum(state.customerLtv, 0);
  const paidCpc = clampNum(state.avgPaidCpc, 0);
  const ramp = Math.max(1, Math.min(12, Math.round(clampNum(state.rampMonths, 1, 12))));

  const matureTraffic = Math.round((demand * share) / 100);
  const months = Array.from({ length: 12 }, (_, idx) => {
    const m = idx + 1;
    const progress = m <= ramp ? (m / ramp) * 0.45 : 0.45 + ((m - ramp) / Math.max(1, 12 - ramp)) * 0.55;
    const visits = Math.round(matureTraffic * Math.min(1, progress));
    const conversions = (visits * cvr) / 100;
    const revenue = conversions * ltv;
    return { month: m, visits, conversions: Math.round(conversions), revenue };
  });

  const total12mSpend = spend * 12;
  const total12mRevenue = months.reduce((acc, m) => acc + m.revenue, 0);
  const total12mLeads = months.reduce((acc, m) => acc + m.conversions, 0);
  const roiPct = total12mSpend > 0 ? ((total12mRevenue - total12mSpend) / total12mSpend) * 100 : 0;
  const equivalentAdSpend = matureTraffic * paidCpc;

  let cumRev = 0;
  let breakevenMonth = 'Beyond 12 mo';
  for (const row of months) {
    cumRev += row.revenue;
    if (cumRev >= row.month * spend && spend > 0) {
      breakevenMonth = `Month ${row.month}`;
      break;
    }
  }

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 20 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select className="cx-input" value={state.currency} onChange={(e) => update('currency', e.target.value)}>
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly SEO Retainer ({state.currency})</span>
          <input
            type="number"
            min={500}
            step={1000}
            className="cx-input"
            value={state.monthlyInvestment}
            onChange={(e) => update('monthlyInvestment', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Addressable Monthly Search Volume</span>
          <input
            type="number"
            min={100}
            step={1000}
            className="cx-input"
            value={state.monthlySearchDemand}
            onChange={(e) => update('monthlySearchDemand', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Target Click Share at Month 12 (%)</span>
          <input
            type="number"
            min={1}
            max={60}
            step={1}
            className="cx-input"
            value={state.targetTrafficShare}
            onChange={(e) => update('targetTrafficShare', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Organic Visitor Conversion Rate (%)</span>
          <input
            type="number"
            min={0.1}
            max={100}
            step={0.2}
            className="cx-input"
            value={state.organicCvr}
            onChange={(e) => update('organicCvr', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Customer Value / LTV ({state.currency})</span>
          <input
            type="number"
            min={10}
            step={500}
            className="cx-input"
            value={state.customerLtv}
            onChange={(e) => update('customerLtv', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Equivalent Google Ads CPC ({state.currency})</span>
          <input
            type="number"
            min={1}
            step={2}
            className="cx-input"
            value={state.avgPaidCpc}
            onChange={(e) => update('avgPaidCpc', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Technical & Indexing Ramp (Months)</span>
          <input
            type="number"
            min={1}
            max={11}
            step={1}
            className="cx-input"
            value={state.rampMonths}
            onChange={(e) => update('rampMonths', clampNum(e.target.value, 1, 11))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          12-Month Compounding Organic Forecast
        </div>
        <div className="cx-grid3" style={{ gap: 16, marginBottom: 18 }}>
          <MetricTile label="12-Month Pipeline Revenue" value={formatMoney(total12mRevenue, state.currency)} accent="#3DDC84" sub={`${formatNumber(total12mLeads)} conversions`} />
          <MetricTile label="12-Month Net SEO ROI" value={`${formatNumber(roiPct, 0)}%`} accent={roiPct >= 0 ? '#FFD84D' : '#FCA5A5'} sub={`Cumulative breakeven: ${breakevenMonth}`} />
          <MetricTile label="Monthly Paid-Click Value" value={formatMoney(equivalentAdSpend, state.currency)} sub={`${formatNumber(matureTraffic)} organic visits/mo at maturity`} />
        </div>
        <div style={{ overflowX: 'auto', borderTop: '1px solid rgba(244,242,236,.16)', paddingTop: 14 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ color: '#FFD84D', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                <th style={{ padding: '6px 8px' }}>Quarter</th>
                <th style={{ padding: '6px 8px' }}>Monthly Visits</th>
                <th style={{ padding: '6px 8px' }}>Quarterly Leads</th>
                <th style={{ padding: '6px 8px' }}>Quarterly Revenue</th>
              </tr>
            </thead>
            <tbody>
              {[0, 3, 6, 9].map((start) => {
                const slice = months.slice(start, start + 3);
                const qLeads = slice.reduce((a, r) => a + r.conversions, 0);
                const qRev = slice.reduce((a, r) => a + r.revenue, 0);
                return (
                  <tr key={start} style={{ borderTop: '1px solid rgba(244,242,236,.1)' }}>
                    <td style={{ padding: '8px' }}>Q{start / 3 + 1} (M{start + 1}–M{start + 3})</td>
                    <td style={{ padding: '8px' }}>{formatNumber(slice[2].visits)}/mo</td>
                    <td style={{ padding: '8px' }}>{formatNumber(qLeads)}</td>
                    <td style={{ padding: '8px', fontWeight: 700, color: '#3DDC84' }}>{formatMoney(qRev, state.currency)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function RoasBreakevenCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'INR',
    sellingPrice: 2499,
    cogs: 720,
    shippingCost: 110,
    gatewayFeePct: 2.2,
    refundReservePct: 6,
    taxPct: 12,
    targetNetMarginPct: 20,
  });

  const price = clampNum(state.sellingPrice, 1);
  const cogs = clampNum(state.cogs, 0);
  const shipping = clampNum(state.shippingCost, 0);
  const gatewayPct = clampNum(state.gatewayFeePct, 0, 50);
  const refundPct = clampNum(state.refundReservePct, 0, 80);
  const taxPct = clampNum(state.taxPct, 0, 50);
  const targetNetPct = clampNum(state.targetNetMarginPct, 0, 80);

  const netExTax = price / (1 + taxPct / 100);
  const gatewayFee = (price * gatewayPct) / 100;
  const refundAllowance = (netExTax * refundPct) / 100;
  const contributionBeforeAds = netExTax - cogs - shipping - gatewayFee - refundAllowance;
  const contributionMarginPct = price > 0 ? (contributionBeforeAds / price) * 100 : 0;
  const breakevenRoas = contributionBeforeAds > 0 ? price / contributionBeforeAds : 0;
  const targetNetProfit = (price * targetNetPct) / 100;
  const maxAdCostForTarget = Math.max(0, contributionBeforeAds - targetNetProfit);
  const targetRoas = maxAdCostForTarget > 0 ? price / maxAdCostForTarget : 0;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 20 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select className="cx-input" value={state.currency} onChange={(e) => update('currency', e.target.value)}>
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Selling Price / AOV ({state.currency})</span>
          <input
            type="number"
            min={1}
            step={50}
            className="cx-input"
            value={state.sellingPrice}
            onChange={(e) => update('sellingPrice', clampNum(e.target.value, 1))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Landed Product COGS ({state.currency})</span>
          <input
            type="number"
            min={0}
            step={20}
            className="cx-input"
            value={state.cogs}
            onChange={(e) => update('cogs', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Fulfillment & Packaging ({state.currency})</span>
          <input
            type="number"
            min={0}
            step={10}
            className="cx-input"
            value={state.shippingCost}
            onChange={(e) => update('shippingCost', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Payment Gateway Fee (%)</span>
          <input
            type="number"
            min={0}
            max={20}
            step={0.2}
            className="cx-input"
            value={state.gatewayFeePct}
            onChange={(e) => update('gatewayFeePct', clampNum(e.target.value, 0, 50))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Refund / Discount / Damage Reserve (%)</span>
          <input
            type="number"
            min={0}
            max={60}
            step={1}
            className="cx-input"
            value={state.refundReservePct}
            onChange={(e) => update('refundReservePct', clampNum(e.target.value, 0, 80))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Included GST / VAT (%)</span>
          <input
            type="number"
            min={0}
            max={40}
            step={1}
            className="cx-input"
            value={state.taxPct}
            onChange={(e) => update('taxPct', clampNum(e.target.value, 0, 50))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Target Net Profit Margin (%)</span>
          <input
            type="number"
            min={0}
            max={60}
            step={1}
            className="cx-input"
            value={state.targetNetMarginPct}
            onChange={(e) => update('targetNetMarginPct', clampNum(e.target.value, 0, 80))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Unit Economics & Ad Profitability Thresholds
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Break-Even ROAS"
            value={breakevenRoas > 0 ? `${breakevenRoas.toFixed(2)}x` : 'Negative Margin'}
            accent={breakevenRoas > 0 ? '#FFD84D' : '#FCA5A5'}
            sub={`Max CPA: ${formatMoney(Math.max(0, contributionBeforeAds), state.currency)}`}
          />
          <MetricTile
            label={`Target ROAS (${targetNetPct}% Net)`}
            value={targetRoas > 0 ? `${targetRoas.toFixed(2)}x` : 'Margin Unreachable'}
            accent={targetRoas > 0 ? '#3DDC84' : '#FCA5A5'}
            sub={`Target CPA cap: ${formatMoney(maxAdCostForTarget, state.currency)}`}
          />
          <MetricTile
            label="Pre-Ad Contribution"
            value={formatMoney(contributionBeforeAds, state.currency)}
            accent={contributionBeforeAds > 0 ? '#F4F2EC' : '#FCA5A5'}
            sub={`${contributionMarginPct.toFixed(1)}% of sticker price`}
          />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function CacLtvPaybackCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    currency: 'USD',
    monthlyAcquisitionCost: 12000,
    newCustomersPerMonth: 18,
    arpaMonthly: 290,
    grossMarginPct: 78,
    monthlyChurnPct: 4.5,
  });

  const acqCost = clampNum(state.monthlyAcquisitionCost, 0);
  const newCust = Math.max(1, clampNum(state.newCustomersPerMonth, 1));
  const arpa = clampNum(state.arpaMonthly, 0);
  const marginPct = clampNum(state.grossMarginPct, 1, 100);
  const churnPct = Math.max(0.2, clampNum(state.monthlyChurnPct, 0.2, 100));

  const cac = acqCost / newCust;
  const monthlyGrossProfitPerCustomer = (arpa * marginPct) / 100;
  const avgLifespanMonths = 100 / churnPct;
  const ltv = monthlyGrossProfitPerCustomer * avgLifespanMonths;
  const ltvCacRatio = cac > 0 ? ltv / cac : 0;
  const paybackMonths = monthlyGrossProfitPerCustomer > 0 ? cac / monthlyGrossProfitPerCustomer : 0;

  let verdict = 'Needs Optimization (< 3.0x)';
  if (ltvCacRatio >= 5) verdict = 'Under-Investing in Growth (> 5.0x)';
  else if (ltvCacRatio >= 3) verdict = 'Healthy SaaS / Retainer Zone (3x–5x)';

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 20 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Currency</span>
          <select className="cx-input" value={state.currency} onChange={(e) => update('currency', e.target.value)}>
            {Object.keys(CURRENCIES).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Sales & Marketing Spend</span>
          <input
            type="number"
            min={100}
            step={500}
            className="cx-input"
            value={state.monthlyAcquisitionCost}
            onChange={(e) => update('monthlyAcquisitionCost', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">New Customers Acquired / Month</span>
          <input
            type="number"
            min={1}
            step={1}
            className="cx-input"
            value={state.newCustomersPerMonth}
            onChange={(e) => update('newCustomersPerMonth', clampNum(e.target.value, 1))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Revenue Per Account (ARPA)</span>
          <input
            type="number"
            min={1}
            step={10}
            className="cx-input"
            value={state.arpaMonthly}
            onChange={(e) => update('arpaMonthly', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Gross Margin (%)</span>
          <input
            type="number"
            min={5}
            max={100}
            step={1}
            className="cx-input"
            value={state.grossMarginPct}
            onChange={(e) => update('grossMarginPct', clampNum(e.target.value, 1, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Logo / Revenue Churn (%)</span>
          <input
            type="number"
            min={0.5}
            max={50}
            step={0.5}
            className="cx-input"
            value={state.monthlyChurnPct}
            onChange={(e) => update('monthlyChurnPct', clampNum(e.target.value, 0.2, 100))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Cohort Efficiency & Payback Window
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile label="Blended CAC" value={formatMoney(cac, state.currency)} sub={`${formatMoney(monthlyGrossProfitPerCustomer, state.currency)}/mo gross profit`} />
          <MetricTile label="Gross-Margin LTV" value={formatMoney(ltv, state.currency)} accent="#3DDC84" sub={`${avgLifespanMonths.toFixed(1)} mo implied lifespan`} />
          <MetricTile label="LTV : CAC Ratio" value={`${ltvCacRatio.toFixed(2)}x`} accent={ltvCacRatio >= 3 ? '#3DDC84' : '#FCA5A5'} sub={verdict} />
        </div>
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(244,242,236,.16)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
          <span style={mono({ fontSize: 12, color: '#FFD84D' })}>
            CAC Payback Period: {paybackMonths.toFixed(1)} months
          </span>
          <span style={{ fontSize: 13.5, opacity: 0.85 }}>
            {paybackMonths <= 12 ? 'Capital-efficient (< 12 months recovery)' : 'High working-capital requirement (> 12 months)'}
          </span>
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function D2cCodRtoMarginCalculator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    monthlyOrders: 1500,
    aov: 1399,
    codSharePct: 68,
    codRtoPct: 24,
    prepaidRtoPct: 4,
    cogsPct: 32,
    forwardShipping: 75,
    reverseShipping: 65,
    codFee: 35,
    cacPerOrder: 320,
    whatsappConfirmReductionPct: 35,
  });

  const orders = clampNum(state.monthlyOrders, 1);
  const aov = clampNum(state.aov, 1);
  const codShare = clampNum(state.codSharePct, 0, 100) / 100;
  const prepaidShare = 1 - codShare;
  const codRto = clampNum(state.codRtoPct, 0, 100) / 100;
  const prepaidRto = clampNum(state.prepaidRtoPct, 0, 100) / 100;
  const cogsPct = clampNum(state.cogsPct, 0, 100) / 100;
  const fwd = clampNum(state.forwardShipping, 0);
  const rev = clampNum(state.reverseShipping, 0);
  const codFee = clampNum(state.codFee, 0);
  const cac = clampNum(state.cacPerOrder, 0);
  const waSavingsPct = clampNum(state.whatsappConfirmReductionPct, 0, 80) / 100;

  const codOrders = orders * codShare;
  const prepaidOrders = orders * prepaidShare;
  const rtoCodOrders = codOrders * codRto;
  const rtoPrepaidOrders = prepaidOrders * prepaidRto;
  const deliveredOrders = orders - rtoCodOrders - rtoPrepaidOrders;

  const deliveredRevenue = deliveredOrders * aov;
  const totalCogs = deliveredOrders * aov * cogsPct;
  const totalForwardShipping = orders * fwd;
  const totalReverseShipping = (rtoCodOrders + rtoPrepaidOrders) * rev;
  const totalCodHandling = (codOrders - rtoCodOrders) * codFee;
  const totalAdSpend = orders * cac;
  const netProfit = deliveredRevenue - totalCogs - totalForwardShipping - totalReverseShipping - totalCodHandling - totalAdSpend;

  const rtoBurn = (rtoCodOrders + rtoPrepaidOrders) * (fwd + rev + cac);
  const recoveredOrders = rtoCodOrders * waSavingsPct;
  const monthlySavingsWithWa = recoveredOrders * (aov * (1 - cogsPct) + rev - codFee);

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 20 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Monthly Dispatched Orders</span>
          <input
            type="number"
            min={10}
            step={50}
            className="cx-input"
            value={state.monthlyOrders}
            onChange={(e) => update('monthlyOrders', clampNum(e.target.value, 1))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Average Order Value (INR)</span>
          <input
            type="number"
            min={100}
            step={50}
            className="cx-input"
            value={state.aov}
            onChange={(e) => update('aov', clampNum(e.target.value, 1))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">COD Order Share (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            step={2}
            className="cx-input"
            value={state.codSharePct}
            onChange={(e) => update('codSharePct', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">COD RTO Rate (%)</span>
          <input
            type="number"
            min={0}
            max={80}
            step={1}
            className="cx-input"
            value={state.codRtoPct}
            onChange={(e) => update('codRtoPct', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Prepaid RTO Rate (%)</span>
          <input
            type="number"
            min={0}
            max={40}
            step={1}
            className="cx-input"
            value={state.prepaidRtoPct}
            onChange={(e) => update('prepaidRtoPct', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Blended Ad CAC Per Order (INR)</span>
          <input
            type="number"
            min={0}
            step={20}
            className="cx-input"
            value={state.cacPerOrder}
            onChange={(e) => update('cacPerOrder', clampNum(e.target.value, 0))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Product COGS (% of AOV)</span>
          <input
            type="number"
            min={5}
            max={90}
            step={1}
            className="cx-input"
            value={state.cogsPct}
            onChange={(e) => update('cogsPct', clampNum(e.target.value, 0, 100))}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">WhatsApp COD-OTP RTO Cut (%)</span>
          <input
            type="number"
            min={0}
            max={75}
            step={5}
            className="cx-input"
            value={state.whatsappConfirmReductionPct}
            onChange={(e) => update('whatsappConfirmReductionPct', clampNum(e.target.value, 0, 80))}
          />
        </label>
      </div>

      <div style={darkBoxStyle}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 14 })}>
          Indian D2C Delivery & RTO P&amp;L Breakdown
        </div>
        <div className="cx-grid3" style={{ gap: 16 }}>
          <MetricTile
            label="Delivered Orders"
            value={`${formatNumber(deliveredOrders)} / ${formatNumber(orders)}`}
            sub={`${formatNumber(rtoCodOrders + rtoPrepaidOrders)} total RTO returns`}
          />
          <MetricTile
            label="Monthly RTO Cash Burn"
            value={formatMoney(rtoBurn, 'INR')}
            accent="#FCA5A5"
            sub="Forward + reverse shipping + wasted CAC"
          />
          <MetricTile
            label="Net Monthly Contribution"
            value={formatMoney(netProfit, 'INR')}
            accent={netProfit >= 0 ? '#3DDC84' : '#FCA5A5'}
            sub={`WhatsApp OTP recovery upside: +${formatMoney(monthlySavingsWithWa, 'INR')}/mo`}
          />
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}
