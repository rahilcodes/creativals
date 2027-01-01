import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../components/ui/ds';
import '../styles/pages/tools.css';

const WA_MSG = 'Hi! I want to run a conversion experiment on my landing pages.';

const ExperimentsPage = () => {
  useSEO({
    title: 'Growth Experiments | Internal Testing | Creativals',
    description: 'We don\'t guess. We test. Read about our active marketing experiments, A/B testing methodologies, and conversion insights.',
    noindex: true,
  });

  return (
    <>
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Live · The Innovation Hub</p>
            <h1 className="h1">
              We don't guess. <br />
              <em>We experiment<Dot /></em>
            </h1>
            <p className="lede">
              Marketing without mathematical testing is just gambling. Explore the live experiments our growth
              engineers are running across thousands of dollars of daily ad spend.
            </p>
            <div className="phero-cta">
              <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-ink">
                Request an Audit <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPERIMENT LOG */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The experiment log</SecLabel>
            <h2 className="h2">
              Hypothesis. Test.<br />
              <span className="dim">Verdict<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-1" style={{ maxWidth: 900 }}>
            {/* Experiment 01, completed */}
            <div className="pt">
              <div className="pt-top" style={{ justifyContent: 'flex-start', gap: '8px 14px' }}>
                <span className="pt-big">01</span>
                <span className="tag tl-tag">Completed</span>
                <span className="fine">March 2026</span>
              </div>
              <div className="pt-t">Video Length vs Booked Meetings</div>
              <p style={{ maxWidth: 680 }}>
                <strong>Hypothesis:</strong> Shorter TikTok-style VSLs (Video Sales Letters) will outperform deep
                10-minute long-form VSLs for high-ticket B2B Enterprise offers.
              </p>
              <div className="panel pt-result">
                <div className="panel-k">The Result</div>
                <p>
                  Hypothesis Invalidated. The 10-minute deep-dive VSL booked 3x more meetings than the 60-second
                  "punchy" version because high-ticket buyers required intense logical justification before talking to sales.
                </p>
              </div>
            </div>

            {/* Experiment 02, ongoing */}
            <div className="pt">
              <div className="pt-top" style={{ justifyContent: 'flex-start', gap: '8px 14px' }}>
                <span className="pt-big">02</span>
                <span className="tag tl-tag">
                  Ongoing
                </span>
                <span className="fine">April 2026</span>
              </div>
              <div className="pt-t">WhatsApp API vs Email Nurture</div>
              <p style={{ maxWidth: 680 }}>
                <strong>Hypothesis:</strong> Shifting the primary lead nurture sequence from an ActiveCampaign Email
                Flow to an automated n8n WhatsApp Flow will increase demo show-up rates by 40%. Data is currently
                collecting across 1,200 leads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIVE COUNT */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <SecLabel n="02">Currently in the lab</SecLabel>
          <div className="split" style={{ marginTop: 18 }}>
            <Rv>
              <h2 className="h2 h2-xl">
                1,200 leads<br />
                <span className="dim">under test<Dot /></span>
              </h2>
            </Rv>
            <Rv>
              <p className="lede">
                Every insight above was bought with real ad spend, then rolled straight into client accounts.
                Your campaigns inherit the winners, not the guesses.
              </p>
            </Rv>
          </div>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Your hypothesis next</SecLabel>
          <h2 className="h2 h2-xl">
            Let's test an angle<br />
            <span className="dim">for you.</span>
          </h2>
          <div className="cta-row">
            <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-paper">
              Request an Audit <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default ExperimentsPage;
