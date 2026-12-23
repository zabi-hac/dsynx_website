/**
 * DSYNZ brand system — positioning, copy, and structured content
 */
export const BRAND_PHONES = [
  { display: '+91 97782 68258', tel: '+919778268258' },
  { display: '+91 89431 30949', tel: '+918943130949' },
  { display: '+91 79073 80188', tel: '+917907380188' },
];

/** Footer / connect social links — `key` maps to BRAND_SOCIAL_ICONS */
export const BRAND_SOCIAL = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/dsynz' },
  { key: 'x', label: 'X', href: 'https://x.com/dsynzcom' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/dsynz' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/dsynzcom/' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@dsynz' },
];

export const BRAND_SOCIAL_ICONS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
};

export const BRAND_ASSETS = {
  logoLight: 'assets/favicon/dsynz-logo-black.png',
  logoDark: 'assets/favicon/dsynz-logo-white.png',
  faviconIco: 'assets/favicon/favicon.ico',
  appleTouchIcon: 'assets/favicon/apple-touch-icon.png',
};

export const FAVICON_HEAD = `
  <link rel="icon" href="assets/favicon/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="assets/favicon/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="assets/favicon/apple-touch-icon.png" />
  <link rel="manifest" href="assets/favicon/site.webmanifest" />
`;

export const BRAND = {
  name: 'DSYNZ',
  tagline: 'We design unbeatable businesses.',
  eyebrow: 'STRATEGY • TECHNOLOGY • GROWTH',
  heroSupporting:
    'From clarity to growth, we design technology that helps businesses become unbeatable.',
  heroDescriptorLead: 'DSYNZ is a strategy-led technology partner for growing businesses.',
  heroDescriptorBody:
    'We help ambitious people and companies clarify ideas, design purposeful digital products, and build systems that create real business value.',
  descriptor: 'Strategy-led technology partner for growing businesses.',
  coreMessage:
    'DSYNZ helps ambitious people and businesses clarify ideas, design purposeful digital products, and build technology that creates real business value.',
  credibility: 'Established in 2011. Designing purposeful digital solutions for 15+ years.',
  email: 'hello@dsynz.com',
  phones: BRAND_PHONES,
  phone: BRAND_PHONES[0].display,
  /** Secondary site CTA "Talk to DSYNZ" — WhatsApp (Jasir) */
  whatsappTalkUrl: 'https://wa.me/919778268258',
  baseUrl: typeof window !== 'undefined' ? window.location.origin : 'https://dsynz.com',
};

export const PILLARS = [
  { label: 'Purposeful digital products', desc: 'Built around real business goals.' },
  { label: 'Strategy before execution', desc: 'We understand before we build.' },
  { label: 'Growth-focused solutions', desc: 'Designed to create long-term value.' },
];

export const PROBLEM_CARDS = [
  {
    icon: 'eye',
    title: 'Built without clarity',
    text: 'Many digital projects begin with features instead of business goals.',
  },
  {
    icon: 'link-slash',
    title: 'Disconnected from growth',
    text: 'Technology should support revenue, efficiency, customer experience, and long-term value.',
  },
  {
    icon: 'squares',
    title: 'Too complex to use',
    text: 'Good systems should make work simpler, not harder.',
  },
];

export const HOME_SERVICES = [
  {
    icon: 'chart',
    title: 'Business Strategy & Consulting',
    desc: 'We help you understand where your business is, where it can go, and how technology can support that journey.',
  },
  {
    icon: 'layers',
    title: 'Product & Service Conceptualization',
    desc: 'We turn ideas, challenges, and opportunities into clear product, service, platform, or system concepts.',
  },
  {
    icon: 'code',
    title: 'Web Application Development',
    desc: 'We build custom web applications, portals, dashboards, SaaS platforms, and workflow systems.',
  },
  {
    icon: 'mobile',
    title: 'Mobile App Development',
    desc: 'We create mobile apps designed around users, business goals, and real-world use.',
  },
  {
    icon: 'globe',
    title: 'Website Design & Development',
    desc: 'We build websites that communicate clearly, represent your value, and support business growth.',
  },
];

