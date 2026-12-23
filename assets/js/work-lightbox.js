/**
 * DSYNZ — Work screenshot lightbox with project switcher
 */
import { WORK_CASE_CARDS } from './work-content.js';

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

function buildGalleries(cards = WORK_CASE_CARDS) {
  return cards.map((card) => ({
    id: card.id,
    title: card.title,
    projectType: card.previewProjectType || card.projectType,
    images: collectImages(card),
  })).filter((gallery) => gallery.images.length > 0);
}

function createLightboxShell() {
  const root = document.createElement('div');
  root.className = 'work-lightbox';
  root.id = 'work-lightbox';
  root.hidden = true;
  root.innerHTML = `
    <div class="work-lightbox-backdrop" data-work-lightbox-close tabindex="-1" aria-hidden="true"></div>
    <div
      class="work-lightbox-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-lightbox-title"
      aria-describedby="work-lightbox-counter"
    >
      <div class="work-lightbox-topbar">
        <div class="work-lightbox-work-nav" role="tablist" aria-label="Select project"></div>
        <button type="button" class="work-lightbox-close" data-work-lightbox-close aria-label="Close gallery">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>
          </svg>
        </button>
      </div>

      <header class="work-lightbox-header">
        <div class="work-lightbox-heading">
          <h2 class="work-lightbox-title" id="work-lightbox-title"></h2>
        </div>
      </header>

      <div class="work-lightbox-stage">
        <button type="button" class="work-lightbox-nav work-lightbox-nav--prev" data-work-lightbox-prev aria-label="Previous screenshot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <figure class="work-lightbox-figure">
          <img class="work-lightbox-image" id="work-lightbox-image" alt="" />
        </figure>
        <button type="button" class="work-lightbox-nav work-lightbox-nav--next" data-work-lightbox-next aria-label="Next screenshot">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>

      <p class="work-lightbox-counter" id="work-lightbox-counter"></p>
      <div class="work-lightbox-thumbs" role="tablist" aria-label="Screenshot thumbnails"></div>
    </div>
  `;
  document.body.appendChild(root);
  return root;
}

export function initWorkLightbox(cards = WORK_CASE_CARDS) {
  const galleries = buildGalleries(cards);
  if (!galleries.length) return;

  const galleryById = new Map(galleries.map((g) => [g.id, g]));
  const root = document.getElementById('work-lightbox') || createLightboxShell();

  const els = {
    root,
    title: root.querySelector('#work-lightbox-title'),
    image: root.querySelector('#work-lightbox-image'),
    counter: root.querySelector('#work-lightbox-counter'),
    workNav: root.querySelector('.work-lightbox-work-nav'),
    thumbs: root.querySelector('.work-lightbox-thumbs'),
    prev: root.querySelector('[data-work-lightbox-prev]'),
    next: root.querySelector('[data-work-lightbox-next]'),
  };

  let activeGalleryId = galleries[0].id;
  let activeIndex = 0;
  let lastFocus = null;

  const getActiveGallery = () => galleryById.get(activeGalleryId);

  const renderWorkNav = () => {
    els.workNav.innerHTML = galleries
      .map(
        (gallery) => `
        <button
          type="button"
          class="work-lightbox-work-btn${gallery.id === activeGalleryId ? ' is-active' : ''}"
          role="tab"
          aria-selected="${gallery.id === activeGalleryId}"
          data-work-lightbox-work="${gallery.id}"
        >
          <span class="work-lightbox-work-btn-type">${gallery.projectType}</span>
        </button>`
      )
      .join('');
  };

  const renderThumbs = () => {
    const gallery = getActiveGallery();
    if (!gallery) return;

    els.thumbs.innerHTML = gallery.images
      .map(
        (image, index) => `
        <button
          type="button"
          class="work-lightbox-thumb${index === activeIndex ? ' is-active' : ''}"
          role="tab"
          aria-selected="${index === activeIndex}"
          aria-label="Screenshot ${index + 1} of ${gallery.images.length}"
          data-work-lightbox-thumb="${index}"
        >
          <img src="${image.src}" alt="" loading="lazy" decoding="async" />
        </button>`
      )
      .join('');
  };

  const renderSlide = () => {
    const gallery = getActiveGallery();
    if (!gallery) return;

    const image = gallery.images[activeIndex];
    if (!image) return;

    els.title.textContent = gallery.title;
    els.image.src = image.src;
    els.image.alt = image.alt;
    els.counter.textContent = `Screenshot ${activeIndex + 1} of ${gallery.images.length}`;

    const single = gallery.images.length <= 1;
    els.prev.disabled = single;
    els.next.disabled = single;
    els.prev.hidden = single;
    els.next.hidden = single;

    renderWorkNav();
    renderThumbs();
  };

  const open = (galleryId, index = 0) => {
    if (!galleryById.has(galleryId)) return;

    lastFocus = document.activeElement;
    activeGalleryId = galleryId;
    activeIndex = Math.max(0, Math.min(index, galleryById.get(galleryId).images.length - 1));

    root.hidden = false;
    document.documentElement.classList.add('work-lightbox-open');
    renderSlide();
    els.root.querySelector('.work-lightbox-close')?.focus();
  };

  const close = () => {
    root.hidden = true;
    document.documentElement.classList.remove('work-lightbox-open');
    els.image.removeAttribute('src');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  const setGallery = (galleryId) => {
    if (!galleryById.has(galleryId)) return;
    activeGalleryId = galleryId;
    activeIndex = 0;
    renderSlide();
  };

  const step = (delta) => {
    const gallery = getActiveGallery();
    if (!gallery || gallery.images.length < 2) return;
    activeIndex = (activeIndex + delta + gallery.images.length) % gallery.images.length;
    renderSlide();
  };

  document.querySelectorAll('[data-work-gallery-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const galleryId = trigger.dataset.workGalleryOpen;
      const frame = trigger.querySelector('[data-work-case-preview]');
      const parsed = frame?.dataset.activeIndex ?? trigger.dataset.workGalleryIndex ?? '0';
      const index = parseInt(parsed, 10);
      open(galleryId, Number.isNaN(index) ? 0 : index);
    });
  });

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-work-lightbox-close]')) {
      close();
      return;
    }

    const workBtn = target.closest('[data-work-lightbox-work]');
    if (workBtn) {
      setGallery(workBtn.getAttribute('data-work-lightbox-work'));
      return;
    }

    const thumb = target.closest('[data-work-lightbox-thumb]');
    if (thumb) {
      activeIndex = parseInt(thumb.getAttribute('data-work-lightbox-thumb'), 10);
      renderSlide();
      return;
    }

    if (target.closest('[data-work-lightbox-prev]')) {
      step(-1);
      return;
    }

    if (target.closest('[data-work-lightbox-next]')) {
      step(1);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (root.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });
}
