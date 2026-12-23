/**
 * DSYNZ — Inline share controls on blog article pages
 */

function getShareMeta() {
  const title =
    document.querySelector('[itemprop="headline"]')?.textContent?.trim() ||
    document.title.replace(/\s*\|\s*DSYNZ.*$/i, '').trim();
  const url = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
  return { title, url };
}

function buildShareLinks(title, url) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const body = encodeURIComponent(`${title}\n\nRead more: ${url}`);
  const encodedText = encodeURIComponent(`${title} - ${url}`);
  return {
    email: `mailto:?subject=${encodedTitle}&body=${body}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedText}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
  };
}

const ICONS = {
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75m9 2.25H18a2.25 2.25 0 012.25 2.25v9.75A2.25 2.25 0 0118 21.75h-7.5A2.25 2.25 0 018.25 19.5v-1.5"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
};

const SHARE_OPTIONS = [
  { action: 'email', label: 'Email', icon: ICONS.email },
  { action: 'copy', label: 'Copy link', icon: ICONS.copy },
  { action: 'linkedin', label: 'LinkedIn', icon: ICONS.linkedin },
  { action: 'facebook', label: 'Facebook', icon: ICONS.facebook },
  { action: 'instagram', label: 'Instagram', icon: ICONS.instagram },
  { action: 'x', label: 'X', icon: ICONS.x },
  { action: 'whatsapp', label: 'WhatsApp', icon: ICONS.whatsapp },
];

function openEmailShare(mailtoUrl, root) {
  const opened = window.open(mailtoUrl, '_self');
  if (!opened) {
    window.location.href = mailtoUrl;
  }
  setStatus(root, 'Opening your email app…');
  window.setTimeout(() => setStatus(root, ''), 2400);
}

function shareButton(option, href) {
  if (!href) {
    return `<button type="button" class="insight-article-share-btn" data-share-action="${option.action}">${option.icon}<span>${option.label}</span></button>`;
  }

  const opensInNewTab = href.startsWith('http');
  const targetAttr = opensInNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a href="${href}" class="insight-article-share-btn" data-share-action="${option.action}"${targetAttr} aria-label="Share via ${option.label}">${option.icon}<span>${option.label}</span></a>`;
}

function setStatus(root, message) {
  const status = root.querySelector('[data-share-status]');
  if (!status) return;
  status.textContent = message;
  status.hidden = !message;
}

async function copyShareUrl(url, root, button, successMessage) {
  const label = button.querySelector('span');
  const defaultLabel = label?.dataset.defaultLabel || label?.textContent || 'Copy link';

  try {
    await navigator.clipboard.writeText(url);
    button.classList.add('is-copied');
    if (label) label.textContent = 'Copied!';
    setStatus(root, successMessage);
  } catch {
    if (label) label.textContent = 'Copy failed';
    setStatus(root, 'Could not copy the link. Please copy it from your browser address bar.');
  }

  window.setTimeout(() => {
    button.classList.remove('is-copied');
    if (label) label.textContent = defaultLabel;
    setStatus(root, '');
  }, 2400);
}

export function initInsightArticleShare() {
  const article = document.querySelector('.insight-article-page');
  const actions = document.querySelector('.insight-article-actions');
  if (!article || !actions) return;
  if (document.querySelector('[data-insight-article-share]')) return;

  const { title, url } = getShareMeta();
  const links = buildShareLinks(title, url);

  const root = document.createElement('aside');
  root.className = 'insight-article-share-inline';
  root.setAttribute('data-insight-article-share', '');
  root.setAttribute('aria-labelledby', 'insight-article-share-heading');
  root.innerHTML = `
    <h2 id="insight-article-share-heading" class="insight-article-share-inline-title">Share this insight</h2>
    <div class="insight-article-share-inline-grid" role="group" aria-label="Share options">
      ${SHARE_OPTIONS.map((option) => {
        const href =
          option.action === 'copy' || option.action === 'instagram' || option.action === 'email'
            ? null
            : links[option.action];
        return shareButton(option, href);
      }).join('')}
    </div>
    <p class="insight-article-share-inline-status" data-share-status role="status" aria-live="polite" hidden></p>
  `;

  actions.before(root);

  root.querySelectorAll('[data-share-action]').forEach((button) => {
    const action = button.getAttribute('data-share-action');
    const label = button.querySelector('span');
    if (label) label.dataset.defaultLabel = label.textContent;

    if (action === 'copy') {
      button.addEventListener('click', () => copyShareUrl(url, root, button, 'Link copied to clipboard.'));
      return;
    }

    if (action === 'email') {
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        openEmailShare(links.email, root);
      });
      return;
    }

    if (action === 'instagram') {
      button.addEventListener('click', () =>
        copyShareUrl(url, root, button, 'Link copied. Paste it into Instagram to share.')
      );
      return;
    }
  });
}

function bootInsightArticleShare() {
  if (!document.querySelector('.insight-article-page')) return;
  initInsightArticleShare();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootInsightArticleShare);
} else {
  bootInsightArticleShare();
}
