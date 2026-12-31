import { useMemo, useState } from 'react';
import { CATEGORY_GROUPS, CatalogSpecies, PLANT_CATALOG } from '../data/catalog';
import { Search, X } from 'lucide-react';

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getDaughterAffinity(category: string): string[] {
  const wings: string[] = [];
  if (['Indoor Plant', 'Flowering Shrub', 'Flowering Climber', 'Herb'].includes(category)) {
    wings.push('My Garden');
  }
  if (['Medicinal Herb', 'Medicinal Plant', 'Medicinal Tree', 'Herb'].includes(category)) {
    wings.push('Herbal');
  }
  if (category.startsWith('Fruit') || category === 'Vegetable Plant') {
    wings.push('Seeds');
  }
  if (['Succulent Plant', 'Succulent Shrub', 'Indoor Plant'].includes(category)) {
    wings.push('Clinic');
  }
  if (['Aquatic Plant', 'Tree', 'Palm', 'Grass'].includes(category)) {
    wings.push('Origins');
  }
  if (wings.length === 0) wings.push('Bangla Flora');
  return wings;
}

const PAGE_SIZE = 12;

export function CatalogExplorer() {
  const [query, setQuery] = useState('');
  const [groupSlug, setGroupSlug] = useState('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'static' | 'dynamic'>('all');
  const [hostFilter, setHostFilter] = useState<'all' | 'Pexels' | 'Wikimedia'>('all');
  const [page, setPage] = useState(1);
  const [selectedSpecies, setSelectedSpecies] = useState<CatalogSpecies | null>(null);

  const groupStats = useMemo(() => {
    return CATEGORY_GROUPS.map(g => {
      const items = PLANT_CATALOG.filter(p => (g.categories as readonly string[]).includes(p.category));
      const staticCount = items.filter(p => p.articleMode === 'static').length;
      return {
        slug: g.slug,
        label: g.label,
        total: items.length,
        staticCount,
        pct: items.length ? Math.round((staticCount / items.length) * 100) : 0,
      };
    });
  }, []);

  const filtered = useMemo(() => {
    const term = normalize(query);
    return PLANT_CATALOG.filter(p => {
      if (groupSlug !== 'all') {
        const group = CATEGORY_GROUPS.find(g => g.slug === groupSlug);
        if (group && !(group.categories as readonly string[]).includes(p.category)) return false;
      }
      if (modeFilter !== 'all' && p.articleMode !== modeFilter) return false;
      if (hostFilter !== 'all' && p.imageHost !== hostFilter) return false;
      if (!term) return true;
      const hay = [p.name, p.scientificName, p.category, ...p.synonyms].map(normalize);
      return hay.some(val => val.includes(term));
    });
  }, [query, groupSlug, modeFilter, hostFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetFilters = () => {
    setQuery('');
    setGroupSlug('all');
    setModeFilter('all');
    setHostFilter('all');
    setPage(1);
  };

  return (
    <section id="catalog" className="scroll-mt-20 border-t border-rule py-20 lg:py-24 bg-limestone/45">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
            07 · Current 107-Species Seed Set
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
            Seed records queued for JSON migration
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Inspect the real catalog imported directly from{' '}
            <span className="font-mono text-[13px] text-ink">src/data/plants.data.js</span>.
            Search across common names, Latin binomials, and regional aliases to see which records
            have full static monographs versus dynamic stubs—and which media links must be mirrored.
          </p>
        </div>

        {/* Taxonomy readiness matrix */}
        <div className="mt-10 grid gap-x-8 gap-y-5 border-y border-rule py-7 sm:grid-cols-2 lg:grid-cols-3">
          {groupStats.map(stat => (
            <button
              key={stat.slug}
              type="button"
              onClick={() => {
                setGroupSlug(prev => (prev === stat.slug ? 'all' : stat.slug));
                setPage(1);
              }}
              className="group text-left"
            >
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span
                  className={`font-medium transition-colors ${
                    groupSlug === stat.slug ? 'text-forest' : 'text-ink group-hover:text-forest'
                  }`}
                >
                  {stat.label}
                </span>
                <span className="font-mono text-xs tabular-nums text-ink-subtle">
                  {stat.staticCount}/{stat.total} static
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-parchment">
                <div
                  className="h-full rounded-full bg-forest transition-all duration-300"
                  style={{ width: `${stat.pct}%` }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
            <input
              type="search"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search species, scientific name, or alias (e.g. aam)..."
              className="w-full rounded-lg border border-rule bg-paper py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={groupSlug}
              onChange={e => {
                setGroupSlug(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by category group"
              className="rounded-lg border border-rule bg-paper px-3 py-2 text-xs font-medium text-ink focus:border-forest focus:outline-none"
            >
              <option value="all">All 6 Groups</option>
              {CATEGORY_GROUPS.map(g => (
                <option key={g.slug} value={g.slug}>
                  {g.label}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 rounded-lg bg-parchment/80 p-1">
              {(['all', 'static', 'dynamic'] as const).map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setModeFilter(opt);
                    setPage(1);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                    modeFilter === opt ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-lg bg-parchment/80 p-1">
              {(['all', 'Pexels', 'Wikimedia'] as const).map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setHostFilter(opt);
                    setPage(1);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    hostFilter === opt ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {opt === 'all' ? 'All Hosts' : opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-rule bg-paper">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-rule text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Species</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Article Tier</th>
                <th className="px-5 py-3.5">Image Host</th>
                <th className="px-5 py-3.5">Daughter Affinity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {pageItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-ink-muted">
                    No species matched your active filters.{' '}
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="font-medium text-forest underline underline-offset-4"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              ) : (
                pageItems.map(plant => (
                  <tr
                    key={plant.id}
                    onClick={() => setSelectedSpecies(plant)}
                    className="cursor-pointer transition-colors hover:bg-limestone/60"
                  >
                    <td className="px-5 py-3.5 font-mono text-xs tabular-nums text-ink-subtle">
                      #{String(plant.id).padStart(3, '0')}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-serif text-[15px] font-medium text-ink">
                        {plant.name}
                      </div>
                      <div className="text-xs italic text-ink-subtle">{plant.scientificName}</div>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-ink-muted">{plant.category}</td>
                    <td className="px-5 py-3.5 text-xs">
                      <span
                        className={
                          plant.articleMode === 'static'
                            ? 'font-medium text-forest'
                            : 'text-bronze'
                        }
                      >
                        {plant.articleMode === 'static' ? 'Static HTML' : 'Dynamic stub'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-ink-muted">
                      {plant.imageHost}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-ink-muted">
                      {getDaughterAffinity(plant.category).join(' · ')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-ink-subtle">
          <p className="tabular-nums">
            Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
            {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} species
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
              className="rounded-md border border-rule bg-paper px-3 py-1.5 font-medium text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="font-mono tabular-nums px-2 text-ink">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              className="rounded-md border border-rule bg-paper px-3 py-1.5 font-medium text-ink transition-colors hover:bg-limestone disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Accession Detail Modal / Drawer */}
      {selectedSpecies && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-ink/35 backdrop-blur-[1px]"
          onClick={() => setSelectedSpecies(null)}
        >
          <div
            className="h-full w-full max-w-xl overflow-y-auto border-l border-rule bg-paper p-8 shadow-2xl"
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Accession record for ${selectedSpecies.name}`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="font-mono text-xs text-ink-subtle tabular-nums">
                  Legacy #{selectedSpecies.id} · Slug: {selectedSpecies.slug}
                </p>
                <h3 className="mt-1 font-serif text-3xl font-medium text-ink">
                  {selectedSpecies.name}
                </h3>
                <p className="mt-1 text-sm italic text-ink-muted">
                  {selectedSpecies.scientificName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpecies(null)}
                aria-label="Close detail drawer"
                className="rounded-md border border-rule p-2 text-ink-subtle hover:bg-limestone hover:text-ink transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  Description
                </dt>
                <dd className="mt-1.5 leading-relaxed text-ink-muted">
                  {selectedSpecies.description}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 border-y border-rule py-4">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Category
                  </dt>
                  <dd className="mt-1 text-ink">{selectedSpecies.category}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Article Mode
                  </dt>
                  <dd className="mt-1 text-ink capitalize">{selectedSpecies.articleMode}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Source Route
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-ink">{selectedSpecies.file}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Current Media Host
                  </dt>
                  <dd className="mt-1 font-mono text-xs text-ink">
                    {selectedSpecies.imageHost} (hotlink)
                  </dd>
                </div>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  Recorded Synonyms & Regional Aliases
                </dt>
                <dd className="mt-1.5 text-ink-muted">
                  {selectedSpecies.synonyms.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                  Proposed Canonical Record (v2)
                </dt>
                <dd className="mt-2 overflow-hidden rounded-lg border border-rule bg-[#162019] p-4 font-mono text-[11.5px] leading-relaxed text-[#e6ede8]">
                  <pre className="overflow-x-auto">
                    {JSON.stringify(
                      {
                        slug: selectedSpecies.slug,
                        legacyId: selectedSpecies.id,
                        scientificName: selectedSpecies.scientificName,
                        primaryCategory: selectedSpecies.category,
                        aliases: selectedSpecies.synonyms,
                        cdnTarget: `https://cdn.plantipedia.org/species/${selectedSpecies.slug}/hero.avif`,
                        canonicalRoute: `https://plantipedia.org/species/${selectedSpecies.slug}`,
                        daughterWings: getDaughterAffinity(selectedSpecies.category),
                      },
                      null,
                      2,
                    )}
                  </pre>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </section>
  );
}
