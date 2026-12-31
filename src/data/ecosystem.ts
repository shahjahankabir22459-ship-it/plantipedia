export type AuditSeverity = 'Critical' | 'Architecture' | 'SEO & Media' | 'Strength';

export interface AuditFinding {
  id: string;
  severity: AuditSeverity;
  title: string;
  evidence: string;
  detail: string;
  ecosystemImpact: string;
  remediation: string;
}

export const REPO_SUMMARY = {
  owner: 'shahjahankabir22459-ship-it',
  repo: 'plantipedia-upgrade',
  githubUrl: 'https://github.com/shahjahankabir22459-ship-it/plantipedia-upgrade',
  lastUpdated: 'December 20, 2026',
  totalSpecies: 107,
  staticArticles: 41,
  dynamicProfiles: 66,
  featuredSpecies: 11,
  categoryGroups: 6,
  exactCategories: 22,
  duplicatedShellFiles: 44, // index.html, explore.html, plant.html + 41 plants/*.html
  wikimediaImages: 76,
  pexelsImages: 31,
  siblingRepos: 4, // plantipedia-upgrade, my-garden, plantipedia, abiogenesis
} as const;

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'fork-url-drift',
    severity: 'Critical',
    title: 'Hardcoded upstream fork URLs and author metadata',
    evidence: 'config/site.config.js · 44 HTML files (canonical, og:url, JSON-LD)',
    detail:
      'Every canonical tag, Open Graph URL, and Schema.org @id points to https://rayaantasnim.github.io/plantipedia-clone with author "Rayaan Tasnim" instead of your own mothership domain.',
    ecosystemImpact:
      'Search engines credit authority to the wrong domain, and cross-site canonicals between mothership and daughters will break SEO equity transfer.',
    remediation:
      'Replace hardcoded origins with an environment-driven SITE_ORIGIN constant injected at build time across all apps and generated sitemaps.',
  },
  {
    id: 'duplicated-shells',
    severity: 'Architecture',
    title: 'Navbar and footer duplicated across 44 static HTML files',
    evidence: 'index.html · explore.html · plant.html · plants/*.html (41 files)',
    detail:
      'There is no bundler, templating engine, or shared partial layer. Updating a single navigation link, branding token, or cross-site switcher requires editing 44 separate HTML documents by hand.',
    ecosystemImpact:
      'Adding a shared mothership ecosystem header (to jump between Plantipedia, My Garden, and future daughters) becomes unmaintainable past two sites.',
    remediation:
      'Move to a component/template build pipeline (Astro, Vite + React, or Eleventy) consuming a shared @plantipedia/ui shell package.',
  },
  {
    id: 'split-article-tier',
    severity: 'Architecture',
    title: 'Two-tier species coverage: 41 static vs. 66 dynamic profiles',
    evidence: 'plants/*.html (41) · src/ui/dynamic-plant.ui.js (66 via plant.html?id=)',
    detail:
      '41 species have full bespoke 17–24 KB encyclopedia articles with canonical tags and JSON-LD. The remaining 66 render client-side from minimal summary records via query parameters.',
    ecosystemImpact:
      'Dynamic ?id= pages lack individual static HTML, pre-rendered Schema.org markup, and rich cultivation fields that daughter apps like My Garden need.',
    remediation:
      'Migrate all 107 species to structured MDX/JSON content entries in @plantipedia/content so every species builds a clean canonical slug route and exposes full API data.',
  },
  {
    id: 'numeric-ids',
    severity: 'Architecture',
    title: 'Sequential numeric IDs instead of stable taxonomic slugs',
    evidence: 'src/data/plants.data.js (id: 1..107) · src/core/router.js',
    detail:
      'Dynamic routing relies on array-style numeric IDs (plant.html?id=27) and manual file strings. Reordering or merging species datasets across repositories risks silent ID collisions.',
    ecosystemImpact:
      'Daughter databases (e.g., user watering logs in My Garden) need permanent foreign keys that never shift when the encyclopedia grows.',
    remediation:
      'Assign immutable slug keys (e.g., mangifera-indica or mango) alongside optional GBIF/IPNI taxon IDs, keeping numeric IDs solely as legacy 301 redirect aliases.',
  },
  {
    id: 'external-media',
    severity: 'SEO & Media',
    title: '100% reliance on external image hotlinks (76 Wikimedia, 31 Pexels)',
    evidence: 'src/data/plants.data.js (0 local species photos)',
    detail:
      'All 107 species photos are hotlinked from thumb.wikimedia.org (76) or images.pexels.com (31). Rate limits, renamed thumbs, or CORS changes silently degrade cards to plant-fallback.svg.',
    ecosystemImpact:
      'Multiple daughter websites hammering third-party hosts multiplies broken-image risk and prevents consistent responsive WebP/AVIF sizing.',
    remediation:
      'Mirror licensed photography into an owned asset pipeline (Cloudflare R2 / CDN) keyed by species slug with automated width variants and attribution metadata.',
  },
  {
    id: 'missing-discovery',
    severity: 'SEO & Media',
    title: 'Missing sitemap.xml, robots.txt, web manifest, and data API',
    evidence: 'Repository root · server.js (express.static only)',
    detail:
      'The root directory contains no sitemap, robots directive, PWA manifest, service worker, or JSON API endpoint. server.js only normalizes /Plants/* casing and serves static files.',
    ecosystemImpact:
      'Daughter apps cannot fetch live catalog updates from a single endpoint, and search crawlers lack a cross-site index linking mothership monographs to satellite tools.',
    remediation:
      'Generate per-app sitemap.xml and robots.txt at build time, publish read-only /api/v1/species.json feeds, and add a root sitemap index at the mothership.',
  },
  {
    id: 'no-build-tests',
    severity: 'Critical',
    title: 'No bundler, TypeScript contract, or automated link validation',
    evidence: 'package.json ("build": "node -e \'console.log(...)\'")',
    detail:
      'The build script is a no-op log message. There is no schema validator ensuring every plant record matches a valid category group, non-empty image, and existing route target.',
    ecosystemImpact:
      'A single typo in the shared catalog can break builds or search scoring across every daughter site simultaneously.',
    remediation:
      'Introduce TypeScript + Zod schema validation in CI so malformed records fail before publishing to the monorepo or CDN.',
  },
  {
    id: 'strength-taxonomy',
    severity: 'Strength',
    title: 'Clean, unified taxonomy with zero orphaned categories',
    evidence: 'src/data/categories.data.js · src/data/plants.data.js',
    detail:
      'All 22 exact botanical categories map cleanly into the 6 broad category groups with zero ungrouped species and zero duplicate IDs. Every single species already carries regional synonyms.',
    ecosystemImpact:
      'Regional and language daughter sites (including Bangla editions with terms like aam, genda, nayantara, and rangan) are already naturally seeded.',
    remediation:
      'Preserve the 6-group structure as the canonical top-level navigation taxonomy and promote synonyms into typed multilingual alias arrays.',
  },
  {
    id: 'strength-search',
    severity: 'Strength',
    title: 'Diacritic-safe weighted search & XSS-safe DOM builders',
    evidence: 'src/utils/text.utils.js · src/core/search-engine.js · dynamic-plant.ui.js',
    detail:
      'Unicode NFD normalization strips accents cleanly, weighted scoring ranks exact/prefix/word matches deterministically, and DOM rendering relies on createElement/textContent rather than raw innerHTML.',
    ecosystemImpact:
      'These modules can be extracted directly into @plantipedia/search with minimal refactoring and reused by every daughter site.',
    remediation:
      'Wrap the scoring logic in a pure TypeScript package with optional prebuilt inverted index for catalogs beyond 1,000 species.',
  },
  {
    id: 'strength-tokens',
    severity: 'Strength',
    title: 'Strong CSS variable foundation ready for theme inheritance',
    evidence: 'styles/base/variables.css (23 CSS custom properties)',
    detail:
      'The dark forest emerald (#061b13), primary botanical mint (#a5ff9b), and gold infobox variables are cleanly isolated from layout rules.',
    ecosystemImpact:
      'Each daughter website can inherit core spacing, typography, and motion tokens while swapping just 3–4 surface/accent variables for distinct brand identity.',
    remediation:
      'Export these values from @plantipedia/tokens as CSS custom properties and Tailwind theme presets supporting both light and dark surfaces.',
  },
];

