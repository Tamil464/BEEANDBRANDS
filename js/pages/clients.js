import { bootSite, icon, escapeHTML, initReveals, initTiltCards } from '../core.js';
import { CLIENT_LOGOS, INDUSTRIES, TESTIMONIALS, COLLABORATIONS } from '../data/clients.js';

bootSite('clients');

const logoMount = document.getElementById('clients-logo-wall');
if (logoMount) {
  logoMount.innerHTML = CLIENT_LOGOS.map(
    (c) => `
    <div class="logo-slot reveal">
      <strong>${escapeHTML(c.name)}</strong>
      <span>${escapeHTML(c.sector)}</span>
    </div>`
  ).join('');
}

const indMount = document.getElementById('industries-grid');
if (indMount) {
  indMount.innerHTML = INDUSTRIES.map(
    (ind, i) => `
    <article class="bento-card bento-card-soft span-4 tilt-card reveal">
      <span class="bento-index">${String(i + 1).padStart(2, '0')} / Sector</span>
      <h3>${escapeHTML(ind.name)}</h3>
      <p class="text-muted-dark" style="font-size:0.93rem;">${escapeHTML(ind.desc)}</p>
    </article>`
  ).join('');
}

const testMount = document.getElementById('testimonials-grid');
if (testMount) {
  testMount.innerHTML = TESTIMONIALS.map(
    (t) => `
    <blockquote class="bento-card bento-card-ivory span-4 reveal">
      <span class="placeholder-pill" style="width:fit-content;">Add Verified Quote</span>
      <p style="font-family:var(--font-display);font-size:1.05rem;font-weight:600;line-height:1.5;">${escapeHTML(t.quote)}</p>
      <footer style="padding-top:1rem;border-top:1px solid var(--white-border);">
        <strong style="display:block;font-family:var(--font-display);">${escapeHTML(t.author)}</strong>
        <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-dark-muted);display:block;margin-top:0.2rem;">${escapeHTML(t.role)}</span>
      </footer>
    </blockquote>`
  ).join('');
}

const collabMount = document.getElementById('collabs-grid');
if (collabMount) {
  collabMount.innerHTML = COLLABORATIONS.map(
    (c) => `
    <article class="bento-card span-4 tilt-card reveal">
      <span class="bento-index">${escapeHTML(c.scope)}</span>
      <h3>${escapeHTML(c.title)}</h3>
      <p class="text-muted-dark" style="font-size:0.94rem;">${escapeHTML(c.summary)}</p>
      <a class="btn-link" href="${c.projectLink}">View Template ${icon('arrowRight', 15)}</a>
    </article>`
  ).join('');
}

initReveals();
initTiltCards();
