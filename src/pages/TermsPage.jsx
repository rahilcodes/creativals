import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Arr, Dot, SecLabel, noDash } from '../components/ui/ds';
import '../styles/pages/tools.css';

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
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Service Agreement · Updated Dec 2026</p>
            <h1 className="h1">
              Terms of <em>Service<Dot /></em>
            </h1>
            <p className="lede">
              Plain-English commercial terms covering account ownership, monthly retainer flexibility, billing clarity,
              and intellectual property rights.
            </p>
          </div>
        </div>
      </section>

      <section className="sec nx">
        <div className="wrap">
          <SecLabel n="01">Commercial terms</SecLabel>
          <div className="legal">
            {TERMS_SECTIONS.map((sec) => (
              <article key={sec.n}>
                <div className="fine">
                  {`${sec.n} · Agreement Term`}
                </div>
                <h2>
                  {sec.title}
                </h2>
                {sec.body.map((para, idx) => (
                  <p key={idx}>
                    {noDash(para)}
                  </p>
                ))}
              </article>
            ))}

            <div className="panel">
              <h2>Questions About Terms?</h2>
              <p>
                {'Reach out to '}<a href="mailto:hello@creativals.com">hello@creativals.com</a>{' or review our transparent '}<Link to="/pricing">pricing models</Link>{' before onboarding.'}
              </p>
              <div className="btn-row">
                <Link to="/privacy-policy" className="btn btn-sm btn-line">
                  Privacy Policy <Arr />
                </Link>
                <Link to="/pricing" className="btn btn-sm btn-ink">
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
