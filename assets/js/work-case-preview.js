/**
 * DSYNZ — Work case card screenshot slide carousels
 */
import { WORK_CASE_CARDS } from './work-content.js';

const PREVIEW_INTERVAL_MS = 4500;

function collectImages(card) {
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

function buildPreviewFrame(images) {
  const frame = document.createElement('span');
  frame.className = 'work-case-preview-frame';
  frame.dataset.workCasePreview = '';
  frame.dataset.activeIndex = '0';

  const track = document.createElement('span');
  track.className = 'work-case-preview-track';

  images.forEach((image, index) => {
    const slide = document.createElement('span');
    slide.className = 'work-case-preview-slide';

    const img = document.createElement('img');
    img.className = 'work-case-screenshot-img';
    img.src = image.src;
    img.alt = image.alt;
    img.loading = index === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';

    slide.appendChild(img);
    track.appendChild(slide);
  });

  frame.appendChild(track);

  const dots = document.createElement('span');
  dots.className = 'work-case-preview-dots';
  dots.setAttribute('aria-hidden', 'true');
  images.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.className = `work-case-preview-dot${index === 0 ? ' is-active' : ''}`;
    dots.appendChild(dot);
  });
  frame.appendChild(dots);

  return frame;
}

function enhanceTrigger(trigger, images) {
  if (images.length < 2) return null;

  const existing = trigger.querySelector('[data-work-case-preview]');
  if (existing?.querySelector('.work-case-preview-track')) return existing;

  existing?.remove();
  trigger.querySelector('.work-case-screenshot-img')?.remove();

  const frame = buildPreviewFrame(images);
  const overlay = trigger.querySelector('.work-case-gallery-overlay');
  trigger.insertBefore(frame, overlay || null);

  return frame;
}

function createPreviewCarousel(frame, { startDelay = 0 } = {}) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = frame.querySelector('.work-case-preview-track');
  const dots = [...frame.querySelectorAll('.work-case-preview-dot')];
  const slideCount = frame.querySelectorAll('.work-case-preview-slide').length;
  if (!track || slideCount < 2) return null;

  let index = 0;
  let timerId = null;
  let startTimeoutId = null;

  const show = (next) => {
    index = next;
    frame.dataset.activeIndex = String(index);
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  };

  const tick = () => {
    show((index + 1) % slideCount);
  };

  const start = () => {
    if (reducedMotion) return;
    stop();
    timerId = window.setInterval(tick, PREVIEW_INTERVAL_MS);
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (startTimeoutId !== null) {
      window.clearTimeout(startTimeoutId);
      startTimeoutId = null;
    }
  };

  const scheduleStart = () => {
    stop();
    if (reducedMotion) return;
    startTimeoutId = window.setTimeout(start, startDelay);
  };

  show(0);
  scheduleStart();

  return { start: scheduleStart, stop };
}

export function getWorkCasePreviewIndex(trigger) {
  const frame = trigger.querySelector('[data-work-case-preview]');
  if (!frame?.dataset.activeIndex) {
    return parseInt(trigger.dataset.workGalleryIndex || '0', 10) || 0;
  }
  return parseInt(frame.dataset.activeIndex, 10) || 0;
}

export function initWorkCasePreviews(cards = WORK_CASE_CARDS) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const apis = [];

  cards.forEach((card, cardIndex) => {
    const images = collectImages(card);
    if (images.length < 2) return;

    const trigger = document.querySelector(`[data-work-gallery-open="${card.id}"]`);
    if (!trigger) return;

    const frame = enhanceTrigger(trigger, images);
    if (!frame) return;

    const api = createPreviewCarousel(frame, { startDelay: cardIndex * 700 });
    if (api) apis.push(api);
  });

  if (reducedMotion || !apis.length) {
    return () => apis.forEach((api) => api.stop());
  }

  const onVisibility = () => {
    apis.forEach((api) => {
      if (document.hidden) api.stop();
      else api.start();
    });
  };

  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    document.removeEventListener('visibilitychange', onVisibility);
    apis.forEach((api) => api.stop());
  };
}
