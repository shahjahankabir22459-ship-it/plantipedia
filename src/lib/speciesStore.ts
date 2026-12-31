export interface CategoryMeta {
  slug: string;
  label: string;
  categories?: string[];
  accent: string;
  surface: string;
  count: number;
}

export interface EcosystemWing {
  name: string;
  status: string;
  href: string | null;
  accent: string;
  description: string;
}

export interface PlantIndexItem {
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  groups: string[];
  sci: string;
  syn: string[];
  image: string | null;
  summary: string;
  file: string;
  accent: string;
  surface: string;
  featured: boolean;
  status: 'published' | 'core' | 'seed' | 'custom';
}

export interface TopicLink {
  siteName: string;
  buttonLabel: string;
  url: string;
  live: boolean;
  summary: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
  note?: string;
  topicLink?: TopicLink;
}

export interface PlantGalleryImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface PlantSource {
  label: string;
  url?: string;
}

export interface SpeciesRecord {
  schemaVersion: '2.0';
  slug: string;
  legacyId?: number;
  status: 'published' | 'core' | 'seed' | 'custom';
  inMyGarden?: boolean;
  updatedAt: string;
  names: {
    common: string;
    scientific: string;
    synonyms: string[];
  };
  classification: Record<string, string>;
  category: string;
  groups: string[];
  featured?: boolean;
  summary: string;
  theme: {
    accent: string;
    surface: string;
    ink: string;
  };
  heroImage: string | null;
  images?: Array<string | PlantGalleryImage>;
  gallery?: Array<string | PlantGalleryImage>;
  origin?: string;
  height?: string;
  waterNeeds?: string;
  sources?: Array<string | PlantSource>;
  quickFacts: Record<string, string>;
  sections: ArticleSection[];
  relatedSlugs: string[];
}

type EmbeddedCatalog = {
  index: PlantIndexItem[];
  categories: CategoryMeta[];
  ecosystem: EcosystemWing[];
  featuredSlugs: string[];
  plants: Record<string, SpeciesRecord>;
};

function getBaseUrl(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function resolvePublicAssetUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url;
  const stripped = url.replace(/^\.?\//, '');
  return `${getBaseUrl()}${stripped}`;
}

export function getPlantJsonUrl(slug: string, file?: string): string {
  if (file) {
    return `${getBaseUrl()}${file.replace(/^\.?\//, '')}`;
  }
  const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
  return `${getBaseUrl()}data/plants/${clean}.json`;
}

export function getPlantRoute(item: Pick<PlantIndexItem, 'categorySlug' | 'slug'>): string {
  return `/${item.categorySlug}/${item.slug}`;
}

export function setPageMeta(title: string, description: string): void {
  document.title = title;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = description;
}

export function normalizeText(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

const plantCache = new Map<string, SpeciesRecord>();
let indexCache: PlantIndexItem[] | null = null;
let categoriesCache: CategoryMeta[] | null = null;
let ecosystemCache: EcosystemWing[] | null = null;
let embeddedPromise: Promise<EmbeddedCatalog> | null = null;

async function loadEmbeddedCatalog(): Promise<EmbeddedCatalog> {
  if (!embeddedPromise) {
    embeddedPromise = import('../data/embeddedCatalog.json').then(
      mod => (mod.default ?? mod) as EmbeddedCatalog,
    );
  }
  return embeddedPromise;
}

async function fetchJsonSafe<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('text/html')) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchPlantIndex(): Promise<PlantIndexItem[]> {
  if (indexCache) return indexCache;
  const remote = await fetchJsonSafe<PlantIndexItem[]>(`${getBaseUrl()}data/index.json`);
  if (Array.isArray(remote) && remote.length > 0) {
    indexCache = remote;
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  indexCache = embedded.index;
  return embedded.index;
}

export async function fetchCategories(): Promise<CategoryMeta[]> {
  if (categoriesCache) return categoriesCache;
  const remote = await fetchJsonSafe<CategoryMeta[]>(`${getBaseUrl()}data/categories.json`);
  if (Array.isArray(remote) && remote.length > 0) {
    categoriesCache = remote;
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  categoriesCache = embedded.categories;
  return embedded.categories;
}

export async function fetchEcosystemWings(): Promise<EcosystemWing[]> {
  if (ecosystemCache) return ecosystemCache;
  const remote = await fetchJsonSafe<EcosystemWing[]>(`${getBaseUrl()}data/ecosystem.json`);
  if (Array.isArray(remote) && remote.length > 0) {
    ecosystemCache = remote;
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  ecosystemCache = embedded.ecosystem;
  return embedded.ecosystem;
}

export async function fetchSpeciesBySlug(slug: string, file?: string): Promise<SpeciesRecord> {
  const cached = plantCache.get(slug);
  if (cached) return cached;
  const remote = await fetchJsonSafe<SpeciesRecord>(getPlantJsonUrl(slug, file));
  if (remote && remote.names?.common) {
    plantCache.set(slug, remote);
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  const fallback = embedded.plants[slug];
  if (!fallback) throw new Error(`No plant profile found for "${slug}".`);
  plantCache.set(slug, fallback);
  return fallback;
}

export function scoreSpeciesSearch(items: PlantIndexItem[], query: string): PlantIndexItem[] {
  const term = normalizeText(query);
  if (!term) return items;
  return items
    .map(item => {
      const fields = [item.title, item.sci, item.category, ...item.syn];
      let score = 0;
      for (const f of fields) {
        const n = normalizeText(f);
        if (n === term) score = Math.max(score, 100);
        else if (n.startsWith(term)) score = Math.max(score, 75);
        else if (n.includes(term)) score = Math.max(score, 50);
        else if (n.split(' ').some(w => w.startsWith(term))) score = Math.max(score, 30);
      }
      return { item, score };
    })
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .map(x => x.item);
}
