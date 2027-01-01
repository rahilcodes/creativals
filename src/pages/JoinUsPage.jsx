import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { CAREERS_EMAIL, trackEvent } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { buildBriefMailto, getSubmissionUiState, submitLeadToPipeline } from '../utils/leadPipeline';
import '../styles/pages/convert.css';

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
    trackEvent('career_apply_submit', { role: selectedRole, enquiry_type: 'career', funnel_type: 'careers' });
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

  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">
              Careers · Engineering, Growth &amp; Creative · Hyderabad HQ &amp; Remote
            </p>
            <h1 className="h1">
              Build systems that <br />
              <em>actually convert<Dot /></em>
            </h1>
            <p className="lede">
              We're assembling high-ownership engineers, performance marketers, designers, and AI workflow builders.
              Apply directly via our HR intake form below.
            </p>
            <div className="phero-cta">
              <a href="#careers-apply" data-track-funnel="careers" className="btn btn-ink">
                Apply for a Role <Arr />
              </a>
              <Link to="/contact#service=Agency+Partnerships" className="btn btn-line">
                White-Label / B2B Partner Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 OPEN ROLES + ISOLATED HR APPLICATION ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Open positions</SecLabel>
            <h2 className="h2">
              Open roles<br />
              <span className="dim">across our pods<Dot /></span>
            </h2>
            <div className="sec-side">
              <p className="lede">
                Select a role below to pre-fill our structured application form. All hiring reviews route to our talent desk, kept separate from client enquiries.
              </p>
            </div>
          </Rv>

          <div className="roles">
            {ROLES.map((r) => (
              <article key={r.title} className="role">
                <div>
                  <div className="pt-k">{r.team}</div>
                  <h3 className="pt-t">{r.title}</h3>
                </div>
                <p>{noDash(r.desc)}</p>
                <div className="pills caps">
                  <span>{r.type}</span>
                  <span>{r.mode}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRolePick(r.title)}
                  className="btn btn-line btn-sm"
                >
                  Apply <Arr down />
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
            className="panel cv-form gap-top"
            style={{ maxWidth: 760, marginInline: 'auto' }}
          >
            <div className="panel-k">
              Talent Intake · Isolated HR Channel
            </div>
            <h3 className="panel-t">Submit Your Application</h3>
            <div>
              <label className="cx-label" htmlFor="hr-role">Role Applying For *</label>
              <select id="hr-role" className="cx-input" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
                {ROLES.map((r) => <option key={r.title} value={r.title}>{r.title}</option>)}
                <option value="General Talent / Open Application">Other / General Talent Pitch</option>
              </select>
            </div>
            <div className="fgrid">
              <div>
                <label className="cx-label" htmlFor="hr-name">Full Name *</label>
                <input id="hr-name" className="cx-input" type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your full name" aria-invalid={!!errors.name} />
                {errors.name && <span className="cv-err">{errors.name}</span>}
              </div>
              <div>
                <label className="cx-label" htmlFor="hr-email">Email Address *</label>
                <input id="hr-email" className="cx-input" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@domain.com" aria-invalid={!!errors.email} />
                {errors.email && <span className="cv-err">{errors.email}</span>}
              </div>
            </div>
            <div>
              <label className="cx-label" htmlFor="hr-url">Portfolio / LinkedIn / GitHub URL *</label>
              <input id="hr-url" className="cx-input" type="url" value={form.portfolioUrl} onChange={(e) => setForm((f) => ({ ...f, portfolioUrl: e.target.value }))} placeholder="https://linkedin.com/in/... or portfolio link" aria-invalid={!!errors.portfolioUrl} />
              {errors.portfolioUrl && <span className="cv-err">{errors.portfolioUrl}</span>}
            </div>
            <div>
              <label className="cx-label" htmlFor="hr-note">Best Project or Campaign Proof (2–3 sentences)</label>
              <textarea id="hr-note" className="cx-input" rows={3} value={form.note} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} placeholder="Link metrics, sites shipped, or workflow systems you personally built..." />
            </div>
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="hr-hp-web">Company Website</label>
              <input id="hr-hp-web" type="text" name="hp_website" tabIndex={-1} autoComplete="off" value={form.hpWebsite} onChange={(e) => setForm((f) => ({ ...f, hpWebsite: e.target.value }))} />
            </div>
            <button type="submit" disabled={submitting} className="btn btn-ink cv-full">
              {submitting ? 'Sending Application…' : <>Submit HR Application <Arr /></>}
            </button>

            {submission && (
              <div role={emailSentOk ? 'status' : 'alert'} className="panel panel-navy cv-done">
                <div className={`cv-done-k ${emailSentOk ? 'is-ok' : 'is-wait'}`}>
                  {emailSentOk
                    ? `ENQUIRY SENT SUCCESSFULLY TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`
                    : submission.storedOnServer
                      ? `SAVED IN TALENT BACKUP · SEND COPY TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`
                      : `COMPLETE EMAIL SEND TO ${CAREERS_EMAIL.toUpperCase()} (${submission.payload.id.toUpperCase()})`}
                </div>
                <p>
                  {emailSentOk
                    ? 'Enquiry sent successfully to our talent desk. Keep the email button below as an optional confirmation copy:'
                    : 'Your application draft is saved cleanly. Click below to transmit a direct email copy straight to our hiring mailbox:'}
                </p>
                <div className="cv-row" style={{ justifyContent: 'flex-start' }}>
                  <a
                    href={hrMailto}
                    data-track-funnel="careers"
                    data-track-location="join_us_hr_mailto"
                    className="btn btn-paper btn-sm"
                  >
                    {`Send Copy to ${CAREERS_EMAIL}`}<Arr />
                  </a>
                  {!emailSentOk && (
                    <button type="submit" disabled={submitting} className="cv-textbtn">
                      Retry Auto-Send ↻
                    </button>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* ── 02 CULTURE ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Life at Creativals</SecLabel>
            <h2 className="h2">
              Why builders stay<br />
              <span className="dim">and ship here<Dot /></span>
            </h2>
          </Rv>

          <div className="pts">
            {CULTURE.map((c) => (
              <article key={c.n} className="pt">
                <div className="pt-k">{c.n}</div>
                <h3 className="pt-t">{c.title}</h3>
                <p>{noDash(c.desc)}</p>
              </article>
            ))}
          </div>

          <div className="duo gap-top" style={{ alignItems: 'start' }}>
            <div className="panel">
              <h3 className="panel-k">
                Strong fit if you have
              </h3>
              <ul className="rules is-list">
                {TRAITS.map((t) => (
                  <li key={t}>
                    <span className="rules-n" aria-hidden="true">✓</span>
                    {noDash(t)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3 className="panel-k">
                Not a fit if you
              </h3>
              <ul className="rules is-list">
                {NOT_FOR_YOU.map((t) => (
                  <li key={t}>
                    <span className="rules-n" aria-hidden="true">✗</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="sub-h">
              LEADERSHIP TEAM YOU WORK SIDE-BY-SIDE WITH
            </div>
            <div className="leads">
              {[
                { name: 'Mohammed Rahil Azeez', role: 'Founder & CEO', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
                { name: 'Mohammed Rian Azeez', role: 'Head of Engineering', img: '/rian.webp', to: '/mohammed-rian-azeez' },
                { name: 'Syed Ahmed', role: 'Head of Growth', img: '/ahmed.webp', to: '/syed-ahmed' },
                { name: 'Mohammed Farhan Azeez', role: 'Creative Director', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
                { name: 'Syed Ahmed Ali Shadab', role: 'CMO', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
              ].map((m) => (
                <Link key={m.to} to={m.to} className="lead">
                  <img src={m.img} alt={`${m.name}, ${m.role} at Creativals`} width={48} height={48} loading="lazy" />
                  <div>
                    <div className="lead-n">{m.name}</div>
                    <div className="lead-r">{m.role}</div>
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
