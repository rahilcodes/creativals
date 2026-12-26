import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';
import '../styles/pages/about.css';

const SHADAB_GUIDES = [
  {
    to: '/digital-marketing-agency-hyderabad',
    tag: 'GROWTH HUB',
    title: 'Hyderabad Full-Funnel Growth Systems',
    desc: 'Unified paid media, SEO, web engineering, and CRM follow-up under one roof.',
  },
  {
    to: '/services/lead-generation-funnels',
    tag: 'PIPELINE FUNNELS',
    title: 'Lead Qualification & Sales Funnels',
    desc: 'Offer positioning and multi-step funnels filtering prospects before sales calls.',
  },
  {
    to: '/industries/fitness',
    tag: 'LOCAL VERTICALS',
    title: 'Membership & Multi-Branch Scaling',
    desc: 'Local member acquisition and retention playbooks for wellness and studio brands.',
  },
  {
    to: '/blog/digital-marketing-for-hospitals-real-estate-hyderabad',
    tag: 'SECTOR STRATEGY',
    title: 'Healthcare & Real Estate Growth',
    desc: 'Compliance-aware patient trust and high-ticket real estate site-visit pipelines.',
  },
];

const SHADAB_FAQS = [
  {
    q: 'What strategic role does Syed Ahmed Ali Shadab hold at Creativals?',
    a: 'As Chief Marketing Officer, Syed Ahmed Ali Shadab leads market positioning, multi-channel campaign orchestration, strategic brand partnerships, and international client expansion across India, US, UAE, UK, and APAC.',
  },
  {
    q: 'How does Creativals transition brands from isolated ad tests to predictable scale?',
    a: 'We align offer positioning, conversion landing architecture, creator social proof, and sales CRM feedback loops before increasing ad budgets across markets.',
  },
  {
    q: 'Which industries benefit most from Creativals cross-channel growth orchestration?',
    a: 'High-consideration sectors including healthcare groups, educational campuses, real estate developers, hospitality brands, B2B SaaS, and scaling D2C brands see the strongest compounding gains.',
  },
];

const SHADAB_PILLARS = [
  {
    num: '01',
    title: 'Strategic Market Expansion',
    desc: 'Leading high-level market positioning, global outreach campaigns, and competitive market entry strategies for hyper-growth brands.',
  },
  {
    num: '02',
    title: 'Vision-to-Execution Frameworks',
    desc: 'Transforming ambitious brand growth visions into structured, measurable marketing roadmaps that drive predictable revenue.',
  },
  {
    num: '03',
    title: 'Brand & Campaign Scaling',
    desc: 'Orchestrating cross-channel marketing campaigns, high-impact brand initiatives, and multi-market customer acquisition funnels.',
  },
  {
    num: '04',
    title: 'Strategic Partnerships & Alliances',
    desc: 'Building high-leverage strategic partnerships, enterprise client relationships, and ecosystem collaborations.',
  },
];

const SHADAB_METRICS = [
  { value: 'Est. 2019', label: 'Execution Leadership' },
  { value: '192+', label: 'Client Accounts Supported' },
  { value: '7', label: 'International Markets Reached' },
  { value: '100%', label: 'Asset Ownership Model' },
];

const SHADAB_LAWS = [
  { title: 'Vision Meets Execution', desc: 'Ideas without execution are hallucinations. True growth only happens when strategic vision is executed relentlessly.' },
  { title: 'Market Positioning is Power', desc: 'How you position in the market dictates your pricing power, customer loyalty, and sustainable growth.' },
  { title: 'Velocity with Precision', desc: 'Speed wins in modern marketing, but speed without strategic clarity wastes capital.' },
  { title: 'Customer-Centric Growth', desc: 'Every high-performing marketing system begins and ends with a deep understanding of the customer.' },
];

