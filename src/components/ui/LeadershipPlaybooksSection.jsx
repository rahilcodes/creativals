import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal, SecNum } from './primitives';

const LEADERSHIP_PEERS = [
  { to: '/mohammed-rahil-azeez', name: 'Mohammed Rahil Azeez', role: 'Founder & CEO' },
  { to: '/mohammed-rian-azeez', name: 'Mohammed Rian Azeez', role: 'Head of Tech & Systems' },
  { to: '/syed-ahmed', name: 'Syed Ahmed', role: 'Head of Marketing & Growth' },
  { to: '/mohammed-farhan-azeez', name: 'Mohammed Farhan Azeez', role: 'Creative Director' },
  { to: '/syed-ahmed-ali-shadab', name: 'Syed Ahmed Ali Shadab', role: 'Chief Marketing Officer' },
];

/**
 * Shared Section 04 playbooks, executive Q&A, and canonical leadership cross-links.
 * @param {{ name: string, subtitle: string, intro: string, guides: Array, faqs: Array, excludePath: string, mono: Function }} props
 */
export default function LeadershipPlaybooksSection({ name, subtitle, intro, guides, faqs, excludePath, mono }) {
  const peers = LEADERSHIP_PEERS.filter((p) => p.to !== excludePath);
  return (
    <section style={{ background: '#F4F2EC', color: '#17151A' }}>
      <div className="cx-wrap cx-section">
        <Reveal><SecNum n="04" label="Playbooks & Executive Q&A" /></Reveal>
        <Reveal delay={60}>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
            Systems overseen<br />
            <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>{subtitle}</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="cx-lead" style={{ maxWidth: 680, marginBottom: 38 }}>{intro}</p>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 22, marginBottom: 42 }}>
          {guides.map((g, idx) => (
            <Reveal key={g.to} delay={idx * 60}>
              <Link
                to={g.to}
                className="cx-card"
                style={{ display: 'block', textDecoration: 'none', color: '#17151A', height: '100%', boxSizing: 'border-box', padding: 26 }}
              >
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.12em', color: 'var(--indigo)', marginBottom: 10 })}>
                  {g.tag}
                </div>
                <div style={{ fontWeight: 800, fontSize: 18, lineHeight: 1.3, marginBottom: 10 }}>{g.title}</div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.72)' }}>{g.desc}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div style={{ marginBottom: 48 }}>
          <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(23,21,26,.55)', marginBottom: 14 })}>
            {`Creativals Executive Leadership Team (${name})`}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {peers.map((peer) => (
              <Link key={peer.to} to={peer.to} className="cx-btn cx-btn-sm cx-btn-outline-ink">
                {`${peer.name} · ${peer.role} →`}
              </Link>
            ))}
            <Link to="/about-us" className="cx-btn cx-btn-sm cx-btn-outline-ink">
              About Creativals →
            </Link>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {faqs.map((faq) => (
            <div key={faq.q} className="cx-card" style={{ padding: 26, boxSizing: 'border-box' }}>
              <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 10, color: '#17151A' }}>{faq.q}</div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.75)' }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
