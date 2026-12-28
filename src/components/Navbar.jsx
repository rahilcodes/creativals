import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Arr } from './ui/ds';
import { CALENDLY_URL, WA_INDIA, waLink } from './ui/primitives';
import { AGENCY_CATEGORIES } from '../data/serviceCatalog';
import { DESKS, PROOF_FACTS } from '../config/organization';

const WORK_MENU_CATEGORIES = [
  { to: '/case-studies', title: 'All Work & Case Studies', desc: 'Explore our multi-service portfolio across 7 categories' },
  { to: '/case-studies?category=Website%20Development', title: 'Website & E-Commerce Builds', desc: 'Custom React, WordPress, Shopify & institutional portals' },
  { to: '/case-studies?category=SEO%20%26%20Organic%20Growth', title: 'SEO & Organic Search Work', desc: 'Technical SEO, local Google Maps & multi-market visibility' },
  { to: '/case-studies?category=Digital%20Marketing', title: 'Digital Marketing Campaigns', desc: 'Google Ads, Meta lead generation & hospitality/real estate funnels' },
  { to: '/case-studies?category=Branding%20%26%20Graphic%20Design', title: 'Branding, Creative & Automation', desc: 'Brand identities, packaging direction & WhatsApp/AI systems' },
  { to: '/clients', title: `Verified Client Sites (${PROOF_FACTS.verifiedClientProfiles})`, desc: 'Dedicated domain-verified profile for each live build' },
  { to: '/results#client-wall', title: `Full Client Directory (${PROOF_FACTS.brandsServed})`, desc: 'Searchable roster across industries & global markets' },
];

const MARKET_LINKS = [
  { to: '/in', title: 'India Hub (INR ₹)', desc: 'Kondapur HQ + pan-India growth retainers' },
  { to: '/us', title: 'United States Desk (USD)', desc: 'EST / PST overlap & senior React/SEO/RevOps pods' },
  { to: '/uk', title: 'United Kingdom Desk (GBP)', desc: 'GMT / BST overlap & UK search engineering' },
  { to: '/ca', title: 'Canada Market Hub (CAD)', desc: 'Burnaby / Toronto local search & web engineering' },
  { to: '/ae', title: 'UAE & Dubai Hub (AED)', desc: 'Gulf hours alignment & WhatsApp CRM workflows' },
  { to: '/digital-marketing-agency-hyderabad', title: 'Hyderabad Headquarters', desc: 'Local SEO, Ads, Branding & Web Engineering HQ' },
];

const ABOUT_COLS = [
  {
    head: 'Agency & Leadership',
    sub: 'Senior specialists, Day-1 ownership.',
    items: [
      { to: '/about-us', title: 'About Creativals', desc: `Founded ${PROOF_FACTS.foundingYear} · Mission & leadership team` },
      { to: '/approach', title: 'Methodology & Process', desc: 'How Audit, Strategy, Web, Ads & AI connect' },
      { to: '/blog', title: 'Insights & Guides', desc: 'Web, SEO, Automation & Agency Pricing guides' },
      { to: '/join-us', title: 'Careers (Talent Desk)', desc: 'Open engineering, SEO & creative roles' },
    ],
  },
  { head: 'All 5 Country Hubs', sub: 'Localized markets & delivery desks.', items: MARKET_LINKS },
  {
    head: 'Start a Conversation',
    sub: PROOF_FACTS.replySla,
    items: [
      { to: '/contact#audit-form', title: 'Request Free Growth Audit', desc: 'Share your URL or goals for a written roadmap' },
      { to: '/pricing', title: 'Scopes & Investment Guide', desc: 'India retainers + international project frameworks' },
      { to: '/seo-company-hyderabad', title: 'SEO Company Hyderabad', desc: 'Regional commercial search authority' },
      { to: '/website-development-company-hyderabad', title: 'Web Development Hyderabad', desc: 'Custom web, WordPress & Shopify engineering' },
    ],
  },
];