export const GROWTH_LOOP_STEPS = [
  {
    phase: '01',
    icon: 'search',
    title: 'Assess',
    headline: 'Assess',
    body: 'We understand the business, current position, goals, users, challenges, and opportunities.',
    deliverables: [],
  },
  {
    phase: '02',
    icon: 'layers',
    title: 'Blueprint',
    headline: 'Blueprint',
    body: 'We convert clarity into a practical strategy, structure, roadmap, features, and execution plan.',
    deliverables: [],
  },
  {
    phase: '03',
    icon: 'code',
    title: 'Create',
    headline: 'Create',
    body: 'We design and build the product, platform, website, system, or digital solution.',
    deliverables: [],
  },
  {
    phase: '04',
    icon: 'rocket',
    title: 'Deploy',
    headline: 'Deploy',
    body: 'We launch carefully and make sure the solution works in the real business environment.',
    deliverables: [],
  },
  {
    phase: '05',
    icon: 'clipboard',
    title: 'Evaluate',
    headline: 'Evaluate',
    body: 'We review performance, usability, adoption, feedback, and business impact.',
    deliverables: [],
  },
  {
    phase: '06',
    icon: 'wrench',
    title: 'Fix',
    headline: 'Fix',
    body: 'We refine, simplify, correct, optimize, and improve what needs attention.',
    deliverables: [],
  },
  {
    phase: '07',
    icon: 'arrow-up',
    title: 'Grow',
    headline: 'Grow',
    body: 'We help the solution evolve, scale, and create long-term business value.',
    deliverables: [],
  },
];

/** @deprecated Use GROWTH_LOOP_STEPS — kept for process page until updated */
export const PROCESS_STEPS = GROWTH_LOOP_STEPS;

export const AUDIENCE_TAGS = [
  'Startups',
  'SMBs',
  'Family Businesses',
  'Service Companies',
  'eCommerce',
  'Travel',
  'Healthcare & Wellness',
  'Education',
  'Food & Hospitality',
  'Retail',
  'B2B Services',
];

export const WHY_DSYNZ_CARDS = [
  {
    title: 'No development without strategy',
    text: 'We understand the business before we build the solution.',
  },
  {
    title: 'No apps without purpose',
    text: 'A digital product should solve a real problem and create real value.',
  },
  {
    title: 'No confusing tech process',
    text: 'Clients should feel clear, supported, and respected from start to finish.',
  },
  {
    title: 'No rushed, cheap execution',
    text: 'Shortcuts often become expensive later. We focus on quality and long-term value.',
  },
  {
    title: 'No complexity without purpose',
    text: 'Simple, useful, scalable solutions are better than overloaded systems.',
  },
];

export const IMPACT_QUESTIONS = [
  'Will it help revenue or growth?',
  'Will it create long-term value?',
  'Will it solve a real business problem?',
  'Will it be easy to use?',
  'Will it scale as the business grows?',
];

export const WORK_PREVIEW = [
  {
    title: 'Custom Platforms',
    desc: 'SaaS products, portals, dashboards, and workflow systems built around business needs.',
  },
  {
    title: 'Business Websites',
    desc: 'Websites designed to communicate value, improve credibility, and support growth.',
  },
  {
    title: 'Digital Systems',
    desc: 'Automation, integrations, reporting tools, and internal systems that improve operations.',
  },
  {
    title: 'Product Concepts',
    desc: 'Turning ideas into structured, practical, and buildable digital products.',
  },
];

