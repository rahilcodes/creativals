import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../hooks/useSEO';
import { Reveal, SecNum, mono } from '../components/ui/primitives';

const SECTIONS = [
  {
    n: '01',
    title: 'Information We Collect',
    body: [
      'When you request an audit, submit an inquiry on our website, book a discovery call via Calendly, or message us on WhatsApp or email, we collect the contact and business details you voluntarily provide—such as your name, company name, website URL, business email address, phone number, and project goals.',
      'We also collect standard technical and usage telemetry automatically when you browse creativals.com, including pages visited, referral source, device viewport, approximate city-level location, and core engagement events (scroll depth, button clicks, and form interactions).',
    ],
  },
  {
    n: '02',
    title: 'How We Use Your Information',
    body: [
      'We use submitted business information strictly to prepare your website or marketing audit, respond to service inquiries, scope project proposals, deliver contracted digital marketing or web engineering work, and communicate regarding active engagements.',
      'We never sell, rent, or trade your contact details, website analytics, or business data to third-party data brokers or unrelated marketers.',
    ],
  },
  {
    n: '03',
    title: 'Analytics, Cookies & Third-Party Tools',
    body: [
      'creativals.com uses Google Tag Manager (GTM) and Google Analytics 4 (GA4) to measure aggregate traffic, organic search landing pages, and inquiry conversions. Interactive scheduling embeds (Calendly) and map previews on our Contact page load only from their respective providers and may set provider cookies when you interact with them.',
      'You can disable cookies or clear site storage at any time via your browser privacy settings without losing access to our public service documentation.',
    ],
  },
  {
    n: '04',
    title: 'Data Security, International Transfers & UK / EU GDPR',
    body: [
      'When serving clients across the United Kingdom (UK GDPR), European Economic Area (EU GDPR), United States, Canada, UAE, and India (DPDP Act), Creativals processes business inquiry contact data under legitimate business interest or pre-contractual inquiry necessity. All client websites, hosting panels, and analytics properties operate under role-based credentials and encrypted configuration storage.',
      'Inquiry records are kept strictly for project scoping, service delivery, and statutory accounting compliance—never sold or shared with third-party data brokers. Custom written Data Processing Addendums (DPAs) are available on request for enterprise and UK/EU agency partnerships.',
    ],
  },
  {
    n: '05',
    title: 'Your Privacy Rights & Data Requests (Access / Erasure)',
    body: [
      'Regardless of whether you contact us from India, the United Kingdom, the EU, the United States, Canada, or the UAE, you hold the right to request access to, rectification of, restriction of, or erasure of personal contact information shared with Creativals.',
      'Submit any GDPR / UK GDPR or privacy request directly to hello@creativals.com with the subject line "Privacy Request". All requests are acknowledged and processed within 5 business days.',
    ],
  },
];

const PrivacyPolicyPage = () => {
  useSEO({
    title: 'Privacy Policy & Data Compliance | Creativals',
    description:
      'How Creativals collects, uses, and protects your inquiry information, analytics telemetry, and client credentials. Read our full privacy policy.',
  });

  return (
    <>
      <section data-surface="dark" style={{ background: 'var(--indigo)', color: '#F4F2EC' }}>
        <div className="cx-wrap cx-section">
          <Reveal>
            <div
              style={mono({
                fontSize: 12,
                letterSpacing: '.16em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 28,
              })}
            >
              Legal &amp; Compliance · Updated Dec 2026
            </div>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="cx-display cx-h1" style={{ marginBottom: 24 }}>
              Privacy <span style={{ color: '#FFD84D', fontStyle: 'italic' }}>Policy.</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p style={{ margin: 0, maxWidth: 620, fontSize: 18, lineHeight: 1.6, color: 'rgba(244,242,236,.88)' }}>
              Creativals operates with strict confidentiality for every audit, inquiry, and production account. Here is
              exactly what we collect on creativals.com and how it is protected.
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ background: '#F4F2EC', color: '#17151A' }}>
        <div className="cx-wrap cx-section">
          <Reveal><SecNum n="01" label="Data stewardship" /></Reveal>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 820 }}>
            {SECTIONS.map((sec) => (
              <Reveal key={sec.n}>
                <article className="cx-card" style={{ padding: '28px 32px' }}>
                  <div
                    style={mono({
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '.14em',
                      textTransform: 'uppercase',
                      color: 'var(--indigo)',
                      marginBottom: 8,
                    })}
                  >
                    {`${sec.n} · Policy Clause`}
                  </div>
                  <h2 style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 800, letterSpacing: '-0.015em' }}>
                    {sec.title}
                  </h2>
                  {sec.body.map((para, idx) => (
                    <p
                      key={idx}
                      style={{
                        margin: idx === sec.body.length - 1 ? 0 : '0 0 12px',
                        fontSize: 15.5,
                        lineHeight: 1.68,
                        color: 'rgba(23,21,26,.82)',
                      }}
                    >
                      {para}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}

            <div className="cx-card" style={{ padding: '24px 32px', background: '#EDEAE0' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>Contact Controller</h2>
              <p style={{ margin: '0 0 14px', fontSize: 15, lineHeight: 1.6, color: 'rgba(23,21,26,.82)' }}>
                {'Creativals · Kondapur, Hyderabad, Telangana 500084, India'}
                <br />
                {'Email: '}<a href="mailto:hello@creativals.com" style={{ color: 'var(--indigo)', fontWeight: 600 }}>hello@creativals.com</a>{' · Phone: '}<a href="tel:+917997001700" style={{ color: 'var(--indigo)', fontWeight: 600 }}>+91 7997001700</a>
              </p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link to="/terms-of-service" className="cx-btn cx-btn-sm cx-btn-outline-ink">
                  Terms of Service →
                </Link>
                <Link to="/contact" className="cx-btn cx-btn-sm cx-btn-ink">
                  Contact Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
