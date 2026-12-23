/**
 * DSYNZ — Insights page (blog.html)
 */
import { svgIcon } from './components.js';
import { fetchPublishedPosts } from './blog-api.js';
import {
  INSIGHT_CATEGORIES,
  INSIGHT_FEATURED,
  getCategoryTitle,
  resolveCategoryIds,
} from './insights-content.js';

function radarPositions(count) {
  const rx = 34;
  const ry = 38;
  return Array.from({ length: count }, (_, index) => {
    const angle = (-90 + (360 / count) * index) * (Math.PI / 180);
    return {
      x: Math.round((50 + rx * Math.cos(angle)) * 10) / 10,
      y: Math.round((50 + ry * Math.sin(angle)) * 10) / 10,
    };
  });
}

const RADAR_POSITIONS = radarPositions(INSIGHT_CATEGORIES.length);

const INSIGHTS_INITIAL_COUNT = 9;
const INSIGHTS_LOAD_MORE_COUNT = 6;

let insightPosts = [];
let insightDisplayedCount = INSIGHTS_INITIAL_COUNT;
let insightSearchQuery = '';
let insightSelectedTagIds = new Set();

function radarBlipLabel(category) {
  return category.shortLabel || category.title.split(' ')[0];
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderCategoryTags(categoryIds = []) {
  return resolveCategoryIds(categoryIds)
    .map(
      (categoryId) =>
        `<span class="insight-card-category">${escapeHtml(getCategoryTitle(categoryId))}</span>`
    )
    .join('');
}

function renderInsightsHeroVisual() {
  const blips = INSIGHT_CATEGORIES.map((category, index) => {
    const pos = RADAR_POSITIONS[index];
    return `
    <button
      type="button"
      class="insights-hero-radar-blip"
      style="--bx:${pos.x}%;--by:${pos.y}%"
      data-insight-radar-blip
      data-topic="${category.id}"
      data-title="${escapeHtml(category.title)}"
      data-text="${escapeHtml(category.text)}"
      aria-label="${escapeHtml(category.title)}"
    >
      <span class="insights-hero-radar-blip-ring" aria-hidden="true"></span>
      <span class="insights-hero-radar-blip-icon" aria-hidden="true">${svgIcon(category.icon, 'insights-hero-radar-icon-svg')}</span>
      <span class="insights-hero-radar-blip-label">${escapeHtml(radarBlipLabel(category))}</span>
    </button>`;
  }).join('');

  return `
    <div class="hero-globe-wrap insights-hero-visual-wrap reveal" data-hero-visual>
      <div class="insights-hero-visual">
        <div class="insights-hero-radar" data-insights-radar aria-label="Interactive insight topics">
          <div class="insights-hero-radar-stage" data-insights-radar-stage>
            <div class="insights-hero-radar-pulse" aria-hidden="true">
              <span class="insights-hero-radar-ring insights-hero-radar-ring--1"></span>
              <span class="insights-hero-radar-ring insights-hero-radar-ring--2"></span>
              <span class="insights-hero-radar-ring insights-hero-radar-ring--3"></span>
            </div>
            <div class="insights-hero-radar-core">
              <p class="insights-hero-radar-eyebrow">Insights</p>
              <p class="insights-hero-radar-title" data-radar-title>Explore a topic</p>
              <p class="insights-hero-radar-text" data-radar-text>Hover or focus a signal to preview what we write about.</p>
            </div>
            <div class="insights-hero-radar-blips">${blips}</div>
          </div>
        </div>
      </div>
    </div>`;
}

function cardCategoryIds(item) {
  const fromNames = resolveCategoryIds(item.categories || []);
  const fromSlugs = item.tagSlugs || item.categoryIds || [];
  return [...new Set([...fromNames, ...fromSlugs].filter(Boolean))];
}

function renderFeaturedCard(item, index) {
  const href = `blog/${item.slug}.html`;
  const imageAlt = `${item.title} featured image`;
  const categoryIds = cardCategoryIds(item);
  const image = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(imageAlt)}" loading="lazy" decoding="async" />`
    : '';
  return `
    <article
      class="insight-featured-card reveal is-visible"
      data-stagger="${index}"
      data-insight-featured
      data-insight-categories="${categoryIds.join(' ')}"
      role="listitem"
    >
      <a href="${href}" class="insight-card-media" tabindex="-1" aria-hidden="true">${image}</a>
      <div class="insight-card-body">
        <p class="insight-card-meta">${renderCategoryTags(item.categories)}</p>
        <h3 class="insight-card-title">
          <a href="${href}" class="insight-card-link">${escapeHtml(item.title)}</a>
        </h3>
        <p class="insight-card-date">
          <time datetime="${escapeHtml(item.dateIso || '')}">${escapeHtml(item.date)}</time>
        </p>
        <p class="insight-card-excerpt">${escapeHtml(item.tldr)}</p>
        <div class="insight-card-foot">
          <a href="${href}" class="insight-card-cta">Read more</a>
        </div>
      </div>
    </article>
  `;
}

