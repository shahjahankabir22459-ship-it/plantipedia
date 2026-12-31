import fs from 'node:fs';
import path from 'node:path';

// Parse the seed catalog extracted from shahjahankabir22459-ship-it/plantipedia-upgrade
const src = fs.readFileSync('src/data/catalog.ts', 'utf8');
const catalogMatch = src.match(/export const PLANT_CATALOG: CatalogSpecies\[\] = (\[[\s\S]*\]);/);
if (!catalogMatch) throw new Error('Could not parse PLANT_CATALOG from src/data/catalog.ts');
const catalog = JSON.parse(catalogMatch[1]);

// Load all 41 real extracted encyclopedia articles (326 sections!)
const extracted = JSON.parse(fs.readFileSync('scripts/extracted-articles.json', 'utf8'));

// Exact plants actually featured in shahjahankabir22459-ship-it/my-garden
const MY_GARDEN_SLUGS = new Set(['ixora', 'periwinkle', 'jasmine', 'lavender']);

const FEATURED_MEDIA = {
  mango: './src/assets/images/species_mango_1798024041105.jpg',
  hibiscus: './src/assets/images/species_hibiscus_1798024041572.jpg',
  lotus: './src/assets/images/species_lotus_1798024041226.jpg',
  marigold: './src/assets/images/species_marigold_1798024041531.jpg',
  ixora: './src/assets/images/species_ixora_1798024040807.jpg',
  rose: './src/assets/images/species_rose_1798025252402.jpg',
  sunflower: './src/assets/images/species_sunflower_1798025252144.jpg',
  jasmine: './src/assets/images/species_jasmine_1798025252423.jpg',
};

const RICH_THEMES = {
  ixora: { accent: '#c2362b', surface: '#fdf1ef', ink: '#5a1611' },
  mango: { accent: '#c26b0c', surface: '#fef5e8', ink: '#5c2f05' },
  hibiscus: { accent: '#be123c', surface: '#fff1f3', ink: '#59081d' },
  lotus: { accent: '#0f766e', surface: '#effaf8', ink: '#0b443f' },
  marigold: { accent: '#d97706', surface: '#fffbeb', ink: '#6b3604' },
  rose: { accent: '#9f1239', surface: '#fff1f2', ink: '#4c0519' },
  sunflower: { accent: '#ca8a04', surface: '#fefce8', ink: '#5f4002' },
  jasmine: { accent: '#047857', surface: '#ecfdf5', ink: '#064e3b' },
};

function categoryPalette(cat) {
  if (cat.startsWith('Fruit')) return { accent: '#c26b0c', surface: '#fef5e8', ink: '#5c2f05' };
  if (cat === 'Aquatic Plant') return { accent: '#0f766e', surface: '#effaf8', ink: '#0b443f' };
  if (cat.includes('Succulent') || cat.includes('Cactus')) return { accent: '#b45309', surface: '#fdf4eb', ink: '#5c2805' };
  if (cat.includes('Medicinal') || cat.includes('Herb') || cat === 'Vegetable Plant') return { accent: '#15803d', surface: '#eef9f1', ink: '#0d4021' };
  if (cat.includes('Tree') || cat.includes('Palm') || cat === 'Grass') return { accent: '#166534', surface: '#edf7f0', ink: '#0c391d' };
  if (cat === 'Indoor Plant') return { accent: '#047857', surface: '#ecfaf4', ink: '#064e3b' };
  return { accent: '#be123c', surface: '#fff1f3', ink: '#59081d' };
}

const GROUPS = {
  'flowering-plants': ['Flowering Plant', 'Flowering Shrub', 'Flowering Climber', 'Flowering Tree', 'Aquatic Plant'],
  'fruit-plants': ['Fruit Tree', 'Fruit Plant', 'Fruit Shrub', 'Fruit Climber', 'Fruit Cactus', 'Fruit Palm'],
  'trees-palms': ['Tree', 'Flowering Tree', 'Fruit Tree', 'Medicinal Tree', 'Palm', 'Fruit Palm'],
  'herbs-shrubs': ['Herb', 'Medicinal Herb', 'Medicinal Plant', 'Flowering Shrub', 'Fruit Shrub', 'Succulent Shrub', 'Vegetable Plant', 'Grass'],
  'succulents-cacti': ['Succulent Plant', 'Succulent Shrub', 'Fruit Cactus'],
  'indoor-climbers': ['Indoor Plant', 'Flowering Climber', 'Fruit Climber'],
};

function getGroups(cat) {
  return Object.entries(GROUPS)
    .filter(([, list]) => list.includes(cat))
    .map(([slug]) => slug);
}

