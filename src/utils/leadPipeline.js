import { CHANNELS, DESKS } from '../config/organization';

const ATTR_STORAGE_KEY = 'cx_attribution_v1';
const LEAD_QUEUE_KEY = 'cx_pending_leads_v1';
const TRACKED_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'msclkid'];

/** Capture first-touch & latest UTM/click-ID attribution safely in sessionStorage. */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const existing = JSON.parse(sessionStorage.getItem(ATTR_STORAGE_KEY) || '{}');
    const urlParams = new URLSearchParams(window.location.search);
    const updates = {};
    for (const key of TRACKED_PARAMS) {
      const val = urlParams.get(key);
      if (val) updates[key] = val;
    }
    const merged = {
      landing_page: existing.landing_page || window.location.pathname,
      initial_referrer: existing.initial_referrer || document.referrer || '(direct)',
      ...existing,
      ...updates,
      last_page: window.location.pathname,
      captured_at: existing.captured_at || new Date().toISOString(),
    };
    sessionStorage.setItem(ATTR_STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return { last_page: window.location.pathname };
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

/**
 * Persist lead payload reliably in local backup queue + dispatch to CRM webhook when configured.
 * Ensures leads are never silently dropped even if a user closes WhatsApp before clicking send.
 */
export async function submitLeadToPipeline({
  source = 'website_form',
  leadType = 'commercial',
  name = '',
  email = '',
  phone = '',
  website = '',
  market = 'india',
  scope = '',
  budget = '',
  notes = '',
}) {
  const attribution = getAttribution();
  const payload = {
    id: `cx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    leadType,
    source,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    website: website.trim(),
    market,
    scope: scope.trim(),
    budget: budget.trim(),
    notes: notes.trim(),
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    attribution,
    submitted_at: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      const queue = JSON.parse(localStorage.getItem(LEAD_QUEUE_KEY) || '[]');
      queue.unshift(payload);
      localStorage.setItem(LEAD_QUEUE_KEY, JSON.stringify(queue.slice(0, 20)));
    } catch {
      /* storage unavailable */
    }
  }

  let webhookDelivered = false;
  if (CHANNELS.crmWebhookUrl) {
    try {
      const res = await fetch(CHANNELS.crmWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      });
      webhookDelivered = res.ok;
    } catch {
      webhookDelivered = false;
    }
  }

  return {
    payload,
    webhookConfigured: Boolean(CHANNELS.crmWebhookUrl),
    webhookDelivered,
    desk: DESKS[market] || DESKS.india,
  };
}

/** Resolve market-specific mailto link with formatted summary body. */
export function buildBriefMailto({ to = CHANNELS.salesEmail, subject, lines }) {
  const body = lines.filter(Boolean).join('\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
