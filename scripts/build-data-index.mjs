import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DATA = path.join(ROOT, 'public', 'data');
const SPECIES_DIR = path.join(PUBLIC_DATA, 'species');
const PLANTS_DIR = path.join(PUBLIC_DATA, 'plants');
const MANIFEST_PATH = path.join(PUBLIC_DATA, 'index', 'manifest.json');
const EMBEDDED_OUT = path.join(ROOT, 'src', 'data', 'embeddedCatalog.json');
const SITEMAP_OUT = path.join(ROOT, 'public', 'sitemap.xml');

const SITE_ORIGIN = 'https://shahjahankabir22459-ship-it.github.io/plantipedia';

const CATEGORY_DEFS = [
  {
    slug: 'flowering-plants',
    label: 'Flowering Plants',
    accent: '#be123c',
    surface: '#fff1f3',
    categories: ['Flowering Plant', 'Flowering Shrub', 'Flowering Climber', 'Flowering Tree', 'Aquatic Plant'],
  },
  {
    slug: 'fruit-plants',
    label: 'Fruit Plants',
    accent: '#c26b0c',
    surface: '#fef5e8',
    categories: ['Fruit Tree', 'Fruit Plant', 'Fruit Shrub', 'Fruit Climber', 'Fruit Cactus', 'Fruit Palm'],
  },
  {
    slug: 'trees-palms',
    label: 'Trees & Palms',
    accent: '#166534',
    surface: '#edf7f0',
    categories: ['Tree', 'Flowering Tree', 'Fruit Tree', 'Medicinal Tree', 'Palm', 'Fruit Palm'],
  },
  {
    slug: 'herbs-shrubs',
    label: 'Herbs & Shrubs',
    accent: '#15803d',
    surface: '#eef9f1',
    categories: ['Herb', 'Medicinal Herb', 'Medicinal Plant', 'Flowering Shrub', 'Fruit Shrub', 'Succulent Shrub', 'Vegetable Plant', 'Grass'],
  },
  {
    slug: 'succulents-cacti',
    label: 'Succulents & Cacti',
    accent: '#b45309',
    surface: '#fdf4eb',
    categories: ['Succulent Plant', 'Succulent Shrub', 'Fruit Cactus'],
  },
  {
    slug: 'indoor-climbers',
    label: 'Indoor & Climbers',
    accent: '#0f766e',
    surface: '#effaf8',
    categories: ['Indoor Plant', 'Flowering Climber', 'Fruit Climber'],
  },
];

const ECOSYSTEM_WINGS = [
  {
    name: 'My Garden',
    status: 'Live Site',
    href: 'https://shahjahankabir22459-ship-it.github.io/my-garden/',
    accent: '#15803d',
    description:
      'A personal showcase of the plants growing in my own garden—including Ixora, Periwinkle, Star Jasmine, English Lavender, Golden Allamanda, and Helicopter Plant.',
  },
  {
    name: 'Plantipedia Origins',
    status: 'Live Site',
    href: 'https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/',
    accent: '#b45309',
    description:
      'Deep-time essays on Early Earth, primordial oceans, and how plant and biological life first emerged.',
  },
  {
    name: 'Plantipedia Atlas',
    status: 'Coming Soon',
    href: null,
    accent: '#0f766e',
    description:
      'Full habitat, native range maps, climate suitability zones, and global distribution articles for every species.',
  },
  {
    name: 'Plantipedia Grow',
    status: 'Coming Soon',
    href: null,
    accent: '#c26b0c',
    description:
      'Dedicated cultivation, watering schedules, soil mixes, propagation guides, and pruning calendars per plant.',
  },
  {
    name: 'Herbal & Uses',
    status: 'Coming Soon',
    href: null,
    accent: '#be123c',
    description:
      'Detailed cultural history, culinary and ornamental roles, traditional uses, and safety references.',
  },
  {
    name: 'Plantipedia Bangla',
    status: 'Coming Soon',
    href: null,
    accent: '#047857',
    description:
      'Regional flora guides paired to every plant using local names and Bangla prose.',
  },
];

function walkJsonFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkJsonFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.json')) results.push(full);
  }
  return results.sort();
}

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function main() {
  // Prefer public/data/plants/ as the single source of truth; fall back to public/data/species/ if plants/ is empty
  const existingPlants = walkJsonFiles(PLANTS_DIR);
  const sourceFiles = existingPlants.length > 0 ? existingPlants : walkJsonFiles(SPECIES_DIR);
  const migratingFromSpecies = existingPlants.length === 0;

  if (sourceFiles.length === 0) {
    throw new Error('No species JSON source files found in public/data/plants/ or public/data/species/.');
  }

  fs.mkdirSync(PLANTS_DIR, { recursive: true });

  const plantsBySlug = new Map();
  const rawBySlug = new Map();

  for (const filePath of sourceFiles) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);
    const slug = data.slug;
    if (!slug) throw new Error(`Missing slug in ${filePath}`);
    plantsBySlug.set(slug, data);
    rawBySlug.set(slug, raw);
  }

  // Only copy files when migrating initially from public/data/species/
  if (migratingFromSpecies) {
    for (const [slug, raw] of rawBySlug.entries()) {
      fs.writeFileSync(path.join(PLANTS_DIR, `${slug}.json`), raw, 'utf8');
    }
  }

  // Read featured order from manifest if present
  let featuredSlugs = [];
  if (fs.existsSync(MANIFEST_PATH)) {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    if (Array.isArray(manifest.featuredSlugs)) featuredSlugs = manifest.featuredSlugs;
  }

  // Build categories.json with live counts computed from plant records
  const categories = CATEGORY_DEFS.map(def => ({
    ...def,
    count: [...plantsBySlug.values()].filter(
      p => Array.isArray(p.groups) && p.groups.includes(def.slug),
    ).length,
  }));

  const validGroupSlugs = new Set(categories.map(c => c.slug));

  // Build index.json sorted by plant title
  const index = [...plantsBySlug.values()]
    .map(p => {
      const primaryGroup =
        (Array.isArray(p.groups) && p.groups.find(g => validGroupSlugs.has(g))) ||
        categories[0].slug;
      return {
        title: p.names.common,
        slug: p.slug,
        category: p.category,
        categorySlug: primaryGroup,
        groups: Array.isArray(p.groups) ? p.groups : [primaryGroup],
        sci: p.names.scientific,
        syn: Array.isArray(p.names.synonyms) ? p.names.synonyms : [],
        image: p.heroImage ?? null,
        summary: p.summary,
        file: `data/plants/${p.slug}.json`,
        accent: p.theme?.accent ?? '#15803d',
        surface: p.theme?.surface ?? '#eef9f1',
        featured: Boolean(p.featured),
        status: p.status ?? 'seed',
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  // If manifest didn't provide featuredSlugs, derive from featured flag
  if (featuredSlugs.length === 0) {
    featuredSlugs = index.filter(i => i.featured).map(i => i.slug);
  }

  // Write public/data/*.json
  fs.writeFileSync(path.join(PUBLIC_DATA, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DATA, 'categories.json'), JSON.stringify(categories, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DATA, 'ecosystem.json'), JSON.stringify(ECOSYSTEM_WINGS, null, 2) + '\n', 'utf8');

  // Regenerate compact embedded fallback snapshot (all index entries + featured full records;
  // every plant JSON is served directly from public/data/plants/{slug}.json on demand).
  const featuredSet = new Set(featuredSlugs);
  const plantsObj = {};
  for (const item of index) {
    if (featuredSet.has(item.slug) || item.featured) {
      plantsObj[item.slug] = plantsBySlug.get(item.slug);
    }
  }
  fs.mkdirSync(path.dirname(EMBEDDED_OUT), { recursive: true });
  fs.writeFileSync(
    EMBEDDED_OUT,
    JSON.stringify({ index, categories, ecosystem: ECOSYSTEM_WINGS, featuredSlugs, plants: plantsObj }),
    'utf8',
  );

  // Generate public/sitemap.xml (home, explore, categories, plants)
  const urls = [
    `${SITE_ORIGIN}/`,
    `${SITE_ORIGIN}/explore`,
    ...categories.map(c => `${SITE_ORIGIN}/explore?category=${encodeURIComponent(c.slug)}`),
    ...index.map(p => `${SITE_ORIGIN}/${encodeURIComponent(p.categorySlug)}/${encodeURIComponent(p.slug)}`),
  ];

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        u =>
          `  <url>\n` +
          `    <loc>${escapeXml(u)}</loc>\n` +
          `    <lastmod>${today}</lastmod>\n` +
          `  </url>`,
      )
      .join('\n') +
    `\n</urlset>\n`;
  fs.writeFileSync(SITEMAP_OUT, sitemapXml, 'utf8');

  console.log(
    `Generated ${index.length} plants in public/data/plants/, public/data/index.json, ` +
      `public/data/categories.json (${categories.length}), public/data/ecosystem.json (${ECOSYSTEM_WINGS.length}), ` +
      `src/data/embeddedCatalog.json, and public/sitemap.xml (${urls.length} URLs).`,
  );
}

main();
