import React from 'react';
import { Reveal, SecNum, WA_INDIA } from '../ui/primitives';

// Exported for the homepage FAQPage JSON-LD — schema must mirror the rendered block.
// eslint-disable-next-line react-refresh/only-export-components
export const HOME_FAQS = [
  {
    q: 'When will I actually start seeing leads?',
    a: "Speed depends on where you're starting from, but the sequence is always the same. Week one is setup: tracking, landing page, offer, and campaign build. Once your campaign launches, most clients see their first qualified enquiries within 7–14 days. From there the data compounds — we cut what doesn't convert, scale what does, and tighten the follow-up so enquiries turn into real conversations. A complete growth system takes about 30 days to fully optimise and scale. And you'll never wonder what's happening: you get reporting in plain language and a direct WhatsApp line to the team from day one.",
  },
  {
    q: 'How much ad budget do I need to start?',
    a: "There's no fixed minimum. We design the system around the budget you're comfortable with, then let performance decide when to scale. In practice, that means starting with enough spend for the platforms to gather real data, reading the numbers every week, and only increasing budget once cost-per-lead and lead quality prove out. What we don't do: burn your money 'testing creative' for months, or demand a big commitment before showing results. Most clients start small and grow spend as returns come in. Tell us your range on WhatsApp and we'll tell you honestly what it can and can't achieve.",
  },
  {
    q: 'Do I need an existing website?',
    a: "No. Our engineering team builds conversion-ready landing pages as well as full custom React, Next.js, Shopify, and WordPress websites (with 100+ verified production sites audited across industries). If you already have a website, we audit Core Web Vitals, technical SEO, and mobile conversion bottlenecks first so you only rebuild what will actually increase enquiries.",
  },
  {
    q: 'Am I locked into a long contract?',
    a: "Never. Every engagement is month-to-month — you can stop at the end of any month, with no exit fees and no awkward clauses buried in page nine. We structure it this way on purpose: retention should be earned by results, not enforced by paperwork. It also keeps us sharp — every single month, the system has to justify itself with leads, bookings, or sales you can actually see. You stay because it works. That pressure is the point.",
  },
  {
    q: "How do you ensure accountability on campaigns and websites?",
    a: "Before launch, we lock in clear technical and growth milestones—Core Web Vitals targets, verified GA4/CRM lead tracking, weekly optimization sprints, and transparent cost-per-qualified-lead benchmarks. You own 100% of your code, domains, and ad accounts from Day 1, and every retainer moves month-to-month after initial onboarding.",
  },
  {
    q: 'Who will actually run my campaigns?',
    a: "A dedicated senior team: a strategist who owns the plan, a media buyer who manages spend daily, and a designer who produces the creative — with a direct WhatsApp group connecting you to all of them. There's no account-manager relay where questions take three days to bounce through, and no juniors learning on your budget. The people in the room when your campaign is planned are the same people you talk to. Fewer handoffs means faster changes, clearer accountability, and answers straight from the person doing the work.",
  },
  {
    q: 'Where is Creativals based, and which regions do you serve?',
    a: "Creativals is an international digital growth and web engineering agency founded in 2019 with headquarters in Kondapur, Hyderabad, India. We partner with ambitious teams across India (Hyderabad, Bengaluru, Mumbai, Delhi NCR) as well as international markets across the USA, UAE, Canada, Malaysia, Australia, and UK-ready delivery overlaps.",
  },
];

const FAQ = () => (
  <section id="faq" style={{ background: '#F4F2EC', color: '#17151A' }}>
    <div className="cx-wrap cx-section cx-grid-faq">
      <div>
        <Reveal><SecNum n="07" label="Clear answers" /></Reveal>
        <Reveal delay={60}>
          <h2 className="cx-display cx-h2" style={{ marginBottom: 22, lineHeight: .92 }}>
            No agency<br />
            <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>fluff.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="cx-lead" style={{ margin: '0 0 36px', maxWidth: 380 }}>
            Everything you need to know before we start working together. Straight answers only.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <a href={WA_INDIA} target="_blank" rel="noreferrer" className="cx-btn cx-btn-ink" style={{ padding: '18px 30px' }}>Ask us on WhatsApp →</a>
        </Reveal>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {HOME_FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 60}>
            <details className="cx-faq" open={i === 0}>
              <summary>
                <h3>{f.q}</h3>
                <span className="plus">+</span>
              </summary>
              <p>{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
