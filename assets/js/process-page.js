/**
 * DSYNZ — How We Work page (process.html)
 */
import { IMPACT_QUESTIONS } from './brand.js';
import {
  PROCESS_GROWTH_LOOP,
  PROCESS_PRINCIPLES,
  PROCESS_EXPECTATIONS,
  PROCESS_GOOD_FIT,
  PROCESS_NOT_FIT,
} from './process-content.js';
import { svgIcon } from './components.js';

function renderBulletList(items) {
  return `<ul class="process-detail-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

function renderStepIcon(icon) {
  return `<span class="process-step-icon" aria-hidden="true">${svgIcon(icon, 'process-step-icon-svg')}</span>`;
}

function renderGrowthStepPanel(step, index) {
  const isFirst = index === 0;
  return `
    <div
      id="process-step-${index}"
      class="process-growth-panel${isFirst ? ' is-active' : ''}"
      data-process-panel="${index}"
      role="tabpanel"
      aria-labelledby="process-tab-${index}"
      ${isFirst ? '' : 'hidden'}
    >
      <div class="process-step-card-head">
        ${renderStepIcon(step.icon)}
        <div class="process-step-card-titles">
          <h3 class="process-step-card-title">${step.title}</h3>
          <p class="process-step-card-subtitle">${step.subtitle}</p>
        </div>
      </div>
      <div class="process-step-card-details">
        <div class="process-step-detail-block process-step-overview">
          <h4 class="process-step-detail-label">Overview</h4>
          <p class="process-step-card-body">${step.content}</p>
        </div>
        <div class="process-step-detail-block">
          <h4 class="process-step-detail-label">What happens here</h4>
          ${renderBulletList(step.activities)}
        </div>
        <div class="process-step-detail-block process-step-outcome">
          <h4 class="process-step-detail-label">Outcome</h4>
          <p>${step.outcome}</p>
        </div>
      </div>
    </div>
  `;
}

function renderGrowthTabs() {
  return PROCESS_GROWTH_LOOP.map((step, index) => {
    const isFirst = index === 0;
    const tab = `<button type="button" id="process-tab-${index}" class="process-growth-tab${isFirst ? ' is-active' : ''}" role="tab" aria-selected="${isFirst}" data-process-tab="${index}">${step.title}</button>`;
    const sep =
      index < PROCESS_GROWTH_LOOP.length - 1
        ? '<span class="process-growth-tab-sep" aria-hidden="true">›</span>'
        : '';
    return tab + sep;
  }).join('');
}

function renderProcessGrowthStage() {
  const panels = PROCESS_GROWTH_LOOP.map(renderGrowthStepPanel).join('');
  return `
    <div class="process-growth-stage reveal" data-process-growth-stage>
      <div class="process-growth-stage-card">
        <div class="process-growth-stage-bg" aria-hidden="true">
          <div class="process-growth-grid-overlay"></div>
          <div class="process-growth-stage-glow"></div>
        </div>
        <div class="process-growth-tabs-shell">
          <div class="process-growth-tabs" role="tablist" aria-label="DSYNZ growth loop steps">
            ${renderGrowthTabs()}
          </div>
          <div class="process-growth-auto-track" aria-hidden="true">
            <span class="process-growth-auto-progress" data-growth-progress></span>
          </div>
        </div>
        <div class="process-growth-panels">
          ${panels}
        </div>
      </div>
    </div>
  `;
}

function orbitPosition(index, total, radius = 38) {
  const angle = -Math.PI / 2 + (index / total) * Math.PI * 2;
  const x = 50 + Math.cos(angle) * radius;
  const y = 50 + Math.sin(angle) * radius;
  return `--x:${x.toFixed(2)}%;--y:${y.toFixed(2)}%`;
}

function renderProcessHeroVisual() {
  const nodes = PROCESS_GROWTH_LOOP.map(
    (step, index) => `
    <li class="process-hero-orbit-node" style="${orbitPosition(index, PROCESS_GROWTH_LOOP.length)}" data-orbit-step="${index}">
      <span class="process-hero-orbit-dot">
        <span class="process-hero-orbit-num">${step.step}</span>
        ${renderStepIcon(step.icon)}
      </span>
      <span class="process-hero-orbit-name">${step.title}</span>
    </li>`
  ).join('');

  return `
    <div class="hero-globe-wrap process-hero-visual-wrap reveal" data-hero-visual>
      <div class="process-hero-visual">
        <div class="process-hero-orbit" aria-label="DSYNZ growth loop">
          <svg class="process-hero-orbit-ring" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="148" class="process-hero-orbit-track"></circle>
            <circle cx="200" cy="200" r="148" class="process-hero-orbit-flow"></circle>
          </svg>
          <div class="process-hero-orbit-hub">
            <span class="process-hero-orbit-hub-glow" aria-hidden="true"></span>
            <p class="process-hero-orbit-hub-eyebrow">How we work</p>
            <p class="process-hero-orbit-hub-title">Growth loop</p>
            <p class="process-hero-orbit-hub-sub">Assess to grow, continuously</p>
          </div>
          <ol class="process-hero-orbit-nodes">${nodes}</ol>
        </div>
      </div>
      <div class="hero-globe-glow" aria-hidden="true"></div>
    </div>`;
}

export function renderProcessHero() {
  return `
    <section class="page-hero page-hero-process" aria-labelledby="page-hero-title">
      <div class="page-hero-bg" aria-hidden="true">
        <div class="hero-mesh hero-mesh-animated"></div>
        <div class="section-grid-overlay"></div>
      </div>
      <div class="container-wide page-hero-inner">
        <div class="grid-12 page-hero-grid items-center">
          <div class="col-12 lg:col-7">
            <p class="eyebrow reveal">How We Work</p>
            <h1 id="page-hero-title" class="heading-display mt-6 text-balance reveal">Building with clarity, improving for growth</h1>
            <p class="text-lead mt-8 max-w-2xl text-muted reveal">Every successful digital solution starts before design and development. At DSYNZ, we first understand the business, define the right direction, and then create technology that is practical, scalable, and built for growth.</p>
            <div class="page-hero-actions mt-10 flex flex-wrap gap-4 reveal">
              <a href="contact.html" class="btn-primary btn-magnetic" data-magnetic>Start with Clarity</a>
              <a href="services.html" class="btn-secondary btn-magnetic" data-magnetic>Explore What We Do</a>
            </div>
          </div>
          <aside class="col-12 lg:col-5 hero-visual-col page-hero-visual-col" aria-hidden="true">
            ${renderProcessHeroVisual()}
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function renderProcessPage() {
  const principles = PROCESS_PRINCIPLES.map(
    (item, i) => `
    <article class="process-principle-card reveal" data-stagger="${i % 4}" role="listitem">
      <h3 class="process-principle-title">${item.title}</h3>
      <p class="process-principle-text">${item.text}</p>
    </article>`
  ).join('');
  const impactQuestions = IMPACT_QUESTIONS.map(
    (q, i) => `
    <li class="impact-question reveal" data-stagger="${i}">
      <span class="impact-question-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="impact-question-text">${q}</span>
    </li>`
  ).join('');
  const expectations = PROCESS_EXPECTATIONS.map(
    (card, i) => `
    <article class="process-expect-card reveal" data-stagger="${i % 3}" role="listitem">
      <h3 class="process-expect-title">${card.title}</h3>
      <p class="process-expect-text">${card.text}</p>
    </article>`
  ).join('');
  return `
    <section class="section-editorial process-intro" aria-labelledby="process-intro-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="process-intro-heading" class="heading-section text-balance">We do not build first. We understand first.</h2>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 space-y-6 reveal">
            <p class="text-lead text-muted">Many digital projects fail because they begin with execution instead of clarity.</p>
            <p class="text-lead">A website, app, platform, or system is only valuable when it solves the right problem and supports the right business goal.</p>
            <p class="text-lead text-muted">That is why our work starts with understanding what the client does, where they are now, what they want to become, and what is stopping them from getting there.</p>
            <p class="text-lead text-muted">Only then do we design, build, launch, improve, and grow.</p>
            <blockquote class="positioning-highlight">
              <p>Business clarity before technology. Strategy before execution. Growth before decoration.</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>

    <section id="growth-loop" class="section-editorial bg-elevated process-growth-loop" aria-labelledby="growth-loop-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <p class="eyebrow">The DSYNZ Growth Loop</p>
          <h2 id="growth-loop-heading" class="heading-section mt-5 text-balance">A strategy-led process for creating purposeful technology that keeps improving after launch.</h2>
          <p class="mt-6 text-lead text-muted">Our process is not a straight line that ends when a project goes live. It is a growth loop. We assess, blueprint, create, deploy, evaluate, fix, and grow.</p>
        </div>
        ${renderProcessGrowthStage()}
      </div>
    </section>

    <section id="principles" class="section-editorial bg-elevated" aria-labelledby="principles-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="principles-heading" class="heading-section text-balance">The principles behind our work.</h2>
          <p class="mt-6 text-lead text-muted">The DSYNZ approach is guided by practical principles that keep projects clear, useful, and growth-focused.</p>
        </div>
        <div class="process-principles-grid mt-14 reveal" role="list">${principles}</div>
      </div>
    </section>

    <section id="process-impact" class="section-editorial" aria-labelledby="process-impact-heading" data-section>
      <div class="section-glow" aria-hidden="true"></div>
      <div class="container-wide relative z-10">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="process-impact-heading" class="heading-section text-balance">Before we build, we ask better questions.</h2>
            <p class="mt-6 text-lead text-muted">Every DSYNZ project is judged by its ability to create meaningful business impact.</p>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 reveal">
            <ol class="impact-questions" role="list">${impactQuestions}</ol>
            <p class="positioning-highlight impact-filter-closing mt-14 text-lead">If the answer is not clear, we go back to clarity.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="expectations" class="section-editorial bg-elevated" aria-labelledby="expectations-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="expectations-heading" class="heading-section text-balance">What it feels like to work with DSYNZ.</h2>
          <p class="mt-6 text-lead text-muted">Clients should not feel lost inside a confusing technical process. Our work is structured, collaborative, and focused on progress.</p>
        </div>
        <div class="process-expect-grid mt-14 reveal" role="list">${expectations}</div>
      </div>
    </section>

    <section id="process-fit" class="section-editorial" aria-labelledby="process-fit-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="process-fit-heading" class="heading-section text-balance">We work best when the goal is meaningful.</h2>
          <p class="mt-6 text-lead text-muted">DSYNZ is not built for every kind of project. We are best suited for clients who want thoughtful, purposeful, and growth-focused digital work.</p>
        </div>
        <div class="services-fit-grid mt-14 reveal">
          <div class="services-fit-col">
            <h3 class="services-fit-label">Good fit</h3>
            <ul class="services-fit-list services-fit-list--yes">${PROCESS_GOOD_FIT.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
          <div class="services-fit-col">
            <h3 class="services-fit-label">Not the right fit</h3>
            <ul class="services-fit-list services-fit-list--no">${PROCESS_NOT_FIT.map((item) => `<li>${item}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </section>

    <section id="process-services" class="section-editorial" aria-labelledby="process-services-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="process-services-heading" class="heading-section text-balance">One process. Many types of solutions.</h2>
          <p class="mt-6 text-lead text-muted">The DSYNZ Growth Loop applies across everything we create.</p>
          <p class="mt-6 text-lead">Whether we are working on a business website, custom web application, mobile app, SaaS platform, business portal, automation system, or product concept, the same principle applies: understand first, build with purpose, improve for growth.</p>
        </div>
        <a href="services.html" class="btn btn-primary btn-magnetic mt-10 inline-flex reveal" data-magnetic>Explore What We Do</a>
      </div>
    </section>
  `;
}

const PROCESS_GROWTH_AUTO_MS = 5500;
const PROCESS_GROWTH_RESUME_MS = 8000;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isElementInViewport(el, ratio = 0.12) {
  const rect = el.getBoundingClientRect();
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return visible > 0 && visible / Math.max(rect.height, 1) >= ratio;
}

function enhanceGrowthStageChrome(stage) {
  const card = stage.querySelector('.process-growth-stage-card');
  if (!card) return;

  if (!card.querySelector('.process-growth-stage-bg')) {
    const bg = document.createElement('div');
    bg.className = 'process-growth-stage-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <div class="process-growth-grid-overlay"></div>
      <div class="process-growth-stage-glow"></div>
    `;
    card.prepend(bg);
  }

  const tabs = card.querySelector('.process-growth-tabs');
  if (tabs && !card.querySelector('.process-growth-tabs-shell')) {
    const shell = document.createElement('div');
    shell.className = 'process-growth-tabs-shell';
    tabs.parentNode.insertBefore(shell, tabs);
    shell.appendChild(tabs);

    const track = document.createElement('div');
    track.className = 'process-growth-auto-track';
    track.setAttribute('aria-hidden', 'true');
    track.innerHTML = '<span class="process-growth-auto-progress" data-growth-progress></span>';
    shell.appendChild(track);
  }

  stage.classList.add('is-visible', 'process-growth-ready');
}