export type DaughterStatus = 'Existing Repo' | 'Proposed Daughter' | 'Legacy Archive' | 'Custom';

export interface DaughterSite {
  id: string;
  name: string;
  repoName?: string;
  slug: string;
  subdomain: string;
  subpath: string;
  customDomain: string;
  status: DaughterStatus;
  role: string;
  summary: string;
  audience: string;
  sharedPackages: string[];
  dataContract: string;
  accentHex: string;
  enabled: boolean;
  seedCategories: string[];
}

export const INITIAL_DAUGHTER_SITES: DaughterSite[] = [
  {
    id: 'my-garden',
    name: 'My Garden',
    repoName: 'shahjahankabir22459-ship-it/my-garden',
    slug: 'garden',
    subdomain: 'garden.plantipedia.org',
    subpath: 'plantipedia.org/garden',
    customDomain: 'mygarden.app',
    status: 'Existing Repo',
    role: 'Care Tracker & Sanctuary',
    summary:
      'Already live as a separate repository covering balcony gardening, micro-climate care schedules, and urban plant collections (includes Ixora, Jasmine, Periwinkle, Allamanda).',
    audience: 'Home & balcony gardeners returning daily for watering and seasonal reminders.',
    sharedPackages: ['@plantipedia/core', '@plantipedia/tokens', '@plantipedia/auth', '@plantipedia/nav'],
    dataContract: 'Reads species traits & care intervals from Mothership API; writes personal logs to user DB keyed by taxon slug.',
    accentHex: '#15803d',
    enabled: true,
    seedCategories: ['Indoor Plant', 'Flowering Shrub', 'Flowering Climber', 'Herb'],
  },
  {
    id: 'abiogenesis',
    name: 'Origins & Abiogenesis',
    repoName: 'shahjahankabir22459-ship-it/abiogenesis',
    slug: 'origins',
    subdomain: 'origins.plantipedia.org',
    subpath: 'plantipedia.org/origins',
    customDomain: 'plantorigins.org',
    status: 'Existing Repo',
    role: 'Evolution & Early Earth',
    summary:
      'Your existing educational microsite exploring Early Earth, warm little ponds, primordial oceans, and early life transitions. Fits as the scientific history wing of the mothership.',
    audience: 'Students, educators, and curious readers exploring how botanical life began.',
    sharedPackages: ['@plantipedia/tokens', '@plantipedia/nav', '@plantipedia/seo'],
    dataContract: 'Consumes shared timeline navigation and cross-links plant evolutionary clades back to Plantipedia monographs.',
    accentHex: '#7c5218',
    enabled: true,
    seedCategories: ['Aquatic Plant', 'Tree', 'Palm', 'Grass'],
  },
  {
    id: 'bangla-flora',
    name: 'Plantipedia Bangla',
    slug: 'bn',
    subdomain: 'bn.plantipedia.org',
    subpath: 'plantipedia.org/bn',
    customDomain: 'udvidkosh.org',
    status: 'Proposed Daughter',
    role: 'Regional Language Edition',
    summary:
      'Localized South Asian botanical edition leveraging the rich Bangla & regional synonyms already inside plants.data.js (aam, genda, nayantara, rangan, madhabilata, sadabahar).',
    audience: 'Bangla-speaking learners, gardeners, and agricultural students.',
    sharedPackages: ['@plantipedia/core', '@plantipedia/search', '@plantipedia/media', '@plantipedia/nav'],
    dataContract: 'Shares exact canonical taxon slugs with hreflang pairing between English and Bangla editions.',
    accentHex: '#0f766e',
    enabled: true,
    seedCategories: ['Fruit Tree', 'Flowering Plant', 'Flowering Shrub', 'Medicinal Tree'],
  },
  {
    id: 'herbal-atlas',
    name: 'Herbal & Ethnobotany',
    slug: 'herbal',
    subdomain: 'herbal.plantipedia.org',
    subpath: 'plantipedia.org/herbal',
    customDomain: 'plantipedia-herbal.org',
    status: 'Proposed Daughter',
    role: 'Medicinal Monographs',
    summary:
      'Evidence-graded ethnobotanical profiles expanding your existing Medicinal Herb, Medicinal Plant, and Medicinal Tree entries with compound citations and safety warnings.',
    audience: 'Researchers, students, and herbal enthusiasts seeking referenced monographs.',
    sharedPackages: ['@plantipedia/core', '@plantipedia/seo', '@plantipedia/nav'],
    dataContract: 'Extends base SpeciesRecord with typed pharmacological references and regional traditional-use arrays.',
    accentHex: '#9a3412',
    enabled: true,
    seedCategories: ['Medicinal Herb', 'Medicinal Plant', 'Medicinal Tree', 'Herb'],
  },
  {
    id: 'seed-calendar',
    name: 'Seeds & Propagation',
    slug: 'seeds',
    subdomain: 'seeds.plantipedia.org',
    subpath: 'plantipedia.org/seeds',
    customDomain: 'plantipedia-seeds.org',
    status: 'Proposed Daughter',
    role: 'Propagation & Sowing Guides',
    summary:
      'Practical germination timelines, soil mixes, grafting guides, and seasonal sowing windows linked straight from every fruit tree and flowering species page.',
    audience: 'Growers starting seeds, cuttings, and fruit saplings seasonally.',
    sharedPackages: ['@plantipedia/core', '@plantipedia/search', '@plantipedia/tokens', '@plantipedia/nav'],
    dataContract: 'Subscribes to base climate zones and adds propagation method matrices per taxon slug.',
    accentHex: '#3f6212',
    enabled: false,
    seedCategories: ['Fruit Tree', 'Fruit Plant', 'Fruit Shrub', 'Vegetable Plant', 'Fruit Cactus'],
  },
  {
    id: 'plant-clinic',
    name: 'Plant Clinic',
    slug: 'clinic',
    subdomain: 'clinic.plantipedia.org',
    subpath: 'plantipedia.org/clinic',
    customDomain: 'plantipedia-clinic.org',
    status: 'Proposed Daughter',
    role: 'Pest & Symptom Diagnostics',
    summary:
      'Interactive troubleshooting trees for leaf yellowing, root rot, aphids, and fungal spots — tying each diagnosis directly back to species resilience data in the mothership.',
    audience: 'Plant owners trying to rescue stressed indoor or balcony plants quickly.',
    sharedPackages: ['@plantipedia/core', '@plantipedia/search', '@plantipedia/auth', '@plantipedia/nav'],
    dataContract: 'Cross-references symptom records against mothership light/water tolerances and species slugs.',
    accentHex: '#9f1239',
    enabled: false,
    seedCategories: ['Indoor Plant', 'Succulent Plant', 'Succulent Shrub', 'Flowering Plant'],
  },
  {
    id: 'legacy-v1',
    name: 'Plantipedia v1 (Legacy)',
    repoName: 'shahjahankabir22459-ship-it/plantipedia',
    slug: 'archive',
    subdomain: 'v1.plantipedia.org',
    subpath: 'plantipedia.org/archive',
    customDomain: 'plantipedia-v1.github.io',
    status: 'Legacy Archive',
    role: 'Redirect & Heritage Archive',
    summary:
      'Your original 7-page static prototype (ixora, mango, marigold, periwinkle, rose, sunflower). Should be frozen with 301 redirects to canonical mothership slug pages.',
    audience: 'Historical bookmarks and legacy inbound links only.',
    sharedPackages: ['@plantipedia/seo'],
    dataContract: 'Read-only redirect map preserving search engine link equity into the new mothership.',
    accentHex: '#78716c',
    enabled: true,
    seedCategories: [],
  },
];