const INDUSTRY_PICKS = [
  { to: '/industries/saas-tech', title: 'B2B SaaS & Tech', desc: 'Websites, BOFU SEO/GEO & CRM automation.', tag: 'HIGH LTV' },
  { to: '/industries/ecommerce-brands', title: 'E-Commerce & D2C', desc: 'Fast Shopify stores, CRO, SEO & Paid Social ROAS.', tag: 'SHOPIFY' },
  { to: '/industries/healthcare', title: 'Healthcare & Clinics', desc: 'Google Maps dominance, medical SEO & booking UX.' },
  { to: '/industries/schools-colleges', title: 'Schools & Colleges', desc: 'Multi-campus portals, admission Ads & CRM lead routing.', tag: 'PROVEN' },
  { to: '/industries/real-estate', title: 'Real Estate & Developers', desc: 'Property microsites, search intent & WhatsApp scheduling.' },
  { to: '/industries/hotels-resorts', title: 'Hotels & Resorts', desc: 'Brand positioning, local search & direct booking engines.' },
];

const Chevron = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MLink = ({ to, title, desc, tag }) => (
  <Link className="mlink" to={to}>
    <span className="mlink-t">{title}{tag && <span className="tag">{tag}</span>}</span>
    <span className="mlink-d">{desc}</span>
  </Link>
);

const isSheet = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 1080px)').matches;