export function initTabbedStage(stage) {
  if (!stage || stage.dataset.growthInit === 'true') return;

  const tabs = [...stage.querySelectorAll('[data-process-tab]')];
  const panels = [...stage.querySelectorAll('[data-process-panel]')];
  if (!tabs.length || !panels.length) return;

  stage.dataset.growthInit = 'true';
  enhanceGrowthStageChrome(stage);

  const progressEl = stage.querySelector('[data-growth-progress]');
  let activeIndex = 0;
  let autoIndex = 1;
  let autoTimer = null;
  let resumeTimer = null;
  let pointerInside = false;
  let inView = false;
  let manualLock = false;

  const resetProgress = () => {
    if (!progressEl || prefersReducedMotion() || manualLock || pointerInside || !inView) {
      progressEl?.classList.remove('is-animating');
      return;
    }
    progressEl.classList.remove('is-animating');
    void progressEl.offsetWidth;
    progressEl.classList.add('is-animating');
  };

  const showPanel = (index, { fromAuto = false } = {}) => {
    if (index < 0 || index >= tabs.length) return;
    activeIndex = index;

    panels.forEach((panel) => {
      const active = parseInt(panel.dataset.processPanel, 10) === index;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    tabs.forEach((tab) => {
      const active = parseInt(tab.dataset.processTab, 10) === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      if (active) {
        tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    if (!fromAuto) {
      autoIndex = (index + 1) % tabs.length;
    }

    resetProgress();
  };

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    progressEl?.classList.remove('is-animating');
  };

  const startAuto = () => {
    if (prefersReducedMotion() || pointerInside || !inView || manualLock) return;
    stopAuto();
    resetProgress();
    autoTimer = setInterval(() => {
      showPanel(autoIndex, { fromAuto: true });
      autoIndex = (autoIndex + 1) % tabs.length;
    }, PROCESS_GROWTH_AUTO_MS);
  };

  const pauseAuto = (resumeAfterMs = PROCESS_GROWTH_RESUME_MS) => {
    manualLock = true;
    stopAuto();
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      manualLock = false;
      autoIndex = (activeIndex + 1) % tabs.length;
      startAuto();
    }, resumeAfterMs);
  };

  const syncInView = () => {
    inView = isElementInViewport(stage, 0.08);
    if (inView) startAuto();
    else stopAuto();
  };

  tabs.forEach((tab) => {
    const index = parseInt(tab.dataset.processTab, 10);
    tab.addEventListener('mouseenter', () => showPanel(index));
    tab.addEventListener('focus', () => showPanel(index));
    tab.addEventListener('click', () => {
      showPanel(index);
      pauseAuto();
    });
  });

  stage.addEventListener('mouseenter', () => {
    pointerInside = true;
    stopAuto();
  });

  stage.addEventListener('mouseleave', () => {
    pointerInside = false;
    manualLock = false;
    if (resumeTimer) {
      clearTimeout(resumeTimer);
      resumeTimer = null;
    }
    autoIndex = (activeIndex + 1) % tabs.length;
    startAuto();
  });

  stage.addEventListener('focusin', () => stopAuto());
  stage.addEventListener('focusout', (event) => {
    if (!stage.contains(event.relatedTarget)) {
      autoIndex = (activeIndex + 1) % tabs.length;
      startAuto();
    }
  });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          if (inView) startAuto();
          else stopAuto();
        });
      },
      { threshold: [0, 0.08, 0.2], rootMargin: '40px 0px' }
    );
    observer.observe(stage);
  } else {
    inView = true;
  }

  showPanel(0);
  requestAnimationFrame(syncInView);
  window.addEventListener('load', syncInView, { once: true });
  window.addEventListener(
    'resize',
    () => {
      window.requestAnimationFrame(syncInView);
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAuto();
    else syncInView();
  });
}

export function initProcessGrowthStage() {
  initTabbedStage(document.querySelector('[data-process-growth-stage]'));
}

/** @deprecated Use initProcessGrowthStage */
export function initProcessLoopNav() {
  initProcessGrowthStage();
}
