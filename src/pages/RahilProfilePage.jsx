import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { PROOF_FACTS } from '../config/organization';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';
import '../styles/pages/about.css';

const RAHIL_PILLARS = [
  {
    num: '01',
    title: 'Ruthless Execution Strategy',
    desc: 'Eliminating agency fluff and focus-less campaigns. Rahil designs clear, revenue-driven execution frameworks that guarantee accountability from day one.',
  },
  {
    num: '02',
    title: 'Revenue Stewardship',
    desc: 'Treating client budgets as our own bank account. Ensuring every dollar of ad spend and web engineering directly contributes to bottom-line profitability.',
  },
  {
    num: '03',
    title: 'Strategic Partnerships',
    desc: `Building long-term, high-trust relationships with business founders across ${PROOF_FACTS.countriesServedCount} countries worldwide.`,
  },
  {
    num: '04',
    title: 'Long-Term Category Positioning',
    desc: 'Moving beyond isolated one-off vendors to unite brand positioning, web performance, SEO, paid demand, and automated CRM growth.',
  },
];

const RAHIL_METRICS = [
  { value: PROOF_FACTS.foundingYear, label: 'Year Founded' },
  { value: PROOF_FACTS.brandsServed, label: 'Brands Served' },
  { value: `${PROOF_FACTS.countriesServedCount}`, label: 'Countries Delivered' },
  { value: `${PROOF_FACTS.verifiedClientProfiles}+`, label: 'Verified Client Profiles' },
];

const RAHIL_LAWS = [
  { title: 'Execution Over Excuses', desc: 'We get things done, properly and on time. Always.' },
  { title: 'Results Over Vanity', desc: 'Revenue. Leads. Bookings. Growth. Not impressions or vanity reports.' },
  { title: 'Long-Term Thinking', desc: 'Building sustainable, compounding execution systems rather than short-term hacks.' },
  { title: 'Trust by Default', desc: 'Honest, direct communication with clients even when it is uncomfortable.' },
];

const RAHIL_GUIDES = [
  {
    to: '/blog/digital-marketing-pricing-hyderabad-2026',
    tag: 'PRICING GUIDE',
    title: 'Digital Marketing Agency Cost in Hyderabad (2026)',
    desc: 'Retainer ranges, custom web engineering tiers, and ROI math without vague retainers.',
  },
  {
    to: '/blog/wordpress-vs-custom-website-development-hyderabad',
    tag: 'WEB ENGINEERING',
    title: 'WordPress vs Custom Website Development',
    desc: 'Lessons from verified production builds on speed, Core Web Vitals, and maintainability.',
  },
  {
    to: '/blog/ai-automation-workflows-for-smes-hyderabad',
    tag: 'AI & AUTOMATION',
    title: 'AI & Workflow Automations for Growing SMEs',
    desc: 'Practical CRM routing, n8n pipelines, and instant WhatsApp qualification loops.',
  },
  {
    to: '/blog/digital-marketing-for-hospitals-real-estate-hyderabad',
    tag: 'VERTICAL GROWTH',
    title: 'Growth Systems for Hospitals & Real Estate',
    desc: 'Patient privacy, site-visit qualification, and high-trust buyer journeys.',
  },
];

const RAHIL_FAQS = [
  {
    q: 'Who is Mohammed Rahil Azeez?',
    a: 'Mohammed Rahil Azeez is the Founder & CEO of Creativals, a digital marketing, web engineering, and AI automation agency headquartered in Kondapur, Hyderabad, serving clients across India, US, UK, Canada, UAE, and Australia since 2019.',
  },
  {
    q: 'What does Rahil oversee directly for Creativals clients?',
    a: 'Rahil leads growth architecture, unit-economics strategy, conversion systems, enterprise client partnerships, and executive accountability reviews across paid acquisition, technical SEO, and custom software delivery.',
  },
  {
    q: 'What industries does Creativals specialize in under Rahil’s leadership?',
    a: 'Core verticals include healthcare hospitals and specialty clinics, schools and colleges, real estate developers, hospitality groups, D2C e-commerce brands, and B2B technology companies.',
  },
];

