import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum } from './primitives';

const mono = (extra = {}) => ({ fontFamily: "'IBM Plex Mono',monospace", ...extra });

/** Shared strategy & scope deep-dive section used by service and industry detail templates. */
const DeepDiveSection = ({ deepDive, secNum = '04B', label = 'Strategy & Scope' }) => {
  if (!deepDive) return null;
  return (
    <section style={{ background: '#FFFFFF', color: '#17151A', borderTop: '1px solid rgba(23,21,26,.12)' }}>
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n={secNum} label={label} /></Reveal>
        <Reveal delay={60}>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 20, maxWidth: 920 }}>
            {deepDive.heading}
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="cx-lead" style={{ maxWidth: 760, marginBottom: 38 }}>{deepDive.intro}</p>
        </Reveal>
        <div className="cx-grid2" style={{ gap: 26 }}>
          {deepDive.blocks.map((b, idx) => (
            <Reveal key={b.title} delay={idx * 60}>
              <div className="cx-card" style={{ background: '#F4F2EC', height: '100%', boxSizing: 'border-box' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: '0 0 12px', letterSpacing: '-0.01em', color: '#17151A' }}>
                  {b.title}
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(23,21,26,.78)' }}>{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        {Array.isArray(deepDive.links) && deepDive.links.length > 0 && (
          <Reveal delay={120}>
            <div style={{ marginTop: 32, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', opacity: .65 })}>Related guides:</span>
              {deepDive.links.map((lnk) => (
                <Link key={lnk.to} to={lnk.to} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                  {`${lnk.label} →`}
                </Link>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default DeepDiveSection;