export const SERVICES_CORE = [
  {
    icon: 'chart',
    title: 'Business Strategy & Consulting',
    text: 'We help you make better technology decisions by first understanding your business, goals, challenges, and growth opportunities.',
    goodFor: [
      'Business owners planning digital growth',
      'Companies unsure what to build next',
      'Teams with disconnected tools or unclear systems',
      'Founders who need strategic direction before development',
    ],
    outcomes: [
      'Business and technology clarity',
      'Opportunity mapping',
      'Digital roadmap',
      'Solution direction',
      'Better decision-making before investment',
    ],
  },
  {
    icon: 'layers',
    title: 'Product & Service Conceptualization',
    text: 'We turn ideas, problems, and opportunities into clear product, service, platform, or system concepts.',
    goodFor: [
      'Startup ideas',
      'New digital products',
      'Internal business tools',
      'SaaS concepts',
      'Service redesign',
      'MVP planning',
    ],
    outcomes: [
      'Product concept',
      'Feature structure',
      'User journey direction',
      'MVP scope',
      'Functional roadmap',
      'Build-ready clarity',
    ],
  },
  {
    icon: 'code',
    title: 'Web Application Development',
    text: 'We build custom web applications, portals, dashboards, SaaS platforms, and workflow systems designed around real business needs.',
    goodFor: [
      'Business portals',
      'SaaS products',
      'Admin dashboards',
      'Customer portals',
      'Internal workflow tools',
      'Booking and management systems',
    ],
    outcomes: [
      'Custom web application',
      'Admin panel',
      'User management',
      'Dashboard and reporting',
      'Workflow automation',
      'Scalable architecture',
    ],
  },
  {
    icon: 'mobile',
    title: 'Mobile App Development',
    text: 'We create mobile apps that are built around users, business goals, and practical real-world use.',
    goodFor: [
      'Customer-facing apps',
      'Team or operations apps',
      'Booking apps',
      'Service apps',
      'Marketplace ideas',
      'MVP mobile products',
    ],
    outcomes: [
      'Mobile app concept',
      'UI/UX direction',
      'App development',
      'API integration',
      'Testing and deployment',
      'Ongoing improvement plan',
    ],
  },
  {
    icon: 'globe',
    title: 'Website Design & Development',
    text: 'We build websites that communicate clearly, represent your value, and support business growth.',
    goodFor: [
      'Company websites',
      'Brand revamps',
      'Service business websites',
      'Startup websites',
      'Product websites',
      'Conversion-focused landing pages',
    ],
    outcomes: [
      'Website strategy',
      'Content structure',
      'UI direction',
      'Responsive development',
      'Performance-focused build',
      'Launch-ready website',
    ],
  },
];

export const SERVICES_SECONDARY = [
  {
    icon: 'palette',
    title: 'UI/UX Design',
    text: 'User flows, interfaces, wireframes, and experiences designed for clarity and ease of use.',
  },
  {
    icon: 'cart',
    title: 'eCommerce Development',
    text: 'Online stores and commerce experiences built to communicate trust, simplify buying, and support growth.',
  },
  {
    icon: 'brand',
    title: 'Branding & Identity',
    text: 'Visual identity, brand direction, and digital brand systems that help businesses present themselves with confidence.',
  },
  {
    icon: 'sparkle',
    title: 'AI Chatbot & Integration',
    text: 'Practical AI integrations and chatbot experiences that improve guidance, support, search, or customer interaction.',
  },
  {
    icon: 'zap',
    title: 'Business Automation',
    text: 'Automation ideas and systems that reduce manual work and improve operational efficiency.',
  },
  {
    icon: 'wrench',
    title: 'Maintenance & Support',
    text: 'Ongoing support to keep websites, applications, and systems stable, updated, and reliable.',
  },
  {
    icon: 'cloud',
    title: 'Hosting & Server Management',
    text: 'Hosting, deployment, and server support for stable and secure digital delivery.',
  },
  {
    icon: 'chart',
    title: 'Data Dashboards & Reporting',
    text: 'Dashboards and reporting tools that help businesses understand activity, performance, and decision points.',
  },
];

export const SERVICES_BUILD_ITEMS = [
  {
    icon: 'layers',
    title: 'Custom SaaS Products',
    text: 'Digital platforms designed to serve users, manage workflows, and grow as products.',
  },
  {
    icon: 'squares',
    title: 'Business Portals',
    text: 'Customer, partner, team, or admin portals that centralize important business activity.',
  },
  {
    icon: 'refresh',
    title: 'Digital Transformation Projects',
    text: 'Technology-led improvements that help businesses modernize operations, service delivery, or customer experience.',
  },
  {
    icon: 'brand',
    title: 'Brand + Website Revamps',
    text: 'Sharper positioning, clearer structure, and modern websites that better reflect business value.',
  },
  {
    icon: 'mobile',
    title: 'Mobile Apps',
    text: 'Apps designed for customers, teams, operations, booking, service delivery, or product experiences.',
  },
  {
    icon: 'globe',
    title: 'Company Websites',
    text: 'Professional websites that build trust, explain value, and support enquiries or sales.',
  },
  {
    icon: 'clipboard',
    title: 'Internal Workflow Tools',
    text: 'Custom tools that reduce manual work, organize processes, and improve team efficiency.',
  },
  {
    icon: 'calendar',
    title: 'Booking Platforms',
    text: 'Systems for appointments, rentals, travel, services, rooms, seats, events, or resource management.',
  },
  {
    icon: 'rocket',
    title: 'MVPs for Founders',
    text: 'Focused first versions of digital products that help founders test, launch, and learn.',
  },
  {
    icon: 'sparkle',
    title: 'AI-Enabled Tools & Chatbots',
    text: 'Practical AI layers that improve guidance, support, recommendations, search, or internal workflows.',
  },
  {
    icon: 'cart',
    title: 'eCommerce Stores',
    text: 'Online commerce experiences designed for usability, trust, and growth.',
  },
  {
    icon: 'zap',
    title: 'Automation Systems',
    text: 'Smart process improvements that reduce repetitive work and improve consistency.',
  },
];

