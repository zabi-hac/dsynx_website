/**
 * DSYNZ — Work page content (projects.html)
 */

export const WORK_CATEGORIES = [
  {
    id: 'platforms',
    title: 'Custom Platforms',
    text: 'SaaS products, business portals, dashboards, and workflow systems built around specific business needs.',
    icon: 'layers',
  },
  {
    id: 'websites',
    title: 'Business Websites',
    text: 'Professional websites designed to communicate value, improve credibility, and support enquiries or sales.',
    icon: 'globe',
  },
  {
    id: 'brand-revamps',
    title: 'Brand + Website Revamps',
    text: 'Sharper positioning, clearer structure, and modern digital presence for growing businesses.',
    icon: 'brand',
  },
  {
    id: 'systems',
    title: 'Digital Systems',
    text: 'Automation, integrations, reporting tools, and internal systems that improve operations.',
    icon: 'zap',
  },
  {
    id: 'product-concepts',
    title: 'Product Concepts',
    text: 'Turning ideas into structured, practical, and buildable digital product directions.',
    icon: 'rocket',
  },
  {
    id: 'ecommerce',
    title: 'eCommerce',
    text: 'Online commerce experiences designed for usability, trust, and business growth.',
    icon: 'chart',
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    text: 'Mobile experiences built around users, business goals, and real-world use.',
    icon: 'mobile',
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    text: 'Practical AI layers, chatbots, and automation ideas that simplify work or improve customer interaction.',
    icon: 'sparkle',
  },
];

