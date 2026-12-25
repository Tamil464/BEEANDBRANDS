/**
 * Bee and Brands — Shared Shell, Navigation, Preloader, Micro-interactions
 * Renders consistent header, full-screen mobile drawer, footer, floating WhatsApp,
 * back-to-top progress ring, toast notifications, magnetic buttons, and 3D tilt.
 */
import { SITE } from './data/site.js';

export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function escapeHTML(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function icon(name, size = 20) {
  const paths = {
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/><line x1="17" y1="17" x2="22" y2="17"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    spark: '<path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="m16.24 7.76 2.83-2.83"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrowRight}</svg>`;
}

/* Toast Notification */
let toastTimer;
export function showToast(message) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

export function getWhatsAppUrl(message = SITE.whatsappDefaultMessage) {
  if (!SITE.whatsappNumber) return '';
  const digits = SITE.whatsappNumber.replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/* Bee-Inspired Preloader (once per session, crisp & skippable) */
function initPreloader() {
  if (prefersReducedMotion || sessionStorage.getItem('bnb_loader_seen')) return;
  sessionStorage.setItem('bnb_loader_seen', '1');

  const loader = document.createElement('div');
  loader.className = 'preloader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="preloader-core">
      <div class="preloader-orbit">
        <div class="preloader-ring"></div>
        <img class="preloader-bee" src="${SITE.beeMark}" alt="" width="44" height="44" />
      </div>
      <span class="preloader-label">Bee &amp; Brands</span>
      <div class="preloader-bar"><span></span></div>
    </div>
  `;
  document.body.appendChild(loader);
  setTimeout(() => {
    loader.classList.add('is-done');
    setTimeout(() => loader.remove(), 420);
  }, 560);
}

/* Render Shared Header + Full-Screen Mobile Drawer */
function renderHeader(activePage) {
  const existingHeader = document.getElementById('site-header');
  if (!existingHeader) return;

  existingHeader.className = 'site-header';
  existingHeader.innerHTML = `
    <div class="container header-inner">
      <a class="brand-link" href="index.html" aria-label="${escapeHTML(SITE.brandName)} home">
        <img class="brand-logo" src="${SITE.logoDark}" alt="${escapeHTML(SITE.brandName)}" width="800" height="390" />
      </a>

      <nav class="nav-primary" aria-label="Primary navigation">
        <ul class="nav-list">
          ${SITE.nav
            .map(
              (item) => `
            <li>
              <a class="nav-link" href="${item.href}"${activePage === item.id ? ' aria-current="page"' : ''}>
                ${escapeHTML(item.label)}
              </a>
            </li>`
            )
            .join('')}
        </ul>
      </nav>

      <div class="header-actions">
        <a class="header-contact-link" href="contact.html"${activePage === 'contact' ? ' aria-current="page"' : ''}>Contact</a>
        <a class="btn btn-gold btn-sm magnetic" href="book.html"${activePage === 'book' ? ' aria-current="page"' : ''}>
          <span>Book Online</span>
          ${icon('arrowRight', 15)}
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open navigation menu" data-menu-toggle>
          <span class="menu-line"></span>
          <span class="menu-line"></span>
        </button>
      </div>
    </div>
  `;

  // Render mobile drawer as a direct child of <body> so header backdrop-filter never clips fixed positioning
  const drawer = document.createElement('div');
  drawer.className = 'mobile-drawer';
  drawer.id = 'mobile-drawer';
  drawer.hidden = true;
  const allLinks = [...SITE.nav, ...SITE.extraNav];
  drawer.innerHTML = `
    <div class="container mobile-drawer-inner">
      <nav aria-label="Mobile navigation">
        <ul class="mobile-nav-grid">
          ${allLinks
            .map(
              (item) => `
            <li class="mobile-nav-item">
              <a class="mobile-nav-link" href="${item.href}"${activePage === item.id ? ' aria-current="page"' : ''}>
                <span><span class="num">${item.num}</span>${escapeHTML(item.label)}</span>
                ${icon('arrowUpRight', 20)}
              </a>
            </li>`
            )
            .join('')}
        </ul>
      </nav>
      <div class="mobile-drawer-footer">
        <a class="btn btn-gold btn-block" href="book.html">
          <span>Book a Consultation</span>
          ${icon('arrowRight', 18)}
        </a>
        <a class="btn btn-outline-dark btn-block" href="contact.html">
          <span>Contact Us</span>
        </a>
      </div>
    </div>
  `;
  existingHeader.insertAdjacentElement('afterend', drawer);

  const toggle = existingHeader.querySelector('[data-menu-toggle]');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('no-scroll', open);
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('is-open'));
    } else {
      drawer.classList.remove('is-open');
      setTimeout(() => {
        if (!drawer.classList.contains('is-open')) drawer.hidden = true;
      }, 240);
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120 && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });

  const onScroll = () => existingHeader.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Render Shared Footer */
function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  const emailHtml = SITE.email
    ? `<a href="mailto:${escapeHTML(SITE.email)}">${escapeHTML(SITE.email)}</a>`
    : `<a href="contact.html">${escapeHTML(SITE.emailPlaceholder)}</a>`;

  const phoneHtml = SITE.phone
    ? `<a href="tel:${escapeHTML(SITE.phone.replace(/\s+/g, ''))}">${escapeHTML(SITE.phone)}</a>`
    : `<a href="contact.html">${escapeHTML(SITE.phonePlaceholder)}</a>`;

  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-top">
        <div>
          <a href="index.html" aria-label="${escapeHTML(SITE.brandName)} home">
            <img class="footer-logo" src="${SITE.logoLight}" alt="${escapeHTML(SITE.brandName)}" width="800" height="390" />
          </a>
          <p class="footer-desc">${escapeHTML(SITE.tagline)}</p>
          <div class="footer-cta-row">
            <a class="btn btn-gold btn-sm magnetic" href="book.html">Book Online ${icon('arrowRight', 15)}</a>
            <a class="btn btn-outline-light btn-sm" href="contact.html">Contact Us</a>
          </div>
        </div>

        <div class="footer-col">
          <h3>Agency</h3>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="team.html">The Team</a></li>
            <li><a href="clients.html">Clients</a></li>
            <li><a href="blog.html">Blog</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Work &amp; Craft</h3>
          <ul>
            <li><a href="services.html">All 10 Services</a></li>
            <li><a href="projects.html">Projects &amp; Case Studies</a></li>
            <li><a href="portfolio.html">Portfolio Gallery</a></li>
            <li><a href="book.html">Book a Consultation</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Connect</h3>
          <ul>
            <li>${emailHtml}</li>
            <li>${phoneHtml}</li>
            <li><a href="contact.html">WhatsApp &amp; Inquiry</a></li>
            <li><a href="#top" class="text-gold">Back to top ↑</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© ${SITE.year} ${escapeHTML(SITE.brandName)}. All rights reserved.</p>
        <p class="footer-note">Update contact details &amp; placeholders in js/data/site.js</p>
      </div>
    </div>
  `;
}

/* Floating WhatsApp + Back-to-Top Progress Ring */
function renderFloatingControls() {
  const wrap = document.createElement('div');
  wrap.className = 'floating-controls';
  const r = 21;
  const c = 2 * Math.PI * r;

  wrap.innerHTML = `
    <button class="fab-top" type="button" aria-label="Back to top" data-fab-top>
      <svg class="progress-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle class="ring-bg" cx="24" cy="24" r="${r}"></circle>
        <circle class="ring-fg" cx="24" cy="24" r="${r}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${c.toFixed(2)}"></circle>
      </svg>
      ${icon('arrowUp', 18)}
    </button>
    <button class="fab-wa" type="button" aria-label="Contact on WhatsApp" data-fab-wa title="WhatsApp">
      ${icon('whatsapp', 24)}
    </button>
  `;
  document.body.appendChild(wrap);

  const topBtn = wrap.querySelector('[data-fab-top]');
  const ring = wrap.querySelector('.ring-fg');
  const waBtn = wrap.querySelector('[data-fab-wa]');

  const updateProgress = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    ring.style.strokeDashoffset = (c * (1 - pct)).toFixed(2);
    topBtn.classList.toggle('is-visible', window.scrollY > 360);
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  waBtn.addEventListener('click', () => {
    const url = getWhatsAppUrl();
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      showToast('Add your WhatsApp number in js/data/site.js to enable direct chat.');
      setTimeout(() => {
        if (!window.location.pathname.endsWith('contact.html')) {
          window.location.href = 'contact.html#whatsapp';
        }
      }, 900);
    }
  });
}

/* Scroll Reveals */
export function initReveals(root = document) {
  const els = root.querySelectorAll('.reveal:not(.is-visible)');
  if (!els.length) return;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -16px 0px' }
  );
  els.forEach((el) => observer.observe(el));
}

/* Magnetic Buttons (desktop fine pointer only) */
export function initMagnetics(root = document) {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  root.querySelectorAll('.magnetic').forEach((btn) => {
    if (btn.dataset.magneticInit) return;
    btn.dataset.magneticInit = '1';
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* Subtle 3D Tilt Cards (desktop fine pointer only) */
export function initTiltCards(root = document) {
  if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  root.querySelectorAll('.tilt-card').forEach((card) => {
    if (card.dataset.tiltInit) return;
    card.dataset.tiltInit = '1';
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 6;
      const ry = (px - 0.5) * 6;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* Shared Layout Bootstrap */
export function bootSite(activePage) {
  initPreloader();
  renderHeader(activePage);
  renderFooter();
  renderFloatingControls();
  initReveals();
  initMagnetics();
  initTiltCards();
}
