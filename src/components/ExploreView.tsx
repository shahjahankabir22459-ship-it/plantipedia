import { useMemo, useState } from 'react';
import {
  SpeciesGroupMeta,
  SpeciesIndexItem,
  scoreSpeciesSearch,
} from '../lib/speciesStore';
import { BotanicalCover } from './BotanicalCover';
import { Search } from 'lucide-react';

interface ExploreViewProps {
  items: SpeciesIndexItem[];
  groups: SpeciesGroupMeta[];
  initialGroup: string;
  initialQuery: string;
  onSelectSpecies: (slug: string) => void;
}

const PAGE_SIZE = 12;

export function ExploreView({
  items,
  groups,
  initialGroup,
  initialQuery,
  onSelectSpecies,
}: ExploreViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [groupSlug, setGroupSlug] = useState(initialGroup || 'all');
  const [sortBy, setSortBy] = useState<'featured' | 'az' | 'za'>('featured');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list =
      groupSlug === 'all' ? items : items.filter(item => item.groups.includes(groupSlug));
    if (query.trim()) {
      list = scoreSpeciesSearch(list, query);
    } else if (sortBy === 'featured') {
      list = [...list].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (Boolean(a.heroImage) !== Boolean(b.heroImage)) return a.heroImage ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [items, groupSlug, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <section className="mx-auto max-w-[1160px] px-6 py-12 lg:py-16">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
            Botanical Directory
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-ink">
            Explore Plantipedia
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-muted">
            Search and filter across flowering plants, fruit trees, herbs, succulents, palms, and
            indoor flora. Select any species to read its botanical profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" />
            <input
              type="search"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, Latin, or alias…"
              className="w-64 rounded-lg border border-rule bg-card py-2.5 pl-10 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-leaf focus:outline-none"
            />
          </div>
          <select
            value={sortBy}
            onChange={e => {
              setSortBy(e.target.value as 'featured' | 'az' | 'za');
              setPage(1);
            }}
            aria-label="Sort species"
            className="rounded-lg border border-rule bg-card px-3 py-2.5 text-xs font-semibold text-ink focus:border-leaf focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-surface p-1.5">
        <button
          type="button"
          onClick={() => {
            setGroupSlug('all');
            setPage(1);
          }}
          className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            groupSlug === 'all'
              ? 'bg-card text-ink shadow-xs'
              : 'text-ink-muted hover:text-ink'
          }`}
        >
          All Plants
          <span className="ml-1.5 font-mono text-[11px] tabular-nums text-ink-subtle">
            {items.length}
          </span>
        </button>
        {groups.map(group => (
          <button
            key={group.slug}
            type="button"
            onClick={() => {
              setGroupSlug(group.slug);
              setPage(1);
            }}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              groupSlug === group.slug
                ? 'bg-card text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {group.label}
            <span className="ml-1.5 font-mono text-[11px] tabular-nums text-ink-subtle">
              {group.count}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="mt-10 rounded-xl border border-rule bg-card p-12 text-center">
          <p className="font-serif text-2xl text-ink">No plants matched your search</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroupSlug('all');
              setPage(1);
            }}
            className="mt-4 text-sm font-semibold text-leaf underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(item => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onSelectSpecies(item.slug)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-rule bg-card text-left transition-all hover:border-leaf/50 hover:shadow-sm"
            >
              <BotanicalCover
                name={item.name}
                sci={item.sci}
                category={item.cat}
                heroImage={item.heroImage}
                accent={item.accent}
                surface={item.surface}
                className="aspect-[4/3] w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-xl font-medium text-ink group-hover:text-leaf transition-colors">
                      {item.name}
                    </h2>
                    <span className="text-[11px] text-ink-subtle shrink-0">
                      {item.cat}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs italic text-ink-subtle">{item.sci}</p>
                  <p className="mt-2.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-4 text-xs font-semibold text-leaf">
                  Open profile →
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-subtle">
        <p className="tabular-nums">
          Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
          {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} species
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => {
              setPage(p => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-lg border border-rule bg-card px-3.5 py-2 font-semibold text-ink hover:bg-surface disabled:opacity-40"
          >
            Previous
          </button>
          <span className="font-mono tabular-nums px-2 text-ink">
            {currentPage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => {
              setPage(p => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-lg border border-rule bg-card px-3.5 py-2 font-semibold text-ink hover:bg-surface disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
