import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { PlatformLogoStrip, FeaturedProjectGrid } from '../components/visuals/ArchitectureVisuals';
import '../styles/pages/about.css';

const APPROACH_BUILDS = [
  { slug: 'glampinn-valley', casePath: '/case-studies/glampinn-valley', client: 'Glampinn Valley', domain: 'glampinnvalley.com', country: 'India', industry: 'Hospitality', summary: 'Phase 01-05 execution: hospitality UX build + direct availability funnel.', desktopImg: '/work/glampinn-valley-desktop.webp', mobileImg: '/work/glampinn-valley-mobile.webp', creditVerified: true },
  { slug: 'curlvee', casePath: '/case-studies/curlvee', client: 'CurlVee Techno Labs', domain: 'curlvee.co.in', country: 'India', industry: 'B2B Engineering', summary: 'Positioning, custom site engineering & structured R&D lead intake.', desktopImg: '/work/curlvee-desktop.webp', mobileImg: '/work/curlvee-mobile.webp', creditVerified: true },
  { slug: 'quick-cell-repairs', casePath: '/case-studies/quick-cell-repairs', client: 'Quick Cell Repairs', domain: 'quickcellrepairs.ca', country: 'Canada', industry: 'Burnaby Repair SEO', summary: 'Speed optimization, service pages & local BC conversion flows.', desktopImg: '/work/quick-cell-repairs-desktop.webp', mobileImg: '/work/quick-cell-repairs-mobile.webp', creditVerified: false },
];

const STEPS = [
  {
    n: '01', label: 'Diagnose', timeline: 'Day 1',
    headline: 'We find the leak before we add more water.',
    desc: 'Most businesses don\'t need more traffic. They need to stop bleeding. Before we do anything, we do a full audit of your business — website, ads, brand, competitors, and conversion chain.',
    bullets: ['Business model deep-dive', 'Website & funnel audit', 'Current ad performance review', 'Competitor intelligence scan', 'Growth bottleneck identification'],
  },
  {
    n: '02', label: 'Position', timeline: 'Week 1',
    headline: 'Clarity is a competitive advantage.',
    desc: 'We define exactly who you\'re talking to, what makes you different, and why someone should choose you over anyone else. This positioning layer is what most agencies completely skip.',
    bullets: ['Ideal customer definition', 'Unique value proposition', 'Offer refinement & packaging', 'Messaging hierarchy', 'Execution roadmap build'],
  },
  {
    n: '03', label: 'Build', timeline: 'Weeks 1–3',
    headline: 'Infrastructure before campaigns.',
    desc: 'We build the assets, systems, and infrastructure that campaigns actually need to convert — landing pages, automations, CRM flows, creative suites, and tracking setup. Most agencies skip this.',
    bullets: ['Landing pages & funnels', 'Ad creative production', 'CRM & automation setup', 'Tracking & pixel implementation', 'Offer packaging & pricing pages'],
  },
  {
    n: '04', label: 'Launch', timeline: 'Month 1',
    headline: 'Calculated ignition. Not random posting.',
    desc: 'Every launch is structured around clear objectives, measurable benchmarks, and test frameworks. We don\'t guess — we run controlled experiments from day one and read the data daily.',
    bullets: ['Campaign launch across channels', 'Creative A/B testing', 'Funnel entry optimization', 'Lead quality monitoring', 'Daily performance tracking'],
  },
  {
    n: '05', label: 'Optimize', timeline: 'Ongoing', close: true,
    headline: 'We never stop improving.',
    desc: 'The real work starts after launch. Weekly optimization, monthly reviews, quarterly strategy resets. We compound your results over time — turning good campaigns into growth machines.',
    bullets: ['Weekly creative refresh', 'CPL & ROAS improvement', 'Funnel conversion increase', 'Expansion into new channels', 'Quarterly strategic reset'],
  },
];

const TIMELINE = [
  { period: '7–14 days', milestone: 'Quick wins visible', desc: 'Early data signals, first leads or traffic uptick.' },
  { period: '30 days', milestone: 'Measurable momentum', desc: 'Campaigns stabilized, funnel optimized, lead quality improving.' },
  { period: '60–90 days', milestone: 'Strong growth patterns', desc: 'Consistent lead volume, ROAS improving, audience compounding.' },
  { period: '3–6 months', milestone: 'Market leadership', desc: 'Brand authority building, category dominance, scaling budget.' },
];

const WONT_DO = [
  'Vanity metrics with no business value',
  '"1000 leads guaranteed" promises',
  'Random posting without a documented strategy',
  'Overcharging for cookie-cutter deliverables',
  'Poor response times and delayed execution',
  'Monthly PDF reports instead of actual results',
  'Trend-chasing with zero ROI accountability',
];

const TOOLS = [
  { cat: 'Marketing', items: ['Meta Ads Manager', 'Google Ads', 'Google Analytics 4', 'Search Console'] },
  { cat: 'Creative', items: ['Figma', 'Adobe Suite', 'Canva Pro', 'CapCut Pro'] },
  { cat: 'Operations', items: ['Zoho Ecosystem', 'Google Workspace', 'WhatsApp Business API'] },
  { cat: 'Web & Dev', items: ['WordPress', 'Elementor Pro', 'React / Next.js', 'Vite'] },
];

