import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { WA_INDIA } from '../ui/primitives';
import { Arr, Dot, Rv, SecLabel, SwipeBar } from '../ui/ds';
import { PROOF_FACTS } from '../../config/organization';

const LEADERS = [
  { name: 'Mohammed Rahil Azeez', role: 'Founder & CEO', focus: 'Growth Strategy & Client Accounts', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
  { name: 'Mohammed Rian Azeez', role: 'Head of Engineering', focus: 'React, WordPress & Speed Ops', img: '/rian.webp', to: '/mohammed-rian-azeez' },
  { name: 'Syed Ahmed', role: 'Head of Growth', focus: 'SEO, GEO & Paid Funnels', img: '/ahmed.webp', to: '/syed-ahmed' },
  { name: 'Mohammed Farhan Azeez', role: 'Creative Director', focus: 'Brand Systems & UI/UX', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
  { name: 'Syed Ahmed Ali Shadab', role: 'Chief Marketing Officer', focus: 'Direct Response & Retention', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
];

const BENCHMARK_ROWS = [
  ['How strategy is built', 'Disconnected ad & web vendors', 'Unified Web, SEO, Paid Ads, Brand & AI system'],
  ['Website & speed foundation', 'Slow page-builder templates', 'Custom React, Gutenberg WP & Shopify builds'],
  ['Measurement & reporting', 'Vanity impressions & clicks', 'GA4 Key Events, CRM tracking & clear milestone logs'],
  ['Client protections', '6–12 month contract lock-ins', 'Month-to-month post-onboarding · Day-1 asset ownership'],
];

const LeadershipTrustBand = () => {
  const teamRef = useRef(null);

  /* Touch screens have no hover: portraits turn to colour as they come into view. */
  useEffect(() => {
    const row = teamRef.current;
    if (!row || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    row.querySelectorAll('.person').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="difference" className="sec sec-tint nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="06">Why Creativals &amp; senior team</SecLabel>
          <h2 className="h2">Senior specialists do the work.<br /><span className="dim">You own every asset from Day 1<Dot /></span></h2>
          <div className="sec-side">
            <p className="lede">Partner directly with Creativals&apos; senior engineering, SEO, paid media, creative, and CRM leaders in Hyderabad, zero junior handoffs across India or overseas engagements.</p>
            <Link className="btn btn-line" to="/about-us">About Kondapur HQ &amp; Team <Arr /></Link>
          </div>
        </Rv>

        <div className="team" ref={teamRef}>
          {LEADERS.map((l) => (
            <Link className="person" key={l.to} to={l.to}>
              <span className="person-img">
                <img src={l.img} alt={`${l.name}, ${l.role} at Creativals`} width={60} height={60} loading="lazy" decoding="async" />
              </span>
              <span className="person-n">{l.name}</span>
              <span className="person-r">{l.role}</span>
              <span className="person-f">{l.focus}</span>
            </Link>
          ))}
        </div>
        <SwipeBar rowRef={teamRef} />

        <Rv className="cmp" role="table" aria-label="Typical vendor compared with the Creativals standard">
          <div className="cmp-row cmp-head" role="row">
            <div role="columnheader">Agency Standard</div>
            <div role="columnheader">Typical Vendor</div>
            <div role="columnheader" className="cmp-us">Creativals Standard</div>
          </div>
          {BENCHMARK_ROWS.map(([label, them, us]) => (
            <div className="cmp-row" role="row" key={label}>
              <div role="rowheader" className="cmp-a">{label}</div>
              <div role="cell" className="cmp-b" data-col="Typical Vendor">{them}</div>
              <div role="cell" className="cmp-us" data-col="Creativals Standard">{us}</div>
            </div>
          ))}
        </Rv>

        <Rv className="own">
          <p>{`100% ownership of your code, domains, GA4, ad accounts & CRM data · ${PROOF_FACTS.replySla}.`}</p>
          <a className="btn btn-ink" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="difference_sla">Request Free Audit <Arr /></a>
        </Rv>
      </div>
    </section>
  );
};

export default LeadershipTrustBand;
