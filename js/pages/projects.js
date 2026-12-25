import { bootSite, icon, escapeHTML, initReveals } from '../core.js';
import { PROJECTS } from '../data/projects.js';

const isDetail = Boolean(document.getElementById('project-detail-root'));
bootSite('projects');

if (!isDetail) {
  const filtersMount = document.getElementById('projects-filters');
  const gridMount = document.getElementById('projects-grid');
  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];
  let active = 'All';

  const renderGrid = () => {
    const list = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);
    gridMount.innerHTML = list
      .map(
        (p) => `
        <a class="project-card reveal is-visible" href="project.html?id=${encodeURIComponent(p.id)}">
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
              ${p.role
                .split('·')
                .map((r) => `<span class="tag">${escapeHTML(r.trim())}</span>`)
                .join('')}
            </div>
          </div>
        </a>`
      )
      .join('');
  };

  if (filtersMount && gridMount) {
    filtersMount.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-pill ${cat === active ? 'is-active' : ''}" type="button" data-cat="${escapeHTML(cat)}" aria-pressed="${cat === active}">
          ${escapeHTML(cat)}
        </button>`
      )
      .join('');

    filtersMount.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat;
        filtersMount.querySelectorAll('[data-cat]').forEach((b) => {
          const isOn = b === btn;
          b.classList.toggle('is-active', isOn);
          b.setAttribute('aria-pressed', String(isOn));
        });
        renderGrid();
      });
    });

    renderGrid();
  }
} else {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const idx = Math.max(0, PROJECTS.findIndex((p) => p.id === id));
  const project = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  document.title = `${project.title} — Bee and Brands`;

  document.getElementById('detail-breadcrumb').textContent = project.category;
  document.getElementById('detail-label').textContent = project.label;
  document.getElementById('detail-title').textContent = project.title;
  document.getElementById('detail-summary').textContent = project.summary;
  document.getElementById('detail-hero-img').innerHTML = `<img src="${project.cover}" alt="${escapeHTML(project.coverAlt)}" />`;

  document.getElementById('detail-meta').innerHTML = `
    <div><dt>Client</dt><dd>${escapeHTML(project.client)}</dd></div>
    <div><dt>Category</dt><dd>${escapeHTML(project.category)}</dd></div>
    <div><dt>Services</dt><dd>${escapeHTML(project.role)}</dd></div>
    <div><dt>Timeline</dt><dd>${escapeHTML(project.timeline)}</dd></div>
  `;

  document.getElementById('detail-objectives').innerHTML = project.objectives
    .map((o) => `<li>${escapeHTML(o)}</li>`)
    .join('');
  document.getElementById('detail-strategy').textContent = project.strategy;

  document.getElementById('detail-process').innerHTML = project.process
    .map(
      (step) => `
      <article class="bento-card span-4 tilt-card reveal is-visible">
        <span class="bento-index">Phase ${escapeHTML(step.step)}</span>
        <h3>${escapeHTML(step.title)}</h3>
        <p class="text-muted-dark">${escapeHTML(step.desc)}</p>
      </article>`
    )
    .join('');

  document.getElementById('detail-outcomes').innerHTML = project.outcomes
    .map(
      (out) => `
      <div class="bento-card bento-card-ivory span-4 reveal is-visible">
        <span class="placeholder-pill">Placeholder Outcome</span>
        <p style="font-family:var(--font-display);font-size:1.05rem;font-weight:600;color:var(--ink);">${escapeHTML(out)}</p>
      </div>`
    )
    .join('');

  document.getElementById('detail-gallery').innerHTML = project.gallery
    .map(
      (g, gi) => `
      <button type="button" data-gallery-idx="${gi}" aria-label="Expand gallery image ${gi + 1}">
        <img src="${g.src}" alt="${escapeHTML(g.caption)}" loading="lazy" />
      </button>`
    )
    .join('');

  const nextMount = document.getElementById('detail-next');
  nextMount.innerHTML = `
    <span class="eyebrow">Next Showcase</span>
    <h2 class="display-md" style="margin-bottom:1.25rem;">${escapeHTML(next.title)}</h2>
    <a class="btn btn-gold" href="project.html?id=${encodeURIComponent(next.id)}">View Next Project ${icon('arrowRight', 16)}</a>
  `;

  // Simple lightbox for detail gallery
  const lb = document.getElementById('detail-lightbox');
  const lbImg = document.getElementById('detail-lb-img');
  const lbCap = document.getElementById('detail-lb-cap');
  const lbClose = document.getElementById('detail-lb-close');

  const closeLb = () => {
    lb.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };

  document.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = project.gallery[Number(btn.dataset.galleryIdx)];
      lbImg.src = item.src;
      lbImg.alt = item.caption;
      lbCap.textContent = item.caption;
      lb.classList.add('is-open');
      document.body.classList.add('no-scroll');
    });
  });

  lbClose?.addEventListener('click', closeLb);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });
}

initReveals();
