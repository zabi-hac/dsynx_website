/**
 * DSYNZ — More work mosaic image preview modal
 */
import { MORE_WORK_MOSAIC } from './work-more-images.js';

function encodeAssetPath(path) {
  if (/^https?:\/\//i.test(path)) return path;
  const parts = path.split('/');
  const file = parts.pop();
  return `${parts.join('/')}/${encodeURIComponent(file)}`;
}

function buildImages(mosaic = MORE_WORK_MOSAIC) {
  return mosaic.map((image) => ({
    src: encodeAssetPath(image.src),
    alt: image.alt,
  }));
}

function createShell() {
  const root = document.createElement('div');
  root.className = 'work-mosaic-lightbox';
  root.id = 'work-mosaic-lightbox';
  root.hidden = true;
  root.innerHTML = `
    <div class="work-mosaic-lightbox-backdrop" data-mosaic-lightbox-close tabindex="-1" aria-hidden="true"></div>
    <div
      class="work-mosaic-lightbox-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-mosaic-lightbox-caption"
    >
      <button type="button" class="work-mosaic-lightbox-close" data-mosaic-lightbox-close aria-label="Close preview">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>
        </svg>
      </button>

      <div class="work-mosaic-lightbox-stage">
        <button type="button" class="work-mosaic-lightbox-nav work-mosaic-lightbox-nav--prev" data-mosaic-lightbox-prev aria-label="Previous image">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <figure class="work-mosaic-lightbox-figure">
          <img class="work-mosaic-lightbox-image" id="work-mosaic-lightbox-image" alt="" />
        </figure>
        <button type="button" class="work-mosaic-lightbox-nav work-mosaic-lightbox-nav--next" data-mosaic-lightbox-next aria-label="Next image">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>

      <p class="work-mosaic-lightbox-caption" id="work-mosaic-lightbox-caption"></p>
      <p class="work-mosaic-lightbox-counter" id="work-mosaic-lightbox-counter" aria-live="polite"></p>
    </div>
  `;
  document.body.appendChild(root);
  return root;
}

export function bindWorkMosaicLightbox(mount, mosaic = MORE_WORK_MOSAIC) {
  const images = buildImages(mosaic);
  if (!mount || !images.length) return null;

  const root = document.getElementById('work-mosaic-lightbox') || createShell();
  const els = {
    root,
    image: root.querySelector('#work-mosaic-lightbox-image'),
    caption: root.querySelector('#work-mosaic-lightbox-caption'),
    counter: root.querySelector('#work-mosaic-lightbox-counter'),
    prev: root.querySelector('[data-mosaic-lightbox-prev]'),
    next: root.querySelector('[data-mosaic-lightbox-next]'),
  };

  let activeIndex = 0;
  let lastFocus = null;

  const renderSlide = () => {
    const image = images[activeIndex];
    if (!image) return;

    els.image.src = image.src;
    els.image.alt = image.alt;
    els.caption.textContent = image.alt;
    els.counter.textContent = `${activeIndex + 1} / ${images.length}`;

    const single = images.length <= 1;
    els.prev.disabled = single;
    els.next.disabled = single;
    els.prev.hidden = single;
    els.next.hidden = single;
  };

  const open = (index) => {
    lastFocus = document.activeElement;
    activeIndex = Math.max(0, Math.min(index, images.length - 1));
    root.hidden = false;
    document.documentElement.classList.add('work-mosaic-lightbox-open');
    renderSlide();
    root.querySelector('.work-mosaic-lightbox-close')?.focus();
  };

  const close = () => {
    root.hidden = true;
    document.documentElement.classList.remove('work-mosaic-lightbox-open');
    els.image.removeAttribute('src');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  const step = (delta) => {
    if (images.length < 2) return;
    activeIndex = (activeIndex + delta + images.length) % images.length;
    renderSlide();
  };

  mount.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-mosaic-open]');
    if (!trigger || !mount.contains(trigger)) return;
    const index = parseInt(trigger.dataset.mosaicOpen, 10);
    open(Number.isNaN(index) ? 0 : index);
  });

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-mosaic-lightbox-close]')) {
      close();
      return;
    }

    if (target.closest('[data-mosaic-lightbox-prev]')) {
      step(-1);
      return;
    }

    if (target.closest('[data-mosaic-lightbox-next]')) {
      step(1);
    }
  });

  const onKeydown = (event) => {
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
  };

  document.addEventListener('keydown', onKeydown);

  return () => {
    document.removeEventListener('keydown', onKeydown);
    close();
  };
}
