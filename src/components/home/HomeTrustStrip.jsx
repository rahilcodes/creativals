import React from 'react';
import { Link } from 'react-router-dom';
import { PROOF_FACTS, ORG } from '../../config/organization';
import DirectoryTrustBadges from '../ui/DirectoryTrustBadges';
import { mono } from '../ui/primitives';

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

const HomeTrustStrip = () => (
  <section aria-label="Independent ratings and verified client roster" style={{ background: '#FFFFFF', color: '#17151A', borderBottom: '1.5px solid #17151A' }}>
    <div className="cx-wrap" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, paddingBottom: 14, borderBottom: '1px solid rgba(23,21,26,.14)' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px 20px' }}>
          <span style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--indigo)' })}>
            {`${PROOF_FACTS.brandsServed} Brands Served Since ${PROOF_FACTS.foundingYear}`}
          </span>
          <span style={mono({ fontSize: 11.5, fontWeight: 600, color: 'rgba(23,21,26,.78)' })}>
            {`${PROOF_FACTS.verifiedClientProfiles} Domain-Verified Client Profiles · ${PROOF_FACTS.priorityMarketsCount} Regional Hubs`}
          </span>
        </div>
        <DirectoryTrustBadges compact />
      </div>

      {/* Clean hairline-divided client roster (zero rounded pill soup) */}
      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px 0', paddingTop: 14, paddingRight: 64 }}>
        <span style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(23,21,26,.72)', marginRight: 16 })}>
          Verified Work:
        </span>
        {CLIENT_PROOF_NAMES.map((c, idx) => (
          <Link
            key={c.to}
            to={c.to}
            style={{
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: 6,
              paddingLeft: idx === 0 ? 0 : 12,
              paddingRight: 12,
              borderLeft: idx === 0 ? 'none' : '1px solid rgba(23,21,26,.2)',
              color: '#17151A',
              textDecoration: 'none',
              fontSize: 13,
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            <span>{c.name}</span>
            <span style={mono({ fontSize: 11, fontWeight: 500, color: 'var(--indigo)' })}>{c.scope}</span>
          </Link>
        ))}
        <Link to="/clients" style={mono({ fontSize: 11.5, fontWeight: 700, color: 'var(--indigo)', textDecoration: 'underline', textUnderlineOffset: 3, marginLeft: 'auto', paddingTop: 2 })}>
          {`All ${PROOF_FACTS.verifiedClientProfiles} Client Sites (${ORG.name} Checked) →`}
        </Link>
      </div>
    </div>
  </section>
);

export default HomeTrustStrip;
