import { FormEvent, RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Search, X } from 'lucide-react';
import { PlantIndexItem, getPlantRoute, scoreSpeciesSearch } from '../lib/speciesStore';
import { SuggestionThumb } from './SuggestionThumb';

interface SearchModalProps {
  open: boolean;
  items: PlantIndexItem[];
  popularSlugs: string[];
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SearchModal({
  open,
  items,
  popularSlugs,
  returnFocusRef,
  onClose,
}: SearchModalProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const popularItems = useMemo(
    () =>
      popularSlugs
        .map(slug => items.find(i => i.slug === slug))
        .filter((x): x is PlantIndexItem => Boolean(x)),
    [items, popularSlugs],
  );

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    return scoreSpeciesSearch(items, trimmed).slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter(el => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      onClose();
      navigate('/explore');
      return;
    }
    if (results[0]) {
      onClose();
      navigate(getPlantRoute(results[0]));
    } else {
      onClose();
      navigate(`/explore?q=${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#04150d]/55 px-4 pt-[8vh] backdrop-blur-sm sm:pt-[12vh]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search Plantipedia"
        onClick={e => e.stopPropagation()}
        className="glass-surface w-full max-w-xl overflow-hidden rounded-2xl border border-rule/80 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-rule/70 px-5 py-3.5">
          <h2 className="font-serif text-lg font-medium text-ink">Search plants</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="btn-icon btn-sm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 pb-3">
          <div className="focus-glow flex items-center gap-2 rounded-xl border border-rule bg-card px-3 py-1.5 shadow-xs transition-shadow">
            <Search className="h-4 w-4 shrink-0 text-ink-subtle" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search mango, hibiscus, lotus, aam, joba…"
              aria-label="Search plant name, scientific name, or synonym"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
            />
            <button type="submit" className="btn-primary btn-sm btn-pill shrink-0">
              Search
            </button>
          </div>
        </form>

        {/* Popular-term chips */}
        {!query.trim() && (
          <div className="px-4 pb-5">
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Popular searches
            </p>
            <div className="flex flex-wrap gap-2">
              {popularItems.map(item => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setQuery(item.title)}
                  className="btn-glass btn-sm btn-pill"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Live results */}
        {query.trim() && (
          <div className="max-h-[min(360px,52vh)] overflow-y-auto overscroll-contain border-t border-rule/70">
            {results.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="font-serif text-lg font-medium text-ink">
                  No plants found for “{query.trim()}”
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  Try another common name, scientific name, or local alias.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="btn-glass btn-sm btn-pill mt-4"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <ul role="listbox" aria-label="Plant search results">
                {results.map(item => (
                  <li key={item.slug} role="none" className="border-b border-rule/60 last:border-b-0">
                    <Link
                      to={getPlantRoute(item)}
                      role="option"
                      aria-selected={false}
                      onClick={onClose}
                      className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left transition-colors hover:bg-surface/80 focus-visible:bg-surface/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-leaf"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <SuggestionThumb
                          src={item.image}
                          accent={item.accent}
                          surface={item.surface}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-serif text-sm font-medium text-ink">
                            {item.title}
                          </p>
                          <p className="truncate text-xs italic text-ink-subtle">{item.sci}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-semibold text-leaf">
                        {item.category}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
