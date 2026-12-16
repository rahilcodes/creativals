import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CALENDLY_URL, mono } from './ui/primitives';

const SERVICE_COLS = [
  {
    head: 'Web & Storefront Engineering',
    items: [
      { slug: 'custom-websites', title: 'Custom Websites', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'shopify-development', title: 'Shopify Development', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'wordpress-development', title: 'WordPress Development' },
      { slug: 'landing-pages', title: 'Landing Pages' },
      { slug: 'ecommerce-development', title: 'E-Commerce Storefronts' },
      { slug: 'web-app-development', title: 'Web App Development' },
      { slug: 'ui-ux-design', title: 'UI / UX Interface Design' },
      { slug: 'hosting-server-ops', title: 'Speed, Security & Hosting' },
    ],
  },
  {
    head: 'SEO, AI Search & Paid Growth',
    items: [
      { slug: 'search-engine-optimization', title: 'Search Engine Optimization', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'technical-seo', title: 'Technical SEO & CWV', tag: ['NEW', 'indigo'] },
      { slug: 'ai-seo-geo', title: 'AI Search & GEO Optimization', tag: ['NEW', 'indigo'] },
      { slug: 'local-maps-gbp', title: 'Local Maps & GBP' },
      { slug: 'google-ads-ppc', title: 'Google Ads & PPC', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'paid-social-ads', title: 'Paid Social Ads' },
      { slug: 'conversion-optimization', title: 'Conversion Optimization (CRO)' },
      { slug: 'lead-generation-funnels', title: 'Lead Generation Funnels' },
    ],
  },
  {
    head: 'AI Automation, CRM & Brand',
    items: [
      { slug: 'workflow-automations', title: 'AI & Workflow Automations', tag: ['FLAGSHIP', 'yellow'] },
      { slug: 'ai-chatbots', title: 'AI Chatbots & Agents' },
      { slug: 'crm-management', title: 'CRM Management (HubSpot/Zoho)' },
      { slug: 'api-integrations', title: 'API & Webhook Integrations' },
      { slug: 'brand-identity', title: 'Brand Identity Systems' },
      { slug: 'direct-response-video', title: 'Direct Response Video' },
      { slug: 'email-marketing', title: 'Email Lifecycle Marketing' },
      { slug: 'copywriting-scripts', title: 'Copywriting & Scripts' },
    ],
  },
];

const RESULTS_LINKS = [
  { to: '/case-studies', title: 'Visual Portfolio & Case Studies', desc: 'Project transformations across core verticals' },
  { to: '/results#client-wall', title: 'Verified Client Directory', desc: 'Filter 190+ brands by country, sector & service' },
  { to: '/approach', title: 'Our Engineering Approach', desc: 'How we combine Web, Search, Ads & CRM' },
];

const MARKET_LINKS = [
  { to: '/in', title: 'India National Hub', desc: 'INR (₹) tiers · Pan-India + Hyderabad HQ' },
  { to: '/us', title: 'United States Desk', desc: 'USD ($) scopes · EST / PST daily overlap' },
  { to: '/ae', title: 'UAE & Dubai Hub', desc: 'AED / USD · GST hours & WhatsApp CRM' },
  { to: '/digital-marketing-agency-hyderabad', title: 'Hyderabad Headquarters', desc: 'Local agency hub (Kondapur 500084)' },
  { to: '/seo-company-hyderabad', title: 'SEO Company Hyderabad', desc: 'Regional Search & Map Pack leader' },
  { to: '/website-development-company-hyderabad', title: 'Web Dev Hyderabad', desc: 'React, WordPress & Shopify engineering' },
];

const ABOUT_COLS = [
  {
    head: 'Agency & Leadership',
    sub: 'Senior practitioners, zero handoff chaos.',
    items: [
      { to: '/about-us', title: 'About Creativals', desc: 'Story, mission & Kondapur HQ' },
      { to: '/approach', title: 'Methodology & SLAs', desc: 'How every sprint ships safely' },
      { to: '/join-us', title: 'Careers (Talent Desk)', desc: 'Engineering, SEO & creative roles' },
    ],
  },
  {
    head: 'Global Markets',
    sub: 'Localized desks across time zones.',
    items: MARKET_LINKS.slice(0, 4),
  },
  {
    head: 'Guides & Academy',
    sub: 'Playbooks behind our client work.',
    items: [
      { to: '/blog', title: 'Growth & Tech Blog', desc: 'SEO, Web & Pricing guides' },
      { to: 'https://learn.creativals.com/', title: 'Creativals Academy', desc: 'Training & learning portal', external: true },
      { to: '/contact#audit-form', title: 'Request Growth Audit', desc: 'Direct 2-step scope capture' },
    ],
  },
];

