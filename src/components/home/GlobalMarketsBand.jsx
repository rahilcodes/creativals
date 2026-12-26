import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';
import { saveMarketPreference } from '../../utils/marketPreference';

const HUBS = [
  { code: 'in', to: '/in', country: 'India', badge: 'INR (₹) · HQ', desc: 'Hyderabad headquarters & pan-India web, SEO, paid ads, and WhatsApp growth systems.', cta: 'Explore India Hub' },
  { code: 'us', to: '/us', country: 'United States', badge: 'USD ($) · EST/PST', desc: 'Fixed-milestone web builds, Technical SEO/GEO, and HubSpot/n8n ops with EST/PST overlap.', cta: 'Explore US Desk' },
  { code: 'uk', to: '/uk', country: 'United Kingdom', badge: 'GBP (£) · GMT/BST', desc: 'Bespoke websites, UK search architecture, and compliant CRM pipelines during London hours.', cta: 'Explore UK Desk' },
  { code: 'ca', to: '/ca', country: 'Canada', badge: 'CAD ($) · EST/PST', desc: 'Fast Next.js/WordPress builds, Canadian local SEO, and Shopify CRO anchored by BC work.', cta: 'Explore Canada Hub' },
  { code: 'ae', to: '/ae', country: 'UAE & Dubai', badge: 'AED · GST +04:00', desc: 'Dubai-aligned web engineering, search/paid funnels, and 24/7 WhatsApp API qualification.', cta: 'Explore UAE Hub' },
];

/* Local time at each desk: decorative, hidden from assistive tech, filled in
   by script after load (never in the prerendered HTML). */
const CLOCKS = { in: ['Asia/Kolkata', 'IST'], us: ['America/New_York', 'ET'], uk: ['Europe/London', 'UK'], ca: ['America/Toronto', 'ET'], ae: ['Asia/Dubai', 'GST'] };

const GlobalMarketsBand = () => {
  const hubsRef = useRef(null);

  useEffect(() => {
    const root = hubsRef.current;
    if (!root || navigator.webdriver || !window.Intl) return undefined;
    const slots = Array.from(root.querySelectorAll('.hub-now'));
    const paint = () => {
      slots.forEach((el) => {
        const zone = CLOCKS[el.dataset.hub];
        if (!zone) return;
        try {
          el.textContent = `${zone[1]} ${new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: zone[0] }).format(new Date())}`;
        } catch { /* unknown time zone: leave empty */ }
      });
    };
    paint();
    const t = setInterval(paint, 30000);
    return () => { clearInterval(t); slots.forEach((el) => { el.textContent = ''; }); };
  }, []);

  return (
    <section id="markets" className="sec nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="07">International delivery desks</SecLabel>
          <h2 className="h2">Built in Hyderabad.<br /><span className="dim">Aligned to your time zone<Dot /></span></h2>
          <div className="sec-side">
            <p className="lede">Select a dedicated regional hub for relevant currency scopes, live client proof, overlapping working hours, and local growth playbooks.</p>
            <Link className="btn btn-line" to="/pricing">Compare Regional Scopes <Arr /></Link>
          </div>
        </Rv>

        <div className="hubs" ref={hubsRef}>
          {HUBS.map((h) => (
            <Link className="hub" key={h.code} to={h.to} onClick={() => saveMarketPreference(h.code)}>
              <span className="hub-c">{h.badge}<span className="hub-now" data-hub={h.code} aria-hidden="true" /></span>
              <h3 className="hub-t">{h.country}</h3>
              <p>{h.desc}</p>
              <span className="hub-go">{h.cta}<Arr /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalMarketsBand;
