// =============================================================================
// ARIEVEGOLD CONCEPT — CENTRAL CONTENT & INTEGRATION CONFIGURATION
// Replace clearly marked placeholders before production deployment.
// =============================================================================

export const WHATSAPP_NUMBER = '2348063990094';
export const WHATSAPP_DISPLAY_PHONE = '0806 399 0094';
export const WHATSAPP_DEFAULT_MESSAGE =
  'Good day Arievegold Concept, I saw your website and would like to book a site inspection / request details for your available properties in Abuja.';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;

// Optional: Replace with your Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx")
// or custom API route when ready for server-side form capture.
export const FORM_ENDPOINT = '';

// Optional: Paste a verified Google Maps Embed URL for your FCT, Abuja office/estate
export const GOOGLE_MAPS_EMBED_URL = '[INSERT GOOGLE MAPS EMBED URL FOR FCT, Abuja]';

export const HERO_MEDIA = {
  // Replace with your verified estate photography path when ready
  src: '/src/assets/images/hero_abuja_estate_1796632071181.jpg',
  alt: 'Wide architectural view of a modern residential duplex development by Arievegold Concept in FCT, Abuja with travertine stone walls, olive-green accents, and landscaped courtyard in warm daylight',
  width: 1600,
  height: 900,
};

export interface StatMetric {
  id: string;
  targetValue: number;
  suffix: string;
  label: string;
  placeholderNote: string;
}

// Animated counters only apply to clearly marked [STAT PLACEHOLDER] metrics
export const OVERVIEW_METRICS: StatMetric[] = [
  {
    id: 'estates',
    targetValue: 4,
    suffix: '',
    label: 'Active Property Categories',
    placeholderNote: '[STAT PLACEHOLDER — REPLACE WITH VERIFIED COUNT]',
  },
  {
    id: 'plots',
    targetValue: 120,
    suffix: '+',
    label: 'Serviced Plots Planned',
    placeholderNote: '[STAT PLACEHOLDER — REPLACE WITH VERIFIED PLOT COUNT]',
  },
  {
    id: 'districts',
    targetValue: 6,
    suffix: '',
    label: 'FCT Abuja Corridors',
    placeholderNote: '[STAT PLACEHOLDER — REPLACE WITH VERIFIED CORRIDORS]',
  },
  {
    id: 'walkthrough',
    targetValue: 24,
    suffix: 'h',
    label: 'Inspection Scheduling Window',
    placeholderNote: '[STAT PLACEHOLDER — REPLACE WITH VERIFIED RESPONSE SLA]',
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverable: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Residential Estate Development',
    description:
      'Purpose-built duplexes, terraces, and apartments across Abuja, designed around natural cross-ventilation, durable stone finishes, and calm family layouts.',
    deliverable: 'Turnkey & shell-finished residential units',
  },
  {
    index: '02',
    title: 'Serviced Plot Acquisition',
    description:
      'Surveyed land parcels with clear boundary layouts, paved estate access roads, perimeter planning, and guided on-site verification before commitment.',
    deliverable: 'Beaconed plots with physical inspection',
  },
  {
    index: '03',
    title: 'Architectural & Structural Delivery',
    description:
      'End-to-end site execution with practical modern living specifications, transparent milestone tracking, and disciplined structural supervision.',
    deliverable: 'Stage-by-stage site progress documentation',
  },
  {
    index: '04',
    title: 'Buyer & Diaspora Advisory',
    description:
      'Direct virtual or in-person walkthroughs and documentation clarity via WhatsApp, giving diaspora and corporate buyers full visibility from inquiry to handover.',
    deliverable: 'Live video inspections & document briefing',
  },
];

