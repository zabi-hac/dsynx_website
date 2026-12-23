/**
 * DSYNZ — Work explore asymmetric mosaic collage
 */
import { MORE_WORK_MOSAIC } from './work-more-images.js';
import { bindWorkMosaicLightbox } from './work-mosaic-lightbox.js';

function encodeAssetPath(path) {
  if (/^https?:\/\//i.test(path)) return path;
  const parts = path.split('/');
  const file = parts.pop();
  return `${parts.join('/')}/${encodeURIComponent(file)}`;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function mosaicAspect(image) {
  if (image.aspectRatio === '4:5' || image.src.includes('_4x5')) return '4 / 5';
  if (image.aspectRatio === '16:9' || image.src.includes('_16x9')) return '16 / 9';
  if (image.aspectRatio === '1:1' || image.src.includes('_1x1')) return '1 / 1';
  return '4 / 3';
}

function renderCollageItem(image, index) {
  const src = encodeAssetPath(image.src);
  const priority = index < 3 ? ' fetchpriority="high"' : '';
  const alt = escapeHtml(image.alt || 'DSYNZ project visual');
  return `
    <button
      type="button"
      class="work-collage-item"
      data-mosaic-open="${index}"
      aria-label="Preview ${alt}"
      role="listitem"
      style="--mosaic-aspect:${mosaicAspect(image)}"
    >
      <img
        src="${escapeHtml(src)}"
        alt="${alt}"
        loading="eager"
        decoding="async"
        draggable="false"${priority}
      />
    </button>`;
}

function preloadMosaicImages(images) {
  images.forEach(({ src }) => {
    const img = new Image();
    img.src = encodeAssetPath(src);
  });
}

export function initWorkExploreCollage(images = MORE_WORK_MOSAIC) {
  const mount = document.querySelector('[data-work-explore-collage]');
  const mosaic = Array.isArray(images) && images.length ? images : MORE_WORK_MOSAIC;
  if (!mount || !mosaic.length) return null;

  const columns = [[], [], []];
  mosaic.forEach((image, index) => {
    const column = Number.isInteger(image.column) ? image.column % 3 : index % 3;
    columns[column]?.push({ image, index });
  });

  mount.classList.add('work-mosaic', 'is-visible', 'work-mosaic-ready');
  mount.classList.remove('reveal');
  mount.setAttribute('role', 'list');
  mount.setAttribute('aria-label', 'Project visual collage');

  mount.innerHTML = columns
    .map(
      (items, columnIndex) => `
    <div class="work-mosaic-col" data-mosaic-col="${columnIndex}" role="presentation">
      ${items.map(({ image, index }) => renderCollageItem(image, index)).join('')}
    </div>`
    )
    .join('');

  preloadMosaicImages(mosaic);
  const unbindLightbox = bindWorkMosaicLightbox(mount, mosaic);
  window.dispatchEvent(new CustomEvent('dsynz:work-mosaic-ready', { detail: { mount } }));

  return () => {
    unbindLightbox?.();
    mount.replaceChildren();
    mount.classList.remove('work-mosaic');
    mount.removeAttribute('role');
    mount.removeAttribute('aria-label');
  };
}