// Map each secondary encyclopedia section ID to its companion daughter site topic link
function topicLinkForSection(sectionId, slug, name) {
  const id = sectionId.toLowerCase();
  if (id.includes('habitat')) {
    return {
      siteName: 'Plantipedia Atlas',
      buttonLabel: `Full Habitat & Distribution guide for ${name}`,
      url: `https://atlas.plantipedia.org/species/${slug}`,
      live: false,
      summary: `Native range maps, climate suitability zones, soil ecology, and global distribution history for ${name}.`,
    };
  }
  if (id.includes('ecology') || id.includes('origin')) {
    return {
      siteName: 'Plantipedia Origins',
      buttonLabel: `Explore Evolution & Ecology of ${name}`,
      url: 'https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/',
      live: true,
      summary: `Pollination relationships, ecological niches, and the deep evolutionary story connecting ${name} to early plant lineages.`,
    };
  }
  if (id.includes('uses')) {
    return {
      siteName: 'Herbal & Uses',
      buttonLabel: `Full Uses & Ethnobotany article on ${name}`,
      url: `https://uses.plantipedia.org/species/${slug}`,
      live: false,
      summary: `Cultural history, horticultural roles, documented traditional uses, and practical safety guidance for ${name}.`,
    };
  }
  if (id.includes('cultivation') || id.includes('care')) {
    return {
      siteName: 'Plantipedia Grow',
      buttonLabel: `Full Cultivation & Care guide for ${name}`,
      url: `https://grow.plantipedia.org/species/${slug}`,
      live: false,
      summary: `Detailed watering cadence, soil recipes, fertilizer schedules, pruning calendars, and propagation methods for ${name}.`,
    };
  }
  return undefined;
}

function buildFallbackSections(p, genus) {
  return [
    {
      id: 'introduction',
      heading: 'Introduction',
      paragraphs: [
        `${p.name} (${p.scientificName}) is a ${p.category.toLowerCase()} valued for its distinctive form and presence across gardens, landscapes, and natural ecosystems. ${p.description}`,
        p.synonyms?.length
          ? `Depending on region and tradition, ${p.name} is also widely known as ${p.synonyms.slice(0, 4).join(', ')}.`
          : `It belongs to the genus ${genus} within the plant kingdom Plantae.`,
      ],
      bullets: [],
    },
    {
      id: 'description',
      heading: 'Botanical description',
      paragraphs: [
        `${p.name} exhibits the classic growth habit associated with ${p.category.toLowerCase()} species in the genus ${genus}. Its foliage, stems, and reproductive structures are adapted to thrive under favorable light and moisture conditions.`,
        `Within the broader Plantipedia archive, this primary description establishes clear taxonomic identity and distinguishing traits so readers can reliably recognize ${p.scientificName} alongside related species.`,
      ],
      bullets: [
        `Growth category: ${p.category}`,
        `Scientific binomial: ${p.scientificName}`,
        `Genus: ${genus}`,
      ],
    },
    {
      id: 'classification',
      heading: 'Scientific classification',
      paragraphs: [
        `${p.name} is formally classified under the genus ${genus} in the kingdom Plantae.`,
      ],
      bullets: [],
    },
    {
      id: 'habitat',
      heading: 'Habitat and distribution',
      paragraphs: [
        `As a ${p.category.toLowerCase()}, ${p.name} performs best in environments that match its natural light, temperature, and drainage preferences. Cultivated specimens are now commonly found well beyond their historical ranges in gardens, courtyards, and botanical collections.`,
      ],
      bullets: [],
    },
    {
      id: 'ecology',
      heading: 'Ecology and reproduction',
      paragraphs: [
        `${p.name} interacts closely with local soils, seasonal rainfall, and beneficial pollinators or wildlife typical of ${p.category.toLowerCase()} habitats. Reproduction may occur through seeds, division, or vegetative propagation depending on the species and climate.`,
      ],
      bullets: [],
    },
    {
      id: 'uses',
      heading: 'Uses and importance',
      paragraphs: [
        `${p.name} contributes ornamental beauty, ecological support, or practical value wherever it is grown. Many species in the genus ${genus} hold cultural, culinary, medicinal, or landscape significance across regions.`,
      ],
      bullets: [],
    },
    {
      id: 'cultivation',
      heading: 'Cultivation and care',
      paragraphs: [
        `Successful cultivation of ${p.name} starts with matching its preferred sunlight exposure, well-draining growing medium, and balanced watering rhythm. Avoid waterlogged roots and monitor seasonal growth closely for best vigor.`,
      ],
      bullets: [],
    },
  ];
}

fs.rmSync('public/data', { recursive: true, force: true });
fs.mkdirSync('public/data/index', { recursive: true });
fs.mkdirSync('public/data/schema', { recursive: true });

const shards = new Map();
const featuredSlugs = ['mango', 'hibiscus', 'lotus', 'marigold', 'ixora', 'rose'];

