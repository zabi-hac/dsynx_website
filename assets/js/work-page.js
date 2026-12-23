/**
 * DSYNZ — Work page (projects.html)
 */
import { svgIcon } from './components.js';
import {
  WORK_CASE_CARDS,
  WORK_FORMAT_CARDS,
  WORK_PROOF_CARDS,
} from './work-content.js';
import { fetchPublishedWebsite } from './website-api.js';
import { MORE_WORK_MOSAIC } from './work-more-images.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderServiceTags(services) {
  return `<ul class="work-case-services">${services
    .map((s) => `<li>${escapeHtml(s)}</li>`)
    .join('')}</ul>`;
}

function getCaseImages(card) {
  const raw = [
    ...(card.screenshot ? [card.screenshot] : []),
    ...(Array.isArray(card.screenshots) ? card.screenshots.filter(Boolean) : []),
  ];

  return raw.map((item, index) => {
    if (typeof item === 'string') {
      return { src: item, alt: `${card.title} — screenshot ${index + 1}` };
    }
    return {
      src: item.src,
      alt: item.alt || `${card.title} — screenshot ${index + 1}`,
    };
  });
}

function renderCaseScreenshots(card) {
  const images = getCaseImages(card);

  if (images.length) {
    const countLabel = images.length === 1 ? 'View screenshot' : `View ${images.length} screenshots`;
    const slides =
      images.length >= 2
        ? `<span class="work-case-preview-frame" data-work-case-preview data-active-index="0"><span class="work-case-preview-track">${images
            .map(
              (img, i) =>
                `<span class="work-case-preview-slide"><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" class="work-case-screenshot-img" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async" /></span>`
            )
            .join('')}</span><span class="work-case-preview-dots" aria-hidden="true">${images
            .map((_, i) => `<span class="work-case-preview-dot${i === 0 ? ' is-active' : ''}"></span>`)
            .join('')}</span></span>`
        : `<img src="${escapeHtml(images[0].src)}" alt="${escapeHtml(images[0].alt)}" class="work-case-screenshot-img" loading="eager" decoding="async" />`;

    return `
      <button
        type="button"
        class="work-case-gallery-trigger"
        data-work-gallery-open="${escapeHtml(card.id)}"
        data-work-gallery-index="0"
        aria-label="${escapeHtml(`${countLabel} for ${card.title}`)}"
      >
        ${slides}
        <span class="work-case-gallery-overlay" aria-hidden="true">
          <span class="work-case-gallery-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5H18M7.5 3H18A1.5 1.5 0 0 1 19.5 4.5V15M10.5 13.5 12.75 11.25 15.75 15M15 10.5h.008v.008H15V10.5Z"/>
            </svg>
          </span>
          <span class="work-case-gallery-label">${escapeHtml(countLabel)}</span>
        </span>
      </button>
    `;
  }

  return `
    <div class="work-case-screenshot-mock" aria-hidden="true">
      <div class="work-case-screenshot-frame work-case-screenshot-frame--main"></div>
      <div class="work-case-screenshot-frame work-case-screenshot-frame--sub"></div>
    </div>
    <p class="work-case-screenshot-caption">Project screenshots</p>
  `;
}

function renderCaseCard(card, index) {
  const tags = (card.tags || []).join(' ');
  const visual = card.visual || 'deep';
  return `
    <article
      class="work-case-card reveal is-visible"
      data-stagger="${index % 2}"
      data-work-case-card
      data-work-tags="${escapeHtml(tags)}"
      role="listitem"
    >
      <div class="work-case-layout">
        <div class="work-case-body">
          <p class="work-case-type">${escapeHtml(card.projectType)}</p>
          <h3 class="work-case-title">${escapeHtml(card.title)}</h3>
          <dl class="work-case-details">
            <div class="work-case-detail">
              <dt>Challenge</dt>
              <dd>${escapeHtml(card.challenge)}</dd>
            </div>
            <div class="work-case-detail">
              <dt>What we created</dt>
              <dd>${escapeHtml(card.created)}</dd>
            </div>
            <div class="work-case-detail work-case-detail--value">
              <dt>Business value</dt>
              <dd>${escapeHtml(card.value)}</dd>
            </div>
          </dl>
          <div class="work-case-services-wrap">
            <p class="work-case-services-label">Services</p>
            ${renderServiceTags(card.services || [])}
          </div>
        </div>
        <aside
          class="work-case-media work-case-media--${escapeHtml(visual)}"
          data-work-screenshots
          data-work-id="${escapeHtml(card.id)}"
          aria-label="${escapeHtml(`${card.title} project screenshots`)}"
        >
          <div class="work-case-media-inner${getCaseImages(card).length ? ' has-screenshot' : ''}">
            ${renderCaseScreenshots(card)}
          </div>
        </aside>
      </div>
    </article>
  `;
}

function renderCaseGridMessage(message) {
  return `<p class="work-case-grid-status" role="status">${escapeHtml(message)}</p>`;
}

/** Hydrate work cases + explore mosaic from the DSYNZ portal CMS. */
export async function mountWorkContent() {
  const grid = document.getElementById('work-case-studies');
  let cases = WORK_CASE_CARDS;
  let mosaic = MORE_WORK_MOSAIC;
  let testimonials = null;

  if (grid) {
    grid.setAttribute('aria-busy', 'true');
  }

  try {
    const remote = await fetchPublishedWebsite();
    if (remote.work.length) cases = remote.work;
    if (remote.workImages.length) mosaic = remote.workImages;
    if (remote.testimonials.length) testimonials = remote.testimonials;
  } catch (err) {
    console.warn('[DSYNZ] Portal work unavailable, using local content', err);
  }

  if (grid) {
    grid.innerHTML = cases.length
      ? cases.map(renderCaseCard).join('')
      : renderCaseGridMessage('Featured work will appear here as projects are published.');
    grid.removeAttribute('aria-busy');
  }

  return { cases, mosaic, testimonials };
}

