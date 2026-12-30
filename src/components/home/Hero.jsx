import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL } from '../ui/primitives';
import { Arr, Dot, Frame, frameAlts, isCalm } from '../ui/ds';
import { MARKET_OPTIONS, saveMarketPreference } from '../../utils/marketPreference';
import { AGENCY_CATEGORIES } from '../../data/serviceCatalog';
import { PROOF_FACTS } from '../../config/organization';

const HERO_VIEWS = [
  {
    id: 'web-ecommerce',
    tabLabel: 'Web & E-Com',
    caption: 'Custom React, WordPress & Shopify stores engineered for speed and conversion',
    sites: [
      { id: 'glampinn', label: 'Glampinn · IN', to: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', categoryTag: 'CUSTOM WEB · HOSPITALITY', screenshotUrl: '/work/glampinn-valley-desktop.webp', mobileScreenshotUrl: '/work/glampinn-valley-mobile.webp', creditVerified: true },
      { id: 'lady-fauzia', label: 'Lady Fauzia · Shopify', to: '/clients/lady-fauzia', client: 'Lady Fauzia Co.', domain: 'ladyfauzia.com', categoryTag: 'SHOPIFY STOREFRONT', screenshotUrl: '/work/lady-fauzia-desktop.webp', mobileScreenshotUrl: '/work/lady-fauzia-mobile.webp', creditVerified: true },
      { id: 'gorerabell', label: 'Gore-Rabell · US', to: '/case-studies/gore-rabell', client: 'Gore-Rabell Real Estate', domain: 'gore-rabell.com', categoryTag: 'REAL ESTATE · FLORIDA', screenshotUrl: '/work/gore-rabell-desktop.webp', mobileScreenshotUrl: '/work/gore-rabell-mobile.webp', creditVerified: true },
    ],
  },
  { id: 'seo-organic', tabLabel: 'SEO & GEO', linkTo: '/services/search-engine-optimization', linkLabel: 'Explore SEO & AI Visibility →', metaLine: 'Technical SEO · Local Maps · International Hreflang · GEO', caption: 'Rank higher across Google Search, Map Pack, and AI assistants' },
  { id: 'digital-marketing', tabLabel: 'Paid & Social', linkTo: '/services/google-ads-ppc', linkLabel: 'Explore Paid & Social Growth →', metaLine: 'Google Ads · Meta Ads · Social Marketing · Conversion CRO', caption: 'Turn search and social clicks into tracked sales conversations' },
  { id: 'branding-creative', tabLabel: 'Brand & Design', linkTo: '/services/brand-identity', linkLabel: 'Explore Branding & Creative →', metaLine: 'Brand Identity · Logos · Packaging · Photography · UI/UX', caption: 'Cohesive brand identities, campaign visuals, and product photography' },
  { id: 'ai-automation', tabLabel: 'AI & CRM', linkTo: '/services/workflow-automations', linkLabel: 'Explore AI & CRM Workflows →', metaLine: 'n8n · WhatsApp API · HubSpot/Zoho · AI Qualification Bots', caption: 'Respond in seconds and route qualified leads straight into your CRM' },
];

/* Each tab shows real client sites: the web tab its own picks, the other four
   the verified showcase sites of that service category. */
const sitesFor = (view) => {
  if (view.sites) {
    return view.sites.map((s) => ({ key: s.id, label: s.label, to: s.to, url: s.domain, desk: s.screenshotUrl, mob: s.mobileScreenshotUrl, verified: s.creditVerified, ...frameAlts(s.client, s.categoryTag) }));
  }
  const cat = AGENCY_CATEGORIES.find((c) => c.id === view.id);
  return (cat ? cat.showcase : []).map((s) => ({ key: s.slug, label: s.client, to: null, url: s.domain, desk: s.desktopImg, mob: s.mobileImg, verified: s.creditVerified, ...frameAlts(s.client, s.industry) }));
};

const AUTOPLAY_MS = 6000;
const pad2 = (n) => String(n).padStart(2, '0');

const Chevron = ({ flip }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M8 4.5 13.5 10 8 15.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Hero = () => {
  const [viewId, setViewId] = useState('web-ecommerce');
  const [siteIdx, setSiteIdx] = useState(0);
  const [touched, setTouched] = useState(false); // first change: start cross-fading
  const [auto, setAuto] = useState(false);
  const [hold, setHold] = useState(false);
  const tabsRef = useRef(null);
  const inkRef = useRef(null);
  const touchX = useRef(null);
  const scrollTabRef = useRef(false);

  const view = HERO_VIEWS.find((v) => v.id === viewId) || HERO_VIEWS[0];
  const sites = sitesFor(view);
  const idx = Math.min(siteIdx, sites.length - 1);
  const site = sites[idx];

  const pick = (nextView, nextIdx) => { setViewId(nextView); setSiteIdx(nextIdx); setTouched(true); };
  const step = (dir) => {
    const tabAt = HERO_VIEWS.findIndex((v) => v.id === viewId);
    let i = idx + dir;
    let t = tabAt;
    if (i >= sites.length) { t = (tabAt + 1) % HERO_VIEWS.length; i = 0; }
    if (i < 0) { t = (tabAt - 1 + HERO_VIEWS.length) % HERO_VIEWS.length; i = sitesFor(HERO_VIEWS[t]).length - 1; }
    pick(HERO_VIEWS[t].id, i);
  };
  const byHand = (fn) => { setAuto(false); scrollTabRef.current = true; fn(); };

  /* Autoplay is an enhancement: off for reduced motion, review mode and the
     prerender snapshot, and it stops for good on the first manual change. */
  useEffect(() => { if (!isCalm()) setAuto(true); }, []);
  useEffect(() => {
    if (!auto || hold) return undefined;
    const t = setTimeout(() => step(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- restart the timer on every slide
  }, [auto, hold, viewId, idx]);

  /* Sliding underline under the selected tab. */
  useLayoutEffect(() => {
    const place = (shouldScroll = false) => {
      const tabs = tabsRef.current;
      const ink = inkRef.current;
      const on = tabs && tabs.querySelector('[aria-selected="true"]');
      if (!on || !ink) return;
      ink.style.width = `${on.offsetWidth}px`;
      ink.style.transform = `translateX(${on.offsetLeft}px)`;
      if (shouldScroll && tabs.scrollWidth > tabs.clientWidth + 4) {
        // Scroll only the horizontal tab strip so the window never jumps vertically.
        const targetLeft = on.offsetLeft - (tabs.clientWidth - on.offsetWidth) / 2;
        tabs.scrollTo({ left: Math.max(0, targetLeft), behavior: isCalm() ? 'auto' : 'smooth' });
      }
    };
    const shouldScroll = scrollTabRef.current;
    scrollTabRef.current = false;
    place(shouldScroll);
    const onResize = () => place(false);
    window.addEventListener('resize', onResize);
    if (document.fonts?.ready) document.fonts.ready.then(() => place(false));
    return () => window.removeEventListener('resize', onResize);
  }, [viewId]);

  return (
    <section id="top" className="hero nx">
      <div className="wrap hero-in">
        <p className="eyebrow">{`Web Development, SEO & Growth Agency · Hyderabad HQ · Est. ${PROOF_FACTS.foundingYear}`}</p>
        <h1 className="h1">Web Development, SEO &amp; Growth Agency <em>in Hyderabad &amp; Worldwide<Dot /></em></h1>
        <p className="lede">
          Websites &amp; e-commerce, technical &amp; local SEO, performance ads, branding &amp; creative, and AI CRM automation, unified under one senior team for businesses in India, the US, UK, Canada, and UAE.
        </p>
        <div className="hero-cta">
          <Link className="btn btn-ink" to="/contact#audit-form" data-track-location="hero_scope_cta">Get Free Growth Audit <Arr /></Link>
          <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="hero_calendly">Book 30-Min Call</a>
          <Link className="tlink" to="/case-studies">Explore Work <Arr down /></Link>
        </div>
      </div>

      <div className="wrap hero-meta">
        <div className="hero-svc">
          {AGENCY_CATEGORIES.map((cat) => (
            <React.Fragment key={cat.id}>
              <Link to={`/services#${cat.id}`}>{cat.shortTitle}</Link>
              <span aria-hidden="true">·</span>
            </React.Fragment>
          ))}
          <Link to="/services/website-maintenance">Website Maintenance</Link>
        </div>
        <nav className="mkts" aria-label="Choose market hub">
          <span className="mkts-l">Markets:</span>
          {MARKET_OPTIONS.map((m) => (
            <Link key={m.code} to={m.path} className={m.code === 'global' ? 'is-on' : undefined} onClick={() => saveMarketPreference(m.code)}>{m.shortLabel}</Link>
          ))}
        </nav>
      </div>

      <div className="show" id="show">
        <div className="wrap">
          <div className="show-tabs" role="tablist" aria-label="Explore Creativals 5 agency service capabilities" ref={tabsRef}>
            {HERO_VIEWS.map((v) => (
              <button key={v.id} type="button" role="tab" aria-selected={viewId === v.id} onClick={() => byHand(() => pick(v.id, 0))}>{v.tabLabel}</button>
            ))}
            <i className="tab-ink" ref={inkRef} aria-hidden="true" />
          </div>
        </div>
        <div
          className="show-band"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 48) byHand(() => step(dx < 0 ? 1 : -1));
          }}
        >
          <div className={`show-over wrap${touched ? ' is-swap' : ''}`} key={touched ? `${viewId}-${idx}` : 'first'}>
            <p className="show-cap">
              {view.caption}
              {view.metaLine && <span className="show-meta">{view.metaLine}</span>}
            </p>
            <div className="chips">
              {sites.map((s, i) => (
                <button key={s.key} type="button" className={i === idx ? 'is-on' : undefined} onClick={() => byHand(() => pick(viewId, i))}>{s.label}</button>
              ))}
            </div>
            {view.sites
              ? <Link className="tlink" to={site.to}>View Case Study <span aria-hidden="true">↗</span></Link>
              : <Link className="tlink" to={view.linkTo}>{view.linkLabel}</Link>}
          </div>

          <div className={`show-stage${touched ? ' is-swap' : ''}`}>
            <Frame key={`${viewId}-${idx}`} url={site.url} verified={site.verified} desk={site.desk} mob={site.mob} deskAlt={site.deskAlt} mobAlt={site.mobAlt} sizes="100vw" eager priority={!touched} />
          </div>

          <div className="show-arrows">
            <span className="show-count" data-n={`${pad2(idx + 1)} / ${pad2(sites.length)}`} aria-hidden="true" />
            <button type="button" aria-label="Previous site" onClick={() => byHand(() => step(-1))}><Chevron flip /></button>
            <button type="button" aria-label="Next site" onClick={() => byHand(() => step(1))}><Chevron /></button>
          </div>
          {auto && (
            <div className={`show-prog${hold ? ' is-hold' : ''}`} aria-hidden="true"><i key={`${viewId}-${idx}`} /></div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
