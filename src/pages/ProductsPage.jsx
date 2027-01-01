import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../components/ui/ds';
import { PROOF_FACTS } from '../config/organization';
import '../styles/pages/tools.css';

const WA_MSG = 'Hi! I want to learn more about the internal tools you build for clients.';

const PRODUCTS = [
  {
    n: '01',
    name: 'OmniTrack Pixel',
    status: 'Live',
    live: true,
    tilt: '',
    desc: 'Our proprietary tracking script that bypasses iOS14 restrictions using Server-Side Tagging to recover 30%+ of "lost" ad attribution data.',
  },
  {
    n: '02',
    name: 'LeadVelocity CRM',
    status: 'Live',
    live: true,
    tilt: '',
    desc: 'A pre-configured GoHighLevel snapshot customized for Indian sales teams. Features built-in WhatsApp API and predictive lead scoring.',
  },
  {
    n: '03',
    name: 'CreativeBrain UI',
    status: 'Internal',
    live: false,
    tilt: '',
    desc: `An internal library of 500+ high-converting landing page blocks tested in live campaigns across ${PROOF_FACTS.industriesCount} priority industries. We deploy winning layouts in minutes.`,
  },
];

const ProductsPage = () => {
  useSEO({
    title: 'Our Internal Products & Tools | Creativals',
    description: 'We build proprietary software and internal tools to give our clients an unfair advantage. Explore our ecosystem of products.',
    noindex: true,
  });

  return (
    <>
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Technology &amp; Engineering</p>
            <h1 className="h1">
              We don't just <br />use software. <br />
              <em>We build it<Dot /></em>
            </h1>
            <p className="lede">
              To guarantee scale, you need an unfair advantage. We engineer proprietary internal tools, tracking scripts,
              and automation architectures that ordinary marketing agencies can't touch.
            </p>
            <div className="phero-cta">
              <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-ink">
                Get Technical Audit <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT STACK */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The product stack</SecLabel>
            <h2 className="h2">
              Proprietary tools.<br />
              <span className="dim">Client-side firepower<Dot /></span>
            </h2>
          </Rv>
          <div className="pts">
            {PRODUCTS.map((p) => (
              <div className="pt" key={p.name}>
                <div className="pt-top">
                  <div className="pt-big">{p.n}</div>
                  {p.live ? (
                    <span className="tag tl-tag">
                      Live
                    </span>
                  ) : (
                    <span className="tag tl-tag">Internal</span>
                  )}
                </div>
                <div className="pt-t">{p.name}</div>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATEMENT */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <Rv as="header" className="sec-head" style={{ marginBottom: 0 }}>
            <SecLabel n="02">The unfair advantage</SecLabel>
            <h2 className="h2 h2-xl">
              Ordinary agencies<br />
              <span className="dim">can't touch this<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                500+ landing blocks. Live-campaign testing behind every layout. 30%+ of "lost" attribution recovered.
                This is the stack working behind every Creativals engagement.
              </p>
            </div>
          </Rv>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Free technical audit</SecLabel>
          <h2 className="h2 h2-xl">
            Deploy our tech stack<br />
            <span className="dim">in your business.</span>
          </h2>
          <p className="lede">
            Get a free technical audit to see how our engineering can drop your acquisition costs.
          </p>
          <div className="cta-row">
            <a href={waLink(WA_MSG)} target="_blank" rel="noreferrer" className="btn btn-paper">
              Get Technical Audit <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default ProductsPage;
