# Alina Olar — Product Designer Portfolio

Personal portfolio website of Alina Olar, a Product Designer working on B2B SaaS, ERP systems and AI products. It presents case studies with research, design decisions, interactive prototypes and measured product outcomes, in Russian and English.

The site was migrated from an exported single-file Claude artifact (kept read-only in `reference/`, which is git-ignored) to Next.js. The original design is reproduced 1:1: same markup structure, class names, styles, animations and copy.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack), static generation
- React 19, TypeScript (strict)
- Tailwind CSS 4 (theme + utilities, without preflight) on top of the original hand-written CSS
- npm
- Deployed on Vercel

Runtime dependencies: `next`, `react`, `react-dom` and `@vercel/analytics`.

## Features

- **Bilingual routes**: `/ru/…` and `/en/…`, both pre-rendered. `/` redirects to the saved language (cookie `lang`) or the browser language (`ru*` → Russian, otherwise English). The RU/EN switch keeps the scroll position.
- **Home page** (`/ru`, `/en`): bento hero with a live phone mini app («Знакомство с Алиной»: a task checklist with confetti and a scripted Q&A assistant), a sticky stack of case cards with a depth effect, experience and skills, contacts.
- **Case studies** (`/[lang]/cases/[slug]`):
  - `docs`, `requests`, `projects`: long-read pages with a sticky table of contents, illustrated decisions, video prototypes that play only while visible, a lightbox (mouse and keyboard), count-ups, animated mobile flows and live "agent chat" phones.
  - `ai`: a product-landing style page with canvas animations, a quick-add demo, a video anatomy with synced callouts, an agent switcher with live chats, and more.
- **Light and dark theme** with the circular view-transition reveal, no flash on load (theme is applied before the first paint).
- **Respects `prefers-reduced-motion`**: animations are disabled or show their final state.
- **SEO**: per-page titles and descriptions, canonical URLs and `hreflang` alternates, Open Graph / Twitter image, `sitemap.xml`, `robots.txt`, a styled 404 page. Content is server-rendered HTML.
- **Vercel Web Analytics** via `@vercel/analytics` (`<Analytics />` in `src/app/[lang]/layout.tsx`), rendered only in production deployments on Vercel (`VERCEL_ENV=production`).

## Requirements

- Node.js **20.9 or newer** (required by Next.js 16). Developed and verified with Node.js 26 and npm 11.
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you will be redirected to `/ru` or `/en`.

## npm scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server (http://localhost:3000). |
| `npm run build` | Create the production build (all pages are pre-rendered). |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Run ESLint (`reference/` is ignored). |
| `npm run typecheck` | Type-check the project with `tsc --noEmit`. |

## Project structure

```
src/
  app/
    [lang]/layout.tsx            Root layout: <html lang>, theme init script, font preloads, metadata
    [lang]/page.tsx              Home page
    [lang]/cases/[slug]/page.tsx Case study pages (long-read or the AI landing)
    [lang]/not-found.tsx         404 inside a locale
    [lang]/opengraph-image.png   Open Graph / Twitter image
    global-not-found.tsx         404 for URLs that match no route
    globals.css                  Tailwind setup, CSS layers, imports of src/styles, design tokens
    sitemap.ts, robots.ts        sitemap.xml and robots.txt
    icon.svg, apple-icon.png     Favicons
  proxy.ts                       Redirects locale-less URLs ("/") to /ru or /en
  components/
    ui/                          Shared UI: theme toggle, language switch, clock, reveal observer, icons, 404
    sections/                    Home page sections (hero, phone mini app, work, about, contact, footer)
    case/                        Long-read case page: blocks, illustrations, media, client engines
    ai-landing/                  AI case landing sections
    pa-chat/                     Live "agent chat" phone (markup + mount component)
  content/
    site.ts                      Person, hero tiles, links, experience, skills, stats
    ui.ts                        Interface strings (buttons, labels)
    alina-app.ts                 Phone mini app: questions, keywords, answers, tasks
    projects/                    One module per case study + index.ts (order)
  lib/
    i18n.ts                      Locales, t(), link helpers
    rich-text.tsx                Inline markup used in the copy (see below)
    site.ts                      Site URL, theme colors, theme init script
    pa/                          Agent chat scripts and markup tree
    engines/                     Imperative animations (canvas, typing, video sync, chat player…)
    hooks/                       useReducedMotion
  styles/                        Fonts and the original stylesheet (see "Styles")
  types/                         TypeScript types for the content model
  assets/                        Images (statically imported, optimized by next/image)
public/
  fonts/                         Self-hosted web fonts (woff2)
  media/                         Videos and their poster images
reference/                       Original exported artifact (read-only, git-ignored)
```

## Editing content

All copy lives in `src/content/`, separate from the components. Every text has two versions:

```ts
title: { ru: "Система документоборота", en: "Document management system" },
```

Keep both languages in sync when editing. Inline markup inside strings:

| Markup | Result | Used in |
| --- | --- | --- |
| `*word*` | gradient highlight / italic accent | hero positioning, case headlines |
| `[[text]]` | text that looks selected with a cursor | case card texts, labels |
| `**text**` | bold | case texts, chat scripts |
| `Title \| grey part` | two-tone heading | section titles |
| `[1]` | footnote marker (removed from the rendered text) | case texts |

