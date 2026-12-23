/**
 * DSYNZ — Services hero capability flow map
 */

const AUTO_INTERVAL_MS = 4400;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initServicesHeroFlow() {
  const root = document.querySelector('[data-services-flow]');
  if (!root) return;

  const nodes = [...root.querySelectorAll('[data-service-flow-node]')];
  const titleEl = root.querySelector('[data-flow-title]');
  const textEl = root.querySelector('[data-flow-text]');
  const paths = [...root.querySelectorAll('[data-flow-path]')];
  if (!nodes.length || !titleEl || !textEl) return;

  const defaultTitle = titleEl.textContent;
  const defaultText = textEl.textContent;
  let activeIndex = 0;
  let autoTimer = null;
  let autoIndex = 1;
  let pointerInside = false;

  const setActive = (index, { fromAuto = false } = {}) => {
    if (index < 0 || index >= nodes.length) return;
    if (index === activeIndex && root.classList.contains('is-ready')) return;
    activeIndex = index;

    nodes.forEach((node, i) => {
      node.classList.toggle('is-active', i === index);
      node.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    paths.forEach((path) => {
      const targets = (path.dataset.flowTargets || '').split(',').map((v) => Number(v.trim()));
      path.classList.toggle('is-lit', targets.includes(index));
    });

    root.classList.add('is-ready');
    root.style.setProperty('--flow-index', String(index));

    const node = nodes[index];
    titleEl.textContent = node.dataset.title || defaultTitle;
    textEl.textContent = node.dataset.text || defaultText;

    root.classList.remove('is-switching');
    void root.offsetWidth;
    root.classList.add('is-switching');

    if (!fromAuto) {
      autoIndex = (index + 1) % nodes.length;
    }
  };

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  const startAuto = () => {
    if (prefersReducedMotion() || pointerInside) return;
    stopAuto();
    autoTimer = setInterval(() => {
      setActive(autoIndex, { fromAuto: true });
      autoIndex = (autoIndex + 1) % nodes.length;
    }, AUTO_INTERVAL_MS);
  };

  nodes.forEach((node, index) => {
    node.addEventListener('mouseenter', () => {
      stopAuto();
      setActive(index);
    });

    node.addEventListener('focus', () => {
      stopAuto();
      setActive(index);
    });

    node.addEventListener('click', () => {
      stopAuto();
      setActive(index);
      const href = node.dataset.href;
      if (href?.startsWith('#')) {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  root.addEventListener('mouseenter', () => {
    pointerInside = true;
    stopAuto();
  });

  root.addEventListener('mouseleave', () => {
    pointerInside = false;
    startAuto();
  });

  root.addEventListener('focusin', () => stopAuto());
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) {
      startAuto();
    }
  });

  setActive(0);
  startAuto();
}
