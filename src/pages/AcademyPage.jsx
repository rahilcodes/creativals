import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../components/ui/ds';
import '../styles/pages/tools.css';

const WA_MSG = 'Hi! I want to join the waitlist for the Creativals Growth Academy.';

const MODULES = [
  {
    n: 'M1',
    title: 'Audience Calculus',
    tilt: '',
    desc: 'How to bypass iOS14 tracking, implement Server-Side Tagging, and find your most profitable cost-per-acquisition across Meta and Google.',
  },
  {
    n: 'M2',
    title: 'Conversion Architecture',
    tilt: '',
    desc: 'The psychological layout blocks that convert traffic at 20%+. How to build landing pages that make the "Yes" inevitable.',
  },
  {
    n: 'M3',
    title: 'Backend Automations',
    tilt: '',
    desc: 'Building zero-delay lead routing via n8n. Setting up WhatsApp API flows to automatically nurture leads for 30 days without human intervention.',
  },
];

const AcademyPage = () => {
  useSEO({
    title: 'Digital Marketing Training in Hyderabad | Creativals Academy',
    description: 'Creativals Academy in Hyderabad: practical, execution-focused training in digital marketing, SEO, and growth from working practitioners.',
    keywords: 'digital marketing course hyderabad, seo training hyderabad, performance marketing course hyderabad',
  });

  return (
    <>
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">The Growth Academy</p>
            <h1 className="h1">
              Learn the math <br />
              <em>behind the millions<Dot /></em>
            </h1>
            <p className="lede">
              An invite-only incubator teaching founders and media buyers the exact Traffic, Conversion, and Automation
              systems we use to scale Indian enterprises.
            </p>
            <div className="phero-cta">
              <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-ink">
                Join the Waitlist <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURRICULUM */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The curriculum</SecLabel>
            <h2 className="h2">
              The 8-week<br />
              <span className="dim">curriculum<Dot /></span>
            </h2>
          </Rv>
          <div className="pts">
            {MODULES.map((m, i) => (
              <div className="pt" key={m.n}>
                <div className="pt-big">{m.n}</div>
                <div className="pt-k" style={{ marginTop: 18 }}>
                  {`Module ${i + 1}`}
                </div>
                <div className="pt-t">{m.title}</div>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COHORT */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <SecLabel n="02">The cohort</SecLabel>
          <div className="split" style={{ marginTop: 18 }}>
            <Rv>
              <h2 className="h2 h2-xl">
                Only 50 operators<br />
                <span className="dim">per cohort<Dot /></span>
              </h2>
            </Rv>
            <Rv>
              <div className="fine" style={{ marginBottom: 14, color: 'var(--navy)' }}>
                Cohort starting Q4 2026
              </div>
              <p className="lede">
                Invite-only, execution-focused, and capped small on purpose. Every operator ships real campaigns,
                not certificates.
              </p>
            </Rv>
          </div>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Cohort starting Q4 2026 · 50 seats</SecLabel>
          <h2 className="h2 h2-xl">
            Join the<br />
            <span className="dim">waitlist.</span>
          </h2>
          <p className="lede">
            Only 50 operators accepted per cohort.
          </p>
          <div className="cta-row">
            <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-paper">
              Get Early Access <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default AcademyPage;
