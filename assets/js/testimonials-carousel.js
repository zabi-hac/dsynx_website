/**
 * DSYNZ — Testimonials step carousel
 */
import { TESTIMONIALS } from './testimonials-content.js';
import { fetchPublishedTestimonials } from './website-api.js';

const INTERVAL_MS = 5000;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSlide(item, index) {
  const media = item.image
    ? `
        <figure class="testimonial-carousel-media">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.imageAlt || item.name || 'Client testimonial')}"
            class="testimonial-carousel-image"
            loading="${index < 3 ? 'eager' : 'lazy'}"
            decoding="async"
          >
        </figure>`
    : '';

  return `
    <article class="testimonial-carousel-slide" data-testimonial-slide="${index}" aria-hidden="true">
      <div class="testimonial-carousel-identity">
        ${media}
        <header class="testimonial-carousel-header">
          <cite class="testimonial-carousel-name not-italic">${escapeHtml(item.name)}</cite>
          <p class="testimonial-carousel-role">${escapeHtml(item.role)}</p>
          <p class="testimonial-carousel-company">${escapeHtml(item.company)}</p>
          <p class="testimonial-carousel-location">${escapeHtml(item.location)}</p>
        </header>
      </div>
      <blockquote class="testimonial-carousel-quote-block">
        <p class="testimonial-carousel-quote">${escapeHtml(item.quote)}</p>
      </blockquote>
    </article>
  `;
}

export function renderTestimonialsSection({
  headingId = 'testimonials-heading',
  sectionId,
  items = TESTIMONIALS,
} = {}) {
  const resolvedSectionId = sectionId || headingId.replace(/-heading$/, '');
  return `
    <section id="${resolvedSectionId}" class="section-editorial bg-elevated" aria-labelledby="${headingId}" data-section>
      <div class="section-glow" aria-hidden="true"></div>
      <div class="container-wide relative z-10">
        <div class="max-w-2xl reveal">
          <p class="eyebrow">Client voices</p>
          <h2 id="${headingId}" class="heading-section mt-5 text-balance">Trusted by businesses across the region.</h2>
          <p class="mt-4 text-lead text-muted text-sm md:text-base">Real feedback from clients we have partnered with on platforms, systems, websites, and product concepts.</p>
        </div>
        <div class="mt-8 md:mt-10">${renderTestimonialsCarousel(items)}</div>
      </div>
    </section>
  `;
}

export function renderTestimonialsCarousel(items = TESTIMONIALS) {
  const list = Array.isArray(items) && items.length ? items : TESTIMONIALS;
  const slides = list.map(renderSlide).join('');
  const dots = list
    .map(
      (_, index) =>
        `<button type="button" class="testimonial-carousel-dot" data-testimonial-dot="${index}" aria-label="Show testimonial ${index + 1} of ${list.length}"></button>`,
    )
    .join('');

  return `
    <div class="testimonial-carousel reveal" data-testimonial-carousel role="region" aria-label="Client testimonials" aria-live="polite">
      <div class="testimonial-carousel-viewport">
        <div class="testimonial-carousel-track" data-testimonial-track>${slides}</div>
      </div>
      <div class="testimonial-carousel-controls">
        <button type="button" class="testimonial-carousel-btn" data-testimonial-prev aria-label="Previous testimonial">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>
        </button>
        <div class="testimonial-carousel-dots" role="tablist" aria-label="Testimonial navigation">${dots}</div>
        <button type="button" class="testimonial-carousel-btn" data-testimonial-next aria-label="Next testimonial">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>
        </button>
      </div>
    </div>
  `;
}

async function resolveTestimonials(items) {
  if (Array.isArray(items) && items.length) return items;
  try {
    const remote = await fetchPublishedTestimonials();
    if (remote.length) return remote;
  } catch (err) {
    console.warn('[DSYNZ] Portal testimonials unavailable, using local content', err);
  }
  return TESTIMONIALS;
}

export async function mountTestimonialsSections({
  mounts = document.querySelectorAll('[data-testimonials-mount]'),
  headingIdForIndex = (index) => (index === 0 ? 'testimonials-heading' : `testimonials-heading-${index}`),
  items,
} = {}) {
  const nodes = [...mounts];
  if (!nodes.length) return () => {};

  const resolved = await resolveTestimonials(items);
  nodes.forEach((mount, index) => {
    mount.outerHTML = renderTestimonialsSection({
      headingId: headingIdForIndex(index),
      items: resolved,
    });
  });
  return initTestimonialsCarousel();
}

function getVisibleCount() {
  if (window.matchMedia('(min-width: 64rem)').matches) return 3;
  if (window.matchMedia('(min-width: 40rem)').matches) return 2;
  return 1;
}

function removeLoopClones(track) {
  track.querySelectorAll('[data-testimonial-clone]').forEach((node) => node.remove());
}