for (const p of catalog) {
  const slug = p.slug;
  const a = slug[0] || '_';
  const ab = slug.slice(0, 2).padEnd(2, '_');
  const dir = path.join('public/data/species', a, ab);
  fs.mkdirSync(dir, { recursive: true });

  const real = extracted[slug];
  const theme = RICH_THEMES[slug] || categoryPalette(p.category);
  const groups = getGroups(p.category);
  const genus = p.scientificName.split(' ')[0] || p.name;

  const rawSections = real?.sections?.length ? real.sections : buildFallbackSections(p, genus);

  // Extract detailed classification table
  const classSec = rawSections.find(s => s.id === 'classification');
  const classification = classSec?.classification || {
    Kingdom: 'Plantae',
    Clade: 'Tracheophytes',
    Order: real?.infobox?.Order || 'Recorded in full flora',
    Family: real?.infobox?.Family || `${genus} lineage`,
    Genus: genus,
    Species: p.scientificName,
  };

  // Attach daughter-website deep links to supporting topic sections
  const sections = rawSections.map(s => ({
    id: s.id,
    heading: s.heading,
    paragraphs: s.paragraphs || [],
    bullets: s.bullets || [],
    note: s.note,
    topicLink: topicLinkForSection(s.id, slug, p.name),
  }));

  const introFirst = rawSections.find(s => s.id === 'introduction')?.paragraphs?.[0];
  const summary = introFirst && introFirst.length < 240 ? introFirst : p.description;

  const quickFacts = real?.infobox && Object.keys(real.infobox).length > 0
    ? real.infobox
    : {
        Category: p.category,
        Genus: genus,
        'Scientific Name': p.scientificName,
        'Known Aliases': p.synonyms?.slice(0, 3).join(', ') || p.name,
      };

  const related = catalog
    .filter(other => other.slug !== slug && other.category === p.category)
    .slice(0, 3)
    .map(other => other.slug);

  const record = {
    schemaVersion: '2.0',
    slug,
    legacyId: p.id,
    status: real ? 'published' : 'seed',
    inMyGarden: MY_GARDEN_SLUGS.has(slug),
    updatedAt: '2026-12-23',
    names: {
      common: p.name,
      scientific: p.scientificName,
      synonyms: p.synonyms || [],
    },
    classification,
    category: p.category,
    groups,
    featured: featuredSlugs.includes(slug),
    summary,
    theme,
    heroImage: FEATURED_MEDIA[slug] || p.image || null,
    quickFacts,
    sections,
    relatedSlugs: related.length ? related : ['mango', 'hibiscus', 'ixora'].filter(s => s !== slug),
  };

  fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(record, null, 2));

  if (!shards.has(a)) shards.set(a, []);
  shards.get(a).push({
    slug,
    name: p.name,
    sci: p.scientificName,
    cat: p.category,
    groups,
    syn: p.synonyms || [],
    summary,
    heroImage: record.heroImage,
    accent: theme.accent,
    surface: theme.surface,
    featured: featuredSlugs.includes(slug),
    status: record.status,
  });
}

for (const [letter, items] of shards) {
  items.sort((x, y) => x.name.localeCompare(y.name));
  fs.writeFileSync(path.join('public/data/index', `${letter}.json`), JSON.stringify(items));
}

const manifest = {
  schemaVersion: '2.0',
  mothership: 'Plantipedia',
  totalSpecies: catalog.length,
  updatedAt: '2026-12-23',
  featuredSlugs,
  shards: [...shards.keys()].sort(),
  groups: [
    { slug: 'flowering-plants', label: 'Flowering Plants', accent: '#be123c', surface: '#fff1f3', count: catalog.filter(p => getGroups(p.category).includes('flowering-plants')).length },
    { slug: 'fruit-plants', label: 'Fruit Plants', accent: '#c26b0c', surface: '#fef5e8', count: catalog.filter(p => getGroups(p.category).includes('fruit-plants')).length },
    { slug: 'trees-palms', label: 'Trees & Palms', accent: '#166534', surface: '#edf7f0', count: catalog.filter(p => getGroups(p.category).includes('trees-palms')).length },
    { slug: 'herbs-shrubs', label: 'Herbs & Shrubs', accent: '#15803d', surface: '#eef9f1', count: catalog.filter(p => getGroups(p.category).includes('herbs-shrubs')).length },
    { slug: 'succulents-cacti', label: 'Succulents & Cacti', accent: '#b45309', surface: '#fdf4eb', count: catalog.filter(p => getGroups(p.category).includes('succulents-cacti')).length },
    { slug: 'indoor-climbers', label: 'Indoor & Climbers', accent: '#0f766e', surface: '#effaf8', count: catalog.filter(p => getGroups(p.category).includes('indoor-climbers')).length },
  ],
};

fs.writeFileSync('public/data/index/manifest.json', JSON.stringify(manifest, null, 2));
console.log(`Built ${catalog.length} rich species articles (${Object.keys(extracted).length} verbatim from plantipedia-upgrade) across ${shards.size} shards.`);