const RahilProfilePage = () => {
  useSEO({
    title: 'Mohammed Rahil Azeez | Founder & CEO at Creativals',
    description: 'Meet Mohammed Rahil Azeez, Founder & CEO at Creativals (Hyderabad). Leading ROI-driven SEO, performance marketing, custom web systems, and AI scaling.',
    keywords: 'Mohammed Rahil Azeez, Mohammed Rahil, Rahil Azeez, Founder Creativals, CEO Creativals, digital marketing hyderabad, growth agency leader',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://creativals.com/mohammed-rahil-azeez#person',
        name: 'Mohammed Rahil Azeez',
        alternateName: ['Mohammed Rahil', 'Rahil Azeez'],
        jobTitle: 'Founder & CEO',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://creativals.com/#organization',
          name: 'Creativals',
          url: 'https://creativals.com',
        },
        url: 'https://creativals.com/mohammed-rahil-azeez',
        image: 'https://creativals.com/rahil.webp',
        sameAs: [
          'https://in.linkedin.com/in/mohammed-rahil-azeez',
        ],
        knowsAbout: [
          'Digital Marketing Strategy',
          'Technical SEO',
          'Conversion Rate Optimization',
          'Performance Advertising',
          'Custom Web Engineering',
          'AI Workflow Automation',
        ],
        description: 'Founder & CEO of Creativals. Leading execution-driven digital marketing, brand strategy, and web engineering across 192+ client accounts since 2019.',
      },
      faqSchema(RAHIL_FAQS),
    ].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">Inside Creativals · Executive Profile · @rahil</p>
            <h1 className="h1">Mohammed Rahil Azeez</h1>
            <div className="h1-sub">Founder & CEO · Visionary Lead</div>
            <p className="lede">
              Founded Creativals in 2019 out of frustration with vanity-obsessed agencies. Rahil leads Creativals with a relentless obsession with measurable revenue growth and zero excuses.
            </p>
            <div className="phero-cta">
              <a className="btn btn-ink" href="https://in.linkedin.com/in/mohammed-rahil-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-line" href={waLink('Hi Rahil! I read your profile on Creativals and want to discuss scaling our business.')} target="_blank" rel="noreferrer">
                Talk to Rahil <Arr />
              </a>
            </div>
          </div>

          {/* Portrait panel */}
          <div className="panel portrait">
            <div className="portrait-img">
              <img src="/rahil.webp" alt="Mohammed Rahil Azeez" width="380" height="380" />
            </div>
            <div className="panel-k">FOUNDER MANTRA</div>
            <p className="portrait-q">"Execution is the only strategy that matters."</p>
            <div className="pills caps">
              <span>Clients</span>
              <span>Finance</span>
              <span>Growth</span>
              <span>Strategy</span>
              <span>Partnerships</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · STORY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The Origin Story</SecLabel>
            <h2 className="h2">
              Built on ownership.<br />
              <span className="dim">Driven by measurable execution<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                Rahil founded Creativals in 2019 with a clear vision: not to run another agency selling vanity metrics, but to build an accountable partner delivering measurable business growth across web, search, media, creative, and automation.
              </p>
              <p>
                "When I founded Creativals, too many businesses were paying separate vendors for disconnected websites, social content, and ads without shared accountability. Our focus from Day 1 has been unifying senior delivery around real commercial outcomes."
              </p>
              <p>
                Under Rahil's leadership, Creativals expanded from a lean team in Hyderabad to a global execution partner operating across India, US, Canada, UAE, Malaysia, and Australia.
              </p>
            </Rv>

            <Rv className="panel">
              <div className="panel-k">A Note From Rahil</div>
              <div className="panel-t">
                Full Day-1 Ownership &amp; Transparent Execution Standards.
              </div>
              <p>
                When you partner with Creativals, you collaborate directly with senior specialists across engineering, search, paid media, creative, and CRM who treat every milestone and asset as critical infrastructure.
              </p>
            </Rv>
          </div>
        </div>
      </section>

      {/* ── 02 · PILLARS ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Leadership Pillars</SecLabel>
            <h2 className="h2">
              How Rahil leads<br />
              <span className="dim">Creativals & client growth<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-2">
            {RAHIL_PILLARS.map((p) => (
              <Rv className="pt" key={p.num}>
                <div className="pt-k">{p.num}</div>
                <div className="pt-t">{noDash(p.title)}</div>
                <p>{noDash(p.desc)}</p>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 · METRICS & LAWS ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <SecLabel n="03">Track Record & Laws</SecLabel>

          <div className="stats stats-4" style={{ marginTop: 28 }}>
            {RAHIL_METRICS.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{m.label}</div>
              </Rv>
            ))}
          </div>

          <div className="sub-h">Founder Principles</div>

          <div className="laws">
            {RAHIL_LAWS.map((law) => (
              <Rv className="law" key={law.title}>
                <div className="law-t">{noDash(law.title)}</div>
                <div className="law-d">{noDash(law.desc)}</div>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── 04 · PLAYBOOKS & EXECUTIVE Q&A ── */}
      <LeadershipPlaybooksSection
        name="Mohammed Rahil Azeez"
        subtitle="across Creativals & clients."
        intro="Explore the technical architecture, transparent agency pricing benchmarks, and AI automation frameworks overseen directly by Mohammed Rahil Azeez across our studio team."
        guides={RAHIL_GUIDES}
        faqs={RAHIL_FAQS}
        excludePath="/mohammed-rahil-azeez"
      />

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Connect with Rahil</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to build a real<br />
              <span className="dim">growth engine?</span>
            </h2>
            <p className="lede">
              Talk directly with Rahil or connect on LinkedIn to discuss your company's growth strategy.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href="https://in.linkedin.com/in/mohammed-rahil-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-ghost" href={waLink('Hi Rahil! I read your profile on Creativals and want to discuss scaling our business.')} target="_blank" rel="noreferrer">
                WhatsApp Founder Strategy <Arr />
              </a>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default RahilProfilePage;
