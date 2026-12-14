# TrendWalkers Insider

Digital marketing news, guides and playbooks for small businesses: SEO, local search,
social media, paid ads, analytics and email.

Production: <https://trendwalkers.dpdns.org>
Agency site: <https://trendwalkers.in>

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7, static output |
| Styling | Tailwind CSS 4 (`@theme` tokens in `src/styles/global.css`) |
| Content | Markdown in `content/articles/` |
| Search | Pagefind, built from `dist/` |
| Hosting | Cloudflare Pages, project `trendwalkers-blog`, auto-deploys from `main` |

## Adding an article

1. Create `content/articles/<slug>.md` with the front matter used by the existing posts
   (title, description, excerpt, seoTitle, seoDescription, author, category, tags, type,
   publishDate, heroAlt, faq).
2. `category` must be a slug from `src/config/categories.ts`; `author` a slug from
   `src/config/authors.ts`.
3. Put the in-body graphic at `public/images/articles/<slug>-outline.webp`.
4. Run `npm run og` to create the share card in `public/og/`.
5. Commit and push to `main`. Cloudflare builds with `npm run build` and publishes `dist/`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | `astro build` then Pagefind index |
| `npm run og` | Generate share cards for articles |