export type RoutingStrategy = 'subdomains' | 'subpaths' | 'multi-domain';

export interface RoutingMeta {
  id: RoutingStrategy;
  label: string;
  headline: string;
  seoNote: string;
  ssoNote: string;
  deployNote: string;
  recommendation: string;
}

export const ROUTING_STRATEGIES: Record<RoutingStrategy, RoutingMeta> = {
  subdomains: {
    id: 'subdomains',
    label: 'Subdomains',
    headline: 'garden.plantipedia.org · origins.plantipedia.org',
    seoNote: 'Strong brand clarity; Google treats subdomains semi-independently so build clean cross-site internal links and hub sitemaps.',
    ssoNote: 'Easy single sign-on via HttpOnly cookie scoped to Domain=.plantipedia.org.',
    deployNote: 'Each daughter deploys independently (Cloudflare Pages, Vercel, or GitHub Pages CNAME) without breaking the mothership.',
    recommendation: 'Recommended default for distinct products (encyclopedia + interactive garden app + origins microsite).',
  },
  subpaths: {
    id: 'subpaths',
    label: 'Subpaths',
    headline: 'plantipedia.org/garden · plantipedia.org/bn',
    seoNote: 'Maximum consolidated SEO authority because every backlink to any daughter directly lifts the root mothership domain.',
    ssoNote: 'Trivial first-party cookies and shared localStorage/IndexedDB origin across all wings.',
    deployNote: 'Requires a reverse proxy / edge router (e.g., Cloudflare Workers or Vercel rewrites) mapping paths to each app.',
    recommendation: 'Best choice for language editions (/bn) and tightly coupled encyclopedia content hubs.',
  },
  'multi-domain': {
    id: 'multi-domain',
    label: 'Multi-Domain',
    headline: 'plantipedia.org · mygarden.app · udvidkosh.org',
    seoNote: 'Each site starts from zero domain authority and must earn independent trust signals and brand equity.',
    ssoNote: 'Requires full OAuth2/OIDC centralized identity server to share accounts across unrelated domains.',
    deployNote: 'Separate DNS zones, SSL certificates, CORS allowlists, and analytics properties per brand.',
    recommendation: 'Reserve only for a daughter that spins out as a fully separate commercial brand later.',
  },
};