function renderGridMessage(message) {
  return `<p class="insight-grid-status" role="status">${escapeHtml(message)}</p>`;
}

function setGridContent(html) {
  const grid = document.querySelector('.insight-featured-grid');
  if (!grid) return null;
  grid.innerHTML = html;
  return grid;
}

function getInsightsListingControls() {
  return document.getElementById('insights-listing-controls');
}

function ensureFilterStatus() {
  const mount = getInsightsListingControls();
  if (!mount) return null;
  let status = document.getElementById('insights-filter-status');
  if (status) return status;
  status = document.createElement('p');
  status.id = 'insights-filter-status';
  status.className = 'insight-filter-status';
  status.hidden = true;
  mount.appendChild(status);
  return status;
}

function postSearchText(post) {
  const parts = [post.title, ...(post.categories || []), ...(post.tagSlugs || [])];
  cardCategoryIds(post).forEach((id) => parts.push(getCategoryTitle(id)));
  return parts.join(' ').toLowerCase();
}

function getInsightFilteredPosts() {
  let posts = insightPosts;

  const query = insightSearchQuery.trim().toLowerCase();
  if (query) {
    posts = posts.filter((post) => postSearchText(post).includes(query));
  }

  if (insightSelectedTagIds.size > 0) {
    posts = posts.filter((post) => {
      const ids = cardCategoryIds(post);
      return [...insightSelectedTagIds].some((tagId) => ids.includes(tagId));
    });
  }

  return posts;
}

function insightFiltersActive() {
  return Boolean(insightSearchQuery.trim() || insightSelectedTagIds.size > 0);
}

function syncInsightFilterControls() {
  const resetBtn = document.querySelector('[data-insights-filters-reset]');
  if (resetBtn) resetBtn.hidden = !insightFiltersActive();

  document.querySelectorAll('[data-insight-tag-checkbox]').forEach((input) => {
    const tagId = input.value;
    input.checked = insightSelectedTagIds.has(tagId);
  });
}

function updateInsightFilterStatus(filteredCount) {
  const status = ensureFilterStatus();
  if (!status) return;

  if (!insightFiltersActive()) {
    status.hidden = true;
    status.textContent = '';
    return;
  }

  const parts = [];
  const q = insightSearchQuery.trim();
  if (q) parts.push(`matching “${q}”`);
  if (insightSelectedTagIds.size) {
    const labels = [...insightSelectedTagIds].map((id) => getCategoryTitle(id));
    parts.push(`tags: ${labels.join(', ')}`);
  }
  status.hidden = false;
  status.textContent = filteredCount
    ? `Showing ${filteredCount} insight${filteredCount === 1 ? '' : 's'} (${parts.join(' · ')}).`
    : `No insights match your filters (${parts.join(' · ')}).`;
}

function onInsightFiltersChanged({ resetPagination = true } = {}) {
  if (resetPagination) {
    insightDisplayedCount = INSIGHTS_INITIAL_COUNT;
  }
  syncInsightFilterControls();
  paintInsightListing();
}

function resetInsightListingFilters() {
  insightSearchQuery = '';
  insightSelectedTagIds = new Set();
  const search = document.querySelector('[data-insights-search]');
  if (search) search.value = '';
  onInsightFiltersChanged();
}