Internal links in content use shortcuts that are resolved per language: `#case-<slug>` → case page, `#work`, `#about`, `#contact` → home page sections.

### Case studies

- Each case is a module in `src/content/projects/` (`docs.ts`, `ai.ts`, `requests.ts`, `projects.ts`). Card fields (`title`, `text`, `metric`, `tags`, `cover2`, `grad`, `year`, `type`) feed the work card on the home page; `page` holds the case page content.
- **Order / hide / add**: edit the `projects` array in `src/content/projects/index.ts`. The order is used on the home page and for the "next case" link. Removing a project from the array hides its card and page.
- Long-read pages (`docs`, `requests`, `projects`) are typed with `CaseProject` (`src/types/case.ts`) and rendered by `src/components/case/case-page.tsx`. Each optional block (`users`, `research`, `voices`, `timeline`, `decisions`, `showcase`, `integrations`, `results`, `learnings`, …) renders only when present. Decision illustrations are chosen by their `ill` key (`src/components/case/illustrations/`).
- The `ai` case uses its own layout (`src/components/ai-landing/`); its landing copy is in `src/content/projects/ai-landing.ts`.
- A brand-new case with a new layout or new illustrations needs new components: the existing blocks reproduce the original design exactly and are not generic page builders.

## Images, videos and fonts

- **Images** go to `src/assets/` and are imported in content modules or components:
  ```ts
  import img_docflow from "@/assets/shots/docflow.jpg";
  cover2: { web: img_docflow },
  ```
  They are rendered with `next/image` (responsive sizes, lazy loading, WebP/AVIF). UI screenshots use `quality={90}` (allowed values are set in `next.config.ts` → `images.qualities`).
- **Videos** and their posters go to `public/media/` and are referenced by path, e.g. `src: "/media/cases/docs/docflow.mp4", poster: "/media/cases/docs/docflow-poster.jpg"`. Videos are muted, loop, use `preload="metadata"` and play only while visible. Keep them small (H.264 MP4, ≤ 1600 px wide); for very large files consider an external video host.
- **Fonts** are self-hosted in `public/fonts/` and declared in `src/styles/00-fonts.css`: Inter, Inter Tight, Instrument Serif (italic), Onest, Source Sans 3, Caveat. They are the exact files Google Fonts serves for the original design, so text metrics match it. Each family is split by `unicode-range`, so a file is downloaded only when its characters are used. The first-screen fonts are preloaded in `src/app/[lang]/layout.tsx`.
- **Favicon and social image**: `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/[lang]/opengraph-image.png` (1200×630) with its alt text in `opengraph-image.alt.txt`.

## Styles

- `src/styles/01-…17-*.css` are the original stylesheet, split into sequential chunks and cleaned of rules that can never match. **The import order in `src/app/globals.css` matters**: the cascade (including `!important`) depends on it.
- All of it sits in one cascade layer (`legacy`); Tailwind utilities are in a later layer, so they can be used in new code and override the original rules. Tailwind's preflight is intentionally not loaded: the design relies on browser default styles.
- `18-…22-migration*.css` hold the few rules added during the migration (each one is commented).
- Design tokens are CSS variables (`--bg`, `--tile`, `--text`, `--muted`, `--line`, `--accent`, `--radius`, `--gap`, fonts, …) defined in `01-base.css` and overridden for the dark theme in `06-theme-dark.css`; `globals.css` exposes them to Tailwind (`bg-bg`, `text-muted`, `rounded-tile`, `font-head`, …).
- Dark theme: `html[data-theme="dark"]` (Tailwind `dark:` variant is mapped to it).
- Build notes: the CSS minifier drops an unprefixed `backdrop-filter` that is followed by `-webkit-backdrop-filter`, so write the prefixed declaration first. It may also merge `grid-template-*` longhands into a shorthand; check grid layouts after editing them.

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Absolute site URL (e.g. `https://example.com`) used for canonical URLs, `hreflang`, Open Graph, `sitemap.xml` and `robots.txt`. On Vercel it falls back to the production domain (`VERCEL_PROJECT_PRODUCTION_URL`); locally to `http://localhost:3000`. |

No other configuration or secrets are needed. Do not commit `.env*` files.

## Production build

```bash
npm run build
npm run start
```

All 10 pages (home and four case studies × two languages) are pre-rendered as static HTML; only the small `proxy.ts` redirect for locale-less URLs runs on request.

## Deployment on Vercel

1. Push the repository to GitHub (or GitLab / Bitbucket).
2. In Vercel, **Add New → Project**, import the repository. The framework preset is detected as Next.js; keep the default build command (`next build`) and output settings.
3. Add `NEXT_PUBLIC_SITE_URL` (your production domain) under **Settings → Environment Variables**.
4. In the project, open **Analytics** and click **Enable** (Web Analytics). Without this, the analytics script is not served and no data is collected.
5. Deploy. Optionally connect a custom domain.

The repository does not contain any Vercel-specific configuration files; none are required.