export const MONOREPO_TREE = `plantipedia-ecosystem/
├── apps/
│   ├── mothership/            # plantipedia.org — 107+ canonical monographs & hub search
│   ├── my-garden/             # garden.plantipedia.org — migrated from my-garden repo
│   ├── origins/               # origins.plantipedia.org — migrated from abiogenesis repo
│   └── bn-edition/            # plantipedia.org/bn — regional Bangla flora edition
├── packages/
│   ├── core/                  # Canonical SpeciesRecord v2 types, Zod validators, slug resolver
│   ├── content/               # Single source of truth: 107 species MDX/JSON + taxonomy groups
│   ├── search/                # Extracted NFD diacritic-safe weighted search engine
│   ├── tokens/                # Shared CSS custom properties, typography & dual-theme palettes
│   ├── nav/                   # Unified Ecosystem Switcher bar & shared footer shell
│   ├── media/                 # Self-hosted CDN manifest, aspect presets & fallback SVG
│   ├── seo/                   # Canonical, OG, JSON-LD, hreflang & sitemap generators
│   └── auth/                  # Optional shared SSO client (when user accounts go live)
├── scripts/
│   ├── migrate-v1-catalog.ts  # Converts plants.data.js numeric IDs -> immutable taxon slugs
│   ├── mirror-media.ts        # Downloads & optimizes 76 Wikimedia + 31 Pexels images
│   └── validate-ecosystem.ts  # CI guard for broken slugs, missing images & schema drift
├── ecosystem.manifest.json    # Registry of mothership + all active daughter properties
├── package.json               # pnpm workspaces + Turborepo task graph
└── turbo.json                 # Cached parallel build, lint, test & deploy pipelines`;

