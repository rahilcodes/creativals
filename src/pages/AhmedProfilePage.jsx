import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';
import { PROOF_FACTS } from '../config/organization';
import '../styles/pages/about.css';

const AHMED_GUIDES = [
  {
    to: '/services/search-engine-optimization',
    tag: 'ORGANIC GROWTH',
    title: 'Technical & Local SEO Systems',
    desc: 'Core Web Vitals engineering, JSON-LD entities, and commercial keyword architecture.',
  },
  {
    to: '/services/google-ads-ppc',
    tag: 'PAID SEARCH',
    title: 'High-Intent Google Ads & PPC',
    desc: 'Keyword-isolated Search campaigns and offline CRM conversion tracking.',
  },
  {
    to: '/services/influencer-partnerships',
    tag: 'CREATOR ROAS',
    title: 'Attribution-Tracked Creators',
    desc: 'Local creator campaigns wired with UTMs, promo tracking, and paid whitelisting.',
  },
  {
    to: '/blog/ranking-local-commercial-keywords-hyderabad',
    tag: 'HYDERABAD SEO',
    title: 'Ranking Commercial Local Keywords',
    desc: 'Localized cluster hubs, GBP prominence, and Core Web Vitals optimization.',
  },
];

const AHMED_FAQS = [
  {
    q: 'What marketing disciplines does Syed Ahmed oversee at Creativals?',
    a: 'Syed Ahmed directs technical and local SEO strategy, Google Ads PPC, Meta performance advertising, influencer attribution, and end-to-end GA4/CRM revenue tracking across India and international accounts.',
  },
  {
    q: 'How does Creativals prevent wasted spend across Google and Meta Ads?',
    a: 'We separate high-intent capture campaigns from awareness ad sets, enforce strict negative keyword hygiene, pair ads with single-goal landing pages, and track qualified pipeline outcomes back into ad platforms.',
  },
  {
    q: 'When do organic SEO and local search improvements begin showing measurable movement?',
    a: 'Technical Core Web Vitals and indexation recovery typically register in Google Search Console within 2 to 4 weeks, while commercial non-branded keyword rankings compound over 3 to 6 months.',
  },
];

const AHMED_PILLARS = [
  {
    num: '01',
    title: 'Paid Media & Performance Scaling',
    desc: 'Managing and scaling high-budget Meta, Google Ads, and PPC campaigns with rigorous testing frameworks and strict ROAS targets.',
  },
  {
    num: '02',
    title: 'Search Engine Dominance',
    desc: 'Engineering comprehensive technical and local SEO strategies that capture high-intent commercial keywords and drive compounding organic traffic.',
  },
  {
    num: '03',
    title: 'Revenue Analytics & Attribution',
    desc: 'Connecting marketing data directly to CRM closed deals. Eliminating vanity metrics and focusing entirely on Cost Per Acquisition (CPA) and ROI.',
  },
  {
    num: '04',
    title: 'Omnichannel Funnel Optimization',
    desc: 'Designing seamless prospect journeys from initial ad impression to landing page conversion, automated email/SMS sequences, and sales handoff.',
  },
];

const AHMED_METRICS = [
  { value: PROOF_FACTS.brandsServed, label: 'Client Accounts Served' },
  { value: 'GA4+CRM', label: 'Full Attribution Stack' },
  { value: `${PROOF_FACTS.industriesCount}`, label: 'Priority Industries' },
  { value: `${PROOF_FACTS.countriesServedCount}`, label: 'Countries Reached' },
];

const AHMED_LAWS = [
  { title: 'Ad Spend is a Question', desc: 'Every rupee of ad spend asks if an offer converts. Data provides the definitive answer.' },
  { title: 'No Blind Guesses', desc: 'Campaign optimizations are driven strictly by multivariate testing and conversion data.' },
  { title: 'Intent Beats Volume', desc: '100 highly qualified leads beat 1,000 junk contacts every single time.' },
  { title: 'Continuous Iteration', desc: 'Winning creatives degrade over time. Continuous creative & audience testing is mandatory.' },
];

