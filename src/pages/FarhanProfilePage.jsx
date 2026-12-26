import React from 'react';
import { useSEO } from '../hooks/useSEO';
import { faqSchema } from '../config/schema';
import { waLink } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import LeadershipPlaybooksSection from '../components/ui/LeadershipPlaybooksSection';
import '../styles/pages/about.css';

const FARHAN_GUIDES = [
  {
    to: '/services/brand-identity',
    tag: 'IDENTITY SYSTEMS',
    title: 'Brand Identity & Typography',
    desc: 'Cohesive positioning, visual systems, color palettes, and multi-channel brand kits.',
  },
  {
    to: '/services/ui-ux-design',
    tag: 'PRODUCT UX',
    title: 'Enterprise UI/UX Architecture',
    desc: 'User flows, scalable Figma component libraries, and conversion-focused prototypes.',
  },
  {
    to: '/services/print-packaging',
    tag: 'PACKAGING & PRINT',
    title: 'D2C Packaging & Print Prepress',
    desc: 'Die-lines, unboxing UX, hospitality menus, and CMYK press-verified brochures.',
  },
  {
    to: '/services/pitch-decks',
    tag: 'SALES ASSETS',
    title: 'Investor & Enterprise Pitch Decks',
    desc: 'Narrative-led sales presentations and clean data visualization that close deals.',
  },
];

const FARHAN_FAQS = [
  {
    q: 'What creative capabilities does Mohammed Farhan Azeez lead at Creativals?',
    a: 'Mohammed Farhan Azeez directs visual brand identity, UI/UX design systems in Figma, direct-response ad creative and Reels production, commercial photography, investor pitch decks, and D2C packaging.',
  },
  {
    q: 'How is Creativals design work engineered for ad and web conversion rather than pure aesthetics?',
    a: 'Every layout, thumbnail, and 3-second video hook is structured around contrast hierarchy, buyer objection handling, clear mobile legibility, and measurable click-to-lead performance.',
  },
  {
    q: 'Do you handle both digital assets and physical print or product packaging?',
    a: 'Yes. Brand identity guidelines flow directly into social kits, UI tokens, web landing pages, commercial product shoots, and print-ready packaging die-lines.',
  },
];

const FARHAN_PILLARS = [
  {
    num: '01',
    title: 'Direct-Response Creative Systems',
    desc: 'Engineering high-performing video ads, scroll-stopping hooks, and graphic ad variations built to convert cold traffic into customers.',
  },
  {
    num: '02',
    title: 'Brand Identity & Visual Architecture',
    desc: 'Crafting premium, memorable brand identities with custom typography, color palettes, motion guidelines, and packaging designs.',
  },
  {
    num: '03',
    title: 'Conversion UI/UX Design',
    desc: 'Designing intuitive web and mobile app user interfaces that eliminate user friction, increase time-on-site, and maximize checkout completions.',
  },
  {
    num: '04',
    title: 'Content & Motion Production',
    desc: 'Directing short-form reels, product photography, pitch decks, and promotional video assets tailored for multi-platform distribution.',
  },
];

const FARHAN_METRICS = [
  { value: 'Brand', label: 'Identity & Design Systems' },
  { value: 'UI / UX', label: 'Desktop & Mobile First' },
  { value: 'Video', label: 'Direct-Response Creative' },
  { value: '0', label: 'Generic Templates Used' },
];

const FARHAN_LAWS = [
  { title: 'Design is Direction', desc: 'Visuals must guide the user\'s eyes toward action, not just look pretty in a portfolio.' },
  { title: 'Hook in 3 Seconds', desc: 'In digital feeds, the first 3 seconds decide if a customer pays attention or scrolls past.' },
  { title: 'Consistency Builds Trust', desc: 'Unified visual identity across web, social, packaging, and ads builds enterprise credibility.' },
  { title: 'Clarity Over Clutter', desc: 'Clean, bold design hierarchy converts better than crowded, noisy visuals.' },
];

