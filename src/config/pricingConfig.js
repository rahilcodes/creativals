// Pricing configuration with strict non-fabrication safeguards.
// Keep verified India baseline anchors; display scope-based international framing
// until founder confirms exact USD / AED / GBP retainer minimums.

export const CURRENCIES = [
  { id: 'global', code: 'USD / Global', label: 'International (USD $ / GBP £)' },
  { id: 'india', code: 'INR ₹', label: 'India (INR ₹)' },
  { id: 'uae', code: 'AED / GCC', label: 'UAE & Middle East (AED)' },
];

export const PRICING_BY_MARKET = {
  india: {
    intro: 'Verified baseline monthly systems priced in INR for Hyderabad and pan-India teams. Ad spend is paid directly to Google/Meta from your business account.',
    tiers: [
      {
        name: 'Foundation System',
        price: '₹25,000',
        period: '/month (base baseline)',
        desc: 'For local and single-channel Indian businesses establishing consistent inbound lead capture.',
        badge: '',
        popular: false,
        features: [
          '1 Core Acquisition Channel (Search, Local Maps, or Social)',
          'Speed-Optimized Landing Page Setup',
          'WhatsApp + CRM Lead Capture Routing',
          'GA4 Key Event & Conversion Attribution',
          'Monthly Executive Performance Review',
        ],
        cta: 'Request Foundation Scope',
        scopeParam: 'India Foundation System (INR)',
      },
      {
        name: 'Growth Engine',
        price: '₹55,000',
        period: '/month (base baseline)',
        desc: 'Multi-channel SEO, paid acquisition, CRO, and CRM automation built for scaling pipeline.',
        badge: 'Most Popular',
        popular: true,
        features: [
          '3 Integrated Channels (Technical SEO/GEO + Paid Ads + Conversion UX)',
          'Custom High-Converting Landing Architecture',
          'Full CRM Pipeline + WhatsApp API Qualification',
          'Weekly Performance & Ranking Telemetry',
          'Structured A/B Offer & Page Optimization',
          'Milestone SLAs & Month-to-Month Flexibility',
        ],
        cta: 'Scope Growth Engine',
        scopeParam: 'India Growth Engine (INR)',
      },
      {
        name: 'Full-Stack Revenue Pod',
        price: 'Custom Scope',
        period: 'Dedicated Engineering + Growth',
        desc: 'Complete React/Shopify/WordPress engineering paired with continuous SEO, Ads, and AI Ops.',
        badge: 'Enterprise / Multi-Site',
        popular: false,
        features: [
          'Custom React/Next.js, Shopify, or Enterprise WordPress Build',
          'Technical + Local + Multi-Location SEO / GEO',
          'Dedicated Performance & CRO Testing Pod',
          'Production n8n / AI Agent / HubSpot-Zoho Workflows',
          'Bi-Weekly Strategy Reviews & Full Code Ownership',
        ],
        cta: 'Request Custom Proposal',
        scopeParam: 'Full-Stack Revenue Pod',
      },
    ],
  },
  // [PENDING FOUNDER PRICING FLOORS] International currency mode hides ₹25K SMB anchoring
  // and scopes international engagements honestly after discovery until official USD/AED tiers are confirmed.
  global: {
    intro: 'Engagements for USA, UK, Canada, and Australian partners are scoped transparently in USD, GBP, or CAD based on deliverables, SLA velocity, and pod capacity.',
    tiers: [
      {
        name: 'Web & Conversion Sprint',
        price: 'Scoped in USD/GBP',
        period: 'Fixed-Milestone Build + Care',
        desc: 'Custom React/Vite, Shopify, or clean WordPress websites built for sub-2s speed and pipeline capture.',
        badge: 'High Velocity',
        popular: false,
        features: [
          'Conversion Architecture, Figma UI/UX & Responsive System',
          'Technical SEO Migration Safety & Schema Built-In',
          'Core Web Vitals Engineering (LCP <= 1.8s target)',
          'CRM Webhook + Calendly Lead Capture Flow',
          '100% Source Code & IP Ownership from Day 1',
        ],
        cta: 'Request Web Build Quote',
        scopeParam: 'Global Web & Conversion Sprint',
      },
      {
        name: 'Growth & AI Visibility Retainer',
        price: 'Custom Monthly Scope',
        period: 'No 12-Month Lock-In',
        desc: 'Unified Technical SEO, AI Search (GEO), Paid Search/Social, and CRO for B2B SaaS, D2C, and Service brands.',
        badge: 'Most Requested',
        popular: true,
        features: [
          'Technical SEO + ChatGPT / Perplexity / AIO Optimization',
          'High-Intent Google Ads & Paid Social Acquisition',
          'GA4 / Server Attribution & Conversion Testing',
          'Overlapping EST / PST / GMT Weekly Sprint Calls',
          'Post-Onboarding Month-to-Month Flexibility',
        ],
        cta: 'Book Global Scope Review',
        scopeParam: 'Global Growth & AI Retainer',
      },
      {
        name: 'White-Label / Dedicated Engineering Pod',
        price: 'Partner Retainer',
        period: 'NDA Fulfillment Pod',
        desc: 'Dedicated React, WordPress, Shopify, Technical SEO, and n8n automation capacity for US/UK agencies & funded teams.',
        badge: 'Agency Partner Track',
        popular: false,
        features: [
          'White-Label React, Shopify & Clean Gutenberg Development',
          'n8n / Make / HubSpot / CRM Revenue Automation Systems',
          'QA-Tested Releases with Git & Staging Discipline',
          'Direct Slack / Notion / Jira Pod Integration',
          'EST/GMT Morning Overlap Guarantee',
        ],
        cta: 'Apply for Partner Pod',
        scopeParam: 'White-Label Agency Partner Pod',
      },
    ],
  },
  uae: {
    intro: 'Localized retainers and high-converting digital builds for Dubai & GCC Real Estate, Healthcare, Hospitality, and E-commerce teams (scoped in AED / USD).',
    tiers: [
      {
        name: 'Web + WhatsApp Lead System',
        price: 'Scoped in AED',
        period: 'Fixed Build + Setup',
        desc: 'High-speed landing & corporate web architecture connected directly to WhatsApp Business API & CRM.',
        badge: 'Dubai Fast-Launch',
        popular: false,
        features: [
          'Bilingual / RTL-Ready Web & Landing Architecture',
          'Instant WhatsApp Concierge & Qualification Flows',
          'CRM Sync (HubSpot, Zoho, GoHighLevel)',
          'Core Web Vitals & Mobile-First QA',
        ],
        cta: 'Request UAE Build Scope',
        scopeParam: 'UAE Web + WhatsApp System',
      },
      {
        name: 'UAE Growth Engine (SEO + Ads + CRM)',
        price: 'Custom Monthly AED',
        period: '1.5h Timezone Synergy',
        desc: 'Capture high-intent Dubai search traffic across Real Estate, Clinics, Resorts, and D2C.',
        badge: 'Popular in UAE',
        popular: true,
        features: [
          'Arabic/English Search & Maps Visibility',
          'Google Search & Meta Direct-Response Lead Ads',
          '24/7 Automated Lead Qualification & Appointment Routing',
          'Bi-Weekly Gulf Hours Growth Reviews',
        ],
        cta: 'Scope UAE Growth Engine',
        scopeParam: 'UAE Growth Engine',
      },
      {
        name: 'Enterprise & Hospitality Transformation',
        price: 'Custom Proposal',
        period: 'Multi-Property / Portals',
        desc: 'Custom direct-booking platforms, CRM automation, and multi-channel demand systems.',
        badge: 'Multi-Property',
        popular: false,
        features: [
          'Direct Booking & OTA Dependency Reduction',
          'Custom Portals, Integrations & Analytics',
          'Dedicated Engineering + Performance Media Pod',
        ],
        cta: 'Book Dubai Strategy Call',
        scopeParam: 'UAE Enterprise Transformation',
      },
    ],
  },
};
