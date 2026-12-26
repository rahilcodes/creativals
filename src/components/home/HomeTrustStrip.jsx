import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PROOF_FACTS, ORG } from '../../config/organization';
import DirectoryTrustBadges from '../ui/DirectoryTrustBadges';
import { Arr, isCalm } from '../ui/ds';

const CLIENT_PROOF_NAMES = [
  { name: 'Glampinn Valley', to: '/case-studies/glampinn-valley', scope: 'Web + Booking' },
  { name: 'CMR Group', to: '/case-studies/cmr-group-institutions', scope: 'Web Portals + SEO' },
  { name: 'Ansera AI', to: '/clients/ansera', scope: 'AI SaaS UI' },
  { name: 'Lady Fauzia Co.', to: '/clients/lady-fauzia', scope: 'Shopify D2C' },
  { name: 'Gore-Rabell USA', to: '/case-studies/gore-rabell', scope: 'Real Estate Web + SEO' },
  { name: 'Shield Lock & Key AU', to: '/case-studies/shield-lock-and-key', scope: 'Local SEO + Funnel' },
  { name: 'Quick Cell Canada', to: '/case-studies/quick-cell-repairs', scope: 'Next.js + Local SEO' },
  { name: 'Brewed Roots USA', to: '/clients/brewed-roots-coffee', scope: 'Branding + Storefront' },
];

/* The headline figure counts up once when it scrolls into view. The real
   value is in the HTML; the animation only replays it. */
function CountUp({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const m = /^(\d+)(.*)$/.exec(value);
    if (!el || !m || isCalm() || !('IntersectionObserver' in window)) return undefined;
    const node = el.firstChild;
    const end = Number(m[1]);
    let raf = 0;
    el.style.minWidth = `${el.offsetWidth}px`;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1100);
        node.nodeValue = k < 1 ? `${Math.round(end * (1 - (1 - k) ** 3))}${m[2]}` : value;
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); node.nodeValue = value; };
  }, [value]);
  return <span className="count-up" ref={ref}>{value}</span>;
}

const HomeTrustStrip = () => (
  <section className="strip nx" aria-label="Independent ratings and verified client roster">
    <div className="wrap">
      <div className="strip-top">
        <p>
          <span className="strip-big"><CountUp value={PROOF_FACTS.brandsServed} />{` Brands Served Since ${PROOF_FACTS.foundingYear}`}</span>
          <span className="strip-sub">{`${PROOF_FACTS.verifiedClientProfiles} Domain-Verified Client Profiles · ${PROOF_FACTS.priorityMarketsCount} Regional Hubs`}</span>
        </p>
        <DirectoryTrustBadges />
      </div>

      <div className="roster">
        <p className="roster-h">Verified Work:</p>
        <ul className="roster-list">
          {CLIENT_PROOF_NAMES.map((c) => (
            <li key={c.to}>
              <Link to={c.to}>
                <span className="roster-n">{c.name}</span>
                <span className="roster-w">{c.scope}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="tlink" to="/clients">{`All ${PROOF_FACTS.verifiedClientProfiles} Client Sites (${ORG.name} Checked)`}<Arr /></Link>
      </div>
    </div>
  </section>
);

export default HomeTrustStrip;
