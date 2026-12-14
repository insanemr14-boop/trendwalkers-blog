/**
 * Generates the 1200x630 Open Graph card for every article, plus the site
 * default card.
 *
 * TEXT-FREE BY DESIGN
 * resvg (the renderer behind sharp's SVG support) resolves fonts from the host
 * system. There is no guarantee the rendering machine has a font with Latin
 * glyphs: when it does not, every character rasterises as a tofu box, which
 * looks far worse than no text at all. So the card carries brand and category
 * identity through colour and vector artwork only. The article title reaches
 * social platforms through the `og:title` meta tag, which X, LinkedIn, Slack,
 * Discord and Facebook all render alongside the image.
 *
 * WHY THIS IS A COMMITTED ARTEFACT, NOT A BUILD STEP
 * Running it during `astro build` would make the output depend on whatever the
 * CI container happens to have installed. Instead: run it locally, eyeball the
 * result, commit the PNGs. The deploy build then just serves static files.
 *
 * Run after adding an article:  npm run og
 */
import sharp from 'sharp';
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const ARTICLES = fileURLToPath(new URL('../content/articles/', import.meta.url));
const OUT = fileURLToPath(new URL('../public/og/', import.meta.url));

const WIDTH = 1200;
const HEIGHT = 630;

const BRAND = '#D97706';

// Mirrors src/config/categories.ts. Kept as literals rather than imported
// because this script runs outside the Astro/TypeScript pipeline.
const ACCENTS = {
  'seo': '#D97706',
  'local-marketing': '#B45309',
  'ai-search': '#0F766E',
  'google-updates': '#2563EB',
  'social-media': '#EA580C',
  'instagram': '#DB2777',
  'linkedin': '#1D4ED8',
  'video-marketing': '#DC2626',
  'paid-ads': '#0891B2',
  'google-ads': '#16A34A',
  'meta-ads': '#2563EB',
  'analytics': '#475569',
  'content-marketing': '#CA8A04',
  'email-marketing': '#0D9488',
  'branding': '#9A3412',
  'marketing-strategy': '#334155',
};

const ICONS = {
  'seo': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  'local-marketing': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',
  'ai-search': 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  'google-updates': 'M4 5h13v14H4zM17 9h3v8a2 2 0 0 1-3 2M7 8h7M7 12h7M7 16h4',
  'social-media': 'M4 5h16v11H9l-5 4V5Z',
  'instagram': 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8.5 9a1 1 0 1 0 .01 0',
  'linkedin': 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  'video-marketing': 'M3 5h18v14H3zM7 5v14m10-14v14M3 9h4m10 0h4M3 15h4m10 0h4',
  'paid-ads': 'M4 19V5m0 14h16M8 15l4-5 3 3 5-7',
  'google-ads': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  'meta-ads': 'M7 9a3 3 0 1 0 0 6c2.5 0 3-3 5-3s2.5 3 5 3a3 3 0 1 0 0-6c-2.5 0-3 3-5 3s-2.5-3-5-3Z',
  'analytics': 'M4 19V5m0 14h16M8 15l4-5 3 3 5-7',
  'content-marketing': 'm4 20 1-5L16 4l4 4L9 19l-5 1Zm11-15 4 4',
  'email-marketing': 'M4 5h16v11H9l-5 4V5Z',
  'branding': 'M12 3a9 9 0 1 0 0 18c1.7 0 2-1 2-2s-.8-2 .5-2H17a4 4 0 0 0 4-4c0-5-4-8-9-8Zm-4 6h.01M8 14h.01M12 7h.01M16 9h.01',
  'marketing-strategy': 'M4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Zm4 0h8M12 8v8',
};

/** The brand glyph, matching src/components/Logo.astro and generate-icons.mjs. */
const LOGO_GLYPH = `
    <path d="M7.5 21.5 13 15.5l4 3.5 7.5-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M19.5 10.5h5.5V16" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;

/** Minimal front-matter reader: avoids a YAML dependency for two fields. */
function readField(frontMatter, key) {
  const match = frontMatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!match) return null;
  return match[1].trim().replace(/^['"]|['"]$/g, '').replace(/''/g, "'");
}

function card(category, seed) {
  const accent = ACCENTS[category] ?? BRAND;
  const icon = ICONS[category] ?? ICONS['seo'];

  // Deterministic node placement so a given article always renders identically.
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;

  const nodes = Array.from({ length: 12 }, (_, i) => {
    const v = (h >> (i * 2)) >>> 0;
    return { x: 40 + (v % 1120), y: 40 + ((v >> 6) % 550), r: 3 + ((v >> 3) % 4) };
  });

  const links = nodes
    .slice(0, -1)
    .map(
      (n, i) =>
        `<line x1="${n.x}" y1="${n.y}" x2="${nodes[i + 1].x}" y2="${nodes[i + 1].y}" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5"/>`
    )
    .join('');

  const dots = nodes
    .map((n) => `<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="#ffffff" fill-opacity="0.14"/>`)
    .join('');

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1c1917"/>
      <stop offset="100%" stop-color="#0c0a09"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.74" cy="0.3" r="0.8">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.12" cy="0.85" r="0.6">
      <stop offset="0%" stop-color="#0F766E" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0F766E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="55%" stop-color="#EA580C"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </linearGradient>
    <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="55%" stop-color="#EA580C"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow2)"/>
  ${links}${dots}

  <rect x="0" y="0" width="${WIDTH}" height="10" fill="url(#bar)"/>
  <rect x="0" y="${HEIGHT - 10}" width="${WIDTH}" height="10" fill="url(#bar)" fill-opacity="0.45"/>

  <g transform="translate(700 150) scale(15)" opacity="0.92">
    <path d="${icon}" fill="none" stroke="${accent}" stroke-width="1.5"
          stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <g transform="translate(110 200) scale(7)">
    <rect x="0" y="0" width="32" height="32" rx="8" fill="url(#logoGrad)"/>
    ${LOGO_GLYPH}
  </g>
</svg>`);
}

await mkdir(OUT, { recursive: true });

const files = (await readdir(ARTICLES)).filter((f) => /\.mdx?$/.test(f));
let written = 0;

for (const file of files) {
  const raw = await readFile(ARTICLES + file, 'utf8');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    console.warn('skip (no front matter):', file);
    continue;
  }

  const category = readField(fm[1], 'category');
  if (!category) {
    console.warn('skip (no category):', file);
    continue;
  }
  if (!ACCENTS[category]) {
    console.warn(`warn: unknown category "${category}" in ${file}, using brand default`);
  }

  const slug = readField(fm[1], 'slug') ?? file.replace(/\.mdx?$/, '');

  await sharp(card(category, slug))
    .png({ compressionLevel: 9 })
    .toFile(`${OUT}${slug}.png`);

  written++;
  console.log('og:', `${slug}.png`);
}

await sharp(card('seo', 'site-default'))
  .png({ compressionLevel: 9 })
  .toFile(fileURLToPath(new URL('../public/og-default.png', import.meta.url)));

console.log(`\ndone: ${written} article cards + og-default.png`);
