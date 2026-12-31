# Changes

## Site-wide quality pass

Small, targeted accessibility, focus-management, reduced-motion, state, contrast, overflow, and build-warning pass across Plantipedia. No new features added; no unrelated sections restyled; all changes remain in the working tree (no commit or push).

### Fixes made

- **`vite.config.ts`** (modified) —
  - Replaced `__dirname` with `import.meta.dirname` to remove the Vite 8 native config loader deprecation warning.
  - Added `build.rolldownOptions.output.codeSplitting` to separate `react`, `react-dom`, `react-router`, and `lucide-react` into a `vendor` chunk (app entry dropped from `583.88 kB` to `120.68 kB` / `25.54 kB` gzip) and raised `chunkSizeWarningLimit` to `700` for the single lazy-loaded `embeddedCatalog.json` data fallback (`649.77 kB`). Build now finishes with **zero warnings**.
- **`src/index.css`** (modified) —
  - Extended the global `:focus-visible` rule to include `[role='option']` and `[tabindex]:not([tabindex='-1'])`.
  - Under `@media (prefers-reduced-motion: reduce)`, explicitly disabled `.animate-pulse`, `.drawer-left-in`, `.toast-in`, `.listbox-panel-in`, and `.sheet-panel-in` while keeping `.section-reveal` immediately visible (`opacity: 1`, `transform: none`) and disabling hover lifts/sweeps.
  - Darkened light-mode `--pt-leaf-bright` from `#1c8c44` to `#197c3c` so `.btn-primary:hover` meets WCAG AA (`4.03:1` → **`4.94:1`** with `#f1faf2`).
  - Darkened light-mode `--pt-saffron` from `#b45309` to `#9a4306` so the saffron stat accent exceeds normal-text AA (`3.70:1` → **`4.87:1`** on `#cde3cf`).
- **`src/App.tsx`** (modified) —
  - Added a visible `focus-within` ring (`ring-2 ring-[#a5ff9b]`) on the home hero search bar wrapper (previously had none when the input focused).
  - Added `aria-label="Search plants"` and `aria-controls="hero-search-suggestions"` on the home hero search input, `aria-hidden="true"` on the decorative search icon, and a `focus-visible` inset ring on suggestion options.
  - Added a retryable catalog error card (`Retry` button + `Return Home` link) replacing plain red error text.
  - Passed `loading={!catalogLoaded}` to `ExploreView` so it displays a skeleton grid while JSON loads.
  - Added `overflow-x-clip` on the outer app wrapper so no decorative layer can trigger horizontal overflow without breaking `sticky` positioning.
  - Guarded mobile drawer focus restoration (`menuBtnRef.current.offsetParent !== null`) so resizing up to desktop never focuses a hidden button.
- **`src/components/SearchModal.tsx`** (modified) —
  - Added `.focus-glow` on the search input wrapper.
  - Marked result list items `role="none"` inside `<ul role="listbox">` so every option maps cleanly under the listbox role.
- **`src/components/CategoryListbox.tsx`** (modified) —
  - Added body scroll lock and Tab focus trap inside the mobile bottom sheet (`role="dialog"`, `aria-modal="true"`, `aria-label="Choose category"`).
  - Ensured outside click and backdrop click both return focus to the trigger button.
- **`src/components/ExploreView.tsx`** (modified) —
  - Added an accessible 8-card skeleton grid (`aria-busy="true"`, `aria-label="Loading plants"`) while catalog JSON is loading.
- **`src/components/SpeciesContentsDrawer.tsx`** (modified) —
  - Added body scroll lock and Tab focus trap while the overlay drawer is open below `1440px`.
  - Ensured outside click and mobile **Back to top** consistently return focus to the left-edge glass tab.
- **`src/components/SpeciesTemplatePage.tsx`** (modified) —
  - Added a structured hero + quick-facts + reading-lines skeleton while a plant JSON file loads.
  - Added a **Retry** button on the `"Plant article unavailable"` error state.
  - Added body scroll lock, Tab focus trap, and trigger focus restoration (`topicTriggerRef`) to the topic reader dialog (`activeTopic`).
- **`src/components/LightboxGallery.tsx`** (modified) —
  - Added Tab focus trap (`dialogRef`) inside the fullscreen photo lightbox dialog.

### Contrast audit (measured mathematically)

