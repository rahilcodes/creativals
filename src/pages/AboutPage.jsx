import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { aboutPageSchema } from '../config/schema';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import { PROOF_FACTS } from '../config/organization';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';

const TEAM = [
  {
    name: 'Mohammed Rahil Azeez',
    role: 'Founder & CEO',
    handle: '@rahil',
    owns: ['Clients', 'Finance', 'Growth', 'Strategy', 'Partnerships'],
    avatar: '/rahil.webp',
    quote: '"Execution is the only strategy that matters."',
    link: '/mohammed-rahil-azeez',
  },
  {
    name: 'Mohammed Rian Azeez',
    role: 'Head of Tech & Systems',
    handle: '@rian',
    owns: ['Development', 'Automation', 'Systems', 'AI Ops'],
    avatar: '/rian.webp',
    quote: '"If it can be automated, it should be."',
    link: '/mohammed-rian-azeez',
  },
  {
    name: 'Syed Ahmed',
    role: 'Head of Marketing & Growth',
    handle: '@ahmed',
    owns: ['SEO', 'Paid Ads', 'Analytics', 'Growth Execution'],
    avatar: '/ahmed.webp',
    quote: '"Every rupee of ad spend is a question. We find the answer."',
    link: '/syed-ahmed',
  },
  {
    name: 'Mohammed Farhan Azeez',
    role: 'Creative Director',
    handle: '@farhan',
    owns: ['Branding', 'Design', 'Video', 'Visual Identity'],
    avatar: '/farhan.webp',
    quote: '"Design is not decoration. It\'s direction."',
    link: '/mohammed-farhan-azeez',
  },
  {
    name: 'Syed Ahmed Ali Shadab',
    role: 'Chief Marketing Officer',
    handle: '@shadab',
    owns: ['Marketing Strategy', 'Brand Scaling', 'Market Expansion', 'Campaigns'],
    avatar: '/shadab.webp',
    quote: '"Growth begins where vision meets execution."',
    link: '/syed-ahmed-ali-shadab',
  },
];

const VALUES = [
  { n: '01', title: 'Execution Over Excuses', desc: 'We get things done, properly and on time. Always.' },
  { n: '02', title: 'Clarity Over Complexity', desc: 'Simple systems beat complicated noise. Every time.' },
  { n: '03', title: 'Results Over Vanity', desc: 'Revenue. Leads. Bookings. Growth. Not impressions.' },
  { n: '04', title: 'Long-Term Thinking', desc: 'We build sustainable systems, not short-term hacks.' },
  { n: '05', title: 'Ownership Mindset', desc: 'Every team member thinks like a founder, not an employee.' },
  { n: '06', title: 'Trust by Default', desc: 'Honest communication even when it\'s uncomfortable.' },
];

const STATS = [
  { v: PROOF_FACTS.foundingYear, l: 'Founded' },
  { v: PROOF_FACTS.brandsServed, l: 'Brands Served' },
  { v: `${PROOF_FACTS.countriesServedCount}`, l: 'Countries' },
  { v: `${PROOF_FACTS.verifiedClientProfiles}+`, l: 'Verified Client Profiles' },
  { v: `${PROOF_FACTS.industriesCount}`, l: 'Priority Industries' },
  { v: `${PROOF_FACTS.serviceCount}`, l: 'Integrated Capabilities' },
];

const AGENCY_SINS = [
  'Vanity metrics that don\'t pay your bills',
  'Fake "1000 leads guaranteed" promises',
  'Random posting without a strategy',
  'Overcharging for cookie-cutter work',
  'Zero communication after payment',
  'Monthly reports instead of monthly results',
];

const VISION = [
  'Leading Execution Partner for agencies & businesses',
  'Highly systemized company with recurring revenue',
  'Trusted growth brand in India & selected global markets',
  'AI-powered business tools & products',
  'Talent-building ecosystem through Creativals Academy',
];

const LETTER = [
  'When I founded Creativals in 2019, businesses were consistently paying for disconnected websites, social calendars, and agency slide decks without accountable conversion tracking or measurable customer acquisition.',
  'That is why we organized our senior leadership team across dedicated ownership — covering strategy, technology, paid media & SEO, brand creative, and retention marketing under one accountable roof.',
  'We do not separate strategy from execution or outsource core delivery to junior layers. Every website, SEO sprint, paid funnel, creative suite, and CRM workflow ships through the senior leads overseeing your account.',
  'When you partner with Creativals, you own every line of code, domain, analytics property, ad account, and CRM record from Day 1 — backed by direct communication and clear execution milestones.',
];

