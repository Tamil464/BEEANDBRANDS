import { bootSite, icon, escapeHTML, initReveals } from '../core.js';
import { SERVICES } from '../data/services.js';

bootSite('services');

const mount = document.getElementById('services-list');
if (mount) {
  const hashId = window.location.hash.replace('#', '');
  mount.innerHTML = SERVICES.map((s, idx) => {
    const startOpen = hashId ? s.id === hashId : idx === 0;
    return `
      <article class="service-card reveal ${startOpen ? 'is-open' : ''}" id="${s.id}">
        <div class="service-media">
          <img src="${s.image}" alt="${escapeHTML(s.name)} visual preview" loading="lazy" />
        </div>
        <button class="service-head" type="button" aria-expanded="${startOpen}" aria-controls="svc-panel-${s.id}">
          <span class="service-num">${s.num}</span>
          <h3>${escapeHTML(s.name)}</h3>
          <span class="service-plus" aria-hidden="true"></span>
        </button>
        <p class="service-summary">${escapeHTML(s.shortDesc)}</p>
        <div class="service-collapse" id="svc-panel-${s.id}" role="region">
          <div class="service-collapse-inner">
            <p class="text-muted-dark">${escapeHTML(s.details)}</p>
            <ul class="service-deliverables">
              ${s.deliverables.map((d) => `<li>${escapeHTML(d)}</li>`).join('')}
            </ul>
            <p style="font-family:var(--font-mono);font-size:0.74rem;color:var(--gold-text-on-light);margin-bottom:1.25rem;text-transform:uppercase;letter-spacing:0.05em;">
              Workflow: ${escapeHTML(s.process)}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a class="btn btn-gold btn-sm magnetic" href="contact.html?service=${encodeURIComponent(s.name)}">
                <span>Request Quotation</span>
                ${icon('arrowRight', 15)}
              </a>
              <a class="btn btn-outline-dark btn-sm" href="book.html?service=${encodeURIComponent(s.name)}">
                <span>Book Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const cards = Array.from(mount.querySelectorAll('.service-card'));
  cards.forEach((card) => {
    const trigger = card.querySelector('.service-head');
    trigger.addEventListener('click', () => {
      const opening = !card.classList.contains('is-open');
      card.classList.toggle('is-open', opening);
      trigger.setAttribute('aria-expanded', String(opening));
    });
  });

  if (hashId) {
    setTimeout(() => document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
  }
}

initReveals();
