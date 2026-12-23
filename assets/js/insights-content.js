/**
 * DSYNZ — Insights / blog content (blog.html + blog/*.html)
 *
 * ── Blog submission format ──────────────────────────────────────────────────
 * Provide each blog as:
 *
 *   Blog {number} — {date}
 *
 *   1. Thumbnail  → insight listing card (e.g. assets/images/blogs/insight_001.webp)
 *      Hero image → full blog page (e.g. assets/images/blogs/blog_image_001.webp)
 *   2. Title
 *   3. Subheading → full blog page only
 *   4. TLDR       → description on the insights listing page
 *   5. Full blog  → paragraphs; full blog page only
 *   6. Categories → one or more of the 12 INSIGHT_CATEGORIES titles (shown as tags)
 *   7. Credits    → { name, url }[]; full blog page footer only (name linked)
 *
 * Insights listing is loaded live from the DSYNZ portal:
 *   GET https://portal.dsynz.com/api/public/blog
 * Static INSIGHT_BLOGS below is the fallback when the portal is unavailable.
 * ───────────────────────────────────────────────────────────────────────────
 */

/** Full blog page hero image path by blog number (001, 002, …). */
export function blogImagePath(number) {
  return `assets/images/blogs/blog_image_${String(number).padStart(3, '0')}.webp`;
}

/** Insights listing card thumbnail path by blog number (001, 002, …). */
export function insightThumbnailPath(number) {
  return `assets/images/blogs/insight_${String(number).padStart(3, '0')}.webp`;
}

export const INSIGHT_CATEGORIES = [
  {
    id: 'business-clarity',
    title: 'Business Clarity',
    text: 'How to think clearly before investing in digital solutions.',
    icon: 'eye',
    shortLabel: 'Clarity',
  },
  {
    id: 'technology-strategy',
    title: 'Technology Strategy',
    text: 'How growing businesses can make better technology decisions.',
    icon: 'chart',
    shortLabel: 'Strategy',
  },
  {
    id: 'digital-product-thinking',
    title: 'Digital Product Thinking',
    text: 'Ideas on SaaS, MVPs, platforms, apps, and product planning.',
    icon: 'layers',
    shortLabel: 'Products',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    text: 'Practical ways to use AI and automation without unnecessary complexity.',
    icon: 'sparkle',
    shortLabel: 'AI',
  },
  {
    id: 'websites-digital-presence',
    title: 'Websites & Digital Presence',
    text: 'How websites can communicate better, build trust, and support growth.',
    icon: 'globe',
    shortLabel: 'Websites',
  },
  {
    id: 'web-applications-platforms',
    title: 'Web Applications & Platforms',
    text: 'Building web apps and platforms that scale with the business.',
    icon: 'code',
    shortLabel: 'Web Apps',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps',
    text: 'Mobile product thinking for founders and growing teams.',
    icon: 'mobile',
    shortLabel: 'Mobile',
  },
  {
    id: 'business-systems-operations',
    title: 'Business Systems & Operations',
    text: 'Workflows, tools, and systems that support day-to-day operations.',
    icon: 'squares',
    shortLabel: 'Systems',
  },
  {
    id: 'ui-ux-user-experience',
    title: 'UI/UX & User Experience',
    text: 'Design decisions that improve clarity, trust, and usability.',
    icon: 'palette',
    shortLabel: 'UI/UX',
  },
  {
    id: 'growth-digital-transformation',
    title: 'Growth & Digital Transformation',
    text: 'How digital change supports long-term business growth.',
    icon: 'refresh',
    shortLabel: 'Growth',
  },
  {
    id: 'branding-communication-trust',
    title: 'Branding, Communication & Trust',
    text: 'How brands communicate value and build credibility online.',
    icon: 'brand',
    shortLabel: 'Brand',
  },
  {
    id: 'founder-startup-build',
    title: 'Founder & Startup Build',
    text: 'Practical guidance for founders building their first digital products.',
    icon: 'rocket',
    shortLabel: 'Founders',
  },
];

const CATEGORY_BY_ID = Object.fromEntries(
  INSIGHT_CATEGORIES.map((category) => [category.id, category])
);

const CATEGORY_BY_TITLE = Object.fromEntries(
  INSIGHT_CATEGORIES.map((category) => [category.title, category])
);

