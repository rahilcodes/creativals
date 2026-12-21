import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import { PROOF_FACTS } from '../config/organization';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';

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
    desc: 'Building long-term, high-trust relationships with business founders across India, US, UAE, and 6+ global markets.',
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
      {/* ── HERO SECTION ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 90 }}>
          <Reveal immediate>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 })}>
              Inside Creativals · Executive Profile · @rahil
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <Reveal immediate>
                <h1 className="cx-display cx-h1" style={{ marginBottom: 16 }}>
                  Mohammed Rahil Azeez
                </h1>
              </Reveal>
              <Reveal immediate>
                <div style={{ fontSize: 'clamp(18px, 2.2vw, 24px)', fontWeight: 700, color: '#FFD84D', marginBottom: 24, fontStyle: 'italic' }}>
                  Founder & CEO · Visionary Lead
                </div>
              </Reveal>
              <Reveal immediate>
                <p style={{ margin: '0 0 32px', fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.88)', maxWidth: 540 }}>
                  Founded Creativals in 2019 out of frustration with vanity-obsessed agencies. Rahil leads Creativals with a relentless obsession with measurable revenue growth and zero excuses.
                </p>
              </Reveal>
              <Reveal immediate>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <a
                    href="https://in.linkedin.com/in/mohammed-rahil-azeez"
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg cx-btn-yellow"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  >
                    LinkedIn Profile ↗
                  </a>
                  <a
                    href={waLink('Hi Rahil! I read your profile on Creativals and want to discuss scaling our business.')}
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg"
                    style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
                  >
                    Talk to Rahil →
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Profile Avatar Card */}
            <Reveal delay={120}>
              <div
                className="cx-card"
                style={{
                  padding: 24,
                  background: '#17151A',
                  color: '#F4F2EC',
                  border: '3px solid #17151A',
                  borderRadius: 24,
                  boxShadow: '8px 8px 0px rgba(255,216,77,.85)',
                  maxWidth: 380,
                  margin: '0 auto',
                }}
              >
                <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: 16, overflow: 'hidden', border: '2px solid rgba(244,242,236,.2)', marginBottom: 20 }}>
                  <img
                    src="/rahil.webp"
                    alt="Mohammed Rahil Azeez"
                    width="380"
                    height="380"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 8 })}>
                  FOUNDER MANTRA
                </div>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.4, fontStyle: 'italic' }}>
                  "Execution is the only strategy that matters."
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 18 }}>
                  <span className="cx-tag cx-tag-indigo">Clients</span>
                  <span className="cx-tag cx-tag-indigo">Finance</span>
                  <span className="cx-tag cx-tag-indigo">Growth</span>
                  <span className="cx-tag cx-tag-indigo">Strategy</span>
                  <span className="cx-tag cx-tag-indigo">Partnerships</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 1 — STORY & NOTE ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The Origin Story" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 28 }}>
              Built on ownership.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Driven by measurable execution.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ alignItems: 'start', marginBottom: 56 }}>
            <Reveal delay={120}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p className="cx-lead" style={{ fontSize: 19, fontWeight: 600, color: '#17151A' }}>
                  Rahil founded Creativals in 2019 with a clear vision: not to run another agency selling vanity metrics, but to build an accountable partner delivering measurable business growth across web, search, media, creative, and automation.
                </p>
                <p className="cx-lead">
                  "When I founded Creativals, too many businesses were paying separate vendors for disconnected websites, social content, and ads without shared accountability. Our focus from Day 1 has been unifying senior delivery around real commercial outcomes."
                </p>
                <p className="cx-lead">
                  Under Rahil's leadership, Creativals expanded from a lean team in Hyderabad to a global execution partner operating across India, US, Canada, UAE, Malaysia, and Australia.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="cx-card" style={{ boxSizing: 'border-box', padding: 32 }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 18 })}>
                  A Note From Rahil
                </div>
                <p style={{ margin: '0 0 16px', fontWeight: 900, fontSize: 20, lineHeight: 1.3, textTransform: 'uppercase' }}>
                  Full Day-1 Ownership &amp; Transparent Execution Standards.
                </p>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>
                  When you partner with Creativals, you collaborate directly with senior specialists across engineering, search, paid media, creative, and CRM who treat every milestone and asset as critical infrastructure.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 2 — LEADERSHIP PILLARS (YELLOW) ── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Leadership Pillars" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 40 }}>
              How Rahil leads<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Creativals & client growth.</span>
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {RAHIL_PILLARS.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 80}>
                <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box', padding: 28 }}>
                  <div style={{ fontWeight: 900, fontSize: 32, color: 'var(--indigo)', marginBottom: 12 }}>{p.num}</div>
                  <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 10 }}>{p.title}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.75)' }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3 — METRICS & LAWS (DARK) ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Track Record & Laws" yellow /></Reveal>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '36px 28px', margin: '40px 0 72px' }}>
            {RAHIL_METRICS.map((m, idx) => (
              <Reveal key={m.label} delay={idx * 70}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(40px, 4.5vw, 60px)', color: '#FFD84D', lineHeight: 1 }}>
                    {m.value}
                  </div>
                  <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', marginTop: 10, color: 'rgba(244,242,236,.6)' })}>
                    {m.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={60}>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.55)', marginBottom: 20 })}>
              Founder Principles
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {RAHIL_LAWS.map((law, idx) => (
              <Reveal key={law.title} delay={idx * 60}>
                <div
                  className="cx-sysrow"
                  style={{ gridTemplateColumns: '220px 1fr', gap: 24, padding: '20px 24px', background: 'rgba(244,242,236,.04)', border: '1px solid rgba(244,242,236,.1)', borderRadius: 16 }}
                >
                  <div style={{ fontWeight: 800, fontSize: 18, color: '#FFD84D' }}>{law.title}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.55, color: 'rgba(244,242,236,.75)' }}>{law.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — PLAYBOOKS & EXECUTIVE Q&A (CREAM) ── */}
      <LeadershipPlaybooksSection
        name="Mohammed Rahil Azeez"
        subtitle="across Creativals & clients."
        intro="Explore the technical architecture, transparent agency pricing benchmarks, and AI automation frameworks overseen directly by Mohammed Rahil Azeez across our studio team."
        guides={RAHIL_GUIDES}
        faqs={RAHIL_FAQS}
        excludePath="/mohammed-rahil-azeez"
        mono={mono}
      />

      {/* ── SECTION 5 — CONTACT / CTA ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 })}>
              Connect with Rahil
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 28 }}>
              Ready to build a real<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth engine?</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ margin: '0 0 36px', maxWidth: 500, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.88)' }}>
              Talk directly with Rahil or connect on LinkedIn to discuss your company's growth strategy.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="https://in.linkedin.com/in/mohammed-rahil-azeez"
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                LinkedIn Profile ↗
              </a>
              <a
                href={waLink('Hi Rahil! I read your profile on Creativals and want to discuss scaling our business.')}
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg"
                style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
              >
                WhatsApp Founder Strategy →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default RahilProfilePage;
