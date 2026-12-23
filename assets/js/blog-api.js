/**
 * DSYNZ — Public blog API (portal.dsynz.com)
 */
import { SITE_PORTAL } from './site-config.js';
import { resolveCategoryIds } from './insights-content.js';

const FETCH_TIMEOUT_MS = 12000;

const ALLOWED_TAGS = new Set([
  'P', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'A', 'STRONG', 'EM', 'B', 'I', 'U', 'S',
  'BLOCKQUOTE', 'BR', 'HR', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD',
  'IMG', 'FIGURE', 'FIGCAPTION', 'SPAN', 'DIV',
]);

const URL_ATTRS = new Set(['href', 'src']);

export function sitePrefix() {
  const path = (window.location.pathname || '').replace(/\\/g, '/');
  return path.includes('/blog/') ? '../' : '';
}

export function articleHref(slug, prefix = sitePrefix()) {
  return `${prefix}blog/${encodeURIComponent(slug)}.html`;
}

export function articleSlugFromLocation() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get('slug') || '').trim();
  if (fromQuery) return fromQuery;

  const path = (window.location.pathname || '').replace(/\\/g, '/');
  const file = decodeURIComponent(path.split('/').pop() || '');
  const slug = file.replace(/\.html$/i, '');
  if (!slug || slug === 'article') return '';
  return slug;
}

function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function unwrapPost(payload) {
  if (!payload || typeof payload !== 'object') return null;
  if (payload.slug || payload.title) return payload;
  if (payload.data && (payload.data.slug || payload.data.title)) return payload.data;
  return null;
}

function tagList(tags) {
  if (!Array.isArray(tags)) return [];
  return tags
    .map((tag) => {
      if (typeof tag === 'string') return { name: tag, slug: tag };
      return {
        name: tag?.name || '',
        slug: tag?.slug || '',
      };
    })
    .filter((tag) => tag.name || tag.slug);
}

function isSafeUrl(value, { allowMailto = false } = {}) {
  if (!value) return false;
  try {
    const url = new URL(value, window.location.origin);
    if (url.protocol === 'http:' || url.protocol === 'https:') return true;
    if (allowMailto && url.protocol === 'mailto:') return true;
  } catch {
    return false;
  }
  return false;
}

function sanitizeAttribute(name, value, tagName) {
  const attr = name.toLowerCase();
  if (attr.startsWith('on') || attr === 'srcset') return null;
  if (URL_ATTRS.has(attr)) {
    if (!isSafeUrl(value, { allowMailto: tagName === 'A' && attr === 'href' })) return null;
    return value;
  }
  if (['alt', 'title', 'class', 'width', 'height', 'loading', 'colspan', 'rowspan', 'rel', 'target'].includes(attr)) {
    return value;
  }
  return null;
}

export function sanitizeBlogHtml(html) {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(String(html), 'text/html');

  const clean = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.COMMENT_NODE) {
        child.remove();
        return;
      }
      if (child.nodeType === Node.TEXT_NODE) return;
      if (child.nodeType !== Node.ELEMENT_NODE) {
        child.remove();
        return;
      }

      const tagName = child.tagName;
      if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'OBJECT', 'EMBED', 'FORM', 'INPUT', 'TEXTAREA'].includes(tagName)) {
        child.remove();
        return;
      }
      if (!ALLOWED_TAGS.has(tagName)) {
        const parent = child.parentNode;
        while (child.firstChild) parent.insertBefore(child.firstChild, child);
        child.remove();
        return;
      }

      [...child.attributes].forEach((attribute) => {
        const next = sanitizeAttribute(attribute.name, attribute.value, tagName);
        if (next == null) child.removeAttribute(attribute.name);
        else child.setAttribute(attribute.name, next);
      });

      if (tagName === 'A') {
        child.setAttribute('rel', 'noopener noreferrer');
        if (child.getAttribute('target') === '_blank') {
          child.setAttribute('target', '_blank');
        } else {
          child.removeAttribute('target');
        }
      }

      clean(child);
    });
  };

  clean(doc.body);
  return doc.body.innerHTML;
}

function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  return fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal: controller.signal,
  }).finally(() => window.clearTimeout(timer));
}

export function mapPortalPost(post) {
  const tags = tagList(post?.tags);
  const categories = tags.map((tag) => tag.name || tag.slug);
  const tagSlugs = tags.map((tag) => tag.slug).filter(Boolean);

  return {
    slug: post?.slug || '',
    title: post?.title || '',
    subheading: post?.subtitle || '',
    tldr: post?.excerpt || post?.description || '',
    image: post?.thumbnail_url || post?.hero_url || post?.image_url || '',
    hero: post?.hero_url || post?.image_url || post?.thumbnail_url || '',
    date: post?.published_at_label || '',
    dateIso: post?.published_at || '',
    author: post?.author_name || 'DSYNZ Insights',
    categories,
    tagSlugs,
    categoryIds: resolveCategoryIds(categories.concat(tagSlugs)),
    body: post?.body || '',
    previous: post?.previous || null,
    next: post?.next || null,
  };
}

export async function fetchPublishedPosts({ tag, perPage = 48 } = {}) {
  const url = new URL(SITE_PORTAL.publicBlogUrl);
  url.searchParams.set('per_page', String(perPage));
  if (tag) url.searchParams.set('tag', tag);

  const response = await fetchWithTimeout(url.toString());
  if (!response.ok) {
    throw new Error(`Blog list failed (${response.status})`);
  }

  const payload = await response.json();
  return unwrapList(payload).map(mapPortalPost).filter((post) => post.slug);
}

export async function fetchPublishedPost(slug) {
  const safeSlug = encodeURIComponent(slug);
  const response = await fetchWithTimeout(`${SITE_PORTAL.publicBlogUrl}/${safeSlug}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Blog post failed (${response.status})`);
  }

  const post = unwrapPost(await response.json());
  return post ? mapPortalPost(post) : null;
}
