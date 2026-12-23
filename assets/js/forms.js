/**
 * DSYNZ Form handlers — contact & newsletter submission
 */
import { renderNewsletter } from './components.js';
import { SITE_FORMS, SITE_PORTAL } from './site-config.js';

const WHATSAPP_SUBSCRIBE_URL = 'https://wa.me/919778268258?text=Subscribe%20me%20to%20DSYNZ%20Insights.';

function showStatus(el, message, isError = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.toggle('text-red-400', isError);
  el.classList.toggle('text-brand', !isError);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setSubmitting(form, submitting) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;
  button.disabled = submitting;
  button.setAttribute('aria-busy', String(submitting));
  if (!button.dataset.defaultLabel) {
    button.dataset.defaultLabel = button.textContent.trim();
  }
  button.textContent = submitting ? 'Sending…' : button.dataset.defaultLabel;
}

async function postForm(endpoint, payload) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 15000);
  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw new Error('Unable to reach the server. Please try again.');
  } finally {
    window.clearTimeout(timer);
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    // FormSubmit may return non-JSON on some errors
  }

  if (!response.ok) {
    const validationMessage =
      data.errors && typeof data.errors === 'object'
        ? Object.values(data.errors).flat().filter(Boolean)[0]
        : null;
    throw new Error(validationMessage || data.message || 'Unable to send your message right now.');
  }

  return data;
}

function upgradeLegacyNewsletterForms() {
  const insightsForm = document.getElementById('insights-newsletter-form');
  if (insightsForm && !insightsForm.querySelector('input[name="whatsapp"]')) {
    insightsForm.outerHTML = renderNewsletter({
      formId: 'insights-newsletter-form',
      fieldPrefix: 'insights-newsletter',
      variant: 'section',
    });
  }
}

function initNewsletterForms() {
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const whatsappInput = form.querySelector('input[name="whatsapp"]');
      const nameInput = form.querySelector('input[name="name"]');
      const status = form.querySelector('[role="status"]');
      const email = emailInput?.value.trim() || '';
      const whatsapp = whatsappInput?.value.trim() || '';
      const name = nameInput?.value.trim() || '';

      if (!email && !whatsapp) {
        showStatus(status, 'Please enter an email address or WhatsApp number.', true);
        (emailInput || whatsappInput)?.focus();
        return;
      }

      if (email && !validateEmail(email)) {
        showStatus(status, 'Please enter a valid email address.', true);
        emailInput?.focus();
        return;
      }

      setSubmitting(form, true);
      showStatus(status, '');

      try {
        const data = await postForm(SITE_PORTAL.publicInsightsSubscriptionUrl, {
          name,
          email: email || null,
          whatsapp: whatsapp || null,
          page: window.location.pathname,
        });

        if (whatsapp && !email) {
          const confirmUrl = data.whatsapp_confirm_url || WHATSAPP_SUBSCRIBE_URL;
          window.open(confirmUrl, '_blank', 'noopener,noreferrer');
          showStatus(status, 'Thank you. Confirm your subscription in WhatsApp.');
        } else {
          showStatus(status, data.message || 'Thank you. You are subscribed to DSYNZ insights.');
        }
        form.reset();
      } catch (err) {
        showStatus(status, err.message || 'Something went wrong. Please try again.', true);
      } finally {
        setSubmitting(form, false);
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('contact-form-status');
    const data = new FormData(form);
    const required = ['fullName', 'email', 'lookingFor', 'message'];
    const missing = required.filter((key) => !data.get(key)?.toString().trim());

    if (missing.length) {
      showStatus(status, 'Please complete all required fields.', true);
      const firstMissing = form.querySelector(`[name="${missing[0]}"]`);
      firstMissing?.focus();
      return;
    }

    if (!validateEmail(data.get('email').toString())) {
      showStatus(status, 'Please enter a valid email address.', true);
      form.querySelector('[name="email"]')?.focus();
      return;
    }

    setSubmitting(form, true);
    showStatus(status, '');

    const payload = {
      _subject: SITE_FORMS.contactSubject,
      _template: 'table',
      form_type: 'contact',
      page: window.location.pathname,
      full_name: data.get('fullName')?.toString().trim(),
      email: data.get('email')?.toString().trim(),
      company: data.get('company')?.toString().trim() || '',
      phone: data.get('phone')?.toString().trim() || '',
      looking_for: data.get('lookingFor')?.toString().trim(),
      describes_you: data.get('describesYou')?.toString().trim() || '',
      project_stage: data.get('projectStage')?.toString().trim() || '',
      budget: data.get('budget')?.toString().trim() || '',
      timeline: data.get('timeline')?.toString().trim() || '',
      message: data.get('message')?.toString().trim(),
    };

    try {
      await postForm(SITE_FORMS.contactEndpoint, payload);
      showStatus(
        status,
        'Thank you. Your enquiry has been received. We will review it and respond with the right next step.'
      );
      form.reset();
    } catch (err) {
      showStatus(status, err.message || 'Something went wrong. Please try again.', true);
    } finally {
      setSubmitting(form, false);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  upgradeLegacyNewsletterForms();
  initNewsletterForms();
  initContactForm();
});
