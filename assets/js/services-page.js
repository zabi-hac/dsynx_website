/**
 * DSYNZ — What We Do page (services.html)
 */
import { CORE_SERVICES } from './services-content.js';
import { svgIcon } from './components.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderBulletList(items) {
  return `<ul class="process-detail-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

function renderStepIcon(icon) {
  return `<span class="process-step-icon" aria-hidden="true">${svgIcon(icon, 'process-step-icon-svg')}</span>`;
}

function renderServiceCard(service, index) {
  return `
    <article
      id="core-service-${index}"
      class="core-service-card reveal"
      data-stagger="${index % 3}"
      aria-labelledby="core-service-title-${index}"
    >
      <div class="core-service-card-bg" aria-hidden="true">
        <div class="process-growth-grid-overlay"></div>
      </div>
      <div class="core-service-card-inner">
        <div class="process-step-card-head">
          ${renderStepIcon(service.icon)}
          <div class="process-step-card-titles">
            <h3 id="core-service-title-${index}" class="process-step-card-title">${service.title}</h3>
          </div>
        </div>
        <div class="process-step-card-details process-step-detail-cards">
          <div class="process-step-detail-card process-step-overview">
            <h4 class="process-step-detail-label">Overview</h4>
            <p class="process-step-card-body">${service.overview}</p>
          </div>
          <div class="process-step-detail-card">
            <h4 class="process-step-detail-label">Good for</h4>
            ${renderBulletList(service.goodFor)}
          </div>
          <div class="process-step-detail-card process-step-outcome">
            <h4 class="process-step-detail-label">Deliverables / outcomes</h4>
            ${renderBulletList(service.deliverables)}
          </div>
        </div>
      </div>
    </article>
  `;
}

const FLOW_NODES = [
  { x: 12, y: 42, branch: 'start', float: 0 },
  { x: 50, y: 16, branch: 'mid', float: 1 },
  { x: 88, y: 38, branch: 'build', float: 2 },
  { x: 68, y: 78, branch: 'build', float: 3 },
  { x: 18, y: 78, branch: 'build', float: 4 },
];

export function renderServicesHeroVisual() {
  const first = CORE_SERVICES[0];

  const nodes = CORE_SERVICES.map((service, index) => {
    const pos = FLOW_NODES[index];
    const isFirst = index === 0;
    return `
    <button
      type="button"
      class="services-flow-node services-flow-node--${pos.branch}${isFirst ? ' is-active' : ''}"
      style="--fx:${pos.x}%;--fy:${pos.y}%;--float-delay:${pos.float}"
      data-service-flow-node
      data-href="#core-service-${index}"
      data-title="${escapeHtml(service.title)}"
      data-text="${escapeHtml(service.overview)}"
      aria-label="${escapeHtml(service.title)}"
      aria-pressed="${isFirst ? 'true' : 'false'}"
    >
      <span class="services-flow-node-ring" aria-hidden="true"></span>
      <span class="services-flow-node-icon" aria-hidden="true">${svgIcon(service.icon, 'services-flow-icon-svg')}</span>
      <span class="services-flow-node-label">${escapeHtml(service.tabLabel)}</span>
    </button>`;
  }).join('');

  return `
    <div class="hero-globe-wrap services-hero-visual-wrap reveal" data-hero-visual>
      <div class="services-hero-visual">
        <div class="services-flow-map" data-services-flow aria-label="DSYNZ core services" style="--flow-index:0">
          <div class="services-flow-stage">
            <svg class="services-flow-svg" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
              <defs>
                <linearGradient id="services-flow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="rgba(124, 58, 237, 0.3)"></stop>
                  <stop offset="50%" stop-color="rgba(124, 58, 237, 0.75)"></stop>
                  <stop offset="100%" stop-color="rgba(196, 181, 253, 0.95)"></stop>
                </linearGradient>
              </defs>
              <path class="services-flow-path" data-flow-path data-flow-targets="0,1" d="M 48 151 C 90 110, 150 72, 200 58"></path>
              <path class="services-flow-path" data-flow-path data-flow-targets="1,2" d="M 352 137 C 300 98, 250 68, 200 58"></path>
              <path class="services-flow-path" data-flow-path data-flow-targets="1,3" d="M 272 281 C 248 200, 228 120, 200 58"></path>
              <path class="services-flow-path" data-flow-path data-flow-targets="1,4" d="M 72 281 C 108 200, 155 120, 200 58"></path>
            </svg>
            <div class="services-flow-core">
              <h3 class="services-flow-title" data-flow-title>${escapeHtml(first.title)}</h3>
              <p class="services-flow-text" data-flow-text>${escapeHtml(first.overview)}</p>
            </div>
            <div class="services-flow-nodes">${nodes}</div>
          </div>
        </div>
      </div>
    </div>`;
}

export function mountServicesHeroVisual() {
  const mount = document.querySelector('[data-services-hero-mount]');
  if (!mount) return;
  mount.innerHTML = renderServicesHeroVisual();
}

export function renderCoreServicesStage() {
  const cards = CORE_SERVICES.map(renderServiceCard).join('');
  return `<div class="core-services-grid reveal" data-core-services-grid>${cards}</div>`;
}

export function mountCoreServicesStage() {
  const mount = document.querySelector('[data-core-services-mount]');
  if (!mount) return;
  mount.innerHTML = renderCoreServicesStage();
}

export function initCoreServicesStage() {
  mountServicesHeroVisual();
  mountCoreServicesStage();
  import('./services-hero-flow.js')
    .then((m) => m.initServicesHeroFlow())
    .catch((err) => console.warn('[DSYNZ] Services flow failed to load', err));
}
