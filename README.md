# Plantipedia

Plantipedia is a static botanical encyclopedia covering 107 species—flowering plants, fruit trees, herbs, succulents, palms, and indoor flora. Each species profile includes an overview, scientific classification, quick facts, and links to companion sites such as [Plantipedia Origins](https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/) and [My Garden](https://shahjahankabir22459-ship-it.github.io/my-garden/).


## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build and check

```bash
npm run lint    # TypeScript type check (tsc --noEmit)
npm run build   # Builds the static site into dist/
npm run preview # Preview the production build locally
```

Production builds use `/plantipedia/` as the Vite base path so assets load correctly on GitHub Pages; the dev server uses `/`.

## Deploy to GitHub Pages

1. Push your changes to the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main` (and can also be triggered manually from the **Actions** tab). It installs dependencies with `npm ci`, runs `npm run lint` and `npm run build`, and deploys `dist/` to GitHub Pages.

Live site: `https://shahjahankabir22459-ship-it.github.io/plantipedia/`  
Companion origins site: [https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/](https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/)

## Folder layout

- `.github/workflows/deploy.yml` — GitHub Actions workflow that builds and deploys `dist/`
- `index.html` — HTML entry point, favicon link, theme color, and social preview tags
- `vite.config.ts` — Vite config (`base: '/plantipedia/'` for builds, `'/'` for dev)
- `package.json` & `package-lock.json` — dependencies and scripts
- `src/` — React + TypeScript app (`App.tsx`, `index.css`, `main.tsx`, `components/`, `lib/speciesStore.ts`, `data/embeddedCatalog.json`, `assets/images/`)
- `public/` — static files copied into `dist/` (`data/` shards & species JSONs, `favicon.svg`, `og-image.jpg`, `template.html`, `src/render-plant.js`)
- `scripts/` — shard generation script (`generate-shards.mjs`) and extracted article source data (`extracted-articles.json`)
