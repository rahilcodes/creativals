import React from 'react';
import { Reveal, SecNum, WA_INDIA } from '../ui/primitives';

const ROWS = [
  ['What they focus on', 'Impressions & vanity clicks', 'Qualified enquiries & pipeline'],
  ['Website & landing build', 'Slow bloated templates', 'Sub-2s engineered pages built to convert'],
  ['Communication & cadence', 'Monthly static PDF. Radio silence.', 'Shared workspace + bi-weekly sprint reviews'],
  ['Accountability & SLAs', 'Algorithm excuses with zero tracking.', 'Verified GA4/CRM telemetry & milestone SLAs.'],
  ['Technology stack', 'Isolated ad manager with zero follow-up.', 'Web + Search/GEO + Ads + WhatsApp/CRM automation.'],
  ['Contract terms', 'Locked in 6–12 months.', 'Clear onboarding scope, then month-to-month.'],
];

const mono = (extra = {}) => ({ fontFamily: "'IBM Plex Mono',monospace", ...extra });

const Difference = () => (
  <section id="difference" style={{ background: '#4F46E5', color: '#F4F2EC' }}>
    <div className="cx-wrap cx-section">
      <Reveal><SecNum n="05" label="The difference" dark /></Reveal>
      <Reveal>
        <h2 className="cx-display cx-h2" style={{ marginBottom: 52, lineHeight: .92, maxWidth: 980 }}>
          Most agencies ship disconnected assets.<br />
          <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>We engineer connected growth.</span>
        </h2>
      </Reveal>

      <Reveal>
        <div style={{ borderRadius: 18, overflow: 'hidden', border: '2px solid #17151A' }}>
          <div className="cx-cmp-row cx-cmp-head" style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', background: '#17151A', color: '#F4F2EC', borderTop: 'none' })}>
            <div style={{ padding: '18px 26px', opacity: .82 }}>Benchmark Area</div>
            <div style={{ padding: '18px 26px', opacity: .82 }}>Typical agency</div>
            <div style={{ padding: '18px 26px', background: '#FFD84D', color: '#17151A', fontWeight: 600 }}>Creativals architecture</div>
          </div>
          {ROWS.map(([label, them, us]) => (
            <div key={label} className="cx-cmp-row">
              <div className="cx-cmp-t" style={{ fontWeight: 800 }}>{label}</div>
              <div className="cx-cmp-c" data-col="Typical agency" style={{ color: 'rgba(23,21,26,.78)' }}>{them}</div>
              <div className="cx-cmp-c" data-col="Creativals architecture" style={{ fontWeight: 600, background: '#FFF8E0' }}>{us}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div style={{ marginTop: 30, background: '#FFD84D', color: '#17151A', border: '2px solid #17151A', borderRadius: 18, padding: '32px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, position: 'relative', overflow: 'hidden', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ fontWeight: 900, fontStretch: '120%', textTransform: 'uppercase', fontSize: 28, letterSpacing: '-0.01em', marginBottom: 8 }}>
              Milestone SLAs &amp; 100% Ownership.
            </div>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, maxWidth: 700, color: 'rgba(23,21,26,.84)' }}>
              You own 100% of your website repository, ad accounts, analytics property, and CRM data from Day 1 — backed
              by documented sprint milestones and flexible month-to-month retention after onboarding.
            </p>
          </div>
          <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="difference_sla" className="cx-btn cx-btn-ink" style={{ whiteSpace: 'nowrap', color: '#FFD84D' }}>Request Free Audit →</a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Difference;
