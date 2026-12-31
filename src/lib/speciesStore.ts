export interface SpeciesGroupMeta {
  slug: string;
  label: string;
  accent: string;
  surface: string;
  count: number;
}

export interface CatalogManifest {
  schemaVersion: string;
  mothership: string;
  totalSpecies: number;
  updatedAt: string;
  featuredSlugs: string[];
  shards: string[];
  groups: SpeciesGroupMeta[];
}

export interface SpeciesIndexItem {
  slug: string;
  name: string;
  sci: string;
  cat: string;
  groups: string[];
  syn: string[];
  summary: string;
  heroImage: string | null;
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
  quickFacts: Record<string, string>;
  sections: ArticleSection[];
  relatedSlugs: string[];
}

export function getSpeciesJsonPath(slug: string): string {
  const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
  const a = clean[0] || '_';
  const ab = clean.slice(0, 2).padEnd(2, '_');
  return `./data/species/${a}/${ab}/${clean}.json`;
}

export function normalizeText(value: unknown): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

type EmbeddedCatalog = {
  manifest: CatalogManifest;
  shards: Record<string, SpeciesIndexItem[]>;
  species: Record<string, SpeciesRecord>;
};

const recordCache = new Map<string, SpeciesRecord>();
const shardCache = new Map<string, SpeciesIndexItem[]>();
let manifestCache: CatalogManifest | null = null;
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

export async function fetchManifest(): Promise<CatalogManifest> {
  if (manifestCache) return manifestCache;
  const remote = await fetchJsonSafe<CatalogManifest>('./data/index/manifest.json');
  if (remote && Array.isArray(remote.shards)) {
    manifestCache = remote;
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  manifestCache = embedded.manifest;
  return embedded.manifest;
}

export async function fetchShard(letter: string): Promise<SpeciesIndexItem[]> {
  const key = letter.toLowerCase();
  const cached = shardCache.get(key);
  if (cached) return cached;
  const remote = await fetchJsonSafe<SpeciesIndexItem[]>(`./data/index/${key}.json`);
  if (Array.isArray(remote)) {
    shardCache.set(key, remote);
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  const fallback = embedded.shards[key] || [];
  shardCache.set(key, fallback);
  return fallback;
}

export async function fetchAllIndexItems(manifest: CatalogManifest): Promise<SpeciesIndexItem[]> {
  const lists = await Promise.all(manifest.shards.map(s => fetchShard(s)));
  const map = new Map<string, SpeciesIndexItem>();
  for (const item of lists.flat()) map.set(item.slug, item);
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function fetchSpeciesBySlug(slug: string): Promise<SpeciesRecord> {
  const cached = recordCache.get(slug);
  if (cached) return cached;
  const remote = await fetchJsonSafe<SpeciesRecord>(getSpeciesJsonPath(slug));
  if (remote && remote.names?.common) {
    recordCache.set(slug, remote);
    return remote;
  }
  const embedded = await loadEmbeddedCatalog();
  const fallback = embedded.species[slug];
  if (!fallback) throw new Error(`No plant profile found for "${slug}".`);
  recordCache.set(slug, fallback);
  return fallback;
}

export function scoreSpeciesSearch(items: SpeciesIndexItem[], query: string): SpeciesIndexItem[] {
  const term = normalizeText(query);
  if (!term) return items;
  return items
    .map(item => {
      const fields = [item.name, item.sci, item.cat, ...item.syn];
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
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .map(x => x.item);
}