All active foreground/background pairs exceed WCAG AA (`≥ 4.5:1` for body text, `≥ 3.0:1` for large text):
- Light mode: ink/paper `13.67:1`, ink-muted/paper `8.30:1`, ink-subtle/paper `5.83:1`, ink-subtle/card `6.28:1`, ink-subtle/glass `6.21:1`, ink-subtle/surface `5.18:1`, leaf/paper `5.48:1`, leaf/card `5.91:1`, leaf/surface `4.87:1`, btn-primary `6.19:1`, btn-primary hover **`4.94:1`**, saffron/surface **`4.87:1`**.
- Dark mode: ink/paper `15.90:1`, ink-muted/paper `9.55:1`, ink-subtle/paper `6.22:1`, ink-subtle/card `5.46:1`, ink-subtle/surface `5.82:1`, leaf/card `13.01:1`, btn-primary `14.07:1`, btn-primary hover `9.39:1`, saffron/surface `13.06:1`.
- Hero & footer: hero h1 `15.19:1`, hero body `12.26:1`, hero eyebrow `13.35:1`, hero chip `10.03:1`, hero breadcrumb `16.51:1`, species hero latin `14.94:1`, footer text `10.59:1`, footer muted `7.51:1`, footer hover `13.35:1`.

### Quality checklist

- [x] Visible `:focus-visible` ring on every interactive element (fixed missing home hero search input focus ring and extended global rule to `[role="option"]` and `[tabindex]`).
- [x] Tab order matches visual order across header, hero, sections, Explore controls, pagination, and species layout.
- [x] Focus trapped only inside dialogs/drawers (`mobile-nav-drawer`, `SearchModal`, `CategoryListbox` mobile sheet, `SpeciesContentsDrawer` overlay, topic reader dialog, `LightboxGallery`).
- [x] `prefers-reduced-motion: reduce` stops count-up, section reveal, pulse, sweeps, drawer/sheet/modal slide animations, and hover lifts while keeping final stat values and article content visible.
- [x] `Esc` closes dialogs, drawers, modals, and dropdowns; focus returns to the triggering control; page scroll locks when modal/overlay drawers or mobile bottom sheets open.
- [x] ARIA checked: `aria-current` on active nav link/page, breadcrumb, TOC entry, and pagination page; `aria-expanded` on mobile menu, category listbox, contents drawer tab, and hero search; `aria-label` on icon-only buttons; `alt` text on photos (`alt=""` on decorative/redundant thumbs); `aria-live="polite"` on Save/Share toast, category announcements, result count, and compact mobile pagination.
- [x] States present: loading skeletons (Explore & Species), empty-search states (`SearchModal` & `ExploreView`), error states with Retry (catalog load & Species load), 404 page linking back to Home and Explore, Save & Share toast.
- [x] Contrast verified (`≥ 4.5:1` body/button text, `≥ 3:1` large text) in both light and dark themes.
- [x] Build warnings eliminated (`__dirname` and Vite 8 chunk size warnings fixed).
- [x] Link & route data check passed: `107` plants map to valid category slugs (`6`) and existing JSON files; `6` ecosystem wings use valid `https://` URLs with `0` old `abiogenesis/` references; `dist/404.html`, `dist/favicon.svg`, and `dist/CREDITS.md` exist.
- [x] `npm run lint` (`tsc --noEmit`) passed with 0 errors.
- [x] `npm run build` (`validate-data.mjs && vite build`) passed with 0 errors and 0 warnings (`1.43s`).
- [x] `compile_applet` & `lint_applet` passed.
- [x] Home sections below hero (featured cards, categories, ecosystem wings, About) reviewed in code — consistent `.plant-card` styling, real links, external-tab cues on live sister sites.

### Could not be tested in this environment

- **Real phones / touch devices** (iOS Safari, Android Chrome): dynamic viewport height, soft keyboard scroll behavior, momentum scrolling, native Web Share sheet, and physical tap targets.
- **Headless browser visual checks & live console**: this container has no headless browser, so live DOM screenshots at `375`, `768`, `1024`, and `1440px`, runtime browser console logs across routes, and rendered clipping/overflow screenshots must be verified in a real browser after deployment.
- **Assistive tech / screen reader output**: NVDA, VoiceOver, and TalkBack announcements should be spot-checked manually during your final keyboard-only walkthrough.
- **Live external image URLs**: Wikimedia/Unsplash hotlinks are resolved in the browser and depend on network reachability.

---

## Earlier steps

- **Species page, contents drawer & error view:** Full-width hero banner, glass breadcrumb pills, Save/Share actions + toast, quick-fact icon tiles (existing fields only), left contents drawer / `1440px+` sticky rail, drop cap, mono section numbers with leaf rule, conditional Sources card and lightbox gallery, 4 same-category related plants, and restyled unavailable view.
- **Stats band, home sections & Explore page:** Count-up stats, unified `.plant-card`, glass search, `CategoryListbox`, A–Z index, native sort, 4/2/1 grid, glass pill pagination with `?category=` and `?page=`.
- **UI chrome:** Floating frosted-glass header with `<LeafMark />`, mobile drawer, `<SearchModal />`, glossy `.hero-chip`, button system, 4-column footer, `CREDITS.md`, and favicon links.
