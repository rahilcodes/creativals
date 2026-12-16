// ─── Creativals — central organization & official contact channels ─────────────
// Single source of truth for ALL business facts used in structured data, meta
// tags, contact desks, CRM webhooks, and regional pricing.

export const OFFICIAL_INDIA_PHONE = '+917997001700';

export const DESKS = {
  india: {
    id: 'india',
    label: 'India / Hyderabad HQ (+91)',
    phoneDisplay: '+91 799 700 1700',
    phoneE164: OFFICIAL_INDIA_PHONE,
    whatsappUrl: 'https://wa.me/917997001700',
    timezone: 'IST (Mon–Sat · 10:00–19:00)',
  },
  usa: {
    id: 'global',
    label: 'Global / US Desk (+1)',
    phoneDisplay: '+1 628 628 4743',
    phoneE164: '+16286284743',
    whatsappUrl: 'https://wa.me/16286284743',
    timezone: 'EST / PST / GMT Overlap (Mon–Fri)',
  },
  uae: {
    id: 'uae',
    label: 'UAE / Dubai Desk (GST)',
    phoneDisplay: '+91 799 700 1700',
    phoneE164: OFFICIAL_INDIA_PHONE,
    whatsappUrl: 'https://wa.me/917997001700',
    timezone: 'GST +04:00 (1.5h from HQ)',
  },
};

export const CHANNELS = {
  salesEmail: 'hello@creativals.com',
  careersEmail: 'hello@creativals.com',
  calendlyUrl: 'https://calendly.com/smmcreativals/30min',
  enquiryEndpoint: '/api/enquiry.php',
  crmWebhookUrl: typeof import.meta !== 'undefined' && import.meta.env?.VITE_CRM_WEBHOOK_URL
    ? import.meta.env.VITE_CRM_WEBHOOK_URL
    : '',
};

export const ORG = {
  name: 'Creativals',
  url: 'https://creativals.com',
  logo: 'https://creativals.com/logo.webp',
  email: CHANNELS.salesEmail,
  phone: OFFICIAL_INDIA_PHONE,
  foundingDate: '2019',
  description:
    'Creativals is an international digital growth and web engineering agency headquartered in Hyderabad, India, building high-converting custom websites, search & AI visibility engines, paid acquisition funnels, and 24/7 CRM/WhatsApp automation systems worldwide.',
  address: {
    streetAddress:
      'B 609, B-Block, Asian Sun City, Behind AMB Mall, Forest Dept Colony, Kothaguda X Road, Kondapur',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500084',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/creativals.agency/',
    'https://www.facebook.com/people/Creativalsagency/61560510279989/',
    'https://www.linkedin.com/company/creativals-digital-marketing-agency/',
    'https://www.youtube.com/@creativalsagency',
  ],
};

// ── Display/NAP helpers (single source for every visible address render) ─────
export const FULL_ADDRESS = `${ORG.address.streetAddress}, ${ORG.address.addressLocality}, ${ORG.address.addressRegion} ${ORG.address.postalCode}, India`;

const MAPS_QUERY = encodeURIComponent(`${ORG.name}, ${FULL_ADDRESS}`);
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=15&output=embed`;
