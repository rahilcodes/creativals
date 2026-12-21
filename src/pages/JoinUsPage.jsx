import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Reveal, SecNum, CAREERS_EMAIL, trackEvent, mono } from '../components/ui/primitives';
import { buildBriefMailto, getSubmissionUiState, submitLeadToPipeline } from '../utils/leadPipeline';

const ROLES = [
  { title: 'Performance Media Buyer', team: 'Growth', mode: 'Remote / Hybrid', type: 'Full-time', desc: 'Manage Google & Meta campaigns engineered around qualified pipeline and ROAS — not vanity clicks.' },
  { title: 'Senior UI / UX & Web Designer', team: 'Creative', mode: 'Remote / Hyderabad', type: 'Full-time', desc: 'Design modern high-converting web experiences, Figma design systems, and B2B visual case showcases.' },
  { title: 'Video Editor & Motion Lead', team: 'Creative', mode: 'Remote / Hyderabad', type: 'Full-time / Contract', desc: 'Produce direct-response video creative, product walkthrough reels, and crisp UI motion snippets.' },
  { title: 'Full-Stack Web Developer (React / WP / Shopify)', team: 'Engineering', mode: 'Remote / Hybrid', type: 'Full-time', desc: 'Build sub-2s websites, React/Vite frontends, clean WordPress/Shopify themes, and API integrations.' },
  { title: 'Technical SEO & AI Search Specialist', team: 'Search', mode: 'Remote / Hybrid', type: 'Full-time', desc: 'Execute technical site audits, schema architecture, content clustering, and AI visibility tracking.' },
  { title: 'Client Growth & Delivery Lead', team: 'Operations', mode: 'Hybrid (Hyderabad HQ)', type: 'Full-time', desc: 'Own client communications across India and global time zones with crisp weekly sprint reporting.' },
  { title: 'AI Workflow & CRM Engineer', team: 'Automation', mode: 'Remote', type: 'Full-time', desc: 'Build production n8n, Make, WhatsApp API, and HubSpot/Zoho/GoHighLevel automation pipelines.' },
];

const CULTURE = [
  { n: '01', title: 'Direct Commercial Impact', desc: 'Work directly on real revenue systems across SaaS, e-commerce, healthcare, education, and B2B services.' },
  { n: '02', title: 'Senior Mentorship', desc: 'Flat structure with direct code reviews, design critiques, and strategy sessions alongside leadership.' },
  { n: '03', title: 'Output-Based Growth', desc: 'Progression follows execution quality and client outcomes, not arbitrary tenure or bureaucracy.' },
  { n: '04', title: 'Global Client Exposure', desc: 'Ship engineering and growth campaigns across India, the US, UAE, Canada, Australia, and emerging hubs.' },
  { n: '05', title: 'AI-First Engineering', desc: 'Automate repetitive tasks with modern LLM and workflow tooling so teams focus on high-leverage strategy.' },
  { n: '06', title: 'End-to-End Ownership', desc: 'You own deliverables cleanly from scoping through QA and measurement — zero hand-off chaos.' },
];

const TRAITS = [
  'Ownership mindset — you inspect the details yourself before shipping',
  'Fast structured learner — comfortable adapting across stacks and vertical briefs',
  'Reliable executor — deadlines and QA benchmarks stay sacred',
  'Clear communicator — transparent in writing across time zones',
  'Metrics-focused — you care whether the client wins customers',
];

const NOT_FOR_YOU = [
  'Need constant daily micromanagement to move a ticket forward',
  'Prefer producing generic templates without measuring conversion',
  'Prioritize job titles over demonstrable engineering or campaign craft',
];

