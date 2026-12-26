import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arr, Dot, Frame, frameAlts, Rv, SecLabel, SwipeBar } from '../ui/ds';
import { PROOF_FACTS } from '../../config/organization';

const PORTFOLIO_FILTERS = [
  'All Categories',
  'Web & E-Commerce',
  'SEO & Growth',
  'Paid Marketing',
  'Branding & Creative',
  'AI & Automation',
];

const MULTI_SERVICE_CASES = [
  {
    to: '/case-studies/glampinn-valley',
    category: 'Web & E-Commerce',
    theme: 'indigo',
    domain: 'glampinnvalley.com',
    categoryTag: 'WEB ENGINEERING · HOSPITALITY',
    highlightStat: 'Custom Direct-Booking Build',
    clientName: 'Glampinn Valley',
    summary: 'Bespoke hospitality web architecture engineered around mobile speed and direct room enquiry conversion.',
    pills: ['Custom Website', 'Live Credit Verified'],
    screenshotUrl: '/work/glampinn-valley-desktop.webp',
    mobileScreenshotUrl: '/work/glampinn-valley-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/case-studies/shield-lock-and-key',
    category: 'SEO & Growth',
    theme: 'white',
    domain: 'shieldlockandkey.com.au',
    categoryTag: 'SEO & LOCAL GROWTH · PERTH AU',
    highlightStat: 'Suburb Search & Call Funnel',
    clientName: 'Shield Lock & Key Australia',
    summary: 'High-contrast Australian service site built around local search structure and instant click-to-call capture.',
    pills: ['Local SEO', 'Perth, Australia'],
    screenshotUrl: '/work/shield-lock-and-key-desktop.webp',
    mobileScreenshotUrl: '/work/shield-lock-and-key-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/case-studies/amego-home-studio',
    category: 'Paid Marketing',
    theme: 'ink',
    domain: 'amegohomestudio.com',
    categoryTag: 'PAID SEARCH & FUNNELS · INDIA',
    highlightStat: 'Google Ads + Estimator Funnel',
    clientName: 'Amego Home Studio',
    summary: 'Google Search acquisition connected directly to an interactive turnkey interior estimator and callback desk.',
    pills: ['Google Ads', 'Lead Funnel'],
    screenshotUrl: '/work/amego-home-studio-desktop.webp',
    mobileScreenshotUrl: '/work/amego-home-studio-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Open Case Study →',
  },
  {
    to: '/clients/brewed-roots-coffee',
    category: 'Branding & Creative',
    theme: 'white',
    domain: 'brewedrootscoffee.com',
    categoryTag: 'BRANDING & SHOPIFY · USA',
    highlightStat: 'Brand System + Packaging UX',
    clientName: 'Brewed Roots Coffee',
    summary: 'Brand direction, specialty packaging storytelling, and Shopify commerce storefront for a US coffee brand.',
    pills: ['Brand Identity', 'Shopify D2C'],
    screenshotUrl: '/work/brewed-roots-coffee-desktop.webp',
    mobileScreenshotUrl: '/work/brewed-roots-coffee-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Inspect Client Work →',
  },
  {
    to: '/clients/the-hydi-calendar',
    category: 'AI & Automation',
    theme: 'indigo',
    domain: 'Private Operations Console',
    categoryTag: 'AI & WORKFLOW SYSTEMS · INDIA',
    highlightStat: 'WhatsApp Reservation Engine',
    clientName: 'The Hydi Booking Console',
    summary: 'Custom hospitality reservation software syncing room inventory with instant WhatsApp operational alerts.',
    pills: ['Web App', 'WhatsApp Ops'],
    screenshotUrl: '/work/the-hydi-calendar-desktop.webp',
    mobileScreenshotUrl: '/work/the-hydi-calendar-mobile.webp',
    creditVerified: false,
    ctaLabel: 'Inspect Automation →',
  },
  {
    to: '/clients/lady-fauzia',
    category: 'Web & E-Commerce',
    theme: 'white',
    domain: 'ladyfauzia.com',
    categoryTag: 'E-COMMERCE · SHOPIFY',
    highlightStat: 'Editorial Commerce Build',
    clientName: 'Lady Fauzia Co.',
    summary: 'Bespoke fashion storefront designed around editorial storytelling, size UX, and mobile checkout velocity.',
    pills: ['Shopify', 'Brand UI'],
    screenshotUrl: '/work/lady-fauzia-desktop.webp',
    mobileScreenshotUrl: '/work/lady-fauzia-mobile.webp',
    creditVerified: true,
    ctaLabel: 'Inspect Client Work →',
  },
];

const ProofCards = () => {
  const [cat, setCat] = useState('All Categories');
  const rowRef = useRef(null);
  const filtered = cat !== 'All Categories';
  const shown = filtered ? MULTI_SERVICE_CASES.filter((c) => c.category === cat) : MULTI_SERVICE_CASES;

  return (
    <section id="proof" className="sec sec-tint nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="03">Multi-service portfolio</SecLabel>
          <h2 className="h2">Real client outcomes.<br /><span className="dim">Across websites, search, brand &amp; AI<Dot /></span></h2>
          <div className="sec-side">
            <p className="lede">Filter genuine work shipped across websites, e-commerce storefronts, local SEO, performance ads, branding, and workflow systems.</p>
            <div className="btn-row">
              <Link className="btn btn-ink" to="/case-studies">{`Explore Full Work Hub (${PROOF_FACTS.flagshipCaseStudies} Cases)`}<Arr /></Link>
              <Link className="btn btn-line" to="/clients">{`${PROOF_FACTS.verifiedClientProfiles} Client Websites`}</Link>
            </div>
          </div>
        </Rv>

        <Rv className="filters" role="group" aria-label="Filter portfolio categories">
          {PORTFOLIO_FILTERS.map((f) => (
            <button key={f} type="button" className={cat === f ? 'is-on' : undefined} aria-pressed={cat === f} onClick={() => setCat(f)}>{f}</button>
          ))}
        </Rv>

        <div className={`cases${filtered ? ' is-filtered' : ''}`} ref={rowRef}>
          {shown.map((c) => (
            <article className="case" key={c.to}>
              <Frame url={c.domain || c.clientName} verified={c.creditVerified} desk={c.screenshotUrl} mob={c.mobileScreenshotUrl} sizes="(max-width: 900px) 92vw, 600px" {...frameAlts(c.clientName, c.categoryTag)} />
              <div className="case-body">
                <p className="case-tag">{c.categoryTag}</p>
                <h3 className="case-t">{c.clientName}</h3>
                <p className="case-p">{c.summary}</p>
                <div className="case-foot">
                  <span className="pills">{c.pills.map((p) => <span key={p}>{p}</span>)}</span>
                  <Link className="tlink" to={c.to}>{c.ctaLabel.replace(/\s*→$/, '')}<Arr /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <SwipeBar rowRef={rowRef} watch={cat} />
      </div>
    </section>
  );
};

export default ProofCards;