export const SCHEMA_V1_EXAMPLE = `{
  "id": 2,
  "name": "Mango",
  "scientificName": "Mangifera indica",
  "synonyms": ["mango tree", "aam", "mango plant"],
  "category": "Fruit Tree",
  "description": "A tropical evergreen tree cultivated for its delicious edible fruits.",
  "image": "https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg?...",
  "file": "plants/mango.html",
  "featured": true
}`;

export const SCHEMA_V2_EXAMPLE = `{
  "slug": "mango",
  "legacyId": 2,
  "taxon": {
    "scientificName": "Mangifera indica",
    "genus": "Mangifera",
    "family": "Anacardiaceae"
  },
  "names": {
    "en": { "common": "Mango", "aliases": ["mango tree", "mango plant"] },
    "bn": { "common": "আম (Aam)", "aliases": ["aam", "fazli", "langra"] }
  },
  "taxonomy": {
    "primaryCategory": "Fruit Tree",
    "groups": ["fruit-plants", "trees-palms"]
  },
  "media": {
    "heroUrl": "https://cdn.plantipedia.org/species/mango/hero-1200.avif",
    "fallback": "/assets/plant-fallback.svg",
    "license": "Pexels License",
    "attribution": "Verified local CDN mirror"
  },
  "article": { "status": "published", "tier": "monograph", "updatedAt": "2026-12-23" },
  "extensions": {
    "garden": { "sun": "Full Sun", "waterDays": 4, "balconySuitable": false },
    "herbal": { "included": false },
    "seeds": { "germinationDays": [14, 28], "method": "seed-or-graft" }
  }
}`;