const AboutPage = () => {
  useSEO({
    title: 'About Creativals | Global Digital Marketing & Web Agency',
    description: 'Meet the team behind Creativals — a global digital growth and web engineering agency headquartered in Hyderabad, partnering with 192+ brands worldwide.',
    keywords: 'about creativals, global digital marketing agency, web engineering agency, growth agency india, hyderabad headquarters',
    schema: aboutPageSchema(),
  });

  return (
    <div>
      {/* ── HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 'clamp(52px, 6vw, 76px)', paddingBottom: 'clamp(52px, 6vw, 72px)' }}>
          <Reveal immediate>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.12em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 })}>
              Inside Creativals · Est. 2019 · Hyderabad, India
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 22, fontSize: 'clamp(32px, 4.4vw, 60px)' }}>
              We don't run campaigns.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>We build growth engines.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p style={{ margin: '0 0 38px', maxWidth: 560, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.85)', textWrap: 'pretty' }}>
              Creativals was born from one frustration — watching businesses bleed money on agencies that measured
              success in posts and impressions, not revenue. We exist to change that.
            </p>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a href={waLink('Hi! I want to know more about Creativals.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">
                Talk to the Team →
              </a>
              <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .7 })}>NO PITCH · JUST A REAL CONVERSATION</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 STORY & MISSION — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The origin story" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 28 }}>
              Built from frustration.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Driven by results.</span>
            </h2>
          </Reveal>
          <div className="cx-grid2" style={{ alignItems: 'start', marginBottom: 56 }}>
            <Reveal delay={120}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p className="cx-lead" style={{ fontSize: 19, fontWeight: 600, color: '#17151A' }}>
                  Rahil founded Creativals in 2019 with a clear vision — not to run another agency, but to build a
                  company that creates <em>measurable business growth</em> through systems, execution, and modern technology.
                </p>
                <p className="cx-lead">
                  The turning point was watching business after business waste money on agencies obsessed with vanity
                  metrics, slow execution, and zero accountability. They got reports. They needed results.
                </p>
                <p className="cx-lead">
                  Creativals started lean — websites, branding, and marketing — built on referrals and reputation. Over
                  six years, it evolved into a full-scale execution partner for businesses across India and beyond.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <article className="cx-card" style={{ boxSizing: 'border-box' }}>
                <h3 style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FF5F57', margin: '0 0 22px' })}>
                  What we were built to fix
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {AGENCY_SINS.map((s) => (
                    <li key={s} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, lineHeight: 1.5, color: 'rgba(23,21,26,.75)' }}>
                      <span aria-hidden="true" style={mono({ color: '#FF5F57', fontWeight: 600, flex: 'none' })}>✗</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: 26, paddingTop: 20, borderTop: '2px solid #17151A', fontWeight: 800, fontSize: 15 }}>
                  <span style={{ color: '#3DDC84' }}>✓</span> Creativals is the antidote to all of the above.
                </div>
              </article>
            </Reveal>
          </div>

          {/* mission + vision */}
          <div className="cx-grid2" style={{ alignItems: 'stretch' }}>
            <Reveal delay={80}>
              <article className="cx-card-indigo" style={{ height: '100%', boxSizing: 'border-box' }}>
                <h3 style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', margin: '0 0 18px' })}>
                  Our mission
                </h3>
                <p style={{ margin: 0, fontSize: 21, fontWeight: 700, lineHeight: 1.5, letterSpacing: '-0.01em' }}>
                  "To help Indian and global businesses grow through reliable execution systems, smart marketing,
                  strong branding, and technology-enabled operations."
                </p>
                <p style={{ margin: '20px 0 0', fontSize: 14.5, fontStyle: 'italic', color: 'rgba(244,242,236,.75)' }}>
                  Businesses deserve partners who care about results, not reports.
                </p>
              </article>
            </Reveal>
            <Reveal delay={140}>
              <article className="cx-card" style={{ height: '100%', boxSizing: 'border-box' }}>
                <h3 style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', margin: '0 0 18px' })}>
                  The 5-year vision
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 13 }}>
                  {VISION.map((v) => (
                    <li key={v} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, lineHeight: 1.55, color: 'rgba(23,21,26,.75)' }}>
                      <span aria-hidden="true" style={{ color: '#3DDC84', fontWeight: 900, flex: 'none' }}>✓</span>
                      {v}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 02 THE BROTHERS — yellow band ── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="The people" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Small team.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Massive output.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="cx-lead" style={{ maxWidth: 560, marginBottom: 54, color: 'rgba(23,21,26,.75)' }}>
              We're deliberately lean. Fewer people, deeper ownership, faster execution. Four brothers — Rahil, Rian,
              Ahmed, and Farhan — one shared obsession with winning.
            </p>
          </Reveal>

          {/* founder's note */}
          <Reveal delay={160}>
            <div className="cx-card" style={{ marginBottom: 28, boxSizing: 'border-box', padding: 'clamp(30px, 4vw, 48px)' }}>
              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 20 })}>
                {`A note from the founder — ${TEAM[0].handle}`}
              </div>
              <p style={{ margin: '0 0 22px', fontWeight: 900, fontSize: 'clamp(22px, 2.6vw, 30px)', lineHeight: 1.25, letterSpacing: '-0.02em', textTransform: 'uppercase', fontStretch: '115%' }}>
                Most agencies sell activity reports. We built ours on ownership and execution.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 860 }}>
                {LETTER.map((p) => (
                  <p key={p.slice(0, 24)} style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7, color: 'rgba(23,21,26,.82)' }}>{p}</p>
                ))}
              </div>
              <div style={{ margin: '24px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                <p style={{ margin: 0, fontWeight: 800, fontSize: 17, color: 'var(--indigo)' }}>
                  Full-service digital growth powered by senior specialists and measurable pipelines.
                </p>
                <DirectoryTrustBadges compact />
              </div>
            </div>
          </Reveal>

          {/* 5 leadership cards — balanced single row at 1440px with comfortable inner padding */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: 16 }}>
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 50}>
                <article className="cx-card" style={{ height: '100%', boxSizing: 'border-box', padding: '22px 20px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: 88, height: 88, borderRadius: 10, overflow: 'hidden', border: '1.5px solid #17151A', marginBottom: 18 }}>
                    <img src={m.avatar} alt={m.name} width={88} height={88} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }} />
                  </div>
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 8 })}>
                    {`${m.role} · ${m.handle}`}
                  </div>
                  <h3 style={{ fontWeight: 900, fontSize: 19, lineHeight: 1.18, letterSpacing: '-0.01em', margin: '0 0 10px' }}>{m.name}</h3>
                  <p style={{ margin: '0 0 16px', fontSize: 14, fontStyle: 'italic', lineHeight: 1.6, color: 'var(--ink-muted)', flex: 1 }}>{m.quote}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: `0 0 ${m.link ? 14 : 0}px`, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {m.owns.map((o) => (
                      <li key={o} className="cx-tag cx-tag-indigo">{o}</li>
                    ))}
                  </ul>
                  {m.link && (
                    <div style={{ paddingTop: 12, borderTop: '1px solid rgba(23,21,26,.12)' }}>
                      <Link to={m.link} className="cx-flink" style={{ ...mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', color: 'var(--indigo)' }) }}>
                        VIEW FULL PROFILE →
                      </Link>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 NUMBERS & LAWS — ink ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Numbers & laws" dark /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Receipts first.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Rules second.</span>
            </h2>
          </Reveal>

          {/* big stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '36px 28px', margin: '54px 0 72px' }}>
            {STATS.map(({ v, l }, i) => (
              <Reveal key={l} delay={i * 70}>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(40px, 4.6vw, 64px)', fontStretch: '122%', lineHeight: 1, letterSpacing: '-0.02em', color: '#FFD84D' }}>{v}</div>
                  <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', marginTop: 10, color: 'rgba(244,242,236,.6)' })}>{l}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* the 6 laws */}
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,242,236,.55)', marginBottom: 6 })}>
              How we operate — the 6 laws of Creativals
            </div>
          </Reveal>
          <div>
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 60} className="cx-sysrow" style={{ gridTemplateColumns: '90px 1fr 1.4fr' }}>
                <div style={{ fontWeight: 900, fontSize: 40, fontStretch: '120%', color: '#FFD84D' }}>{v.n}</div>
                <h3 style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.01em', margin: 0 }}>{v.title}</h3>
                <div className="cx-sysdesc" style={{ fontSize: 15, lineHeight: 1.55, color: 'rgba(244,242,236,.65)' }}>{v.desc}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 })}>
              Talk to the team
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 28 }}>
              Ready to stop guessing<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>and start growing?</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p style={{ margin: '0 0 36px', maxWidth: 480, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.85)' }}>
              Talk to the team. No pitch. Just a real conversation about your business.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a href={waLink('Hi! I read your About page and want to explore working together.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">
                Chat with Us on WhatsApp →
              </a>
              <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .75 })}>REPLY IN 2 HRS · NO COMMITMENT</span>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
