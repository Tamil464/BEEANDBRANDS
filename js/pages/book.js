import { bootSite, icon, escapeHTML, getWhatsAppUrl, showToast } from '../core.js';
import { SITE } from '../data/site.js';
import { SERVICES } from '../data/services.js';

bootSite('book');

const state = {
  step: 1,
  services: [],
  consultationType: SITE.consultationTypes[0],
  date: '',
  timeSlot: '',
  name: '',
  phone: '',
  email: '',
  budget: SITE.budgetRanges[0],
  requirements: '',
};

const preselected = new URLSearchParams(window.location.search).get('service');
if (preselected && SERVICES.some((s) => s.name === preselected)) {
  state.services.push(preselected);
}

// Banner honesty
const banner = document.getElementById('book-config-banner');
if (banner && SITE.bookingFormEndpoint) banner.hidden = true;

// Render services, consultation types, time slots, budget ranges
document.getElementById('book-services-chips').innerHTML = SERVICES.map(
  (s) => `
  <label class="choice-chip">
    <input type="checkbox" name="book-service" value="${escapeHTML(s.name)}"${state.services.includes(s.name) ? ' checked' : ''} />
    <span>${escapeHTML(s.name)}</span>
  </label>`
).join('');

document.getElementById('book-type-select').innerHTML = SITE.consultationTypes
  .map((t) => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`)
  .join('');

document.getElementById('book-budget-select').innerHTML = SITE.budgetRanges
  .map((b) => `<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`)
  .join('');

const slotMount = document.getElementById('book-time-slots');
slotMount.innerHTML = SITE.timeSlots
  .map(
    (slot) => `<button class="slot-btn" type="button" data-slot="${escapeHTML(slot)}" aria-pressed="false">${escapeHTML(slot)}</button>`
  )
  .join('');

const dateInput = document.getElementById('book-date');
const today = new Date();
const pad = (n) => String(n).padStart(2, '0');
dateInput.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

const panels = [1, 2, 3, 4].map((n) => document.getElementById(`step-${n}`));
const tabs = Array.from(document.querySelectorAll('[data-step-tab]'));

const updateSummarySidebar = () => {
  const mount = document.getElementById('booking-live-summary');
  if (!mount) return;
  mount.innerHTML = `
    <div class="info-row"><dt>Services</dt><dd>${state.services.length ? escapeHTML(state.services.join(', ')) : 'None selected yet'}</dd></div>
    <div class="info-row"><dt>Session Type</dt><dd>${escapeHTML(state.consultationType)}</dd></div>
    <div class="info-row"><dt>Preferred Date</dt><dd>${state.date ? escapeHTML(state.date) : 'Not selected'}</dd></div>
    <div class="info-row"><dt>Preferred Time</dt><dd>${state.timeSlot ? escapeHTML(state.timeSlot) : 'Not selected'}</dd></div>
    <div class="info-row"><dt>Budget</dt><dd>${escapeHTML(state.budget)}</dd></div>
  `;
};

const showStep = (stepNum) => {
  state.step = stepNum;
  panels.forEach((p, idx) => { p.hidden = idx + 1 !== stepNum; });
  tabs.forEach((tab, idx) => {
    const n = idx + 1;
    tab.classList.toggle('is-active', n === stepNum);
    tab.classList.toggle('is-complete', n < stepNum);
    tab.setAttribute('aria-current', n === stepNum ? 'step' : 'false');
  });
  updateSummarySidebar();
};

const syncInputs = () => {
  state.services = Array.from(document.querySelectorAll('input[name="book-service"]:checked')).map((el) => el.value);
  state.consultationType = document.getElementById('book-type-select').value;
  state.date = dateInput.value;
  state.name = document.getElementById('book-name').value.trim();
  state.phone = document.getElementById('book-phone').value.trim();
  state.email = document.getElementById('book-email').value.trim();
  state.budget = document.getElementById('book-budget-select').value;
  state.requirements = document.getElementById('book-requirements').value.trim();
};

document.querySelectorAll('input[name="book-service"]').forEach((el) => {
  el.addEventListener('change', () => { syncInputs(); updateSummarySidebar(); });
});
document.getElementById('book-type-select').addEventListener('change', () => { syncInputs(); updateSummarySidebar(); });
document.getElementById('book-budget-select').addEventListener('change', () => { syncInputs(); updateSummarySidebar(); });
dateInput.addEventListener('change', () => {
  syncInputs();
  document.getElementById('book-date-error').textContent = '';
  updateSummarySidebar();
});

slotMount.querySelectorAll('[data-slot]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.timeSlot = btn.dataset.slot;
    slotMount.querySelectorAll('[data-slot]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.getElementById('book-slot-error').textContent = '';
    updateSummarySidebar();
  });
});

// Step navigation buttons
document.getElementById('next-1').addEventListener('click', () => {
  syncInputs();
  if (!state.services.length) {
    document.getElementById('book-service-error').textContent = 'Select at least one service to continue.';
    return;
  }
  document.getElementById('book-service-error').textContent = '';
  showStep(2);
});

document.getElementById('prev-2').addEventListener('click', () => showStep(1));
document.getElementById('next-2').addEventListener('click', () => {
  syncInputs();
  let ok = true;
  if (!state.date) {
    document.getElementById('book-date-error').textContent = 'Choose a preferred date.';
    ok = false;
  }
  if (!state.timeSlot) {
    document.getElementById('book-slot-error').textContent = 'Select a preferred time slot.';
    ok = false;
  }
  if (ok) showStep(3);
});

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const setErr = (id, msg) => {
  document.getElementById(id).textContent = msg;
  return !msg;
};

document.getElementById('prev-3').addEventListener('click', () => showStep(2));
document.getElementById('next-3').addEventListener('click', () => {
  syncInputs();
  const ok1 = setErr('book-name-error', state.name ? '' : 'Enter your full name.');
  const ok2 = setErr('book-phone-error', state.phone.length >= 7 ? '' : 'Enter a valid phone number.');
  const ok3 = setErr('book-email-error', validEmail(state.email) ? '' : 'Enter a valid email address.');
  if (!ok1 || !ok2 || !ok3) return;

  // Populate Step 4 review
  const summaryLines = [
    `Consultation: ${state.consultationType}`,
    `Services: ${state.services.join(', ')}`,
    `Preferred Slot: ${state.date} at ${state.timeSlot}`,
    `Name: ${state.name}`,
    `Phone: ${state.phone}`,
    `Email: ${state.email}`,
    `Budget: ${state.budget}`,
    state.requirements ? `Requirements: ${state.requirements}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  document.getElementById('book-review-summary').textContent = summaryLines;
  document.getElementById('book-final-status').innerHTML = '';
  showStep(4);
});

