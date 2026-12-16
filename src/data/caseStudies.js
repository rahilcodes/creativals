// Centralized Case Study data driving /case-studies hub, /case-studies/:slug pages,
// and Homepage proof links. Client names/numbers mirror verified existing site copy;
// screenshotUrl fields await founder-supplied high-res PNG/WebP assets in /public/work/.

const caseStudies = [
  {
    slug: 'glampinn-valley',
    client: 'Glampinn Valley',
    industry: 'Luxury Hospitality',
    tag: 'Hotels',
    headline: 'A destination resort scaled from zero digital visibility to 30M+ views.',
    challenge:
      'Scenic hospitality property with zero structured social presence, weak organic search footprint, and revenue restricted to sporadic walk-ins and word-of-mouth.',
    solution:
      'Built a cohesive brand narrative, direct-booking campaign architecture, high-retention short-form creative, and fast inquiry routing so hospitality discovery converted straight into direct reservations.',
    what_we_did: [
      'Brand Positioning & Digital Ecosystem',
      'Direct-Booking Landing Architecture',
      'Instagram & Meta Paid Social Campaigns',
      'Short-Form Video & Creative Production',
      'WhatsApp Lead Nurture Integration',
    ],
    result: '30M+ views and 30K+ organic followers gained in 12 months alongside sustained direct booking momentum.',
    metrics: [
      { v: '30M+', l: 'Total Views Generated' },
      { v: '30K', l: 'Followers Built' },
      { v: '3x', l: 'Direct Booking Rate' },
    ],
    relatedServices: ['paid-social-ads', 'direct-response-video', 'custom-websites', 'workflow-automations'],
    visualType: 'commerce',
    screenshotUrl: null, // [PENDING FOUNDER ASSET] Add /work/glampinn-valley.webp
    permissionStatus: 'Existing published case — awaiting high-res screenshot upload',
  },
  {
    slug: 'hotel-sky-international',
    client: 'Hotel Sky International',
    industry: 'Business Hotels',
    tag: 'Hotels',
    headline: '+92% revenue growth in 6 months while holding ad spend steady.',
    challenge:
      'Stagnant monthly revenue over 8+ months caused by heavy dependency on third-party OTAs compressing room margins and zero direct digital booking infrastructure.',
    solution:
      'Engineered intent-matched Google Search campaigns targeting business travelers, dedicated direct-booking pages, automated WhatsApp reservation desk workflows, and Google Business Profile optimization.',
    what_we_did: [
      'High-Intent Google Search Ads',
      'Direct-Booking Funnel Website',
      'WhatsApp Reservation Automation',
      'Google Business Profile & Maps Optimization',
      'Verified Review Velocity Workflow',
    ],
    result: '92% monthly revenue growth in under 6 months with a structural shift from commission-heavy OTAs to high-margin direct bookings.',
    metrics: [
      { v: '+92%', l: 'Revenue Growth' },
      { v: '6 Mo', l: 'Timeline to Impact' },
      { v: '+0%', l: 'Additional Ad Spend' },
    ],
    relatedServices: ['google-ads-ppc', 'local-maps-gbp', 'landing-pages', 'workflow-automations'],
    visualType: 'seo',
    screenshotUrl: null, // [PENDING FOUNDER ASSET] Add /work/hotel-sky.webp
    permissionStatus: 'Existing published case — awaiting high-res screenshot upload',
  },
  {
    slug: 'teak-studio',
    client: 'Teak Studio',
    industry: 'Custom Furniture & Retail',
    tag: 'Retail',
    headline: '10x qualified digital enquiry growth in 12 months.',
    challenge:
      'Handcrafted high-ticket furniture studio relying 100% on showroom footfall and offline referrals with virtually zero qualified inbound online demand.',
    solution:
      'Launched visual showcase landing architecture paired with high-intent buyer targeting, lead pre-qualification flows, and structured showroom consultation booking.',
    what_we_did: [
      'Custom Digital Showcase & Offer Copy',
      'Meta & Search Lead Generation Funnels',
      'Showroom Consultation Booking UX',
      'WhatsApp Pre-Qualification Sequence',
    ],
    result: 'Scaled inbound digital demand 10x in 12 months, shifting revenue mix cleanly toward repeatable high-ticket consultations.',
    metrics: [
      { v: '10x', l: 'Lead Growth' },
      { v: '12 Mo', l: 'Compounding Horizon' },
      { v: '100%', l: 'Tracked Attribution' },
    ],
    relatedServices: ['custom-websites', 'lead-generation-funnels', 'google-ads-ppc', 'conversion-optimization'],
    visualType: 'web',
    screenshotUrl: null, // [PENDING FOUNDER ASSET] Add /work/teak-studio.webp
    permissionStatus: 'Existing published case — awaiting high-res screenshot upload',
  },
  {
    slug: 'mra-motors',
    client: 'MRA Motors',
    industry: 'Automotive Retail',
    tag: 'Auto',
    headline: '50M+ content views powering 500+ qualified monthly buyer enquiries.',
    challenge:
      'Strong automotive dealership inventory held back by low digital authority and inconsistent, unqualified walk-in leads.',
    solution:
      'Built a repeatable vertical video + direct-response Meta funnel connected cleanly into dealership CRM stages and instant buyer routing.',
    what_we_did: [
      'Short-Form Video Strategy & Production',
      'Direct-Response Meta Lead Ads',
      'Instagram & YouTube Audience Growth',
      'CRM Deal Pipeline & Follow-Up Routing',
    ],
    result: 'Over 50M+ total views generated alongside 500+ qualified monthly leads and 50K+ engaged regional automotive followers.',
    metrics: [
      { v: '50M+', l: 'Total Views' },
      { v: '500+', l: 'Monthly Leads' },
      { v: '50K+', l: 'Engaged Audience' },
    ],
    relatedServices: ['direct-response-video', 'paid-social-ads', 'crm-management', 'workflow-automations'],
    visualType: 'automation',
    screenshotUrl: null,
    permissionStatus: 'Existing published case — awaiting high-res screenshot upload',
  },
  {
    slug: 'aakash-institute',
    client: 'Aakash Institute (Regional Campaigns)',
    industry: 'Education & Admissions',
    tag: 'Education',
    headline: '200+ qualified admissions driven in a single enrollment cycle.',
    challenge:
      'Highly competitive admissions window with heavy parent comparison fatigue and delayed counselor response across fragmented landing forms.',
    solution:
      'Deployed geo-fenced Search and Meta campaigns mapped per academic track, paired with dedicated course landing pages and instant WhatsApp counselor routing.',
    what_we_did: [
      'Geo-Targeted Parent Search & Meta Ads',
      'Course-Specific Landing Pages',
      'WhatsApp Counselor Speed-to-Lead Bot',
      'Parent Video Proof Creatives',
    ],
    result: 'Over 200 qualified admissions secured in one annual cycle with digital channels becoming a primary campus visit driver.',
    metrics: [
      { v: '200+', l: 'Admissions Won' },
      { v: '65%', l: 'Lead-to-Visit Rate' },
      { v: '3x', l: 'Counselor Speed Lift' },
    ],
    relatedServices: ['google-ads-ppc', 'landing-pages', 'workflow-automations', 'search-engine-optimization'],
    visualType: 'seo',
    screenshotUrl: null,
    permissionStatus: 'Existing published case — confirm regional permission & screenshots with founder',
  },
  {
    slug: 'gmr-group-institutions',
    client: 'GMR Group of Institutions', // [PENDING FOUNDER AUDIT: Confirm GMR vs CMR name spelling]
    industry: 'Multi-Campus Education Group',
    tag: 'Education',
    headline: '3-year digital ecosystem partnership across multiple institutions.',
    challenge:
      'Multi-campus academic group operating disconnected websites, inconsistent visual branding, and siloed ad accounts across colleges and schools.',
    solution:
      'Unified digital positioning, standardized website architecture, individualized campus enrollment funnels, and multi-account campaign governance.',
    what_we_did: [
      'Unified Multi-Campus Web & Brand Architecture',
      'Campus-Level Enrollment Campaigns',
      'Full Website Management & SEO Hygiene',
      'Multi-Channel Creative & Admissions Analytics',
    ],
    result: 'Established a continuous 3-year strategic growth engagement managing multiple campuses under a unified digital framework.',
    metrics: [
      { v: '4+', l: 'Institutions Unified' },
      { v: '3 Yrs', l: 'Continuous Partnership' },
      { v: '100%', l: 'Multi-Campus Alignment' },
    ],
    relatedServices: ['wordpress-development', 'search-engine-optimization', 'portal-development', 'crm-management'],
    visualType: 'web',
    screenshotUrl: null,
    permissionStatus: 'Existing published case — [PENDING FOUNDER CLARIFICATION ON CMR vs GMR & SCREENSHOT]',
  },
  {
    slug: 'pista-house',
    client: 'Pista House',
    industry: 'F&B Retail Chain',
    tag: 'Food',
    headline: '200% growth in online order volume during peak seasonal campaigns.',
    challenge:
      'Strong offline heritage dining brand under-capturing mobile delivery and festive e-commerce order volume compared to digital-native competitors.',
    solution:
      'Executed high-frequency visual reels campaigns, aggregator + paid social funnels, and city-wide seasonal festive promotions.',
    what_we_did: [
      'Festive Campaign Creative Production',
      'Paid Social Order Acquisition',
      'Aggregator Visibility Optimization',
      'Short-Form Reels & Shorts Strategy',
    ],
    result: 'Achieved 200% growth in online order demand and 5M+ regional reach across flagship seasonal pushes.',
    metrics: [
      { v: '200%', l: 'Order Volume Growth' },
      { v: '5M+', l: 'Campaign Reach' },
      { v: 'Multi-City', l: 'Festive Scale' },
    ],
    relatedServices: ['paid-social-ads', 'short-form-content', 'ecommerce-development'],
    visualType: 'commerce',
    screenshotUrl: null,
    permissionStatus: 'Existing published case — awaiting high-res screenshot upload',
  },
];

export const getCaseStudyBySlug = (slug) => caseStudies.find((c) => c.slug === slug);
export default caseStudies;