const FarhanProfilePage = () => {
  useSEO({
    title: 'Mohammed Farhan Azeez | Creative Director at Creativals',
    description: 'Meet Mohammed Farhan Azeez, Creative Director at Creativals. Crafting direct-response video ad creative, brand identity, and UI/UX design systems.',
    keywords: 'Mohammed Farhan Azeez, Farhan Azeez, Creative Director Creativals, brand identity designer hyderabad, direct response video ads, UI UX designer',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': 'https://creativals.com/mohammed-farhan-azeez#person',
        name: 'Mohammed Farhan Azeez',
        alternateName: 'Farhan Azeez',
        jobTitle: 'Creative Director',
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://creativals.com/#organization',
          name: 'Creativals',
          url: 'https://creativals.com',
        },
        url: 'https://creativals.com/mohammed-farhan-azeez',
        image: 'https://creativals.com/farhan.webp',
        sameAs: [
          'https://in.linkedin.com/in/mohammed-farhan-azeez',
        ],
        knowsAbout: [
          'Brand Identity Systems',
          'UI/UX Interface Design',
          'Direct-Response Video Ads',
          'Pitch Decks',
          'Packaging & Print Prepress',
          'Commercial Photography',
        ],
        description: 'Creative Director at Creativals. Directing visual identity, direct-response ad creative, motion graphics, and UI/UX design systems.',
      },
      faqSchema(FARHAN_FAQS),
    ].filter(Boolean),
  });

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in">
          <div>
            <p className="eyebrow">Inside Creativals · Executive Profile · @farhan</p>
            <h1 className="h1">Mohammed Farhan Azeez</h1>
            <div className="h1-sub">Creative Director · Brand & UI/UX Strategist</div>
            <p className="lede">
              Directing creative strategy, visual identity, and high-conversion UI/UX at Creativals. Farhan turns brand storytelling into measurable direct-response performance.
            </p>
            <div className="phero-cta">
              <a className="btn btn-ink" href="https://in.linkedin.com/in/mohammed-farhan-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-line" href={waLink('Hi Farhan! I read your profile on Creativals and want to consult on branding and video ad creatives.')} target="_blank" rel="noreferrer">
                Creative Consult with Farhan <Arr />
              </a>
            </div>
          </div>

          {/* Portrait panel */}
          <div className="panel portrait">
            <div className="portrait-img">
              <img src="/farhan.webp" alt="Mohammed Farhan Azeez" width="380" height="380" />
            </div>
            <div className="panel-k">CREATIVE PHILOSOPHY</div>
            <p className="portrait-q">"Design is not decoration. It's direction."</p>
            <div className="pills caps">
              <span>Branding</span>
              <span>Design</span>
              <span>Video</span>
              <span>Visual Identity</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · STORY ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">The Creative Vision</SecLabel>
            <h2 className="h2">
              Performance design.<br />
              <span className="dim">Built for conversion<Dot /></span>
            </h2>
          </Rv>

          <div className="duo is-top">
            <Rv className="about-copy">
              <p>
                Mohammed Farhan Azeez directs visual strategy, brand identity design, and video production for Creativals and its global portfolio of clients.
              </p>
              <p>
                Farhan believes design should never exist in a vacuum. Every graphic, video hook, logo asset, and user interface is engineered to guide the customer's attention, communicate trust instantly, and drive action.
              </p>
              <p>
                From direct-response reel ads that cut through noisy social media feeds to enterprise branding systems and mobile app UI/UX, Farhan ensures visual assets deliver high return on investment.
              </p>
            </Rv>

            <Rv className="panel">
              <div className="panel-k">Creative Expertise</div>
              <div className="marks">
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Direct-Response Video Ads:</strong> High-hook short-form videos engineered for TikTok, Reels, and YouTube Shorts.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Full Brand Identity Systems:</strong> Logo design, typography scale, visual guidelines, and brand books.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Conversion UI/UX Architecture:</strong> Designing intuitive, beautiful web and app interfaces.</span>
                </div>
                <div>
                  <span className="mark mark-ok">✓</span>
                  <span><strong>Pitch Decks & Print Collateral:</strong> Investor decks, packaging design, and high-impact physical assets.</span>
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
            <SecLabel n="02">Creative Pillars</SecLabel>
            <h2 className="h2">
              Design principles Farhan uses to<br />
              <span className="dim">elevate brand presence<Dot /></span>
            </h2>
          </Rv>

          <div className="pts pts-2">
            {FARHAN_PILLARS.map((p) => (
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
          <SecLabel n="03">Creative Impact</SecLabel>

          <div className="stats stats-4" style={{ marginTop: 28 }}>
            {FARHAN_METRICS.map((m) => (
              <Rv className="stat" key={m.label}>
                <div className="stat-v">{m.value}</div>
                <div className="stat-l">{m.label}</div>
              </Rv>
            ))}
          </div>

          <div className="sub-h">Farhan's Design Laws</div>

          <div className="laws">
            {FARHAN_LAWS.map((law) => (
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
        name="Mohammed Farhan Azeez"
        subtitle="by Farhan’s creative team."
        intro="Explore brand identity guidelines, Figma UI/UX systems, investor pitch decks, and conversion-focused packaging crafted under Mohammed Farhan Azeez."
        guides={FARHAN_GUIDES}
        faqs={FARHAN_FAQS}
        excludePath="/mohammed-farhan-azeez"
      />

      {/* ── CLOSING BAND ── */}
      <section className="cta nx">
        <div className="wrap">
          <Rv>
            <SecLabel>Connect with Farhan</SecLabel>
            <h2 className="h2 h2-xl">
              Ready to transform your brand<br />
              <span className="dim">and video ad creative?</span>
            </h2>
            <p className="lede">
              Connect with Farhan on LinkedIn or consult directly on your brand identity and creative assets.
            </p>
            <div className="cta-row">
              <a className="btn btn-paper" href="https://in.linkedin.com/in/mohammed-farhan-azeez" target="_blank" rel="noreferrer">
                LinkedIn Profile <Arr />
              </a>
              <a className="btn btn-ghost" href={waLink('Hi Farhan! I read your profile on Creativals and want to consult on brand design and video creative.')} target="_blank" rel="noreferrer">
                WhatsApp Creative Consult <Arr />
              </a>
            </div>
          </Rv>
        </div>
        <span className="cta-mark" aria-hidden="true" />
      </section>
    </div>
  );
};

export default FarhanProfilePage;
