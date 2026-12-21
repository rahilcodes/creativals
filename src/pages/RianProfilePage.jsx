import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { Reveal, SecNum, waLink, mono } from '../components/ui/primitives';
import { PROOF_FACTS } from '../config/organization';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';

const RIAN_GUIDES = [
  {
    to: '/services/ai-chatbots',
    tag: 'AI SYSTEMS',
    title: 'AI Chatbots & Automated Support',
    desc: '24/7 qualification agents grounded on business documentation and CRM handoff rules.',
  },
  {
    to: '/services/workflow-automations',
    tag: 'N8N & ZAPIER',
    title: 'Workflow & CRM Automations',
    desc: 'Zero-gap routing pipelines syncing Meta, Google Ads, WhatsApp, Zoho, and HubSpot.',
  },
  {
    to: '/blog/enterprise-web-portal-architecture',
    tag: 'PORTAL ENGINEERING',
    title: 'High-Concurrency Web Portals',
    desc: 'Elasticsearch, role-based access control, and scalable database architecture.',
  },
  {
    to: '/blog/ai-automation-workflows-for-smes-hyderabad',
    tag: 'SME PLAYBOOK',
    title: 'AI Workflow Systems for Growing Teams',
    desc: 'Practical automation blueprints reducing manual admin overhead and response delays.',
  },
];

const RIAN_FAQS = [
  {
    q: 'What technology systems does Mohammed Rian Azeez lead at Creativals?',
    a: 'Mohammed Rian Azeez oversees custom React and Next.js application architecture, high-concurrency web portals, self-hosted n8n workflow automations, API middleware integrations, and domain-grounded AI chatbots.',
  },
  {
    q: 'Why does Creativals build custom web code instead of off-the-shelf templates?',
    a: 'Pre-built multi-purpose themes carry render-blocking scripts and plugin vulnerabilities that hurt mobile Core Web Vitals. Custom code achieves sub-second speed, clean structured data, and tailors cleanly to CRM and portal workflows.',
  },
  {
    q: 'How quickly can businesses deploy WhatsApp and CRM workflow automation?',
    a: 'Core lead capture routing, HubSpot/Zoho pipeline sync, and WhatsApp Business API notification sequences are typically engineered, tested, and launched within 1 to 3 weeks.',
  },
];

const TECH_PILLARS = [
  {
    num: '01',
    title: 'Custom Web Architecture',
    desc: 'Zero-template, high-performance web applications built on React, Next.js, and Vite for instant load times and maximal conversions.',
  },
  {
    num: '02',
    title: 'AI Ops & Intelligent Agents',
    desc: 'Deploying conversational AI chatbots and automated support engines trained on proprietary business data to capture leads 24/7.',
  },
  {
    num: '03',
    title: 'Workflow & CRM Automation',
    desc: 'Eliminating repetitive manual labor by stitching together CRMs, messaging channels, and payment gateways into seamless automated pipelines.',
  },
  {
    num: '04',
    title: 'Cloud Systems & Infrastructure',
    desc: 'Hardened cloud servers with automated backups, edge caching, and 99.9% uptime guarantees engineered for heavy ad traffic spikes.',
  },
];

const IMPACT_METRICS = [
  { value: `${PROOF_FACTS.verifiedClientProfiles}+`, label: 'Verified Client Profiles' },
  { value: 'React/WP', label: 'Full-Stack Delivery' },
  { value: 'Sub-2s', label: 'LCP Speed Standard' },
  { value: '100%', label: 'Day-1 Code Ownership' },
];

const TECH_LAWS = [
  { title: 'Speed is a Feature', desc: 'Every 100ms delay costs revenue. We build systems optimized for instantaneous response.' },
  { title: 'Automate What You Repeat', desc: 'If a task happens more than twice a week, code should handle it — not a human.' },
  { title: 'Architecture Over Aesthetics', desc: 'Stunning visuals are useless if the backend breaks under traffic. We build solid foundations first.' },
  { title: 'Data Integrity Always', desc: 'Clean tracking, reliable attribution, and centralized data pipelines guide every decision.' },
];

