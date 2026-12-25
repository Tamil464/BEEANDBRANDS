/**
 * Clients, Industries & Testimonials — CLEARLY MARKED PLACEHOLDERS.
 * Zero invented client names, logos, or testimonials.
 * Replace each slot with verified partner details and approved quotes.
 */
export const CLIENT_LOGOS = Array.from({ length: 8 }, (_, idx) => ({
  id: `client-${idx + 1}`,
  name: `[Client Logo ${String(idx + 1).padStart(2, '0')}]`,
  sector: '[Industry Tag]',
  logo: '', // e.g. 'assets/clients/client-name.svg'
}));

export const INDUSTRIES = [
  { name: 'Consumer & D2C Brands', desc: 'Packaging, launch campaigns, e-commerce sites, and performance growth.' },
  { name: 'Food, Beverage & Hospitality', desc: 'Editorial photography, visual identity, menus, and social storytelling.' },
  { name: 'Fashion, Beauty & Lifestyle', desc: 'Campaign art direction, film production, reels, and creator-ready content.' },
  { name: 'Technology & Digital Products', desc: 'Brand positioning, sleek UI/UX websites, motion graphics, and digital demand.' },
  { name: 'Real Estate & Architecture', desc: 'Visual branding, high-craft print collateral, films, and lead-focused landing pages.' },
  { name: 'Startups & Emerging Ventures', desc: 'Complete zero-to-launch brand building, websites, decks, and ongoing brand care.' },
];

export const TESTIMONIALS = [
  {
    quote: '[Verified Client Testimonial 01 — Replace this placeholder with an approved direct quote from a real Bee and Brands client.]',
    author: '[Client Full Name]',
    role: '[Role / Title, Company Name]',
    engagement: '[Project / Service Scope]',
  },
  {
    quote: '[Verified Client Testimonial 02 — Share concrete feedback on communication, creative quality, and business support after client approval.]',
    author: '[Client Full Name]',
    role: '[Role / Title, Company Name]',
    engagement: '[Project / Service Scope]',
  },
  {
    quote: '[Verified Client Testimonial 03 — Highlight long-term brand maintenance, production reliability, or campaign partnership feedback.]',
    author: '[Client Full Name]',
    role: '[Role / Title, Company Name]',
    engagement: '[Project / Service Scope]',
  },
];

export const COLLABORATIONS = [
  {
    title: '[Featured Collaboration 01]',
    scope: '[Branding · Website · Launch Campaign]',
    summary: '[Placeholder summary describing the creative brief, multi-service collaboration, and deliverables produced.]',
    projectLink: 'project.html?id=concept-brand-system',
  },
  {
    title: '[Featured Collaboration 02]',
    scope: '[Motion Graphics · Video · Social]',
    summary: '[Placeholder summary describing how film, motion, and social media came together under one creative direction.]',
    projectLink: 'project.html?id=concept-motion-identity',
  },
  {
    title: '[Featured Collaboration 03]',
    scope: '[Photography · Graphic Design · Digital Ads]',
    summary: '[Placeholder summary describing studio production and campaign adaptation across print and digital formats.]',
    projectLink: 'project.html?id=concept-commercial-photo',
  },
];