export const SERVICES_ENGAGEMENT = [
  {
    title: 'Custom Consulting + Development',
    text: 'For businesses that need a deeper, business-specific digital solution.',
    bestFor:
      'SaaS platforms, business portals, workflow systems, digital transformation projects, and complex web or mobile applications.',
  },
  {
    title: 'Fixed-Scope Projects',
    text: 'For clearly defined projects with specific deliverables, timelines, and outcomes.',
    bestFor:
      'Websites, app builds, eCommerce projects, dashboards, landing pages, and defined platform modules.',
  },
  {
    title: 'Strategy & Audit Sessions',
    text: 'For businesses that need clarity before investing in development.',
    bestFor: 'Digital direction, product planning, technology audits, MVP scoping, and roadmap creation.',
  },
  {
    title: 'Selective Growth Support',
    text: 'For clients who need continued improvement, support, optimization, or technical guidance after launch.',
    bestFor:
      'Website care, product iteration, UX improvement, automation enhancements, and ongoing technical support.',
  },
];

export const SERVICES_GOOD_FIT = [
  'SMBs ready to improve or scale',
  'Startups building new products',
  'Family businesses modernizing operations',
  'Service companies improving customer experience',
  'eCommerce businesses planning better digital systems',
  'Founders who need clarity before building',
  'Growing businesses with disconnected tools or outdated systems',
];

export const SERVICES_NOT_FIT = [
  'Projects with no clarity and no realistic budget',
  'Rushed work with unrealistic timelines',
  'Development without strategy',
  'Low-margin outsourcing work',
  'Maintenance-only work for poor-quality systems',
];

export const SERVICES_GROWTH_PREVIEW = [
  { title: 'Assess', text: 'Understand the business and opportunity.' },
  { title: 'Blueprint', text: 'Plan the right solution.' },
  { title: 'Create', text: 'Design and build with purpose.' },
  { title: 'Deploy', text: 'Launch carefully.' },
  { title: 'Evaluate', text: 'Review real-world performance.' },
  { title: 'Fix', text: 'Improve what needs attention.' },
  { title: 'Grow', text: 'Scale value over time.' },
];

export const PAGE_HEROES = {
  services: {
    eyebrow: 'What We Do',
    title: 'Strategy-led digital products, platforms, and systems.',
    lead: 'DSYNZ helps growing businesses turn ideas, challenges, and opportunities into purposeful technology. We combine business clarity, product thinking, design, and development to create solutions that support real growth.',
  },
  work: {
    eyebrow: 'Work',
    title: 'Solutions shaped around real business problems.',
    lead: 'Our work spans websites, platforms, portals, business systems, product concepts, and digital solutions created to help businesses grow with clarity, confidence, and purpose.',
  },
  process: {
    eyebrow: 'How We Work',
    title: 'Building with clarity, improving for growth',
    lead: 'Every successful digital solution starts before design and development. At DSYNZ, we first understand the business, define the right direction, and then create technology that is practical, scalable, and built for growth.',
  },
  about: {
    eyebrow: 'About DSYNZ',
    title: 'We design technology that helps businesses grow stronger.',
    lead: 'DSYNZ is a strategy-led technology partner for growing businesses. We help ambitious people and companies clarify ideas, design purposeful digital products, and build systems that create real business value.',
  },
  contact: {
    eyebrow: 'Contact DSYNZ',
    title: 'Start with clarity.',
    lead: 'Tell us what you are trying to build, fix, improve, or grow. We will help you understand the right next step before you invest in the wrong solution.',
  },
  careers: {
    eyebrow: 'Careers',
    title: 'Build purposeful digital solutions',
    lead: 'Join strategists, designers, and engineers who help growing businesses use technology with clarity and confidence.',
  },
  blog: {
    eyebrow: 'Insights',
    title: 'Practical thinking for business, technology, and growth.',
    lead: 'Thoughts, frameworks, and practical perspectives for ambitious businesses that want to use technology with clarity, purpose, and growth in mind.',
  },
};
