/**
 * Editorial bylines.
 *
 * These are *editorial desks* (organisational authorship) rather than invented
 * individual journalists. That is deliberate: fabricated author personas with
 * invented credentials are exactly what search quality raters and readers
 * penalise, and Schema.org supports Organization as a valid `author`.
 *
 * BEFORE LAUNCH: replace these with the real people writing the articles.
 * Named human authors with verifiable credentials materially improve E-E-A-T.
 * The `type` field switches the JSON-LD between Person and Organization.
 */

export interface Author {
  slug: string;
  name: string;
  type: 'Person' | 'Organization';
  /** One-line role shown under the byline. */
  role: string;
  bio: string;
  /** Two-letter monogram rendered in the avatar when no image is supplied. */
  initials: string;
  accent: string;
  avatar?: string;
  url?: string;
  social?: { twitter?: string; linkedin?: string; github?: string };
}

export const AUTHORS: Author[] = [
  {
    slug: 'editorial-team',
    name: 'TrendWalkers Insider Editorial',
    type: 'Organization',
    role: 'Editorial Desk',
    initials: 'TW',
    accent: '#D97706',
    url: 'https://trendwalkers.in/',
    bio: 'The editorial desk is run by the team at Trend Walkers, a digital marketing agency that manages SEO, social media, ads and content for small and growing businesses. We write about what we see working in client accounts, and every article is checked against our editorial policy before publication.',
  },
  {
    slug: 'search-desk',
    name: 'TrendWalkers Search Desk',
    type: 'Organization',
    role: 'SEO and Local Search Desk',
    initials: 'SD',
    accent: '#B45309',
    bio: 'The search desk covers Google ranking updates, technical SEO, local search and AI search, and checks every claim against Google documentation and first-hand testing.',
  },
  {
    slug: 'social-desk',
    name: 'TrendWalkers Social Desk',
    type: 'Organization',
    role: 'Social and Content Desk',
    initials: 'SC',
    accent: '#EA580C',
    bio: 'The social desk covers Instagram, LinkedIn, YouTube and content planning, with tactics drawn from running brand accounts day to day.',
  },
  {
    slug: 'ads-desk',
    name: 'TrendWalkers Ads Desk',
    type: 'Organization',
    role: 'Paid Media and Analytics Desk',
    initials: 'AD',
    accent: '#0891B2',
    bio: 'The ads desk covers Google Ads, Meta ads and measurement: budgets, tracking and the reports that tell you whether spend is paying back.',
  },
];

const AUTHOR_MAP = new Map(AUTHORS.map((a) => [a.slug, a]));

export function getAuthor(slug: string): Author | undefined {
  return AUTHOR_MAP.get(slug);
}

/** Never throws during build: unknown slugs fall back to the editorial desk. */
export function getAuthorOrFallback(slug: string): Author {
  return AUTHOR_MAP.get(slug) ?? AUTHORS[0];
}

export const AUTHOR_SLUGS = AUTHORS.map((a) => a.slug);
