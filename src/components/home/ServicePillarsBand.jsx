import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arr, Dot, Frame, frameAlts, Rv, SecLabel } from '../ui/ds';
import { AGENCY_CATEGORIES } from '../../data/serviceCatalog';
import { PROOF_FACTS } from '../../config/organization';

const PRIORITY_HIGHLIGHTS = [
  { slug: 'custom-websites', cat: 'Web & E-Commerce', title: 'Custom Websites & Maintenance', desc: 'Fast business sites, custom WordPress, and web apps built for mobile conversion and Day-1 code ownership.', anchor: 'Scoped projects · India plans from ₹25,000/mo' },
  { slug: 'search-engine-optimization', cat: 'SEO & Organic', title: 'Technical, Local & AI Search (GEO)', desc: 'Core Web Vitals hygiene, Google Business Profile visibility, international hubs, and AI search citation readiness.', anchor: 'Weekly execution & GSC tracking' },
  { slug: 'google-ads-ppc', cat: 'Paid Marketing', title: 'Google Ads, Meta Ads & CRO', desc: 'High-intent campaigns paired with dedicated message-matched landing pages and conversion tracking.', anchor: 'Ad spend direct to your account' },
  { slug: 'shopify-development', cat: 'E-Commerce', title: 'Shopify & WooCommerce Stores', desc: 'Clean storefront engineering, mobile PDP checkout optimisation, and email/WhatsApp cart recovery.', anchor: 'Multi-currency INR/USD/GBP/AED ready' },
  { slug: 'brand-identity', cat: 'Branding & Creative', title: 'Brand Identity, Design & Video', desc: 'Cohesive logos, Figma UI/UX systems, social ad creatives, product photography, and packaging design.', anchor: 'Complete source & vector files' },
  { slug: 'workflow-automations', cat: 'AI & Systems', title: 'WhatsApp, CRM & n8n Automation', desc: 'Instant auto-qualification over WhatsApp API connected into HubSpot, Zoho, or GoHighLevel pipelines.', anchor: '24/7 response workflow setup' },
];

const ServicePillarsBand = () => {
  const [activeId, setActiveId] = useState(AGENCY_CATEGORIES[0].id);
  const active = AGENCY_CATEGORIES.find((c) => c.id === activeId) || AGENCY_CATEGORIES[0];

  return (
    <section id="services" className="sec nx">
      <div className="wrap">
        <Rv as="div" className="sec-head">
          <SecLabel n="02">Full-service capabilities</SecLabel>
          <h2 className="h2">Five core disciplines.<br /><span className="dim">One connected growth system<Dot /></span></h2>
          <div className="sec-side">
            <p className="lede">Every website, search strategy, advertising campaign, brand system, and automation pipeline reinforces the others, eliminating handoff gaps across vendors.</p>
            <Link className="btn btn-line" to="/services">{`Explore All ${PROOF_FACTS.serviceCount} Services`}<Arr /></Link>
          </div>
        </Rv>

        <Rv className="disc">
          <div className="disc-list">
            {AGENCY_CATEGORIES.map((c) => {
              const on = c.id === activeId;
              return (
                <button key={c.id} type="button" className={`disc-row${on ? ' is-on' : ''}`} aria-expanded={on} onClick={() => setActiveId(c.id)}>
                  <span className="disc-n">{c.num}</span><span className="vh"> · </span>
                  <span className="disc-t">{c.title}</span>
                  <span className="disc-m">{`${c.services.length} Services`}</span>
                  <span className="disc-a" aria-hidden="true">→</span>
                </button>
              );
            })}
          </div>

          <div className="disc-panel" key={active.id}>
            <p className="disc-k">{`${active.num} · ${active.title}`}</p>
            <p className="disc-sum">{active.summary}</p>
            <div className="disc-shots">
              {active.showcase.map((sc) => (
                <Frame key={sc.slug} url={sc.domain} verified={sc.creditVerified} desk={sc.desktopImg} mob={sc.mobileImg} eager {...frameAlts(sc.client, sc.industry)} />
              ))}
            </div>
            <div className="disc-links">
              {active.services.slice(0, 5).map((srv) => (
                <Link key={srv.slug} to={`/services/${srv.slug}`}>{srv.title}<Arr /></Link>
              ))}
              <Link className="is-all" to={`/services#${active.id}`}>All Category Services <Arr /></Link>
            </div>
          </div>
        </Rv>

        <Rv className="caps">
          <div className="caps-head">
            <h3 className="h3">Priority Commercial Capabilities &amp; Transparent Starting Anchors</h3>
            <Link className="tlink" to="/pricing">Compare Engagement Tiers <Arr /></Link>
          </div>
          <div className="caps-grid">
            {PRIORITY_HIGHLIGHTS.map((h) => (
              <Link key={h.slug} className="cap" to={`/services/${h.slug}`}>
                <span className="cap-k">{h.cat}</span>
                <span className="cap-t">{h.title}</span>
                <p>{h.desc}</p>
                <span className="cap-a">{h.anchor}<Arr /></span>
              </Link>
            ))}
          </div>
          <div className="more">
            <Link to="/branding-agency-hyderabad">Branding Agency Hyderabad <Arr /></Link>
            <Link to="/social-media-marketing-agency-hyderabad">Social Media Marketing Hyderabad <Arr /></Link>
            <Link to="/graphic-design-agency-hyderabad">Graphic Design Agency Hyderabad <Arr /></Link>
            <Link to="/digital-marketing-agency-for-small-businesses">Small Business Digital Marketing <Arr /></Link>
            <Link to="/services/website-maintenance">Website Maintenance &amp; Care <Arr /></Link>
          </div>
        </Rv>
      </div>
    </section>
  );
};

export default ServicePillarsBand;
