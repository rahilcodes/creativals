import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { contactPageSchema } from '../config/schema';
import { ORG, FULL_ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '../config/organization';
import { Reveal, SecNum, WA_INDIA, WA_USA, CALENDLY_URL, CONTACT_EMAIL, waLink, trackEvent, mono } from '../components/ui/primitives';

// Static — built once so useSEO's effect doesn't re-run on every keystroke.
const CONTACT_SCHEMA = contactPageSchema();

const STEPS = [
  { n: '1', title: 'You message us', body: 'WhatsApp or the form — takes 60 seconds. We reply within 30 minutes during business hours.' },
  { n: '2', title: 'We review your business', body: 'Website, ads, follow-up system, competitors — audited the same day.' },
  { n: '3', title: 'You get a custom plan', body: 'Free, specific, no strings attached. Hire us to build it — or keep the plan.' },
];

const CONTACTS = [
  { label: 'Call India Desk', value: '+91 79970 01700', href: 'tel:+917997001700', track: 'phone_cta_click' },
  { label: 'WhatsApp India', value: '+91 79970 01700', href: WA_INDIA, track: 'whatsapp_cta_click' },
  { label: 'Call USA Desk', value: '+1 628 628 4743', href: 'tel:+16286284743', track: 'phone_cta_click' },
  { label: 'WhatsApp USA', value: '+1 628 628 4743', href: WA_USA, track: 'whatsapp_cta_click' },
  { label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, track: 'email_cta_click' },
  { label: 'Book a 30-min call', value: 'calendly.com/smmcreativals', href: CALENDLY_URL, track: 'calendly_cta_click' },
];

const GLOBAL_MARKETS = ['HYDERABAD HQ', 'INDIA', 'USA', 'UK', 'CANADA', 'UAE', 'MALAYSIA', 'AUSTRALIA'];

const PHONE_RE = /^\+?[0-9][0-9\s-]{7,14}$/;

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
  const [form, setForm] = useState({ name: '', business: '', phone: '', msg: null });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [isOnline, setIsOnline] = useState(() => getIsIstOnline());

  useEffect(() => {
    const tid = setInterval(() => setIsOnline(getIsIstOnline()), 60000);
    return () => clearInterval(tid);
  }, []);

  const hashStr = isHydrated ? hash.replace(/^#/, '') : '';
  const hashParams = new URLSearchParams(hashStr.includes('=') ? hashStr : '');
  const plan = isHydrated ? (hashParams.get('plan') || searchParams.get('plan')) : null;
  const service = isHydrated ? (hashParams.get('service') || searchParams.get('service')) : null;
  const industry = isHydrated ? (hashParams.get('industry') || searchParams.get('industry')) : null;
  const urlMarket = isHydrated ? (hashParams.get('market') || searchParams.get('market')) : null;
  const prefillTopic = plan
    ? `Pricing Plan: ${plan}`
    : service
      ? `Service Focus: ${service}`
      : industry
        ? `Industry Vertical: ${industry}`
        : '';
  const market = marketOverride ?? (urlMarket === 'global' || urlMarket === 'us' ? 'global' : 'india');
  const displayMsg = form.msg ?? (prefillTopic ? `Interested in ${prefillTopic}. Please share a custom growth audit & scope.` : '');

  useEffect(() => {
    if (!isHydrated) return;
    if (plan || service || industry || hash === '#audit-form') {
      document.getElementById('audit-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isHydrated, plan, service, industry, hash]);

  useSEO({
    title: 'Contact Creativals | Global Agency & Hyderabad HQ',
    description: 'Ready to grow? Contact Creativals via WhatsApp (India & USA), email, or visit our Kondapur, Hyderabad HQ for a free growth audit and strategy plan.',
    keywords: 'contact creativals, global digital marketing agency contact, hyderabad agency headquarters, book marketing strategy call',
    // ContactPage schema references the canonical Organization by @id — the
    // full Organization/LocalBusiness object lives on the homepage only.
    schema: CONTACT_SCHEMA,
  });

  const setField = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Your name is required.';
    if (!form.business.trim()) er.business = 'Your business name is required.';
    if (!form.phone.trim()) er.phone = 'Your WhatsApp number is required.';
    else if (!PHONE_RE.test(form.phone.trim())) er.phone = 'Enter a valid phone number (digits only, e.g. +91 79970 01700).';
    setErrors(er);
    if (Object.keys(er).length > 0) {
      setSent(false);
      return;
    }
    const msg = [
      'Hi Creativals! I want a free growth audit.',
      `Name: ${form.name.trim()}`,
      `Business: ${form.business.trim()}`,
      `WhatsApp: ${form.phone.trim()}`,
      `Market Desk: ${market === 'global' ? 'Global / US (+1)' : 'India / Hyderabad (+91)'}`,
      displayMsg.trim() ? `Message: ${displayMsg.trim()}` : null,
    ].filter(Boolean).join('\n');
    const targetWa = market === 'global' ? WA_USA : WA_INDIA;
    trackEvent('lead_form_submit', { location: 'contact_page', business: form.business.trim(), market, topic: prefillTopic || 'general' });
    window.open(waLink(msg, targetWa), '_blank', 'noopener');
    setSent(true);
  };

  const mailtoBrief = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Free Growth Audit Request${form.business.trim() ? ` — ${form.business.trim()}` : prefillTopic ? ` — ${prefillTopic}` : ''}`
  )}&body=${encodeURIComponent(
    [
      'Hi Creativals Team,',
      '',
      'I would like a free growth audit and scope proposal.',
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.business.trim() ? `Business / Website: ${form.business.trim()}` : null,
      form.phone.trim() ? `Phone / WhatsApp: ${form.phone.trim()}` : null,
      displayMsg.trim() ? `Goal / Message: ${displayMsg.trim()}` : null,
    ].filter((x) => x !== null).join('\n')
  )}`;

  const errStyle = mono({ display: 'block', fontSize: 11, letterSpacing: '.06em', color: '#FF5F57', marginTop: 7 });

  return (
    <div>
      {/* ── HERO (indigo) ──────────────────────────────────────── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap" style={{ paddingTop: 96, paddingBottom: 80 }}>
          <Reveal immediate>
            <div style={mono({ fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 34 })}>
              <span className="cx-dot" suppressHydrationWarning style={{ background: isOnline ? '#3DDC84' : '#FFD84D' }} />
              <span suppressHydrationWarning>{isOnline ? 'Online now — avg. reply 12 mins' : 'We reply first thing at 10am IST'}</span>
            </div>
          </Reveal>
          <Reveal immediate>
            <h1 className="cx-display cx-h1">
              Let's build your<br />
              <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>growth system.</span>
            </h1>
          </Reveal>
          <Reveal immediate>
            <p className="cx-lead cx-lead-light" style={{ maxWidth: 620, marginTop: 30 }}>
              Start with a free, no-obligation audit. We'll analyse your setup and hand you a specific roadmap —
              within the hour.
            </p>
          </Reveal>
          {/* In-hero CTA so the page's primary action is above the fold
              (visual audit finding 5). */}
          <Reveal immediate>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
              <a href={waLink('Hi! I want a free Growth Audit.')} target="_blank" rel="noreferrer" data-track-location="contact_hero" className="cx-btn cx-btn-lg cx-btn-yellow">
                WhatsApp us now →
              </a>
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_hero_calendly" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Book 30-Min Call →
              </a>
              <a href="#audit-form" className="cx-btn cx-btn-lg cx-btn-outline-cream">
                Fill the form ↓
              </a>
            </div>
          </Reveal>
          <Reveal immediate>
            <div style={{ display: 'flex', gap: 'clamp(24px,4vw,48px)', marginTop: 40, flexWrap: 'wrap' }}>
              {[{ v: '160+', l: 'Clients' }, { v: '7', l: 'Countries' }, { v: '500M+', l: 'Views created' }].map(({ v, l }) => (
                <div key={l}>
                  <div style={{ fontWeight: 900, fontStretch: '122%', fontSize: 'clamp(34px,4vw,52px)', lineHeight: 1, color: '#FFD84D' }}>{v}</div>
                  <div style={mono({ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#F4F2EC', marginTop: 8 })}>{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · FORM + NEXT STEPS (cream) ─────────────────────── */}
      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Start the conversation" /></Reveal>
          <Reveal delay={60}>
            <h2 className="cx-display cx-h2" style={{ marginBottom: 60 }}>
              One message.<br />
              <span style={{ color: '#4F46E5', fontStyle: 'italic' }}>Zero pressure.</span>
            </h2>
          </Reveal>

          <div className="cx-grid2" style={{ alignItems: 'start' }}>
            {/* LEFT — the form */}
            <Reveal>
              <form id="audit-form" onSubmit={handleSubmit} noValidate className="cx-card" style={{ display: 'flex', flexDirection: 'column', gap: 20, scrollMarginTop: 90 }}>
                {prefillTopic && (
                  <div style={{ background: '#FFF8E0', border: '2px solid #17151A', borderRadius: 10, padding: '10px 14px' }}>
                    <span style={mono({ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#4F46E5' })}>
                      {`Selected Scope: ${prefillTopic}`}
                    </span>
                  </div>
                )}
                <div>
                  <span className="cx-label">Preferred WhatsApp Desk</span>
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
                          onClick={() => setMarketOverride(opt.id)}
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
                  <label className="cx-label" htmlFor="ct-name">Your full name *</label>
                  <input id="ct-name" className="cx-input" type="text" value={form.name} onChange={setField('name')} placeholder="e.g. Suresh Kumar" aria-invalid={!!errors.name} />
                  {errors.name && <span style={errStyle}>{errors.name}</span>}
                </div>
                <div>
                  <label className="cx-label" htmlFor="ct-business">Business name &amp; website URL *</label>
                  <input id="ct-business" className="cx-input" type="text" value={form.business} onChange={setField('business')} placeholder="e.g. Hotel Sky International — yoursite.com" aria-invalid={!!errors.business} />
                  {errors.business && <span style={errStyle}>{errors.business}</span>}
                </div>
                <div>
                  <label className="cx-label" htmlFor="ct-phone">WhatsApp or Phone number *</label>
                  <input id="ct-phone" className="cx-input" type="tel" value={form.phone} onChange={setField('phone')} placeholder="+91 79970 01700" aria-invalid={!!errors.phone} />
                  {errors.phone && <span style={errStyle}>{errors.phone}</span>}
                </div>
                <div>
                  <label className="cx-label" htmlFor="ct-msg">What do you want to grow? (optional)</label>
                  <textarea id="ct-msg" className="cx-input" rows={4} value={displayMsg} onChange={setField('msg')} placeholder="Leads, bookings, orders, admissions…" style={{ resize: 'vertical' }} />
                </div>
                <button type="submit" className="cx-btn cx-btn-lg cx-btn-yellow" style={{ width: '100%' }}>
                  Send via WhatsApp →
                </button>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <a href={CALENDLY_URL} target="_blank" rel="noreferrer" data-track-location="contact_form_calendly" className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '12px 10px', fontSize: 11 }}>
                    Book 30-Min Call →
                  </a>
                  <a href={mailtoBrief} data-track-location="contact_form_email" className="cx-btn cx-btn-sm cx-btn-outline-ink" style={{ padding: '12px 10px', fontSize: 11 }}>
                    Email Brief Instead →
                  </a>
                </div>
                {sent && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, background: '#17151A', color: '#F4F2EC', borderRadius: 12, padding: '14px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3DDC84', flex: 'none' }} />
                      <span style={mono({ fontSize: 11.5, letterSpacing: '.06em' })}>
                        WHATSAPP OPENED WITH YOUR DETAILS PRE-FILLED — JUST HIT SEND.
                      </span>
                    </div>
                    <a href={mailtoBrief} data-track-location="contact_post_submit_email" style={mono({ fontSize: 11.5, color: '#FFD84D', textDecoration: 'underline' })}>
                      {`No WhatsApp Web? Click to email pre-filled brief to ${CONTACT_EMAIL} →`}
                    </a>
                  </div>
                )}
                <p style={mono({ margin: 0, fontSize: 11, letterSpacing: '.08em', textAlign: 'center', color: 'rgba(23,21,26,.78)' })}>
                  NO SPAM. NO UNSOLICITED CALLS. JUST REAL HELP.
                </p>
              </form>
            </Reveal>

            {/* RIGHT — what happens next + direct contact */}
            <div>
              <Reveal delay={80}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 20 })}>
                  What happens next
                </div>
              </Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 44 }}>
                {STEPS.map((s, i) => (
                  <Reveal key={s.n} delay={120 + i * 80}>
                    <div style={{ border: '2px solid #17151A', borderRadius: 16, padding: '24px 24px', background: '#FFFFFF', display: 'flex', gap: 22, alignItems: 'flex-start' }}>
                      <div style={{ fontWeight: 900, fontSize: 38, fontStretch: '120%', color: '#4F46E5', lineHeight: 1, flex: 'none' }}>{s.n}</div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>{s.title}</div>
                        <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(23,21,26,.8)' }}>{s.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={120}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#4F46E5', marginBottom: 20 })}>
                  Prefer to reach out directly?
                </div>
              </Reveal>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {CONTACTS.map((c, i) => (
                  <Reveal key={c.label} delay={160 + i * 60}>
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={() => c.track && trackEvent(c.track, { location: 'contact_card' })}
                      className="cx-card"
                      style={{ display: 'block', textDecoration: 'none', color: 'inherit', padding: '22px 22px', height: '100%', boxSizing: 'border-box' }}
                    >
                      <div style={mono({ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(23,21,26,.76)', marginBottom: 8 })}>{c.label}</div>
                      <div style={{ fontWeight: 800, fontSize: 15.5, wordBreak: 'break-word' }}>{c.value}</div>
                    </a>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={200}>
                <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', color: 'rgba(23,21,26,.78)', marginTop: 18 })}>
                  MON–SAT · 10AM–7PM IST
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 · GLOBAL MARKETS & HQ (ink) ────────────────────────── */}
      <section style={{ background: '#17151A', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="02" label="Global markets served" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
            <Reveal delay={60}>
              <h2 className="cx-display cx-h2">
                1 HQ · 7 markets.<br />
                <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Always awake.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', maxWidth: 620 }}>
                {GLOBAL_MARKETS.map((city) => (
                  <span key={city} className="cx-office-pill" style={mono({ fontSize: 12, fontWeight: 600, letterSpacing: '.08em', border: '1px solid rgba(244,242,236,.3)', borderRadius: 999, padding: '10px 18px' })}>
                    {city}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* HQ address + map (visible NAP — audit item 8). Address text renders
              from the central org config only, never inline. */}
          <div className="cx-grid2" style={{ alignItems: 'stretch', marginTop: 56 }}>
            <Reveal>
              <div style={{ border: '2px solid rgba(244,242,236,.3)', borderRadius: 16, padding: '28px 28px', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D' })}>
                  Headquarters — Hyderabad
                </div>
                <address style={{ fontStyle: 'normal', margin: 0, fontSize: 16, lineHeight: 1.7, color: 'rgba(244,242,236,.88)' }}>
                  <strong>{ORG.name}</strong><br />
                  {FULL_ADDRESS}
                </address>
                <div style={mono({ fontSize: 11.5, letterSpacing: '.1em', color: 'rgba(244,242,236,.82)' })}>MON–SAT · 10AM–7PM IST</div>
                <div style={{ marginTop: 'auto' }}>
                  <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="cx-btn cx-btn-yellow" style={{ padding: '14px 22px', fontSize: 12.5 }}>
                    Get directions →
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              {showMap ? (
                <iframe
                  src={MAPS_EMBED_URL}
                  title={`${ORG.name} office location — Kondapur, Hyderabad (Google Maps)`}
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ width: '100%', height: '100%', minHeight: 320, border: '2px solid rgba(244,242,236,.3)', borderRadius: 16, filter: 'grayscale(1) contrast(1.05)', display: 'block', boxSizing: 'border-box' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: 320,
                    border: '2px solid rgba(244,242,236,.3)',
                    borderRadius: 16,
                    padding: '28px',
                    boxSizing: 'border-box',
                    background: 'rgba(244,242,236,.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    gap: 16,
                  }}
                >
                  <div style={mono({ fontSize: 11, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase', color: '#FFD84D' })}>
                    Interactive Map · Kondapur, Hyderabad
                  </div>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(244,242,236,.85)', maxWidth: 420 }}>
                    Load the embedded Google Maps view for our Kondapur headquarters on demand — keeping page load fast until requested.
                  </p>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setShowMap(true)}
                      className="cx-btn cx-btn-yellow"
                      style={{ padding: '13px 20px', fontSize: 12.5 }}
                    >
                      Load Interactive Map →
                    </button>
                    <a
                      href={MAPS_DIRECTIONS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="cx-btn cx-btn-outline-cream"
                      style={{ padding: '13px 20px', fontSize: 12.5 }}
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 03 · FINAL CTA (indigo) ────────────────────────────── */}
      <section style={{ background: '#4F46E5', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="03" label="Free · No commitment" dark /></Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, flexWrap: 'wrap' }}>
            <div>
              <Reveal delay={60}>
                <h2 className="cx-display cx-h2" style={{ marginBottom: 24 }}>
                  Fastest way?<br />
                  <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Just WhatsApp us.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="cx-lead cx-lead-light" style={{ maxWidth: 520 }}>
                  No forms, no waiting. Send one message and get a real audit from a real expert.
                </p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <a href={waLink('Hi! I want a free Growth Audit.')} target="_blank" rel="noreferrer" className="cx-btn cx-btn-lg cx-btn-yellow">
                  Chat on WhatsApp — it's free →
                </a>
                <span style={mono({ fontSize: 12, letterSpacing: '.08em', opacity: .75 })}>REPLY IN 30 MINS OR LESS</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