export function renderWorkHero() {
  return `
    <section class="page-hero page-hero-work" aria-labelledby="page-hero-title">
      <div class="page-hero-bg" aria-hidden="true">
        <div class="hero-mesh hero-mesh-animated"></div>
        <div class="section-grid-overlay"></div>
      </div>
      <div class="container-wide page-hero-inner">
        <div class="grid-12 page-hero-grid items-center">
          <div class="col-12 lg:col-7">
            <p class="eyebrow reveal">Work</p>
            <h1 id="page-hero-title" class="heading-display mt-6 text-balance reveal">Solutions shaped around real business problems.</h1>
            <p class="text-lead mt-8 max-w-2xl text-muted reveal">Our work spans websites, platforms, portals, business systems, product concepts, and digital solutions created to help businesses grow with clarity, confidence, and purpose.</p>
            <div class="page-hero-actions mt-10 flex flex-wrap gap-4 reveal">
              <a href="contact.html" class="btn-primary btn-magnetic" data-magnetic>Start with Clarity</a>
              <a href="services.html" class="btn-secondary btn-magnetic" data-magnetic>Explore What We Do</a>
            </div>
          </div>
          <aside class="col-12 lg:col-5 hero-visual-col page-hero-visual-col page-hero-work-visual-col" aria-hidden="true">
            <div class="hero-globe-wrap page-hero-work-visual-wrap" data-hero-visual>
              <div class="work-visual page-hero-work-visual work-hero-stack-mount" data-work-hero-stack></div>
              <div class="hero-globe-glow" aria-hidden="true"></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function renderWorkPage() {
  const caseCards = WORK_CASE_CARDS.map(renderCaseCard).join('');

  const formatCards = WORK_FORMAT_CARDS.map(
    (card, i) => `
    <article class="work-format-card reveal" data-stagger="${i}" role="listitem">
      <span class="work-format-icon" aria-hidden="true">${svgIcon(card.icon, 'work-format-icon-svg')}</span>
      <h3 class="work-format-title">${card.title}</h3>
      <p class="work-format-text">${card.text}</p>
    </article>`
  ).join('');

  const proofCards = WORK_PROOF_CARDS.map(
    (card, i) => `
    <article class="work-proof-card reveal" data-stagger="${i}" role="listitem">
      <h3 class="work-proof-title">${card.title}</h3>
      <p class="work-proof-text">${card.text}</p>
    </article>`
  ).join('');


  return `
    <section id="work-featured" class="section-editorial" aria-label="Featured work examples" data-section>
      <div class="container-wide">
        <div class="work-case-grid reveal" id="work-case-studies" role="list">${caseCards}</div>
      </div>
    </section>

    <section id="work-explore" class="section-editorial bg-elevated work-explore-section" aria-labelledby="work-explore-heading" data-section>
      <div class="container-wide work-explore-layout">
        <div class="reveal">
          <h2 id="work-explore-heading" class="heading-section text-balance">More from our work.</h2>
          <p class="mt-6 text-lead text-muted max-w-3xl">Selected visuals from additional projects across platforms, apps, and digital experiences.</p>
        </div>
        <div class="work-explore-collage-mount mt-10" data-work-explore-collage></div>
      </div>
    </section>

    <section id="work-format" class="section-editorial bg-elevated work-format-section" aria-labelledby="work-format-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="work-format-heading" class="heading-section text-balance">How we look at every project.</h2>
          <p class="mt-6 text-lead text-muted">We do not present work only as screenshots. We look at the business challenge, the solution created, and the value it can deliver.</p>
        </div>
        <div class="work-format-grid mt-14 reveal" role="list">${formatCards}</div>
      </div>
    </section>

    <section id="work-proof" class="section-editorial" aria-labelledby="work-proof-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="work-proof-heading" class="heading-section text-balance">15+ years of digital solution building.</h2>
          <p class="mt-6 text-lead text-muted">Established in 2011, DSYNZ has worked across websites, applications, platforms, digital systems, brand experiences, and product concepts.</p>
          <p class="mt-6 text-lead">Our work is shaped by practical business understanding, creative problem-solving, and reliable technology execution.</p>
        </div>
        <div class="work-proof-grid mt-14 reveal" role="list">${proofCards}</div>
      </div>
    </section>
  `;
}

export function initWorkFilters() {
  const filters = document.querySelectorAll('[data-work-filter]');
  const cards = document.querySelectorAll('[data-work-case-card]');
  const hint = document.querySelector('[data-work-filter-hint]');
  const caseSection = document.getElementById('work-case-studies');
  if (!filters.length || !cards.length) return;

  const setActive = (id) => {
    filters.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.workFilter === id);
    });
  };

  const applyFilter = (id) => {
    let visible = 0;
    cards.forEach((card) => {
      const tags = (card.dataset.workTags || '').split(/\s+/).filter(Boolean);
      const show = id === 'all' || tags.includes(id);
      card.classList.toggle('is-filtered-out', !show);
      if (show) visible += 1;
    });

    if (hint) {
      if (id === 'all') {
        hint.textContent = 'Showing all solution examples above.';
      } else if (visible === 0) {
        hint.textContent =
          'No examples match this filter yet. Explore all solution types above or contact us to discuss your requirement.';
      } else {
        const label = document.querySelector(`[data-work-filter="${id}"]`)?.textContent || id;
        hint.textContent = `Showing ${visible} example${visible === 1 ? '' : 's'} for ${label}.`;
      }
    }
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.workFilter;
      setActive(id);
      applyFilter(id);
      caseSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  applyFilter('all');
}
