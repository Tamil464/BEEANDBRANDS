import { bootSite, icon, escapeHTML, initReveals, showToast } from '../core.js';
import { BLOG_CATEGORIES, ARTICLES } from '../data/blog.js';

const isArticle = Boolean(document.getElementById('article-root'));
bootSite('blog');

if (!isArticle) {
  const filtersMount = document.getElementById('blog-filters');
  const searchInput = document.getElementById('blog-search');
  const gridMount = document.getElementById('blog-grid');
  let active = 'All';
  let query = '';

  const render = () => {
    const q = query.trim().toLowerCase();
    const list = ARTICLES.filter((a) => {
      const catOk = active === 'All' || a.category === active;
      const textOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (!list.length) {
      gridMount.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3 class="display-md" style="margin-bottom:0.5rem;">No articles found</h3>
          <p class="text-muted-dark">Try a different keyword or select “All”.</p>
        </div>`;
      return;
    }

    gridMount.innerHTML = list
      .map(
        (a) => `
        <a class="blog-card reveal is-visible" href="article.html?slug=${encodeURIComponent(a.slug)}">
          <div class="blog-media">
            <img src="${a.cover}" alt="${escapeHTML(a.title)}" loading="lazy" />
          </div>
          <div class="blog-body">
            <div class="blog-meta">
              <span>${escapeHTML(a.category)}</span>
              <span>${escapeHTML(a.readTime)}</span>
            </div>
            <h3>${escapeHTML(a.title)}</h3>
            <p>${escapeHTML(a.excerpt)}</p>
            <div class="blog-footer">
              <span>${escapeHTML(a.dateLabel)}</span>
              <span style="color:var(--black);font-weight:600;">Read article →</span>
            </div>
          </div>
        </a>`
      )
      .join('');
  };

  if (filtersMount) {
    filtersMount.innerHTML = BLOG_CATEGORIES.map(
      (cat) => `
      <button class="filter-pill ${cat === active ? 'is-active' : ''}" type="button" data-cat="${escapeHTML(cat)}" aria-pressed="${cat === active}">
        ${escapeHTML(cat)}
      </button>`
    ).join('');
    filtersMount.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.cat;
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

  render();
} else {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];

  document.title = `${article.title} — Bee and Brands Blog`;
  document.getElementById('art-category').textContent = article.category;
  document.getElementById('art-title').textContent = article.title;
  document.getElementById('art-meta').textContent = `${article.author} · ${article.readTime} · ${article.dateLabel}`;
  document.getElementById('art-cover').innerHTML = `<img src="${article.cover}" alt="${escapeHTML(article.title)}" />`;

  document.getElementById('art-toc').innerHTML = article.sections
    .map((sec, i) => `<a href="#sec-${i}">${escapeHTML(sec.heading)}</a>`)
    .join('');

  document.getElementById('art-prose').innerHTML = article.sections
    .map(
      (sec, i) => `
      <section id="sec-${i}">
        <h2>${escapeHTML(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((p) => `<p>${escapeHTML(p)}</p>`).join('')}
        ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join('')}</ul>` : ''}
        ${sec.quote ? `<blockquote>${escapeHTML(sec.quote)}</blockquote>` : ''}
      </section>`
    )
    .join('');

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  document.getElementById('art-related').innerHTML = related
    .map(
      (a) => `
      <a class="blog-card" href="article.html?slug=${encodeURIComponent(a.slug)}">
        <div class="blog-media"><img src="${a.cover}" alt="${escapeHTML(a.title)}" loading="lazy" /></div>
        <div class="blog-body">
          <div class="blog-meta"><span>${escapeHTML(a.category)}</span><span>${escapeHTML(a.readTime)}</span></div>
          <h3>${escapeHTML(a.title)}</h3>
        </div>
      </a>`
    )
    .join('');

  document.getElementById('copy-article-link')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard.');
    } catch {
      showToast('Copy the URL from your browser address bar.');
    }
  });

  // Reading progress bar
  const bar = document.querySelector('#reading-progress span');
  if (bar) {
    const updateBar = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(1)}%`;
    };
    updateBar();
    window.addEventListener('scroll', updateBar, { passive: true });
  }
}

initReveals();
