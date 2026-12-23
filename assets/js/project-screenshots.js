/**
 * DSYNZ — Project screenshot pools for work page carousels.
 */
import { WORK_CASE_CARDS } from './work-content.js';

export const PROJECT_SCREENSHOTS = [
  'assets/images/screenshots/elite-vms-dashboard.png',
  'assets/images/screenshots/vms screenshot test.png',
  'assets/images/screenshots/vms screenshot test2.png',
  'assets/images/screenshots/WhatsApp Image 2026-05-27 at 6.05.14 PM.jpeg',
];

export function getWorkHeroSlides(cards = WORK_CASE_CARDS) {
  return cards.filter((card) => card.screenshot).map((card) => ({
    src: card.screenshot,
    alt: card.title,
  }));
}

/** Work hero stacked deck — first image (_1) per project in assets/images/work/ */
export const WORK_HERO_SLIDES = getWorkHeroSlides();

export const WORK_HERO_IMAGES = WORK_HERO_SLIDES.map((slide) => slide.src);
export const WORK_HERO_SLIDE_COUNT = WORK_HERO_SLIDES.length;
export const CAROUSEL_SLIDE_COUNT = 7;
export const CAROUSEL_INTERVAL_MS = 5000;
