import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { aboutPageSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { PROOF_FACTS } from '../config/organization';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import '../styles/pages/about.css';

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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Inside Creativals · Est. 2019 · Hyderabad, India</p>
            <h1 className="h1">
              We don't run campaigns. <br />
              <em>We build growth engines<Dot /></em>
            </h1>
            <p className="lede">
              Creativals was born from one frustration, watching businesses bleed money on agencies that measured
              success in posts and impressions, not revenue. We exist to change that.
            </p>
            <div className="phero-cta">
              <a href={waLink('Hi! I want to know more about Creativals.')} target="_blank" rel="noreferrer" className="btn btn-ink">
                Talk to the Team <Arr />
              </a>
              <span className="fine">NO PITCH · JUST A REAL CONVERSATION</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 STORY & MISSION ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The origin story</SecLabel>
            <h2 className="h2">
              Built from frustration.<br />
              <span className="dim">Driven by results<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                Rahil founded Creativals in 2019 with a clear vision, not to run another agency, but to build a
                company that creates <em>measurable business growth</em> through systems, execution, and modern technology.
              </p>
              <p>
                The turning point was watching business after business waste money on agencies obsessed with vanity
                metrics, slow execution, and zero accountability. They got reports. They needed results.
              </p>
              <p>
                Creativals started lean, websites, branding, and marketing, built on referrals and reputation. Over
                six years, it evolved into a full-scale execution partner for businesses across India and beyond.
              </p>
            </Rv>
            <Rv as="article" className="panel">
              <h3 className="panel-k">
                What we were built to fix
              </h3>
              <ul className="marks">
                {AGENCY_SINS.map((s) => (
                  <li key={s}>
                    <span aria-hidden="true" className="mark">✗</span>
                    {s}
                  </li>
                ))}
              </ul>
              <div className="panel-end">
                <span className="mark mark-ok">✓</span> Creativals is the antidote to all of the above.
              </div>
            </Rv>
          </div>

          {/* mission + vision */}
          <div className="duo" style={{ marginTop: 'clamp(20px, 2.4vw, 36px)' }}>
            <Rv as="article" className="panel panel-navy">
              <h3 className="panel-k">
                Our mission
              </h3>
              <p className="panel-quote">
                "To help Indian and global businesses grow through reliable execution systems, smart marketing,
                strong branding, and technology-enabled operations."
              </p>
              <p className="fine">
                Businesses deserve partners who care about results, not reports.
              </p>
            </Rv>
            <Rv as="article" className="panel">
              <h3 className="panel-k">
                The 5-year vision
              </h3>
              <ul className="marks">
                {VISION.map((v) => (
                  <li key={v}>
                    <span aria-hidden="true" className="mark mark-ok">✓</span>
                    {v}
                  </li>
                ))}
              </ul>
            </Rv>
          </div>
        </div>
      </section>

      {/* ── 02 THE PEOPLE ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">The people</SecLabel>
            <h2 className="h2">
              Small team.<br />
              <span className="dim">Massive output<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                We're deliberately lean. Fewer people, deeper ownership, faster execution. Four brothers, Rahil, Rian,
                Ahmed, and Farhan, one shared obsession with winning.
              </p>
            </div>
          </Rv>

          {/* founder's note */}
          <Rv className="panel">
            <div className="panel-k">
              {`A note from the founder, ${TEAM[0].handle}`}
            </div>
            <p className="panel-big">
              Most agencies sell activity reports. We built ours on ownership and execution.
            </p>
            <div className="panel-copy">
              {LETTER.map((p) => (
                <p key={p.slice(0, 24)}>{noDash(p)}</p>
              ))}
            </div>
            <div className="panel-row">
              <p>
                Full-service digital growth powered by senior specialists and measurable pipelines.
              </p>
              <DirectoryTrustBadges compact />
            </div>
          </Rv>

          {/* 5 leadership cards */}
          <div className="crew gap-top">
            {TEAM.map((m) => (
              <article className="person" key={m.name}>
                <div className="person-img">
                  <img src={m.avatar} alt={m.name} width={88} height={88} loading="lazy" decoding="async" />
                </div>
                <div className="crew-k">
                  {`${m.role} · ${m.handle}`}
                </div>
                <h3 className="person-n">{m.name}</h3>
                <p className="crew-q">{m.quote}</p>
                <ul className="crew-tags">
                  {m.owns.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                {m.link && (
                  <div className="crew-go">
                    <Link to={m.link} className="tlink">
                      VIEW FULL PROFILE <Arr />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 03 NUMBERS & LAWS ── */}
      <section className="sec sec-lav nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="03">Numbers &amp; laws</SecLabel>
            <h2 className="h2">
              Receipts first.<br />
              <span className="dim">Rules second<Dot /></span>
            </h2>
          </Rv>

          {/* big stats */}
          <div className="stats">
            {STATS.map(({ v, l }) => (
              <Rv className="stat" key={l}>
                <div className="stat-v">{v}</div>
                <div className="stat-l">{l}</div>
              </Rv>
            ))}
          </div>

          {/* the 6 laws */}
          <div className="sub-h">
            How we operate, the 6 laws of Creativals
          </div>
          <div className="laws">
            {VALUES.map((v) => (
              <Rv className="law has-n" key={v.n}>
                <div className="law-n">{v.n}</div>
                <h3 className="law-t">{v.title}</h3>
                <div className="law-d">{v.desc}</div>
              </Rv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Talk to the team</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to stop guessing<br />
              <span className="dim">and start growing?</span>
            </h2>
            <p className="lede">
              Talk to the team. No pitch. Just a real conversation about your business.
            </p>
            <div className="cta-row">
              <a href={waLink('Hi! I read your About page and want to explore working together.')} target="_blank" rel="noreferrer" className="btn btn-paper">
                Chat with Us on WhatsApp <Arr />
              </a>
              <span className="fine">REPLY IN 2 HRS · NO COMMITMENT</span>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default AboutPage;
