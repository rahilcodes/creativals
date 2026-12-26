import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WA_INDIA, WA_USA, waLink } from '../ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';
import '../../styles/pages/tools.css';

const INDS = [
  { key: 'saas', label: 'B2B SaaS / Tech', waste: 0.36 },
  { key: 'ecom', label: 'E-Commerce / Shopify', waste: 0.44 },
  { key: 'healthcare', label: 'Clinics & Healthcare', waste: 0.35 },
  { key: 'education', label: 'Schools & Colleges', waste: 0.38 },
  { key: 'realestate', label: 'Real Estate', waste: 0.48 },
  { key: 'hotels', label: 'Hotels & Resorts', waste: 0.42 },
];

const CURRENCIES = {
  USD: { code: 'USD', label: 'USD $', min: 1500, max: 50000, step: 500, def: 5000, leadDiv: 40, locale: 'en-US', sym: '$', minLabel: '$1.5K', maxLabel: '$50K', wa: WA_USA },
  AED: { code: 'AED', label: 'AED', min: 5000, max: 150000, step: 2500, def: 15000, leadDiv: 140, locale: 'en-AE', sym: 'AED ', minLabel: 'AED 5K', maxLabel: 'AED 150K', wa: WA_INDIA },
  INR: { code: 'INR', label: 'INR ₹', min: 25000, max: 500000, step: 5000, def: 100000, leadDiv: 550, locale: 'en-IN', sym: '₹', minLabel: '₹25K', maxLabel: '₹5L', wa: WA_INDIA },
};

const fmt = (n, currency) => {
  if (currency === 'INR') {
    return n >= 100000 ? `₹${(n / 100000).toFixed(1).replace(/\.0$/, '')}L` : `₹${Math.round(n / 1000)}K`;
  }
  if (currency === 'AED') {
    return `AED ${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return n >= 1000 ? `$${(n / 1000).toFixed(1).replace(/\.0$/, '')}K` : `$${Math.round(n)}`;
};

const LeakCalculator = () => {
  const [ind, setInd] = useState('saas');
  const [currency, setCurrency] = useState('USD');
  const [spend, setSpend] = useState(CURRENCIES.USD.def);

  const cfg = CURRENCIES[currency];
  const cur = INDS.find((i) => i.key === ind) || INDS[0];
  const waste = Math.round(spend * cur.waste);
  const lostRev = Math.round(waste * 3.2);
  const lostLeads = Math.max(4, Math.round(waste / cfg.leadDiv));

  const switchCurrency = (next) => {
    if (next === currency) return;
    setCurrency(next);
    setSpend(CURRENCIES[next].def);
  };

  const waHref = waLink(
    `Hi Creativals! I checked the Funnel Leak Calculator (${cur.label}, ~${cfg.sym}${spend.toLocaleString(cfg.locale)}/mo spend) and want an audit to plug conversion leaks.`,
    cfg.wa
  );

  return (
    <section className="sec sec-lav nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="02">Conversion leak diagnostic</SecLabel>
          <h2 className="h2">
            Slow pages &amp; manual follow-up<br />
            <span className="dim">quietly burn your ad budget<Dot /></span>
          </h2>
          <div className="sec-side">
            <p className="lede">
              Model indicative pipeline leakage from slow mobile LCP, weak landing pages, and delayed lead follow-up across regions.
            </p>
          </div>
        </Rv>

        <div className="lk">
          <div>
            <div className="lk-l">Your industry vertical</div>
            <div className="filters">
              {INDS.map((i) => (
                <button
                  key={i.key}
                  type="button"
                  onClick={() => setInd(i.key)}
                  aria-pressed={i.key === ind}
                  className={i.key === ind ? 'is-on' : undefined}
                >
                  {i.label}
                </button>
              ))}
            </div>
            <div className="lk-row">
              <div className="lk-l">Estimated monthly marketing spend</div>
              <div className="filters">
                {Object.values(CURRENCIES).map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => switchCurrency(c.code)}
                    aria-pressed={currency === c.code}
                    className={currency === c.code ? 'is-on' : undefined}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="lk-v">
              {`${cfg.sym}${spend.toLocaleString(cfg.locale)}`}<span> /mo</span>
            </div>
            <input
              type="range" min={cfg.min} max={cfg.max} step={cfg.step} value={spend}
              onChange={(e) => setSpend(parseInt(e.target.value, 10) || cfg.min)}
              aria-label="Monthly marketing spend"
              className="lk-range"
            />
            <div className="lk-ends">
              <span>{cfg.minLabel}</span><span>{cfg.maxLabel}</span>
            </div>
          </div>

          <div className="panel panel-navy">
            <div className="panel-k">
              Indicative monthly leakage benchmark
            </div>
            <div className="lk-line">
              <span>Spend lost to UX/tracking gaps</span>
              <b style={{ color: 'var(--red-on-dark)' }}>{fmt(waste, currency)}</b>
            </div>
            <div className="lk-line">
              <span>Pipeline opportunity upside</span>
              <b style={{ color: 'var(--sun)' }}>{fmt(lostRev, currency)}</b>
            </div>
            <div className="lk-line">
              <span>Missed qualified enquiries</span>
              <b>{`~${lostLeads}/mo`}</b>
            </div>
            <div className="lk-acts">
              <Link to={`/contact#audit-form&market=${currency === 'INR' ? 'india' : currency === 'AED' ? 'uae' : 'global'}`} data-track-location={`leak_calc_form:${ind}`} className="btn btn-paper">
                Get Custom Funnel Audit <Arr />
              </Link>
              <a href={waHref} target="_blank" rel="noreferrer" data-track-location={`leak_calculator:${ind}`} className="tlink on-brand">
                OR SEND NUMBERS VIA WHATSAPP DESK <Arr />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeakCalculator;
