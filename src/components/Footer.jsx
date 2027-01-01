import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { WA_INDIA, WA_USA } from './ui/primitives';
import { Arr } from './ui/ds';
import { ORG, FULL_ADDRESS, MAPS_DIRECTIONS_URL, PROOF_FACTS } from '../config/organization';

const HUBS = [
  { cc: 'IN', to: '/in' }, { cc: 'US', to: '/us' }, { cc: 'UK', to: '/uk' }, { cc: 'CA', to: '/ca' }, { cc: 'AE', to: '/ae' },
  { cc: 'AU', to: '/au' }, { cc: 'MY', to: '/my' }, { cc: 'GY', to: '/gy' }, { cc: 'FL', to: '/fl' }, { cc: 'ALL →', to: '/locations' },
];

const SERVICE_LINKS = [
  { to: '/services/search-engine-optimization', label: 'SEO & Organic Growth' },
  { to: '/services/technical-seo', label: 'Technical SEO & AI Search' },
  { to: '/services/google-ads-ppc', label: 'Google Ads & Paid Social' },
  { to: '/services/custom-websites', label: 'Custom Web Development' },
  { to: '/services/wordpress-development', label: 'WordPress Development' },
  { to: '/services/shopify-development', label: 'Shopify & E-Commerce' },
  { to: '/services/brand-identity', label: 'Branding & Creative Design' },
  { to: '/services/workflow-automations', label: 'AI & CRM Automation' },
  { to: '/services/website-maintenance', label: 'Website Maintenance & Care' },
  { to: '/services/hosting-server-ops', label: 'Hosting & Server Ops' },
  { to: '/digital-marketing-agency-hyderabad', label: 'Digital Marketing Hyderabad' },
  { to: '/seo-company-hyderabad', label: 'SEO Company Hyderabad' },
  { to: '/website-development-company-hyderabad', label: 'Web Development Hyderabad' },
  { to: '/services', label: `All ${PROOF_FACTS.serviceCount} services →` },
];

