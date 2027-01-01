# Plantipedia

**Plantipedia** is a modern, fast, static botanical encyclopedia cataloging **500 plant species**—from flowering perennials and tropical fruits to shade trees, culinary herbs, succulents, cacti, and indoor climbers. Every species has its own structured monograph page with verified scientific classification, multi-photo gallery, editorial prose, quick facts, and links to specialized companion sites across the Plantipedia ecosystem.

**Live site:** [https://shahjahankabir22459-ship-it.github.io/plantipedia/](https://shahjahankabir22459-ship-it.github.io/plantipedia/)

---

## Table of Contents

- [What Plantipedia Offers](#what-plantipedia-offers)
- [Plantipedia Ecosystem](#plantipedia-ecosystem)
- [Technology Stack](#technology-stack)
- [Architecture & Data Pipeline](#architecture--data-pipeline)
- [Accessibility & Design System](#accessibility--design-system)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Deployment (GitHub Pages)](#deployment-github-pages)
- [Credits & Licensing](#credits--licensing)

---

## What Plantipedia Offers

- **500 Documented Plant Profiles** organized across six overlapping botanical collections:
  | Collection | Species |
  | --- | ---: |
  | Flowering Plants | 181 |
  | Trees & Palms | 155 |
  | Herbs & Shrubs | 151 |
  | Indoor & Climbers | 84 |
  | Fruit Plants | 83 |
  | Succulents & Cacti | 40 |

- **Structured Species Monographs (`/:categorySlug/:plantSlug`)**
  - Full-width botanical hero banner with dark readability gradient, common name, italic binomial name, glass-pill breadcrumbs (`Explore › Category › Plant`), and **Save** (`localStorage`) / **Share** (Web Share API with copy-link fallback and toast feedback) controls.
  - **Botanical Profile Infobox** displaying exact scientific taxonomy (`Kingdom`, `Clade`, `Order`, `Family`, `Genus`, `Species`), category styling, and quick facts sourced directly from each plant record.
  - **Quick Fact Tiles** rendering only verified fields present in the species file (Family, Native range, Height, Water needs, Genus, Synonyms, etc.).
  - **Interactive Multi-Photo Gallery & Lightbox** with 2–5 unique botanical photographs per species, captions, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Esc`), and focus trapping.
  - **Collapsible Contents Drawer** (pins as a sticky rail on `1440px+` screens) featuring active-section tracking, progress marks, section count, estimated reading time, and a smooth back-to-top button.
  - **Related Species** cards pulled from the same botanical category.
  - **Editorial Article Styling** with drop-cap introductions, numbered serif headings, and gentle scroll fade-up reveals.

- **Powerful Discovery & Browsing (`/explore`)**
  - **Instant Search** available in both the hero search bar and a global frosted-glass search modal (`Esc` to close, auto-focus, popular-term chips, empty-results feedback, and weighted matching across common name, scientific name, category, and synonyms).
  - **Accessible Category Listbox** showing live species counts per group, arrow-key/Enter/Esc navigation, bottom-sheet presentation on phones, and disabled styling for zero-result options.
  - **A–Z Letter Index** dynamically derived from the catalog, filtering directly to matching species initials and resetting pagination.
  - **Sorting & Pagination** with native styled sort select, live `Showing X–Y of Z species` summary, 4/2/1 responsive grid (`12` species per page), and ellipsis glass-pill pagination.

- **Dual Botanical Themes**
  - **Light Mode:** Fresh light-lime botanical green palette (`#e0f2c4` background, `#cbe89e` lime cards, `#d6edb2` tinted bands, deep forest ink with strong WCAG AA contrast).
  - **Dark Mode:** Deep emerald conservatory palette (`#061b13` canvas, `#0c281c` cards, `#a5ff9b` leaf accents).
  - Respects OS preference on first load and persists user choice in `localStorage`.

- **Responsive Navigation & Polish**
  - Sticky frosted-glass floating header that shrinks subtly on scroll, with animated active-link underline on desktop and an accessible slide-over glass drawer on mobile.
  - Smooth hero typography entrance animations (masked word rise, staggered eyebrow/subtitle/search reveals) and animated scroll-triggered stat counters with exact final values announced to screen readers.
  - Comprehensive loading skeletons, empty-search states, retryable error states, and a styled 404 page that routes cleanly back home.

---

## Plantipedia Ecosystem

Plantipedia acts as the canonical botanical hub linking out to dedicated companion websites:

| Companion Site | Status | Purpose |
| --- | --- | --- |
| [My Garden](https://shahjahankabir22459-ship-it.github.io/my-garden/) | Live Site | Personal garden showcase featuring cultivated species in practice. |
| [Plantipedia Origins](https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/) | Live Site | Deep-time essays on Early Earth, primordial oceans, and plant evolution. |
| Plantipedia Atlas | Coming Soon | Native range maps, climate suitability zones, and habitat distribution. |
| Plantipedia Grow | Coming Soon | Dedicated care schedules, watering guides, soil mixes, and propagation. |
| Herbal & Uses | Coming Soon | Cultural history, culinary/ornamental roles, traditional uses, and safety. |
| Plantipedia Bangla | Coming Soon | Regional flora guides paired with local names and Bangla prose. |

---

## Technology Stack

### Core Frontend
- **React 19 (`react`, `react-dom` `^19.0.1`)** — Component-driven SPA using functional components, hooks, memoized filtering/search, and accessible interactive dialogs.
- **TypeScript (`^7.0.2`)** — Strict end-to-end typing checked via `tsc --noEmit` on every build and CI run.
- **React Router (`^8.5.5`)** — Client-side routing supporting `/`, `/explore` (with query parameters for category, search, letter, and page), `/:categorySlug/:plantSlug`, and graceful 404 handling.
- **Tailwind CSS v4 (`^4.3.3` via `@tailwindcss/vite`)** — Utility-first styling powered by CSS custom properties (`:root` / `.dark`), `@custom-variant dark`, semantic design tokens, reusable button variants (`primary`, `glass`, `icon`, `pill`), and frosted-glass surfaces.
- **Lucide React (`^0.546.0`)** — Clean, consistent botanical and UI iconography.

### Typography
- **Fraunces** — Expressive editorial serif for hero headlines, species titles, and section headings.
- **Plus Jakarta Sans** — Highly legible geometric sans-serif for body copy, navigation, and controls.
- **IBM Plex Mono** — Tabular-numeral monospace strictly for scientific indexes, counts, and section numbers.

### Build Tooling & Bundling
- **Vite 8 (`^8.3.0`)** — Fast local dev server (`port 3000`) and optimized production bundling.
- **Rolldown Code Splitting** — Splits shared runtime libraries (`react`, `react-dom`, `react-router`, `lucide-react`) into a cached `vendor` chunk and lazy-loads fallback catalog data in a separate compact chunk (`~374 kB` raw / `~84 kB` gzipped).
- **Custom Vite Build Plugin** — Copies `src/assets/` into `dist/` for root-relative assets and generates `dist/404.html` from `dist/index.html` to support client-side SPA routing on GitHub Pages.
- **Dynamic Base Path** — Uses `/` during local development and `/plantipedia/` for production GitHub Pages builds.

### Data & Automation Scripts (Node.js 22)
- **GBIF Species Match API** — Authoritative taxonomic hierarchy lookup (`Kingdom`, `Clade`, `Order`, `Family`, `Genus`, `Species`).
- **Wikipedia API & Wikimedia Commons API** — Structured encyclopedia prose extraction and high-resolution botanical photography curation with automated filtering against diagrams, maps, stamps, logos, and archival scans.
- **Custom Node Scripts (`scripts/`)** — Generate species monographs, fetch verified multi-photo sets, link related species, build indexes/sitemaps, and validate every JSON file before Vite builds.

### Hosting & CI/CD
- **GitHub Actions (`.github/workflows/deploy.yml`)** — Automated build, lint, data validation, artifact verification, and deployment workflow running on Node 22.
- **GitHub Pages** — Zero-backend global static hosting serving all 500 species profiles and `sitemap.xml` (508 URLs).

---

## Architecture & Data Pipeline

Plantipedia separates its static encyclopedia data from its UI bundle so adding hundreds (or thousands) of species never bloats the initial JavaScript download:

1. **Source of truth:** `public/data/plants/{slug}.json` (500 individual schema v2.0 JSON files).
2. **Derived catalog artifacts** built by `npm run generate:data` (`scripts/build-data-index.mjs`):
   - `public/data/index.json` — Slim search/browse index for all 500 plants.
   - `public/data/categories.json` — Six botanical categories with live computed counts.
   - `public/data/ecosystem.json` — Ecosystem companion site definitions.
   - `public/sitemap.xml` — Full SEO sitemap covering home, explore, categories, and all 500 species routes (**508 URLs**).
   - `src/data/embeddedCatalog.json` — Compact offline/fallback snapshot containing the full slim index and featured full records (individual species JSONs always load on demand from `public/data/plants/`).
3. **Build-time validation:** `npm run build` runs `scripts/validate-data.mjs` before `vite build`, checking required fields, category integrity, duplicate slugs, missing JSON files, and valid `sections` arrays across all 500 entries.

---

## Accessibility & Design System

- **Keyboard Navigation & Focus Management:** Consistent `focus-visible` outlines, logical tab order, focus trapping inside modals/drawers/lightboxes, `Esc` dismissal, and focus restoration back to the triggering button.
- **ARIA & Screen Readers:** `aria-current` on active navigation and pagination items, `aria-expanded` / `aria-controls` on menus and listboxes, descriptive `alt` text on all images, `aria-live="polite"` on toast notifications, and screen-reader-safe final values on animated stat counters.
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` support disabling hero typography entrances, count-up animations, scroll reveals, pulse effects, drawer slides, and hover lifts while keeping all content immediately visible.
- **Contrast Discipline:** Light (lime-green) and dark (emerald) themes maintain WCAG AA contrast ratios across body copy, muted labels, frosted glass surfaces, buttons, and hero overlays.

---

## Project Structure

```text
plantipedia/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD build, verify & deploy workflow
├── index.html                     # Entry HTML, Google Fonts, favicons & social meta tags
├── vite.config.ts                 # Vite 8 config, base path, vendor splitting & SPA 404 copy
├── package.json                   # Scripts and dependencies
├── CREDITS.md                     # Photography and open-data attribution
├── public/
│   ├── favicon.svg                # Brand leaf favicon (#1B4D3E)
│   ├── og-image.jpg               # OpenGraph preview image
│   ├── sitemap.xml                # Auto-generated sitemap (508 URLs)
│   └── data/
│       ├── index.json             # 500-plant slim search & explore index
│       ├── categories.json        # 6 categories with computed counts
│       ├── ecosystem.json         # Ecosystem companion site metadata
│       └── plants/                # 500 individual species JSON files (schema v2.0)
├── scripts/
│   ├── build-data-index.mjs       # Rebuilds index, categories, ecosystem, fallback & sitemap
│   ├── validate-data.mjs          # Validates all 500 JSON records before production builds
│   ├── fetch-plant-photos.mjs     # Fetches & filters 2–5 Wikimedia Commons photos per plant
│   ├── generate-500-plants.mjs    # Batch article generator (GBIF + Wikipedia + Commons)
│   └── new-species-list.mjs       # Curated 393-species expansion manifest
└── src/
    ├── main.tsx                   # React 19 root mount with BrowserRouter
    ├── App.tsx                    # App shell, header, hero, home sections, footer & routes
    ├── index.css                  # Tailwind v4 theme, light-lime/dark tokens & animations
    ├── lib/speciesStore.ts        # Data loader, caching, URL helpers & weighted search
    ├── data/embeddedCatalog.json  # Compact fallback snapshot
    ├── assets/images/             # Bundled hero & featured imagery
    └── components/
        ├── BotanicalCover.tsx     # Species cover media with graceful fallback
        ├── CategoryListbox.tsx    # Accessible category dropdown / mobile bottom sheet
        ├── CountUpStat.tsx        # Scroll-triggered tabular stat counter
        ├── ExploreView.tsx        # Search, filter, A–Z index, sort & paginated grid
        ├── LeafMark.tsx           # Brand SVG leaf mark
        ├── LightboxGallery.tsx    # Multi-photo grid & fullscreen keyboard lightbox
        ├── SearchModal.tsx        # Global frosted-glass quick-search modal
        ├── SpeciesContentsDrawer.tsx # Left reading rail / slide-over table of contents
        ├── SpeciesTemplatePage.tsx   # Full species monograph page & Botanical Profile box
        └── SuggestionThumb.tsx    # Search suggestion thumbnail component
```

---

## Local Development

### Prerequisites
- **Node.js 22+** and **npm 10+**

### Quick Start

```bash
npm install
npm run dev
```

Open **`http://localhost:3000`**.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port `3000`. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run generate:data` | Rebuilds `index.json`, `categories.json`, `ecosystem.json`, `embeddedCatalog.json`, and `sitemap.xml` from `public/data/plants/`. |
| `npm run validate:data` | Validates schema integrity, slugs, categories, and sections for all 500 plant files. |
| `npm run build` | Runs data validation followed by the production Vite build into `dist/`. |
| `npm run preview` | Serves the production `dist/` build locally for inspection. |
| `npm run clean` | Removes the `dist/` directory. |

---

## Deployment (GitHub Pages)

1. Push changes to the **`main`** branch.
2. In your GitHub repository, open **Settings → Pages** and confirm **Source** is set to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` runs automatically on every push to `main` (and supports manual runs via **Actions**):
   - Installs dependencies cleanly with `npm ci` on Node 22.
   - Runs `npm run lint` and `npm run build`.
   - Verifies that `dist/index.html`, `/plantipedia/` asset paths, `dist/404.html`, and `dist/sitemap.xml` all exist.
   - Uploads and deploys `dist/` to GitHub Pages via `actions/upload-pages-artifact` and `actions/deploy-pages`.

---

## Credits & Licensing

- Botanical taxonomy data sourced from the **Global Biodiversity Information Facility (GBIF)**.
- Encyclopedic text adapted from **Wikipedia** contributors under CC BY-SA.
- Species photography sourced from **Wikimedia Commons**, **Pexels**, and **Unsplash**—see [`CREDITS.md`](./CREDITS.md) for full attribution details.
