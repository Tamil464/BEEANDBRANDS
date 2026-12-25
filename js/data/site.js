/**
 * Central site configuration — edit this single file to update brand contact
 * details, social profiles, WhatsApp link, business hours, and form endpoints
 * across every page of the Bee and Brands website.
 */
export const SITE = {
  brandName: 'Bee and Brands',
  tagline: 'End-to-end creative and digital agency helping businesses build, launch, grow and maintain their brands.',
  logoDark: 'assets/logo-dark.png',
  logoLight: 'assets/logo-light.png',
  beeMark: 'assets/bee-mark.png',
  year: 2026,

  // Contact placeholders — replace with real values before launch
  email: '', // e.g. 'hello@beeandbrands.com'
  emailPlaceholder: '[Add Business Email in js/data/site.js]',
  phone: '', // e.g. '+1 555 000 0000'
  phonePlaceholder: '[Add Business Phone in js/data/site.js]',
  whatsappNumber: '', // Digits only with country code, e.g. '919876543210'
  whatsappDefaultMessage: 'Hi Bee and Brands! I would like to discuss a project for my brand.',
  location: '[Add Studio Address / City, Country]',
  businessHours: '[Add Business Hours, e.g. Mon–Sat, 09:30–18:30]',
  timezoneNote: '[Add Time Zone]',

  // Social profiles — replace URLs when ready (empty strings render as clearly marked placeholders)
  socials: [
    { label: 'Instagram', url: '', placeholder: '[Add Instagram URL]' },
    { label: 'LinkedIn', url: '', placeholder: '[Add LinkedIn URL]' },
    { label: 'YouTube', url: '', placeholder: '[Add YouTube URL]' },
    { label: 'Behance', url: '', placeholder: '[Add Behance URL]' },
    { label: 'X', url: '', placeholder: '[Add X / Twitter URL]' },
  ],

  // Form backend endpoints (leave empty until wired to Formspree, Web3Forms, or your API)
  // When empty, forms stay strictly honest: they validate, prepare a copyable summary,
  // and instruct users/developers how to connect live delivery without faking success.
  contactFormEndpoint: '',
  bookingFormEndpoint: '',

  // Available consultation slots for Book Online
  consultationTypes: [
    'Discovery Call (30 min)',
    'Brand Strategy Audit (45 min)',
    'Campaign & Growth Consultation (45 min)',
    'Production / Shoot Planning (30 min)',
  ],
  timeSlots: ['10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM'],
  budgetRanges: [
    '[Select / Discuss on Call]',
    'Starter Project Scope',
    'Growth Monthly Retainer',
    'Full-Service Brand Partnership',
    'Enterprise / Multi-Channel Campaign',
  ],

  // Primary navigation (8 concise items + Contact + Book Online CTA = all 10 pages connected)
  nav: [
    { label: 'Home', href: 'index.html', id: 'home', num: '01' },
    { label: 'About', href: 'about.html', id: 'about', num: '02' },
    { label: 'Services', href: 'services.html', id: 'services', num: '03' },
    { label: 'Projects', href: 'projects.html', id: 'projects', num: '04' },
    { label: 'Portfolio', href: 'portfolio.html', id: 'portfolio', num: '05' },
    { label: 'Team', href: 'team.html', id: 'team', num: '06' },
    { label: 'Clients', href: 'clients.html', id: 'clients', num: '07' },
    { label: 'Blog', href: 'blog.html', id: 'blog', num: '08' },
  ],
  extraNav: [
    { label: 'Contact Us', href: 'contact.html', id: 'contact', num: '09' },
    { label: 'Book Online', href: 'book.html', id: 'book', num: '10' },
  ],
};
