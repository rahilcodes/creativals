import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../components/ui/ds';
import '../styles/pages/tools.css';

const RESOURCES = [
  {
    n: 'XLS',
    title: 'The True-ROAS Calculator',
    type: 'Google Sheet',
    tilt: '',
    desc: 'Input your product margins, ad spend, and agency fees to find out your true break-even ROAS required to survive.',
  },
  {
    n: 'FIG',
    title: 'Figma SaaS Wireframes',
    type: 'Figma File',
    tilt: '',
    desc: '12 high-converting landing page structures mapped out in low-fidelity. Swap the text and hand to your developer.',
  },
  {
    n: 'PDF',
    title: 'Cold Email Copy Swipes',
    type: 'PDF Document',
    tilt: '',
    desc: 'The exact 4-step sequence we use to get 40% open rates and 8% reply rates in Indian B2B outreach.',
  },
];

const ResourcesPage = () => {
  useSEO({
    title: 'Growth Templates & Marketing Resource Vault | Creativals',
    description: 'Download internal marketing templates, ROAS calculators, Figma wireframes, and outreach sequences from Creativals.',
    noindex: true,
  });

  return (
    <>
      {/* 1. HERO */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">The resource vault</p>
            <h1 className="h1">
              Raw assets <br />
              <em>for revenue<Dot /></em>
            </h1>
            <p className="lede">
              Download the operational templates, financial modeling sheets, and Figma architectures we use daily.
            </p>
          </div>
        </div>
      </section>

      {/* 2. RESOURCE CARDS */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The downloads</SecLabel>
            <h2 className="h2">
              Templates we<br />
              <span className="dim">actually use<Dot /></span>
            </h2>
          </Rv>
          <div className="pts">
            {RESOURCES.map((r) => (
              <div className="pt" key={r.n}>
                <div className="pt-top">
                  <div className="pt-big">{`.${r.n}`}</div>
                  <span className="tag tl-tag">{r.type}</span>
                </div>
                <div className="pt-t">{r.title}</div>
                <p style={{ flex: 1 }}>{r.desc}</p>
                <a
                  href={waLink(`Hi! I want access to the ${r.title} (${r.type}).`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-line"
                >
                  Access Resource <Arr />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATEMENT */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <SecLabel n="02">No fluff policy</SecLabel>
          <div className="split" style={{ marginTop: 18 }}>
            <Rv>
              <h2 className="h2 h2-xl">
                Used daily.<br />
                <span className="dim">Not lead magnets<Dot /></span>
              </h2>
            </Rv>
            <Rv>
              <p className="lede">
                These are the same sheets, wireframes, and swipes open on our own screens every morning, handed over
                as-is, no watered-down "free version".
              </p>
            </Rv>
          </div>
        </div>
      </section>

      {/* 4. CLOSING BAND */}
      <section className="cta nx">
        <div className="wrap">
          <SecLabel>Free growth audit</SecLabel>
          <h2 className="h2 h2-xl">
            Want the system,<br />
            <span className="dim">not just the templates?</span>
          </h2>
          <p className="lede">
            Templates get you started. We build the full revenue engine around them.
          </p>
          <div className="cta-row">
            <a href={waLink('Hi! I downloaded your resources and want a free growth audit.')} target="_blank" rel="noreferrer" className="btn btn-paper">
              Get Free Audit <Arr />
            </a>
          </div>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </>
  );
};

export default ResourcesPage;
