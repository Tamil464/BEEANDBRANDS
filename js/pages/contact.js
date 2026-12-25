import { bootSite, icon, escapeHTML, getWhatsAppUrl, showToast } from '../core.js';
import { SITE } from '../data/site.js';
import { SERVICES } from '../data/services.js';

bootSite('contact');

// Populate Info Panel from central SITE config
document.getElementById('info-phone').textContent = SITE.phone || SITE.phonePlaceholder;
document.getElementById('info-email').textContent = SITE.email || SITE.emailPlaceholder;
document.getElementById('info-location').textContent = SITE.location;
document.getElementById('info-hours').textContent = `${SITE.businessHours} ${SITE.timezoneNote}`;

const waPanelBtn = document.getElementById('info-whatsapp-btn');
const waUrl = getWhatsAppUrl();
if (waPanelBtn) {
  if (waUrl) {
    waPanelBtn.href = waUrl;
    waPanelBtn.target = '_blank';
    waPanelBtn.rel = 'noopener noreferrer';
  } else {
    waPanelBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Set whatsappNumber in js/data/site.js to activate WhatsApp chat.');
    });
  }
}

const socialsMount = document.getElementById('info-socials');
if (socialsMount) {
  socialsMount.innerHTML = SITE.socials
    .map((s) =>
      s.url
        ? `<a class="tag" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)}</a>`
        : `<span class="tag" title="Configure in js/data/site.js">${escapeHTML(s.placeholder)}</span>`
    )
    .join('');
}

// Render all 10 services as selectable chips
const chipsMount = document.getElementById('contact-services-chips');
const preselected = new URLSearchParams(window.location.search).get('service') || '';
if (chipsMount) {
  chipsMount.innerHTML = SERVICES.map(
    (s) => `
    <label class="choice-chip">
      <input type="checkbox" name="services" value="${escapeHTML(s.name)}"${s.name === preselected ? ' checked' : ''} />
      <span>${escapeHTML(s.name)}</span>
    </label>`
  ).join('');
}

// Show honest backend config banner if endpoint is not yet connected
const banner = document.getElementById('contact-config-banner');
if (banner && SITE.contactFormEndpoint) {
  banner.hidden = true;
}

const form = document.getElementById('contact-form');
const reviewPanel = document.getElementById('contact-review');
const reviewBadge = document.getElementById('contact-review-badge');
const reviewHeading = document.getElementById('contact-review-heading');
const reviewText = document.getElementById('contact-review-text');
const reviewSummary = document.getElementById('contact-review-summary');
const copyBtn = document.getElementById('contact-copy-btn');
const mailtoBtn = document.getElementById('contact-mailto-btn');
const resetBtn = document.getElementById('contact-reset-btn');
const submitBtn = document.getElementById('contact-submit-btn');

let lastSummary = '';

const setErr = (id, errId, msg) => {
  const input = document.getElementById(id);
  const err = document.getElementById(errId);
  if (err) err.textContent = msg;
  if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
};

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const phone = document.getElementById('c-phone').value.trim();
  const company = document.getElementById('c-company').value.trim();
  const message = document.getElementById('c-message').value.trim();
  const services = Array.from(form.querySelectorAll('input[name="services"]:checked')).map((el) => el.value);

  const okName = setErr('c-name', 'c-name-error', name ? '' : 'Please enter your name.');
  const okEmail = setErr(
    'c-email',
    'c-email-error',
    !email ? 'Please enter your email address.' : validEmail(email) ? '' : 'Please enter a valid email address.'
  );
  const okMsg = setErr(
    'c-message',
    'c-message-error',
    message.length >= 10 ? '' : 'Please share at least 10 characters describing your inquiry.'
  );

  if (!okName || !okEmail || !okMsg) {
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const payload = { name, email, phone, company, services, message };
  lastSummary = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    company ? `Company: ${company}` : null,
    services.length ? `Services: ${services.join(', ')}` : null,
    `Inquiry: ${message}`,
  ]
    .filter(Boolean)
    .join('\n');

  if (SITE.contactFormEndpoint) {
    // Live backend configured — submit honestly and report real HTTP response
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    try {
      const res = await fetch(SITE.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      reviewBadge.textContent = 'Inquiry Sent';
      reviewHeading.textContent = 'Thank you—your inquiry was delivered.';
      reviewText.textContent = 'Your message was successfully accepted by the configured form endpoint.';
      reviewSummary.textContent = lastSummary;
      mailtoBtn.hidden = true;
      form.hidden = true;
      reviewPanel.hidden = false;
      reviewPanel.focus();
    } catch (err) {
      showToast(`Submission failed (${err.message}). Please copy your summary or try again.`);
      reviewBadge.textContent = 'Delivery Error';
      reviewHeading.textContent = 'Could not send inquiry automatically.';
      reviewText.textContent = `The configured endpoint returned an error (${err.message}). Your message is preserved below so nothing is lost.`;
      reviewSummary.textContent = lastSummary;
      form.hidden = true;
      reviewPanel.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Send Inquiry</span> ${icon('arrowRight', 17)}`;
    }
    return;
  }

  // No endpoint configured — be 100% honest (NO fake success message!)
  reviewBadge.textContent = 'Not Yet Sent · Backend Required';
  reviewHeading.textContent = 'Inquiry validated—backend endpoint not connected.';
  reviewText.textContent =
    'No message has been transmitted yet because contactFormEndpoint in js/data/site.js is empty. Copy your prepared summary below, or connect Formspree / Web3Forms / your own API endpoint to enable live submissions.';
  reviewSummary.textContent = lastSummary;

  if (SITE.email) {
    mailtoBtn.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Inquiry from ${name}`)}&body=${encodeURIComponent(lastSummary)}`;
    mailtoBtn.hidden = false;
  } else {
    mailtoBtn.hidden = true;
  }

  form.hidden = true;
  reviewPanel.hidden = false;
  reviewPanel.focus();
});

['c-name', 'c-email', 'c-message'].forEach((id) => {
  document.getElementById(id)?.addEventListener('input', () => setErr(id, `${id}-error`, ''));
});

copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(lastSummary);
    showToast('Inquiry summary copied.');
  } catch {
    showToast('Select the summary text above to copy.');
  }
});

resetBtn?.addEventListener('click', () => {
  form.reset();
  reviewPanel.hidden = true;
  form.hidden = false;
  document.getElementById('c-name')?.focus();
});