const ApproachPage = () => {
  useSEO({
    title: 'Growth Marketing Strategy & Execution | Creativals',
    description: 'The Creativals Growth Engine™ — a 5-step digital marketing and engineering framework built for predictable pipeline growth across India and global markets.',
    keywords: 'growth marketing strategy, digital marketing framework, full funnel lead generation process, conversion optimization system',
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">Proprietary system · 5 steps · One outcome</p>
            <h1 className="h1">
              The Creativals <br />
              <em>Growth Engine™</em>
            </h1>
            <p className="lede">
              A 5-step framework built to turn business chaos into predictable, compounding growth. Not a checklist,
              a system.
            </p>
            <p className="lede">
              {'Most agencies ask '}<em>"What service do you want?"</em>{', We ask '}
              <strong>"Where is your business leaking growth?"</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ── 01 THE 5 STEPS ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The framework</SecLabel>
            <h2 className="h2">
              Five steps.<br />
              <span className="dim">Zero guesswork<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                This is the exact sequence we run for every client. Each step earns the next, no campaigns before
                infrastructure, no scaling before signal.
              </p>
            </div>
          </Rv>

          <div className="flow">
            {STEPS.map((s) => (
              <Rv key={s.n} as="article" className="flow-row">
                <div className="flow-n">{s.n}</div>
                <div>
                  <div className="pt-k">{s.label}</div>
                  <h3 className="flow-t">{noDash(s.headline)}</h3>
                </div>
                <div className="flow-d">
                  <p>{noDash(s.desc)}</p>
                  <ul>
                    {s.bullets.map((b, bi) => (
                      <li key={b}>{bi > 0 ? `· ${b}` : b}</li>
                    ))}
                  </ul>
                </div>
                <div className={`flow-tag${s.close ? ' is-on' : ''}`}>
                  {s.timeline}
                </div>
              </Rv>
            ))}
          </div>

          <Rv className="steps-cta">
            <a href={waLink('Hi! I want to run the Creativals Growth Engine for my business.')} target="_blank" rel="noreferrer" className="btn btn-ink">
              Run this for my business <Arr />
            </a>
            <span className="fine">FREE AUDIT · NO COMMITMENT · REPLY IN 2 HRS</span>
          </Rv>
        </div>
      </section>

      {/* ── 02 PRINCIPLES ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Operating principles</SecLabel>
            <h2 className="h2">
              How it plays out.<br />
              <span className="dim">And what we refuse<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Depends on your offer, budget, and market, but here's what typically happens, the boundaries that keep
                our quality consistent, and the stack we run it all on.
              </p>
            </div>
          </Rv>

          {/* results timeline */}
          <div className="pts pts-4">
            {TIMELINE.map((t) => (
              <Rv as="article" className="pt" key={t.period}>
                <div className="pt-k">{t.period}</div>
                <h3 className="pt-t">{t.milestone}</h3>
                <p>{t.desc}</p>
              </Rv>
            ))}
          </div>

          {/* hard nos + stack */}
          <div className="duo gap-top">
            <Rv as="article" className="panel">
              <div className="panel-k">
                Our hard nos
              </div>
              <h3 className="panel-t">
                What we deliberately refuse to do.
              </h3>
              <ul className="marks">
                {WONT_DO.map((w) => (
                  <li key={w}>
                    <span aria-hidden="true" className="mark">✗</span>
                    {w}
                  </li>
                ))}
              </ul>
              <p className="fine">
                Most agencies do this. We don't. These boundaries are what keep our quality, and your results, consistent.
              </p>
            </Rv>
            <Rv as="article" className="panel">
              <div className="panel-k">
                Our stack
              </div>
              <h3 className="panel-t">
                Professional-grade tools. Measurable outcomes.
              </h3>
              <div className="stack">
                {TOOLS.map((g) => (
                  <div key={g.cat}>
                    <div className="panel-k">{g.cat}</div>
                    <ul>
                      {g.items.map((item) => (
                        <li key={item}>{`· ${item}`}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="panel-end">
                <PlatformLogoStrip heading="Integrated Engineering & Automation Stack" />
              </div>
            </Rv>
          </div>

          <div>
            <div className="sub-h">
              THE GROWTH ENGINE™ IN PRODUCTION
            </div>
            <FeaturedProjectGrid items={APPROACH_BUILDS} columns={3} />
          </div>
        </div>
      </section>

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Start with a free audit</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to run the<br />
              <span className="dim">growth engine™?</span>
            </h2>
            <p className="lede">
              Start with a free audit. We'll tell you exactly where your biggest growth opportunity is.
            </p>
            <div className="cta-row">
              <a href={waLink('Hi! I want to run the Creativals Growth Engine for my business.')} target="_blank" rel="noreferrer" className="btn btn-paper">
                Start My Free Audit <Arr />
              </a>
              <span className="fine">100% FREE · KEEP THE PLAN EITHER WAY</span>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default ApproachPage;