const AhmedProfilePage = () => {
  useSEO({
    title: 'Syed Ahmed | Head of Marketing & Growth at Creativals',
    description: 'Meet Syed Ahmed, Head of Marketing & Growth at Creativals. Building performance ads, technical SEO, and attribution engines for ambitious brands.',
    keywords: 'Syed Ahmed, Ahmed Creativals, Head of Marketing Creativals, growth marketer hyderabad, performance ads expert, SEO specialist hyderabad',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://creativals.com/syed-ahmed#person',
        name: 'Syed Ahmed',
        jobTitle: 'Head of Marketing & Growth',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://creativals.com/#organization',
          name: 'Creativals',
          url: 'https://creativals.com',
        },
        url: 'https://creativals.com/syed-ahmed',
        image: 'https://creativals.com/ahmed.webp',
        sameAs: [
          'https://in.linkedin.com/in/syed-ahmed-creativals',
        ],
        knowsAbout: [
          'Technical & Local SEO',
          'Google Ads PPC',
          'Paid Social Advertising',
          'Influencer Attribution',
          'GA4 & Conversion Analytics',
        ],
        description: 'Head of Marketing & Growth at Creativals. Leading performance advertising, search engine optimization, analytics, and conversion funnels.',
      },
      faqSchema(AHMED_FAQS),
    ].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">Inside Creativals · Executive Profile · @ahmed</p>
            <h1 className="h1">Syed Ahmed</h1>
            <div className="h1-sub">Head of Marketing & Growth · Media Strategist</div>
            <p className="lede">
              Spearheading growth strategy, paid acquisition, and SEO at Creativals. Ahmed transforms ad budgets into high-yield, predictable customer acquisition engines.
            </p>
            <div className="phero-cta">
              <a className="btn btn-ink" href="https://in.linkedin.com/in/syed-ahmed-creativals" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-line" href={waLink('Hi Ahmed! I read your profile on Creativals and want to consult on marketing and paid ads.')} target="_blank" rel="noreferrer">
                Growth Audit with Ahmed <Arr />
              </a>
            </div>
          </div>

          {/* Portrait panel */}
          <div className="panel portrait">
            <div className="portrait-img">
              <img src="/ahmed.webp" alt="Syed Ahmed" width="380" height="380" />
            </div>
            <div className="panel-k">MARKETING MANTRA</div>
            <p className="portrait-q">"Every rupee of ad spend is a question. We find the answer."</p>
            <div className="pills caps">
              <span>SEO</span>
              <span>Paid Ads</span>
              <span>Analytics</span>
              <span>Growth Execution</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · STORY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The Growth Engine</SecLabel>
            <h2 className="h2">
              Data-backed marketing.<br />
              <span className="dim">No vanity metrics<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                Syed Ahmed oversees performance marketing campaigns and SEO operations across 192+ partner engagements in India, North America, the Middle East, and Asia-Pacific.
              </p>
              <p>
                While most marketing heads report on clicks, likes, and impressions, Ahmed focuses on the metrics that pay your payroll: qualified leads, customer acquisition cost (CAC), return on ad spend (ROAS), and recurring revenue.
              </p>
              <p>
                By pairing rigorous search keyword strategy with rapid creative iteration on Meta and Google Ads, Ahmed ensures campaigns scale profitably without diminishing returns.
              </p>
            </Rv>

            <Rv className="panel">
              <div className="panel-k">Growth Specialties</div>
              <div className="marks">
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Meta & Google Paid Ads:</strong> Scaling daily ad spend profitably with intent audience targeting.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Commercial Keyword SEO:</strong> Dominating search results for high-value buying queries.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Conversion Rate Optimization:</strong> Testing landing page headlines, hooks, and CTAs for maximum conversion.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Attribution & Analytics:</strong> Tracking lead origin to closed deal in CRM for transparent reporting.</span>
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
            <SecLabel n="02">Growth Pillars</SecLabel>
            <h2 className="h2">
              Methodologies Ahmed uses to<br />
              <span className="dim">scale brand revenue<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-2">
            {AHMED_PILLARS.map((p) => (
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
          <SecLabel n="03">Growth Track Record</SecLabel>

          <div className="stats stats-4" style={{ marginTop: 28 }}>
            {AHMED_METRICS.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{m.label}</div>
              </Rv>
            ))}
          </div>

          <div className="sub-h">Ahmed's Growth Principles</div>

          <div className="laws">
            {AHMED_LAWS.map((law) => (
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
        name="Syed Ahmed"
        subtitle="by Ahmed’s growth team."
        intro="Explore core search engine optimization architectures, paid media acquisition pipelines, and attribution systems led by Syed Ahmed."
        guides={AHMED_GUIDES}
        faqs={AHMED_FAQS}
        excludePath="/syed-ahmed"
      />

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Connect with Ahmed</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to scale your ad<br />
              <span className="dim">ROAS and organic search?</span>
            </h2>
            <p className="lede">
              Get in touch with Ahmed for a direct audit of your marketing campaigns and organic search strategy.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href="https://in.linkedin.com/in/syed-ahmed-creativals" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-ghost" href={waLink('Hi Ahmed! I read your profile on Creativals and want to audit our marketing ad spend.')} target="_blank" rel="noreferrer">
                WhatsApp Marketing Audit <Arr />
              </a>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default AhmedProfilePage;
