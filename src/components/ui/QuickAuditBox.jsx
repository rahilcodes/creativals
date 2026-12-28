import React, { useId, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  WA_INDIA,
  WA_USA,
  CALENDLY_URL,
  CONTACT_EMAIL,
  waLink,
  trackEvent,
  mono,
} from './primitives';
import { CHANNELS, DESKS } from '../../config/organization';
import { buildBriefMailto, getSubmissionUiState, submitLeadToPipeline } from '../../utils/leadPipeline';

function isValidPhone(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

const DEFAULT_GOALS = [
  'Website & E-Commerce Development',
  'SEO & Organic Search Growth',
  'Digital Marketing & Paid Ads',
  'Branding & Creative Services',
  'AI, WhatsApp & CRM Automation',
  'Website Maintenance & Support',
  'Full-Service Growth Partner',
];

const MARKET_DESKS = [
  { id: 'india', label: 'India / HQ (+91)', wa: WA_INDIA },
  { id: 'global', label: 'USA / UK / Global', wa: WA_USA },
  { id: 'uae', label: 'UAE / Dubai Desk', wa: DESKS.uae.whatsappUrl },
];

const QuickAuditBox = ({
  source = 'inline_audit',
  defaultGoal = 'SEO & AI Search Visibility (GEO)',
  goalOptions = DEFAULT_GOALS,
  heading = 'Request a Custom Scope & Audit',
  subtitle = 'Step 1 logs your audit brief securely to our desk (no dropped leads). Step 2 unlocks direct Calendar booking & Regional WhatsApp.',
}) => {
  const uid = useId();
  const { pathname } = useLocation();
  const originPage = pathname || '/';
  const initialGoal = goalOptions.includes(defaultGoal) ? defaultGoal : goalOptions[0];
  const [market, setMarket] = useState('global');
  const [form, setForm] = useState({
    name: '',
    siteOrBrand: '',
    email: '',
    phone: '',
    goal: initialGoal,
    message: '',
    hpWebsite: '',
  });
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const setField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const summaryLines = [
    `Audit / Growth Scope Request: ${form.goal}`,
    `Originating Page: ${originPage} (${source})`,
    form.name.trim() ? `Name: ${form.name.trim()}` : null,
    form.siteOrBrand.trim() ? `Brand / URL: ${form.siteOrBrand.trim()}` : null,
    form.email.trim() ? `Work Email: ${form.email.trim()}` : null,
    form.phone.trim() ? `Phone / WhatsApp: ${form.phone.trim()}` : null,
    form.message.trim() ? `Message: ${form.message.trim()}` : null,
    `Target Market Desk: ${MARKET_DESKS.find((m) => m.id === market)?.label || market}`,
  ];

  const mailtoHref = buildBriefMailto({
    to: CONTACT_EMAIL,
    subject: `[Growth Scope] ${form.goal}${form.siteOrBrand.trim() ? ` — ${form.siteOrBrand.trim()}` : ''}`,
    lines: summaryLines,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErrors.email = 'Enter a valid work email.';
    if (!isValidPhone(form.phone)) nextErrors.phone = 'Enter a valid phone number (7–15 digits).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const cleanSite = form.siteOrBrand.trim() || 'New Build / No Website Yet';
    const combinedNotes = [
      `Originating Page: ${originPage}`,
      `Form Source: ${source}`,
      form.message.trim() ? `Notes: ${form.message.trim()}` : null,
    ].filter(Boolean).join('\n');

    setSubmitting(true);
    const result = await submitLeadToPipeline({
      source,
      leadType: 'commercial_audit',
      name: form.name,
      email: form.email,
      phone: form.phone,
      website: cleanSite,
      market,
      scope: form.goal,
      notes: combinedNotes,
      hp_website: form.hpWebsite,
    });
    if (result.emailDispatched) {
      trackEvent('generate_lead', {
        location: source,
        goal: form.goal,
        market,
        email_dispatched: true,
        server_delivered: result.serverDelivered,
        webhook_delivered: result.webhookDelivered,
        page_path: originPage,
      });
      trackEvent('lead_form_submit', { location: source, goal: form.goal, market, page_path: originPage });
    }
    setSubmitting(false);
    setSubmission(result);
  };

  const errStyle = mono({ display: 'block', fontSize: 12, letterSpacing: '.06em', color: '#B91C1C', marginTop: 6, fontWeight: 600 });
  const deskWaUrl = MARKET_DESKS.find((m) => m.id === market)?.wa || WA_INDIA;
  const uiState = getSubmissionUiState(submission);
  const emailSentOk = uiState === 'sent';

  return (
    <form
      method="POST"
      action={CHANNELS.enquiryEndpoint}
      data-qa="quick-audit-form"
      data-qa-state={uiState}
      onSubmit={handleSubmit}
      noValidate
      className="cx-card"
      style={{ display: 'flex', flexDirection: 'column', gap: 15, color: 'var(--ink)', padding: '28px 26px' }}
    >
      <div>
        <div style={mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--indigo)', marginBottom: 8 })}>
          {submission ? 'Step 2 / 2 · Choose Next Step' : 'Step 1 / 2 · Diagnostic Brief'}
        </div>
        <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.2 }}>
          {heading}
        </h3>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.76)' }}>
          {subtitle}
        </p>
      </div>

      {!submission ? (
        <>
          <div>
            <span className="cx-label" style={{ marginBottom: 8 }}>Region / Currency Desk</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
              {MARKET_DESKS.map((opt) => {
                const active = market === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMarket(opt.id)}
                    aria-pressed={active}
                    style={{
                      ...mono({ fontSize: 12, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase' }),
                      padding: '10px 8px',
                      minHeight: 44,
                      borderRadius: 14,
                      border: `1px solid ${active ? 'var(--navy)' : 'var(--line)'}`,
                      cursor: 'pointer',
                      background: active ? 'var(--navy)' : 'var(--card)',
                      color: active ? '#fff' : 'var(--ink)',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="cx-label" htmlFor={`${uid}-goal`}>Primary Priority *</label>
            <select id={`${uid}-goal`} className="cx-input" value={form.goal} onChange={setField('goal')} style={{ cursor: 'pointer' }}>
              {goalOptions.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className="cx-grid2" style={{ gap: 14 }}>
            <div>
              <label className="cx-label" htmlFor={`${uid}-name`}>Your Name *</label>
              <input id={`${uid}-name`} name="name" required className="cx-input" type="text" autoComplete="name" value={form.name} onChange={setField('name')} placeholder="Full name" aria-invalid={!!errors.name} />
              {errors.name && <span style={errStyle}>{errors.name}</span>}
            </div>
            <div>
              <label className="cx-label" htmlFor={`${uid}-email`}>Work Email *</label>
              <input id={`${uid}-email`} name="email" required className="cx-input" type="email" autoComplete="email" value={form.email} onChange={setField('email')} placeholder="you@company.com" aria-invalid={!!errors.email} />
              {errors.email && <span style={errStyle}>{errors.email}</span>}
            </div>
          </div>

          <div className="cx-grid2" style={{ gap: 14 }}>
            <div>
              <label className="cx-label" htmlFor={`${uid}-brand`}>Website URL or Company (Optional)</label>
              <input id={`${uid}-brand`} name="business" className="cx-input" type="text" autoComplete="organization" value={form.siteOrBrand} onChange={setField('siteOrBrand')} placeholder="yourbrand.com or leave blank if new" />
            </div>
            <div>
              <label className="cx-label" htmlFor={`${uid}-phone`}>Phone / WhatsApp (Optional)</label>
              <input id={`${uid}-phone`} name="phone" className="cx-input" type="tel" autoComplete="tel" value={form.phone} onChange={setField('phone')} placeholder="+91 98xxx xxxxx / +1..." aria-invalid={!!errors.phone} />
              {errors.phone && <span style={errStyle}>{errors.phone}</span>}
            </div>
          </div>

          <div>
            <label className="cx-label" htmlFor={`${uid}-msg`}>Message (Optional)</label>
            <textarea id={`${uid}-msg`} name="notes" className="cx-input" rows={2} value={form.message} onChange={setField('message')} placeholder="Briefly share your goal, pages, or timeline..." style={{ resize: 'vertical' }} />
          </div>

          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
            <label htmlFor={`${uid}-hp-web`}>Website Mirror</label>
            <input id={`${uid}-hp-web`} type="text" name="hp_website" tabIndex={-1} autoComplete="off" value={form.hpWebsite} onChange={setField('hpWebsite')} />
          </div>
          <input type="hidden" name="source" value={source} />
          <input type="hidden" name="source_page" value={originPage} />
          <button type="submit" disabled={submitting} className="cx-btn cx-btn-yellow" style={{ width: '100%' }}>
            {submitting ? 'Sending to hello@creativals.com…' : 'Send Audit Request →'}
          </button>
          <div style={mono({ fontSize: 12, textAlign: 'center', color: 'rgba(23,21,26,.78)', marginTop: -4 })}>
            We reply within 2 business hours (IST) · Direct delivery to hello@creativals.com
          </div>
        </>
      ) : (
        <div role={emailSentOk ? 'status' : 'alert'} style={{ display: 'flex', flexDirection: 'column', gap: 12, background: 'var(--band)', color: '#fff', borderRadius: 14, padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: emailSentOk ? 'var(--ok)' : 'var(--sun)', flex: 'none' }} />
            <span style={mono({ fontSize: 11.5, letterSpacing: '.06em', color: emailSentOk ? 'var(--ok)' : 'var(--sun)' })}>
              {emailSentOk
                ? `ENQUIRY SENT SUCCESSFULLY (${submission.payload.id.toUpperCase()})`
                : submission.storedOnServer
                  ? `SAVED IN SERVER BACKUP · SEND VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`
                  : `SEND VIA WHATSAPP OR EMAIL (${submission.payload.id.toUpperCase()})`}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(244,242,236,.85)' }}>
            {emailSentOk
              ? `Enquiry sent successfully to ${CONTACT_EMAIL} for your ${form.goal} brief. Book a live call or ping our desk on WhatsApp anytime:`
              : submission.storedOnServer
                ? `Your ${form.goal} request is saved in our server backup, but automatic email delivery could not confirm yet. Tap Send on WhatsApp or Email below so our team sees it immediately:`
                : 'Automatic server email could not be reached from this connection (your brief is saved on this device). Tap Send via WhatsApp or Email below so our team receives it right away:'}
          </p>
          {emailSentOk ? (
            <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`${source}:step2_calendly`} className="cx-btn cx-btn-yellow" style={{ width: '100%' }}>
              Book 30-Min Strategy Call Now →
            </a>
          ) : (
            <a href={waLink(summaryLines.filter(Boolean).join('\n'), deskWaUrl)} target="_blank" rel="noreferrer" data-track-location={`${source}:step2_wa_primary`} className="cx-btn cx-btn-yellow" style={{ width: '100%' }}>
              Send Audit Request on WhatsApp →
            </a>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {emailSentOk ? (
              <a href={waLink(summaryLines.filter(Boolean).join('\n'), deskWaUrl)} target="_blank" rel="noreferrer" data-track-location={`${source}:step2_wa`} className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '11px 10px', fontSize: 12 }}>
                WhatsApp Desk →
              </a>
            ) : (
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`${source}:step2_calendly`} className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '11px 10px', fontSize: 12 }}>
                Book 30-Min Call →
              </a>
            )}
            <a href={mailtoHref} data-track-location={`${source}:step2_email`} className="cx-btn cx-btn-sm cx-btn-outline-cream" style={{ padding: '11px 10px', fontSize: 12 }}>
              Send Email Brief →
            </a>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" onClick={() => setSubmission(null)} style={{ background: 'none', border: 'none', color: 'var(--sun)', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 12 }}>
              Edit brief details
            </button>
            {!emailSentOk && (
              <button type="submit" disabled={submitting} style={{ background: 'none', border: 'none', color: 'var(--ok)', textDecoration: 'underline', cursor: 'pointer', padding: 0, fontSize: 12 }}>
                Retry Auto-Send ↻
              </button>
            )}
          </div>
        </div>
      )}

      {!submission && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 2 }}>
          <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location={`${source}:calendly`} className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '11px 12px', fontSize: 12 }}>
            Book 30-Min Call →
          </a>
          <a href={mailtoHref} data-track-location={`${source}:email`} className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '11px 12px', fontSize: 12 }}>
            Email Audit Brief →
          </a>
        </div>
      )}
    </form>
  );
};

export default QuickAuditBox;