export const WORK_CASE_CARDS = [
{
    id: 'cic',
    projectType: 'Digital Communications + Brand Support',
    previewProjectType: 'Brand Support',
    title: 'Credit Institute of Canada — Est. 1928',
    challenge:
      'CIC needed consistent communication and branded visual support for programs, newsletters, events, conferences, and member engagement.',
    created:
      'DSYNZ manages CIC’s digital and social media communication, especially LinkedIn, along with newsletters, email communications, program logos, conference logos, brochures, and branded graphic assets.',
    value:
      'CIC gained a clearer and more consistent digital presence across social, email, member, and event communication channels.',
    services: [
      'Digital Communications',
      'Social Media Management',
      'Newsletter Communications',
      'Branding & Identity',
      'Graphic Design',
      'Event Communication',
    ],
    tags: ['brand-revamps'],
    visual: 'deep',
    screenshot: 'assets/images/work/cic_1.webp',
    screenshots: [
      { src: 'assets/images/work/cic_2.webp', alt: 'Credit Institute of Canada — social and digital communications' },
      { src: 'assets/images/work/cic_3.webp', alt: 'Credit Institute of Canada — newsletter and email communications' },
      { src: 'assets/images/work/cic_4.webp', alt: 'Credit Institute of Canada — program and conference branding' },
      { src: 'assets/images/work/cic_5.webp', alt: 'Credit Institute of Canada — branded graphic assets' },
    ],
  },
{
    id: 'nfc-events',
    projectType: 'Event Technology Platform',
    previewProjectType: 'Event Tech',
    title: 'NFC Events — Team building and event gamification platform',
    challenge:
      'The client needed a flexible system to manage corporate team-building events, games, teams, tasks, scoring, and leaderboards without depending on manual tracking or disconnected tools.',
    created:
      'A desktop app and web app that can run locally or on the cloud, with NFC wristband management for teams, task and game assignment, scoring, leaderboards, and event flow control.',
    value:
      'The platform helps event teams run interactive corporate games and team-building activities with better control, faster tracking, live scoring, and a more engaging participant experience.',
    services: [
      'Product & Service Conceptualization',
      'Web Application Development',
      'Desktop Application Development',
      'Event Technology',
      'NFC Integration',
    ],
    tags: ['platforms', 'systems'],
    visual: 'indigo',
    screenshot: 'assets/images/work/nfc_events_1.webp',
    screenshots: [
      { src: 'assets/images/work/nfc_events_2.webp', alt: 'NFC Events — NFC wristband and team management' },
      { src: 'assets/images/work/nfc_events_3.webp', alt: 'NFC Events — event dashboard' },
      { src: 'assets/images/work/nfc_events_4.webp', alt: 'NFC Events — task and game assignment' },
      { src: 'assets/images/work/nfc_events_5.webp', alt: 'NFC Events — team scoring' },
      { src: 'assets/images/work/nfc_events_6.webp', alt: 'NFC Events — leaderboards' },
      { src: 'assets/images/work/nfc_events_7.webp', alt: 'NFC Events — live event flow control' },
      { src: 'assets/images/work/nfc_events_8.webp', alt: 'NFC Events — event overview and reporting' },
    ],
  },
{
    id: 'carrierboy',
    projectType: 'Business Model + Digital Platform',
    previewProjectType: 'Business Model',
    title: 'CorierBoy — Courier franchise and delivery management platform',
    challenge:
      'CorierBoy needed a clear business model, market direction, franchise structure, and digital system to manage courier operations across users, staff, admin teams, and franchise partners.',
    created:
      'DSYNZ helped create the business plan, market study, franchise model, product concept, website, and mobile app ecosystem. The platform was designed to manage the full courier and delivery flow through one connected system.',
    value:
      'CorierBoy gained a structured business direction and a scalable digital platform concept built around franchise operations, delivery management, user experience, and long-term growth.',
    services: [
      'Business Strategy & Consulting',
      'Product & Service Conceptualization',
      'Market Study',
      'Franchise Model Planning',
      'Website Design & Development',
      'Mobile App Development',
    ],
    tags: ['platforms', 'mobile-apps', 'product-concepts'],
    visual: 'plum',
    screenshot: 'assets/images/work/corierboy_1.webp',
    screenshots: [
      {
        src: 'assets/images/work/corierboy_2.webp',
        alt: 'CorierBoy — franchise and delivery platform',
      },
      {
        src: 'assets/images/work/corierboy_3.webp',
        alt: 'CorierBoy — courier operations management',
      },
      {
        src: 'assets/images/work/corierboy_4.webp',
        alt: 'CorierBoy — website and mobile app ecosystem',
      },
    ],
  },
{
    id: 'elite-vms',
    projectType: 'Certification & Verification Management System',
    previewProjectType: 'Certification System',
    title: 'Elite VMS — Certificate issuance and verification platform',
    challenge:
      'Elite International needed a faster and more reliable way to issue, manage, and verify certificates for equipment inspections, operator training, and staff certifications.',
    created:
      'A web application that manages certificate issuance, records, certificate types, verification data, and QR-code based certificate validation for customers and prospects.',
    value:
      'Elite VMS helps reduce manual work, save time and resources, improve certificate management, and make certification verification easier through instant QR-code scanning.',
    services: [
      'Web Application Development',
      'Product & Service Conceptualization',
      'Business Process Automation',
      'QR Code Verification',
      'Dashboard & Reporting',
    ],
    tags: ['platforms', 'automation'],
    visual: 'indigo',
    screenshot: 'assets/images/work/elite_vms_1.webp',
    screenshots: [
      {
        src: 'assets/images/work/elite_vms_2.webp',
        alt: 'Elite VMS — certificate dashboard',
      },
      {
        src: 'assets/images/work/elite_vms_3.webp',
        alt: 'Elite VMS — certificate issuance and records',
      },
      {
        src: 'assets/images/work/elite_vms_4.webp',
        alt: 'Elite VMS — certificate types and verification',
      },
      {
        src: 'assets/images/work/elite_vms_5.webp',
        alt: 'Elite VMS — QR-code validation and reporting',
      },
    ],
  },
{
    id: 'biztripz',
    projectType: 'Custom SaaS Product',
    previewProjectType: 'SaaS Platform',
    title: 'BizTripz — Corporate travel management platform',
    challenge:
      'Corporate travel can become difficult to control when requests, approvals, traveller data, policies, and reporting are spread across manual or disconnected processes.',
    created:
      'A structured corporate travel management platform for trip requests, approval workflows, traveller profiles, booking coordination, policy visibility, and reporting.',
    value:
      'The platform helps businesses manage employee travel with better clarity, control, visibility, and operational efficiency.',
    services: [
      'Web Application Development',
      'Product & Service Conceptualization',
      'Business Strategy & Consulting',
    ],
    tags: ['platforms', 'product-concepts'],
    visual: 'violet',
    screenshot: 'assets/images/work/biztripz_1.webp',
    screenshots: [
      {
        src: 'assets/images/work/biztripz_2.webp',
        alt: 'BizTripz — trip management interface',
      },
      {
        src: 'assets/images/work/biztripz_3.webp',
        alt: 'BizTripz — approvals and compliance workflow',
      },
      {
        src: 'assets/images/work/biztripz_4.webp',
        alt: 'BizTripz — reporting and analytics',
      },
    ],
  },
{
    id: 'learnomanage',
    projectType: 'Internal LMS Deployment Platform',
    previewProjectType: 'Learning Platform',
    title: 'LearnoManage — Client-specific LMS deployment tool',
    challenge:
      'The client needed a reusable web-based LMS that could be configured and deployed for different talent development programmes based on each client\'s requirements.',
    created:
      'A custom LMS with programme setup, modules, assessments, quizzes, session attendance, coaching, feedback, progress tracking, IDP journeys, capstone projects, portfolios, and reporting views.',
    value:
      'LearnoManage helps the company deliver structured, client-specific learning programmes while managing learners, tracking progress, and measuring development from one platform.',
    services: [
      'Product & Service Conceptualization',
      'Web Application Development',
      'UI/UX Design',
      'Learning Management System',
      'Assessment & Reporting',
    ],
    tags: ['platforms', 'product-concepts'],
    visual: 'violet',
    screenshot: 'assets/images/work/learnomanage_1.webp',
    screenshots: [
      { src: 'assets/images/work/learnomanage_2.webp', alt: 'LearnoManage — programme setup' },
      { src: 'assets/images/work/learnomanage_3.webp', alt: 'LearnoManage — learner dashboard' },
      { src: 'assets/images/work/learnomanage_4.webp', alt: 'LearnoManage — progress tracking' },
      { src: 'assets/images/work/learnomanage_5.webp', alt: 'LearnoManage — assessments and modules' },
      { src: 'assets/images/work/learnomanage_6.webp', alt: 'LearnoManage — admin and reporting' },
    ],
  },
{
    id: 'travexl',
    projectType: 'Travel SaaS Platform',
    previewProjectType: 'Travel Ops',
    title: 'Travexl — Website and booking platform for travel companies',
    challenge:
      'Travel companies need an easier way to create their own booking websites, manage travel services, and sell products online without building everything from scratch.',
    created:
      'A web and mobile SaaS platform that lets travel companies build their own travel website, add services and products, manage pages through a CMS, control inventory, and allow users to select and book travel services.',
    value:
      'Travexl gives travel companies a scalable digital storefront and backend system to manage services, bookings, content, and operations from one platform.',
    services: [
      'Product & Service Conceptualization',
      'Web Application Development',
      'Mobile App Development',
      'Business Strategy & Consulting',
    ],
    tags: ['platforms', 'product-concepts', 'mobile-apps'],
    visual: 'plum',
    screenshot: 'assets/images/work/travexl_1.webp',
    screenshots: [
      { src: 'assets/images/work/travexl_2.webp', alt: 'Travexl — travel company website builder' },
      { src: 'assets/images/work/travexl_3.webp', alt: 'Travexl — service and product management' },
      { src: 'assets/images/work/travexl_4.webp', alt: 'Travexl — booking and CMS dashboard' },
      { src: 'assets/images/work/travexl_5.webp', alt: 'Travexl — inventory and operations overview' },
    ],
  },
];