document.getElementById('prev-4').addEventListener('click', () => showStep(3));

// Build RFC 5545 .ics draft file (explicitly labeled PENDING REQUEST)
const downloadIcs = () => {
  const [y, m, d] = state.date.split('-').map(Number);
  const match = state.timeSlot.match(/(\d+):(\d+)\s*(AM|PM)/i);
  let hour = match ? Number(match[1]) : 10;
  const min = match ? Number(match[2]) : 0;
  if (match && match[3].toUpperCase() === 'PM' && hour !== 12) hour += 12;
  if (match && match[3].toUpperCase() === 'AM' && hour === 12) hour = 0;

  const fmt = (dt) => `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
  const start = new Date(y, m - 1, d, hour, min);
  const end = new Date(start.getTime() + 45 * 60000);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bee and Brands//Booking Draft//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@beeandbrands`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:PENDING REQUEST — Bee and Brands ${state.consultationType}`,
    `DESCRIPTION:Unconfirmed draft request. Services: ${state.services.join(', ')}. Contact: ${state.name} (${state.email})`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `bee-and-brands-request-${state.date}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Pending .ics calendar draft downloaded.');
};

document.getElementById('book-submit-btn').addEventListener('click', async () => {
  const statusEl = document.getElementById('book-final-status');
  const summaryText = document.getElementById('book-review-summary').textContent;
  const waUrl = getWhatsAppUrl(`Booking Request:\n${summaryText}`);

  if (SITE.bookingFormEndpoint) {
    const btn = document.getElementById('book-submit-btn');
    btn.disabled = true;
    btn.textContent = 'Submitting...';
    try {
      const res = await fetch(SITE.bookingFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      statusEl.innerHTML = `
        <div class="review-panel" style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--white-border);">
          <span class="review-badge">${icon('check', 14)} Request Received by Endpoint</span>
          <p class="text-muted-dark">Your consultation request was accepted by the configured booking server.</p>
        </div>`;
    } catch (err) {
      statusEl.innerHTML = `
        <div class="review-panel" style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--white-border);">
          <span class="review-badge">Delivery Failed (${escapeHTML(err.message)})</span>
          <p class="text-muted-dark">Your request could not be delivered automatically. Use Copy Summary or Download Draft below.</p>
        </div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = `<span>Submit Booking Request</span> ${icon('arrowRight', 16)}`;
    }
    return;
  }

  // Strictly honest unconfigured state — NEVER fakes booking confirmation!
  statusEl.innerHTML = `
    <div class="review-panel" style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--white-border);">
      <span class="review-badge">${icon('info', 14)} Not Confirmed · Backend Not Connected</span>
      <p style="font-size:0.94rem;color:var(--text-dark-muted);">
        No calendar slot has been booked or transmitted yet because <code>bookingFormEndpoint</code> in <code>js/data/site.js</code> is currently empty.
        Connect a booking backend (Cal.com embed, Formspree, or custom API) to confirm slots live. In the meantime, you can copy this request or download a tentative calendar draft:
      </p>
      <div class="review-actions">
        <button class="btn btn-dark btn-sm" type="button" id="book-copy-btn">${icon('copy', 15)} Copy Request Summary</button>
        <button class="btn btn-outline-dark btn-sm" type="button" id="book-ics-btn">${icon('download', 15)} Download Tentative .ics</button>
        ${waUrl ? `<a class="btn btn-gold btn-sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 15)} Send via WhatsApp</a>` : ''}
      </div>
    </div>
  `;

  document.getElementById('book-copy-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast('Booking request copied.');
    } catch {
      showToast('Select the summary text above to copy.');
    }
  });
  document.getElementById('book-ics-btn')?.addEventListener('click', downloadIcs);
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = Number(tab.dataset.stepTab);
    if (target < state.step) showStep(target);
  });
});

showStep(1);