const Navbar = () => {
  const [open, setOpen] = useState(null); // which dropdown is open
  const [menu, setMenu] = useState(false); // full-screen menu (tablet and phone)
  const [megaOn, setMegaOn] = useState(false); // desktop panel open: dim the page
  const [prevPath, setPrevPath] = useState(null);
  const closeT = useRef(null);
  const hoverOpenedRef = useRef({ name: null, at: 0 });
  const hdRef = useRef(null);
  const progRef = useRef(null);
  const live = useRef({ open: null, menu: false });
  const paintRef = useRef(() => {});
  const { pathname } = useLocation();

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open !== null) setOpen(null);
    if (menu) setMenu(false);
    if (megaOn) setMegaOn(false);
  }

  const show = (name) => {
    clearTimeout(closeT.current);
    setOpen(name);
    setMegaOn(!!name && !isSheet());
  };
  const closeSoon = () => {
    clearTimeout(closeT.current);
    closeT.current = setTimeout(() => show(null), 200);
  };
  const hoverOpen = (name, e) => {
    if (isSheet()) return;
    if (open !== name) hoverOpenedRef.current = { name, at: e?.timeStamp ?? 0 };
    show(name);
  };
  const hoverClose = () => { if (!isSheet()) closeSoon(); };
  const toggleChevron = (name, isOpen, e) => {
    const ts = e?.timeStamp ?? 0;
    if (!isSheet() && isOpen && hoverOpenedRef.current.name === name && ts - hoverOpenedRef.current.at < 500) {
      hoverOpenedRef.current = { name: null, at: 0 };
      return;
    }
    hoverOpenedRef.current = { name: null, at: 0 };
    show(isOpen ? null : name);
  };

  /* Scroll-driven states are set as classes directly so scrolling never
     re-renders the header: soft shadow once scrolled, slide away on the way
     down, reading-progress line, and a solid CTA once the hero buttons are gone. */
  useEffect(() => {
    const hd = hdRef.current;
    const prog = progRef.current;
    if (!hd || !prog) return undefined;
    let lastY = window.scrollY;
    let queued = false;
    const paint = () => {
      queued = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      hd.classList.toggle('is-stuck', y > 8);
      const busy = live.current.menu || live.current.open || hd.querySelector(':focus-visible');
      if (busy || y < 500 || y < lastY - 6) hd.classList.remove('is-away');
      else if (y > lastY + 6) hd.classList.add('is-away');
      if (Math.abs(y - lastY) > 6) lastY = y;
      const heroCta = document.querySelector('.hero-cta');
      hd.classList.toggle('is-deep', heroCta ? heroCta.getBoundingClientRect().bottom < 0 : y > 420);
    };
    paintRef.current = paint;
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  /* React rewrites the class attribute when menu state changes; repaint the
     scroll classes straight after so they are never lost. */
  useEffect(() => {
    live.current = { open, menu };
    paintRef.current();
  }, [open, menu, pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (live.current.open) show(null);
      else if (live.current.menu) setMenu(false);
    };
    const mq = window.matchMedia('(max-width: 1080px)');
    const onChange = () => { setMenu(false); show(null); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onChange); clearTimeout(closeT.current); };
  }, []);

  const isActive = (path) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  const plain = (label, to) => (
    <div className="nav-i" onMouseEnter={hoverClose}>
      <Link className={`nav-l${isActive(to) ? ' is-current' : ''}`} to={to} aria-current={isActive(to) ? 'page' : undefined}>{label}</Link>
    </div>
  );

  const withMega = (label, to, name, panel) => {
    const on = open === name;
    return (
      <div className={`nav-i has-mega${on ? ' is-open' : ''}`} onMouseEnter={(e) => hoverOpen(name, e)}>
        <Link className={`nav-l${isActive(to) ? ' is-current' : ''}`} to={to} aria-current={isActive(to) ? 'page' : undefined}>{label}</Link>
        <button className="nav-t" type="button" aria-expanded={on} aria-controls={`mega-${name}`} aria-label={`${label} menu`} onClick={(e) => toggleChevron(name, on, e)}>
          <Chevron />
        </button>
        <div className="mega" id={`mega-${name}`}>
          <div className="mega-in wrap">{panel}</div>
        </div>
      </div>
    );
  };

  return (
    <>
      <header
        ref={hdRef}
        className={`hd nx${menu ? ' is-menu' : ''}`}
        onMouseLeave={hoverClose}
        onMouseEnter={() => clearTimeout(closeT.current)}
        onBlur={(e) => { if (!isSheet() && open && !e.currentTarget.contains(e.relatedTarget)) show(null); }}
      >
        <div className="hd-bar wrap">
          <Link to="/" className="logo" onMouseEnter={hoverClose}>Creativals<span className="logo-dot">.</span></Link>

          <nav className="nav" aria-label="Main" id="nav">
            {plain('Home', '/')}

            {withMega('Services', '/services', 'services', (
              <>
                <div className="mega-top">
                  <p className="mega-k">{`5 Core Growth Categories · ${PROOF_FACTS.serviceCount} Integrated Capabilities`}</p>
                  <Link className="tlink" to="/services">{`View All ${PROOF_FACTS.serviceCount} Services`}<Arr /></Link>
                </div>
                <div className="mega-cols mega-cols-5">
                  {AGENCY_CATEGORIES.map((cat) => (
                    <div className="mcol" key={cat.id}>
                      <p className="mcol-h"><span className="n">{cat.num}</span><span className="vh"> · </span>{cat.shortTitle}</p>
                      <ul>
                        {cat.services.slice(0, 6).map((s) => (
                          <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
                        ))}
                      </ul>
                      <Link className="mcol-all" to={`/services#${cat.id}`}>{`All ${cat.shortTitle}`}<Arr /></Link>
                    </div>
                  ))}
                </div>
              </>
            ))}

            {withMega('Our Work', '/case-studies', 'work', (
              <div className="mega-cols mega-cols-work">
                <div className="mcol">
                  <p className="mcol-h">Multi-Service Portfolio</p>
                  {WORK_MENU_CATEGORIES.slice(0, 4).map((l) => <MLink key={l.title} {...l} />)}
                </div>
                <div className="mcol">
                  <p className="mcol-h">Directories &amp; Verified Sites</p>
                  {WORK_MENU_CATEGORIES.slice(4).map((l) => <MLink key={l.title} {...l} />)}
                </div>
                <div className="mfeat">
                  <div className="mfeat-img" aria-hidden="true" />
                  <div className="mfeat-body">
                    <p className="mfeat-k">FEATURED CASE STUDY</p>
                    <p className="mfeat-t">Glampinn Valley</p>
                    <p className="mfeat-d">Custom hospitality design, brand positioning, and direct-booking availability experience, live verified build.</p>
                    <Link className="tlink" to="/case-studies/glampinn-valley">Explore Case File <Arr /></Link>
                  </div>
                </div>
              </div>
            ))}

            {withMega('Industries', '/industries', 'industries', (
              <>
                <div className="mega-cols mega-cols-3">
                  {INDUSTRY_PICKS.map((ind) => <MLink key={ind.to} {...ind} />)}
                </div>
                <div className="mega-foot">
                  <Link className="tlink" to="/industries">{`Explore All ${PROOF_FACTS.industriesCount} Industry Playbooks`}<Arr /></Link>
                </div>
              </>
            ))}

            {plain('Pricing', '/pricing')}

            {withMega('About Us', '/about-us', 'about', (
              <div className="mega-cols mega-cols-3">
                {ABOUT_COLS.map((col) => (
                  <div className="mcol" key={col.head}>
                    <p className="mcol-h">{col.head}</p>
                    <p className="mcol-sub">{col.sub}</p>
                    {col.items.map((l) => <MLink key={l.to + l.title} {...l} />)}
                  </div>
                ))}
              </div>
            ))}

            {plain('Contact', '/contact')}

            {menu && (
              <div className="nav-mob-cta">
                <a className="btn btn-ink" href={`tel:${DESKS.india.phoneE164}`} data-track-location="mobile_menu_phone" onClick={() => setMenu(false)}>
                  {`Call ${DESKS.india.phoneDisplay}`} <Arr />
                </a>
                <a className="btn btn-line" href={waLink('Hi Creativals! I want to discuss a project.', WA_INDIA)} target="_blank" rel="noreferrer" data-track-location="mobile_menu_whatsapp" onClick={() => setMenu(false)}>
                  WhatsApp Hyderabad Desk <Arr />
                </a>
                <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="mobile_menu_calendly" onClick={() => setMenu(false)}>
                  Book 30-Min Strategy Call <Arr />
                </a>
                <Link className="btn btn-line" to="/contact#audit-form" data-track-location="mobile_menu_audit" onClick={() => setMenu(false)}>
                  Get Free Growth Audit
                </Link>
              </div>
            )}
          </nav>

          <div className="hd-contact" onMouseEnter={hoverClose}>
            <a className="hd-phone" href={`tel:${DESKS.india.phoneE164}`} data-track-location="header_phone" aria-label={`Call Creativals Hyderabad ${DESKS.india.phoneDisplay}`}>
              {DESKS.india.phoneDisplay}
            </a>
            <a className="hd-wa" href={waLink('Hi Creativals! I want to discuss a project.', WA_INDIA)} target="_blank" rel="noreferrer" data-track-location="header_whatsapp" aria-label="Chat with Creativals on WhatsApp">
              WA
            </a>
          </div>
          <Link to="/contact#audit-form" className="btn btn-ink btn-sm hd-cta" onMouseEnter={hoverClose}>Request Audit <Arr /></Link>
          <button className="burger" type="button" aria-label="Toggle menu" aria-expanded={menu} aria-controls="nav" onClick={() => { setMenu(!menu); show(null); }}>
            <span /><span />
          </button>
        </div>
        <i ref={progRef} className="hd-prog" aria-hidden="true" />
      </header>
      <div className={`scrim${megaOn ? ' is-on' : ''}`} onClick={() => show(null)} />
    </>
  );
};

export default Navbar;