/**
 * Per work card: set `screenshot` (cover image) and add more paths/objects to `screenshots[]`.
 * Images live under assets/images/work/ as workname_1.webp, workname_2.webp, etc.
 */

export const WORK_FORMAT_CARDS = [
  {
    title: 'Challenge',
    text: 'What was unclear, inefficient, outdated, disconnected, or limiting growth?',
    icon: 'eye',
  },
  {
    title: 'Solution',
    text: 'What did we design, build, improve, or conceptualize to solve the problem?',
    icon: 'wrench',
  },
  {
    title: 'Value',
    text: 'How did the solution support clarity, usability, operations, credibility, revenue, or growth?',
    icon: 'chart',
  },
];

export const WORK_PROOF_CARDS = [
  {
    title: '15+ years',
    text: 'Designing and delivering digital solutions since 2011.',
  },
  {
    title: 'Strategy-led',
    text: 'We understand the business before we build the solution.',
  },
  {
    title: 'Purposeful',
    text: 'Every project should solve a real problem or create real value.',
  },
  {
    title: 'Growth-focused',
    text: 'We build for long-term usefulness, not only launch day.',
  },
];

export const WORK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'platforms', label: 'Platforms' },
  { id: 'websites', label: 'Websites' },
  { id: 'mobile-apps', label: 'Mobile Apps' },
  { id: 'brand-revamps', label: 'Brand Revamps' },
  { id: 'automation', label: 'Automation' },
  { id: 'ai', label: 'AI' },
  { id: 'ecommerce', label: 'eCommerce' },
  { id: 'product-concepts', label: 'Product Concepts' },
];

export const WORK_DIFFERENCE_CARDS = [
  {
    title: 'No development without strategy',
    text: 'We understand the business before we decide what should be built.',
  },
  {
    title: 'No apps without purpose',
    text: 'A digital product should be useful, usable, and valuable.',
  },
  {
    title: 'No confusing tech process',
    text: 'Clients should feel clear, supported, and respected throughout the journey.',
  },
  {
    title: 'No complexity without purpose',
    text: 'Simple, scalable, useful solutions are better than overloaded systems.',
  },
  {
    title: 'No launch without learning',
    text: 'The work does not end at launch. We evaluate, fix, and grow.',
  },
];

export const WORK_GROWTH_LOOP =
  'Assess → Blueprint → Create → Deploy → Evaluate → Fix → Grow';