const INDUSTRY_PICKS = [
  { to: '/industries/saas-tech', title: 'B2B SaaS & Tech', desc: 'Marketing web rebuilds, SEO/GEO & HubSpot PLG.', tag: ['HIGH LTV', 'yellow'] },
  { to: '/industries/ecommerce-brands', title: 'E-commerce & D2C', desc: 'Fast Shopify stores, CRO & Meta/Shopping ROAS.', tag: ['SHOPIFY', 'indigo'] },
  { to: '/industries/healthcare', title: 'Healthcare & Clinics', desc: 'Maps dominance, procedure SEO & booking flows.' },
  { to: '/industries/schools-colleges', title: 'Schools & Colleges', desc: 'Admission funnels & multi-campus visibility.', tag: ['PROVEN', 'yellow'] },
  { to: '/industries/real-estate', title: 'Real Estate & Developers', desc: 'Property portals & buyer qualification.' },
  { to: '/industries/hotels-resorts', title: 'Hotels & Resorts', desc: 'Direct-booking engines cutting OTA fees.' },
];

const Navbar = () => {
  const [menu, setMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobSub, setMobSub] = useState(null);
  const [prevPath, setPrevPath] = useState(null);
  const closeT = useRef(null);
  const location = useLocation();

  const open = (name) => { clearTimeout(closeT.current); setMenu(name); };
  const closeSoon = () => { clearTimeout(closeT.current); closeT.current = setTimeout(() => setMenu(null), 200); };
  const closeNow = () => { clearTimeout(closeT.current); setMenu(null); };

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    if (menu !== null) setMenu(null);
    if (mobileOpen) setMobileOpen(false);
    if (mobSub !== null) setMobSub(null);
  }

  const isActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path));

  const navLink = (label, to, dropdown) => (
    <Link
      to={to}
      className={`cx-navlink${isActive(to) ? ' active' : ''}`}
      onMouseEnter={dropdown ? () => open(dropdown) : closeNow}
      aria-expanded={dropdown ? menu === dropdown : undefined}
      aria-haspopup={dropdown ? 'menu' : undefined}
    >
      {dropdown ? `${label} ` : label}{dropdown && <span className="chev">▼</span>}
    </Link>
  );

  return (
    <header className="cx-header" onMouseLeave={closeSoon}>
      <div className="cx-nav-inner">
        <Link to="/" className="cx-logo" onMouseEnter={closeNow}>
          Creativals<span style={{ color: '#FFD84D' }}>.</span>
        </Link>

        <nav className="cx-navlinks" aria-label="Main">
          {navLink('Services', '/services', 'services')}
          {navLink('Work', '/case-studies', 'results')}
          {navLink('Industries', '/industries', 'industries')}
          {navLink('Pricing', '/pricing')}
          {navLink('Markets & About', '/about-us', 'about')}
          {navLink('Contact', '/contact')}
        </nav>

        <Link to="/contact#audit-form" className="cx-btn cx-btn-sm cx-btn-yellow cx-nav-cta-desktop" onMouseEnter={closeNow}>
          Request Audit →
        </Link>

        <button type="button" className="cx-burger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ═══ SERVICES MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'services' ? ' is-open' : ''}`} onMouseEnter={() => open('services')} role="menu" aria-hidden={menu !== 'services'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #17151A', paddingBottom: 14, marginBottom: 24 }}>
            <span style={mono({ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase' })}>Core Revenue Capabilities</span>
            <Link to="/services" className="cx-mega-item" style={{ fontSize: 12, fontWeight: 700, color: '#4F46E5' }}>
              View Full 4-Pillar Services Hub →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 270px', gap: 34 }}>
            {SERVICE_COLS.map((col) => (
              <div key={col.head}>
                <div className="cx-mega-colhead">{col.head}</div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {col.items.map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`} className="cx-mega-item">
                      <span>{s.title}</span>
                      {s.tag && <span className={`cx-tag cx-tag-${s.tag[1]}`}>{s.tag[0]}</span>}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 16, padding: '22px' }}>
                <div style={mono({ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', color: '#FFD84D', marginBottom: 10 })}>FLAGSHIP COMBINATION</div>
                <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 8 }}>Web + SEO/GEO + CRM</div>
                <p style={{ margin: '0 0 16px', fontSize: 13.5, lineHeight: 1.55, color: 'rgba(244,242,236,.78)' }}>Sub-2s site builds wired straight into analytics, AI search readiness, and instant lead automation.</p>
                <Link to="/contact#audit-form" className="cx-btn cx-btn-sm cx-btn-yellow" style={{ display: 'block' }}>Scope Your Project →</Link>
              </div>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ display: 'block' }}>
                Book 30-Min Strategy Call →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ WORK / CASE STUDIES MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'results' ? ' is-open' : ''}`} onMouseEnter={() => open('results')} role="menu" aria-hidden={menu !== 'results'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 36 }}>
            <div>
              <div className="cx-mega-colhead">Portfolio &amp; Evidence</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {RESULTS_LINKS.map((l) => (
                  <Link key={l.title} to={l.to} className="cx-mega-block">
                    <span className="bt">{l.title}</span>
                    <span className="bd">{l.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div style={{ background: '#4F46E5', color: '#F4F2EC', borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={mono({ fontSize: 10.5, fontWeight: 700, color: '#FFD84D', marginBottom: 10 })}>FEATURED CASE FILE</div>
                <div style={{ fontWeight: 900, fontSize: 32, color: '#FFD84D', lineHeight: 1.05 }}>Glampinn Valley</div>
                <p style={{ margin: '10px 0 16px', fontSize: 14, lineHeight: 1.55, color: 'rgba(244,242,236,.88)' }}>Custom luxury hospitality website and direct availability booking funnel — live Creativals credit verified on glampinnvalley.com.</p>
              </div>
              <Link to="/case-studies/glampinn-valley" className="cx-btn cx-btn-sm cx-btn-yellow" style={{ display: 'block' }}>Open Case File →</Link>
            </div>
            <div>
              <div className="cx-mega-colhead">Regional Delivery Hubs</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {MARKET_LINKS.slice(0, 3).map((m) => (
                  <Link key={m.to} to={m.to} className="cx-mega-block">
                    <span className="bt">{m.title}</span>
                    <span className="bd">{m.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ INDUSTRIES MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'industries' ? ' is-open' : ''}`} onMouseEnter={() => open('industries')} role="menu" aria-hidden={menu !== 'industries'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
            {INDUSTRY_PICKS.map((ind) => (
              <Link key={ind.to} to={ind.to} className="cx-ind-pick">
                <span>
                  <span style={{ display: 'block', fontWeight: 800, fontSize: 16 }}>{ind.title}</span>
                  <span style={{ display: 'block', fontSize: 12.5, opacity: .7, marginTop: 2 }}>{ind.desc}</span>
                </span>
                {ind.tag && <span className={`cx-tag cx-tag-${ind.tag[1]}`}>{ind.tag[0]}</span>}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 18, textAlign: 'right' }}>
            <Link to="/industries" style={mono({ fontSize: 11.5, fontWeight: 700, color: '#4F46E5', textDecoration: 'underline' })}>
              Explore All 9 Industry Playbooks →
            </Link>
          </div>
        </div>
      </div>

      {/* ═══ MARKETS & ABOUT MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'about' ? ' is-open' : ''}`} onMouseEnter={() => open('about')} role="menu" aria-hidden={menu !== 'about'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 36 }}>
            {ABOUT_COLS.map((col) => (
              <div key={col.head}>
                <div className="cx-mega-colhead">{col.head}</div>
                <div style={{ fontSize: 12.5, opacity: .72, marginBottom: 14 }}>{col.sub}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {col.items.map((l) =>
                    l.external ? (
                      <a key={l.title} href={l.to} target="_blank" rel="noreferrer" className="cx-mega-block">
                        <span className="bt">{`${l.title} ↗`}</span>
                        <span className="bd">{l.desc}</span>
                      </a>
                    ) : (
                      <Link key={l.to + l.title} to={l.to} className="cx-mega-block">
                        <span className="bt">{l.title}</span>
                        <span className="bd">{l.desc}</span>
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ MOBILE DRAWER ═══ */}
      {mobileOpen && (
        <div className="cx-mobile-menu">
          <div style={{ padding: '14px 20px 26px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <button type="button" className="cx-mob-link" onClick={() => setMobSub(mobSub === 'services' ? null : 'services')}>
              Services <span className={`cx-mob-chev${mobSub === 'services' ? ' open' : ''}`}>▼</span>
            </button>
            {mobSub === 'services' && (
              <div className="cx-mob-panel">
                <Link to="/services" className="cx-mob-sublink" style={{ color: '#4F46E5', fontWeight: 800 }}>All Services Hub →</Link>
                {SERVICE_COLS.flatMap((c) => c.items.slice(0, 4)).map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="cx-mob-sublink">{s.title}</Link>
                ))}
              </div>
            )}

            <Link to="/case-studies" className="cx-mob-link">Case Studies &amp; Work</Link>
            <Link to="/industries" className="cx-mob-link">Industries</Link>
            <Link to="/pricing" className="cx-mob-link">Pricing &amp; Scopes</Link>

            <button type="button" className="cx-mob-link" onClick={() => setMobSub(mobSub === 'markets' ? null : 'markets')}>
              Global Markets <span className={`cx-mob-chev${mobSub === 'markets' ? ' open' : ''}`}>▼</span>
            </button>
            {mobSub === 'markets' && (
              <div className="cx-mob-panel">
                {MARKET_LINKS.map((m) => (
                  <Link key={m.to} to={m.to} className="cx-mob-sublink">{m.title}</Link>
                ))}
              </div>
            )}

            <Link to="/about-us" className="cx-mob-link">About Creativals</Link>
            <Link to="/blog" className="cx-mob-link">Blog &amp; Insights</Link>
            <Link to="/contact" className="cx-mob-link" style={{ borderBottom: 'none' }}>Contact</Link>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              <Link to="/contact#audit-form" className="cx-btn cx-btn-yellow" style={{ width: '100%', boxSizing: 'border-box' }}>
                Request Free Growth Audit →
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-ink" style={{ width: '100%', boxSizing: 'border-box' }}>
                Book 30-Min Strategy Call
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
