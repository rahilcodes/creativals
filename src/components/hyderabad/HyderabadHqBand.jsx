import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum, mono } from '../ui/primitives';
import { ORG, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '../../config/organization';

/**
 * Shared Kondapur, Hyderabad HQ NAP + interactive Map band used across
 * Creativals' dedicated Hyderabad location landing pages.
 */
const HyderabadHqBand = ({ secNum = '03', contextNote }) => (
  <section style={{ background: '#F4F2EC', color: '#17151A' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n={secNum} label="Visit Kondapur HQ" /></Reveal>
      <div className="cx-grid2" style={{ alignItems: 'stretch' }}>
        <Reveal>
          <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.16em', color: 'var(--indigo)' })}>
              OFFICIAL HEADQUARTERS — HYDERABAD
            </div>
            <h2 className="cx-display cx-h2" style={{ margin: 0 }}>Meet the team in Kondapur.</h2>
            {contextNote && (
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.78)' }}>{contextNote}</p>
            )}
            <address style={{ fontStyle: 'normal', fontSize: 16, lineHeight: 1.7, color: 'rgba(23,21,26,.82)' }}>
              <strong>{ORG.name}</strong><br />
              {FULL_ADDRESS}
            </address>
            <div style={mono({ fontSize: 12, opacity: .7 })}>MON–SAT · 10:00 AM – 7:00 PM IST · +91 799 700 1700</div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 'auto' }}>
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-ink">
                Google Maps Directions →
              </a>
              <Link to="/contact" className="cx-btn cx-btn-outline-ink">Book Audit Form →</Link>
            </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <iframe
            src={MAPS_EMBED_URL}
            title={`${ORG.name} — Kondapur, Hyderabad HQ Map`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{
              width: '100%',
              height: '100%',
              minHeight: 320,
              border: '2px solid #17151A',
              borderRadius: 16,
              display: 'block',
              boxSizing: 'border-box',
            }}
          />
        </Reveal>
      </div>
    </div>
  </section>
);

export default HyderabadHqBand;
