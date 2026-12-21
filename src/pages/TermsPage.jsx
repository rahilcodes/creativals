import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Reveal, SecNum, mono } from '../components/ui/primitives';

const TERMS_SECTIONS = [
  {
    n: '01',
    title: 'Scope of Engagements & Written Proposals',
    body: [
      'All digital marketing retainers, SEO programs, custom software builds, and web development engagements delivered by Creativals are governed by the written scope, milestone schedule, and pricing summary agreed prior to project kickoff.',
      'Website copy and reference packages provide general benchmarks; exact deliverables, timelines, and inclusions for your engagement are documented in your statement of work (SOW) or retainer schedule.',
    ],
  },
  {
    n: '02',
    title: 'Account Ownership & Intellectual Property',
    body: [
      'Clients retain 100% ownership of their own advertising accounts (Google Ads, Meta Business Manager, LinkedIn Campaign Manager), domain registrars, cloud hosting accounts, analytics properties (GA4, Search Console), and ad spend billing.',
      'Upon receipt of full milestone payment, bespoke website code, custom designs, and brand assets produced specifically for your project transfer to you, excluding Creativals pre-existing internal frameworks and third-party open-source packages governed by their respective licenses.',
    ],
  },
  {
    n: '03',
    title: 'Monthly Retainers, Notice & Cancellation',
    body: [
      'Ongoing growth retainers operate on a monthly billing cycle with no multi-year lock-in contracts. Either party may pause or cancel an active monthly retainer by giving at least 15 days written notice via email before the next scheduled billing date.',
      'Because engineering, media planning, and SEO labor are allocated immediately upon sprint start, completed milestone work and active billing cycles already underway are non-refundable once delivered.',
    ],
  },
  {
    n: '04',
    title: 'SEO & Paid Media Disclaimers',
    body: [
      'Search engine rankings and paid acquisition costs depend on live algorithms, auction competition, market demand, and client operational responsiveness. Creativals executes ethical, white-hat technical SEO, conversion engineering, and ad optimization, and does not fabricate reviews or guarantee fixed #1 search positions.',
    ],
  },
  {
    n: '05',
    title: 'Governing Law & Dispute Resolution',
    body: [
      'These Terms of Service are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Hyderabad, Telangana, India.',
    ],
  },
];

const TermsPage = () => {
  useSEO({
    title: 'Terms of Service & Retainer Policy | Creativals',
    description:
      'Service terms, account ownership guarantees, monthly retainer cancellation policy, and intellectual property terms for working with Creativals.',
  });

  return (
    <>
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div
              style={mono({
                fontSize: 12,
                letterSpacing: '.16em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 28,
              })}
            >
              Service Agreement · Updated Dec 2026
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 24 }}>
              Terms of <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Service.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ margin: 0, maxWidth: 620, fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.88)' }}>
              Plain-English commercial terms covering account ownership, monthly retainer flexibility, billing clarity,
              and intellectual property rights.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Commercial terms" /></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 820 }}>
            {TERMS_SECTIONS.map((sec) => (
              <Reveal key={sec.n}>
                <article className="cx-card" style={{ padding: '28px 32px' }}>
                  <div
                    style={mono({
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '.14em',
                      textTransform: 'uppercase',
                      color: 'var(--indigo)',
                      marginBottom: 8,
                    })}
                  >
                    {`${sec.n} · Agreement Term`}
                  </div>
                  <h2 style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 800, letterSpacing: '-0.015em' }}>
                    {sec.title}
                  </h2>
                  {sec.body.map((para, idx) => (
                    <p
                      key={idx}
                      style={{
                        margin: idx === sec.body.length - 1 ? 0 : '0 0 12px',
                        fontSize: 15.5,
                        lineHeight: 1.68,
                        color: 'rgba(23,21,26,.82)',
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}

            <div className="cx-card" style={{ padding: '24px 32px', background: '#EDEAE0' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Questions About Terms?</h2>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>
                {'Reach out to '}<a href="mailto:hello@creativals.com" style={{ color: 'var(--indigo)', fontWeight: 600 }}>hello@creativals.com</a>{' or review our transparent '}<Link to="/pricing" style={{ color: 'var(--indigo)', fontWeight: 600 }}>pricing models</Link>{' before onboarding.'}
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/privacy-policy" className="cx-btn cx-btn-sm cx-btn-outline-ink">
                  Privacy Policy →
                </Link>
                <Link to="/pricing" className="cx-btn cx-btn-sm cx-btn-ink">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsPage;
