import React from 'react';
import { Link } from 'react-router-dom';
import { Arr, EndDot, Rv, SecLabel, noDash } from './ds';

const LEADERSHIP_PEERS = [
  { to: '/mohammed-rahil-azeez', name: 'Mohammed Rahil Azeez', role: 'Founder & CEO' },
  { to: '/mohammed-rian-azeez', name: 'Mohammed Rian Azeez', role: 'Head of Tech & Systems' },
  { to: '/syed-ahmed', name: 'Syed Ahmed', role: 'Head of Marketing & Growth' },
  { to: '/mohammed-farhan-azeez', name: 'Mohammed Farhan Azeez', role: 'Creative Director' },
  { to: '/syed-ahmed-ali-shadab', name: 'Syed Ahmed Ali Shadab', role: 'Chief Marketing Officer' },
];

/**
 * Shared Section 04 playbooks, executive Q&A, and canonical leadership cross-links.
 * @param {{ name: string, subtitle: string, intro: string, guides: Array, faqs: Array, excludePath: string }} props
 */
export default function LeadershipPlaybooksSection({ name, subtitle, intro, guides, faqs, excludePath }) {
  const peers = LEADERSHIP_PEERS.filter((p) => p.to !== excludePath);
  return (
    <section className="sec nx">
      <div className="wrap">
        <Rv as="header" className="sec-head">
          <SecLabel n="04">Playbooks &amp; Executive Q&amp;A</SecLabel>
          <h2 className="h2">
            Systems overseen<br />
            <span className="dim"><EndDot>{subtitle}</EndDot></span>
          </h2>
          <div className="sec-side">
            <p className="lede">{noDash(intro)}</p>
          </div>
        </Rv>

        <div className="pts pts-2">
          {guides.map((g) => (
            <Link key={g.to} to={g.to} className="pt">
              <div className="pt-k">{g.tag}</div>
              <div className="pt-t">{noDash(g.title)}</div>
              <p>{noDash(g.desc)}</p>
            </Link>
          ))}
        </div>

        <div className="more">
          <span className="more-l" style={{ flexBasis: '100%' }}>
            {`Creativals Executive Leadership Team (${name})`}
          </span>
          {peers.map((peer) => (
            <Link key={peer.to} to={peer.to}>
              {`${peer.name} · ${peer.role}`}<Arr />
            </Link>
          ))}
          <Link to="/about-us">
            About Creativals <Arr />
          </Link>
        </div>

        <div className="pts gap-top">
          {faqs.map((faq) => (
            <div key={faq.q} className="pt">
              <div className="pt-t" style={{ marginTop: 0 }}>{noDash(faq.q)}</div>
              <p>{noDash(faq.a)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
