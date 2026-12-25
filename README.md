<div align="center">

# We Are Travellers

**Dispatches from the long way around — an independent editorial travel journal and slow-travel atlas.**

![Project Status](https://img.shields.io/badge/status-portfolio%20demo-6ad1c5?style=flat-square&labelColor=091a2e)
![React](https://img.shields.io/badge/React-18.3-2e7b94?style=flat-square&labelColor=091a2e)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-2e7b94?style=flat-square&labelColor=091a2e)
![Vite](https://img.shields.io/badge/Vite-5.4-112840?style=flat-square&labelColor=091a2e)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-112840?style=flat-square&labelColor=091a2e)

We Are Travellers is a fictional travel publication and frontend engineering portfolio project designed around unhurried exploration. It combines long-form editorial storytelling, a structured destination atlas, seasonal trip planning, multi-country itineraries, and an in-memory field guide shop inside an accessible dual-theme React application.

</div>

---

## Preview

No homepage screenshot is currently committed in the repository (`public/images/og-cover.jpg` is a photographic Open Graph cover image rather than an interface capture).

**Recommended asset location:** `docs/screenshots/homepage-desktop.png` (kept outside `public/` so documentation assets are not bundled into production builds).

<!--
Once a homepage capture is saved at docs/screenshots/homepage-desktop.png
(for example, 1440x900 desktop viewport showing the hero, search card, and Ocean Deep palette),
replace this comment with:

![We Are Travellers editorial homepage in dark Ocean Deep theme](docs/screenshots/homepage-desktop.png)
-->

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture and Project Structure](#architecture-and-project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Quality Assurance and Testing](#quality-assurance-and-testing)
- [Responsive Design and Accessibility](#responsive-design-and-accessibility)
- [SEO and Performance](#seo-and-performance)
- [Demo Scope and Limitations](#demo-scope-and-limitations)
- [Future Improvements](#future-improvements)
- [Author and Project Information](#author-and-project-information)

---

## Overview

Travel sites often optimize for booking funnels, dense checklists, and aggressive pop-ups. **We Are Travellers** explores the opposite premise: an editorial reading experience centered on slow travel, seasonal awareness, cultural context, and clean frontend engineering.

### Navigation Model

The destination atlas follows a three-level editorial hierarchy that links inspiration to practical context:

```text
Continent -> Country -> Article
```

- **Continents** (`7` regions: Europe, Asia, Africa, Central America, South America, Oceania, and North America) introduce regional character, link directly to each country, and preview dispatches.
- **Countries** (`26` destinations) pair editorial overviews with key regions, theme filters, paginated story archives, local pocket phrases with BCP 47 language tags, recommended travel months, and cross-linked overland routes.
- **Articles** (`78` stories total: `3` featured cover/highlight dispatches and `75` country-nested articles) provide long-form reading layouts with drop caps, estimated reading times, inline photography, share-link copy actions, related stories, and route context.

### Visual Identity — Ocean Deep

The interface pairs an editorial serif/sans typographic hierarchy (`Newsreader` for display headings and `Figtree` for body copy, both self-hosted) with a dual-theme HSL token system:

| Role | Dark Theme | Light Theme |
| --- | --- | --- |
| Primary surface | Deep ocean navy (`#091a2e`) | Warm ivory paper (`#f6f2ea`) |
| Elevated card surface | Midnight blue (`#112840`) | Crisp warm card (`#fcfbf8`) |
| Primary text | Warm ivory (`#f5f1e8`) | Deep navy ink (`#0b213b`) |
| Primary accent | Soft mint (`#6ad1c5`) | Deep ocean-mint (`#176063`) |
| Secondary ocean tone | Muted ocean blue (`#2e7b94`) | Soft coastal slate |

Photographic overlays use dedicated theme-invariant scrim tokens (`--scrim`, `--on-scrim`, `--on-scrim-muted`, `--on-scrim-accent`) so text over imagery maintains a consistent deep-navy contrast layer in both light and dark modes.

---

## Features

### 1. Editorial Homepage and Destination Discovery

The landing page opens with a full-bleed hero frame, quick-access archive search card, featured story bento layout (lead cover story, two secondary features, and a numbered editor's pick list), a seven-continent atlas grid, a three-route preview, the seasonal calendar, featured field guides, and a newsletter demo section.

### 2. Interactive Destination Atlas

Visitors can browse `/destinations`, narrow the grid by continent pill toggles (`aria-pressed`), and filter live across continent names, country names, regions, and travel themes. Each continent and country route renders dedicated breadcrumbs, archive counts, and empty states with one-click filter resets when no entries match.

### 3. Global Command Search (`Cmd/Ctrl + K`)

A keyboard-accessible command palette built on `cmdk` and Radix Dialog indexes the entire client catalog (`127` entries across continents, countries, articles, travel routes, shop guides, and static pages). Typing in the hero search card displays up to five live matches inline and hands off the current query straight into the full command dialog on submit. Search supports multi-token, case-insensitive matching across titles, subtitles, and keywords, with grouped results, empty-query guidance, and `Escape` dismissal.

### 4. Seasonal Travel Calendar

An interactive 12-month selector on the homepage recommends countries whose curated `bestMonths` window matches the active month. Selection state is synchronized with the `?month=` URL query parameter (with `preventScrollReset`), making seasonal views linkable and shareable. Country pages link their highlighted best months directly back to `/?month=<1-12>`.

### 5. Multi-Country Travel Itineraries

Five multi-country overland and coastal routes are listed at `/routes` with a featured route bento card and difficulty filtering (`All`, `Easy`, `Moderate`, `Challenging`). Detail pages (`/routes/:routeId`) present structured metrics (duration, stop count, difficulty, best season, illustrative budget), highlights, chronological day-by-day stages, practical notes, and cross-links back to covered country guides.

### 6. Editorial Travel Journal

Individual article pages (`/article/:articleId`) include cover photography, publication metadata (author, formatted `<time>` date, calculated reading time), drop-cap typography constrained to a comfortable `65ch` measure, mid-article figures, clipboard link copying with toast feedback, destination context callouts, related routes, and deterministic related-article recommendations prioritized by same country, then same continent.

### 7. Field Guide Shop and Shopping Cart

Four illustrative digital field guides are available at `/shop` and `/shop/:productId` with ratings, page counts, format labels, feature checklists, and chapter outlines. Clicking **Add** updates a single session-only cart (`CartProvider`) with live header badge counts and toast notifications. The `/cart` view supports quantity steppers, validated numeric input (`1–99`), item removal, clearing the cart, integer-cent subtotal/total calculation, and an honest simulated checkout state.

### 8. Light and Dark Themes

A header toggle switches between dark and light palettes while respecting `prefers-color-scheme: light` by default (falling back to dark otherwise). User overrides persist in `localStorage` under `wat-theme`, clear automatically when toggled back to match the OS preference, synchronize across tabs via the `storage` event, and keep `<meta name="color-scheme">` updated. An inline pre-paint script in `index.html` applies the resolved theme class before React mounts to prevent flashes of the wrong theme.

### 9. Responsive Navigation and Mobile Experience

Desktop viewports (`lg+`) use a sticky translucent header with a hover- and click-activated Destinations mega menu covering all seven continents and twenty-six countries, dismissed via `Escape`, outside pointer interaction, or route navigation. Smaller viewports switch to a right-aligned native HTML `<dialog>` drawer opened with `showModal()`, complete with scroll-contained backdrop handling, keyboard focus on the close button, and compact action controls.

### 10. Accessibility and SEO

The application implements a skip-to-main-content link, semantic landmarks, `aria-label`ed navigation, `:focus-visible` outlines, reduced-motion handling, accessible dialog/form semantics, per-route `<SEO>` metadata via `react-helmet-async`, route-specific JSON-LD structured data, and automated XML sitemap generation. Detailed implementation specifics are documented in [Responsive Design and Accessibility](#responsive-design-and-accessibility) and [SEO and Performance](#seo-and-performance).

---

## Technology Stack

All versions reflect the exact declarations in [package.json](package.json).

### Frontend Framework

- **React** `^18.3.1` and **React DOM** `^18.3.1`

### Language and Routing

- **TypeScript** `^5.8.3`
- **React Router DOM** `^6.30.1`

### Styling and Design System

- **Tailwind CSS** `^3.4.17` with CSS custom properties (`src/index.css`)
- **PostCSS** `^8.5.6` and **Autoprefixer** `^10.4.21`
- **tailwindcss-animate** `^1.0.7` and **@tailwindcss/typography** `^0.5.16` (installed in `devDependencies`; not currently registered in `tailwind.config.ts`)
- **class-variance-authority** `^0.7.1`, **clsx** `^2.1.1`, and **tailwind-merge** `^2.6.0`
- **@fontsource/newsreader** `^5.3.1` and **@fontsource/figtree** `^5.2.10`

### UI Components and Interactions

- **@radix-ui/react-dialog** `^1.1.14` (command palette dialog shell)
- **@radix-ui/react-label** `^2.1.7`
- **@radix-ui/react-slot** `^1.2.3`
- **cmdk** `^1.1.1` (command search interface)
- **sonner** `^1.7.4` (theme-aware toast notifications)
- Local shadcn/ui-style primitives under `src/components/ui/` (configured via [components.json](components.json))

### Animations and Icons

- **framer-motion** `^12.36.0` (hero entrance animations wrapped in `<MotionConfig reducedMotion="user">`)
- **lucide-react** `^0.462.0`

### SEO and Metadata

- **react-helmet-async** `^3.0.0`
- **scripts/generate-sitemap.ts** (build-time sitemap generator executed via `tsx`)

### Testing and Quality Assurance

- **Vitest** `^3.2.4` with **jsdom** `^20.0.3`
- **@testing-library/react** `^16.0.0` and **@testing-library/jest-dom** `^6.6.0`
- **@playwright/test** `^1.57.0`
- **ESLint** `^9.32.0` with **@eslint/js** `^9.32.0`, **typescript-eslint** `^8.38.0`, **eslint-plugin-react-hooks** `^5.2.0`, **eslint-plugin-react-refresh** `^0.4.20`, and **globals** `^15.15.0`

### Build and Development Tools

- **Vite** `^5.4.19` with **@vitejs/plugin-react-swc** `^3.11.0`
- **tsx** `^4.22.4`
- **@types/node** `^22.16.5`, **@types/react** `^18.3.23`, and **@types/react-dom** `^18.3.7`

---

## Architecture and Project Structure

### Entry Points

- **[index.html](index.html)** — Document shell, inline theme-bootstrap script, favicons, static `Organization` JSON-LD, and intentionally minimal metadata (no page-specific `description`, `og:*`, or `twitter:*` tags so per-route values are never shadowed).
- **[src/main.tsx](src/main.tsx)** — Imports self-hosted `Figtree` and `Newsreader` font weights, loads `src/index.css`, and mounts `<App />` inside `<HelmetProvider>`.
- **[src/App.tsx](src/App.tsx)** — Configures `<MotionConfig reducedMotion="user">`, `<Sonner />`, `<BrowserRouter>`, `<CartProvider>`, `<SearchProvider>`, and `<Suspense fallback={<LoadingIndicator />}>` wrapping all routes.

### Routing Table

`Index` is eagerly imported for the landing route; all other page components are lazy-loaded via `React.lazy()`.

| Route | Component | Loading | Purpose |
| --- | --- | --- | --- |
| `/` | `src/pages/Index.tsx` | Eager | Editorial homepage, hero search, seasonal calendar |
| `/destinations` | `src/pages/Destinations.tsx` | Lazy | Filterable atlas across seven continents |
| `/destinations/:continent` | `src/pages/ContinentPage.tsx` | Lazy | Continent overview, countries, story archive |
| `/destinations/:continent/:country` | `src/pages/CountryPage.tsx` | Lazy | Country guide, category filters, pagination, phrases |
| `/article/:articleId` | `src/pages/ArticlePage.tsx` | Lazy | Long-form travel dispatch and related content |
| `/routes` | `src/pages/Routes.tsx` | Lazy | Route directory with difficulty filter |
| `/routes/:routeId` | `src/pages/RouteDetailPage.tsx` | Lazy | Itinerary breakdown, metrics, field tips |
| `/shop` | `src/pages/Shop.tsx` | Lazy | Illustrative field guide catalog |
| `/shop/:productId` | `src/pages/ProductDetailPage.tsx` | Lazy | Guide details, chapter outline, add to demo cart |
| `/cart` | `src/pages/Cart.tsx` | Lazy | In-memory cart and simulated checkout |
| `/about` | `src/pages/About.tsx` | Lazy | Editorial concept, manifesto, catalog summary |
| `/contact` | `src/pages/Contact.tsx` | Lazy | Validated local-preview contact form and FAQ |
| `*` | `src/pages/NotFound.tsx` | Lazy | Fallback 404 page with search action |

### Directory Tree

```text
we-are-travellers/
├── e2e/
│   └── app.spec.ts                 # Playwright end-to-end verification suite
├── public/
│   ├── images/                     # 49 static media files (17 JPGs, 32 WebP variants)
│   ├── apple-touch-icon.png
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml                 # Generated by scripts/generate-sitemap.ts (126 URLs)
├── scripts/
│   └── generate-sitemap.ts         # Pre-dev and pre-build XML sitemap generator
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx          # Mega menu, actions, native <dialog> mobile drawer
│   │   │   └── Layout.tsx          # Skip link, demo banner, scroll-to-top, landmarks
│   │   ├── ui/                     # Reusable primitives (badge, button, command, dialog,
│   │   │                           # input, label, sonner, textarea + variant modules)
│   │   ├── ArticleCard.tsx
│   │   ├── Breadcrumbs.tsx
│   │   ├── CartProvider.tsx        # Single in-memory cart provider inside BrowserRouter
│   │   ├── EditorialImage.tsx      # Responsive <picture> with WebP srcSet and dimensions
│   │   ├── EmptyState.tsx
│   │   ├── LoadingIndicator.tsx    # Semantic indeterminate <progress> spinner
│   │   ├── NewsletterSignup.tsx    # inline, hero, and split demo signup variants
│   │   ├── ProductCard.tsx
│   │   ├── RouteCard.tsx
│   │   ├── SEO.tsx                 # Per-route Helmet metadata and JSON-LD renderer
│   │   ├── SearchCommand.tsx       # cmdk + Radix Dialog global search UI
│   │   ├── SearchProvider.tsx      # Cmd/Ctrl+K and Escape state controller
│   │   ├── SectionHeading.tsx
│   │   └── ThemeToggle.tsx
│   ├── data/
│   │   ├── destinations.ts         # 7 continents, 26 countries, 78 articles, lookup helpers
│   │   ├── products.ts             # 4 illustrative field guides
│   │   └── routes.ts               # 5 multi-country routes and country cross-lookup
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useSearch.ts
│   │   └── useTheme.ts             # localStorage + system theme + cross-tab sync
│   ├── lib/
│   │   ├── cart-context.ts
│   │   ├── cart.ts                 # Pure quantity validation and integer-cent totals
│   │   ├── image-meta.ts           # Intrinsic width/height map and WebP variant helper
│   │   ├── search-context.ts
│   │   ├── search.ts               # Index builder and multi-token filter
│   │   ├── site.ts                 # Site config and VITE_SITE_URL resolution
│   │   ├── travel-month.ts         # Seasonal recommendation filter
│   │   └── utils.ts                # Tailwind class-merging helper (cn)
│   ├── pages/                      # 13 routed page components (all render <SEO />)
│   ├── test/
│   │   ├── cart.test.ts
│   │   ├── data-integrity.test.ts
│   │   ├── search.test.ts
│   │   ├── seo.test.ts
│   │   ├── setup.ts
│   │   ├── travel-month.test.ts
│   │   └── ui-journeys.test.tsx
│   ├── App.tsx
│   ├── index.css                   # Ocean Deep tokens, base styles, accessibility utilities
│   ├── main.tsx
│   └── vite-env.d.ts
├── AGENTS.md                       # Repository conventions for SEO and cart state
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── playwright-fixture.ts
├── playwright.config.ts
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── vitest.config.ts
```

### Key Engineering Decisions

- **Pure Client-Side Search Architecture:** Because the entire editorial archive is static TypeScript data, `buildSearchIndex()` in [src/lib/search.ts](src/lib/search.ts) compiles `127` entries into a uniform `SearchEntry` structure and `searchCatalog()` performs multi-token substring matching directly in memory. `CommandDialog` sets `shouldFilter={false}` so the exact same matching logic powers both the inline hero preview and the full `Cmd/Ctrl + K` command palette with zero network latency or duplicate algorithms.
- **Single In-Memory Cart State:** A single `CartProvider` sits inside `<BrowserRouter>` and stores items exclusively in React state (`useState<CartItem[]>([])`), intentionally avoiding `localStorage`, cookies, or a second state store. Mutations validate product existence against the catalog and delegate to pure helpers in [src/lib/cart.ts](src/lib/cart.ts).
- **Integer-Cent Money Calculations:** `totalCents()` in [src/lib/cart.ts](src/lib/cart.ts) converts unit prices via `Math.round(price * 100)` before multiplying by quantity and summing, converting back to euros only at the context boundary (`totalCents(items, products) / 100`). This prevents floating-point drift on decimal prices such as `€27.50` or `€24.95`, and `changeQuantity()` rejects non-integer, negative, `NaN`, or `> 99` quantities.
- **Lazy-Loaded Routes and Manual Chunks:** Keeping `Index` eager protects the primary landing entry path while deferring the other `12` page routes behind `React.lazy()` and `<Suspense>`. [vite.config.ts](vite.config.ts) further splits `vendor` (`react`, `react-dom`, `react-router-dom`) and `motion` (`framer-motion`) into separate Rollup chunks.
- **SEO Metadata and Automated Sitemap Generation:** `index.html` keeps no page-specific meta tags, ensuring every page's `<SEO>` component has sole ownership over title, description, canonical link, Open Graph, Twitter, and JSON-LD values. Static data modules double as the single source of truth for [scripts/generate-sitemap.ts](scripts/generate-sitemap.ts), which runs automatically via `predev` and `prebuild` hooks to regenerate `public/sitemap.xml` (`126` entries; `/cart` and `*` are intentionally excluded).

---

## Getting Started

### Prerequisites

- **Node.js** (verified in this workspace with `v22.14.0`; `package.json` does not declare a strict `engines` range)
- **npm** (repository uses `package-lock.json`)
- **Playwright Chromium** (only required when running `npm run test:e2e`)

### Installation and Local Development

1. Clone the repository:

   ```sh
   git clone https://github.com/soummarin/we-are-travellers.git
   cd we-are-travellers
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Start the development server (runs `predev` sitemap generation automatically, then serves via Vite on port `8080`):

   ```sh
   npm run dev
   ```

4. Build for production (runs `prebuild` sitemap generation automatically, then bundles to `dist/`):

   ```sh
   npm run build
   ```

5. Preview the production bundle locally:

   ```sh
   npm run preview
   ```

### Available npm Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Starts dev server on `http://localhost:8080` (`predev` regenerates `public/sitemap.xml`) |
| `build` | `vite build` | Produces production bundle in `dist/` (`prebuild` regenerates `public/sitemap.xml`) |
| `build:dev` | `vite build --mode development` | Builds bundle using Vite development mode |
| `preview` | `vite preview` | Serves the built `dist/` output locally |
| `typecheck` | `tsc --noEmit` | Invokes `tsc --noEmit` against root `tsconfig.json` (see [Quality Assurance and Testing](#quality-assurance-and-testing)) |
| `lint` | `eslint .` | Runs ESLint across `.ts`/`.tsx` source files (ignores `dist`) |
| `test` | `vitest run` | Executes Vitest unit, component, integrity, and SEO suites once |
| `test:watch` | `vitest` | Runs Vitest in interactive watch mode |
| `test:e2e` | `playwright test` | Executes Playwright browser tests against `vite preview` on `127.0.0.1:4179` |

---

## Environment Configuration

Both environment variables are **optional**. When neither is provided, canonical URLs, Open Graph/Twitter image URLs, JSON-LD URLs, and generated sitemap `<loc>` entries fall back to `https://wearetravellers.com`.

| Variable | Consumed by | Optional | Purpose |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | [src/lib/site.ts](src/lib/site.ts) and [scripts/generate-sitemap.ts](scripts/generate-sitemap.ts) | Yes | Origin used by the client app for canonical URLs, social share URLs, and JSON-LD links; also used as a fallback by the sitemap generator when `SITE_URL` is unset. Trailing slashes are stripped automatically. |
| `SITE_URL` | [scripts/generate-sitemap.ts](scripts/generate-sitemap.ts) | Yes | Takes precedence over `VITE_SITE_URL` inside `scripts/generate-sitemap.ts` when writing `public/sitemap.xml` during `predev` and `prebuild`. |

### Example Usage

No `.env.example` file is currently committed in the repository. Because `scripts/generate-sitemap.ts` reads `process.env` directly via `tsx` without a `.env` loader, pass environment variables in the shell when running a build for a custom domain so both Vite and the sitemap generator receive the same origin:

```sh
SITE_URL=https://your-domain.com VITE_SITE_URL=https://your-domain.com npm run build
```

For Vite client configuration alone (such as local `.env` files), a minimal `.env.example` snippet looks like:

```dotenv
# Optional: custom production origin (no trailing slash required)
VITE_SITE_URL=https://wearetravellers.com
```

> **Note:** `public/robots.txt` and the static `Organization` JSON-LD block in `index.html` currently contain `https://wearetravellers.com` directly and are not rewritten by `VITE_SITE_URL` or `SITE_URL`.

---

## Quality Assurance and Testing

Run the verification commands independently from the repository root:

```sh
npm run typecheck
npm run lint
npm run test
npm run build
npm run test:e2e
```

Run `npm run build` before `npm run test:e2e`, because [playwright.config.ts](playwright.config.ts) launches `npx vite preview --host 127.0.0.1 --port 4179 --strictPort` to test the production bundle directly. On macOS, `playwright.config.ts` automatically falls back to a cached `chromium_headless_shell` binary under `~/Library/Caches/ms-playwright` if Playwright's default executable path is absent.

### What Each Check Covers

- **TypeScript (`npm run typecheck`)** — Runs `tsc --noEmit` against the root [tsconfig.json](tsconfig.json) without emitting artifacts (note: root `tsconfig.json` sets `"files": []` and delegates to `tsconfig.app.json` / `tsconfig.node.json` via project references, so running `tsc --noEmit` alone does not type-check those referenced configs unless passed `-p tsconfig.app.json` or `-b`).
- **ESLint (`npm run lint`)** — Enforces recommended JavaScript/TypeScript rules, React Hooks rules, and React Refresh export checks across `.ts` and `.tsx` files.
- **Vitest (`npm run test`)** — Runs jsdom-based suites under `src/test/`:
  - `cart.test.ts` — Quantity merging, removal at zero, invalid quantity rejection, and integer-cent totals.
  - `data-integrity.test.ts` — Unique slugs/IDs across all continents, countries, and articles, deterministic related articles, country-route cross-links, and verification that every referenced media asset exists on disk in `public/`.
  - `search.test.ts` — Coverage of all six entry types, case-insensitive matching across catalog types, and empty-result behavior.
  - `seo.test.ts` — Ensures every file in `src/pages/` renders `components/SEO`, confirms `index.html` contains no shadowed page-specific meta tags, and guards against template leftovers.
  - `travel-month.test.ts` — Seasonal filtering accuracy and out-of-range month handling.
  - `ui-journeys.test.tsx` — Component integration flows for shop/cart/simulated checkout, contact form validation and local draft preview, and theme toggling.
- **Playwright (`npm run test:e2e`)** — Exercises Chromium against the built app (`e2e/app.spec.ts`):
  - Homepage rendering, hero-to-command search handoff, empty results, `Escape` and `ControlOrMeta+k` shortcuts, and `?month=` seasonal URL synchronization without console/page errors.
  - `Continent -> Country -> Article` navigation, atlas filtering, category filtering, clipboard button presence, and return links.
  - Shop add-to-cart, header count badge, cart quantity updates, removal, and simulated checkout messaging.
  - Dark/light theme toggle persistence across client-side navigation.
  - Mobile drawer open/close/navigation and zero horizontal overflow across five viewports (`375×812`, `390×844`, `768×1024`, `1024×768`, `1440×900`) on 11 core routes.
  - Internal link crawl across core pages verifying zero broken links hitting the 404 screen.
- **Production Build (`npm run build`)** — Confirms sitemap generation succeeds and Vite compiles/bundles all lazy chunks cleanly.

> No test counts, coverage percentages, or pass-status claims are listed here; execute the commands above locally to verify your environment and current revision.

---

## Responsive Design and Accessibility

- **Fluid Multi-Viewport Layouts:** Grids adapt across mobile, tablet, laptop, and desktop breakpoints (`sm`, `md`, `lg`, `xl`, and `container` max `1360px` in `tailwind.config.ts`). The layout wrapper uses `overflow-x-clip`, and the Playwright suite checks horizontal overflow at `375px`, `390px`, `768px`, `1024px`, and `1440px`.
- **Keyboard Navigation:** Full keyboard flows cover the skip-to-content link, `Cmd/Ctrl + K` global search toggle, `Escape` dismissal for the search dialog, desktop mega menu, and mobile drawer, plus `enterKeyHint` hints across contact inputs.
- **Accessible Dialogs and Navigation:** Search runs inside a Radix Dialog with visually hidden `DialogTitle` and `DialogDescription` for screen readers. Mobile navigation uses a native modal `<dialog>` (`showModal()`) with `overscroll-behavior: contain` and `aria-label="Site navigation"`. Filter pills expose `aria-pressed`, pagination buttons expose `aria-current="page"`, and breadcrumb trails render `<nav aria-label="Breadcrumb">` with `aria-current="page"` on the active item.
- **Focus Indicators:** A global `:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible` rule applies a `2px` outline using `--ring` with a `3px` offset. Skip links remain visually hidden until focused.
- **Reduced Motion:** `<MotionConfig reducedMotion="user">` disables or reduces Framer Motion animations when requested by the operating system. `src/index.css` switches `scroll-behavior` to `auto` and slows/removes the indeterminate `<progress>` dash animation under `@media (prefers-reduced-motion: reduce)`, with `forced-colors: active` fallbacks for high-contrast modes.
- **Semantic HTML:** Pages structure content with `<header>`, `<nav>`, `<main id="main-content" tabIndex={-1}>`, `<search>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, `<time dateTime=...>`, `<details>`/`<summary>`, `<ol>`/`<ul>`, and `<progress>`. Local pocket phrases declare BCP 47 `lang` attributes via `getLanguageBcp47()` (for example `ja`, `fr`, `ar`, `mi`).
- **Form Accessibility:** Newsletter forms generate unique IDs via `useId()` and link helper notices with `aria-describedby`. The contact form pairs explicit `<Label>` elements, `autoComplete`/`spellCheck` attributes, blur-time validation, `aria-invalid`, error text linked via `aria-describedby`, `.wat-input:is(:user-invalid, .user-invalid-fallback)` border cues, automatic focus return to the first invalid field on submit, and `role="status"` announcements for local previews.

---

## SEO and Performance

- **Dynamic Page Metadata:** Every page under `src/pages/` renders [src/components/SEO.tsx](src/components/SEO.tsx), updating `<title>`, `<meta name="description">`, and social tags dynamically per route. `index.html` excludes page-specific meta tags so Helmet output is never duplicated or shadowed.
- **Canonical URLs:** `SEO` resolves every route's `path` through `toAbsoluteUrl()` to emit a `<link rel="canonical">` element pointing to the configured site origin.
- **Open Graph and Twitter Cards:** Routes emit `og:type` (`website` or `article`), `og:title`, `og:description`, `og:url`, `og:site_name`, `og:image`, and `summary_large_image` Twitter metadata defaulting to `/images/og-cover.jpg`.
- **JSON-LD Structured Data:**
  - `index.html` — `Organization` (static)
  - `/` — `WebSite`
  - `/destinations` — `CollectionPage` + `BreadcrumbList`
  - `/destinations/:continent`, `/destinations/:continent/:country`, `/routes`, `/shop` — `BreadcrumbList`
  - `/article/:articleId` — `Article` + `BreadcrumbList`
  - `/routes/:routeId` — `TouristTrip` + `BreadcrumbList`
  - `/shop/:productId` — `Product` + `BreadcrumbList`
  - `/about` — `AboutPage` + `BreadcrumbList`
  - `/contact` — `ContactPage` + `BreadcrumbList`
- **Sitemap Generation:** [scripts/generate-sitemap.ts](scripts/generate-sitemap.ts) outputs `public/sitemap.xml` with `126` `<url>` entries derived directly from the destination, route, and product catalogs.
- **Responsive Image Delivery:** [src/components/EditorialImage.tsx](src/components/EditorialImage.tsx) renders `<picture>` elements pairing WebP `srcSet` variants (`-800.webp` and `.webp` mapped with `760w` and `1600w` descriptors) with JPG fallbacks, explicit `sizes`, and intrinsic `width`/`height` attributes from [src/lib/image-meta.ts](src/lib/image-meta.ts) to prevent layout shifts.
- **Loading Strategy:** Above-the-fold hero images load with `loading="eager"`, `decoding="sync"`, and `fetchpriority="high"`; standard cards and article figures use `loading="lazy"` and `decoding="async"`; compact footer thumbnails pass `priority="low"` (`fetchpriority="low"`).
- **Route-Based Code Splitting:** Only the homepage is bundled into the initial route chunk. All other pages load on demand via `React.lazy()`, alongside dedicated `vendor` and `motion` Rollup chunks configured in [vite.config.ts](vite.config.ts).

---

## Demo Scope and Limitations

We Are Travellers is a **fictional travel publication** built strictly as a **frontend engineering demonstration**. Visitors see this communicated clearly in the persistent header notice, footer, shop pages, cart, route pages, and forms.

- **Illustrative editorial data:** Destinations, itineraries, route budgets, publication ratings, contact details, and editorial personas (such as fictional editor *Yasmine Larbi*) are illustrative concept content rather than live travel advice or commercial listings.
- **Non-persistent shopping cart:** Cart items exist solely in React component memory inside `CartProvider` and reset on full page reload or tab close.
- **Simulated checkout:** Completing a demo order displays a confirmation summary and clears the in-memory cart. No payment fields, payment gateways, invoices, or digital file deliveries exist.
- **No backend form submissions:** Neither the newsletter preview forms nor the contact form send requests to a server, store email addresses, or dispatch emails; both produce local browser previews only.
- **No booking functionality:** There are no live availability checks, reservations, accounts, or ticketing integrations.

---

## Future Improvements

The following items represent potential next iterations and are **not** currently implemented:

- **Backend & CMS integration:** Move continents, articles, routes, and field guides into a headless CMS or API with server-side search and dynamic image management.
- **Persistent preferences and cart:** Add optional user-consented persistence (e.g., server-backed accounts or opt-in storage) for saved itineraries, bookmarks, and shopping carts.
- **Real commerce & fulfillment:** Integrate a payment provider, order history, tax/currency handling, and gated digital downloads if evolving beyond a demo.
- **Functional subscriptions & contact delivery:** Wire newsletter signups and contact submissions to transactional email services with rate limiting and abuse protection.
- **Interactive cartographic atlas:** Add an accessible vector map layer alongside the existing continent/country directory to visualize overland routes geographically.
- **Expanded photography & coverage:** Add unique destination photography, additional countries and regional stories, and automated responsive image optimization pipelines.

---

## Author and Project Information

- **Author:** Inas Soummar
- **GitHub:** [https://github.com/soummarin](https://github.com/soummarin)
- **Repository:** [https://github.com/soummarin/we-are-travellers](https://github.com/soummarin/we-are-travellers)
