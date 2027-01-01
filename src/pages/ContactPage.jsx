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

function matchServiceOption(raw) {
  if (!raw) return null;
  const q = decodeURIComponent(raw).toLowerCase().replace(/[-_]+/g, ' ').trim();
  const exact = SERVICE_NEEDED_OPTIONS.find((opt) => opt.toLowerCase() === q);
  if (exact) return exact;
  if (/(mainten|hosting|server|care|speed|support)/.test(q)) return 'Website Maintenance & Speed Support';
  if (/(autom|whatsapp|chatbot|crm|n8n|ai agent|workflow)/.test(q)) return 'AI, WhatsApp & CRM Automation';
  if (/(brand|logo|ui|ux|design|graphic|packaging|creative|video)/.test(q)) return 'Branding, UI/UX & Creative Design';
  if (/(seo|organic|local|maps|gbp|geo|search engine|ranking)/.test(q)) return 'SEO & Organic Growth (Technical / Local / AI GEO)';
  if (/(ads|ppc|paid|meta|google ads|marketing|social|lead gen)/.test(q)) return 'Digital Marketing & Paid Advertising (Google / Meta)';
  if (/(web|site|ecommerce|e commerce|shopify|wordpress|portal|app|react)/.test(q)) return 'Website & E-Commerce Development';
  return null;
}

