import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { contactPageSchema } from '../config/schema';
import { ORG, DESKS, CHANNELS, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, PROOF_FACTS } from '../config/organization';
import { Reveal, SecNum, WA_INDIA, WA_USA, CALENDLY_URL, CONTACT_EMAIL, waLink, trackEvent, mono } from '../components/ui/primitives';
import { buildBriefMailto, getSubmissionUiState, submitLeadToPipeline } from '../utils/leadPipeline';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';

const SERVICE_NEEDED_OPTIONS = [
  'Full-Service Growth Partner (Multiple Services)',
  'Website & E-Commerce Development',
  'SEO & Organic Growth (Technical / Local / AI GEO)',
  'Digital Marketing & Paid Advertising (Google / Meta)',
  'Branding, UI/UX & Creative Design',
  'AI, WhatsApp & CRM Automation',
  'Website Maintenance & Speed Support',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss on call',
  'India Retainer (₹25,000 – ₹55,000+/mo)',
  'Fixed Website / E-Commerce Project',
  'International Monthly Retainer ($1,500 – $5,000+/mo)',
  'Dedicated Partner Pod / Custom Enterprise',
];

const DESK_LEADS = [
  { name: 'Mohammed Rahil Azeez', role: 'Founder & Growth', img: '/rahil.webp', to: '/mohammed-rahil-azeez' },
  { name: 'Mohammed Rian Azeez', role: 'Engineering Lead', img: '/rian.webp', to: '/mohammed-rian-azeez' },
  { name: 'Syed Ahmed', role: 'SEO & Paid Growth', img: '/ahmed.webp', to: '/syed-ahmed' },
  { name: 'Mohammed Farhan Azeez', role: 'Creative Director', img: '/farhan.webp', to: '/mohammed-farhan-azeez' },
  { name: 'Syed Ahmed Ali Shadab', role: 'CMO & Lifecycle', img: '/shadab.webp', to: '/syed-ahmed-ali-shadab' },
];

const CONTACT_SCHEMA = contactPageSchema();

const STEPS = [
  { n: '1', title: 'Submit Diagnostic Scope', body: 'Takes 30 seconds. Your website URL, market, and goal are saved reliably—never lost in chat.' },
  { n: '2', title: 'Technical & Funnel Review', body: 'We inspect mobile speed, search visibility, tracking health, and conversion gaps before talking.' },
  { n: '3', title: 'Book Strategy Call or Get Brief', body: 'Choose an instant 30-min call (US/UK/UAE/IN overlap) or receive a written 30-day growth plan.' },
];

const CONTACTS = [
  { label: 'Call India Desk', value: DESKS.india.phoneDisplay, href: `tel:${DESKS.india.phoneE164}`, track: 'phone_cta_click' },
  { label: 'WhatsApp India', value: DESKS.india.phoneDisplay, href: WA_INDIA, track: 'whatsapp_cta_click' },
  { label: 'Call USA Desk', value: DESKS.usa.phoneDisplay, href: `tel:${DESKS.usa.phoneE164}`, track: 'phone_cta_click' },
  { label: 'WhatsApp USA / Global', value: DESKS.usa.phoneDisplay, href: WA_USA, track: 'whatsapp_cta_click' },
  { label: 'Email Growth Desk', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, track: 'email_cta_click' },
  { label: 'Book a 30-Min Call', value: 'calendly.com/smmcreativals', href: CALENDLY_URL, track: 'calendly_cta_click' },
];

const GLOBAL_MARKETS = ['HYDERABAD HQ', 'INDIA', 'USA', 'UAE / DUBAI', 'CANADA', 'MALAYSIA', 'AUSTRALIA', 'UK READY'];

const subscribeEmpty = () => () => {};
const getClientTrue = () => true;
const getServerFalse = () => false;

