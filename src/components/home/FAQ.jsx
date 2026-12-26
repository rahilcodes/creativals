import React from 'react';
import { WA_INDIA } from '../ui/primitives';
import { Arr, Dot, Rv, SecLabel } from '../ui/ds';

// Exported for the homepage FAQPage JSON-LD. `a` is the answer as published in
// the structured data (unchanged). The page shows the same words with long
// dashes swapped for commas, colons or semicolons (see visibleAnswer below).
// eslint-disable-next-line react-refresh/only-export-components
export const HOME_FAQS = [
  {
    q: 'When will I actually start seeing leads?',
    a: "Speed depends on where you're starting from, but the sequence is always the same. Week one is setup: tracking, landing page, offer, and campaign build. Once your campaign launches, most clients see their first qualified enquiries within 7–14 days. From there the data compounds — we cut what doesn't convert, scale what does, and tighten the follow-up so enquiries turn into real conversations. A complete growth system takes about 30 days to fully optimise and scale. And you'll never wonder what's happening: you get reporting in plain language and a direct WhatsApp line to the team from day one.",
  },
  {
    q: 'Do you handle both campaigns and websites under one team?',
    a: 'Yes. We combine custom React, WordPress, and Shopify engineering with technical SEO, AI search visibility (GEO), Google Ads, Meta Ads, branding & creative, and CRM/WhatsApp automation so campaigns and landing pages never bottleneck across disconnected vendors.',
  },
  {
    q: 'Can you clarify what creative, branding, and automation services you deliver?',
    a: 'Alongside web development and performance marketing, our team produces cohesive brand identities, logo suites, Figma UI/UX systems, product photography, packaging collateral, direct-response videos, and production n8n/WhatsApp/CRM automation workflows.',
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

/* The design system uses no long dashes in visible text. Each answer that has
   them lists its replacements in reading order; wording is untouched. */
const DASH_FIXES = {
  'When will I actually start seeing leads?': [','],
  'Am I locked into a long contract?': [';', ':'],
  'How do you ensure accountability on campaigns and websites?': [':'],
  'Who will actually run my campaigns?': [','],
};
const visibleAnswer = (f) => {
  const marks = [...(DASH_FIXES[f.q] || [])];
  return f.a.replace(/\s*—\s*/g, () => `${marks.shift() || ','} `);
};

const FAQ = () => (
  <section id="faq" className="sec sec-tint nx">
    <div className="wrap faq">
      <Rv className="faq-side">
        <SecLabel n="08">Clear answers</SecLabel>
        <h2 className="h2">Common questions.<br /><span className="dim">Plain answers<Dot /></span></h2>
        <p className="lede">Everything you need to know before we start working together. Straight answers only.</p>
        <a className="btn btn-ink" href={WA_INDIA} target="_blank" rel="noreferrer">Ask us on WhatsApp <Arr /></a>
      </Rv>
      <Rv className="faq-list">
        {HOME_FAQS.map((f, i) => (
          <details className="qa" key={f.q} name="home-faq" open={i === 0}>
            <summary><h3>{f.q}</h3><span className="qa-i" aria-hidden="true">+</span></summary>
            <p>{visibleAnswer(f)}</p>
          </details>
        ))}
      </Rv>
    </div>
  </section>
);

export default FAQ;
