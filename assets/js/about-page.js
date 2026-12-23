/**
 * DSYNZ — About page (about.html)
 */
import { svgIcon } from './components.js';
import {
  ABOUT_DIFFERENCE_CARDS,
  ABOUT_VALUES,
  ABOUT_CLIENT_TYPES,
  ABOUT_HERO_PHRASES,
} from './about-content.js';

function orbitAngles(count) {
  return Array.from({ length: count }, (_, index) => {
    const degrees = -90 + (360 / count) * index;
    return `${degrees}deg`;
  });
}

const ABOUT_PHRASE_ANGLES = orbitAngles(ABOUT_HERO_PHRASES.length);

function renderAboutHeroVisual() {
  const nodes = ABOUT_HERO_PHRASES.map((item, index) => {
    const angle = ABOUT_PHRASE_ANGLES[index];
    const isFirst = index === 0;
    return `
    <li
      class="about-journey-node${isFirst ? ' is-active' : ''}"
      style="--orbit-angle:${angle}"
      data-about-journey-node
      tabindex="0"
    >
      <span class="about-journey-node-card about-journey-phrase-card">
        <span class="about-journey-node-icon" aria-hidden="true">${svgIcon(item.icon, 'about-journey-icon-svg')}</span>
        <span class="about-journey-phrase-text">${item.phrase}</span>
      </span>
    </li>`;
  }).join('');

  return `
    <div class="about-hero-journey reveal" data-about-journey aria-label="DSYNZ principles" style="--journey-step:0">
      <div class="about-hero-orbit-wrap" aria-hidden="true">
        <div class="about-hero-orbit-backdrop">
          <span class="about-hero-orbit-ring about-hero-orbit-ring--outer"></span>
          <span class="about-hero-orbit-ring about-hero-orbit-ring--inner"></span>
          <span class="about-hero-orbit-scanner"></span>
        </div>
        <svg class="about-hero-orbit-svg" viewBox="0 0 320 320" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="about-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="rgba(124, 58, 237, 0.15)"></stop>
              <stop offset="45%" stop-color="rgba(124, 58, 237, 0.75)"></stop>
              <stop offset="100%" stop-color="rgba(196, 181, 253, 0.95)"></stop>
            </linearGradient>
          </defs>
          <circle class="about-hero-orbit-track" cx="160" cy="160" r="140"></circle>
          <circle class="about-hero-orbit-progress" cx="160" cy="160" r="140"></circle>
        </svg>
        <div class="about-hero-orbit-core">
          <span class="about-hero-orbit-core-glow"></span>
          <span class="about-hero-orbit-core-ring"></span>
          <span class="about-hero-orbit-core-mark" aria-hidden="true">D</span>
        </div>
        <ol class="about-hero-orbit-nodes">${nodes}</ol>
      </div>
    </div>`;
}

function renderAboutDifferenceCard(item, index) {
  return `
    <article class="about-diff-card reveal" data-stagger="${index % 3}" role="listitem" tabindex="0">
      <div class="about-diff-flip">
        <div class="about-diff-face about-diff-face-front">
          <span class="about-diff-icon" aria-hidden="true">${svgIcon(item.icon, 'about-diff-icon-svg')}</span>
          <h3 class="about-diff-title">${item.title}</h3>
        </div>
        <div class="about-diff-face about-diff-face-back">
          <p class="about-diff-text">${item.text}</p>
        </div>
      </div>
    </article>
  `;
}

