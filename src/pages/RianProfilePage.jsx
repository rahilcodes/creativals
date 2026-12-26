import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { PROOF_FACTS } from '../config/organization';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';
import '../styles/pages/about.css';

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
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">Inside Creativals · Executive Profile · @rian</p>
            <h1 className="h1">Mohammed Rian Azeez</h1>
            <div className="h1-sub">Head of Tech & Systems · Co-Founder</div>
            <p className="lede">
              Architecting the technical backbone of Creativals. Rian transforms complex business operations into high-speed, automated execution systems that scale revenue effortlessly.
            </p>
            <div className="phero-cta">
              <a className="btn btn-ink" href="https://in.linkedin.com/in/mohammed-rian-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-line" href={waLink('Hi Rian! I read your profile on Creativals and want to discuss a tech project.', '+919701633754')} target="_blank" rel="noreferrer">
                Contact Rian <Arr />
              </a>
            </div>
          </div>

          {/* Portrait panel */}
          <div className="panel portrait">
            <div className="portrait-img">
              <img src="/rian.webp" alt="Mohammed Rian Azeez" width="380" height="380" />
            </div>
            <div className="panel-k">CORE PHILOSOPHY</div>
            <p className="portrait-q">"If it can be automated, it should be."</p>
            <div className="pills caps">
              <span>Development</span>
              <span>Automation</span>
              <span>Systems</span>
              <span>AI Ops</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · STORY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The Engineer's Mindset</SecLabel>
            <h2 className="h2">
              Engineering execution.<br />
              <span className="dim">Eliminating friction<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                As Head of Tech & Systems at Creativals, Mohammed Rian Azeez leads the architecture of custom websites, automated marketing funnels, AI chatbots, and enterprise CRM integrations.
              </p>
              <p>
                While traditional agencies rely on slow manual processes and fragmented tools, Rian built Creativals' proprietary engineering stack. Every system is built to minimize human error, automate lead routing, and ensure maximum conversion rates.
              </p>
              <p>
                From scaling web platforms that handle heavy ad surges to deploying conversational AI that pre-qualifies prospects 24/7, Rian ensures our clients' technical infrastructure functions as a revenue engine.
              </p>
            </Rv>

            <Rv className="panel">
              <div className="panel-k">Key Leadership Focus</div>
              <div className="marks">
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Custom Web Development:</strong> React, Next.js, and lightweight headless architecture.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Workflow Automation:</strong> End-to-end CRM, messaging, and database syncing.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>AI Support Agents:</strong> Intelligent lead qualification and automated WhatsApp closing.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>DevOps & Infrastructure:</strong> 99.9% uptime managed cloud hosting and security monitoring.</span>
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
            <SecLabel n="02">Capabilities</SecLabel>
            <h2 className="h2">
              Systems Rian builds for<br />
              <span className="dim">Creativals & global brands<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-2">
            {TECH_PILLARS.map((p) => (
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
          <SecLabel n="03">Performance & Laws</SecLabel>

          <div className="stats stats-4" style={{ marginTop: 28 }}>
            {IMPACT_METRICS.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{m.label}</div>
              </Rv>
            ))}
          </div>

          <div className="sub-h">Engineering Laws Followed By Rian</div>

          <div className="laws">
            {TECH_LAWS.map((law) => (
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
        name="Mohammed Rian Azeez"
        subtitle="by Rian’s tech team."
        intro="Explore core web engineering architectures, automated lead routing playbooks, and domain-grounded AI agents designed under Mohammed Rian Azeez."
        guides={RIAN_GUIDES}
        faqs={RIAN_FAQS}
        excludePath="/mohammed-rian-azeez"
      />

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Connect with Rian</SecLabel>
            <h2 className="h2 h2-xl">
              Need custom tech<br />
              <span className="dim">or automated systems?</span>
            </h2>
            <p className="lede">
              Connect with Rian on LinkedIn or start a conversation with the Creativals engineering team.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href="https://in.linkedin.com/in/mohammed-rian-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-ghost" href={waLink('Hi Rian! I read your profile on Creativals and want to consult on website and automation tech.', '+919701633754')} target="_blank" rel="noreferrer">
                WhatsApp Tech Consult <Arr />
              </a>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default RianProfilePage;
