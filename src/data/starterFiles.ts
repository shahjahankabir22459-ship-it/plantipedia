export interface StarterFileSpec {
  id: string;
  path: string;
  label: string;
  role: string;
  language: string;
  content: string;
}

export const STARTER_REPO_FILES: StarterFileSpec[] = [
  {
    id: 'template-html',
    path: 'template.html',
    label: 'template.html',
    role: 'The single universal HTML page for every plant species on Earth',
    language: 'html',
    content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Loading species… | Plantipedia</title>
    <meta name="description" content="Botanical profile rendered from the Plantipedia species JSON archive." />
    <link rel="canonical" href="" id="meta-canonical" />
    <meta property="og:site_name" content="Plantipedia" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="" id="meta-og-title" />
    <meta property="og:description" content="" id="meta-og-description" />
    <meta property="og:image" content="" id="meta-og-image" />
    <link rel="stylesheet" href="./styles/main.css" />
    <script type="application/ld+json" id="species-jsonld">{}</script>
  </head>
  <body>
    <header id="site-header"></header>

    <main id="plant-app" data-species-root>
      <p class="loading-note" role="status">Loading botanical record…</p>
    </main>

    <footer id="site-footer"></footer>

    <script type="module" src="./src/render-plant.js"></script>
  </body>
</html>`,
  },
  {
    id: 'render-js',
    path: 'src/render-plant.js',
    label: 'render-plant.js',
    role: 'Loads one sharded species JSON safely via textContent and paints template.html',
    language: 'js',
    content: `// Deterministic 2-level shard path keeps folders tiny even at 390,000+ species:
// "mango" -> data/species/m/ma/mango.json
export function getSpeciesJsonPath(slug) {
  const clean = String(slug || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");
  const a = clean[0] || "_";
  const ab = clean.slice(0, 2).padEnd(2, "_");
  return \`./data/species/\${a}/\${ab}/\${clean}.json\`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateSeoHead(data) {
  const origin = window.location.origin;
  const canonicalUrl = \`\${origin}/species/\${data.slug}\`;
  document.title = \`\${data.names.common} (\${data.names.scientific}) | Plantipedia\`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", data.summary);
  document.getElementById("meta-canonical")?.setAttribute("href", canonicalUrl);
  document.getElementById("meta-og-title")?.setAttribute("content", document.title);
  document.getElementById("meta-og-description")?.setAttribute("content", data.summary);
  document.getElementById("meta-og-image")?.setAttribute("content", data.media.heroPath);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: \`\${data.names.common} (\${data.names.scientific})\`,
    description: data.summary,
    dateModified: data.updatedAt,
    mainEntityOfPage: canonicalUrl,
    about: {
      "@type": "Taxon",
      name: data.names.scientific,
      alternateName: data.names.synonyms,
    },
  };
  const ldNode = document.getElementById("species-jsonld");
  if (ldNode) ldNode.textContent = JSON.stringify(jsonLd);
}

function applySpeciesTheme(data) {
  const root = document.documentElement;
  if (!data.theme) return;
  root.style.setProperty("--species-accent", data.theme.accent);
  root.style.setProperty("--species-surface", data.theme.surface);
  root.style.setProperty("--species-ink", data.theme.ink);
}

function renderArticle(root, data) {
  const layout = el("article", "species-layout");
  const header = el("header", "species-header");
  header.append(
    el("p", "species-kicker", \`\${data.category} · \${data.taxonomy.family}\`),
    el("h1", "species-title", data.names.common),
    el("p", "species-scientific", data.names.scientific),
    el("p", "species-summary", data.summary),
  );

  const body = el("div", "species-body");
  for (const section of data.sections) {
    const sec = el("section", "species-section");
    sec.id = section.id;
    sec.append(el("h2", "", section.heading));
    for (const para of section.paragraphs) {
      sec.append(el("p", "", para));
    }
    if (section.bullets?.length) {
      const ul = el("ul", "species-list");
      for (const item of section.bullets) ul.append(el("li", "", item));
      sec.append(ul);
    }
    if (section.note) {
      sec.append(el("aside", "species-note", section.note));
    }
    body.append(sec);
  }

  const infobox = el("aside", "species-infobox");
  infobox.append(el("h2", "infobox-title", "Taxonomic Profile"));
  const dl = el("dl", "infobox-dl");
  for (const [label, value] of Object.entries(data.infobox)) {
    const row = el("div", "infobox-row");
    row.append(el("dt", "", label), el("dd", "", value));
    dl.append(row);
  }
  infobox.append(dl);

  layout.append(header, body, infobox);
  root.replaceChildren(layout);
}

async function boot() {
  const root = document.querySelector("[data-species-root]");
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug") || window.location.pathname.split("/").filter(Boolean).pop();

  try {
    const res = await fetch(getSpeciesJsonPath(slug));
    if (!res.ok) throw new Error(\`Missing species record: \${slug}\`);
    const data = await res.json();
    applySpeciesTheme(data);
    updateSeoHead(data);
    renderArticle(root, data);
  } catch (err) {
    root.replaceChildren(el("p", "error-state", err.message));
  }
}

boot();`,
  },
  {
    id: 'species-schema',
    path: 'data/schema/species.schema.json',
    label: 'species.schema.json',
    role: 'JSON Schema contract validating every species article before deploy',
    language: 'json',
    content: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://plantipedia.org/schema/species-2.0.json",
  "title": "Plantipedia Species Article",
  "type": "object",
  "required": [
    "schemaVersion",
    "slug",
    "status",
    "names",
    "taxonomy",
    "category",
    "summary",
    "infobox",
    "sections",
    "media"
  ],
  "properties": {
    "schemaVersion": { "const": "2.0" },
    "slug": { "type": "string", "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
    "legacyId": { "type": "integer", "minimum": 1 },
    "status": { "enum": ["published", "draft", "needs-review"] },
    "updatedAt": { "type": "string", "format": "date" },
    "names": {
      "type": "object",
      "required": ["common", "scientific", "synonyms"],
      "properties": {
        "common": { "type": "string", "minLength": 1 },
        "scientific": { "type": "string", "minLength": 3 },
        "synonyms": { "type": "array", "items": { "type": "string" } },
        "regional": { "type": "object", "additionalProperties": { "type": "string" } }
      }
    },
    "taxonomy": {
      "type": "object",
      "required": ["kingdom", "order", "family", "genus", "species"],
      "properties": {
        "kingdom": { "const": "Plantae" },
        "clade": { "type": "string" },
        "order": { "type": "string" },
        "family": { "type": "string" },
        "genus": { "type": "string" },
        "species": { "type": "string" }
      }
    },
    "sections": {
      "type": "array",
      "minItems": 1,
      "items": {
        "type": "object",
        "required": ["id", "heading", "paragraphs"],
        "properties": {
          "id": { "type": "string" },
          "heading": { "type": "string" },
          "paragraphs": { "type": "array", "items": { "type": "string" } },
          "bullets": { "type": "array", "items": { "type": "string" } },
          "note": { "type": "string" }
        }
      }
    },
    "extensions": {
      "type": "object",
      "description": "Daughter-site payloads (garden, herbal, seeds, clinic) isolated from core copy."
    }
  }
}`,
  },
  {
    id: 'migrate-script',
    path: 'scripts/extract-html-to-json.mjs',
    label: 'extract-html-to-json.mjs',
    role: 'One-time script to convert existing plants/*.html + plants.data.js into sharded JSONs',
    language: 'js',
    content: `import fs from "node:fs";
import path from "node:path";
import { PLANT_DATABASE } from "../src/data/plants.data.js";

function toSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function shardDir(slug) {
  const a = slug[0] || "_";
  const ab = slug.slice(0, 2).padEnd(2, "_");
  return path.join("data", "species", a, ab);
}

let written = 0;

for (const plant of PLANT_DATABASE) {
  const slug = toSlug(plant.name);
  const outDir = shardDir(slug);
  fs.mkdirSync(outDir, { recursive: true });

  const record = {
    schemaVersion: "2.0",
    slug,
    legacyId: plant.id,
    status: plant.file?.startsWith("plants/") ? "needs-review" : "draft",
    updatedAt: new Date().toISOString().slice(0, 10),
    names: {
      common: plant.name,
      scientific: plant.scientificName,
      synonyms: plant.synonyms || [],
    },
    taxonomy: {
      kingdom: "Plantae",
      order: "TBD",
      family: "TBD",
      genus: plant.scientificName.split(" ")[0] || plant.name,
      species: plant.scientificName,
    },
    category: plant.category,
    groups: [],
    summary: plant.description,
    theme: { accent: "#14532d", surface: "#e6efe9", ink: "#0b331b" },
    infobox: {
      Category: plant.category,
      "Scientific Name": plant.scientificName,
      "Legacy ID": \`#\${plant.id}\`,
    },
    sections: [
      {
        id: "overview",
        heading: "Botanical Description",
        paragraphs: [plant.description],
      },
    ],
    relatedSlugs: [],
    media: {
      heroPath: plant.image,
      alt: \`\${plant.name} (\${plant.scientificName})\`,
      credit: "Migrated from v1 plants.data.js",
      license: "Verify before self-hosting",
    },
  };

  fs.writeFileSync(
    path.join(outDir, \`\${slug}.json\`),
    JSON.stringify(record, null, 2) + "\\n",
  );
  written += 1;
}

console.log(\`Generated \${written} sharded species JSON files in data/species/\`);`,
  },
  {
    id: 'build-index',
    path: 'scripts/build-shards.mjs',
    label: 'build-shards.mjs',
    role: 'Builds search index shards, daughter API manifest & split 50k-URL sitemaps',
    language: 'js',
    content: `import fs from "node:fs";
import path from "node:path";

const ORIGIN = process.env.SITE_ORIGIN || "https://plantipedia.org";
const SITEMAP_LIMIT = 50000; // Google protocol limit per sitemap file

function walkJson(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkJson(full, out);
    else if (entry.name.endsWith(".json")) out.push(full);
  }
  return out;
}

const files = walkJson("data/species").sort();
const byLetter = new Map();
const urls = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const letter = data.slug[0] || "_";
  if (!byLetter.has(letter)) byLetter.set(letter, []);
  byLetter.get(letter).push({
    slug: data.slug,
    name: data.names.common,
    sci: data.names.scientific,
    cat: data.category,
    syn: data.names.synonyms,
  });
  urls.push(\`\${ORIGIN}/species/\${data.slug}\`);
}

// 1. Write prefix-sharded search indices so the browser stays fast at 390k+ species
fs.mkdirSync("data/index", { recursive: true });
for (const [letter, entries] of byLetter) {
  fs.writeFileSync(\`data/index/\${letter}.json\`, JSON.stringify(entries));
}

// 2. Write master manifest for mothership & daughter websites
fs.writeFileSync(
  "data/index/manifest.json",
  JSON.stringify({
    totalSpecies: files.length,
    updatedAt: new Date().toISOString(),
    shards: [...byLetter.keys()].sort(),
  }, null, 2),
);

// 3. Split sitemaps automatically at 50,000 URLs each
fs.mkdirSync("dist/sitemaps", { recursive: true });
for (let i = 0; i < urls.length; i += SITEMAP_LIMIT) {
  const chunk = urls.slice(i, i + SITEMAP_LIMIT);
  const xml = \`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
\${chunk.map((u) => \`  <url><loc>\${u}</loc></url>\`).join("\\n")}
</urlset>\`;
  fs.writeFileSync(\`dist/sitemaps/species-\${Math.floor(i / SITEMAP_LIMIT) + 1}.xml\`, xml);
}

console.log(\`Indexed \${files.length} species across \${byLetter.size} letter shards.\`);`,
  },
];

export interface ScaleTier {
  id: string;
  label: string;
  speciesCount: string;
  storageMode: string;
  searchStrategy: string;
  renderingStrategy: string;
  sitemapCount: string;
  typicalJsonPayload: string;
  keyUpgrade: string;
}

export const SCALE_TIERS: ScaleTier[] = [
  {
    id: 'seed',
    label: 'Seed (Now)',
    speciesCount: '107',
    storageMode: 'Flat data/species/ (migrated from current 41 HTML + 66 stubs)',
    searchStrategy: 'Single lightweight summary JSON (~18 KB gzipped)',
    renderingStrategy: 'Single template.html + client JS fetch',
    sitemapCount: '1 sitemap file',
    typicalJsonPayload: '~18 KB index · ~3 KB/article',
    keyUpgrade: 'Eliminate all 41 duplicate HTML files and centralize into template.html + JSON schema.',
  },
  {
    id: 'regional',
    label: 'Regional Flora',
    speciesCount: '2,500',
    storageMode: '2-level prefix shards: data/species/m/ma/mango.json',
    searchStrategy: 'A–Z letter shards (data/index/a.json … z.json)',
    renderingStrategy: 'template.html + build-time SEO pre-render (optional)',
    sitemapCount: '1 sitemap file',
    typicalJsonPayload: '~25 KB per letter shard',
    keyUpgrade: 'Add CI JSON Schema validation and self-hosted AVIF/WebP image CDN.',
  },
  {
    id: 'cultivated',
    label: 'Global Cultivated',
    speciesCount: '25,000',
    storageMode: 'Sharded Git + CDN object storage (R2 / S3) for fast CI',
    searchStrategy: '2-letter prefix shards or static Pagefind/MiniSearch index',
    renderingStrategy: 'Edge SSR / on-demand template injection for instant SEO',
    sitemapCount: '1 sitemap file',
    typicalJsonPayload: '~8 KB per prefix shard',
    keyUpgrade: 'Stop committing raw media to Git; move HTML injection to an edge worker or build pipeline.',
  },
  {
    id: 'all-flora',
    label: 'All Plant Life',
    speciesCount: '390,000+',
    storageMode: 'Taxon-keyed object store + versioned JSON API (read-only CDN)',
    searchStrategy: 'Hosted search index (Typesense / Meilisearch) or edge trigram shards',
    renderingStrategy: 'Single universal template rendered at the edge + ISR cache',
    sitemapCount: '8+ split sitemaps (50k limit each)',
    typicalJsonPayload: 'Sub-50ms single JSON fetch · zero bundle bloat',
    keyUpgrade: 'Same exact species JSON contract and single template—only the storage & search backend swaps underneath.',
  },
];