/** Resolve category IDs from IDs or display titles. */
export function resolveCategoryIds(categories = []) {
  return categories.map((entry) => {
    if (CATEGORY_BY_ID[entry]) return entry;
    return CATEGORY_BY_TITLE[entry]?.id || entry;
  });
}

export function getCategoryTitle(categoryId) {
  return CATEGORY_BY_ID[categoryId]?.title || categoryId;
}

/**
 * @typedef {Object} InsightBlogCredit
 * @property {string} name  Website or source name (linked in article footer)
 * @property {string} url
 *
 * @typedef {Object} InsightBlog
 * @property {number} number
 * @property {string} date          Display date (e.g. "Mar 4, 2026")
 * @property {string} dateIso       ISO date for <time datetime>
 * @property {string} image         Listing thumbnail path (assets/images/blogs/insight_…)
 * @property {string} slug          URL slug → blog/{slug}.html
 * @property {string} title
 * @property {string} subheading    Full blog page only
 * @property {string} tldr          Insights listing description
 * @property {string[]} body        Full blog paragraphs
 * @property {string[]} categories  Category IDs or titles
 * @property {InsightBlogCredit[]} credits
 */

/** @type {InsightBlog[]} */
export const INSIGHT_BLOGS = [
  {
    number: 1,
    date: '4 April, 2026',
    dateIso: '2026-04-04',
    image: insightThumbnailPath(1),
    slug: 'business-clarity-before-technology',
    title: 'Why business clarity should come before technology',
    subheading:
      'Before you build a website, app, platform, or automation system, you need to understand what the business really needs to improve.',
    tldr:
      'Many businesses rush into technology before they fully understand their real problem, business goal, users, or growth opportunity. This often leads to wasted money, unused systems, unclear websites, and digital products that do not create value. Business clarity helps companies decide what should be built, why it matters, who it is for, and how it will support long-term growth.',
    body: [],
    categories: [
      'Business Clarity',
      'Technology Strategy',
      'Growth & Digital Transformation',
    ],
    credits: [],
  },
  {
    number: 2,
    date: '19 April, 2026',
    dateIso: '2026-04-19',
    image: insightThumbnailPath(2),
    slug: 'ai-when-problem-is-clear',
    title: 'AI is useful only when the business problem is clear',
    subheading:
      'AI can improve support, search, workflows, and decision-making, but only when it is designed around a real business problem.',
    tldr:
      'AI is powerful, but it should not be added just because it feels modern. Businesses get better results from AI when they first define the problem, the users, the workflow, the data, and the expected outcome. Without clarity, AI becomes another layer of complexity. With clarity, it can simplify work, improve customer experience, reduce manual effort, and create real business value.',
    body: [],
    categories: ['AI & Automation', 'Technology Strategy', 'Business Systems & Operations'],
    credits: [
      {
        name: 'TechCrunch',
        url: 'https://techcrunch.com/2025/12/29/vcs-predict-strong-enterprise-ai-adoption-next-year-again/',
      },
      {
        name: 'TechRadar',
        url: 'https://www.techradar.com/pro/most-businesses-say-theyve-been-caught-out-by-unexpected-high-ai-bills',
      },
    ],
  },
  {
    number: 3,
    date: '8 May, 2026',
    dateIso: '2026-05-08',
    image: insightThumbnailPath(3),
    slug: 'mvp-test-value-not-features',
    title: 'An MVP should test value, not just features',
    subheading:
      'A good MVP is not a smaller version of your dream product. It is a focused way to learn whether your idea solves a real problem.',
    tldr:
      'Many founders and businesses treat an MVP as a basic version of the final product. That often leads to too many features, unclear priorities, delayed launches, and weak learning. A good MVP should test whether the product creates real value for a specific user. It should focus on the core problem, essential user journey, minimum useful features, and clear learning goals.',
    body: [],
    categories: ['Digital Product Thinking', 'Founder & Startup Build', 'Technology Strategy'],
    credits: [
      { name: 'The Lean Startup', url: 'https://theleanstartup.com/' },
      {
        name: 'Harvard Business Review',
        url: 'https://hbr.org/2013/05/why-the-lean-start-up-changes-everything',
      },
      {
        name: 'Y Combinator',
        url: 'https://www.ycombinator.com/library/6f-how-to-plan-an-mvp',
      },
    ],
  },
  {
    number: 4,
    date: '21 May, 2026',
    dateIso: '2026-05-21',
    image: insightThumbnailPath(4),
    slug: 'website-more-than-look-good',
    title: 'A website should do more than look good',
    subheading:
      'A strong website should communicate clearly, build trust, guide users, and support real business growth.',
    tldr:
      'A good-looking website is not always a good business website. A strong website should explain what the business does, who it helps, why it matters, and what visitors should do next. Design matters, but it must work together with clear messaging, structure, usability, performance, trust, and conversion. A website should not only represent the business. It should help the business grow.',
    body: [],
    categories: [
      'Websites & Digital Presence',
      'UI/UX & User Experience',
      'Branding, Communication & Trust',
    ],
    credits: [
      {
        name: 'Nielsen Norman Group',
        url: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
      },
      {
        name: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
      },
      {
        name: 'Google Search Central',
        url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
      },
      {
        name: 'Baymard Institute',
        url: 'https://baymard.com/research/checkout-usability',
      },
    ],
  },
  {
    number: 5,
    date: '4 June, 2026',
    dateIso: '2026-06-04',
    image: insightThumbnailPath(5),
    slug: 'when-does-your-business-need-a-mobile-app',
    title: 'When does your business actually need a mobile app?',
    subheading:
      'A mobile app makes sense only when it solves a real access, usage, workflow, or engagement problem.',
    tldr:
      'Not every business needs a mobile app. A mobile app becomes useful when users need frequent access, faster actions, notifications, offline functionality, location-based features, device integration, or a smoother workflow than a website can provide. Before building an app, businesses should ask whether the app will solve a real problem, improve user experience, support operations, or create long-term value.',
    body: [],
    categories: ['Mobile Apps', 'Technology Strategy', 'Business Systems & Operations'],
    credits: [
      {
        name: 'Apple Developer',
        url: 'https://developer.apple.com/design/human-interface-guidelines',
      },
      {
        name: 'Google Developers',
        url: 'https://web.dev/explore/progressive-web-apps',
      },
      {
        name: 'Android Developers',
        url: 'https://developer.android.com/docs/quality-guidelines',
      },
      {
        name: 'Nielsen Norman Group',
        url: 'https://www.nngroup.com/topic/mobile-and-tablet-design/',
      },
    ],
  },
  {
    number: 6,
    date: '20 June, 2026',
    dateIso: '2026-06-20',
    image: insightThumbnailPath(6),
    slug: 'internal-tools-growth-advantage-for-growing-businesses',
    title: 'Internal tools can be a growth advantage for growing businesses',
    subheading:
      'The systems your team uses internally can directly affect speed, clarity, control, customer experience, and long-term growth.',
    tldr:
      'Growth is not only about marketing, sales, or customer-facing technology. Many businesses grow stronger when they improve the internal tools their teams use every day. Custom portals, dashboards, workflow systems, approval tools, reporting views, and automation can reduce manual work, improve visibility, speed up decisions, and help the business scale with more control.',
    body: [],
    categories: [
      'Business Systems & Operations',
      'Web Applications & Platforms',
      'Growth & Digital Transformation',
    ],
    credits: [
      {
        name: 'McKinsey & Company',
        url: 'https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-case-for-digital-reinvention',
      },
      {
        name: 'Harvard Business Review',
        url: 'https://hbr.org/2019/03/why-so-many-high-profile-digital-transformations-fail',
      },
      {
        name: 'Atlassian',
        url: 'https://www.atlassian.com/work-management/workflow-automation',
      },
    ],
  },
];

/** Listing feed for blog.html — newest first. */
export const INSIGHT_FEATURED = [...INSIGHT_BLOGS].sort(
  (a, b) => new Date(b.dateIso) - new Date(a.dateIso)
);

/** @deprecated Use INSIGHT_BLOGS */
export const INSIGHT_ARTICLES = INSIGHT_BLOGS.map((blog) => ({
  slug: blog.slug,
  category: getCategoryTitle(resolveCategoryIds(blog.categories)[0]),
  topic: resolveCategoryIds(blog.categories)[0],
  title: blog.title,
  paragraphs: blog.body.slice(0, -1),
  closing: blog.body[blog.body.length - 1] || '',
}));

export const INSIGHT_POV_ITEMS = [
  'Business clarity before technology',
  'Strategy before execution',
  'Practical innovation over hype',
  'Simple solutions over unnecessary complexity',
  'Long-term value over short-term launch excitement',
  'Growth-focused systems over disconnected tools',
];
