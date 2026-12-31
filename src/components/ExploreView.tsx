import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  CategoryMeta,
  PlantIndexItem,
  getPlantRoute,
  scoreSpeciesSearch,
  setPageMeta,
} from '../lib/speciesStore';
import { BotanicalCover } from './BotanicalCover';
import { CategoryListbox, CategoryOption } from './CategoryListbox';

interface ExploreViewProps {
  items: PlantIndexItem[];
  groups: CategoryMeta[];
  loading?: boolean;
}

const PAGE_SIZE = 12;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function buildPageItems(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);

  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < total - 1) pages.push('ellipsis');

  pages.push(total);
  return pages;
}

export function ExploreView({ items, groups, loading = false }: ExploreViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  // Support both ?category= and legacy ?group= seamlessly
  const categorySlug = searchParams.get('category') || searchParams.get('group') || 'all';
  const query = searchParams.get('q') || '';
  const activeLetter = (searchParams.get('letter') || '').toUpperCase();
  const rawPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const requestedPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

  const [sortBy, setSortBy] = useState<'featured' | 'az' | 'za'>('featured');
  const [announcement, setAnnouncement] = useState('');
  const gridTopRef = useRef<HTMLDivElement>(null);

  const activeGroup = useMemo(
    () => (categorySlug === 'all' ? null : groups.find(g => g.slug === categorySlug) || null),
    [categorySlug, groups],
  );

  // Sync URL cleanly while keeping ?category= and ?page= explicit
  const updateParams = (updates: {
    category?: string;
    q?: string;
    letter?: string;
    page?: number;
  }) => {
    const nextCategory = updates.category ?? categorySlug;
    const nextQuery = updates.q ?? query;
    const nextLetter = updates.letter ?? activeLetter;
    const nextPage = updates.page ?? 1;

    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== 'all') params.set('category', nextCategory);
    if (nextQuery.trim()) params.set('q', nextQuery);
    if (nextLetter) params.set('letter', nextLetter);
    if (nextPage > 1) params.set('page', String(nextPage));

    setSearchParams(params, { replace: false });
  };

  // Pre-filter by query so category option counts accurately reflect available matches
  const queryMatched = useMemo(() => {
    if (!query.trim()) return items;
    return scoreSpeciesSearch(items, query);
  }, [items, query]);

  const categoryOptions: CategoryOption[] = useMemo(() => {
    const base: CategoryOption = {
      slug: 'all',
      label: 'All plants',
      count: queryMatched.length,
    };
    const rest = groups.map(g => ({
      slug: g.slug,
      label: g.label,
      count: queryMatched.filter(item => item.groups.includes(g.slug)).length,
    }));
    return [base, ...rest];
  }, [groups, queryMatched]);

  // Filter by category (before A-Z letter filter so A-Z shows real availability in current selection)
  const categoryMatched = useMemo(() => {
    if (categorySlug === 'all') return queryMatched;
    return queryMatched.filter(item => item.groups.includes(categorySlug));
  }, [queryMatched, categorySlug]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const item of categoryMatched) {
      const ch = item.title.trim().charAt(0).toUpperCase();
      if (ch >= 'A' && ch <= 'Z') set.add(ch);
    }
    return set;
  }, [categoryMatched]);

  const filtered = useMemo(() => {
    let list = categoryMatched;
    if (activeLetter) {
      list = list.filter(item => item.title.trim().charAt(0).toUpperCase() === activeLetter);
    }
    if (query.trim()) return list;
    if (sortBy === 'featured') {
      return [...list].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (Boolean(a.image) !== Boolean(b.image)) return a.image ? -1 : 1;
        return a.title.localeCompare(b.title);
      });
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => b.title.localeCompare(a.title));
  }, [categoryMatched, activeLetter, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(requestedPage, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const rangeStart = filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);
  const pageItems = useMemo(() => buildPageItems(currentPage, totalPages), [currentPage, totalPages]);

  useEffect(() => {
    if (activeGroup) {
      setPageMeta(
        `${activeGroup.label} — Explore Plantipedia`,
        `Browse ${activeGroup.count} ${activeGroup.label.toLowerCase()} profiles on Plantipedia with botanical summaries, scientific names, and quick facts.`,
      );
    } else if (query.trim()) {
      setPageMeta(
        `Search "${query.trim()}" — Explore Plantipedia`,
        `Search results for "${query.trim()}" across ${items.length || 107} plant profiles on Plantipedia.`,
      );
    } else {
      setPageMeta(
        'Explore Plantipedia — Botanical Directory',
        `Search and filter across ${items.length || 107} flowering plants, fruit trees, herbs, succulents, palms, and indoor flora on Plantipedia.`,
      );
    }
  }, [activeGroup, query, items.length]);

  const handleCategoryChange = (slug: string) => {
    const opt = categoryOptions.find(o => o.slug === slug);
    if (opt) setAnnouncement(`Category changed to ${opt.label}, ${opt.count} species.`);
    updateParams({ category: slug, letter: '', page: 1 });
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    updateParams({ page: clamped });
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="mx-auto max-w-[1160px] px-6 py-12 lg:py-16">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Heading */}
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

      {/* Glass Search + Category Listbox */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="glass-surface focus-glow flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-rule/80 px-3 py-1 transition-shadow">
          <Search className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={e => updateParams({ q: e.target.value, page: 1 })}
            placeholder="Search name, Latin, or alias…"
            aria-label="Search plants"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParams({ q: '', page: 1 })}
              aria-label="Clear search"
              className="btn-icon btn-sm"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <CategoryListbox
          options={categoryOptions}
          value={categorySlug}
          onChange={handleCategoryChange}
        />
      </div>

      {/* A–Z Index */}
      <nav aria-label="Filter plants alphabetically" className="mt-6">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => updateParams({ letter: '', page: 1 })}
            aria-pressed={!activeLetter}
            className={`inline-flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors ${
              !activeLetter
                ? 'bg-leaf text-leaf-ink'
                : 'border border-rule bg-card text-ink-muted hover:border-leaf hover:text-leaf'
            }`}
          >
            All
          </button>
          {ALPHABET.map(letter => {
            const hasItems = availableLetters.has(letter);
            const isActive = activeLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                disabled={!hasItems}
                aria-disabled={!hasItems}
                aria-pressed={isActive}
                onClick={() => updateParams({ letter: isActive ? '' : letter, page: 1 })}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-leaf text-leaf-ink'
                    : hasItems
                      ? 'border border-rule bg-card text-ink hover:border-leaf hover:text-leaf'
                      : 'cursor-not-allowed border border-rule/40 bg-surface/40 text-ink-subtle/40'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Result Count + Native Sort Control */}
      <div
        ref={gridTopRef}
        className="mt-7 flex scroll-mt-24 flex-wrap items-center justify-between gap-3 border-b border-rule pb-4"
      >
        <p className="text-sm font-medium tabular-nums text-ink-muted" aria-live="polite">
          Showing {rangeStart}–{rangeEnd} of {filtered.length} species
        </p>
        <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink-subtle">
          <span>Sort</span>
          <select
            value={sortBy}
            onChange={e => {
              setSortBy(e.target.value as 'featured' | 'az' | 'za');
              updateParams({ page: 1 });
            }}
            aria-label="Sort species"
            className="glass-surface focus-glow rounded-xl border border-rule/80 px-3.5 py-2 text-xs font-semibold text-ink focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select>
        </label>
      </div>

      {/* Grid (4 wide / 2 tablet / 1 phone) */}
      {loading && items.length === 0 ? (
        <div
          aria-busy="true"
          aria-label="Loading plants"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="plant-card overflow-hidden">
              <div className="aspect-[4/3] w-full animate-pulse bg-surface" />
              <div className="space-y-2.5 p-4">
                <div className="h-4 w-24 animate-pulse rounded-full bg-surface" />
                <div className="h-5 w-3/4 animate-pulse rounded-md bg-surface" />
                <div className="h-3.5 w-1/2 animate-pulse rounded-md bg-surface" />
              </div>
            </div>
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="plant-card mt-8 p-12 text-center">
          <p className="font-serif text-2xl text-ink">No plants matched your search</p>
          <p className="mt-2 text-sm text-ink-muted">
            Try a different spelling, clear the letter filter, or switch back to all plants.
          </p>
          <button
            type="button"
            onClick={() => updateParams({ category: 'all', q: '', letter: '', page: 1 })}
            className="btn-glass btn-sm btn-pill mt-5"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map(item => (
            <Link
              key={item.slug}
              to={getPlantRoute(item)}
              className="plant-card plant-card-interactive group flex flex-col overflow-hidden text-left"
            >
              <BotanicalCover
                name={item.title}
                sci={item.sci}
                category={item.category}
                heroImage={item.image}
                accent={item.accent}
                surface={item.surface}
                className="aspect-[4/3] w-full"
              />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="inline-flex rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[10.5px] font-semibold text-leaf">
                    {item.category}
                  </span>
                  <h2 className="mt-2.5 font-serif text-lg font-medium leading-snug text-ink group-hover:text-leaf transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs italic text-ink-subtle line-clamp-1">{item.sci}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                  <span>Open profile</span>
                  <ArrowRight className="card-arrow h-3.5 w-3.5" aria-hidden="true" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-rule pt-8"
        >
          {/* Phone compact layout: Prev · 2 of 4 · Next */}
          <div className="flex w-full items-center justify-between gap-3 sm:hidden">
            <button
              type="button"
              disabled={currentPage <= 1}
              aria-label="Previous page"
              onClick={() => handlePageChange(currentPage - 1)}
              className="btn-glass btn-sm btn-pill"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>
            <span aria-hidden="true" className="text-ink-subtle">·</span>
            <span
              aria-live="polite"
              className="font-mono text-xs font-semibold tabular-nums text-ink"
            >
              {currentPage} of {totalPages}
            </span>
            <span aria-hidden="true" className="text-ink-subtle">·</span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              onClick={() => handlePageChange(currentPage + 1)}
              className="btn-glass btn-sm btn-pill"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Tablet/Desktop numbered glass pills */}
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              disabled={currentPage <= 1}
              aria-label="Previous page"
              onClick={() => handlePageChange(currentPage - 1)}
              className="btn-glass btn-sm btn-pill"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>

            {pageItems.map((entry, idx) =>
              entry === 'ellipsis' ? (
                <span
                  key={`ellipsis-${idx}`}
                  aria-hidden="true"
                  className="px-1.5 font-mono text-sm text-ink-subtle"
                >
                  …
                </span>
              ) : (
                <button
                  key={entry}
                  type="button"
                  aria-label={`Page ${entry}`}
                  aria-current={entry === currentPage ? 'page' : undefined}
                  onClick={() => handlePageChange(entry)}
                  className={`pagination-pill tabular-nums ${
                    entry === currentPage ? 'pagination-pill-active' : ''
                  }`}
                >
                  {entry}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              onClick={() => handlePageChange(currentPage + 1)}
              className="btn-glass btn-sm btn-pill"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </section>
  );
}