function setupLoopTrack(track, realSlides, visibleCount) {
  removeLoopClones(track);

  const realCount = realSlides.length;
  const cloneCount = Math.min(visibleCount, realCount);

  const cloneAt = (sourceIndex) => {
    const clone = realSlides[sourceIndex].cloneNode(true);
    clone.removeAttribute('data-testimonial-slide');
    clone.dataset.testimonialClone = 'true';
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  };

  for (let i = realCount - cloneCount; i < realCount; i += 1) {
    track.insertBefore(cloneAt(i), realSlides[0]);
  }

  for (let i = 0; i < cloneCount; i += 1) {
    track.appendChild(cloneAt(i));
  }

  return cloneCount;
}

function initCarousel(root) {
  const track = root.querySelector('[data-testimonial-track]');
  const realSlides = [...root.querySelectorAll('[data-testimonial-slide]')];
  const dots = [...root.querySelectorAll('[data-testimonial-dot]')];
  const prevBtn = root.querySelector('[data-testimonial-prev]');
  const nextBtn = root.querySelector('[data-testimonial-next]');
  if (!track || !realSlides.length) return null;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const realCount = realSlides.length;
  const loopEnabled = !reducedMotion && realCount > 1;

  let visibleCount = getVisibleCount();
  let leadingCount = 0;

  if (loopEnabled) {
    leadingCount = setupLoopTrack(track, realSlides, visibleCount);
  }

  const getSlides = () => [...track.querySelectorAll('.testimonial-carousel-slide')];
  let slides = getSlides();
  let index = loopEnabled ? leadingCount : 0;
  let timerId = null;

  const maxIndex = () => (loopEnabled ? realCount + leadingCount : realCount - 1);

  const stepSize = () => {
    const slide = slides[loopEnabled ? leadingCount : 0];
    if (!slide) return 0;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    return slide.offsetWidth + gap;
  };

  const realIndex = () => {
    if (!loopEnabled) return index;
    let ri = index - leadingCount;
    while (ri < 0) ri += realCount;
    while (ri >= realCount) ri -= realCount;
    return ri;
  };

  const applyTransform = (animate) => {
    if (!animate) track.style.transition = 'none';
    track.style.transform = `translate3d(-${index * stepSize()}px, 0, 0)`;
    if (!animate) {
      void track.offsetHeight;
      track.style.transition = '';
    }
  };

  const normalizeLoop = () => {
    if (!loopEnabled) return;
    if (index >= leadingCount + realCount) {
      index -= realCount;
      applyTransform(false);
    } else if (index < leadingCount) {
      index += realCount;
      applyTransform(false);
    }
  };

  const show = (next) => {
    if (loopEnabled) {
      index = next;
    } else {
      const last = maxIndex();
      if (last < 0) return;
      if (next > last) index = 0;
      else if (next < 0) index = last;
      else index = next;
    }
    layout(true);
  };

  const layout = (animate = true) => {
    applyTransform(animate && !reducedMotion);
    slides.forEach((slide, i) => {
      const inView = i >= index && i < index + visibleCount;
      slide.setAttribute('aria-hidden', inView ? 'false' : 'true');
    });
    dots.forEach((dot, i) => {
      const active = i === realIndex();
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  const rebuildLoop = () => {
    if (!loopEnabled) return;
    const currentReal = realIndex();
    leadingCount = setupLoopTrack(track, realSlides, visibleCount);
    slides = getSlides();
    index = leadingCount + currentReal;
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const start = () => {
    if (reducedMotion || realCount < 2) return;
    stop();
    timerId = window.setInterval(() => show(index + 1), INTERVAL_MS);
  };

  const onResize = () => {
    const nextVisibleCount = getVisibleCount();
    if (loopEnabled && nextVisibleCount !== visibleCount) {
      visibleCount = nextVisibleCount;
      rebuildLoop();
    } else {
      visibleCount = nextVisibleCount;
    }
    layout(false);
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  if (loopEnabled) {
    track.addEventListener('transitionend', (event) => {
      if (event.target !== track || event.propertyName !== 'transform') return;
      normalizeLoop();
    });
  }

  dots.forEach((dot) => {
    dot.setAttribute('role', 'tab');
    dot.addEventListener('click', () => {
      const target = Number(dot.dataset.testimonialDot);
      if (!Number.isNaN(target)) {
        show(loopEnabled ? target + leadingCount : target);
        start();
      }
    });
  });

  prevBtn?.addEventListener('click', () => {
    show(index - 1);
    start();
  });
  nextBtn?.addEventListener('click', () => {
    show(index + 1);
    start();
  });

  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);

  if (reducedMotion) {
    track.style.transition = 'none';
  }

  layout(false);
  start();

  return {
    dispose: () => {
      stop();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}

export function initTestimonialsCarousel() {
  const apis = [];
  document.querySelectorAll('[data-testimonial-carousel]').forEach((root) => {
    const api = initCarousel(root);
    if (api) apis.push(api);
  });
  return () => apis.forEach((api) => api.dispose());
}
