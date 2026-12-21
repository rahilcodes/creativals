import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CALENDLY_URL, mono } from './ui/primitives';
import { AGENCY_CATEGORIES } from '../data/serviceCatalog';
import { PROOF_FACTS } from '../config/organization';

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
  {
    head: 'All 5 Country Hubs',
    sub: 'Localized markets & delivery desks.',
    items: MARKET_LINKS,
  },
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
  { to: '/industries/saas-tech', title: 'B2B SaaS & Tech', desc: 'Websites, BOFU SEO/GEO & CRM automation.', tag: ['HIGH LTV', 'yellow'] },
  { to: '/industries/ecommerce-brands', title: 'E-Commerce & D2C', desc: 'Fast Shopify stores, CRO, SEO & Paid Social ROAS.', tag: ['SHOPIFY', 'indigo'] },
  { to: '/industries/healthcare', title: 'Healthcare & Clinics', desc: 'Google Maps dominance, medical SEO & booking UX.' },
  { to: '/industries/schools-colleges', title: 'Schools & Colleges', desc: 'Multi-campus portals, admission Ads & CRM lead routing.', tag: ['PROVEN', 'yellow'] },
  { to: '/industries/real-estate', title: 'Real Estate & Developers', desc: 'Property microsites, search intent & WhatsApp scheduling.' },
  { to: '/industries/hotels-resorts', title: 'Hotels & Resorts', desc: 'Brand positioning, local search & direct booking engines.' },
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
    <header className="cx-header" data-surface="dark" onMouseLeave={closeSoon}>
      <div className="cx-nav-inner">
        <Link to="/" className="cx-logo" onMouseEnter={closeNow}>
          Creativals<span style={{ color: '#FFD84D' }}>.</span>
        </Link>

        <nav className="cx-navlinks" aria-label="Main">
          {navLink('Home', '/')}
          {navLink('Services', '/services', 'services')}
          {navLink('Our Work', '/case-studies', 'work')}
          {navLink('Industries', '/industries', 'industries')}
          {navLink('Pricing', '/pricing')}
          {navLink('About Us', '/about-us', 'about')}
          {navLink('Contact', '/contact')}
        </nav>

        <Link to="/contact#audit-form" className="cx-btn cx-btn-sm cx-btn-yellow cx-nav-cta-desktop" onMouseEnter={closeNow}>
          Request Audit →
        </Link>

        <button type="button" className="cx-burger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ═══ SERVICES 5-CATEGORY MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'services' ? ' is-open' : ''}`} onMouseEnter={() => open('services')} role="menu" aria-hidden={menu !== 'services'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #17151A', paddingBottom: 14, marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
            <span style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase' })}>
              {`5 Core Growth Categories · ${PROOF_FACTS.serviceCount} Integrated Capabilities`}
            </span>
            <Link to="/services" className="cx-mega-item" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--indigo)' }}>
              {`View All ${PROOF_FACTS.serviceCount} Services →`}
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 22 }}>
            {AGENCY_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <div className="cx-mega-colhead" style={{ fontSize: 11, marginBottom: 10 }}>{`${cat.num} · ${cat.shortTitle}`}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {cat.services.slice(0, 6).map((s) => (
                    <Link key={s.slug} to={`/services/${s.slug}`} className="cx-mega-item" style={{ fontSize: 13.5, padding: '6px 8px' }}>
                      <span>{s.title}</span>
                    </Link>
                  ))}
                  <Link to={`/services#${cat.id}`} style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)', marginTop: 6, textDecoration: 'underline' })}>
                    {`All ${cat.shortTitle} →`}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ OUR WORK MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'work' ? ' is-open' : ''}`} onMouseEnter={() => open('work')} role="menu" aria-hidden={menu !== 'work'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.1fr .95fr', gap: 34 }}>
            <div>
              <div className="cx-mega-colhead">Multi-Service Portfolio</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {WORK_MENU_CATEGORIES.slice(0, 4).map((l) => (
                  <Link key={l.title} to={l.to} className="cx-mega-block">
                    <span className="bt">{l.title}</span>
                    <span className="bd">{l.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="cx-mega-colhead">Directories &amp; Verified Sites</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {WORK_MENU_CATEGORIES.slice(4).map((l) => (
                  <Link key={l.title} to={l.to} className="cx-mega-block">
                    <span className="bt">{l.title}</span>
                    <span className="bd">{l.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--indigo)', color: '#F4F2EC', borderRadius: 10, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }} data-surface="dark">
              <div>
                <div style={mono({ fontSize: 11, fontWeight: 700, color: '#FFD84D', marginBottom: 10 })}>FEATURED CASE STUDY</div>
                <div style={{ fontWeight: 900, fontSize: 28, color: '#FFD84D', lineHeight: 1.08 }}>Glampinn Valley</div>
                <p style={{ margin: '10px 0 18px', fontSize: 14, lineHeight: 1.55, color: 'rgba(244,242,236,.92)' }}>
                  Custom hospitality design, brand positioning, and direct-booking availability experience — live verified build.
                </p>
              </div>
              <Link to="/case-studies/glampinn-valley" className="cx-btn cx-btn-sm cx-btn-yellow" style={{ display: 'block' }}>
                Explore Case File →
              </Link>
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
                  <span style={{ display: 'block', fontSize: 13, color: 'rgba(23,21,26,.76)', marginTop: 3 }}>{ind.desc}</span>
                </span>
                {ind.tag && <span className={`cx-tag cx-tag-${ind.tag[1]}`}>{ind.tag[0]}</span>}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 18, textAlign: 'right' }}>
            <Link to="/industries" style={mono({ fontSize: 12, fontWeight: 700, color: 'var(--indigo)', textDecoration: 'underline' })}>
              {`Explore All ${PROOF_FACTS.industriesCount} Industry Playbooks →`}
            </Link>
          </div>
        </div>
      </div>

      {/* ═══ ABOUT & MARKETS MEGA PANEL ═══ */}
      <div className={`cx-mega cx-hide-md${menu === 'about' ? ' is-open' : ''}`} onMouseEnter={() => open('about')} role="menu" aria-hidden={menu !== 'about'}>
        <div className="cx-mega-pad">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 36 }}>
            {ABOUT_COLS.map((col) => (
              <div key={col.head}>
                <div className="cx-mega-colhead">{col.head}</div>
                <div style={{ fontSize: 13, color: 'rgba(23,21,26,.76)', marginBottom: 14 }}>{col.sub}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {col.items.map((l) => (
                    <Link key={l.to + l.title} to={l.to} className="cx-mega-block">
                      <span className="bt">{l.title}</span>
                      <span className="bd">{l.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ MOBILE DRAWER (P0 CTA contrast fixed + 5 service categories + all 5 country hubs) ═══ */}
      {mobileOpen && (
        <div className="cx-mobile-menu">
          <div style={{ padding: '14px 20px 26px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Link to="/" className="cx-mob-link">Home</Link>

            <button type="button" className="cx-mob-link" onClick={() => setMobSub(mobSub === 'services' ? null : 'services')}>
              Services <span className={`cx-mob-chev${mobSub === 'services' ? ' open' : ''}`}>▼</span>
            </button>
            {mobSub === 'services' && (
              <div className="cx-mob-panel">
                <Link to="/services" className="cx-mob-sublink" style={{ color: 'var(--indigo)', fontWeight: 800 }}>
                  {`Explore All ${PROOF_FACTS.serviceCount} Services →`}
                </Link>
                {AGENCY_CATEGORIES.map((cat) => (
                  <Link key={cat.id} to={`/services#${cat.id}`} className="cx-mob-sublink">
                    {`${cat.num} · ${cat.title}`}
                  </Link>
                ))}
              </div>
            )}

            <button type="button" className="cx-mob-link" onClick={() => setMobSub(mobSub === 'work' ? null : 'work')}>
              Our Work <span className={`cx-mob-chev${mobSub === 'work' ? ' open' : ''}`}>▼</span>
            </button>
            {mobSub === 'work' && (
              <div className="cx-mob-panel">
                <Link to="/case-studies" className="cx-mob-sublink" style={{ color: 'var(--indigo)', fontWeight: 800 }}>Multi-Service Portfolio →</Link>
                <Link to="/clients" className="cx-mob-sublink">{`Verified Client Websites (${PROOF_FACTS.verifiedClientProfiles})`}</Link>
                <Link to="/results" className="cx-mob-sublink">{`Client Directory (${PROOF_FACTS.brandsServed})`}</Link>
              </div>
            )}

            <Link to="/industries" className="cx-mob-link">Industries</Link>
            <Link to="/pricing" className="cx-mob-link">Pricing</Link>

            <button type="button" className="cx-mob-link" onClick={() => setMobSub(mobSub === 'markets' ? null : 'markets')}>
              About &amp; Global Markets <span className={`cx-mob-chev${mobSub === 'markets' ? ' open' : ''}`}>▼</span>
            </button>
            {mobSub === 'markets' && (
              <div className="cx-mob-panel">
                <Link to="/about-us" className="cx-mob-sublink" style={{ color: 'var(--indigo)', fontWeight: 800 }}>About Creativals</Link>
                <Link to="/approach" className="cx-mob-sublink">Our Methodology &amp; Process</Link>
                <Link to="/blog" className="cx-mob-sublink">Blog &amp; Guides</Link>
                {MARKET_LINKS.map((m) => (
                  <Link key={m.to} to={m.to} className="cx-mob-sublink">{m.title}</Link>
                ))}
              </div>
            )}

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
