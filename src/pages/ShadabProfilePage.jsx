import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';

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
      {/* ── HERO SECTION ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 90 }}>
          <Reveal immediate>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 })}>
              <span className="cx-dot" />
              Inside Creativals · Executive Profile · @shadab
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div>
              <Reveal immediate>
                <h1 className="cx-display cx-h1" style={{ marginBottom: 16 }}>
                  Syed Ahmed Ali Shadab
                </h1>
              </Reveal>
              <Reveal immediate>
                <div style={{ fontSize: 'clamp(18px, 2.2vw, 24px)', fontWeight: 700, color: '#FFD84D', marginBottom: 24, fontStyle: 'italic' }}>
                  Chief Marketing Officer · Growth & Brand Strategist
                </div>
              </Reveal>
              <Reveal immediate>
                <p style={{ margin: '0 0 32px', fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.92)', maxWidth: 540 }}>
                  Spearheading marketing strategy and brand scaling at Creativals. Shadab connects bold market vision with relentless execution to engineer compounding business growth.
                </p>
              </Reveal>
              <Reveal immediate>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <a
                    href="https://www.linkedin.com/in/shadab-farzeen-861758374/"
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg cx-btn-yellow"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  >
                    LinkedIn Profile ↗
                  </a>
                  <a
                    href={waLink('Hi Shadab! I read your profile on Creativals and want to discuss marketing strategy and business growth.')}
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg"
                    style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
                  >
                    Strategy Consult with Shadab →
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Profile Avatar Card */}
            <Reveal delay={120}>
              <div
                className="cx-card tilt-r"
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
                    src="/shadab.webp"
                    alt="Syed Ahmed Ali Shadab"
                    width="380"
                    height="380"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 8 })}>
                  MARKETING VISION
                </div>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.4, fontStyle: 'italic' }}>
                  "Growth begins where vision meets execution."
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 18 }}>
                  <span className="cx-tag cx-tag-indigo">Marketing Strategy</span>
                  <span className="cx-tag cx-tag-indigo">Brand Scaling</span>
                  <span className="cx-tag cx-tag-indigo">Market Expansion</span>
                  <span className="cx-tag cx-tag-indigo">Campaigns</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 1 — MARKETING APPROACH ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The Marketing Vision" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 28 }}>
              Where vision meets execution.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Engineered for scale.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ alignItems: 'start', marginBottom: 56 }}>
            <Reveal delay={120}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p className="cx-lead" style={{ fontSize: 19, fontWeight: 600, color: '#17151A' }}>
                  Syed Ahmed Ali Shadab leads marketing vision and global brand expansion at Creativals, turning strategic positioning into high-velocity customer acquisition.
                </p>
                <p className="cx-lead">
                  Shadab believes that growth is not an accident — it is the direct outcome of aligning long-term market vision with ruthless daily execution across every customer touchpoint.
                </p>
                <p className="cx-lead">
                  From entering competitive international markets to architecting omni-channel campaigns that dominate digital spaces, Shadab ensures that brands achieve sustainable category leadership.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="cx-card tilt-l" style={{ boxSizing: 'border-box', padding: 32 }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 18 })}>
                  Strategic Expertise
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>Global Market Expansion:</strong> Positioning brands for rapid cross-border expansion and category leadership.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>Integrated Marketing Strategy:</strong> Aligning paid media, organic channels, and brand storytelling into a unified revenue engine.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>High-Impact Campaigns:</strong> Designing and executing multi-platform campaigns that capture market share.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>Ecosystem & Strategic Growth:</strong> Building enduring brand partnerships and scalable customer acquisition systems.</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 2 — MARKETING PILLARS (YELLOW) ── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Strategic Pillars" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 40 }}>
              Methodologies Shadab uses to<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>turn vision into reality.</span>
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {SHADAB_PILLARS.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 80}>
                <div className="cx-card" style={{ height: '100%', boxSizing: 'border-box', padding: 28 }}>
                  <div style={{ fontWeight: 900, fontSize: 32, color: '#4F46E5', marginBottom: 12 }}>{p.num}</div>
                  <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 10 }}>{p.title}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.75)' }}>{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3 — METRICS & LAWS (DARK) ── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Leadership Impact" yellow /></Reveal>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '36px 28px', margin: '40px 0 72px' }}>
            {SHADAB_METRICS.map((m, idx) => (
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
              Shadab's Strategic Laws
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {SHADAB_LAWS.map((law, idx) => (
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

      {/* ── SECTION 4 — PLAYBOOKS & EXECUTIVE Q&A ── */}
      <LeadershipPlaybooksSection
        name="Syed Ahmed Ali Shadab"
        subtitle="across global markets."
        intro="Explore Creativals’ Hyderabad agency strategy, B2B/B2C sales pipeline frameworks, and multi-market expansion playbooks directed by Syed Ahmed Ali Shadab."
        guides={SHADAB_GUIDES}
        faqs={SHADAB_FAQS}
        excludePath="/syed-ahmed-ali-shadab"
        mono={mono}
      />

      {/* ── SECTION 5 — CONTACT / CTA ── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 })}>
              <span className="cx-dot" />
              Connect with Shadab
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 28 }}>
              Ready to turn your vision<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>into market dominance?</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ margin: '0 0 36px', maxWidth: 500, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.88)' }}>
              Connect with Shadab on LinkedIn or reach out directly to discuss high-level marketing strategy and business growth.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="https://www.linkedin.com/in/shadab-farzeen-861758374/"
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                LinkedIn Profile ↗
              </a>
              <a
                href={waLink('Hi Shadab! I read your profile on Creativals and want to consult on marketing strategy.')}
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg"
                style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
              >
                WhatsApp Strategy Consult →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ShadabProfilePage;