function getIsIstOnline() {
  try {
    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(new Date());
    const h = parseInt(hourStr, 10) % 24;
    return h >= 10 && h < 19;
  } catch {
    return false;
  }
}

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const isHydrated = useSyncExternalStore(subscribeEmpty, getClientTrue, getServerFalse);
  const [marketOverride, setMarketOverride] = useState(null);
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', serviceType: SERVICE_NEEDED_OPTIONS[0], budget: BUDGET_OPTIONS[0], msg: null, hpWebsite: '' });
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [liveOnline, setLiveOnline] = useState(null);
  const isOnline = liveOnline ?? (isHydrated ? getIsIstOnline() : false);

  useEffect(() => {
    const tid = setInterval(() => setLiveOnline(getIsIstOnline()), 60000);
    return () => clearInterval(tid);
  }, []);

  const hashStr = isHydrated ? hash.replace(/^#/, '') : '';
  const hashParams = new URLSearchParams(hashStr.includes('=') ? hashStr : '');
  const plan = isHydrated ? (hashParams.get('plan') || searchParams.get('plan')) : null;
  const service = isHydrated ? (hashParams.get('service') || searchParams.get('service')) : null;
  const industry = isHydrated ? (hashParams.get('industry') || searchParams.get('industry')) : null;
  const urlMarket = isHydrated ? (hashParams.get('market') || searchParams.get('market')) : null;
  const prefillTopic = plan
    ? `Scope Plan: ${plan}`
    : service
      ? `Service Focus: ${service}`
      : industry
        ? `Industry Vertical: ${industry}`
        : '';
  const market = marketOverride ?? (urlMarket === 'global' || urlMarket === 'us' ? 'global' : urlMarket === 'uae' ? 'uae' : 'india');
  const displayMsg = form.msg ?? (prefillTopic ? `Interested in ${prefillTopic}. Please review our website and share next steps.` : '');

  useEffect(() => {
    if (!isHydrated) return;
    if (plan || service || industry || hash === '#audit-form') {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isHydrated, plan, service, industry, hash]);

  useSEO({
    title: 'Contact Creativals | Global Web, SEO & Growth Desk',
    description: 'Book a 30-min strategy call or submit a diagnostic website scope. Dedicated USA/Global (+1), UAE, and India HQ (+91) engineering desks.',
    keywords: 'contact creativals, global digital marketing agency contact, book web strategy call, hyderabad agency headquarters',
    schema: CONTACT_SCHEMA,
  });

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const mailtoBrief = buildBriefMailto({
    to: CONTACT_EMAIL,
    subject: `Growth Audit Scope${form.business.trim() ? ` — ${form.business.trim()}` : prefillTopic ? ` — ${prefillTopic}` : ''}`,
    lines: [
      'Hi Creativals Team,',
      '',
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.business.trim() ? `Business / Website URL: ${form.business.trim()}` : null,
      form.email.trim() ? `Work Email: ${form.email.trim()}` : null,
      form.phone.trim() ? `Phone / WhatsApp: ${form.phone.trim()}` : null,
      `Preferred Desk: ${DESKS[market]?.label || market}`,
      displayMsg.trim() ? `Goal / Brief: ${displayMsg.trim()}` : null,
    ],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Your name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) er.email = 'Please enter a valid work email address.';
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    const cleanBusiness = form.business.trim() || 'New Business / No Website Yet';
    const scopeLabel = prefillTopic || form.serviceType || 'General Growth Diagnostic';
    const combinedNotes = [
      `Primary Service: ${form.serviceType}`,
      `Budget Range: ${form.budget}`,
      displayMsg ? `Notes: ${displayMsg}` : null,
    ].filter(Boolean).join('\n');

    setSubmitting(true);
    const result = await submitLeadToPipeline({
      source: 'contact_page_form',
      leadType: 'commercial_contact',
      name: form.name,
      email: form.email,
      phone: form.phone,
      website: cleanBusiness,
      market,
      scope: scopeLabel,
      notes: combinedNotes,
      hp_website: form.hpWebsite,
    });
    trackEvent('generate_lead', {
      location: 'contact_page',
      business: cleanBusiness,
      market,
      topic: scopeLabel,
      email_dispatched: result.emailDispatched,
      server_delivered: result.serverDelivered,
      webhook_delivered: result.webhookDelivered,
    });
    trackEvent('lead_form_submit', { location: 'contact_page', business: cleanBusiness, market, topic: scopeLabel });
    setSubmitting(false);
    setSubmission(result);
  };

  const errStyle = mono({ display: 'block', fontSize: 11, letterSpacing: '.06em', color: '#B91C1C', fontWeight: 600, marginTop: 7 });
  const targetWa = DESKS[market]?.whatsappUrl || WA_INDIA;
  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';

  return (
    <div>
      {/* ── HERO (indigo) ──────────────────────────────────────── */}
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 'clamp(52px, 6vw, 76px)', paddingBottom: 'clamp(48px, 6vw, 68px)' }}>
          <Reveal>
            <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22, lineHeight: 1.4 })}>
              <span className="cx-dot" suppressHydrationWarning style={{ background: isOnline ? '#3DDC84' : '#FFD84D', flex: 'none' }} />
              <span suppressHydrationWarning>{isOnline ? 'Desks online — EST / GMT / GST / IST overlap' : 'Submit brief 24/7 or pick a live calendar slot'}</span>
            </div>
          </Reveal>
          <Reveal>
            <h1 className="cx-display cx-h1">
              Let's architect your<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth system.</span>
            </h1>
          </Reveal>
          <Reveal>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 620, marginTop: 26 }}>
              Share your website URL and growth objectives—we'll run a full technical, conversion, and search visibility diagnostic and meet with a clear roadmap.
            </p>
          </Reveal>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
              <a href="#audit-form" className="cx-btn cx-btn-lg cx-btn-yellow">
                Submit Scope Brief ↓
              </a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_hero_calendly" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Book 30-Min Strategy Call →
              </a>
              <a href={waLink('Hi! I want a free Growth Audit.', targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_hero_wa" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                WhatsApp Desk →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · 2-STEP CRM FORM + NEXT STEPS (cream) ──────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Start the conversation" /></Reveal>
          <Reveal>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 52 }}>
              One brief.<br />
              <span style={{ color: 'var(--indigo)', fontStyle: 'italic' }}>Zero dropped leads.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ alignItems: 'start' }}>
            {/* LEFT — 2-Step CRM-Safe Lead Form */}
            <form id="audit-form" data-qa="contact-audit-form" data-qa-state={uiState} onSubmit={handleSubmit} noValidate className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 18, scrollMarginTop: 90 }}>
              {prefillTopic && (
                <div style={{ background: '#FFF8E0', border: '2px solid #17151A', borderRadius: 10, padding: '10px 14px' }}>
                  <span style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--indigo)' })}>
                    {`Selected Scope: ${prefillTopic}`}
                  </span>
                </div>
              )}

              {!submission ? (
                <>
                  <div>
                    <span className="cx-label">Select Region Desk</span>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
                      {[
                        { id: 'global', label: 'US / Global (+1)' },
                        { id: 'uae', label: 'UAE / Dubai' },
                        { id: 'india', label: 'India HQ (+91)' },
                      ].map((opt) => {
                        const active = market === opt.id;
                        return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMarketOverride(opt.id)}
                        aria-pressed={active}
                        style={{
                          ...mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase' }),
                          padding: '10px 8px',
                          minHeight: 44,
                          borderRadius: 6,
                          border: '1.5px solid #17151A',
                          cursor: 'pointer',
                          background: active ? '#FFD84D' : '#F4F2EC',
                          color: '#17151A',
                        }}
                      >
                        {opt.label}
                      </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="cx-grid2" style={{ gap: 14 }}>
                    <div>
                      <label className="cx-label" htmlFor="ct-name">Your full name *</label>
                      <input id="ct-name" className="cx-input" type="text" autoComplete="name" value={form.name} onChange={setField('name')} placeholder="Full name" aria-invalid={!!errors.name} />
                      {errors.name && <span style={errStyle}>{errors.name}</span>}
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-email">Work email *</label>
                      <input id="ct-email" className="cx-input" type="email" autoComplete="email" value={form.email} onChange={setField('email')} placeholder="you@company.com" aria-invalid={!!errors.email} />
                      {errors.email && <span style={errStyle}>{errors.email}</span>}
                    </div>
                  </div>
                  <div className="cx-grid2" style={{ gap: 14 }}>
                    <div>
                      <label className="cx-label" htmlFor="ct-service">Service Needed</label>
                      <select id="ct-service" className="cx-input" value={form.serviceType} onChange={setField('serviceType')} style={{ cursor: 'pointer' }}>
                        {SERVICE_NEEDED_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-budget">Estimated Budget Range (Optional)</label>
                      <select id="ct-budget" className="cx-input" value={form.budget} onChange={setField('budget')} style={{ cursor: 'pointer' }}>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="cx-grid2" style={{ gap: 14 }}>
                    <div>
                      <label className="cx-label" htmlFor="ct-business">Business Name or Website URL (Optional)</label>
                      <input id="ct-business" className="cx-input" type="text" autoComplete="organization" value={form.business} onChange={setField('business')} placeholder="https://yourcompany.com" />
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-phone">Phone / WhatsApp (Optional for global email-first)</label>
                      <input id="ct-phone" className="cx-input" type="tel" autoComplete="tel" value={form.phone} onChange={setField('phone')} placeholder="+1 / +44 / +971 / +91..." />
                    </div>
                  </div>
                  <div>
                    <label className="cx-label" htmlFor="ct-msg">Project Goals &amp; Timeline (Optional)</label>
                    <textarea id="ct-msg" className="cx-input" rows={3} value={displayMsg} onChange={setField('msg')} placeholder="New website/Shopify build, SEO & AI search visibility, paid ads, branding, or CRM automation..." style={{ resize: 'vertical' }} />
                  </div>
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                    <label htmlFor="ct-hp-web">Company Website Mirror</label>
                    <input id="ct-hp-web" type="text" name="hp_website" tabIndex={-1} autoComplete="off" value={form.hpWebsite} onChange={setField('hpWebsite')} />
                  </div>
                  <button type="submit" disabled={submitting} className="cx-btn cx-btn-lg cx-btn-yellow" style={{ width: '100%' }}>
                    {submitting ? 'Sending to hello@creativals.com…' : 'Send Scope to Creativals →'}
                  </button>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <span style={mono({ fontSize: 11, fontWeight: 700, color: 'var(--indigo)' })}>
                      {`${PROOF_FACTS.replySla} (IST) · Direct delivery to hello@creativals.com`}
                    </span>
                    <DirectoryTrustBadges compact />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_form_calendly" className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '12px 10px', fontSize: 11 }}>
                      Book 30-Min Call →
                    </a>
                    <a href={waLink(`Hi Creativals! Website/Business: ${form.business || '[URL]'}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_form_wa" className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '12px 10px', fontSize: 11 }}>
                      Chat on WhatsApp →
                    </a>
                  </div>
                </>
              ) : (
                <div
                  role={emailSentOk ? 'status' : 'alert'}
                  style={{ display: 'flex', flexDirection: 'column', gap: 14, background: '#17151A', color: '#F4F2EC', borderRadius: 14, padding: '22px' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: emailSentOk ? '#3DDC84' : '#FFD84D', flex: 'none' }} />
                    <span style={mono({ fontSize: 12, letterSpacing: '.06em', color: emailSentOk ? '#3DDC84' : '#FFD84D' })}>
                      {emailSentOk
                        ? `STEP 2 / 2 · ENQUIRY SENT SUCCESSFULLY (${submission.payload.id.toUpperCase()})`
                        : submission.storedOnServer
                          ? `SAVED IN SERVER BACKUP · COMPLETE VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`
                          : `ACTION NEEDED · SEND VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(244,242,236,.88)' }}>
                    {emailSentOk
                      ? <>Enquiry sent successfully to <strong style={{ color: '#FFD84D' }}>{CONTACT_EMAIL}</strong> for <strong style={{ color: '#FFD84D' }}>{form.business}</strong>. Need an immediate slot? Pick an instant option below:</>
                      : submission.storedOnServer
                        ? <>Your brief for <strong style={{ color: '#FFD84D' }}>{form.business}</strong> is saved safely in our server backup, but automatic email delivery could not confirm right now. Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our desk sees it immediately:</>
                        : <>Automatic email delivery is unavailable from this connection right now (your draft for <strong style={{ color: '#FFD84D' }}>{form.business}</strong> is saved on this device). Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our team receives it immediately:</>}
                  </p>
                  {emailSentOk ? (
                    <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_step2_calendly" className="cx-btn cx-btn-lg cx-btn-yellow" style={{ width: '100%' }}>
                      Book Instant 30-Min Strategy Call →
                    </a>
                  ) : (
                    <a href={waLink(`Hi Creativals! Ref ${submission.payload.id}\nName: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nGoal: ${displayMsg}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_step2_wa_primary" className="cx-btn cx-btn-lg cx-btn-yellow" style={{ width: '100%' }}>
                      Send Now on Regional WhatsApp →
                    </a>
                  )}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {emailSentOk ? (
                      <a href={waLink(`Hi Creativals! Ref ${submission.payload.id}\nName: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\n${displayMsg}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_step2_wa" className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '12px 10px', fontSize: 11 }}>
                        Chat on Regional WhatsApp →
                      </a>
                    ) : (
                      <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_step2_calendly" className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '12px 10px', fontSize: 11 }}>
                        Book 30-Min Call →
                      </a>
                    )}
                    <a href={mailtoBrief} data-track-location="contact_step2_email" className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '12px 10px', fontSize: 11 }}>
                      Send Copy via Email →
                    </a>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <button type="button" onClick={() => setSubmission(null)} style={{ background: 'none', border: 'none', color: '#FFD84D', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 12 }}>
                      ← Edit details or submit another site
                    </button>
                    {!emailSentOk && (
                      <button type="submit" disabled={submitting} style={{ background: 'none', border: 'none', color: '#3DDC84', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 12 }}>
                        Retry Auto-Send ↻
                      </button>
                    )}
                  </div>
                </div>
              )}
            </form>

            {/* RIGHT — what happens next + direct contact */}
            <div>
              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 20 })}>
                What happens next
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
                {STEPS.map((s) => (
                  <div key={s.n} style={{ border: '2px solid #17151A', borderRadius: 16, padding: '22px 24px', background: '#FFFFFF', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                    <div style={{ fontWeight: 900, fontSize: 36, fontStretch: '120%', color: 'var(--indigo)', lineHeight: 1, flex: 'none' }}>{s.n}</div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{s.title}</div>
                      <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.8)' }}>{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 20 })}>
                Direct regional desks
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {CONTACTS.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={() => c.track && trackEvent(c.track, { location: 'contact_card' })}
                    className="cx-card"
                    style={{ display: 'block', textDecoration: 'none', color: 'inherit', padding: '20px', height: '100%', boxSizing: 'border-box' }}
                  >
                    <div style={mono({ fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(23,21,26,.76)', marginBottom: 8 })}>{c.label}</div>
                    <div style={{ fontWeight: 800, fontSize: 15, wordBreak: 'break-word' }}>{c.value}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 · GLOBAL MARKETS & HQ (ink) ────────────────────────── */}
      <section data-surface="dark" style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Global footprint & HQ" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
            <h2 className="cx-display cx-h2">
              Hyderabad HQ.<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Global execution.</span>
            </h2>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 620 }}>
              {GLOBAL_MARKETS.map((city) => (
                <span key={city} className="cx-office-pill" style={mono({ fontSize: 11.5, fontWeight: 600, letterSpacing: '.08em', border: '1px solid rgba(244,242,236,.3)', borderRadius: 4, padding: '9px 16px' })}>
                  {city}
                </span>
              ))}
            </div>
          </div>

          <div className="cx-grid2" style={{ alignItems: 'stretch', marginTop: 48 }}>
            <div style={{ border: '2px solid rgba(244,242,236,.3)', borderRadius: 16, padding: '28px', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D' })}>
                Headquarters — Kondapur, Hyderabad
              </div>
              <address style={{ fontStyle: 'normal', margin: 0, fontSize: 16, lineHeight: 1.7, color: 'rgba(244,242,236,.88)' }}>
                <strong>{ORG.name}</strong><br />
                {FULL_ADDRESS}
              </address>
              <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', color: 'rgba(244,242,236,.82)' })}>MON–SAT · 10AM–7PM IST + US/GMT/GST OVERLAP</div>
              <div style={{ marginTop: 'auto' }}>
                <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-yellow" style={{ padding: '14px 22px', fontSize: 12.5 }}>
                  Get directions →
                </a>
              </div>
            </div>
            {showMap ? (
              <iframe
                src={MAPS_EMBED_URL}
                title={`${ORG.name} office location — Kondapur, Hyderabad (Google Maps)`}
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: '100%', height: '100%', minHeight: 320, border: '2px solid rgba(244,242,236,.3)', borderRadius: 16, filter: 'grayscale(1) contrast(1.05)', display: 'block', boxSizing: 'border-box' }}
              />
            ) : (
              <div style={{ width: '100%', height: '100%', minHeight: 320, border: '2px solid rgba(244,242,236,.3)', borderRadius: 16, padding: '28px', boxSizing: 'border-box', background: 'rgba(244,242,236,.04)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: 16 }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D' })}>
                  Interactive Map · Kondapur, Hyderabad
                </div>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(244,242,236,.85)', maxWidth: 420 }}>
                  Load embedded Google Maps on demand—keeping mobile and desktop performance fast until requested.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => setShowMap(true)} className="cx-btn cx-btn-yellow" style={{ padding: '13px 20px', fontSize: 12.5 }}>
                    Load Interactive Map →
                  </button>
                  <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-outline-cream" style={{ padding: '13px 20px', fontSize: 12.5 }}>
                    Open in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: 40, borderTop: '1px solid rgba(244,242,236,.18)', paddingTop: 28 }}>
            <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#FFD84D', marginBottom: 16 })}>
              YOU SPEAK DIRECTLY WITH THE SENIOR LEADS HANDLING DELIVERY
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 12 }}>
              {DESK_LEADS.map((dl) => (
                <Link
                  key={dl.to}
                  to={dl.to}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12, border: '1px solid rgba(244,242,236,.24)', background: 'rgba(255,255,255,.04)', textDecoration: 'none', color: '#F4F2EC' }}
                >
                  <img src={dl.img} alt={`${dl.name} — ${dl.role}`} width={48} height={48} loading="lazy" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover', border: '1.5px solid #FFD84D', flex: 'none' }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 13.5, color: '#FFD84D' }}>{dl.name}</div>
                    <div style={mono({ fontSize: 11, opacity: .78, marginTop: 2 })}>{dl.role}</div>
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

export default ContactPage;
