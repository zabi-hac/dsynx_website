/**
 * DSYNZ — Inner page enhancements
 */
import { initProcessGrowthStage } from './process-page.js';
import { initCoreServicesStage } from './services-page.js';
import { initInsightsFilters } from './insights-page.js';
import { initFAQ } from './interactions.js';
import { initWorkExploreCollage } from './work-explore-collage.js';
import { mountTestimonialsSections } from './testimonials-carousel.js';
import { mountWorkContent } from './work-page.js';

async function mountTestimonials(items) {
  return mountTestimonialsSections({
    headingIdForIndex: (index) =>
      index === 0 ? 'work-testimonials-heading' : `work-testimonials-heading-${index}`,
    items,
  });
}

async function initWorkPage() {
  const { cases, mosaic, testimonials } = await mountWorkContent();

  initWorkExploreCollage(mosaic);

  await Promise.all([
    import('./project-screenshot-carousel.js')
      .then((m) => m.initProjectScreenshotCarousel(cases))
      .catch((err) => console.warn('[DSYNZ] Project carousel failed to load', err)),
    import('./work-case-preview.js')
      .then((m) => m.initWorkCasePreviews(cases))
      .catch((err) => console.warn('[DSYNZ] Work case previews failed to load', err)),
    import('./work-lightbox.js')
      .then((m) => m.initWorkLightbox(cases))
      .catch((err) => console.warn('[DSYNZ] Work lightbox failed to load', err)),
  ]);

  await mountTestimonials(testimonials || undefined);
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.documentElement.dataset.page;
  if (!page || page === 'home') return;

  initFAQ();

  if (page === 'services') {
    initCoreServicesStage();
  } else if (page === 'work') {
    initWorkPage().catch((err) => console.warn('[DSYNZ] Work page failed to load', err));
    return;
  } else if (page === 'process') {
    initProcessGrowthStage();
  } else if (page === 'about') {
    import('./about-hero-journey.js')
      .then((m) => m.initAboutHeroJourney())
      .catch((err) => console.warn('[DSYNZ] About hero journey failed to load', err));
  } else if (page === 'blog') {
    initInsightsFilters();
  }

  mountTestimonials().catch((err) => console.warn('[DSYNZ] Testimonials failed to load', err));
});
