/**
 * DSYNZ Reusable UI Components
 * Injects shared navigation, footer, CTA, newsletter, and contact form blocks.
 */

import { BRAND, BRAND_ASSETS, BRAND_SOCIAL, BRAND_SOCIAL_ICONS, HOME_SERVICES } from './brand.js';

const PORTAL_LOGIN_URL = 'https://portal.dsynz.com/';

function siteAssetPath(href) {
  if (!href || /^(https?:|mailto:|tel:|#)/i.test(href)) return href;
  const inBlog = /\/blog\//i.test((window.location.pathname || '').replace(/\\/g, '/'));
  if (!inBlog || href.startsWith('../')) return href;
  return `../${href}`;
}

const SITE = {
  name: BRAND.name,
  tagline: BRAND.tagline,
  descriptor: BRAND.descriptor,
  email: BRAND.email,
  phones: BRAND.phones,
  phone: BRAND.phone,
  baseUrl: BRAND.baseUrl,
};

const NAV_LINKS = [
  { href: 'index.html', label: 'Home' },
  { href: 'services.html', label: 'What We Do' },
  { href: 'process.html', label: 'How We Work' },
  { href: 'projects.html', label: 'Work' },
  { href: 'about.html', label: 'About' },
  { href: 'blog.html', label: 'Insights' },
];

const SERVICES = [
  { icon: 'code', title: 'Custom Software', desc: 'Tailored systems built for scale, security, and long-term growth.' },
  { icon: 'globe', title: 'Web Applications', desc: 'High-performance web platforms with exceptional UX.' },
  { icon: 'mobile', title: 'Mobile Apps', desc: 'Native and cross-platform experiences users love.' },
  { icon: 'palette', title: 'UI/UX Design', desc: 'Interfaces that convert clarity into competitive advantage.' },
  { icon: 'sparkle', title: 'AI Solutions', desc: 'Intelligent automation and decision systems that deliver ROI.' },
  { icon: 'cloud', title: 'Cloud Solutions', desc: 'Resilient infrastructure designed for modern workloads.' },
  { icon: 'layers', title: 'SaaS Development', desc: 'Subscription products engineered for retention and scale.' },
  { icon: 'zap', title: 'Automation', desc: 'Workflow systems that eliminate friction across operations.' },
  { icon: 'chart', title: 'Growth Technology', desc: 'Data-driven tools that accelerate revenue and efficiency.' },
  { icon: 'refresh', title: 'Digital Transformation', desc: 'End-to-end modernization with measurable outcomes.' },
  { icon: 'brand', title: 'Branding & Identity', desc: 'Digital brands that signal trust and category leadership.' },
  { icon: 'search', title: 'SEO & Marketing', desc: 'Discoverability strategies aligned with business goals.' },
];

const ICONS = {
  code: '<path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/>',
  globe: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 9h16.8"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.6 15h16.8"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.6 2.4 4.2 5.7 4.2 9s-1.6 6.6-4.2 9c-2.6-2.4-4.2-5.7-4.2-9s1.6-6.6 4.2-9z"/>',
  mobile: '<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"/>',
  palette:
    '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 01-1.125-1.125v-3.75zM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-8.25zM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 01-1.125-1.125v-2.25z"/>',
  sparkle: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"/>',
  cloud: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"/>',
  layers: '<path stroke-linecap="round" stroke-linejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"/>',
  zap: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/>',
  chart: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"/>',
  refresh: '<path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"/>',
  brand: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"/>',
  search: '<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>',
  rocket: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>',
  wrench: '<path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.016-.071 2.127-.704 2.988z"/>',
  'arrow-up': '<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"/>',
  clipboard: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c1.07.013 2.008.714 2.007 1.916a48.422 48.422 0 01-1.122.08m-5.801 0c-.98.02-1.976.925-1.976 2.192v9.75A2.25 2.25 0 007.5 21h3.75m0-16.5h-3.75m9.75 0H21m-9.75 0v16.5m0-16.5v-3A2.25 2.25 0 0018 2.25h-3.75"/>',
  eye: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
  'link-slash':
    '<path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"/>',
  squares:
    '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"/>',
  cart: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/>',
  calendar:
    '<path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/>',
};

function svgIcon(name, className = 'h-6 w-6') {
  const path = ICONS[name] || ICONS.code;
  return `<svg class="${className}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${path}</svg>`;
}

function isActive(href) {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path === href || (path === '' && href === 'index.html');
}

export function renderLogo(link = true) {
  const inner = `
    <span class="site-logo-wrap">
      <img
        src="${BRAND_ASSETS.logoDark}"
        alt=""
        class="site-logo h-8 w-auto max-w-[9.5rem] object-contain object-left dark:block hidden"
        width="152"
        height="32"
        decoding="async"
      />
      <img
        src="${BRAND_ASSETS.logoLight}"
        alt=""
        class="site-logo h-8 w-auto max-w-[9.5rem] object-contain object-left block dark:hidden"
        width="152"
        height="32"
        decoding="async"
      />
      <span class="sr-only">DSYNZ</span>
    </span>
  `;
  if (!link) return `<div class="flex items-center">${inner}</div>`;
  return `<a href="index.html" class="site-logo-link group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm" aria-label="DSYNZ Home">${inner}</a>`;
}

export function renderNavbar() {
  const links = NAV_LINKS.map((l) => {
    const href = siteAssetPath(l.href);
    return `<a href="${href}" class="nav-link text-sm font-medium transition-colors ${isActive(l.href) ? 'text-brand' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'}" ${isActive(l.href) ? 'aria-current="page"' : ''}>${l.label}</a>`;
  }).join('');

  const mobileLinks = NAV_LINKS.map((l) => {
    const href = siteAssetPath(l.href);
    return `<a href="${href}" class="block rounded-lg px-4 py-3 text-base font-medium ${isActive(l.href) ? 'bg-brand/10 text-brand' : 'text-[var(--color-text)] hover:bg-brand/5'}" ${isActive(l.href) ? 'aria-current="page"' : ''}>${l.label}</a>`;
  }).join('');

  const contactHref = siteAssetPath('contact.html');

  return `
    <header id="site-header" class="site-header fixed top-0 left-0 right-0 z-[60] transition-all duration-500" role="banner">
      <nav class="nav-glass container-wide flex min-h-[var(--nav-height)] items-center justify-between gap-4 py-3 lg:gap-8 lg:py-0" aria-label="Primary navigation">
        <div class="flex items-center gap-3">
          <span class="nav-mark hidden lg:block" aria-hidden="true"></span>
          ${renderLogo()}
        </div>
        <div class="hidden items-center gap-9 lg:flex">${links}<a href="${PORTAL_LOGIN_URL}" class="nav-link text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]">Login</a></div>
        <div class="flex items-center gap-3">
          <button type="button" id="theme-toggle" class="btn-ghost !px-3 !py-2" aria-label="Toggle dark mode">
            <svg class="h-5 w-5 hidden dark:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/></svg>
            <svg class="h-5 w-5 block dark:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"/></svg>
          </button>
          <a href="${contactHref}" class="btn-primary btn-magnetic hidden !py-2.5 !text-xs sm:inline-flex" data-magnetic>Contact</a>
          <button type="button" id="mobile-menu-btn" class="btn-ghost !p-2 lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="M3.75 9h16.5m-16.5 6.75h16.5"/></svg>
          </button>
        </div>
      </nav>
      <div id="mobile-menu" class="nav-glass hidden border-t border-[var(--color-border)] lg:hidden" aria-hidden="true">
        <div class="container-wide space-y-1 py-4">${mobileLinks}
          <a href="${PORTAL_LOGIN_URL}" class="block rounded-lg px-4 py-3 text-base font-medium text-[var(--color-text)] hover:bg-brand/5">Login</a>
          <a href="${contactHref}" class="btn-primary mt-4 w-full">Contact</a>
        </div>
      </div>
    </header>
  `;
}

export function renderFooter() {
  const year = new Date().getFullYear();
  const serviceLinks = HOME_SERVICES.map(
    (s) => `<li><a href="services.html" class="text-sm text-[var(--color-text-muted)] transition-colors hover:text-brand">${s.title}</a></li>`
  ).join('');

  return `
    <footer class="border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)]" role="contentinfo">
      <div class="container-wide section-padding !pb-12">
        <div class="grid gap-12 lg:grid-cols-12">
          <div class="lg:col-span-4">
            ${renderLogo(false)}
            <p class="mt-4 max-w-sm text-sm text-muted">${SITE.descriptor}</p>
            <p class="mt-2 font-display text-lg text-brand">${SITE.tagline}</p>
            ${renderNewsletter({ variant: 'footer', compact: true })}
          </div>
          <div class="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:col-start-6 lg:grid-cols-3">
            <div>
              <h3 class="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">Company</h3>
              <ul class="mt-4 space-y-3">
                <li><a href="about.html" class="text-sm text-muted hover:text-brand">About</a></li>
                <li><a href="services.html" class="text-sm text-muted hover:text-brand">What We Do</a></li>
                <li><a href="process.html" class="text-sm text-muted hover:text-brand">How We Work</a></li>
                <li><a href="projects.html" class="text-sm text-muted hover:text-brand">Work</a></li>
                <li><a href="careers.html" class="text-sm text-muted hover:text-brand">Careers</a></li>
                <li><a href="blog.html" class="text-sm text-muted hover:text-brand">Insights</a></li>
                <li><a href="contact.html" class="text-sm text-muted hover:text-brand">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 class="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">Services</h3>
              <ul class="mt-4 space-y-3">${serviceLinks}</ul>
            </div>
            <div>
              <h3 class="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">Connect</h3>
              <ul class="mt-4 space-y-3">
                <li><a href="mailto:${SITE.email}" class="text-sm text-muted hover:text-brand">${SITE.email}</a></li>
                ${SITE.phones
                  .map(
                    (p) =>
                      `<li><a href="tel:${p.tel}" class="text-sm text-muted hover:text-brand">${p.display}</a></li>`
                  )
                  .join('')}
              </ul>
              <div class="mt-6 flex flex-wrap gap-3" role="list" aria-label="Social media">
                ${BRAND_SOCIAL.map((item) => {
                  const icon = BRAND_SOCIAL_ICONS[item.key] || '';
                  return `<a href="${item.href}" role="listitem" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-muted transition-colors hover:border-brand hover:text-brand [&_svg]:h-[1.125rem] [&_svg]:w-[1.125rem]" target="_blank" rel="noopener noreferrer" aria-label="${item.label}">${icon}</a>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="mt-16 flex flex-col gap-4 border-t border-[var(--color-border)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs text-muted">&copy; ${year} DSYNZ. All rights reserved.</p>
          <div class="flex flex-wrap gap-6 text-xs text-muted">
            <a href="#" class="hover:text-brand">Privacy Policy</a>
            <a href="#" class="hover:text-brand">Terms of Service</a>
            <a href="sitemap.xml" class="hover:text-brand">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function renderCTA({
  title = 'Ready to build something purposeful?',
  subtitle = 'Whether you are improving an existing business, launching a new product, or rethinking your digital systems, DSYNZ can help you start with clarity and build for growth.',
  primaryHref = 'contact.html',
  primaryLabel = 'Start with Clarity',
  secondaryHref = BRAND.whatsappTalkUrl,
  secondaryLabel = 'Talk to DSYNZ',
} = {}) {
  const secondaryExternal =
    /^https?:\/\//i.test(secondaryHref) ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `
    <section class="section-padding" aria-labelledby="cta-heading" data-section>
      <div class="section-glow" aria-hidden="true"></div>
      <div class="container-narrow relative z-10">
        <div class="cta-premium reveal" data-reveal>
          <div class="hero-mesh hero-mesh-animated" aria-hidden="true"></div>
          <div class="section-grid-overlay rounded-[2rem]" aria-hidden="true"></div>
          <div class="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div class="lg:col-span-8">
              <p class="eyebrow">Partner with DSYNZ</p>
              <h2 id="cta-heading" class="heading-section mt-4 text-balance text-[var(--color-text)]">${title}</h2>
              <p class="mt-5 max-w-xl text-lead text-muted">${subtitle}</p>
            </div>
            <div class="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <a href="${primaryHref}" class="btn-primary btn-magnetic">${primaryLabel}</a>
              <a href="${secondaryHref}" class="btn-secondary btn-magnetic"${secondaryExternal}>${secondaryLabel}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderNewsletter({
  compact = false,
  formId,
  fieldPrefix,
  variant = compact ? 'footer' : 'standalone',
} = {}) {
  const id = formId ?? (compact ? 'footer-newsletter' : 'newsletter-form');
  const prefix = fieldPrefix ?? (compact ? 'footer-subscribe' : 'newsletter-subscribe');
  const nameId = `${prefix}-name`;
  const waId = `${prefix}-whatsapp`;
  const emailId = `${prefix}-email`;
  const layoutClass =
    variant === 'footer'
      ? 'mt-6 max-w-sm'
      : variant === 'section'
        ? 'mx-auto max-w-md insight-newsletter-form mt-8'
        : 'mx-auto max-w-md';
  const showIntro = variant === 'standalone';
  return `
    <form id="${id}" class="newsletter-form insight-subscribe-form ${layoutClass}" novalidate aria-label="Insights subscription">
      ${showIntro ? '<p class="eyebrow mb-2">Stay ahead</p>' : ''}
      ${showIntro ? '<h3 class="text-lg font-semibold text-[var(--color-text)]">Insights for growth leaders</h3><p class="mt-2 text-sm text-muted">Strategy, technology, and design — delivered monthly.</p>' : ''}
      <div class="${showIntro ? 'mt-4' : 'mt-0'} flex flex-col gap-2">
        <label for="${nameId}" class="sr-only">Name (optional)</label>
        <input type="text" id="${nameId}" name="name" autocomplete="name" placeholder="Name (optional)" class="input-field w-full" />
        <label for="${waId}" class="sr-only">WhatsApp</label>
        <input type="tel" id="${waId}" name="whatsapp" autocomplete="tel" placeholder="WhatsApp number" class="input-field w-full" />
        <label for="${emailId}" class="sr-only">Email</label>
        <input type="email" id="${emailId}" name="email" autocomplete="email" placeholder="Email" class="input-field w-full" aria-describedby="${id}-status" />
        <button type="submit" class="btn-primary w-full ${compact ? '!px-4' : ''}">Subscribe</button>
      </div>
      <p id="${id}-status" class="mt-2 text-xs text-muted" role="status" aria-live="polite"></p>
    </form>
  `;
}

export function renderContactForm({ showTitle = true } = {}) {
  return `
    <form id="contact-form" class="space-y-6" novalidate aria-label="Contact form">
      ${showTitle ? '<div><p class="eyebrow">Contact</p><h2 class="heading-section mt-2 text-[var(--color-text)]">Start your next chapter</h2></div>' : ''}
      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <label for="first-name" class="label-field">First name</label>
          <input type="text" id="first-name" name="firstName" required autocomplete="given-name" class="input-field" />
        </div>
        <div>
          <label for="last-name" class="label-field">Last name</label>
          <input type="text" id="last-name" name="lastName" required autocomplete="family-name" class="input-field" />
        </div>
      </div>
      <div>
        <label for="email" class="label-field">Work email</label>
        <input type="email" id="email" name="email" required autocomplete="email" class="input-field" />
      </div>
      <div>
        <label for="company" class="label-field">Company</label>
        <input type="text" id="company" name="company" autocomplete="organization" class="input-field" />
      </div>
      <div>
        <label for="service" class="label-field">How can we help?</label>
        <select id="service" name="service" class="input-field">
          <option value="">Select a service</option>
          ${SERVICES.map((s) => `<option value="${s.title}">${s.title}</option>`).join('')}
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label for="message" class="label-field">Project details</label>
        <textarea id="message" name="message" rows="5" required class="input-field resize-y" placeholder="Tell us about your goals, timeline, and challenges."></textarea>
      </div>
      <button type="submit" class="btn-primary w-full sm:w-auto">Send message</button>
      <p id="contact-form-status" class="text-sm text-muted" role="status" aria-live="polite"></p>
    </form>
  `;
}

export function renderServiceCard(service, index = 0) {
  return `
    <article class="service-card" data-stagger="${index}" role="listitem">
      <div class="service-card-body">
        <div class="service-icon">${svgIcon(service.icon, 'h-5 w-5')}</div>
        <h3 class="service-card-title">${service.title}</h3>
        <p class="service-card-desc">${service.desc}</p>
      </div>
      <a href="services.html" class="service-card-link">
        Explore capabilities
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
      </a>
    </article>
  `;
}

const CASE_STUDIES = [
  {
    slug: 'platforms',
    industry: 'Platforms',
    title: 'Custom Platforms',
    desc: 'SaaS products, portals, dashboards, and workflow systems built around business needs.',
    featured: true,
    span: 8,
  },
  {
    slug: 'websites',
    industry: 'Websites',
    title: 'Business Websites',
    desc: 'Websites designed to communicate value, improve credibility, and support growth.',
    featured: false,
    span: 4,
  },
  {
    slug: 'systems',
    industry: 'Systems',
    title: 'Digital Systems',
    desc: 'Automation, integrations, reporting tools, and internal systems that improve operations.',
    featured: false,
    span: 4,
  },
];

const ENGAGEMENT_MODELS = [
  {
    name: 'Discovery Sprint',
    price: 'From $18k',
    desc: 'Two-week strategic immersion — opportunity map, technical audit, and prioritized roadmap.',
    features: ['Executive workshops', 'Architecture assessment', 'ROI modeling', 'Delivery blueprint'],
    featured: false,
  },
  {
    name: 'Strategic Partnership',
    price: 'Custom retainer',
    desc: 'Embedded senior team aligned to your product and engineering leadership — built for multi-year outcomes.',
    features: ['Dedicated squad', 'Quarterly strategy reviews', 'Continuous delivery', 'Executive reporting'],
    featured: true,
  },
  {
    name: 'Fixed Delivery',
    price: 'Scoped quote',
    desc: 'Defined scope, milestones, and acceptance criteria — ideal for platform builds and major releases.',
    features: ['Fixed timeline', 'Milestone billing', 'Quality gates', 'Knowledge transfer'],
    featured: false,
  },
];

const FAQ_ITEMS = [
  {
    q: 'How does DSYNZ differ from a typical development agency?',
    a: 'We lead with strategy and measurable business outcomes — not feature lists. Senior architects and designers stay on your account from discovery through scale, with full transparency at every phase.',
  },
  {
    q: 'What industries do you specialize in?',
    a: 'We partner with growth-stage and enterprise teams in fintech, healthcare, SaaS, logistics, and retail — wherever technology is a competitive moat, not a cost center.',
  },
  {
    q: 'How do engagements typically begin?',
    a: 'Most partnerships start with a Discovery Sprint or executive briefing. We align on goals, constraints, and success metrics before proposing a delivery model that fits your timeline and governance needs.',
  },
  {
    q: 'Do you work with in-house engineering teams?',
    a: 'Yes. We integrate with existing squads — augmenting capability, establishing standards, and transferring knowledge so your team owns the platform long-term.',
  },
  {
    q: 'How do you ensure security and compliance?',
    a: 'Security is embedded in architecture reviews, CI/CD, and delivery practices — including HIPAA, SOC 2-aligned workflows, and enterprise access controls where required.',
  },
];

const CLIENT_LOGOS = [
  'NOVAPAY', 'HELIX', 'AXIOM', 'MERIDIAN', 'VANTIS', 'ORBITAL', 'PRISM', 'NEXUS',
];

export function renderCaseStudyCard(project, index = 0) {
  const col = project.featured ? 'lg:col-span-8' : 'lg:col-span-4';
  const thumbAspect = project.featured ? 'aspect-[21/9]' : 'aspect-[16/11]';
  return `
    <article class="case-card ${col} group" data-stagger="${index}">
      <a href="projects.html" class="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-3xl">
        <div class="case-thumb ${thumbAspect}">
          <div class="case-thumb-bg" aria-hidden="true"></div>
          <div class="absolute inset-0 flex items-end p-6 md:p-8">
            <span class="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">${project.industry}</span>
          </div>
        </div>
        <div class="p-6 md:p-8">
          <h3 class="text-xl font-semibold tracking-tight text-[var(--color-text)] transition-colors group-hover:text-brand md:text-2xl">${project.title}</h3>
          <p class="mt-3 text-sm leading-relaxed text-muted">${project.desc}</p>
          <span class="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
            Learn more
            <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
          </span>
        </div>
      </a>
    </article>
  `;
}

export function renderEngagementCard(model, index = 0) {
  return `
    <article class="engagement-card ${model.featured ? 'is-featured' : ''}" data-stagger="${index}">
      <div>
        <p class="eyebrow">${model.featured ? 'Most selected' : 'Engagement'}</p>
        <h3 class="mt-4 text-2xl font-semibold tracking-tight text-[var(--color-text)]">${model.name}</h3>
        <p class="mt-2 font-display text-xl text-brand">${model.price}</p>
        <p class="mt-4 text-sm leading-relaxed text-muted">${model.desc}</p>
      </div>
      <ul class="mt-8 space-y-3 border-t border-[var(--color-border)] pt-8">
        ${model.features.map((f) => `<li class="flex items-start gap-3 text-sm text-muted"><svg class="mt-0.5 h-4 w-4 shrink-0 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"/></svg>${f}</li>`).join('')}
      </ul>
      <a href="contact.html" class="btn-secondary btn-magnetic mt-10 w-full">Discuss this model</a>
    </article>
  `;
}

export function renderFAQ() {
  return FAQ_ITEMS.map(
    (item, i) => `
    <div class="faq-item reveal" data-reveal data-faq-item>
      <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-panel-${i}" id="faq-trigger-${i}">
        <span>${item.q}</span>
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
      </button>
      <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-trigger-${i}">
        <div class="faq-panel-inner"><p>${item.a}</p></div>
      </div>
    </div>`
  ).join('');
}

export function renderLogoMarquee() {
  const items = [...CLIENT_LOGOS, ...CLIENT_LOGOS]
    .map((name) => `<span class="logo-item" aria-hidden="true">${name}</span>`)
    .join('');
  return `
    <div class="logo-marquee-wrap overflow-hidden border-y border-[var(--color-border)] py-10" aria-label="Organizations we partner with">
      <div class="logo-marquee">${items}</div>
    </div>
  `;
}

export { renderTestimonialsCarousel, renderTestimonialsSection } from './testimonials-carousel.js';

export function renderHeroVisual() {
  return `
    <div class="hero-visual perspective-1000" aria-hidden="true" data-hero-visual>
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-visual-inner">
        <div class="hero-grid-fine absolute inset-0"></div>
        <svg class="absolute inset-0 h-full w-full p-8" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="120" class="hero-line" stroke-dasharray="4 8" opacity="0.4"/>
          <circle cx="200" cy="200" r="80" class="hero-line" opacity="0.6"/>
          <path class="hero-line" d="M200 80 L200 320 M80 200 L320 200" opacity="0.25"/>
          <path class="hero-line" d="M130 130 L270 270 M270 130 L130 270" opacity="0.2"/>
          <circle cx="200" cy="120" r="6" fill="rgba(124,58,237,0.8)"/>
          <circle cx="280" cy="200" r="5" fill="rgba(159,103,255,0.7)"/>
          <circle cx="160" cy="260" r="5" fill="rgba(124,58,237,0.5)"/>
          <circle cx="200" cy="200" r="14" fill="rgba(124,58,237,0.25)" stroke="rgba(124,58,237,0.6)" stroke-width="1"/>
        </svg>
        <div class="absolute bottom-6 left-6 right-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/60 p-4 backdrop-blur-md">
          <div class="flex justify-between text-[10px] uppercase tracking-widest text-muted">
            <span>Systems</span><span class="text-brand">Operational</span>
          </div>
          <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--color-border)]">
            <div class="h-full w-[78%] rounded-full bg-gradient-to-r from-brand to-brand-light"></div>
          </div>
        </div>
      </div>
      <div class="hero-float-badge hero-float-badge-1">
        <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
        Strategy aligned
      </div>
      <div class="hero-float-badge hero-float-badge-2">
        <span class="font-display text-brand">120+</span> deliveries
      </div>
    </div>
  `;
}

export function renderPageLoader() {
  return `
    <div id="page-loader" class="page-loader" aria-hidden="true">
      <div class="loader-elite">
        <span class="font-display text-4xl tracking-tight text-brand">D</span>
        <div class="loader-elite-bar" aria-hidden="true"><span></span></div>
        <span class="text-[10px] font-semibold uppercase tracking-[0.35em] text-muted">DSYNZ</span>
      </div>
    </div>
    <div class="cursor-glow" id="cursor-glow" aria-hidden="true"></div>
    <div class="cursor-dot" id="cursor-dot" aria-hidden="true"></div>
  `;
}

export {
  SITE,
  SERVICES,
  svgIcon,
  NAV_LINKS,
  CASE_STUDIES,
  ENGAGEMENT_MODELS,
  FAQ_ITEMS,
  CLIENT_LOGOS,
};
