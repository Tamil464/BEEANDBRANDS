import { bootSite, icon, escapeHTML, initReveals, initMagnetics, initTiltCards } from '../core.js';
import { initHeroHive } from '../hero-hive.js';
import { initCinemaTransition } from '../scroll-transitions.js';
import { SERVICES } from '../data/services.js';
import { PROJECTS } from '../data/projects.js';
import { CLIENT_LOGOS } from '../data/clients.js';
import { PORTFOLIO_ITEMS } from '../data/portfolio.js';

bootSite('home');
initHeroHive();
initCinemaTransition();

// Featured Services Bento — Clean White with Photographic Visuals
const servicesMount = document.getElementById('home-services-grid');
if (servicesMount) {
  const featured = SERVICES.slice(0, 6);
  const spans = ['span-6', 'span-6', 'span-4', 'span-4', 'span-4', 'span-12'];
  servicesMount.innerHTML = featured
    .map((s, idx) => {
      const isWide = idx === 5;
      return `
        <article class="bento-card bento-card-photo tilt-card ${spans[idx]} reveal" style="${isWide ? 'display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));align-items:stretch;' : ''}">
          <div class="bento-photo-media" style="${isWide ? 'aspect-ratio:auto;min-height:240px;' : ''}">
            <img src="${s.image}" alt="${escapeHTML(s.name)} visual preview" loading="lazy" />
          </div>
          <div class="bento-photo-body" style="${isWide ? 'justify-content:center;padding:clamp(1.75rem,3vw,2.75rem);' : ''}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">
              <span class="bento-index">${s.num} / 10</span>
              <div class="bento-card-icon">${icon(s.icon, 20)}</div>
            </div>
            <h3>${escapeHTML(s.name)}</h3>
            <p class="text-muted-dark" style="font-size:0.93rem;">${escapeHTML(s.shortDesc)}</p>
            <div style="margin-top:auto;padding-top:0.5rem;">
              <a class="btn-link" href="services.html#${s.id}">Explore service ${icon('arrowRight', 15)}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// Selected Projects inside Cinematic Dark #101010 Experience
const projectsMount = document.getElementById('home-projects-grid');
if (projectsMount) {
  projectsMount.innerHTML = PROJECTS.slice(0, 4)
    .map(
      (p) => `
      <a class="project-card reveal" href="project.html?id=${encodeURIComponent(p.id)}">
        <div class="project-media">
          <img src="${p.cover}" alt="${escapeHTML(p.coverAlt)}" loading="lazy" />
          <span class="project-arrow" aria-hidden="true">${icon('arrowUpRight', 18)}</span>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${escapeHTML(p.category)}</span>
            <span>${escapeHTML(p.label)}</span>
          </div>
          <h3>${escapeHTML(p.title)}</h3>
          <p>${escapeHTML(p.summary)}</p>
          <div class="tag-row">
            <span class="tag">${escapeHTML(p.role.split('·')[0].trim())}</span>
            <span class="tag">View Case Study →</span>
          </div>
        </div>
      </a>`
    )
    .join('');
}

// Featured Portfolio — Spacious Pure White Editorial Gallery
const pfMount = document.getElementById('home-portfolio-grid');
if (pfMount) {
  pfMount.innerHTML = PORTFOLIO_ITEMS.slice(0, 5)
    .map(
      (item, idx) => `
      <a class="portfolio-item ${idx === 0 ? 'is-wide' : ''} reveal" href="portfolio.html#${item.id}">
        <img src="${item.image}" alt="${escapeHTML(item.title)}" loading="lazy" />
        <div class="portfolio-overlay">
          <span>${escapeHTML(item.category)}</span>
          <strong>${escapeHTML(item.title)}</strong>
        </div>
      </a>`
    )
    .join('');
}

// Client Showcase — Pure White
const clientsMount = document.getElementById('home-client-wall');
if (clientsMount) {
  clientsMount.innerHTML = CLIENT_LOGOS.slice(0, 8)
    .map(
      (c) => `
      <div class="logo-slot reveal">
        <strong>${escapeHTML(c.name)}</strong>
        <span>${escapeHTML(c.sector)}</span>
      </div>`
    )
    .join('');
}

initReveals();
initMagnetics();
initTiltCards();
