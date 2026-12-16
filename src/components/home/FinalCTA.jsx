import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SpinBadge, CALENDLY_URL, WA_INDIA, mono } from '../ui/primitives';

const STEPS = [
  { n: '01', title: 'Share Your URL & Goal', body: 'Submit a 30-second audit request or book directly on Calendly — zero friction for global or Indian teams.' },
  { n: '02', title: 'Diagnostic Architecture Review', body: 'We inspect speed, conversion leaks, search/AI visibility, and funnel tracking prior to our session.' },
  { n: '03', title: 'Actionable Growth Roadmap', body: 'Receive a prioritized scope with milestones and transparent investment tiers — keep the roadmap either way.' },
];

const FinalCTA = () => {
  return (
    <section id="contact" style={{ background: '#4F46E5', color: '#F4F2EC', position: 'relative', overflow: 'hidden' }}>
      <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 88, position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40, flexWrap: 'wrap' }}>
          <div>
            <Reveal>
              <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 })}>
                <span className="cx-dot" />
                Senior-led delivery · Transparent milestone SLAs · No long-term lock-ins
              </div>
            </Reveal>
            <Reveal>
              <h2 className="cx-display cx-h2-xl" style={{ margin: 0 }}>
                Ready to turn traffic<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>into pipeline?</span>
              </h2>
            </Reveal>
            <Reveal>
              <p style={{ margin: '26px 0 0', maxWidth: 520, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.9)', textWrap: 'pretty' }}>
                Book a 30-minute growth architecture session or request a written website, SEO, and conversion diagnostic.
              </p>
            </Reveal>
            <Reveal>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 34, flexWrap: 'wrap' }}>
                <Link to="/contact#audit-form" data-track-location="final_cta_scope" className="cx-btn cx-btn-yellow" style={{ padding: '19px 30px', fontSize: 13.5 }}>
                  Request Free Growth Audit →
                </Link>
                <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="final_cta_calendly" className="cx-btn cx-btn-outline-cream" style={{ padding: '18px 26px', fontSize: 13.5 }}>
                  Book 30-Min Strategy Call →
                </a>
                <a href={WA_INDIA} target="_blank" rel="noreferrer" data-track-location="final_cta_wa" style={mono({ fontSize: 12, letterSpacing: '.08em', color: '#FFD84D', textDecoration: 'underline', textUnderlineOffset: 4 })}>
                  OR WHATSAPP DESK →
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="cx-hide-md">
            <SpinBadge text="GROWTH ENGINEERING · CREATIVALS · " size={146} inset={44} style={{ marginTop: 12 }} trackLocation="final_cta_spin_badge" />
          </Reveal>
        </div>

        <div className="cx-grid3" style={{ gap: 22, marginTop: 64 }}>
          {STEPS.map((s) => (
            <div key={s.n} style={{ border: '1px solid rgba(244,242,236,.35)', borderRadius: 16, padding: '26px 24px', background: 'rgba(23,21,26,.18)', height: '100%', boxSizing: 'border-box' }}>
              <div style={mono({ fontWeight: 700, fontSize: 13, letterSpacing: '.14em', color: '#FFD84D', marginBottom: 12 })}>{s.n}</div>
              <div style={{ fontWeight: 800, fontSize: 19, marginBottom: 8 }}>{s.title}</div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(244,242,236,.8)' }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
