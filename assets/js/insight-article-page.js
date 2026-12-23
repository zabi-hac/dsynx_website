/**
 * DSYNZ — Load a published insight from the portal onto blog article pages
 */
import {
  articleHref,
  articleSlugFromLocation,
  fetchPublishedPost,
  sanitizeBlogHtml,
  sitePrefix,
} from './blog-api.js';
import { getCategoryTitle, resolveCategoryIds } from './insights-content.js';
import { initInsightArticleShare } from './insight-article-share.js';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setMeta(selector, attribute, value) {
  if (!value) return;
  const node = document.querySelector(selector);
  if (node) node.setAttribute(attribute, value);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function upsertJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function siblingLink(post, label, prefix) {
  if (!post?.slug) return '';
  return `<a href="${articleHref(post.slug, prefix)}" class="insight-article-sibling">
    <span class="insight-article-sibling-label">${escapeHtml(label)}</span>
    <span class="insight-article-sibling-title">${escapeHtml(post.title || '')}</span>
  </a>`;
}

function renderArticle(post, prefix) {
  const categoryIds = resolveCategoryIds(post.categories || []);
  const categoryTags = categoryIds
    .map((id) => `<span class="insight-card-category">${escapeHtml(getCategoryTitle(id))}</span>`)
    .join('');
  const crumb = getCategoryTitle(categoryIds[0] || 'Insights');
  const body = sanitizeBlogHtml(post.body);
  const hero = post.hero
    ? `<figure class="insight-article-hero">
          <img src="${escapeHtml(post.hero)}" alt="${escapeHtml(post.title)}" width="1200" height="675" loading="eager" decoding="async" itemprop="image" />
        </figure>`
    : '';
  const siblings = [siblingLink(post.previous, 'Previous', prefix), siblingLink(post.next, 'Next', prefix)]
    .filter(Boolean)
    .join('');

  return `
      <div class="container-narrow section-padding">
        <nav class="article-breadcrumb text-sm text-muted mb-8" aria-label="Breadcrumb">
          <a href="${prefix}index.html" class="hover:text-brand">Home</a>
          <span aria-hidden="true"> / </span>
          <a href="${prefix}blog.html" class="hover:text-brand">Insights</a>
          <span aria-hidden="true"> / </span>
          <span class="text-[var(--color-text)]">${escapeHtml(crumb)}</span>
        </nav>
        ${categoryTags ? `<div class="insight-article-categories">${categoryTags}</div>` : ''}
        <h1 class="heading-display mt-6 text-balance" itemprop="headline">${escapeHtml(post.title)}</h1>
        ${post.subheading ? `<p class="insight-article-subheading">${escapeHtml(post.subheading)}</p>` : ''}
        <p class="mt-4 text-sm text-muted">
          <time datetime="${escapeHtml(post.dateIso)}" itemprop="datePublished">${escapeHtml(post.date)}</time>
          · ${escapeHtml(post.author || 'DSYNZ Insights')}
        </p>
        ${hero}
        <div class="insight-article-body mt-10 space-y-6 text-lead text-muted" itemprop="articleBody">${body}</div>
        ${siblings ? `<nav class="insight-article-siblings" aria-label="More insights">${siblings}</nav>` : ''}
        <div class="insight-article-actions">
          <a href="${prefix}blog.html" class="btn-secondary">All insights</a>
          <a href="${prefix}services.html" class="btn-secondary">Explore what we do</a>
          <a href="${prefix}contact.html" class="btn-primary">Get in touch</a>
        </div>
      </div>`;
}

function renderUnavailable(prefix, message) {
  return `
      <div class="container-narrow section-padding">
        <nav class="article-breadcrumb text-sm text-muted mb-8" aria-label="Breadcrumb">
          <a href="${prefix}index.html" class="hover:text-brand">Home</a>
          <span aria-hidden="true"> / </span>
          <a href="${prefix}blog.html" class="hover:text-brand">Insights</a>
        </nav>
        <h1 class="heading-display mt-6 text-balance">Insight not available</h1>
        <p class="insight-article-subheading">${escapeHtml(message)}</p>
        <div class="insight-article-actions">
          <a href="${prefix}blog.html" class="btn-primary">All insights</a>
        </div>
      </div>`;
}

function applyPageMeta(post) {
  const pathSlug = post.slug;
  const pageUrl = `https://dsynz.com/blog/${pathSlug}.html`;
  const title = `${post.title} | DSYNZ Insights`;
  const description = post.tldr || post.subheading || post.title;

  document.title = title;
  document.documentElement.dataset.pageTitle = title;
  document.documentElement.dataset.pageDescription = description;
  document.documentElement.dataset.pageUrl = pageUrl;

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', post.title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', pageUrl);
  setMeta('meta[property="og:image"]', 'content', post.hero || '');
  setMeta('meta[name="twitter:title"]', 'content', post.title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setCanonical(pageUrl);

  upsertJsonLd('insight-article-schema', {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description,
    url: pageUrl,
    datePublished: post.dateIso,
    image: post.hero || undefined,
    author: { '@type': 'Organization', name: post.author || 'DSYNZ' },
    publisher: {
      '@type': 'Organization',
      name: 'DSYNZ',
      logo: { '@type': 'ImageObject', url: 'https://dsynz.com/assets/favicon/android-chrome-512x512.png' },
    },
  });

  upsertJsonLd('insight-article-breadcrumbs', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dsynz.com/' },
      { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://dsynz.com/blog.html' },
      { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
    ],
  });
}

function reinitShare() {
  document.querySelector('[data-insight-article-share]')?.remove();
  initInsightArticleShare();
}

let articleBooted = false;

export async function initInsightArticlePage() {
  const article = document.querySelector('.insight-article-page');
  if (!article || articleBooted) return;
  articleBooted = true;

  const prefix = sitePrefix();
  const slug = articleSlugFromLocation();
  const isShell = article.hasAttribute('data-insight-article-shell');

  if (!slug) {
    if (isShell) article.innerHTML = renderUnavailable(prefix, 'This insight could not be found.');
    return;
  }

  try {
    const post = await fetchPublishedPost(slug);
    if (!post) {
      if (isShell) {
        article.innerHTML = renderUnavailable(prefix, 'This insight is not published yet.');
      }
      return;
    }

    article.innerHTML = renderArticle(post, prefix);
    applyPageMeta(post);
    reinitShare();
  } catch (err) {
    console.warn('[DSYNZ] Portal article unavailable', err);
    if (isShell) {
      article.innerHTML = renderUnavailable(
        prefix,
        'This insight could not be loaded right now. Please try again shortly.'
      );
    }
  }
}

function bootInsightArticlePage() {
  if (!document.querySelector('.insight-article-page')) return;
  initInsightArticlePage();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootInsightArticlePage);
} else {
  bootInsightArticlePage();
}