function isValidPhone(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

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
  { label: 'Call India Desk', value: DESKS.india.phoneDisplay, href: `tel:${DESKS.india.phoneE164}` },
  { label: 'WhatsApp India', value: DESKS.india.phoneDisplay, href: WA_INDIA },
  { label: 'Call USA Desk', value: DESKS.usa.phoneDisplay, href: `tel:${DESKS.usa.phoneE164}` },
  { label: 'WhatsApp USA / Global', value: DESKS.usa.phoneDisplay, href: WA_USA },
  { label: 'Email Growth Desk', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: 'Book a 30-Min Call', value: 'calendly.com/smmcreativals', href: CALENDLY_URL },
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
  const [serviceOverride, setServiceOverride] = useState(null);
  const [form, setForm] = useState({ name: '', business: '', email: '', phone: '', budget: BUDGET_OPTIONS[0], msg: null, hpWebsite: '' });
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
  const matchedService = matchServiceOption(service || plan);
  const selectedService = serviceOverride ?? matchedService ?? SERVICE_NEEDED_OPTIONS[0];
  const market = marketOverride ?? (urlMarket === 'global' || urlMarket === 'us' ? 'global' : urlMarket === 'uae' ? 'uae' : 'india');
  const displayMsg = form.msg ?? (prefillTopic ? `Interested in ${prefillTopic}. Please review our website and share next steps.` : '');

  useEffect(() => {
    if (!isHydrated) return;
    if (plan || service || industry || hash === '#audit-form') {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isHydrated, plan, service, industry, hash]);

  useSEO({
    title: 'Contact Creativals Hyderabad | Kondapur HQ & Global Desk',
    description: 'Visit or contact Creativals in Kondapur, Hyderabad (+91 799 700 1700) for websites, SEO, ads & automation. Global US/UK/UAE desks available.',
    keywords: 'contact creativals hyderabad, digital marketing agency kondapur contact, book web strategy call hyderabad, creativals phone number',
    canonical: `${ORG.url}/contact`,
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
      `Service Needed: ${selectedService}`,
      `Preferred Desk: ${DESKS[market]?.label || market}`,
      displayMsg.trim() ? `Goal / Brief: ${displayMsg.trim()}` : null,
    ],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Your name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) er.email = 'Please enter a valid work email address.';
    if (!isValidPhone(form.phone)) er.phone = 'Please enter a valid phone number (7–15 digits).';
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    const trimmedBusiness = form.business.trim();
    const cleanBusiness = trimmedBusiness || 'New Business / No Website Yet';
    const scopeLabel = prefillTopic || selectedService || 'General Growth Diagnostic';
    const originatingParam = service ? `service=${service}` : plan ? `plan=${plan}` : industry ? `industry=${industry}` : '';
    const combinedNotes = [
      `Primary Service: ${selectedService}`,
      originatingParam ? `Landing Param: ${originatingParam}` : null,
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
    if (result.emailDispatched) {
      trackEvent('generate_lead', {
        location: 'contact_page',
        business: cleanBusiness,
        market,
        topic: scopeLabel,
        landing_service: selectedService,
        ...(originatingParam ? { originating_param: originatingParam } : {}),
        email_dispatched: true,
        server_delivered: result.serverDelivered,
        webhook_delivered: result.webhookDelivered,
      });
      trackEvent('lead_form_submit', { location: 'contact_page', business: cleanBusiness, market, topic: scopeLabel, landing_service: selectedService });
    }
    setSubmitting(false);
    setSubmission(result);
  };

  const targetWa = DESKS[market]?.whatsappUrl || WA_INDIA;
  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';
  const trimmedBusiness = form.business.trim();

  return (
    <div>
      {/* ── HERO ── */}
      <section className="phero nx">
        <div className="wrap phero-in is-solo">
          <div>
            <p className="eyebrow">
              <span className="cv-live" suppressHydrationWarning style={{ background: isOnline ? 'var(--ok)' : 'var(--sun)' }} />
              <span suppressHydrationWarning>{isOnline ? 'Hyderabad HQ online · Mon–Sat, 10 AM–7 PM IST' : 'Kondapur, Hyderabad HQ · Submit brief 24/7'}</span>
            </p>
            <h1 className="h1">
              Talk to our team <br />
              <em>in Hyderabad<Dot /></em>
            </h1>
            <p className="lede">
              Visit our Kondapur headquarters or connect online from anywhere. Share your website or goal and we&apos;ll send back a clear, practical plan within 2 business hours.
            </p>
            <div className="phero-cta">
              <a href="#audit-form" className="btn btn-ink">
                Send Project Brief <Arr down />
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
            <form id="audit-form" method="POST" action={CHANNELS.enquiryEndpoint} data-qa="contact-audit-form" data-qa-state={uiState} onSubmit={handleSubmit} noValidate className="panel cv-form">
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
                    <span className="cx-label">Office / Region Desk</span>
                    <div className="seg">
                      {[
                        { id: 'india', label: 'Hyderabad HQ (+91)' },
                        { id: 'global', label: 'US / Global (+1)' },
                        { id: 'uae', label: 'UAE / Dubai' },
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
                      <label className="cx-label" htmlFor="ct-name">Your name *</label>
                      <input id="ct-name" name="name" required className="cx-input" type="text" autoComplete="name" value={form.name} onChange={setField('name')} placeholder="Full name" aria-invalid={!!errors.name} />
                      {errors.name && <span className="cv-err">{errors.name}</span>}
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-email">Work email *</label>
                      <input id="ct-email" name="email" required className="cx-input" type="email" autoComplete="email" value={form.email} onChange={setField('email')} placeholder="you@company.com" aria-invalid={!!errors.email} />
                      {errors.email && <span className="cv-err">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="fgrid">
                    <div>
                      <label className="cx-label" htmlFor="ct-service">Service needed</label>
                      <select id="ct-service" name="serviceType" className="cx-input" value={selectedService} onChange={(e) => setServiceOverride(e.target.value)} style={{ cursor: 'pointer' }}>
                        {SERVICE_NEEDED_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-budget">Budget range (optional)</label>
                      <select id="ct-budget" name="budget" className="cx-input" value={form.budget} onChange={setField('budget')} style={{ cursor: 'pointer' }}>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="fgrid">
                    <div>
                      <label className="cx-label" htmlFor="ct-business">Company or website URL (optional)</label>
                      <input id="ct-business" name="business" className="cx-input" type="text" autoComplete="organization" value={form.business} onChange={setField('business')} placeholder="https://yourcompany.com" />
                    </div>
                    <div>
                      <label className="cx-label" htmlFor="ct-phone">Phone / WhatsApp (optional)</label>
                      <input id="ct-phone" name="phone" className="cx-input" type="tel" autoComplete="tel" value={form.phone} onChange={setField('phone')} placeholder="+91 98xxx xxxxx / +1..." aria-invalid={!!errors.phone} />
                      {errors.phone && <span className="cv-err">{errors.phone}</span>}
                    </div>
                  </div>
                  <div>
                    <label className="cx-label" htmlFor="ct-msg">Project details (optional)</label>
                    <textarea id="ct-msg" name="notes" className="cx-input" rows={3} value={displayMsg} onChange={setField('msg')} placeholder="New website, SEO, Google Ads, branding, or automation..." style={{ resize: 'vertical' }} />
                  </div>
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                    <label htmlFor="ct-hp-web">Company Website Mirror</label>
                    <input id="ct-hp-web" type="text" name="hp_website" tabIndex={-1} autoComplete="off" value={form.hpWebsite} onChange={setField('hpWebsite')} />
                  </div>
                  <input type="hidden" name="source" value="contact_page_form" />
                  <input type="hidden" name="originating_service" value={prefillTopic || selectedService} />
                  <button type="submit" disabled={submitting} className="btn btn-ink cv-full">
                    {submitting ? 'Sending to hello@creativals.com…' : <>Send Message <Arr /></>}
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
                      ? <>Enquiry sent successfully to <strong className="cv-hi">{CONTACT_EMAIL}</strong>{trimmedBusiness ? <> for <strong className="cv-hi">{trimmedBusiness}</strong></> : null}. Need an immediate slot? Pick an instant option below:</>
                      : submission.storedOnServer
                        ? <>Your brief{trimmedBusiness ? <> for <strong className="cv-hi">{trimmedBusiness}</strong></> : null} is saved safely in our server backup, but automatic email delivery could not confirm right now. Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our desk sees it immediately:</>
                        : <>Automatic email delivery is unavailable from this connection right now (your draft{trimmedBusiness ? <> for <strong className="cv-hi">{trimmedBusiness}</strong></> : null} is saved on this device). Click <strong>Send Now on Regional WhatsApp</strong> or <strong>Send Copy via Email</strong> below so our team receives it immediately:</>}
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
                    data-track-location="contact_card"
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
