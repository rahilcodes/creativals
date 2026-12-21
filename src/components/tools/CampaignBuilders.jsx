import React from 'react';
import {
  CopyButton,
  OutputCodeBox,
  ShareScenarioBar,
  useToolQueryState,
} from './toolUtils';
import { mono } from '../ui/primitives';

const darkBoxStyle = {
  background: '#17151A',
  color: '#F4F2EC',
  borderRadius: 12,
  padding: 20,
};

export function WhatsappLinkGenerator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    countryCode: '91',
    phone: '9876543210',
    message: 'Hi! I would like a custom website and SEO scope brief for my business.',
    buttonText: 'Chat on WhatsApp',
    appendUtmNote: false,
  });

  const cleanCode = String(state.countryCode || '').replace(/[^0-9]/g, '') || '91';
  const cleanPhone = String(state.phone || '').replace(/[^0-9]/g, '');
  const fullNumber = `${cleanCode}${cleanPhone}`;
  const finalMsg = state.appendUtmNote
    ? `${state.message}\n[Source: Website CTA]`
    : state.message;
  const waHref = `https://wa.me/${fullNumber}${finalMsg ? `?text=${encodeURIComponent(finalMsg)}` : ''}`;
  const htmlSnippet = `<a href="${waHref}" target="_blank" rel="noopener noreferrer">${state.buttonText || 'Chat on WhatsApp'}</a>`;

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Country Dial Code</span>
          <select className="cx-input" value={state.countryCode} onChange={(e) => update('countryCode', e.target.value)}>
            <option value="91">India (+91)</option>
            <option value="1">USA / Canada (+1)</option>
            <option value="44">United Kingdom (+44)</option>
            <option value="971">UAE (+971)</option>
            <option value="61">Australia (+61)</option>
            <option value="60">Malaysia (+60)</option>
            <option value="592">Guyana (+592)</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">WhatsApp Phone Number (Digits Only)</span>
          <input
            type="text"
            className="cx-input"
            value={state.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="9876543210"
          />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Pre-Filled Greeting Message</span>
          <textarea
            rows={3}
            className="cx-input"
            value={state.message}
            onChange={(e) => update('message', e.target.value)}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">HTML Button Label</span>
          <input
            type="text"
            className="cx-input"
            value={state.buttonText}
            onChange={(e) => update('buttonText', e.target.value)}
          />
        </label>
        <div style={{ display: 'flex', alignItems: 'center', paddingTop: 20 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={Boolean(state.appendUtmNote)}
              onChange={(e) => update('appendUtmNote', e.target.checked)}
            />
            Append lead attribution tag to message
          </label>
        </div>
      </div>

      <div style={{ ...darkBoxStyle, marginBottom: 16 }}>
        <div style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase', marginBottom: 10 })}>
          Live Click-to-Chat URL &amp; Preview
        </div>
        <div
          style={{
            background: '#221F28',
            padding: 14,
            borderRadius: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            wordBreak: 'break-all',
            marginBottom: 14,
            border: '1px solid rgba(244,242,236,.16)',
          }}
        >
          {waHref}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <CopyButton text={waHref} label="Copy wa.me Link" />
          <a href={waHref} target="_blank" rel="noreferrer" className="cx-btn cx-btn-sm cx-btn-outline-cream">
            Test Link in New Tab →
          </a>
        </div>
      </div>

      <OutputCodeBox title="HTML Button Embed Snippet" code={htmlSnippet} />
      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

const UTM_PRESETS = {
  google_search: { source: 'google', medium: 'cpc', campaign: 'search_nonbrand_2026', term: 'seo agency', content: 'responsive_ad_1' },
  meta_retargeting: { source: 'facebook', medium: 'paid_social', campaign: 'retargeting_d2c_q1', term: 'lookalike_2pct', content: 'ugc_video_v2' },
  linkedin_abm: { source: 'linkedin', medium: 'paid_social', campaign: 'enterprise_abm_cto', term: 'b2b_saas', content: 'case_study_carousel' },
  whatsapp_broadcast: { source: 'whatsapp', medium: 'messaging', campaign: 'festive_vip_drop', term: '', content: 'quick_reply_cta' },
  email_newsletter: { source: 'newsletter', medium: 'email', campaign: 'monthly_growth_digest', term: '', content: 'hero_cta_button' },
};

function sanitizeUtm(val = '') {
  return String(val).trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_.-]/g, '');
}

export function UtmCampaignBuilder() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    baseUrl: 'https://creativals.com/contact',
    preset: 'google_search',
    source: 'google',
    medium: 'cpc',
    campaign: 'search_nonbrand_2026',
    term: 'seo_agency',
    content: 'responsive_ad_1',
    lowercaseClean: true,
  });

  const applyPreset = (key) => {
    update('preset', key);
    const p = UTM_PRESETS[key];
    if (!p) return;
    update('source', p.source);
    update('medium', p.medium);
    update('campaign', p.campaign);
    update('term', p.term);
    update('content', p.content);
  };

  const clean = (v) => (state.lowercaseClean ? sanitizeUtm(v) : String(v || '').trim());
  const params = new URLSearchParams();
  if (clean(state.source)) params.set('utm_source', clean(state.source));
  if (clean(state.medium)) params.set('utm_medium', clean(state.medium));
  if (clean(state.campaign)) params.set('utm_campaign', clean(state.campaign));
  if (clean(state.term)) params.set('utm_term', clean(state.term));
  if (clean(state.content)) params.set('utm_content', clean(state.content));

  const base = (state.baseUrl || 'https://creativals.com/').trim();
  const sep = base.includes('?') ? '&' : '?';
  const qs = params.toString();
  const finalUrl = qs ? `${base}${sep}${qs}` : base;

  const med = clean(state.medium);
  let ga4Channel = 'Unassigned (Check GA4 rules)';
  if (med === 'cpc' || med === 'ppc') ga4Channel = 'Paid Search';
  else if (med === 'paid_social' || med === 'paidsocial') ga4Channel = 'Paid Social';
  else if (med === 'email') ga4Channel = 'Email';
  else if (med === 'messaging' || med === 'sms' || med === 'whatsapp') ga4Channel = 'Mobile / Messaging';
  else if (med === 'referral') ga4Channel = 'Referral';

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Destination Landing Page URL</span>
          <input
            type="text"
            className="cx-input"
            value={state.baseUrl}
            onChange={(e) => update('baseUrl', e.target.value)}
          />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Channel Template Preset</span>
          <select className="cx-input" value={state.preset} onChange={(e) => applyPreset(e.target.value)}>
            <option value="google_search">Google Search (cpc)</option>
            <option value="meta_retargeting">Meta Ads (paid_social)</option>
            <option value="linkedin_abm">LinkedIn ABM (paid_social)</option>
            <option value="whatsapp_broadcast">WhatsApp Broadcast (messaging)</option>
            <option value="email_newsletter">Email Lifecycle (email)</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">utm_source (Required)</span>
          <input type="text" className="cx-input" value={state.source} onChange={(e) => update('source', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">utm_medium (Required)</span>
          <input type="text" className="cx-input" value={state.medium} onChange={(e) => update('medium', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">utm_campaign (Required)</span>
          <input type="text" className="cx-input" value={state.campaign} onChange={(e) => update('campaign', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">utm_term (Keyword / Audience)</span>
          <input type="text" className="cx-input" value={state.term} onChange={(e) => update('term', e.target.value)} />
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">utm_content (Creative Variant)</span>
          <input type="text" className="cx-input" value={state.content} onChange={(e) => update('content', e.target.value)} />
        </label>
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, marginBottom: 16, cursor: 'pointer' }}>
        <input type="checkbox" checked={Boolean(state.lowercaseClean)} onChange={(e) => update('lowercaseClean', e.target.checked)} />
        Enforce GA4 lowercase &amp; underscore normalization (prevents split attribution rows)
      </label>

      <div style={darkBoxStyle}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
          <span style={mono({ fontSize: 11, color: '#FFD84D', textTransform: 'uppercase' })}>
            Tagged Campaign URL · Predicted GA4 Channel: {ga4Channel}
          </span>
          <CopyButton text={finalUrl} label="Copy Tagged URL" />
        </div>
        <div
          style={{
            background: '#221F28',
            padding: 14,
            borderRadius: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 12.5,
            wordBreak: 'break-all',
            border: '1px solid rgba(244,242,236,.16)',
          }}
        >
          {finalUrl}
        </div>
      </div>

      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}

export function HreflangTagGenerator() {
  const { state, update, reset, buildShareUrl } = useToolQueryState({
    format: 'html',
    xDefaultUrl: 'https://creativals.com/',
    entriesText: 'en-IN | https://creativals.com/in\nen-US | https://creativals.com/us\nen-GB | https://creativals.com/uk\nen-CA | https://creativals.com/ca\nen-AE | https://creativals.com/ae',
    includeXDefault: true,
  });

  const rows = (state.entriesText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [code, url] = line.split('|').map((s) => (s || '').trim());
      return { code, url };
    })
    .filter((r) => r.code && r.url);

  const warnings = [];
  for (const r of rows) {
    if (!/^[a-z]{2}(-[A-Z]{2})?$/i.test(r.code)) {
      warnings.push(`"${r.code}" does not match ISO 639-1 / ISO 3166-1 Alpha-2 (e.g. en-US, en-GB).`);
    }
    if (!/^https?:\/\//i.test(r.url)) {
      warnings.push(`"${r.url}" should be a full absolute HTTPS URL.`);
    }
  }

  let output = '';
  if (state.format === 'xml') {
    const xLinks = rows.map(
      (r) => `  <xhtml:link rel="alternate" hreflang="${r.code}" href="${r.url}" />`
    );
    if (state.includeXDefault && state.xDefaultUrl) {
      xLinks.push(`  <xhtml:link rel="alternate" hreflang="x-default" href="${state.xDefaultUrl.trim()}" />`);
    }
    output = `<url>\n  <loc>${state.xDefaultUrl || (rows[0] && rows[0].url) || 'https://creativals.com/'}</loc>\n${xLinks.join('\n')}\n</url>`;
  } else {
    const htmlLinks = rows.map(
      (r) => `<link rel="alternate" hreflang="${r.code}" href="${r.url}" />`
    );
    if (state.includeXDefault && state.xDefaultUrl) {
      htmlLinks.push(`<link rel="alternate" hreflang="x-default" href="${state.xDefaultUrl.trim()}" />`);
    }
    output = htmlLinks.join('\n');
  }

  return (
    <div>
      <div className="cx-grid2" style={{ gap: 16, marginBottom: 18 }}>
        <label style={{ display: 'block' }}>
          <span className="cx-label">Output Implementation Format</span>
          <select className="cx-input" value={state.format} onChange={(e) => update('format', e.target.value)}>
            <option value="html">HTML &lt;head&gt; &lt;link rel="alternate"&gt; tags</option>
            <option value="xml">XML Sitemap &lt;xhtml:link&gt; block</option>
          </select>
        </label>
        <label style={{ display: 'block' }}>
          <span className="cx-label">x-default Fallback URL</span>
          <input
            type="text"
            className="cx-input"
            value={state.xDefaultUrl}
            onChange={(e) => update('xDefaultUrl', e.target.value)}
          />
        </label>
        <label style={{ display: 'block', gridColumn: '1 / -1' }}>
          <span className="cx-label">Locale Mapping (One per line: hreflang | https://url)</span>
          <textarea
            rows={5}
            className="cx-input"
            value={state.entriesText}
            onChange={(e) => update('entriesText', e.target.value)}
          />
        </label>
      </div>

      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, marginBottom: 16, cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={Boolean(state.includeXDefault)}
          onChange={(e) => update('includeXDefault', e.target.checked)}
        />
        Include x-default international fallback directive
      </label>

      {warnings.length > 0 && (
        <div style={{ background: '#FFF8E0', border: '1.5px solid #17151A', borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 13.5 }}>
          <strong>Validation Notes:</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
            {warnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <OutputCodeBox title="Validated Hreflang Annotations" code={output} filename={state.format === 'xml' ? 'hreflang-sitemap.xml' : 'hreflang-head.html'} />
      <ShareScenarioBar onCopyShare={buildShareUrl} onReset={reset} />
    </div>
  );
}