const ShadabProfilePage = () => {
  useSEO({
    title: 'Syed Ahmed Ali Shadab | CMO at Creativals',
    description: 'Meet Syed Ahmed Ali Shadab, Chief Marketing Officer at Creativals. Leading global marketing strategy, brand expansion, and execution-driven growth.',
    keywords: 'Syed Ahmed Ali Shadab, Shadab Creativals, Chief Marketing Officer Creativals, CMO Hyderabad, growth marketing, brand expansion, digital marketing executive',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://creativals.com/syed-ahmed-ali-shadab#person',
        name: 'Syed Ahmed Ali Shadab',
        alternateName: 'Shadab',
        jobTitle: 'Chief Marketing Officer',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://creativals.com/#organization',
          name: 'Creativals',
          url: 'https://creativals.com',
        },
        url: 'https://creativals.com/syed-ahmed-ali-shadab',
        image: 'https://creativals.com/shadab.webp',
        sameAs: [
          'https://www.linkedin.com/in/shadab-farzeen-861758374/',
        ],
        knowsAbout: [
          'Omnichannel Growth Strategy',
          'Market Positioning',
          'Enterprise Lead Funnels',
          'Brand Scaling',
          'International Client Expansion',
        ],
        description: 'Chief Marketing Officer at Creativals. Leading marketing strategy, brand expansion, cross-channel campaigns, and high-impact growth execution.',
      },
      faqSchema(SHADAB_FAQS),
    ].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">Inside Creativals · Executive Profile · @shadab</p>
            <h1 className="h1">Syed Ahmed Ali Shadab</h1>
            <div className="h1-sub">Chief Marketing Officer · Growth & Brand Strategist</div>
            <p className="lede">
              Spearheading marketing strategy and brand scaling at Creativals. Shadab connects bold market vision with relentless execution to engineer compounding business growth.
            </p>
            <div className="phero-cta">
              <a className="btn btn-ink" href="https://www.linkedin.com/in/shadab-farzeen-861758374/" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-line" href={waLink('Hi Shadab! I read your profile on Creativals and want to discuss marketing strategy and business growth.')} target="_blank" rel="noreferrer">
                Strategy Consult with Shadab <Arr />
              </a>
            </div>
          </div>

          {/* Portrait panel */}
          <div className="panel portrait">
            <div className="portrait-img">
              <img src="/shadab.webp" alt="Syed Ahmed Ali Shadab" width="380" height="380" />
            </div>
            <div className="panel-k">MARKETING VISION</div>
            <p className="portrait-q">"Growth begins where vision meets execution."</p>
            <div className="pills caps">
              <span>Marketing Strategy</span>
              <span>Brand Scaling</span>
              <span>Market Expansion</span>
              <span>Campaigns</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · STORY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The Marketing Vision</SecLabel>
            <h2 className="h2">
              Where vision meets execution.<br />
              <span className="dim">Engineered for scale<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                Syed Ahmed Ali Shadab leads marketing vision and global brand expansion at Creativals, turning strategic positioning into high-velocity customer acquisition.
              </p>
              <p>
                Shadab believes that growth is not an accident, it is the direct outcome of aligning long-term market vision with ruthless daily execution across every customer touchpoint.
              </p>
              <p>
                From entering competitive international markets to architecting omni-channel campaigns that dominate digital spaces, Shadab ensures that brands achieve sustainable category leadership.
              </p>
            </Rv>

            <Rv className="panel">
              <div className="panel-k">Strategic Expertise</div>
              <div className="marks">
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Global Market Expansion:</strong> Positioning brands for rapid cross-border expansion and category leadership.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Integrated Marketing Strategy:</strong> Aligning paid media, organic channels, and brand storytelling into a unified revenue engine.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>High-Impact Campaigns:</strong> Designing and executing multi-platform campaigns that capture market share.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Ecosystem & Strategic Growth:</strong> Building enduring brand partnerships and scalable customer acquisition systems.</span>
                </div>
              </div>
            </Rv>
          </div>
        </div>
      </section>

      {/* ── 02 · PILLARS ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Strategic Pillars</SecLabel>
            <h2 className="h2">
              Methodologies Shadab uses to<br />
              <span className="dim">turn vision into reality<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-2">
            {SHADAB_PILLARS.map((p) => (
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
          <SecLabel n="03">Leadership Impact</SecLabel>

          <div className="stats stats-4" style={{ marginTop: 28 }}>
            {SHADAB_METRICS.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{m.label}</div>
              </Rv>
            ))}
          </div>

          <div className="sub-h">Shadab's Strategic Laws</div>

          <div className="laws">
            {SHADAB_LAWS.map((law) => (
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
        name="Syed Ahmed Ali Shadab"
        subtitle="across global markets."
        intro="Explore Creativals’ Hyderabad agency strategy, B2B/B2C sales pipeline frameworks, and multi-market expansion playbooks directed by Syed Ahmed Ali Shadab."
        guides={SHADAB_GUIDES}
        faqs={SHADAB_FAQS}
        excludePath="/syed-ahmed-ali-shadab"
      />

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Connect with Shadab</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to turn your vision<br />
              <span className="dim">into market dominance?</span>
            </h2>
            <p className="lede">
              Connect with Shadab on LinkedIn or reach out directly to discuss high-level marketing strategy and business growth.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href="https://www.linkedin.com/in/shadab-farzeen-861758374/" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-ghost" href={waLink('Hi Shadab! I read your profile on Creativals and want to consult on marketing strategy.')} target="_blank" rel="noreferrer">
                WhatsApp Strategy Consult <Arr />
              </a>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default ShadabProfilePage;
