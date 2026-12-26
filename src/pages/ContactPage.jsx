import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { contactPageSchema } from '../config/schema';
import { ORG, DESKS, CHANNELS, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, PROOF_FACTS } from '../config/organization';
import { WA_INDIA, WA_USA, CALENDLY_URL, CONTACT_EMAIL, waLink, trackEvent } from '../components/ui/primitives';
import { Arr, Dot, Rv, SecLabel, noDash } from '../components/ui/ds';
import { buildBriefMailto, getSubmissionUiState, submitLeadToPipeline } from '../utils/leadPipeline';
import DirectoryTrustBadges from '../components/ui/DirectoryTrustBadges';
import '../styles/pages/convert.css';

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

  const targetWa = DESKS[market]?.whatsappUrl || WA_INDIA;
  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">
              <span className="cv-live" suppressHydrationWarning style={{ background: isOnline ? 'var(--ok)' : 'var(--sun)' }} />
              <span suppressHydrationWarning>{isOnline ? 'Desks online, EST / GMT / GST / IST overlap' : 'Submit brief 24/7 or pick a live calendar slot'}</span>
            </p>
            <h1 className="h1">
              Let's architect your<br />
              <em>growth system<Dot /></em>
            </h1>
            <p className="lede">
              Share your website URL and growth objectives, we'll run a full technical, conversion, and search visibility diagnostic and meet with a clear roadmap.
            </p>
            <div className="phero-cta">
              <a href="#audit-form" className="btn btn-ink">
                Submit Scope Brief <Arr down />
              </a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_hero_calendly" className="btn btn-line">
                Book 30-Min Strategy Call <Arr />
              </a>
              <a href={waLink('Hi! I want a free Growth Audit.', targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_hero_wa" className="tlink">
                WhatsApp Desk <Arr />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 · 2-STEP CRM FORM + NEXT STEPS ── */}
      <section className="sec sec-tint nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="01">Start the conversation</SecLabel>
            <h2 className="h2">
              One brief.<br />
              <span className="dim">Zero dropped leads<Dot /></span>
            </h2>
          </Rv>

          <div className="duo" style={{ alignItems: 'start' }}>
            {/* LEFT: 2-Step CRM-Safe Lead Form */}
            <form id="audit-form" data-qa="contact-audit-form" data-qa-state={uiState} onSubmit={handleSubmit} noValidate className="panel cv-form">
              {prefillTopic && (
                <div className="cv-flag">
                  <span>
                    {`Selected Scope: ${prefillTopic}`}
                  </span>
                </div>
              )}

              {!submission ? (
                <>
                  <div>
                    <span className="cx-label">Select Region Desk</span>
                    <div className="seg">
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
                            className={active ? 'is-on' : undefined}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="fgrid">
                    <div>
                      <label className="cx-label" htmlFor="ct-name">Your full name *</label>
                      <input id="ct-name" className="cx-input" type="text" autoComplete="name" value={form.name} onChange={setField('name')} placeholder="Full name" aria-invalid={!!errors.name} />
                      {errors.name && <span className="cv-err">{errors.name}</span>}
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-email">Work email *</label>
                      <input id="ct-email" className="cx-input" type="email" autoComplete="email" value={form.email} onChange={setField('email')} placeholder="you@company.com" aria-invalid={!!errors.email} />
                      {errors.email && <span className="cv-err">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="fgrid">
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
                  <div className="fgrid">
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
                  <button type="submit" disabled={submitting} className="btn btn-ink cv-full">
                    {submitting ? 'Sending to hello@creativals.com…' : <>Send Scope to Creativals <Arr /></>}
                  </button>
                  <div className="cv-row">
                    <span className="fine" style={{ marginTop: 0 }}>
                      {`${PROOF_FACTS.replySla} (IST) · Direct delivery to hello@creativals.com`}
                    </span>
                    <DirectoryTrustBadges compact />
                  </div>
                  <div className="cv-pair">
                    <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_form_calendly" className="btn btn-line btn-sm">
                      Book 30-Min Call <Arr />
                    </a>
                    <a href={waLink(`Hi Creativals! Website/Business: ${form.business || '[URL]'}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_form_wa" className="btn btn-line btn-sm">
                      Chat on WhatsApp <Arr />
                    </a>
                  </div>
                </>
              ) : (
                <div role={emailSentOk ? 'status' : 'alert'} className="panel panel-navy cv-done">
                  <div className={`cv-done-k ${emailSentOk ? 'is-ok' : 'is-wait'}`}>
                    <i aria-hidden="true" />
                    <span>
                      {emailSentOk
                        ? `STEP 2 / 2 · ENQUIRY SENT SUCCESSFULLY (${submission.payload.id.toUpperCase()})`
                        : submission.storedOnServer
                          ? `SAVED IN SERVER BACKUP · COMPLETE VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`
                          : `ACTION NEEDED · SEND VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`}
                    </span>
                  </div>
                  <p>
                    {emailSentOk
                      ? <>Enquiry sent successfully to <strong className="cv-hi">{CONTACT_EMAIL}</strong> for <strong className="cv-hi">{form.business}</strong>. Need an immediate slot? Pick an instant option below:</>
                      : submission.storedOnServer
                        ? <>Your brief for <strong className="cv-hi">{form.business}</strong> is saved safely in our server backup, but automatic email delivery could not confirm right now. Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our desk sees it immediately:</>
                        : <>Automatic email delivery is unavailable from this connection right now (your draft for <strong className="cv-hi">{form.business}</strong> is saved on this device). Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our team receives it immediately:</>}
                  </p>
                  {emailSentOk ? (
                    <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_step2_calendly" className="btn btn-paper cv-full">
                      Book Instant 30-Min Strategy Call <Arr />
                    </a>
                  ) : (
                    <a href={waLink(`Hi Creativals! Ref ${submission.payload.id}\nName: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nGoal: ${displayMsg}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_step2_wa_primary" className="btn btn-paper cv-full">
                      Send Now on Regional WhatsApp <Arr />
                    </a>
                  )}
                  <div className="cv-pair">
                    {emailSentOk ? (
                      <a href={waLink(`Hi Creativals! Ref ${submission.payload.id}\nName: ${form.name}\nBusiness: ${form.business}\nEmail: ${form.email}\n${displayMsg}`, targetWa)} target="_blank" rel="noreferrer" data-track-location="contact_step2_wa" className="btn btn-ghost btn-sm">
                        Chat on Regional WhatsApp <Arr />
                      </a>
                    ) : (
                      <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_step2_calendly" className="btn btn-ghost btn-sm">
                        Book 30-Min Call <Arr />
                      </a>
                    )}
                    <a href={mailtoBrief} data-track-location="contact_step2_email" className="btn btn-ghost btn-sm">
                      Send Copy via Email <Arr />
                    </a>
                  </div>
                  <div className="cv-row">
                    <button type="button" onClick={() => setSubmission(null)} className="cv-textbtn">
                      ← Edit details or submit another site
                    </button>
                    {!emailSentOk && (
                      <button type="submit" disabled={submitting} className="cv-textbtn is-ok">
                        Retry Auto-Send ↻
                      </button>
                    )}
                  </div>
                </div>
              )}
            </form>

            {/* RIGHT: what happens next + direct contact */}
            <div>
              <div className="sub-h is-first">
                What happens next
              </div>
              <div className="pts pts-1">
                {STEPS.map((s) => (
                  <div key={s.n} className="pt">
                    <div className="pt-k">{s.n}</div>
                    <div>
                      <div className="pt-t">{s.title}</div>
                      <p>{noDash(s.body)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sub-h">
                Direct regional desks
              </div>
              <div className="pts pts-2">
                {CONTACTS.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={() => c.track && trackEvent(c.track, { location: 'contact_card' })}
                    className="pt"
                  >
                    <div className="pt-k">{c.label}</div>
                    <div className="desk-v">{c.value}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 · GLOBAL MARKETS & HQ ── */}
      <section className="sec nx">
        <div className="wrap">
          <Rv as="header" className="sec-head">
            <SecLabel n="02">Global footprint &amp; HQ</SecLabel>
            <h2 className="h2">
              Hyderabad HQ.<br />
              <span className="dim">Global execution<Dot /></span>
            </h2>
            <div className="sec-side">
              <div className="pills">
                {GLOBAL_MARKETS.map((city) => (
                  <span key={city}>
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </Rv>

          <div className="duo">
            <div className="panel">
              <div className="panel-k">
                Headquarters, Kondapur, Hyderabad
              </div>
              <address>
                <strong>{ORG.name}</strong><br />
                {FULL_ADDRESS}
              </address>
              <div className="fine">MON–SAT · 10AM–7PM IST + US/GMT/GST OVERLAP</div>
              <div style={{ marginTop: 'auto', paddingTop: 22 }}>
                <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="btn btn-ink btn-sm">
                  Get directions <Arr />
                </a>
              </div>
            </div>
            {showMap ? (
              <iframe
                src={MAPS_EMBED_URL}
                title={`${ORG.name} office location — Kondapur, Hyderabad (Google Maps)`}
                referrerPolicy="no-referrer-when-downgrade"
                className="cv-map"
              />
            ) : (
              <div className="panel" style={{ minHeight: 320, justifyContent: 'center', alignItems: 'flex-start' }}>
                <div className="panel-k">
                  Interactive Map · Kondapur, Hyderabad
                </div>
                <p style={{ maxWidth: 420 }}>
                  Load embedded Google Maps on demand, keeping mobile and desktop performance fast until requested.
                </p>
                <div className="btn-row" style={{ marginTop: 18 }}>
                  <button type="button" onClick={() => setShowMap(true)} className="btn btn-ink btn-sm">
                    Load Interactive Map <Arr />
                  </button>
                  <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="btn btn-line btn-sm">
                    Open in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="sub-h">
              YOU SPEAK DIRECTLY WITH THE SENIOR LEADS HANDLING DELIVERY
            </div>
            <div className="leads">
              {DESK_LEADS.map((dl) => (
                <Link key={dl.to} to={dl.to} className="lead">
                  <img src={dl.img} alt={`${dl.name} — ${dl.role}`} width={48} height={48} loading="lazy" />
                  <div>
                    <div className="lead-n">{dl.name}</div>
                    <div className="lead-r">{dl.role}</div>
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