export interface PropertyListing {
  id: string;
  tag: string;
  neighborhoodTag: string;
  title: string;
  unitTypeValue: string;
  specsLine: string;
  pricePlaceholder: string;
  ctaLabel: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
}

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'unit-1',
    tag: '[ESTATE / UNIT 1]',
    neighborhoodTag: 'FCT, Abuja · [DISTRICT PLACEHOLDER]',
    title: '4-Bedroom Detached Duplex',
    unitTypeValue: '4-Bedroom Detached Duplex ([ESTATE / UNIT 1])',
    specsLine: '[PLOT / SQM SIZE PLACEHOLDER] · 4 Beds · Private Compound',
    pricePlaceholder: '[₦ PRICE PLACEHOLDER]',
    ctaLabel: 'Schedule Viewing',
    summary:
      'Spacious detached residence featuring dual living lounges, en-suite bedrooms, and private paved parking within a secure Abuja estate setting.',
    imageSrc: '/src/assets/images/estate_detached_duplex_1796632071920.jpg',
    imageAlt:
      'Exterior architectural view of a contemporary 4-bedroom detached duplex in FCT, Abuja with travertine stone facade and landscaped front lawn',
    width: 1200,
    height: 900,
  },
  {
    id: 'unit-2',
    tag: '[ESTATE / UNIT 2]',
    neighborhoodTag: 'Abuja · [DISTRICT PLACEHOLDER]',
    title: '3-Bedroom Terrace Residence',
    unitTypeValue: '3-Bedroom Terrace Residence ([ESTATE / UNIT 2])',
    specsLine: '[SQM / PARKING SPECS PLACEHOLDER] · 3 Beds · Shaded Carport',
    pricePlaceholder: '[₦ PRICE PLACEHOLDER]',
    ctaLabel: 'Schedule Viewing',
    summary:
      'Well-proportioned family terrace residences combining private forecourt parking, generous natural light, and serene shared estate landscaping.',
    imageSrc: '/src/assets/images/estate_terrace_residence_1796632073331.jpg',
    imageAlt:
      'Architectural exterior photograph of 3-bedroom terrace residences in Abuja with warm sand stucco, timber accents, and shaded parking bays',
    width: 1200,
    height: 900,
  },
  {
    id: 'unit-3',
    tag: '[ESTATE / UNIT 3]',
    neighborhoodTag: 'FCT, Abuja · [DISTRICT PLACEHOLDER]',
    title: '2-Bedroom Contemporary Apartment',
    unitTypeValue: '2-Bedroom Contemporary Apartment ([ESTATE / UNIT 3])',
    specsLine: '[FLOOR / ESTATE SPECS PLACEHOLDER] · 2 Beds · Recessed Balcony',
    pricePlaceholder: '[₦ PRICE PLACEHOLDER]',
    ctaLabel: 'Request Floorplan',
    summary:
      'Low-rise contemporary apartments tailored for young families, corporate housing buyers, and steady rental yield across high-demand Abuja corridors.',
    imageSrc: '/src/assets/images/estate_contemporary_apartment_1796632073439.jpg',
    imageAlt:
      'Contemporary 2-bedroom low-rise residential apartment building in Abuja with warm stone cladding, recessed balconies, and green courtyard',
    width: 1200,
    height: 900,
  },
  {
    id: 'unit-4',
    tag: '[ESTATE / UNIT 4]',
    neighborhoodTag: 'FCT, Abuja · [CORRIDOR PLACEHOLDER]',
    title: 'Serviced Residential Plot',
    unitTypeValue: 'Serviced Residential Plot ([ESTATE / UNIT 4])',
    specsLine: '[SIZE IN SQM, TITLE PLACEHOLDER] · Surveyed · Paved Access',
    pricePlaceholder: '[₦ PRICE PLACEHOLDER]',
    ctaLabel: 'Book Site Visit',
    summary:
      'Clearly beaconed residential parcels supported by graded internal roads, perimeter drainage planning, and transparent title checkpoint verification.',
    imageSrc: '/src/assets/images/estate_serviced_plot_1796632074191.jpg',
    imageAlt:
      'Master-planned serviced residential land plots in FCT, Abuja with newly paved estate road, stone kerbs, and marked plot boundaries',
    width: 1200,
    height: 900,
  },
];

export interface DeliveryPhase {
  step: string;
  phaseTitle: string;
  headline: string;
  description: string;
  checkpoint: string;
  specHighlight: string;
}

