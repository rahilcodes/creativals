import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, WA_INDIA, WA_USA, waLink } from '../ui/primitives';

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

const mono = (extra = {}) => ({ fontFamily: "'IBM Plex Mono',monospace", ...extra });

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
    <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
      <div className="cx-wrap" style={{ paddingTop: 78, paddingBottom: 78 }}>
        <Reveal><SecNum n="02" label="Conversion leak diagnostic" yellow /></Reveal>
        <Reveal>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 18 }}>
            Slow pages &amp; manual follow-up<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>quietly burn your ad budget.</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="cx-lead" style={{ margin: '0 0 42px', maxWidth: 640, color: 'rgba(23,21,26,.8)' }}>
            Model indicative pipeline leakage from slow mobile LCP, weak landing pages, and delayed lead follow-up across regions.
          </p>
        </Reveal>

        <div className="cx-grid-calc" style={{ alignItems: 'start' }}>
          <div>
            <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', marginBottom: 14 })}>Your industry vertical</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
              {INDS.map((i) => (
                <button
                  key={i.key}
                  type="button"
                  onClick={() => setInd(i.key)}
                  style={mono({
                    fontSize: 11.5, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase',
                    padding: '10px 16px', borderRadius: 999, border: '2px solid #17151A',
                    background: i.key === ind ? '#17151A' : '#FFF8E0',
                    color: i.key === ind ? '#FFD84D' : '#17151A',
                    cursor: 'pointer', transition: 'background .15s,color .15s',
                  })}
                >
                  {i.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase' })}>Estimated monthly marketing spend</div>
              <div style={{ display: 'inline-flex', gap: 6 }}>
                {Object.values(CURRENCIES).map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => switchCurrency(c.code)}
                    style={mono({
                      fontSize: 11, fontWeight: 700, letterSpacing: '.08em', padding: '6px 12px', borderRadius: 999,
                      border: '1.5px solid #17151A',
                      background: currency === c.code ? '#17151A' : '#FFF8E0',
                      color: currency === c.code ? '#FFD84D' : '#17151A',
                      cursor: 'pointer',
                    })}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ fontWeight: 900, fontStretch: '120%', fontSize: 'clamp(36px,4vw,52px)', lineHeight: 1, marginBottom: 16 }}>
              {`${cfg.sym}${spend.toLocaleString(cfg.locale)}`}<span style={{ fontSize: 20, opacity: .6 }}> /mo</span>
            </div>
            <input
              type="range" min={cfg.min} max={cfg.max} step={cfg.step} value={spend}
              onChange={(e) => setSpend(parseInt(e.target.value, 10) || cfg.min)}
              aria-label="Monthly marketing spend"
              style={{ width: '100%', accentColor: '#17151A', height: 6, cursor: 'pointer' }}
            />
            <div style={mono({ display: 'flex', justifyContent: 'space-between', fontSize: 11, letterSpacing: '.08em', opacity: .72, marginTop: 8 })}>
              <span>{cfg.minLabel}</span><span>{cfg.maxLabel}</span>
            </div>
          </div>

          <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 18, padding: '30px' }}>
            <div style={mono({ display: 'flex', alignItems: 'center', gap: 9, fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 22 })}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FCA5A5', animation: 'cxBlink 1.1s infinite' }} />
              Indicative monthly leakage benchmark
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '13px 0', borderBottom: '1px solid rgba(244,242,236,.15)' }}>
              <span style={{ fontSize: 15, color: 'rgba(244,242,236,.82)' }}>Spend lost to UX/tracking gaps</span>
              <span style={{ fontWeight: 900, fontSize: 30, fontStretch: '118%', color: '#FCA5A5' }}>{fmt(waste, currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '13px 0', borderBottom: '1px solid rgba(244,242,236,.15)' }}>
              <span style={{ fontSize: 15, color: 'rgba(244,242,236,.82)' }}>Pipeline opportunity upside</span>
              <span style={{ fontWeight: 900, fontSize: 30, fontStretch: '118%', color: '#FFD84D' }}>{fmt(lostRev, currency)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '13px 0 22px' }}>
              <span style={{ fontSize: 15, color: 'rgba(244,242,236,.82)' }}>Missed qualified enquiries</span>
              <span style={{ fontWeight: 900, fontSize: 30, fontStretch: '118%' }}>{`~${lostLeads}/mo`}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to={`/contact#audit-form&market=${currency === 'INR' ? 'india' : currency === 'AED' ? 'uae' : 'global'}`} data-track-location={`leak_calc_form:${ind}`} className="cx-btn cx-btn-yellow" style={{ display: 'block', padding: '16px 20px' }}>
                Get Custom Funnel Audit →
              </Link>
              <a href={waHref} target="_blank" rel="noreferrer" data-track-location={`leak_calculator:${ind}`} style={mono({ textAlign: 'center', fontSize: 11, color: '#FFD84D', textDecoration: 'underline', paddingTop: 4 })}>
                OR SEND NUMBERS VIA WHATSAPP DESK →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeakCalculator;
