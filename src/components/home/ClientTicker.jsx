import React from 'react';
import { Marquee } from '../ui/primitives';

const WINS = [
  'Glampinn Valley — Hospitality Web + 30M+ Views',
  'CMR Group — 6+ Campus Portals',
  'Shield Lock & Key — Perth, Australia',
  'Gore-Rabell — Florida MLS Portal',
  'Quick Cell Repairs — Burnaby, Canada',
  'CurlVee — FEA/CFD B2B Engineering',
  'Learniz — Interactive EdTech SaaS',
  'One Stop Realty — Georgetown, Guyana',
];

const ClientTicker = () => (
  <div style={{ background: '#FFD84D', color: '#17151A', borderTop: '2px solid #17151A', borderBottom: '2px solid #17151A' }}>
    <Marquee speed={30} segStyle={{ gap: 36, paddingRight: 36, fontFamily: "'IBM Plex Mono',monospace", fontSize: 13.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', padding: '15px 36px 15px 0' }}>
      {WINS.map((w) => (
        <React.Fragment key={w}>
          <span>{w}</span><span>◆</span>
        </React.Fragment>
      ))}
    </Marquee>
  </div>
);

export default ClientTicker;
