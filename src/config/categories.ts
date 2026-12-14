/**
 * Category taxonomy for this publication.
 *
 * `group` clusters categories on the /categories grid page.
 * `accent` is a Tailwind-compatible CSS colour used for the category chip and
 * the generated hero artwork, so every category is visually distinguishable
 * without shipping a single raster image.
 *
 * Swap this whole file when re-tenanting the platform to another vertical.
 */

export interface Category {
  slug: string;
  name: string;
  /** Shown on the category archive page and used as its meta description. */
  description: string;
  group: 'Search' | 'Social' | 'Advertising' | 'Growth';
  accent: string;
  /** Inline SVG path data (24x24 viewBox) for the category icon. */
  icon: string;
}

const ICONS = {
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  news: 'M4 5h13v14H4zM17 9h3v8a2 2 0 0 1-3 2M7 8h7M7 12h7M7 16h4',
  chat: 'M4 5h16v11H9l-5 4V5Z',
  brain: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V15a3 3 0 0 0 4 2.8V20M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V15a3 3 0 0 1-4 2.8V20M12 4v16',
  gem: 'm12 3 8 6-8 12L4 9l8-6Zm0 0-4 6h8l-4-6Zm-8 6h16',
  compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',
  atom: 'M12 12a1 1 0 1 0 .01 0M12 3c4.5 0 8 4 8 9s-3.5 9-8 9-8-4-8-9 3.5-9 8-9ZM4.2 7.5c2.2-3.9 7.3-5.3 11.3-3s5.6 7.4 3.4 11.3M19.8 7.5c-2.2-3.9-7.3-5.3-11.3-3s-5.6 7.4-3.4 11.3',
  compass2: 'M4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm4 0h8M12 8v8',
  infinity: 'M7 9a3 3 0 1 0 0 6c2.5 0 3-3 5-3s2.5 3 5 3a3 3 0 1 0 0-6c-2.5 0-3 3-5 3s-2.5-3-5-3Z',
  wind: 'M3 8h10a3 3 0 1 0-3-3M3 12h14a3 3 0 1 1-3 3M3 16h8a2.5 2.5 0 1 1-2.5 2.5',
  whale: 'M3 12c3 0 4-4 8-4s5 4 9 4c-1 5-5 7-9 7s-7-2-8-7Zm5-1h.01',
  code: 'm8 6-6 6 6 6M16 6l6 6-6 6',
  cursor: 'm5 3 14 7-6 2-2 6-6-15Z',
  copilot: 'M4 11a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Zm5 2v2m6-2v2M9 4a3 3 0 0 1 6 0',
  surf: 'M3 17c3 0 3-2 6-2s3 2 6 2 3-2 6-2M4 13c2-6 7-9 15-9-1 5-4 9-9 10',
  terminal: 'm4 5 6 7-6 7M13 19h7',
  bot: 'M8 4h8v3H8zM5 7h14v11H5zM9 12h.01M15 12h.01M9 16h6M3 11h2m14 0h2',
  plug: 'M9 3v6m6-6v6M6 9h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6V9Zm6 15v-3',
  pen: 'm4 20 1-5L16 4l4 4L9 19l-5 1Zm11-15 4 4',
  palette: 'M12 3a9 9 0 1 0 0 18c1.7 0 2-1 2-2s-.8-2 .5-2H17a4 4 0 0 0 4-4c0-5-4-8-9-8Zm-4 6h.01M8 14h.01M12 7h.01M16 9h.01',
  stack: 'M4 8h16M4 12h16M4 16h16M7 4v16',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  database: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Zm8 3v12c0 1.7-3.6 3-8 3s-8-1.3-8-3V6m16 6c0 1.7-3.6 3-8 3s-8-1.3-8-3',
  gears: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-6v3m0 12v3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2M3 12h3m12 0h3M5.6 18.4l2.2-2.2m8.4-8.4 2.2-2.2',
  blocks: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  api: 'M7 8H5a3 3 0 0 0 0 6h2m10-6h2a3 3 0 0 1 0 6h-2M9 11h6',
  graph: 'M4 19V5m0 14h16M8 15l4-5 3 3 5-7',
  shield: 'M12 2 3 6v6c0 5 3.8 9.4 9 10 5.2-.6 9-5 9-10V6l-9-4Z',
  scale: 'M12 4v16M6 8h12M6 8l-3 6h6zM18 8l-3 6h6zM8 20h8',
  image: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8.5 9a1 1 0 1 0 .01 0',
  film: 'M3 5h18v14H3zM7 5v14m10-14v14M3 9h4m10 0h4M3 15h4m10 0h4',
  mic: 'M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3ZM6 12a6 6 0 0 0 12 0M12 18v3',
  robot: 'M7 8h10a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3Zm2 4h.01M15 12h.01M12 4v4M9 20l-2 2m10-2 2 2',
  cpu: 'M7 7h10v10H7zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
} as const;

