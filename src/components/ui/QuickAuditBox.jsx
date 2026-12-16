import React, { useId, useState } from 'react';
import {
  WA_INDIA,
  WA_USA,
  CALENDLY_URL,
  CONTACT_EMAIL,
  waLink,
  trackEvent,
  mono,
} from './primitives';

const DEFAULT_GOALS = [
  'Starter System (₹25,000/mo)',
  'Growth Engine (₹55,000/mo)',
  'Full Stack Custom Scope',
  'Technical & Local SEO Audit',
  'Website / WordPress / Shopify Build',
  'Paid Ads & Lead Funnel Audit',
];

const QuickAuditBox = ({
  source = 'inline_audit',
  defaultGoal = 'Growth Engine (₹55,000/mo)',
  goalOptions = DEFAULT_GOALS,
  heading = 'Request a Custom Scope & Free Audit',
  subtitle = 'Share your website and priority. Send cleanly via WhatsApp (India or Global), Email brief, or book a 30-min call directly.',
}) => {
  const uid = useId();
  const initialGoal = goalOptions.includes(defaultGoal) ? defaultGoal : goalOptions[0];
  const [market, setMarket] = useState('india');
  const [form, setForm] = useState({
    name: '',
    siteOrBrand: '',
    contact: '',
    goal: initialGoal,
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const setField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (sent) setSent(false);
  };

  const buildSummaryText = () =>
    [
      `Hi Creativals! I'd like a free growth audit & scope for: ${form.goal}.`,
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.siteOrBrand.trim() ? `Website / Brand: ${form.siteOrBrand.trim()}` : null,
      form.contact.trim() ? `Reply Contact: ${form.contact.trim()}` : null,
      `Market: ${market === 'global' ? 'Global / International' : 'India / Hyderabad'}`,
    ]
      .filter(Boolean)
      .join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Audit Request] ${form.goal}${form.siteOrBrand.trim() ? ` — ${form.siteOrBrand.trim()}` : ''}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.siteOrBrand.trim()) nextErrors.siteOrBrand = 'Enter your business name or website URL.';
    if (!form.contact.trim()) nextErrors.contact = 'Enter your WhatsApp number or work email.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      return;
    }

    const msg = buildSummaryText();
    const targetWa = market === 'global' ? WA_USA : WA_INDIA;
    trackEvent('lead_form_submit', {
      location: source,
      goal: form.goal,
      market,
      page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    });
    window.open(waLink(msg, targetWa), '_blank', 'noopener');
    setSent(true);
  };

  const errStyle = mono({ display: 'block', fontSize: 11, letterSpacing: '.06em', color: '#D9382E', marginTop: 6, fontWeight: 600 });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="cx-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        color: '#17151A',
        padding: '28px 26px',
      }}
    >
      <div>
        <div style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 8 })}>
          Free Audit · Zero Lock-In
        </div>
        <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, letterSpacing: '-0.015em', lineHeight: 1.2 }}>
          {heading}
        </h3>
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'rgba(23,21,26,.72)' }}>
          {subtitle}
        </p>
      </div>

      {/* Market Selector */}
      <div>
        <span className="cx-label" style={{ marginBottom: 8 }}>Target Market</span>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { id: 'india', label: 'India / Hyderabad (+91)' },
            { id: 'global', label: 'Global / US / UK (+1)' },
          ].map((opt) => {
            const active = market === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMarket(opt.id)}
                aria-pressed={active}
                style={{
                  ...mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase' }),
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '2px solid #17151A',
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

      <div>
        <label className="cx-label" htmlFor={`${uid}-goal`}>Focus / Scope</label>
        <select
          id={`${uid}-goal`}
          className="cx-input"
          value={form.goal}
          onChange={setField('goal')}
          style={{ cursor: 'pointer' }}
        >
          {goalOptions.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      <div className="cx-grid2" style={{ gap: 14 }}>
        <div>
          <label className="cx-label" htmlFor={`${uid}-name`}>Your Name *</label>
          <input
            id={`${uid}-name`}
            className="cx-input"
            type="text"
            value={form.name}
            onChange={setField('name')}
            placeholder="e.g. Suresh Kumar"
            aria-invalid={!!errors.name}
          />
          {errors.name && <span style={errStyle}>{errors.name}</span>}
        </div>
        <div>
          <label className="cx-label" htmlFor={`${uid}-contact`}>WhatsApp or Email *</label>
          <input
            id={`${uid}-contact`}
            className="cx-input"
            type="text"
            value={form.contact}
            onChange={setField('contact')}
            placeholder="+91 98xxx / you@company.com"
            aria-invalid={!!errors.contact}
          />
          {errors.contact && <span style={errStyle}>{errors.contact}</span>}
        </div>
      </div>

      <div>
        <label className="cx-label" htmlFor={`${uid}-brand`}>Website URL or Brand Name *</label>
        <input
          id={`${uid}-brand`}
          className="cx-input"
          type="text"
          value={form.siteOrBrand}
          onChange={setField('siteOrBrand')}
          placeholder="e.g. https://yourbrand.com — Healthcare / D2C / EdTech"
          aria-invalid={!!errors.siteOrBrand}
        />
        {errors.siteOrBrand && <span style={errStyle}>{errors.siteOrBrand}</span>}
      </div>

      <button type="submit" className="cx-btn cx-btn-yellow" style={{ width: '100%' }}>
        Open Audit Brief on WhatsApp →
      </button>

      {sent && (
        <div
          role="status"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            background: '#17151A',
            color: '#F4F2EC',
            borderRadius: 12,
            padding: '14px 16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3DDC84', flex: 'none' }} />
            <span style={mono({ fontSize: 11.5, letterSpacing: '.06em' })}>
              WHATSAPP BRIEF READY — HIT SEND OR USE EMAIL BELOW.
            </span>
          </div>
          <a
            href={mailtoHref}
            data-track-location={`${source}:post_submit_email`}
            style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline', letterSpacing: '.05em' })}
          >
            {`Prefer Email? Send pre-filled brief to ${CONTACT_EMAIL} →`}
          </a>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 4 }}>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noreferrer"
          data-track-location={`${source}:calendly`}
          className="cx-btn cx-btn-sm cx-btn-outline-ink"
          style={{ padding: '11px 12px', fontSize: 11 }}
        >
          Book 30-Min Call →
        </a>
        <a
          href={mailtoHref}
          data-track-location={`${source}:email`}
          className="cx-btn cx-btn-sm cx-btn-outline-ink"
          style={{ padding: '11px 12px', fontSize: 11 }}
        >
          Email Audit Brief →
        </a>
      </div>
    </form>
  );
};

export default QuickAuditBox;