export interface RoadmapTask {
  id: string;
  phase: 1 | 2 | 3 | 4;
  phaseTitle: string;
  phaseWindow: string;
  title: string;
  detail: string;
  deliverable: string;
}

export const ROADMAP_TASKS: RoadmapTask[] = [
  {
    id: 'p1-schema',
    phase: 1,
    phaseTitle: 'JSON-Driven Core & Single Template',
    phaseWindow: 'Step 1 · Foundation',
    title: 'Add data/schema/species.schema.json and immutable slug contract',
    detail: 'Define the permanent JSON v2.0 structure once so the current 107 seed species and future 390,000+ flora share the exact same format.',
    deliverable: 'Validated species.schema.json contract',
  },
  {
    id: 'p1-template',
    phase: 1,
    phaseTitle: 'JSON-Driven Core & Single Template',
    phaseWindow: 'Step 1 · Foundation',
    title: 'Replace 41 separate plants/*.html files with one template.html + render-plant.js',
    detail: 'Render breadcrumbs, taxonomy, narrative sections, infobox theme tokens, and JSON-LD dynamically from a single universal HTML shell.',
    deliverable: 'Single template.html + safe DOM renderer',
  },
  {
    id: 'p1-migrate',
    phase: 1,
    phaseTitle: 'JSON-Driven Core & Single Template',
    phaseWindow: 'Step 1 · Foundation',
    title: 'Migrate current 107 seed species into sharded data/species/{a}/{ab}/{slug}.json',
    detail: 'Run extract-html-to-json.mjs to convert plants.data.js and enrich the 41 existing articles without ever losing their content.',
    deliverable: '107 clean sharded seed JSON files',
  },
  {
    id: 'p1-domain',
    phase: 1,
    phaseTitle: 'JSON-Driven Core & Single Template',
    phaseWindow: 'Step 1 · Foundation',
    title: 'Strip hardcoded rayaantasnim fork URLs from config & head tags',
    detail: 'Drive canonical URLs, Open Graph tags, and Schema.org @id values from one SITE_ORIGIN variable inside the single template.',
    deliverable: 'Owned canonical origin across every species',
  },
  {
    id: 'p2-shards',
    phase: 2,
    phaseTitle: 'Sharded Search, Media & SEO',
    phaseWindow: 'Step 2 · Scalability',
    title: 'Generate A–Z search shards (data/index/*.json) via build-shards.mjs',
    detail: 'Stop sending one giant plants.data.js file to browsers as the catalog grows from 107 into thousands and tens of thousands.',
    deliverable: 'Prefix-sharded search index & manifest',
  },
  {
    id: 'p2-media',
    phase: 2,
    phaseTitle: 'Sharded Search, Media & SEO',
    phaseWindow: 'Step 2 · Scalability',
    title: 'Mirror Wikimedia/Pexels hotlinks to slug-keyed object storage (AVIF/WebP)',
    detail: 'Store verified license and attribution metadata directly inside each species JSON media block.',
    deliverable: 'Self-hosted media bucket keyed by slug',
  },
  {
    id: 'p2-sitemaps',
    phase: 2,
    phaseTitle: 'Sharded Search, Media & SEO',
    phaseWindow: 'Step 2 · Scalability',
    title: 'Auto-split sitemaps at 50,000 URLs and add 301 redirects for legacy links',
    detail: 'Ensure old ?id= and plants/*.html bookmarks plus legacy v1 pages forward permanently to /species/{slug}.',
    deliverable: 'Automated sitemap index + redirect map',
  },
  {
    id: 'p3-edge-seo',
    phase: 3,
    phaseTitle: 'Global Flora Pipeline',
    phaseWindow: 'Step 3 · High Volume',
    title: 'Add edge SSR / pre-render injection on top of the exact same template.html',
    detail: 'Inject meta tags, JSON-LD, and article HTML at request or build time so crawlers read instant HTML even at 390,000+ pages.',
    deliverable: 'Crawl-ready species HTML at scale',
  },
  {
    id: 'p3-taxonomy-import',
    phase: 3,
    phaseTitle: 'Global Flora Pipeline',
    phaseWindow: 'Step 3 · High Volume',
    title: 'Build authoring & batch-import tooling for adding new families cleanly',
    detail: 'Validate taxonomy order/family/genus, detect duplicate synonyms, and flag draft vs. published records in CI.',
    deliverable: 'Repeatable flora ingestion pipeline',
  },
  {
    id: 'p3-search-engine',
    phase: 3,
    phaseTitle: 'Global Flora Pipeline',
    phaseWindow: 'Step 3 · High Volume',
    title: 'Upgrade search backend transparently when crossing ~25,000 species',
    detail: 'Swap static letter shards for Typesense, Meilisearch, or edge trigram search while keeping the UI and species JSON unchanged.',
    deliverable: 'Sub-50ms search across all plant life',
  },
  {
    id: 'p4-garden',
    phase: 4,
    phaseTitle: 'Attach Daughter Ecosystem',
    phaseWindow: 'Step 4 · Federation',
    title: 'Connect my-garden & abiogenesis to the mothership JSON API',
    detail: 'Expose read-only CDN-cached species JSONs and a shared nav bar so existing sibling repos link straight to /species/{slug}.',
    deliverable: 'Bidirectional mothership ↔ daughter links',
  },
  {
    id: 'p4-bn',
    phase: 4,
    phaseTitle: 'Attach Daughter Ecosystem',
    phaseWindow: 'Step 4 · Federation',
    title: 'Launch Bangla edition & Herbal/Seeds/Clinic wings via extensions.*',
    detail: 'Let every daughter read core species JSONs and store specialized fields under its own isolated extensions namespace.',
    deliverable: 'Autonomous wings powered by one core',
  },
];