export const DELIVERY_PHASES: DeliveryPhase[] = [
  {
    step: 'Phase 01',
    phaseTitle: 'Direct Inquiry & Floorplan Brief',
    headline: 'Start with exact floor plans and clear location context.',
    description:
      'Share your preferred unit type or plot size with our Abuja desk. We provide current availability, site layout context, and plain-language payment structure details upfront.',
    checkpoint: 'Site layout sheet & unit specification brief',
    specHighlight: 'Zero middleman layers · Direct WhatsApp or office desk response',
  },
  {
    step: 'Phase 02',
    phaseTitle: 'Guided Physical or Live-Video Inspection',
    headline: 'Walk the compound in person or via scheduled live video.',
    description:
      'Whether you reside in Abuja or abroad in the diaspora, our project team conducts unhurried physical inspections or real-time video walkthroughs showing road access, neighbours, and structure.',
    checkpoint: 'On-site boundary verification & structure walkthrough',
    specHighlight: 'Available Monday to Saturday by appointment',
  },
  {
    step: 'Phase 03',
    phaseTitle: 'Documentation & Title Checkpoint Review',
    headline: 'Verify every document checkpoint before making a commitment.',
    description:
      'We walk buyers and their legal representatives through survey records, allocation documentation, and estate covenant terms in clear language before reservation.',
    checkpoint: 'Document inspection folder & independent legal review window',
    specHighlight: 'Transparent documentation review prior to deposit',
  },
  {
    step: 'Phase 04',
    phaseTitle: 'Structured Delivery & Estate Handover',
    headline: 'Follow build milestones cleanly through to key handover.',
    description:
      'For off-plan or ongoing developments, buyers receive structured progress updates at foundation, roofing, MEP, and finishing stages leading up to handover.',
    checkpoint: 'Stage completion sign-off & final property handover',
    specHighlight: 'Practical finishing specifications built for Abuja climate',
  },
];

export const WHY_CHOOSE_US: { index: string; title: string; detail: string }[] = [
  {
    index: '01',
    title: 'Guided Inspections Before Commitment',
    detail:
      'Guided physical or live-video estate inspections before commitment so you evaluate exact surroundings, access roads, and build quality firsthand.',
  },
  {
    index: '02',
    title: 'Plain-Language Documentation Checkpoints',
    detail:
      'Clear documentation checkpoints explained upfront in plain language, allowing you and your solicitor to verify records with confidence.',
  },
  {
    index: '03',
    title: 'Direct Access Without Middleman Friction',
    detail:
      'Direct access to the Arievegold Concept desk on WhatsApp without middleman friction, ensuring accurate answers on availability and specifications.',
  },
  {
    index: '04',
    title: 'Built for Family Living & Long-Term Value',
    detail:
      'Projects tailored for comfortable family living and long-term value in Abuja, balancing functional room proportions with lasting estate infrastructure.',
  },
];

export interface TestimonialItem {
  id: string;
  marker: string;
  quote: string;
  attribution: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    marker: '[PLACEHOLDER — REPLACE WITH REAL CLIENT FEEDBACK]',
    quote:
      '[CLIENT QUOTE PLACEHOLDER — e.g. Smooth inspection process and clear property brief from the Arievegold Concept team in Abuja.]',
    attribution: '[CLIENT NAME PLACEHOLDER, District]',
  },
  {
    id: 't2',
    marker: '[PLACEHOLDER — REPLACE WITH VERIFIED BUYER OR TENANT QUOTE]',
    quote: '[REPLACE WITH VERIFIED BUYER OR TENANT QUOTE]',
    attribution: '[CLIENT NAME PLACEHOLDER]',
  },
  {
    id: 't3',
    marker: '[PLACEHOLDER — REPLACE WITH VERIFIED LANDLORD OR INVESTOR QUOTE]',
    quote: '[REPLACE WITH VERIFIED LANDLORD OR INVESTOR QUOTE]',
    attribution: '[CLIENT NAME PLACEHOLDER]',
  },
];

export const CONTACT_INFO = {
  address: 'FCT, Abuja, Nigeria — [INSERT FULL STREET ADDRESS]',
  phoneDisplay: '0806 399 0094',
  phoneHref: 'tel:+2348063990094',
  emailPlaceholder: '[INSERT OFFICIAL EMAIL OR OMIT BEFORE LAUNCH]',
  hoursPlaceholder: '[Mon–Fri 8:30am–5:30pm, Sat 10:00am–3:00pm — VERIFY HOURS]',
};
