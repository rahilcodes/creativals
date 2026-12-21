import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, CALENDLY_URL, WA_INDIA, mono } from '../ui/primitives';
import DirectoryTrustBadges from '../ui/DirectoryTrustBadges';
import { PROOF_FACTS } from '../../config/organization';

const FinalCTA = () => {
  return (
    <section id="contact" data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC', position: 'relative', overflow: 'hidden' }}>
      <div className="cx-wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <Reveal>
          <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 })}>
            {`Full-Service Growth Desk · ${PROOF_FACTS.replySla} (IST)`}
          </div>
        </Reveal>
        <Reveal>
          <h2 className="cx-display cx-h2-xl" style={{ margin: 0 }}>
            Ready to build your<br />
            <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>complete growth system?</span>
          </h2>
        </Reveal>
        <Reveal>
          <p style={{ margin: '18px 0 26px', maxWidth: 620, fontSize: 17, lineHeight: 1.58, color: 'rgba(244,242,236,.95)', textWrap: 'pretty' }}>
            Book a 30-minute strategy call or request a free website, SEO, ads, branding, and automation review — keep the prioritized action plan either way.
          </p>
        </Reveal>

        <div style={{ marginBottom: 24 }}>
          <DirectoryTrustBadges dark compact />
        </div>

        <Reveal>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/contact#audit-form" data-track-location="final_cta_scope" className="cx-btn cx-btn-yellow" style={{ padding: '16px 26px', fontSize: 13 }}>
              Request Free Growth Audit →
            </Link>
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="final_cta_calendly" className="cx-btn cx-btn-outline-cream" style={{ padding: '16px 24px', fontSize: 13 }}>
              Book 30-Min Strategy Call →
            </a>
            <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="final_cta_wa" style={mono({ fontSize: 11.5, fontWeight: 700, letterSpacing: '.06em', color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 4, padding: '8px 4px' })}>
              OR WHATSAPP DESK →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FinalCTA;
