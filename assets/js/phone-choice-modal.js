/**
 * DSYNZ — Phone link choice modal (WhatsApp or telephone)
 */

function phoneDigits(tel) {
  return tel.replace(/\D/g, '');
}

function createModalShell() {
  const root = document.createElement('div');
  root.className = 'phone-choice-modal';
  root.id = 'phone-choice-modal';
  root.hidden = true;
  root.innerHTML = `
    <div class="phone-choice-modal-backdrop" data-phone-choice-close tabindex="-1" aria-hidden="true"></div>
    <div
      class="phone-choice-modal-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-choice-title"
      aria-describedby="phone-choice-number"
    >
      <button type="button" class="phone-choice-modal-close" data-phone-choice-close aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>
        </svg>
      </button>
      <p class="phone-choice-modal-eyebrow">Contact</p>
      <h2 class="phone-choice-modal-title" id="phone-choice-title">How would you like to connect?</h2>
      <p class="phone-choice-modal-number" id="phone-choice-number" data-phone-choice-display></p>
      <div class="phone-choice-modal-actions">
        <a
          class="phone-choice-option phone-choice-option--whatsapp"
          data-phone-choice-whatsapp
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="phone-choice-option-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </span>
          <span class="phone-choice-option-copy">
            <span class="phone-choice-option-label">WhatsApp chat</span>
            <span class="phone-choice-option-hint">Message us on WhatsApp</span>
          </span>
        </a>
        <a class="phone-choice-option phone-choice-option--call" data-phone-choice-call>
          <span class="phone-choice-option-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
            </svg>
          </span>
          <span class="phone-choice-option-copy">
            <span class="phone-choice-option-label">Telephone call</span>
            <span class="phone-choice-option-hint">Call this number directly</span>
          </span>
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(root);
  return root;
}

export function initPhoneChoiceModal() {
  const root = document.getElementById('phone-choice-modal') || createModalShell();
  const displayEl = root.querySelector('[data-phone-choice-display]');
  const whatsappEl = root.querySelector('[data-phone-choice-whatsapp]');
  const callEl = root.querySelector('[data-phone-choice-call]');
  let lastFocus = null;
  let activeTel = '';

  const close = () => {
    root.hidden = true;
    document.documentElement.classList.remove('phone-choice-open');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  const open = (link) => {
    const href = link.getAttribute('href') || '';
    const tel = href.replace(/^tel:/i, '').trim();
    if (!tel) return;

    activeTel = tel;
    lastFocus = link;

    const display =
      link.textContent?.trim() ||
      tel.replace(/(\+\d{2})(\d+)/, '$1 $2').replace(/(\d{5})(\d{5})/, '$1 $2');

    displayEl.textContent = display;
    whatsappEl.href = `https://wa.me/${phoneDigits(tel)}`;
    callEl.href = `tel:${tel}`;

    root.hidden = false;
    document.documentElement.classList.add('phone-choice-open');
    whatsappEl.focus();
  };

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-phone-choice-close]')) {
      close();
      return;
    }

    const link = target.closest('a[href^="tel:"]');
    if (!link || link.hasAttribute('data-phone-choice-skip') || link.closest('#phone-choice-modal')) {
      return;
    }

    event.preventDefault();
    open(link);
  });

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('[data-phone-choice-call]')) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (root.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  });
}
