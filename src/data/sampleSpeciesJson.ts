export interface SpeciesArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface SpeciesJson {
  schemaVersion: '2.0';
  slug: string;
  legacyId?: number;
  status: 'published' | 'draft' | 'needs-review';
  updatedAt: string;
  names: {
    common: string;
    scientific: string;
    synonyms: string[];
    regional?: Record<string, string>;
  };
  taxonomy: {
    kingdom: string;
    clade?: string;
    order: string;
    family: string;
    genus: string;
    species: string;
  };
  category: string;
  groups: string[];
  summary: string;
  theme: {
    accent: string;
    surface: string;
    ink: string;
  };
  infobox: Record<string, string>;
  sections: SpeciesArticleSection[];
  relatedSlugs: string[];
  media: {
    heroPath: string;
    alt: string;
    credit: string;
    license: string;
  };
  extensions?: {
    garden?: {
      light: string;
      watering: string;
      balconySuitable: boolean;
    };
    herbal?: {
      documentedUses: boolean;
      caution?: string;
    };
  };
}

export const SAMPLE_SPECIES_JSON: SpeciesJson[] = [
  {
    schemaVersion: '2.0',
    slug: 'mango',
    legacyId: 2,
    status: 'published',
    updatedAt: '2026-12-23',
    names: {
      common: 'Mango',
      scientific: 'Mangifera indica',
      synonyms: ['mango tree', 'aam', 'mangotree', 'common mango'],
      regional: { bn: 'আম (Aam)', hi: 'आम (Aam)' },
    },
    taxonomy: {
      kingdom: 'Plantae',
      clade: 'Tracheophytes',
      order: 'Sapindales',
      family: 'Anacardiaceae',
      genus: 'Mangifera',
      species: 'M. indica',
    },
    category: 'Fruit Tree',
    groups: ['fruit-plants', 'trees-palms'],
    summary:
      'A long-lived tropical evergreen tree of the cashew family, cultivated across South Asia for millennia for its sweet, aromatic stone fruits.',
    theme: {
      accent: '#8a5a14',
      surface: '#f5efe2',
      ink: '#3f2b0d',
    },
    infobox: {
      Habit: 'Evergreen canopy tree',
      'Mature Height': '10–30 m',
      'Native Region': 'South & Southeast Asia',
      Sunlight: 'Full sun',
      'Climate Zone': 'Tropical / subtropical',
      Propagation: 'Grafting, seed',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Botanical Description',
        paragraphs: [
          'Mangifera indica forms a dense, rounded crown of leathery lance-shaped leaves that emerge copper-bronze before maturing to deep glossy green.',
          'Small fragrant blossoms appear in terminal panicles during dry winter months, followed by fleshy drupes whose color and fiber vary dramatically across hundreds of named cultivars.',
        ],
      },
      {
        id: 'habitat',
        heading: 'Habitat & Distribution',
        paragraphs: [
          'Originating in the Indo-Burmese region, mango trees thrive in monsoon climates with a distinct dry season to trigger reliable flowering.',
        ],
        bullets: [
          'Prefers deep, well-drained alluvial or loamy soils (pH 5.5–7.5).',
          'Tolerates brief seasonal drought once established, but dislikes waterlogged roots.',
          'Widely naturalized across tropical Africa, the Americas, and northern Australia.',
        ],
        note: 'Sap from the stems and unripe fruit skin contains urushiol-related compounds that can irritate sensitive skin.',
      },
      {
        id: 'cultivation',
        heading: 'Cultivation & Uses',
        paragraphs: [
          'Commercial orchards rely on grafted cultivars (such as Fazli, Himsagar, Alphonso, and Langra) to guarantee fruit flavor, yield, and compact canopy height.',
          'Unripe fruits are prized in chutneys and pickles, while ripe fruits are eaten fresh, juiced, or dried. The timber is occasionally used for light carpentry.',
        ],
      },
    ],
    relatedSlugs: ['jackfruit', 'lychee', 'guava'],
    media: {
      heroPath: 'media/m/ma/mango/hero.avif',
      alt: 'Ripe mango fruit and glossy evergreen leaves',
      credit: 'Seed record mirrored from plantipedia-upgrade',
      license: 'Pexels License',
    },
    extensions: {
      garden: {
        light: 'Full Sun (6–8 hrs)',
        watering: 'Deep weekly watering during dry months',
        balconySuitable: false,
      },
      herbal: {
        documentedUses: true,
        caution: 'Skin and sap may cause contact dermatitis in sensitive individuals.',
      },
    },
  },
  {
    schemaVersion: '2.0',
    slug: 'hibiscus',
    legacyId: 7,
    status: 'published',
    updatedAt: '2026-12-23',
    names: {
      common: 'Hibiscus',
      scientific: 'Hibiscus rosa-sinensis',
      synonyms: ['china rose', 'shoeblack plant', 'joba', 'gudhal'],
      regional: { bn: 'জবা (Joba)', hi: 'गुड़हल (Gudhal)' },
    },
    taxonomy: {
      kingdom: 'Plantae',
      clade: 'Angiosperms',
      order: 'Malvales',
      family: 'Malvaceae',
      genus: 'Hibiscus',
      species: 'H. rosa-sinensis',
    },
    category: 'Flowering Shrub',
    groups: ['flowering-plants', 'herbs-shrubs'],
    summary:
      'A vigorous tropical flowering shrub celebrated for its wide five-petaled blooms and prominent central staminal column, flowering nearly year-round in warm climates.',
    theme: {
      accent: '#8f2438',
      surface: '#f6eaec',
      ink: '#45121c',
    },
    infobox: {
      Habit: 'Evergreen shrub',
      'Mature Height': '1.5–3 m',
      'Native Region': 'East Asia (widely cultivated)',
      Sunlight: 'Full sun to bright light',
      'Bloom Season': 'Year-round in tropics',
      Propagation: 'Semi-hardwood cuttings',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Botanical Description',
        paragraphs: [
          'Hibiscus rosa-sinensis displays glossy, dark green ovate leaves with serrated margins and large solitary flowers that open wide in crimson, coral, gold, apricot, or white.',
          'Its signature protruding staminal tube carries bright yellow pollen grains around five velvet stigmas—an unmistakable trait of the mallow family (Malvaceae).',
        ],
      },
      {
        id: 'cultivation',
        heading: 'Care & Balcony Cultivation',
        paragraphs: [
          'Unlike large fruit trees, hibiscus adapts easily to deep containers when given rich organic soil, steady airflow, and consistent morning sun.',
        ],
        bullets: [
          'Water whenever the top 2–3 cm of potting mix dries out; avoid soggy saucers.',
          'Prune lightly in early spring to encourage dense branching and fresh flower buds.',
          'Watch undersides of young buds for mealybugs and aphids during humid spells.',
        ],
      },
    ],
    relatedSlugs: ['ixora', 'bougainvillea', 'jasmine'],
    media: {
      heroPath: 'media/h/hi/hibiscus/hero.avif',
      alt: 'Deep crimson hibiscus bloom with central staminal column',
      credit: 'Seed record mirrored from plantipedia-upgrade',
      license: 'Pexels License',
    },
    extensions: {
      garden: {
        light: 'Full Sun (5+ hrs)',
        watering: 'Every 2–3 days in containers',
        balconySuitable: true,
      },
      herbal: {
        documentedUses: true,
        caution: 'Do not confuse ornamental cultivars with Hibiscus sabdariffa used in culinary teas.',
      },
    },
  },
  {
    schemaVersion: '2.0',
    slug: 'lotus',
    legacyId: 18,
    status: 'published',
    updatedAt: '2026-12-23',
    names: {
      common: 'Sacred Lotus',
      scientific: 'Nelumbo nucifera',
      synonyms: ['indian lotus', 'poddo', 'kamal', 'sacred water-lotus'],
      regional: { bn: 'পদ্ম (Poddo)', hi: 'कमल (Kamal)' },
    },
    taxonomy: {
      kingdom: 'Plantae',
      clade: 'Eudicots',
      order: 'Proteales',
      family: 'Nelumbonaceae',
      genus: 'Nelumbo',
      species: 'N. nucifera',
    },
    category: 'Aquatic Plant',
    groups: ['flowering-plants'],
    summary:
      'An iconic perennial aquatic herb whose water-repellent peltate leaves and sculpted pink or white blooms rise cleanly above still ponds and wetlands.',
    theme: {
      accent: '#235e54',
      surface: '#e8f1ef',
      ink: '#13352f',
    },
    infobox: {
      Habit: 'Perennial aquatic herb',
      'Water Depth': '30–90 cm',
      'Native Region': 'Asia & northern Australia',
      Sunlight: 'Full sun',
      'Leaf Effect': 'Hydrophobic (self-cleaning)',
      Propagation: 'Rhizome division, scarified seed',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Botanical Description',
        paragraphs: [
          'Unlike water lilies whose pads float directly on the surface, Nelumbo nucifera elevates both circular leaves and flowers on sturdy stems above the waterline.',
          'Microscopic waxy papillae across each leaf create the famous lotus effect, causing raindrops to bead up and sweep away dust and fungal spores.',
        ],
        note: 'Lotus flowers are thermogenic—capable of regulating their own internal temperature to attract insect pollinators in cool dawn air.',
      },
      {
        id: 'ecology',
        heading: 'Aquatic Ecology & Uses',
        paragraphs: [
          'Thick submerged rhizomes anchor the plant in muddy pond beds and store starch over dormant seasons. Every part—rhizome, seed, young leaf, and petal—has culinary or cultural significance across Asia.',
        ],
        bullets: [
          'Provides shade and micro-habitat for frogs, dragonflies, and juvenile fish.',
          'Seed coats are extraordinarily durable; centuries-old seeds have been germinated in laboratories.',
        ],
      },
    ],
    relatedSlugs: ['water-lily', 'papaya', 'bamboo'],
    media: {
      heroPath: 'media/l/lo/lotus/hero.avif',
      alt: 'Sacred lotus flower rising above circular green aquatic leaves',
      credit: 'Seed record mirrored from plantipedia-upgrade',
      license: 'CC BY-SA Wikimedia Commons',
    },
    extensions: {
      garden: {
        light: 'Full Sun (6+ hrs)',
        watering: 'Submerged pond tub; top up evaporation',
        balconySuitable: true,
      },
      herbal: {
        documentedUses: true,
      },
    },
  },
  {
    schemaVersion: '2.0',
    slug: 'marigold',
    legacyId: 3,
    status: 'published',
    updatedAt: '2026-12-23',
    names: {
      common: 'Marigold',
      scientific: 'Tagetes erecta',
      synonyms: ['genda', 'genda phool', 'african marigold', 'aztec marigold'],
      regional: { bn: 'গাঁদা (Ganda)', hi: 'गेंदा (Genda)' },
    },
    taxonomy: {
      kingdom: 'Plantae',
      clade: 'Asterids',
      order: 'Asterales',
      family: 'Asteraceae',
      genus: 'Tagetes',
      species: 'T. erecta',
    },
    category: 'Flowering Plant',
    groups: ['flowering-plants'],
    summary:
      'A fast-growing herbaceous annual native to Mexico, celebrated worldwide for dense amber and saffron flower heads, pungent foliage, and companion-planting value.',
    theme: {
      accent: '#9a4d11',
      surface: '#f8efe3',
      ink: '#422006',
    },
    infobox: {
      Habit: 'Herbaceous annual',
      'Mature Height': '45–90 cm',
      'Native Region': 'Mexico & Central America',
      Sunlight: 'Full sun',
      'Soil Type': 'Well-drained, moderate fertility',
      Propagation: 'Direct seed or plug transplant',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Botanical Description',
        paragraphs: [
          'Tagetes erecta produces finely divided aromatic leaves and rounded, densely ruffled flower heads composed of dozens of ray and disc florets typical of the daisy family (Asteraceae).',
          'High concentrations of lutein and carotenoid pigments give the petals their vivid golden-orange hues and make marigolds a natural source of textile and culinary dyes.',
        ],
      },
      {
        id: 'garden',
        heading: 'Companion Planting & Care',
        paragraphs: [
          'Quick germination and long bloom windows make marigolds one of the easiest starter plants for urban balconies and kitchen gardens.',
        ],
        bullets: [
          'Root exudates help deter certain soil-dwelling nematodes near tomatoes and peppers.',
          'Deadhead spent blooms weekly to extend flowering well into the season.',
        ],
      },
    ],
    relatedSlugs: ['sunflower', 'zinnia', 'chrysanthemum'],
    media: {
      heroPath: 'media/m/ma/marigold/hero.avif',
      alt: 'Bright saffron marigold blooms in garden bed',
      credit: 'Seed record mirrored from plantipedia-upgrade',
      license: 'CC BY-SA Wikimedia Commons',
    },
    extensions: {
      garden: {
        light: 'Full Sun',
        watering: 'Moderate; allow topsoil to dry slightly',
        balconySuitable: true,
      },
    },
  },
];
