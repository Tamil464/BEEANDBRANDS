/**
 * Editorial Blog Articles — practical, original educational guides.
 * No fake stats, fake authors, or fabricated case studies.
 * Update dates, author names, and add new entries directly in this array.
 */
export const BLOG_CATEGORIES = [
  'All',
  'Digital Marketing',
  'Graphic Design',
  'Branding',
  'Photography',
];

export const ARTICLES = [
  {
    slug: 'building-a-consistent-brand-system',
    title: 'How to Build a Brand System That Scales Across Every Channel',
    category: 'Branding',
    readTime: '5 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/hero-studio.jpg',
    excerpt: 'Why memorable brands go far beyond a logo—and how typography, grid rules, and voice keep teams aligned from packaging to social feeds.',
    sections: [
      {
        heading: 'Start with positioning before aesthetics',
        paragraphs: [
          'A striking logo cannot compensate for unclear positioning. Before opening a design tool, define who your audience is, what problem you solve differently, and the single emotion your brand should evoke.',
          'Once those pillars are written down clearly, visual choices become purposeful decisions rather than subjective preferences.',
        ],
      },
      {
        heading: 'Create modular rules, not rigid templates',
        paragraphs: [
          'Strong brand systems rely on repeatable building blocks: a disciplined color hierarchy, two or three purposeful type styles, consistent spacing ratios, and clear photography direction.',
        ],
        bullets: [
          'Lock primary, surface, and accent color roles (for example, dark ink, pure white canvas, and one unmistakable accent).',
          'Define display, body, and micro-label typography sizes for both print and mobile screens.',
          'Document lighting, composition, and framing cues so shoots match over time.',
        ],
      },
      {
        heading: 'Maintain coherence after launch',
        paragraphs: [
          'Brand equity compounds through repetition. Auditing your social feed, website, pitch decks, and packaging regularly prevents visual drift as your team grows.',
        ],
        quote: 'Consistency makes a growing business look unmistakable before a single headline is read.',
      },
    ],
  },
  {
    slug: 'high-converting-creative-hierarchy',
    title: 'Graphic Design Tips: Mastering Hierarchy for Faster Readability',
    category: 'Graphic Design',
    readTime: '4 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/work-coffee.jpg',
    excerpt: 'Practical layout habits—scale contrast, negative space, and alignment—that instantly elevate posters, decks, and social media graphics.',
    sections: [
      {
        heading: 'Lead the eye with one dominant focal point',
        paragraphs: [
          'When every line shouts at the same size and weight, nothing gets read. Give your headline clear dominance, pair it with restrained supporting copy, and leave generous margins around the focal element.',
        ],
      },
      {
        heading: 'Use whitespace as an active tool',
        paragraphs: [
          'Empty space communicates confidence and makes dense information scannable. On mobile-first graphics, clean breathing room outperforms cluttered badges and decorative borders every time.',
        ],
        bullets: [
          'Stick to a consistent margin grid across every slide or carousel frame.',
          'Limit color accents to guide attention toward key takeaways or calls to action.',
          'Test contrast ratios so small text stays crisp on bright phones outdoors.',
        ],
      },
      {
        heading: 'Align everything to an invisible spine',
        paragraphs: [
          'Deliberate alignment creates order effortlessly. Even asymmetric futuristic layouts feel balanced when every label, edge, and image locks cleanly onto a shared underlying column grid.',
        ],
      },
    ],
  },
  {
    slug: 'full-funnel-digital-marketing-checklist',
    title: 'A Practical Digital Marketing Framework: From Attention to Retention',
    category: 'Digital Marketing',
    readTime: '6 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/work-social.jpg',
    excerpt: 'Connecting content, paid acquisition, landing page clarity, and follow-up systems so marketing momentum turns into durable relationships.',
    sections: [
      {
        heading: 'Separate discovery content from conversion content',
        paragraphs: [
          'First-time viewers rarely need a hard sales pitch. Earn attention with clear hooks, practical demonstrations, or distinct brand visuals—then guide interested visitors toward deeper proof and a frictionless next step.',
        ],
      },
      {
        heading: 'Align your ad message with the landing experience',
        paragraphs: [
          'If a creative promises speed, clarity, or a specific service, the destination page should echo that exact headline and offer immediately above the fold.',
        ],
        bullets: [
          'Pair one clear call to action per section instead of competing links.',
          'Ensure mobile forms stay concise and validate errors politely.',
          'Track real inquiries and qualified conversations, not vanity impressions alone.',
        ],
      },
      {
        heading: 'Treat creative as your primary lever',
        paragraphs: [
          'In modern ad platforms, audience targeting is increasingly automated. Sharp creative direction, varied visual formats, and honest messaging make the largest difference in campaign efficiency.',
        ],
      },
    ],
  },
  {
    slug: 'product-photography-lighting-basics',
    title: 'Photography Insights: Shaping Mood with Directional Studio Light',
    category: 'Photography',
    readTime: '5 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/work-audio.jpg',
    excerpt: 'How rim light, shadow geometry, and tactile surfaces transform simple product shots into high-contrast editorial visuals.',
    sections: [
      {
        heading: 'Choose contrast intentionally',
        paragraphs: [
          'Flat, even lighting shows every detail—but rarely creates mood. Angle your key light slightly behind or beside the subject to carve texture, separate edges from the backdrop, and guide attention naturally.',
        ],
      },
      {
        heading: 'Pair surfaces that echo the brand palette',
        paragraphs: [
          'Basalt, matte plaster, brushed metal, and raw concrete each carry distinct personality. Match material textures with your typography and digital palette so photography integrates seamlessly onto the website.',
        ],
        bullets: [
          'Control reflections early with black negative-fill cards beside glossy products.',
          'Use subtle edge or rim light to lift dark subjects off dark backgrounds.',
          'Shoot wider framing than needed so horizontal web banners and vertical reels crop cleanly.',
        ],
      },
      {
        heading: 'Grade for library consistency',
        paragraphs: [
          'Save a shared color-grading baseline across a shoot so campaign stills, website cards, and social grids feel unmistakably cohesive.',
        ],
      },
    ],
  },
  {
    slug: 'motion-graphics-in-modern-web-design',
    title: 'Designing Motion Graphics That Enhance—Never Distract From—Your Story',
    category: 'Graphic Design',
    readTime: '4 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/work-motion.jpg',
    excerpt: 'Using easing curves, restraint, and reduced-motion respect to craft futuristic digital experiences that feel fast and effortless.',
    sections: [
      {
        heading: 'Every animation needs a job',
        paragraphs: [
          'Great motion directs focus, clarifies hierarchy, or confirms interaction. Before adding an effect, ask whether it helps a visitor understand or navigate faster.',
        ],
      },
      {
        heading: 'Keep timing crisp and responsive',
        paragraphs: [
          'Hover transitions feel snappy around 180–250ms, while larger section reveals should settle smoothly without delaying access to readable text.',
        ],
        bullets: [
          'Animate GPU-friendly properties like transform and opacity whenever possible.',
          'Honor prefers-reduced-motion so sensitive visitors get a calm, instant experience.',
          'Avoid looping motion directly behind dense body copy.',
        ],
      },
    ],
  },
  {
    slug: 'planning-your-brand-launch-shoot',
    title: 'How to Plan a Commercial Video & Photo Shoot Without Wasted Days',
    category: 'Photography',
    readTime: '5 min read',
    dateLabel: '[Update Date]',
    author: 'Bee and Brands Editorial',
    cover: 'assets/work-video.jpg',
    excerpt: 'A pre-production checklist covering shot lists, aspect ratios, lighting setups, and repurposing hero shoots into months of cohesive assets.',
    sections: [
      {
        heading: 'Map deliverables before stepping on set',
        paragraphs: [
          'List every placement in advance—website hero, vertical reels, print posters, email headers—so camera framing and lighting work across ratios without awkward cropping later.',
        ],
      },
      {
        heading: 'Batch setups by lighting mood',
        paragraphs: [
          'Grouping scenes with shared lighting saves hours on set and leaves more creative time for nuanced composition, extra angles, and behind-the-scenes clips.',
        ],
        bullets: [
          'Capture clean plates and texture cutaways for motion graphics overlays.',
          'Record crisp room tone and ambient foley for video editing flexibility.',
          'Review tethered stills on desktop before moving the rig.',
        ],
      },
    ],
  },
];
