/**
 * DSYNZ — Project screenshot carousels
 * - Work hero: stacked card deck with auto-advance
 * - Work explore: crossfade carousel
 */
import {
  PROJECT_SCREENSHOTS,
  WORK_HERO_SLIDES,
  WORK_HERO_SLIDE_COUNT,
  CAROUSEL_SLIDE_COUNT,
  CAROUSEL_INTERVAL_MS,
  getWorkHeroSlides,
} from './project-screenshots.js';

const STACK_INTERVAL_MS = 4800;
const STACK_VISIBLE = 3;

function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function pickSlides(pool, count) {
  if (!pool.length) return [];
  const picks = [];
  const shuffled = shuffle(pool);
  for (let i = 0; i < count; i += 1) {
    picks.push(shuffled[i % shuffled.length]);
  }
  return picks;
}

function waitTransition(el, ms = 700) {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      el.removeEventListener('transitionend', onEnd);
      clearTimeout(fallback);
      resolve();
    };
    const onEnd = (event) => {
      if (event.target === el) finish();
    };
    el.addEventListener('transitionend', onEnd);
    const fallback = window.setTimeout(finish, ms);
  });
}

function createFadeCarousel(mount) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slides = pickSlides(PROJECT_SCREENSHOTS, CAROUSEL_SLIDE_COUNT);
  if (!slides.length) return null;

  mount.classList.add('project-carousel');
  mount.setAttribute('role', 'region');
  mount.setAttribute('aria-label', 'Project screenshots');
  mount.setAttribute('aria-live', reducedMotion ? 'polite' : 'off');

  const frame = document.createElement('div');
  frame.className = 'project-carousel-frame';

  const images = slides.map((src, index) => {
    const img = document.createElement('img');
    img.className = 'project-carousel-slide';
    img.src = src;
    img.alt = `DSYNX project screenshot ${index + 1}`;
    img.loading = index === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (index === 0) img.classList.add('is-active');
    frame.appendChild(img);
    return img;
  });

  mount.appendChild(frame);

  let index = 0;
  let timerId = null;

  const show = (next) => {
    images[index]?.classList.remove('is-active');
    index = next;
    images[index]?.classList.add('is-active');
  };

  const tick = () => {
    show((index + 1) % images.length);
  };

  const start = () => {
    if (reducedMotion || images.length < 2) return;
    stop();
    timerId = window.setInterval(tick, CAROUSEL_INTERVAL_MS);
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  document.addEventListener('visibilitychange', onVisibility);
  start();

  return {
    start,
    stop,
    dispose: () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      mount.replaceChildren();
      mount.classList.remove('project-carousel');
      mount.removeAttribute('role');
      mount.removeAttribute('aria-label');
      mount.removeAttribute('aria-live');
    },
  };
}

function createStackCarousel(mount, heroSlides = WORK_HERO_SLIDES) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slides = heroSlides.slice(0, heroSlides.length || WORK_HERO_SLIDE_COUNT);
  if (!slides.length) return null;

  mount.classList.add('work-hero-stack');
  mount.setAttribute('role', 'region');
  mount.setAttribute('aria-label', 'Project screenshot showcase');
  mount.setAttribute('aria-live', reducedMotion ? 'polite' : 'off');

  const deck = document.createElement('div');
  deck.className = 'work-hero-stack-deck';

  const cards = slides.map((slide, index) => {
    const card = document.createElement('article');
    card.className = 'work-hero-stack-card';
    card.dataset.slideIndex = String(index);

    const img = document.createElement('img');
    img.src = slide.src;
    img.alt = slide.alt;
    img.loading = index === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    card.appendChild(img);
    deck.appendChild(card);
    return card;
  });

  mount.appendChild(deck);

  let activeIndex = 0;
  let timerId = null;
  let advancing = false;

  const slotForCard = (cardIndex) => {
    const offset = (cardIndex - activeIndex + cards.length) % cards.length;
    return offset >= STACK_VISIBLE ? 'hidden' : String(offset);
  };

  const layout = () => {
    cards.forEach((card, index) => {
      card.dataset.slot = slotForCard(index);
    });
  };

  const advance = async () => {
    if (advancing || cards.length < 2) return;
    advancing = true;

    const front = cards[activeIndex];
    if (!reducedMotion) {
      front.classList.add('is-exiting');
      await waitTransition(front, 720);
      front.classList.remove('is-exiting');
    }

    activeIndex = (activeIndex + 1) % cards.length;
    layout();
    advancing = false;
  };

  const tick = () => {
    advance();
  };

  const start = () => {
    if (reducedMotion || cards.length < 2) return;
    stop();
    timerId = window.setInterval(tick, STACK_INTERVAL_MS);
  };

  const stop = () => {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  layout();
  document.addEventListener('visibilitychange', onVisibility);
  start();

  return {
    start,
    stop,
    dispose: () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      mount.replaceChildren();
      mount.classList.remove('work-hero-stack');
      mount.removeAttribute('role');
      mount.removeAttribute('aria-label');
      mount.removeAttribute('aria-live');
    },
  };
}

export function initProjectScreenshotCarousel(workCases) {
  const apis = [];
  const heroSlides = workCases ? getWorkHeroSlides(workCases) : WORK_HERO_SLIDES;

  document.querySelectorAll('[data-work-hero-stack]').forEach((mount) => {
    const api = createStackCarousel(mount, heroSlides);
    if (api) apis.push(api);
  });

  document.querySelectorAll('[data-project-carousel]').forEach((mount) => {
    const api = createFadeCarousel(mount);
    if (api) apis.push(api);
  });

  return () => apis.forEach((api) => api.dispose());
}