export const CATEGORIES: Category[] = [
  // ---------- Search ----------
  { slug: 'seo', name: 'SEO', group: 'Search', accent: '#D97706', icon: ICONS.search,
    description: 'Search engine optimisation that holds up: technical fixes, on-page work, links and how Google ranking updates affect real sites.' },
  { slug: 'local-marketing', name: 'Local Marketing', group: 'Search', accent: '#B45309', icon: ICONS.compass,
    description: 'Google Business Profile, local SEO, reviews and maps visibility for shops, clinics and service businesses.' },
  { slug: 'ai-search', name: 'AI Search and GEO', group: 'Search', accent: '#0F766E', icon: ICONS.spark,
    description: 'How AI Overviews, ChatGPT search and Perplexity choose sources, and how to make your pages worth citing.' },
  { slug: 'google-updates', name: 'Google Updates', group: 'Search', accent: '#2563EB', icon: ICONS.news,
    description: 'Core updates, spam policies and Search Console changes: what Google changed and what to check on your site.' },

  // ---------- Social ----------
  { slug: 'social-media', name: 'Social Media', group: 'Social', accent: '#EA580C', icon: ICONS.chat,
    description: 'Organic social strategy across Instagram, Facebook, LinkedIn and YouTube: what to post, how often and how to measure it.' },
  { slug: 'instagram', name: 'Instagram', group: 'Social', accent: '#DB2777', icon: ICONS.image,
    description: 'Reels, carousels, stories and profile optimisation: practical Instagram tactics for brands and small businesses.' },
  { slug: 'linkedin', name: 'LinkedIn', group: 'Social', accent: '#1D4ED8', icon: ICONS.blocks,
    description: 'LinkedIn content and company pages for founders and B2B teams: posting, profiles and lead generation.' },
  { slug: 'video-marketing', name: 'Video Marketing', group: 'Social', accent: '#DC2626', icon: ICONS.film,
    description: 'Short-form and YouTube video: hooks, scripting, editing and distribution that brings real viewers.' },

  // ---------- Advertising ----------
  { slug: 'paid-ads', name: 'Paid Ads', group: 'Advertising', accent: '#0891B2', icon: ICONS.graph,
    description: 'Google Ads, Meta ads and LinkedIn ads: budgets, targeting, creative and how to tell if a campaign is working.' },
  { slug: 'google-ads', name: 'Google Ads', group: 'Advertising', accent: '#16A34A', icon: ICONS.search,
    description: 'Search, Performance Max and YouTube campaigns: account structure, bidding, keywords and wasted spend.' },
  { slug: 'meta-ads', name: 'Meta Ads', group: 'Advertising', accent: '#2563EB', icon: ICONS.infinity,
    description: 'Facebook and Instagram advertising: audiences, creative testing, the pixel and Conversions API, and budget planning.' },
  { slug: 'analytics', name: 'Analytics and Tracking', group: 'Advertising', accent: '#475569', icon: ICONS.graph,
    description: 'GA4, Search Console, UTM tagging and conversion tracking: measuring what your marketing actually produces.' },

  // ---------- Growth ----------
  { slug: 'content-marketing', name: 'Content Marketing', group: 'Growth', accent: '#CA8A04', icon: ICONS.pen,
    description: 'Blogs, guides and content calendars that earn traffic and trust, planned around what your customers search for.' },
  { slug: 'email-marketing', name: 'Email Marketing', group: 'Growth', accent: '#0D9488', icon: ICONS.chat,
    description: 'Lists, newsletters, automations and deliverability: email that gets opened and drives sales.' },
  { slug: 'branding', name: 'Branding and Design', group: 'Growth', accent: '#9A3412', icon: ICONS.palette,
    description: 'Brand identity, positioning and design choices that make a small business look established and memorable.' },
  { slug: 'marketing-strategy', name: 'Marketing Strategy', group: 'Growth', accent: '#334155', icon: ICONS.compass2,
    description: 'Budgets, channel choice, agencies, ROI and planning: the decisions that come before tactics.' },
];

/** Fast lookup by slug. */
const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category | undefined {
  return CATEGORY_MAP.get(slug);
}

/**
 * Always returns a renderable category. Unknown slugs degrade to a neutral
 * placeholder rather than throwing during the build.
 */
export function getCategoryOrFallback(slug: string): Category {
  return (
    CATEGORY_MAP.get(slug) ?? {
      slug,
      name: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      description: `Articles filed under ${slug.replace(/-/g, ' ')}.`,
      group: 'Growth',
      accent: '#D97706',
      icon: ICONS.spark,
    }
  );
}

export const CATEGORY_GROUPS = [
  'Search',
  'Social',
  'Advertising',
  'Growth',
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug);