const RianProfilePage = () => {
  useSEO({
    title: 'Mohammed Rian Azeez | Head of Tech at Creativals',
    description: 'Meet Mohammed Rian Azeez, Head of Tech & Systems at Creativals. Engineering automated growth engines, custom web architectures, and AI ops.',
    keywords: 'Mohammed Rian Azeez, Rian Azeez, Head of Tech Creativals, Creativals tech, AI automation hyderabad, custom web development',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://creativals.com/mohammed-rian-azeez#person',
        name: 'Mohammed Rian Azeez',
        alternateName: 'Rian Azeez',
        jobTitle: 'Head of Tech & Systems',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://creativals.com/#organization',
          name: 'Creativals',
          url: 'https://creativals.com',
        },
        url: 'https://creativals.com/mohammed-rian-azeez',
        image: 'https://creativals.com/rian.webp',
        sameAs: [
          'https://in.linkedin.com/in/mohammed-rian-azeez',
        ],
        knowsAbout: [
          'React & Vite Engineering',
          'Enterprise Web Portals',
          'n8n Workflow Automation',
          'REST & Webhook API Integrations',
          'AI Chatbots',
          'Cloud Infrastructure',
        ],
        description: 'Head of Tech & Systems at Creativals. Architecting automated business growth engines, custom web platforms, AI chatbots, and high-uptime cloud infrastructure.',
      },
      faqSchema(RIAN_FAQS),
    ].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO SECTION ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 90 }}>
          <Reveal immediate>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 })}>
              Inside Creativals · Executive Profile · @rian
            </div>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', alignItems: 'center' }}>
            <div>
              <Reveal immediate>
                <h1 className="cx-display cx-h1" style={{ marginBottom: 16 }}>
                  Mohammed Rian Azeez
                </h1>
              </Reveal>
              <Reveal immediate>
                <div style={{ fontSize: 'clamp(18px, 2.2vw, 24px)', fontWeight: 700, color: '#FFD84D', marginBottom: 24, fontStyle: 'italic' }}>
                  Head of Tech & Systems · Co-Founder
                </div>
              </Reveal>
              <Reveal immediate>
                <p style={{ margin: '0 0 32px', fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.92)', maxWidth: 540 }}>
                  Architecting the technical backbone of Creativals. Rian transforms complex business operations into high-speed, automated execution systems that scale revenue effortlessly.
                </p>
              </Reveal>
              <Reveal immediate>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <a
                    href="https://in.linkedin.com/in/mohammed-rian-azeez"
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg cx-btn-yellow"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  >
                    LinkedIn Profile ↗
                  </a>
                  <a
                    href={waLink('Hi Rian! I read your profile on Creativals and want to discuss a tech project.', '+919701633754')}
                    target="_blank"
                    rel="noreferrer"
                    className="cx-btn cx-btn-lg"
                    style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
                  >
                    Contact Rian →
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
                    src="/rian.webp"
                    alt="Mohammed Rian Azeez"
                    width="380"
                    height="380"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 8 })}>
                  CORE PHILOSOPHY
                </div>
                <p style={{ margin: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.4, fontStyle: 'italic' }}>
                  "If it can be automated, it should be."
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 18 }}>
                  <span className="cx-tag cx-tag-indigo">Development</span>
                  <span className="cx-tag cx-tag-indigo">Automation</span>
                  <span className="cx-tag cx-tag-indigo">Systems</span>
                  <span className="cx-tag cx-tag-indigo">AI Ops</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 1 — MINDSET & STORY ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="The Engineer's Mindset" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 28 }}>
              Engineering execution.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Eliminating friction.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ alignItems: 'start', marginBottom: 56 }}>
            <Reveal delay={120}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p className="cx-lead" style={{ fontSize: 19, fontWeight: 600, color: '#17151A' }}>
                  As Head of Tech & Systems at Creativals, Mohammed Rian Azeez leads the architecture of custom websites, automated marketing funnels, AI chatbots, and enterprise CRM integrations.
                </p>
                <p className="cx-lead">
                  While traditional agencies rely on slow manual processes and fragmented tools, Rian built Creativals' proprietary engineering stack. Every system is built to minimize human error, automate lead routing, and ensure maximum conversion rates.
                </p>
                <p className="cx-lead">
                  From scaling web platforms that handle heavy ad surges to deploying conversational AI that pre-qualifies prospects 24/7, Rian ensures our clients' technical infrastructure functions as a revenue engine.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="cx-card" style={{ boxSizing: 'border-box' }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 20 })}>
                  Key Leadership Focus
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>Custom Web Development:</strong> React, Next.js, and lightweight headless architecture.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>Workflow Automation:</strong> End-to-end CRM, messaging, and database syncing.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>AI Support Agents:</strong> Intelligent lead qualification and automated WhatsApp closing.</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, fontSize: 15, color: 'rgba(23,21,26,.8)' }}>
                    <span style={{ color: '#3DDC84', fontWeight: 900 }}>✓</span>
                    <span><strong>DevOps & Infrastructure:</strong> 99.9% uptime managed cloud hosting and security monitoring.</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 2 — CORE PILLARS (YELLOW) ── */}
      <section style={{ background: '#FFD84D', color: '#17151A', borderTop: '4px solid #17151A', borderBottom: '4px solid #17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Capabilities" yellow /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 40 }}>
              Systems Rian builds for<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Creativals & global brands.</span>
            </h2>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {TECH_PILLARS.map((p, idx) => (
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
          <Reveal><SecNum n="03" label="Performance & Laws" yellow /></Reveal>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '36px 28px', margin: '40px 0 72px' }}>
            {IMPACT_METRICS.map((m, idx) => (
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
              Engineering Laws Followed By Rian
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {TECH_LAWS.map((law, idx) => (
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
        name="Mohammed Rian Azeez"
        subtitle="by Rian’s tech team."
        intro="Explore core web engineering architectures, automated lead routing playbooks, and domain-grounded AI agents designed under Mohammed Rian Azeez."
        guides={RIAN_GUIDES}
        faqs={RIAN_FAQS}
        excludePath="/mohammed-rian-azeez"
        mono={mono}
      />

      {/* ── SECTION 5 — CONTACT / CTA ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 })}>
              Connect with Rian
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2-xl" style={{ marginBottom: 28 }}>
              Need custom tech<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>or automated systems?</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ margin: '0 0 36px', maxWidth: 500, fontSize: 18, lineHeight: 1.55, color: 'rgba(244,242,236,.88)' }}>
              Connect with Rian on LinkedIn or start a conversation with the Creativals engineering team.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a
                href="https://in.linkedin.com/in/mohammed-rian-azeez"
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg cx-btn-yellow"
              >
                LinkedIn Profile ↗
              </a>
              <a
                href={waLink('Hi Rian! I read your profile on Creativals and want to consult on website and automation tech.', '+919701633754')}
                target="_blank"
                rel="noreferrer"
                className="cx-btn cx-btn-lg"
                style={{ background: 'rgba(244,242,236,.12)', color: '#F4F2EC', border: '1px solid rgba(244,242,236,.25)' }}
              >
                WhatsApp Tech Consult →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default RianProfilePage;
