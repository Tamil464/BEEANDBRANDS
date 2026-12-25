# Bee and Brands — Multi-Page Agency Website

A modern, Apple-inspired, light-dominant (85% light / 15% dark) mobile-responsive 10-page agency website built with clean semantic **HTML5**, modular **CSS3**, and zero-build **ES Modules JavaScript** (`#FFFFFF` / `#F5F5F7` / `#FFFAF0` / `#1D1D1F` / `#626267` / `#FFB800` / `#101010`).

## Pages Included
1. `index.html` — Home Page (cinematic hero + subtle 3D canvas, marquee, bento intro, featured services, selected projects, 4-stage process, featured portfolio, client wall, dual CTAs)
2. `about.html` — About Us (story placeholder, mission & vision, creative philosophy, differentiators)
3. `services.html` — Services (all 10 core services with expandable details and quotation links)
4. `projects.html` & `project.html?id=...` — Projects & individual case study detail pages with lightbox gallery
5. `portfolio.html` — Filterable visual gallery with search and full-screen keyboard lightbox
6. `team.html` — Founder profile spotlight and interactive team profile cards
7. `clients.html` — Client logo gallery, industries served, testimonial slots, featured collaborations
8. `blog.html` & `article.html?slug=...` — Searchable article grid and individual article reader with TOC and reading progress
9. `contact.html` — Validated contact form, service inquiry chips, WhatsApp button, info panel
10. `book.html` — 4-step consultation booking flow, live summary sidebar, time slot selector, and downloadable tentative `.ics` calendar draft

## Updating Content (Single Source of Truth)
Edit the modular files inside `js/data/`:
- `js/data/site.js` — Email, phone, WhatsApp number, studio address, business hours, social URLs, form backend endpoints, and navigation
- `js/data/services.js` — All 10 agency services and deliverables
- `js/data/projects.js` — Case study titles, objectives, strategy, process phases, gallery images, and outcomes
- `js/data/team.js` — Founder and team member names, portraits, bios, and skills
- `js/data/clients.js` — Approved client logos, sectors, verified testimonials, and collaborations
- `js/data/portfolio.js` — Portfolio visuals, categories, and captions
- `js/data/blog.js` — Blog articles, authors, publish dates, and reading sections

## Enabling Live Contact & Booking Submissions
To avoid fake success messages, **no form claims delivery until a real endpoint is wired**:
1. Create a form endpoint using **Formspree**, **Web3Forms**, or your own REST API (or connect a scheduling tool like **Cal.com** / **Calendly** for bookings).
2. Paste your endpoint URLs into `js/data/site.js`:
   ```js
   contactFormEndpoint: 'https://formspree.io/f/your-id',
   bookingFormEndpoint: 'https://formspree.io/f/your-booking-id',
   ```
3. Add your real WhatsApp number (digits only with country code, e.g. `'919876543210'`) to `whatsappNumber` in `js/data/site.js` to activate the floating WhatsApp button and contact CTA.

## Local Preview & Deployment
Because the site uses ES Modules (`<script type="module">`), serve it over HTTP rather than opening files via `file://`:
```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory "/Volumes/UMESH HDD/BEE AND BRANDS"
```
Deploy directly (no build command needed) to **Netlify**, **Vercel**, **Cloudflare Pages**, **GitHub Pages**, or any standard static web host by uploading the project root folder.
