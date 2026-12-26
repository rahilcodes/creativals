import React from 'react';
import { Link } from 'react-router-dom';
import { CALENDLY_URL, WA_INDIA } from '../ui/primitives';
import { Arr, Rv } from '../ui/ds';
import DirectoryTrustBadges from '../ui/DirectoryTrustBadges';
import { PROOF_FACTS } from '../../config/organization';

/* Closing band: deep indigo, flows straight into the footer. */
const FinalCTA = () => (
  <section id="contact" className="cta nx">
    <div className="wrap">
      <Rv>
        <p className="eyebrow">{`Full-Service Growth Desk · ${PROOF_FACTS.replySla} (IST)`}</p>
        <h2 className="h2 h2-xl">Ready to build your<br /><span className="dim">complete growth system?</span></h2>
        <p className="lede">Book a 30-minute strategy call or request a free website, SEO, ads, branding, and automation review; keep the prioritized action plan either way.</p>
        <DirectoryTrustBadges dark />
        <div className="cta-row">
          <Link className="btn btn-paper" to="/contact#audit-form" data-track-location="final_cta_scope">Request Free Growth Audit <Arr /></Link>
          <a className="btn btn-ghost" href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="final_cta_calendly">Book 30-Min Strategy Call <Arr /></a>
          <a className="tlink on-brand" href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="final_cta_wa">OR WHATSAPP DESK <Arr /></a>
        </div>
      </Rv>
    </div>
    <span className="cta-mark" aria-hidden="true" />
  </section>
);

export default FinalCTA;