function renderInsightTagPanelOptions() {
  return INSIGHT_CATEGORIES.map(
    (category) => `
    <label class="insights-tag-option">
      <input
        type="checkbox"
        class="insights-tag-checkbox"
        data-insight-tag-checkbox
        value="${escapeHtml(category.id)}"
      />
      <span>${escapeHtml(category.title)}</span>
    </label>`
  ).join('');
}

function ensureInsightsListingToolbar() {
  const mount = getInsightsListingControls();
  if (!mount || mount.querySelector('[data-insights-toolbar]')) return;

  const toolbar = document.createElement('div');
  toolbar.className = 'insights-listing-toolbar reveal';
  toolbar.dataset.insightsToolbar = '';
  toolbar.innerHTML = `
    <label class="insights-search-field">
      <span class="sr-only">Search insights by title or tag</span>
      <input
        type="search"
        class="input-field w-full"
        placeholder="Search blogs"
        data-insights-search
        autocomplete="off"
        enterkeyhint="search"
      />
    </label>
    <div class="insights-tag-filter">
      <div class="insights-tag-filter-actions">
        <button
          type="button"
          class="btn-secondary btn-magnetic"
          data-insights-tags-toggle
          aria-expanded="false"
          aria-controls="insights-tag-panel"
        >
          Filter by tags
        </button>
        <button type="button" class="btn-ghost" data-insights-filters-reset hidden>Reset filters</button>
      </div>
      <div id="insights-tag-panel" class="insights-tag-panel" data-insights-tag-panel hidden>
        <div class="insights-tag-panel-head">
          <p class="insights-tag-panel-title">Topics</p>
          <button type="button" class="btn-ghost insights-tag-panel-reset" data-insights-tags-reset>Reset</button>
        </div>
        <div class="insights-tag-grid" role="group" aria-label="Blog topics">${renderInsightTagPanelOptions()}</div>
      </div>
    </div>
  `;
  mount.prepend(toolbar);

  const search = toolbar.querySelector('[data-insights-search]');
  search?.addEventListener('input', () => {
    insightSearchQuery = search.value;
    onInsightFiltersChanged();
  });

  const tagPanel = toolbar.querySelector('[data-insights-tag-panel]');
  const tagToggle = toolbar.querySelector('[data-insights-tags-toggle]');

  const setTagPanelOpen = (open) => {
    if (!tagPanel || !tagToggle) return;
    tagPanel.hidden = !open;
    tagToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  tagToggle?.addEventListener('click', () => {
    setTagPanelOpen(tagPanel?.hidden ?? true);
  });

  document.addEventListener('click', (event) => {
    if (!tagPanel || tagPanel.hidden) return;
    if (event.target.closest('[data-insights-tag-panel], [data-insights-tags-toggle]')) return;
    setTagPanelOpen(false);
  });

  toolbar.querySelector('[data-insights-tags-reset]')?.addEventListener('click', () => {
    insightSelectedTagIds = new Set();
    onInsightFiltersChanged();
  });

  toolbar.querySelector('[data-insights-filters-reset]')?.addEventListener('click', () => {
    resetInsightListingFilters();
    setTagPanelOpen(false);
  });

  toolbar.querySelectorAll('[data-insight-tag-checkbox]').forEach((input) => {
    input.addEventListener('change', () => {
      const tagId = input.value;
      if (input.checked) insightSelectedTagIds.add(tagId);
      else insightSelectedTagIds.delete(tagId);
      onInsightFiltersChanged();
    });
  });
}

function initInsightRadarScroll() {
  const radar = document.querySelector('[data-insights-radar]');
  if (!radar || radar.dataset.scrollBound) return;
  radar.dataset.scrollBound = 'true';

  radar.addEventListener('click', (event) => {
    const blip = event.target.closest('[data-insight-radar-blip]');
    if (!blip) return;
    const target = document.getElementById('insights-featured');
    if (!target) return;
    event.preventDefault();
    if (window.__dsynzLenis?.scrollTo) {
      window.__dsynzLenis.scrollTo(target, { offset: -80 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

export function renderInsightsHero() {
  return `
    <section class="page-hero page-hero-insights" aria-labelledby="page-hero-title">
      <div class="page-hero-bg" aria-hidden="true">
        <div class="hero-mesh hero-mesh-animated"></div>
        <div class="section-grid-overlay"></div>
      </div>
      <div class="container-wide page-hero-inner">
        <div class="grid-12 page-hero-grid items-center">
          <div class="col-12 lg:col-7">
            <p class="eyebrow reveal">Insights</p>
            <h1 id="page-hero-title" class="heading-display mt-6 text-balance reveal">Practical thinking for business, technology, and growth.</h1>
            <p class="text-lead mt-8 max-w-2xl text-muted reveal">Thoughts, frameworks, and practical perspectives for ambitious businesses that want to use technology with clarity, purpose, and growth in mind.</p>
            <div class="page-hero-actions mt-10 flex flex-wrap gap-4 reveal">
              <a href="contact.html" class="btn-primary btn-magnetic" data-magnetic>Start with Clarity</a>
              <a href="services.html" class="btn-secondary btn-magnetic" data-magnetic>Explore What We Do</a>
            </div>
          </div>
          <aside class="col-12 lg:col-5 hero-visual-col page-hero-visual-col">
            ${renderInsightsHeroVisual()}
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function renderInsightsPage() {
  const featuredCards = INSIGHT_FEATURED.map(renderFeaturedCard).join('');

  return `
    <section id="insights-featured" class="section-editorial bg-elevated" aria-labelledby="insights-featured-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="insights-featured-heading" class="heading-section text-balance">DSYNZ Insights</h2>
          <p class="mt-6 text-lead text-muted">Short, practical reads on how growing businesses can use technology more effectively.</p>
        </div>
        <div id="insights-listing-controls" class="insights-listing-controls" aria-label="Search and filter insights"></div>
        <div class="insight-featured-grid mt-8 reveal" role="list">${featuredCards}</div>
      </div>
    </section>

    <section id="insights-newsletter" class="section-editorial section-editorial-sm" aria-labelledby="insights-newsletter-heading" data-section>
      <div class="container-narrow text-center reveal">
        <h2 id="insights-newsletter-heading" class="heading-section text-balance">Get practical digital growth insights.</h2>
        <p class="mt-4 text-lead text-muted">Occasional thoughts on strategy, technology, digital products, AI, automation, and purposeful business growth.</p>
        <form id="insights-newsletter-form" class="newsletter-form insight-newsletter-form mx-auto max-w-md mt-8" novalidate aria-label="Newsletter signup">
          <div class="flex flex-col gap-3 sm:flex-row">
            <label for="insights-newsletter-email" class="sr-only">Email</label>
            <input type="email" id="insights-newsletter-email" name="email" required autocomplete="email" placeholder="Enter your email" class="input-field flex-1" aria-describedby="insights-newsletter-form-status" />
            <button type="submit" class="btn-primary">Subscribe</button>
          </div>
          <p id="insights-newsletter-form-status" class="mt-2 text-xs text-muted" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>

    <section class="section-editorial insights-intro" aria-labelledby="insights-intro-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="insights-intro-heading" class="heading-section text-balance">Better technology starts with better thinking.</h2>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 space-y-6 reveal">
            <p class="text-lead text-muted">Most digital problems do not begin with code, design, or tools. They begin with unclear goals, rushed decisions, disconnected systems, and weak planning.</p>
            <p class="text-lead">DSYNZ Insights is where we share practical ideas on business clarity, digital products, websites, apps, automation, AI, and growth-focused technology.</p>
            <p class="text-lead text-muted">These insights are written for founders, business owners, teams, and decision-makers who want to build better before they build bigger.</p>
            <blockquote class="positioning-highlight">
              <p>Think clearly. Build purposefully. Grow with intention.</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  `;
}

function updateInsightsLoadMoreButton(filteredPosts = getInsightFilteredPosts()) {
  const wrap = document.querySelector('[data-insights-load-more]');
  if (!wrap) return;
  wrap.hidden = filteredPosts.length <= insightDisplayedCount;
}

function ensureInsightsLoadMoreButton() {
  const grid = document.querySelector('.insight-featured-grid');
  if (!grid || document.querySelector('[data-insights-load-more]')) return;

  const wrap = document.createElement('div');
  wrap.className = 'insight-load-more-wrap mt-10 flex justify-center reveal';
  wrap.dataset.insightsLoadMore = '';
  wrap.innerHTML =
    '<button type="button" class="btn-secondary btn-magnetic" id="insights-load-more">Load Previous Entries »</button>';
  grid.insertAdjacentElement('afterend', wrap);

  document.getElementById('insights-load-more')?.addEventListener('click', () => {
    const filtered = getInsightFilteredPosts();
    insightDisplayedCount = Math.min(
      insightDisplayedCount + INSIGHTS_LOAD_MORE_COUNT,
      filtered.length
    );
    paintInsightListing({ resetPagination: false });
  });
}

function paintInsightListing({ resetPagination: _resetPagination } = {}) {
  if (!insightPosts.length) {
    setGridContent(renderGridMessage('New insights will appear here as they are published.'));
    updateInsightsLoadMoreButton([]);
    updateInsightFilterStatus(0);
    return;
  }

  const filtered = getInsightFilteredPosts();
  if (!filtered.length) {
    setGridContent(renderGridMessage('No insights match your search or filters.'));
    updateInsightsLoadMoreButton(filtered);
    updateInsightFilterStatus(0);
    return;
  }

  if (insightDisplayedCount > filtered.length) {
    insightDisplayedCount = filtered.length;
  }

  const visible = filtered.slice(0, insightDisplayedCount);
  setGridContent(visible.map(renderFeaturedCard).join(''));
  updateInsightsLoadMoreButton(filtered);
  updateInsightFilterStatus(filtered.length);
}

function renderListing(posts) {
  insightPosts = posts;
  insightDisplayedCount = Math.min(INSIGHTS_INITIAL_COUNT, posts.length);
  ensureInsightsLoadMoreButton();
  paintInsightListing();
}

function mountRadarBlips() {
  const blipsRoot = document.querySelector('.insights-hero-radar-blips');
  if (!blipsRoot) return;
  blipsRoot.innerHTML = INSIGHT_CATEGORIES.map((category, index) => {
    const pos = RADAR_POSITIONS[index];
    return `
    <button
      type="button"
      class="insights-hero-radar-blip"
      style="--bx:${pos.x}%;--by:${pos.y}%"
      data-insight-radar-blip
      data-topic="${category.id}"
      data-title="${escapeHtml(category.title)}"
      data-text="${escapeHtml(category.text)}"
      aria-label="${escapeHtml(category.title)}"
    >
      <span class="insights-hero-radar-blip-ring" aria-hidden="true"></span>
      <span class="insights-hero-radar-blip-icon" aria-hidden="true">${svgIcon(category.icon, 'insights-hero-radar-icon-svg')}</span>
      <span class="insights-hero-radar-blip-label">${escapeHtml(radarBlipLabel(category))}</span>
    </button>`;
  }).join('');
}

/** Hydrate blog.html listing from the DSYNZ portal. */
export async function mountInsightsContent() {
  const grid = document.querySelector('.insight-featured-grid');
  if (!grid) return;

  grid.setAttribute('aria-busy', 'true');
  setGridContent(renderGridMessage('Loading insights…'));
  try {
    const posts = await fetchPublishedPosts();
    renderListing(posts);
  } catch (err) {
    console.warn('[DSYNZ] Portal blog unavailable, using local insights', err);
    renderListing(INSIGHT_FEATURED);
  } finally {
    grid.removeAttribute('aria-busy');
  }
}

export function initInsightsFilters() {
  ensureInsightsListingToolbar();
  mountRadarBlips();
  initInsightRadarScroll();

  import('./insights-hero-radar.js')
    .then((m) => m.initInsightsHeroRadar())
    .catch((err) => console.warn('[DSYNZ] Insights radar failed to load', err));

  mountInsightsContent().catch((err) => {
    console.warn('[DSYNZ] Insights listing failed to load', err);
  });
}
