import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../components/ui/ds';
import '../styles/pages/tools.css';

const WA_MSG = 'Hi! I want to automate my sales backend and lead routing.';

const ROUTING_STEPS = [
  'Lead is instantly pushed to your CRM',
  'Sales rep gets an immediate Slack/WhatsApp ping',
  'Lead receives an automated, personalized welcome email',
];

const AutomationsPage = () => {
  useSEO({
    title: 'Business Automations | n8n & WhatsApp Flows | Creativals',
    description: 'We replace human error with code. Explore our backend automation architectures that handle lead routing, WhatsApp nurturing, and CRM sync.',
  });

  return (
    <>
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Backend Architecture</p>
            <h1 className="h1">
              Stop relying on humans <br />
              <em>for robotic tasks<Dot /></em>
            </h1>
            <p className="lede">
              If your sales team is manually entering leads into a spreadsheet, you are losing money. We build
              aggressive n8n and Zapier automations to eliminate friction.
            </p>
            <div className="phero-cta">
              <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-ink">
                Audit My Workflows <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLOW TYPE 01 */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <SecLabel n="01">Flow Type 01</SecLabel>
          <div className="split is-top" style={{ marginTop: 18 }}>
            <Rv>
              <h2 className="h2">
                Zero-delay<br />
                <span className="dim">lead routing<Dot /></span>
              </h2>
              <p className="lede" style={{ marginTop: 22 }}>
                A lead submits a Facebook Lead Form. Within 3 seconds:
              </p>
            </Rv>
            <Rv className="rules">
              {ROUTING_STEPS.map((step, i) => (
                <div key={step} style={{ justifyContent: 'flex-start' }}>
                  <span className="rules-n">
                    {`0${i + 1}`}
                  </span>
                  <span className="rules-a">{step}</span>
                </div>
              ))}
            </Rv>
          </div>
        </div>
      </section>

      {/* 3. FLOW TYPE 02 */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <SecLabel n="02">Flow Type 02</SecLabel>
          <div className="split" style={{ marginTop: 18 }}>
            <Rv>
              <h2 className="h2">
                WhatsApp API<br />
                <span className="dim">nurturing<Dot /></span>
              </h2>
            </Rv>
            <Rv>
              <div className="stat-v">90%+</div>
              <p className="lede">
                Email open rates are dying. We integrate official WhatsApp Cloud APIs to send automated 5-day
                educational nurture sequences directly into your lead's inbox, enjoying 90%+ open rates.
              </p>
            </Rv>
          </div>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Free workflow audit</SecLabel>
          <h2 className="h2 h2-xl">
            Stop leaking<br />
            <span className="dim">leads.</span>
          </h2>
          <div className="cta-row">
            <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-paper">
              Audit My Workflows <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default AutomationsPage;