const COMPANY_LINKS = [
  { to: '/about-us', label: 'About Us' },
  { to: '/approach', label: 'Our Approach' },
  { to: '/blog', label: 'Blog & Insights' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/clients', label: 'Verified Clients' },
  { to: '/industries/healthcare', label: 'Healthcare Marketing' },
  { to: '/industries/real-estate', label: 'Real Estate Marketing' },
  { to: '/industries/schools-colleges', label: 'Education Marketing' },
  { to: '/industries/ecommerce-brands', label: 'E-commerce Growth' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/join-us', label: 'Careers' },
];

const TOOL_LINKS = [
  { label: 'Client Results', to: '/results' },
  { label: 'India Growth Hub', to: '/digital-marketing-agency-india' },
  { label: 'Ecommerce Hyderabad', to: '/ecommerce-development-hyderabad' },
  { label: 'Web Apps Hyderabad', to: '/web-application-development-hyderabad' },
  { label: 'UI/UX Design Hyderabad', to: '/ui-ux-design-agency-hyderabad' },
  { label: 'Google Ads Hyderabad', to: '/google-ads-agency-hyderabad' },
  { label: 'Website Cost Hyderabad', to: '/website-development-cost-hyderabad' },
  { label: 'Branding Hyderabad', to: '/branding-agency-hyderabad' },
  { label: 'Social Media Hyderabad', to: '/social-media-marketing-agency-hyderabad' },
  { label: 'Graphic Design Studio', to: '/graphic-design-agency-hyderabad' },
  { label: 'Small Business Marketing', to: '/digital-marketing-agency-for-small-businesses' },
  { label: 'Franchise SEO Audit', to: '/franchise-seo-audit' },
  { label: 'Google Ads Management', to: '/google-ads-management' },
  { label: 'Enterprise SEO Audit', to: '/enterprise-seo-audit' },
  { label: 'Page Experience Guide', to: '/google-page-experience-guide' },
  { label: 'Franchise Marketing Guide', to: '/franchise-marketing-guide' },
  { label: 'RFP Templates', to: '/request-for-proposal-rfp-templates' },
  { label: 'Ad ROI Calculator', to: '/tools/ad-budget-roi-calculator' },
  { label: 'SEO ROI Calculator', to: '/tools/seo-roi-calculator' },
  { label: 'All Free Tools', to: '/tools' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Guides', to: '/guides' },
  { label: 'Comparisons', to: '/compare' },
  { label: 'Playbooks', to: '/playbooks' },
  { label: 'Glossary', to: '/glossary' },
];

const socialLabel = (url) => (
  url.includes('instagram') ? 'Instagram'
    : url.includes('linkedin') ? 'LinkedIn'
    : url.includes('facebook') ? 'Facebook'
    : url.includes('youtube') ? 'YouTube'
    : url.includes('twitter') || url.includes('x.com') ? 'X'
    : url.includes('goodfirms') ? 'GoodFirms'
    : url.includes('themanifest') ? 'The Manifest'
    : url.includes('designrush') ? 'DesignRush'
    : 'Social'
);

/* Heading of a link list. On phones it becomes a button that folds the list
   open and shut; on wider screens it is a plain heading. */
const FoldHead = ({ phone, open, onToggle, children }) => (
  phone
    ? <button type="button" className="fcol-h" aria-expanded={open} onClick={onToggle}>{children}</button>
    : <p className="fcol-h">{children}</p>
);

const Footer = () => {
  /* On phones the three long link lists fold behind their headings. The links
     are always in the page; the first render is the unfolded desktop markup. */
  const [phone, setPhone] = useState(false);
  const [openFold, setOpenFold] = useState(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 720px)');
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const fold = (id) => ({
    className: phone ? `fold${openFold === id ? ' is-open' : ''}` : '',
    head: { phone, open: openFold === id, onToggle: () => setOpenFold(openFold === id ? null : id) },
  });
  const svc = fold('svc');
  const co = fold('co');
  const tools = fold('tools');

  return (
    <footer className="ft nx">
      <div className="wrap">
        <p className="ft-tick" aria-hidden="true">
          <span>Stop scrolling. Start scaling.</span><span>→</span>
          <span>Your competitors already called us.</span><span>→</span>
          <span>Okay, not all of them. Yet.</span><span>→</span>
        </p>

        <div className="ft-top">
          <div>
            <p className="ft-big">Let's make your<br />competitors <span className="accent">nervous.</span></p>
            <div className="ft-act">
              <a className="btn btn-paper" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="footer_top">WhatsApp us <Arr /></a>
              <span className="fine"><span className="ft-ok" aria-hidden="true" />Systems online · leads flowing</span>
            </div>
          </div>
          <div className="ft-hubs">
            <p className="fine">1 HQ · Global Delivery Across Time Zones</p>
            <div className="ft-cc">
              {HUBS.map((m) => <Link key={m.cc} to={m.to}>{m.cc}</Link>)}
            </div>
            <p className="fine">HYD HQ · 9 MARKET HUBS + 69 LOCATIONS LIVE</p>
          </div>
        </div>

        <div className="ft-cols">
          <div className="fcol fcol-pitch">
            <p className="fcol-h">The honest pitch</p>
            <p className="ft-pitch">
              We build systems that scale businesses, not just run ads. Strategy, tech, and creative, unified.
              Yes, we built this website too. <span className="accent">Notice how you're still reading?</span>
            </p>
            <p className="fine">{`${PROOF_FACTS.brandsServed} brands served · ${PROOF_FACTS.countriesServedCount} countries · Est. ${PROOF_FACTS.foundingYear}`}</p>
            <Link className="ft-led" to="/mohammed-rahil-azeez">Led by Mohammed Rahil Azeez →</Link>
            {ORG.sameAs?.length > 0 && (
              <div className="ft-soc">
                {ORG.sameAs.map((url) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer">{socialLabel(url)}</a>
                ))}
                <a href="https://learn.creativals.com/" target="_blank" rel="noreferrer">Creativals Academy ↗</a>
              </div>
            )}
          </div>

          <div className={`fcol ${svc.className}`.trim()}>
            <FoldHead {...svc.head}>Services &amp; Locations</FoldHead>
            <ul>{SERVICE_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>

          <div className={`fcol ${co.className}`.trim()}>
            <FoldHead {...co.head}>Company &amp; Industries</FoldHead>
            <ul>{COMPANY_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>

          <div className="fcol fcol-contact">
            <p className="fcol-h">Get in touch</p>
            <p className="fine">INDIA DESK (CALL / WHATSAPP)</p>
            <p className="ft-num">
              <a href="tel:+917997001700">+91 799 700 1700</a>
              <a className="ft-wa" href={WA_INDIA} target="_blank" rel="noreferrer" aria-label="WhatsApp the India desk">WA</a>
            </p>
            <p className="fine">USA DESK (CALL / WHATSAPP)</p>
            <p className="ft-num">
              <a href="tel:+16286284743">+1 628 628 4743</a>
              <a className="ft-wa" href={WA_USA} target="_blank" rel="noreferrer" aria-label="WhatsApp the USA desk">WA</a>
            </p>
            <p className="fine">EMAIL</p>
            <p className="ft-num"><a href="mailto:hello@creativals.com">hello@creativals.com</a></p>
            <p className="fine">HQ · HYDERABAD</p>
            {/* Visible NAP: address text comes from the central org config only. */}
            <address>{`${ORG.name}, ${FULL_ADDRESS}`}</address>
            <a className="ft-led" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer">GET DIRECTIONS →</a>
          </div>
        </div>

        <div className={`ft-tools ${tools.className}`.trim()}>
          <FoldHead {...tools.head}>Growth Hubs, Audits &amp; Free Tools</FoldHead>
          <ul>{TOOL_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>

        <p className="ft-word" aria-hidden="true">Creativals<span>.</span></p>

        <div className="ft-bot">
          <span>© 2026 CREATIVALS · PERFORMANCE-DRIVEN DIGITAL GROWTH</span>
          <span className="ft-legal">
            <Link to="/privacy-policy">PRIVACY</Link>
            <Link to="/terms-of-service">TERMS</Link>
            <Link to="/contact">SUPPORT</Link>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>BACK TO TOP ↑</a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
