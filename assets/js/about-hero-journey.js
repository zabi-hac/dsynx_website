/**
 * DSYNZ — About hero orbit phrase cycling
 */

const AUTO_INTERVAL_MS = 3800;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initAboutHeroJourney() {
  const root = document.querySelector('[data-about-journey]');
  if (!root) return;

  const nodes = [...root.querySelectorAll('[data-about-journey-node]')];
  if (!nodes.length) return;

  let activeIndex = 0;
  let autoTimer = null;
  let pointerInside = false;

  const setActive = (index) => {
    activeIndex = index;
    root.style.setProperty('--journey-step', String(index));
    nodes.forEach((node, i) => {
      node.classList.toggle('is-active', i === index);
    });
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
      setActive((activeIndex + 1) % nodes.length);
    }, AUTO_INTERVAL_MS);
  };

  nodes.forEach((node, index) => {
    node.addEventListener('mouseenter', () => {
      stopAuto();
      setActive(index);
    });
    node.addEventListener('focusin', () => {
      stopAuto();
      setActive(index);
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

  setActive(0);
  startAuto();
}
