import React from 'react';
import { Link } from 'react-router-dom';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';
import { PROOF_FACTS } from '../../config/organization';

const PRIORITY_INDUSTRIES = [
  {
    slug: 'saas-tech',
    title: 'B2B SaaS & Tech',
    badge: 'GLOBAL HIGH LTV',
    thumb: '/work/ansera-desktop.webp',
    proofLabel: 'Ansera AI · Learniz',
    body: 'Custom marketing sites, technical SEO/GEO for AI Overviews, PLG demo CRO, and HubSpot pipeline automation.',
  },
  {
    slug: 'ecommerce-brands',
    title: 'E-Commerce & D2C',
    badge: 'SHOPIFY · CRO · ROAS',
    thumb: '/work/lady-fauzia-desktop.webp',
    proofLabel: 'Lady Fauzia Co. · Motoysss',
    body: 'Sub-2s Shopify/Woo storefronts, PDP checkout optimization, Shopping funnels, and automated retention flows.',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare & Clinics',
    badge: 'PATIENT BOOKING SYSTEMS',
    thumb: '/work/dr-keertis-dental-desktop.webp',
    proofLabel: "Dr. Keerti's Dental · Embun Teratai",
    body: 'Privacy-aware clinic sites, local Map Pack dominance, specialty SEO pages, and WhatsApp patient scheduling.',
  },
  {
    slug: 'schools-colleges',
    title: 'Schools, Colleges & EdTech',
    badge: 'ADMISSION PORTALS',
    thumb: '/work/cmr-group-desktop.webp',
    proofLabel: 'CMR Group · Saadhya Global',
    body: 'High-concurrency campus portals, parent search visibility, and automated counselor admissions workflows.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Developers',
    badge: 'HIGH-INTENT QUALIFICATION',
    thumb: '/work/nexhouz-desktop.webp',
    proofLabel: 'NexHouz · Gore-Rabell USA',
    body: 'Project microsites, MLS portals, buyer search campaigns, and instant WhatsApp qualification across India & global corridors.',
  },
  {
    slug: 'hotels-resorts',
    title: 'Hotels & Resorts',
    badge: 'DIRECT BOOKING ENGINE',
    thumb: '/work/glampinn-valley-desktop.webp',
    proofLabel: 'Glampinn Valley · Decent Lodge',
    body: 'Reduce OTA commission leakage with direct-booking hospitality UX, local search authority, and booking funnels.',
  },
];

const MORE_VERTICALS = [
  { to: '/industries/restaurants', label: 'Restaurants & Cafes' },
  { to: '/industries/b2b-enterprise', label: 'B2B & Enterprise' },
  { to: '/industries/fitness', label: 'Fitness & Wellness' },
  { to: '/industries', label: `View All ${PROOF_FACTS.industriesCount} Industry Playbooks` },
];

const IndustriesGrid = () => (
  <section id="industries" className="sec nx">
    <div className="wrap">
      <Rv as="div" className="sec-head">
        <SecLabel n="05">Industries we serve</SecLabel>
        <h2 className="h2">Engineered around<br /><span className="dim">high-intent verticals<Dot /></span></h2>
        <div className="sec-side">
          <Link className="btn btn-line" to="/industries">{`Explore All ${PROOF_FACTS.industriesCount} Industry Playbooks `}<Arr /></Link>
        </div>
      </Rv>

      <div className="inds">
        {PRIORITY_INDUSTRIES.map((ind) => (
          <Rv as={Link} key={ind.slug} className="ind" to={`/industries/${ind.slug}`}>
            <span className="ind-img">
              <img
                src={ind.thumb}
                srcSet={ind.thumb.endsWith('-desktop.webp') ? `${ind.thumb.replace('-desktop.webp', '-desktop-sm.webp')} 640w, ${ind.thumb} 1280w` : undefined}
                sizes="(max-width: 720px) 92vw, (max-width: 1100px) 46vw, 420px"
                alt={`${ind.title} verified project preview: ${ind.proofLabel}`}
                width={480}
                height={270}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="ind-c">{ind.proofLabel}</span>
            <span className="ind-t">{ind.title}<Arr /></span>
            <p>{ind.body}</p>
            <span className="ind-tag">{ind.badge}</span>
          </Rv>
        ))}
      </div>

      {/* Sibling vertical links so every industry page is linked from the homepage */}
      <Rv className="more">
        <span className="more-l">More Verticals:</span>
        {MORE_VERTICALS.map((mv) => (
          <Link key={mv.to} to={mv.to} className={mv.to === '/industries' ? 'is-all' : undefined}>{mv.label}<Arr /></Link>
        ))}
      </Rv>
    </div>
  </section>
);

export default IndustriesGrid;