const JoinUsPage = () => {
  const [selectedRole, setSelectedRole] = useState(ROLES[0].title);
  const [form, setForm] = useState({ name: '', email: '', portfolioUrl: '', note: '', hpWebsite: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState(null);

  useSEO({
    title: 'Careers at Creativals | Engineering, SEO & Growth Roles',
    description: 'Join Creativals across full-stack React/Shopify/WordPress engineering, UI/UX design, technical SEO, performance media, and AI automation.',
    keywords: 'creativals careers, digital marketing jobs hyderabad, react developer jobs, technical seo roles, agency careers',
  });

  const handleRolePick = (roleTitle) => {
    setSelectedRole(roleTitle);
    setSubmission(null);
    document.getElementById('careers-apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErr = {};
    if (!form.name.trim()) nextErr.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErr.email = 'Please enter a valid email address.';
    if (!form.portfolioUrl.trim() || !/\./.test(form.portfolioUrl.trim())) nextErr.portfolioUrl = 'Include a valid portfolio, LinkedIn, GitHub, or work sample URL.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setSubmitting(true);
    trackEvent('career_apply_submit', { role: selectedRole, funnel_type: 'careers' });
    const res = await submitLeadToPipeline({
      source: 'join_us_hr_form',
      leadType: 'careers_application',
      name: form.name,
      email: form.email,
      website: form.portfolioUrl,
      scope: selectedRole,
      notes: form.note,
      hp_website: form.hpWebsite,
    });
    setSubmitting(false);
    setSubmission(res);
  };

  const hrMailto = buildBriefMailto({
    to: CAREERS_EMAIL,
    subject: `[Career Application] ${selectedRole} — ${form.name || 'Candidate'}`,
    lines: [
      `Role Applied For: ${selectedRole}`,
      `Candidate Name: ${form.name}`,
      `Email: ${form.email}`,
      `Portfolio / LinkedIn / GitHub: ${form.portfolioUrl}`,
      form.note ? `Pitch / Experience Summary: ${form.note}` : null,
    ],
  });

  const errStyle = mono({ display: 'block', fontSize: 11, color: '#B91C1C', marginTop: 6, fontWeight: 600 });
  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';

  return (
    <div>
      {/* ── HERO — indigo ── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 84 }}>
          <Reveal>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 })}>
              Careers · Engineering, Growth &amp; Creative · Hyderabad HQ &amp; Remote
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 26 }}>
              Build systems that<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>actually convert.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 580, marginBottom: 34 }}>
              We're assembling high-ownership engineers, performance marketers, designers, and AI workflow builders.
              Apply directly via our HR intake form below.
            </p>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <a href="#careers-apply" data-track-funnel="careers" className="cx-btn cx-btn-lg cx-btn-yellow">
                Apply for a Role →
              </a>
              <Link to="/contact#service=Agency+Partnerships" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                White-Label / B2B Partner Inquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 OPEN ROLES + ISOLATED HR APPLICATION — cream ── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Open positions" /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 20 }}>
              Open roles<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>across our pods.</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="cx-lead" style={{ maxWidth: 620, marginBottom: 44 }}>
              Select a role below to pre-fill our structured application form. All hiring reviews route to our talent desk—kept separate from client enquiries.
            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 64 }}>
            {ROLES.map((r) => (
              <article key={r.title} className="cx-card" style={{ padding: '24px 28px', display: 'flex', alignItems: 'center', gap: '16px 26px', flexWrap: 'wrap', boxSizing: 'border-box' }}>
                <div style={{ flex: '1 1 240px', minWidth: 200 }}>
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 6 })}>{r.team}</div>
                  <h3 style={{ fontWeight: 900, fontSize: 20, letterSpacing: '-0.01em', lineHeight: 1.15, margin: 0 }}>{r.title}</h3>
                </div>
                <p style={{ flex: '2 1 300px', margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.76)' }}>{r.desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 'none' }}>
                  <span className="cx-tag cx-tag-ink">{r.type}</span>
                  <span className="cx-tag cx-tag-indigo">{r.mode}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRolePick(r.title)}
                  className="cx-btn cx-btn-sm cx-btn-ink"
                  style={{ flex: 'none' }}
                >
                  Apply ↓
                </button>
              </article>
            ))}
          </div>

          {/* ── DEDICATED HR APPLICATION FORM (NEVER FIRES SALES WA KEY EVENT) ── */}
          <form
            id="careers-apply"
            data-qa="careers-apply-form"
            data-qa-state={uiState}
            onSubmit={handleSubmit}
            noValidate
            className="cx-card"
            style={{ maxWidth: 760, margin: '0 auto', padding: '32px', display: 'flex', flexDirection: 'column', gap: 18, scrollMarginTop: 90 }}
          >
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)' })}>
              Talent Intake · Isolated HR Channel
            </div>
            <h3 style={{ margin: 0, fontSize: 26, fontWeight: 900, letterSpacing: '-0.02em' }}>Submit Your Application</h3>
            <div>
              <label className="cx-label" htmlFor="hr-role">Role Applying For *</label>
              <select id="hr-role" className="cx-input" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
                {ROLES.map((r) => <option key={r.title} value={r.title}>{r.title}</option>)}
                <option value="General Talent / Open Application">Other / General Talent Pitch</option>
              </select>
            </div>
            <div className="cx-grid2" style={{ gap: 16 }}>
              <div>
                <label className="cx-label" htmlFor="hr-name">Full Name *</label>
                <input id="hr-name" className="cx-input" type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your full name" aria-invalid={!!errors.name} />
                {errors.name && <span style={errStyle}>{errors.name}</span>}
              </div>
              <div>
                <label className="cx-label" htmlFor="hr-email">Email Address *</label>
                <input id="hr-email" className="cx-input" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@domain.com" aria-invalid={!!errors.email} />
                {errors.email && <span style={errStyle}>{errors.email}</span>}
              </div>
            </div>
            <div>
              <label className="cx-label" htmlFor="hr-url">Portfolio / LinkedIn / GitHub URL *</label>
              <input id="hr-url" className="cx-input" type="url" value={form.portfolioUrl} onChange={(e) => setForm((f) => ({ ...f, portfolioUrl: e.target.value }))} placeholder="https://linkedin.com/in/... or portfolio link" aria-invalid={!!errors.portfolioUrl} />
              {errors.portfolioUrl && <span style={errStyle}>{errors.portfolioUrl}</span>}
            </div>
            <div>
              <label className="cx-label" htmlFor="hr-note">Best Project or Campaign Proof (2–3 sentences)</label>
              <textarea id="hr-note" className="cx-input" rows={3} value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} placeholder="Link metrics, sites shipped, or workflow systems you personally built..." />
            </div>
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="hr-hp-web">Company Website</label>
              <input id="hr-hp-web" type="text" name="hp_website" tabIndex={-1} autoComplete="off" value={form.hpWebsite} onChange={(e) => setForm((f) => ({ ...f, hpWebsite: e.target.value }))} />
            </div>
            <button type="submit" disabled={submitting} className="cx-btn cx-btn-yellow" style={{ width: '100%' }}>
              {submitting ? 'Sending Application…' : 'Submit HR Application →'}
            </button>

            {submission && (
              <div role={emailSentOk ? 'status' : 'alert'} style={{ background: '#17151A', color: '#F4F2EC', borderRadius: 12, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={mono({ fontSize: 11.5, letterSpacing: '.06em', color: emailSentOk ? '#3DDC84' : '#FFD84D' })}>
                  {emailSentOk
                    ? `ENQUIRY SENT SUCCESSFULLY TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`
                    : submission.storedOnServer
                      ? `SAVED IN TALENT BACKUP · SEND COPY TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`
                      : `COMPLETE EMAIL SEND TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`}
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: 'rgba(244,242,236,.82)' }}>
                  {emailSentOk
                    ? 'Enquiry sent successfully to our talent desk. Keep the email button below as an optional confirmation copy:'
                    : 'Your application draft is saved cleanly. Click below to transmit a direct email copy straight to our hiring mailbox:'}
                </p>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <a
                    href={hrMailto}
                    data-track-funnel="careers"
                    data-track-location="join_us_hr_mailto"
                    className="cx-btn cx-btn-sm cx-btn-yellow"
                  >
                    {`Send Copy to ${CAREERS_EMAIL} →`}
                  </a>
                  {!emailSentOk && (
                    <button type="submit" disabled={submitting} style={{ background: 'none', border: 'none', color: '#FFD84D', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 12 }}>
                      Retry Auto-Send ↻
                    </button>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ── 02 CULTURE — ink ── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Life at Creativals" dark /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
              Why builders stay<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>and ship here.</span>
            </h2>
          </Reveal>

          <div className="cx-grid3" style={{ gap: '40px 28px', margin: '48px 0 64px' }}>
            {CULTURE.map((c) => (
              <article key={c.n}>
                <div style={{ fontWeight: 900, fontSize: 42, fontStretch: '120%', lineHeight: 1, color: '#FFD84D', marginBottom: 14 }}>{c.n}</div>
                <h3 style={{ fontWeight: 800, fontSize: 20, letterSpacing: '-0.01em', margin: '0 0 10px' }}>{c.title}</h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(244,242,236,.72)' }}>{c.desc}</p>
              </article>
            ))}
          </div>

          <div className="cx-grid2" style={{ alignItems: 'start' }}>
            <div style={{ borderTop: '2px solid #3DDC84', paddingTop: 24 }}>
              <h3 style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#3DDC84', margin: '0 0 20px' })}>
                Strong fit if you have
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 13 }}>
                {TRAITS.map((t) => (
                  <li key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, lineHeight: 1.55, color: 'rgba(244,242,236,.85)' }}>
                    <span aria-hidden="true" style={{ color: '#3DDC84', fontWeight: 900, flex: 'none' }}>✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ borderTop: '2px solid #FCA5A5', paddingTop: 24 }}>
              <h3 style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FCA5A5', margin: '0 0 20px' })}>
                Not a fit if you
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 13 }}>
                {NOT_FOR_YOU.map((t) => (
                  <li key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, lineHeight: 1.55, color: 'rgba(244,242,236,.78)' }}>
                    <span aria-hidden="true" style={mono({ color: '#FCA5A5', fontWeight: 600, flex: 'none' })}>✗</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ marginTop: 48, borderTop: '1px solid rgba(244,242,236,.18)', paddingTop: 30 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 16 })}>
              LEADERSHIP TEAM YOU WORK SIDE-BY-SIDE WITH
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 12 }}>
              {[
                { name: 'Mohammed Rahil Azeez', role: 'Founder & CEO', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
                { name: 'Mohammed Rian Azeez', role: 'Head of Engineering', img: '/rian.webp', to: '/mohammed-rian-azeez' },
                { name: 'Syed Ahmed', role: 'Head of Growth', img: '/ahmed.webp', to: '/syed-ahmed' },
                { name: 'Mohammed Farhan Azeez', role: 'Creative Director', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
                { name: 'Syed Ahmed Ali Shadab', role: 'CMO', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
              ].map((m) => (
                <Link key={m.to} to={m.to} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12, border: '1px solid rgba(244,242,236,.24)', background: 'rgba(255,255,255,.04)', textDecoration: 'none', color: '#F4F2EC' }}>
                  <img src={m.img} alt={`${m.name}, ${m.role} at Creativals`} width={48} height={48} loading="lazy" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: '1.5px solid #FFD84D', flex: 'none' }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: '#FFD84D' }}>{m.name}</div>
                    <div style={mono({ fontSize: 11, opacity: .78, marginTop: 2 })}>{m.role}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinUsPage;