export function renderAboutHero() {
  return `
    <section class="page-hero page-hero-about" aria-labelledby="page-hero-title">
      <div class="page-hero-bg" aria-hidden="true">
        <div class="hero-mesh hero-mesh-animated"></div>
        <div class="section-grid-overlay"></div>
        <div class="floating-accent floating-accent-1" aria-hidden="true"></div>
        <div class="floating-accent floating-accent-2" aria-hidden="true"></div>
      </div>
      <div class="container-wide page-hero-inner">
        <div class="grid-12 page-hero-grid items-center">
          <div class="col-12 lg:col-7">
            <p class="eyebrow reveal">About DSYNZ</p>
            <h1 id="page-hero-title" class="heading-display mt-6 text-balance reveal">We design technology that helps businesses grow stronger.</h1>
            <p class="text-lead mt-8 max-w-2xl text-muted reveal">DSYNZ is a strategy-led technology partner for growing businesses. We help ambitious people and companies clarify ideas, design purposeful digital products, and build systems that create real business value.</p>
            <div class="page-hero-actions mt-10 flex flex-wrap gap-4 reveal">
              <a href="contact.html" class="btn-primary btn-magnetic" data-magnetic>Start with Clarity</a>
              <a href="services.html" class="btn-secondary btn-magnetic" data-magnetic>Explore What We Do</a>
            </div>
          </div>
          <aside class="col-12 lg:col-5 hero-visual-col page-hero-visual-col" aria-hidden="true">
            ${renderAboutHeroVisual()}
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function renderAboutPage() {
  const differenceCards = ABOUT_DIFFERENCE_CARDS.map(renderAboutDifferenceCard).join('');
  const valueCards = ABOUT_VALUES.map(
    (value, i) => `
    <article class="about-value-card reveal" data-stagger="${i % 4}" role="listitem">
      <span class="about-value-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <h3 class="about-value-title">${value.title}</h3>
      <p class="about-value-text">${value.text}</p>
    </article>`
  ).join('');
  const clientList = ABOUT_CLIENT_TYPES.map((item) => `<li>${item}</li>`).join('');

  return `
    <section class="section-editorial about-who" aria-labelledby="about-who-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="about-who-heading" class="heading-section text-balance">Not just a design company. Not just a development company.</h2>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 space-y-6 reveal">
            <p class="text-lead text-muted">DSYNZ may sound like “designs,” but for us, design means more than visuals.</p>
            <p class="text-lead">It means creating with purpose.</p>
            <p class="text-lead text-muted">It means shaping ideas, products, services, systems, and digital experiences that help businesses become stronger, clearer, and more competitive.</p>
            <p class="text-lead text-muted">Established in 2011, DSYNZ has evolved from a design and development company into a strategy-led technology partner for growing businesses.</p>
            <p class="text-lead">Today, we combine business understanding, product thinking, design, and technology to help clients build solutions that create long-term value.</p>
            <blockquote class="positioning-highlight">
              <p>We do not just build what is requested. We help clients understand what should be built, why it matters, and how it can create value.</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>

    <section id="about-why" class="section-editorial bg-elevated" aria-labelledby="about-why-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split items-center">
          <div class="col-12 lg:col-6 reveal">
            <h2 id="about-why-heading" class="heading-section text-balance">Why we exist.</h2>
            <p class="mt-6 text-lead text-muted">Many businesses have potential, but their technology does not match that potential.</p>
            <p class="mt-6 text-lead text-muted">They may have ideas, but no clear roadmap.</p>
            <p class="mt-6 text-lead text-muted">They may have websites, apps, or systems, but those tools may not support real growth.</p>
            <p class="mt-6 text-lead text-muted">They may be working with disconnected processes, unclear digital direction, or technology that creates more confusion than progress.</p>
            <p class="mt-6 text-lead">DSYNZ exists to help businesses move from “just getting by” to becoming sharper, stronger, future-ready, and difficult to beat in their market.</p>
            <blockquote class="positioning-highlight mt-10">
              <p>Businesses succeed when they use technology to plan, design, and build products, services, and systems that solve meaningful problems.</p>
            </blockquote>
          </div>
          <aside class="col-12 lg:col-5 lg:col-start-8 reveal" aria-hidden="true">
            <div class="about-why-visual">
              <p class="about-why-visual-label">From confusion to clarity</p>
              <div class="about-why-visual-flow">
                <span class="about-why-visual-node">Unclear goals</span>
                <span class="about-why-visual-arrow" aria-hidden="true"></span>
                <span class="about-why-visual-node about-why-visual-node--brand">Better questions</span>
                <span class="about-why-visual-arrow" aria-hidden="true"></span>
                <span class="about-why-visual-node about-why-visual-node--brand">Meaningful solutions</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section id="about-mission" class="section-editorial" aria-labelledby="about-mission-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 gap-y-12 lg:gap-x-12">
          <div class="col-12 lg:col-6 reveal">
            <h2 id="about-mission-heading" class="heading-section text-balance">Our mission.</h2>
            <p class="about-statement mt-8 text-lead">Our mission is to help ambitious people and businesses grow by clarifying their ideas, designing purposeful solutions, and building technology that creates real value.</p>
          </div>
          <div class="col-12 lg:col-6 reveal">
            <p class="text-lead text-muted">We believe technology should not be built for the sake of building. It should support business clarity, better operations, stronger customer experience, and long-term growth.</p>
            <p class="mt-6 text-lead">Every solution should have a reason, a purpose, and a path to value.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="about-vision" class="section-editorial bg-elevated" aria-labelledby="about-vision-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 gap-y-12 lg:gap-x-12">
          <div class="col-12 lg:col-6 reveal">
            <h2 id="about-vision-heading" class="heading-section text-balance">Our vision.</h2>
            <p class="about-statement mt-8 text-lead">To become an internationally respected and highly profitable digital product and solutions company known for designing purposeful technology that helps ambitious businesses grow, compete, and lead.</p>
          </div>
          <div class="col-12 lg:col-6 reveal">
            <p class="text-lead text-muted">We are building DSYNZ as a long-term brand with strong systems, reliable delivery, meaningful products, and a team that can create value beyond founder dependency.</p>
            <p class="mt-6 text-lead">Our goal is not to be another agency.</p>
            <p class="mt-6 text-lead text-muted">Our goal is to become a respected technology and growth partner for businesses that want to become unbeatable at what they do.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="about-difference" class="section-editorial" aria-labelledby="about-difference-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="about-difference-heading" class="heading-section text-balance">Our difference is how we think before we build.</h2>
          <p class="mt-6 text-lead text-muted">Many companies can build a website, app, or system. The real difference is knowing what should be built and why.</p>
        </div>
        <div class="about-diff-grid mt-14 reveal" role="list">${differenceCards}</div>
      </div>
    </section>

    <section id="about-founder" class="section-editorial bg-elevated" aria-labelledby="about-founder-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="about-founder-heading" class="heading-section text-balance">Built on cross-industry business and product thinking.</h2>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 space-y-6 reveal">
            <p class="text-lead text-muted">DSYNZ is shaped by founder-led thinking and more than two decades of experience across business, product development, marketing, digital systems, travel technology, consulting, and technology-led problem solving.</p>
            <p class="text-lead">This experience helps us look beyond surface-level requirements.</p>
            <p class="text-lead text-muted">We do not see a website as just a website.</p>
            <p class="text-lead text-muted">We do not see an app as just an app.</p>
            <p class="text-lead">We look at the business behind it, the users who will interact with it, and the value it should create.</p>
            <blockquote class="positioning-highlight">
              <p>The goal behind DSYNZ is simple: build a strong, respected, and highly profitable technology brand that helps clients use digital solutions with clarity, purpose, and growth in mind.</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>

    <section id="about-values" class="section-editorial" aria-labelledby="about-values-heading" data-section>
      <div class="container-wide">
        <div class="max-w-3xl reveal">
          <h2 id="about-values-heading" class="heading-section text-balance">The values that guide our work.</h2>
          <p class="mt-6 text-lead text-muted">Our values shape how we think, work, communicate, and build.</p>
        </div>
        <div class="about-values-grid mt-14 reveal" role="list">${valueCards}</div>
      </div>
    </section>

    <section id="about-clients" class="section-editorial" aria-labelledby="about-clients-heading" data-section>
      <div class="container-wide">
        <div class="grid-12 editorial-split">
          <div class="col-12 lg:col-5 reveal">
            <h2 id="about-clients-heading" class="heading-section text-balance">Built for ambitious businesses ready to grow.</h2>
          </div>
          <div class="col-12 lg:col-6 lg:col-start-7 reveal">
            <p class="text-lead text-muted">DSYNZ works best with people and businesses who want more than average digital execution.</p>
            <p class="mt-6 text-lead font-semibold text-[var(--color-text)]">We work with:</p>
            <ul class="about-client-list mt-4">${clientList}</ul>
            <p class="mt-8 text-lead text-muted">We are industry-flexible, but growth-focused.</p>
            <p class="mt-6 text-lead">The right client is not defined only by size or sector. It is defined by ambition.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}
