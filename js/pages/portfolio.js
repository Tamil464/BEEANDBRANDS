import { bootSite, escapeHTML, initReveals } from '../core.js';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolio.js';

bootSite('portfolio');

const filtersMount = document.getElementById('portfolio-filters');
const searchInput = document.getElementById('portfolio-search');
const gridMount = document.getElementById('portfolio-grid');
const countEl = document.getElementById('portfolio-count');

const lightbox = document.getElementById('portfolio-lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbCat = document.getElementById('lb-cat');
const lbCaption = document.getElementById('lb-caption');
const lbCounter = document.getElementById('lb-counter');

let activeCategory = 'All';
let query = '';
let filtered = [...PORTFOLIO_ITEMS];
let currentIdx = 0;

const updateLightbox = (idx) => {
  if (!filtered.length) return;
  currentIdx = (idx + filtered.length) % filtered.length;
  const item = filtered[currentIdx];
  lbImg.src = item.image;
  lbImg.alt = item.title;
  lbTitle.textContent = item.title;
  lbCat.textContent = item.category;
  lbCaption.textContent = item.caption;
  lbCounter.textContent = `${String(currentIdx + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}`;
};

const openLightbox = (idx) => {
  updateLightbox(idx);
  lightbox.classList.add('is-open');
  document.body.classList.add('no-scroll');
};

const closeLightbox = () => {
  lightbox.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
};

const render = () => {
  const q = query.trim().toLowerCase();
  filtered = PORTFOLIO_ITEMS.filter((item) => {
    const catOk = activeCategory === 'All' || item.category === activeCategory;
    const textOk =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.caption.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (countEl) countEl.textContent = `${filtered.length} visual${filtered.length === 1 ? '' : 's'}`;

  if (!filtered.length) {
    gridMount.innerHTML = `
      <div class="empty-state" style="grid-column:1 / -1;">
        <h3 class="display-md" style="margin-bottom:0.5rem;color:var(--ink);">No matching portfolio items</h3>
        <p class="text-muted-dark">Try clearing your search or choosing another category filter.</p>
      </div>`;
    return;
  }

  gridMount.innerHTML = filtered
    .map(
      (item, idx) => `
      <button class="portfolio-item ${activeCategory === 'All' && !q && item.wide ? 'is-wide' : ''} reveal is-visible" type="button" id="${item.id}" data-lb-idx="${idx}" aria-label="Preview ${escapeHTML(item.title)} full screen">
        <img src="${item.image}" alt="${escapeHTML(item.title)}" loading="lazy" />
        <div class="portfolio-overlay">
          <span>${escapeHTML(item.category)} · ${escapeHTML(item.year)}</span>
          <strong>${escapeHTML(item.title)}</strong>
        </div>
      </button>`
    )
    .join('');

  gridMount.querySelectorAll('[data-lb-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.lbIdx)));
  });
};

if (filtersMount) {
  filtersMount.innerHTML = PORTFOLIO_CATEGORIES.map(
    (cat) => `
    <button class="filter-pill ${cat === activeCategory ? 'is-active' : ''}" type="button" data-cat="${escapeHTML(cat)}" aria-pressed="${cat === activeCategory}">
      ${escapeHTML(cat)}
    </button>`
  ).join('');

  filtersMount.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      filtersMount.querySelectorAll('[data-cat]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      render();
    });
  });
}

searchInput?.addEventListener('input', (e) => {
  query = e.target.value;
  render();
});

document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
document.getElementById('lb-prev')?.addEventListener('click', () => updateLightbox(currentIdx - 1));
document.getElementById('lb-next')?.addEventListener('click', () => updateLightbox(currentIdx + 1));
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

window.addEventListener('keydown', (e) => {
  if (!lightbox?.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') updateLightbox(currentIdx - 1);
  if (e.key === 'ArrowRight') updateLightbox(currentIdx + 1);
});

render();
initReveals();
