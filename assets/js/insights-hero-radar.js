/**
 * DSYNZ — Insights hero interactive topic radar
 */

const AUTO_INTERVAL_MS = 4200;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initInsightsHeroRadar() {
  const root = document.querySelector('[data-insights-radar]');
  if (!root) return;

  const stage = root.querySelector('[data-insights-radar-stage]');
  const blips = [...root.querySelectorAll('[data-insight-radar-blip]')];
  const titleEl = root.querySelector('[data-radar-title]');
  const textEl = root.querySelector('[data-radar-text]');
  if (!stage || !blips.length || !titleEl || !textEl) return;

  const defaultTitle = titleEl.textContent;
  const defaultText = textEl.textContent;
  let activeIndex = -1;
  let autoTimer = null;
  let autoIndex = 0;
  let pointerInside = false;

  const setActive = (index, { fromAuto = false } = {}) => {
    if (index === activeIndex) return;
    activeIndex = index;

    blips.forEach((blip, i) => {
      blip.classList.toggle('is-active', i === index);
    });

    root.classList.toggle('is-topic-active', index >= 0);

    if (index < 0) {
      titleEl.textContent = defaultTitle;
      textEl.textContent = defaultText;
      return;
    }

    const blip = blips[index];
    titleEl.textContent = blip.dataset.title || defaultTitle;
    textEl.textContent = blip.dataset.text || defaultText;

    if (!fromAuto) {
      autoIndex = (index + 1) % blips.length;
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
      autoIndex = (autoIndex + 1) % blips.length;
    }, AUTO_INTERVAL_MS);
  };

  blips.forEach((blip, index) => {
    blip.addEventListener('mouseenter', () => {
      stopAuto();
      setActive(index);
    });

    blip.addEventListener('focus', () => {
      stopAuto();
      setActive(index);
    });

    blip.addEventListener('click', () => {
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
    setActive(-1);
    startAuto();
  });

  root.addEventListener('focusin', () => stopAuto());
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) {
      setActive(-1);
      startAuto();
    }
  });

  if (!prefersReducedMotion()) {
    stage.addEventListener('mousemove', (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
      stage.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`);
    });

    stage.addEventListener('mouseleave', () => {
      stage.style.setProperty('--tilt-x', '0deg');
      stage.style.setProperty('--tilt-y', '0deg');
    });
  }

  startAuto();
}
