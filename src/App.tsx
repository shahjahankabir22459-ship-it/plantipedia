import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  CatalogManifest,
  SpeciesIndexItem,
  fetchAllIndexItems,
  fetchManifest,
  scoreSpeciesSearch,
} from './lib/speciesStore';
import { BotanicalCover } from './components/BotanicalCover';
import { ExploreView } from './components/ExploreView';
import { SpeciesTemplatePage } from './components/SpeciesTemplatePage';
import { ArrowRight, ArrowUpRight, Leaf, Moon, Search, Sun } from 'lucide-react';

type View =
  | { mode: 'home' }
  | { mode: 'explore'; group: string; query: string }
  | { mode: 'species'; slug: string };

const THEME_STORAGE_KEY = 'plantipedia_theme';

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

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function SuggestionThumb({
  src,
  alt,
  accent,
  surface,
}: {
  src?: string | null;
  alt: string;
  accent: string;
  surface: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rule/60"
        style={{ backgroundColor: surface, color: accent }}
        aria-hidden="true"
      >
        <Leaf className="h-4 w-4" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-10 w-10 shrink-0 rounded-lg border border-rule/60 bg-surface object-cover"
    />
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [manifest, setManifest] = useState<CatalogManifest | null>(null);
  const [items, setItems] = useState<SpeciesIndexItem[]>([]);
  const [view, setView] = useState<View>({ mode: 'home' });
  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const searchRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!searchFocused) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchFocused]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem(THEME_STORAGE_KEY)) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    let active = true;
    fetchManifest()
      .then(async m => {
        const all = await fetchAllIndexItems(m);
        if (!active) return;
        setManifest(m);
        setItems(all);
      })
      .catch(err => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Unable to load Plantipedia catalog.');
      });
    return () => {
      active = false;
    };
  }, []);

  const suggestions = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return scoreSpeciesSearch(items, heroQuery).slice(0, 12);
  }, [items, heroQuery]);

  const featuredItems = useMemo(() => {
    if (!manifest) return [];
    return manifest.featuredSlugs
      .map(slug => items.find(item => item.slug === slug))
      .filter((x): x is SpeciesIndexItem => Boolean(x));
  }, [manifest, items]);

  const goHome = () => {
    setView({ mode: 'home' });
    document.title = 'Plantipedia — Living Botanical Encyclopedia';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExplore = (group = 'all', query = '') => {
    setView({ mode: 'explore', group, query });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSpecies = (slug: string) => {
    setSearchFocused(false);
    setView({ mode: 'species', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (view.mode !== 'home') {
      setView({ mode: 'home' });
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!heroQuery.trim()) {
      openExplore('all', '');
      return;
    }
    const top = suggestions[0];
    if (top) openSpecies(top.slug);
    else openExplore('all', heroQuery);
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-rule bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-6">
          <button
            type="button"
            onClick={goHome}
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            Plantipedia
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
          >
            <button
              type="button"
              onClick={() => openExplore('all', '')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-leaf ${
                view.mode === 'explore' ? 'text-leaf font-semibold' : ''
              }`}
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('categories')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-leaf"
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('ecosystem')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-leaf"
            >
              Ecosystem
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-leaf"
            >
              About
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light green theme' : 'Switch to dark green theme'}
              title={theme === 'dark' ? 'Light Green Mode' : 'Dark Green Mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:border-leaf hover:text-leaf"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => openExplore('all', '')}
              className="whitespace-nowrap shrink-0 rounded-lg bg-leaf px-4 py-2 text-xs font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright"
            >
              Browse Flora
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {loadError && (
          <div className="mx-auto max-w-[1160px] px-6 py-16 text-center">
            <p className="text-sm text-hibiscus font-medium">{loadError}</p>
          </div>
        )}

        {view.mode === 'home' && !loadError && (
          <>
            {/* Centered Vivid Conservatory Hero */}
            <section className="relative z-20 bg-canopy text-[#e8f5e9]">
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  src="./src/assets/images/vivid_hero_canopy_1798024039132.jpg"
                  alt="Sunlit botanical conservatory filled with emerald palms, hibiscus blossoms, and marigolds"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-50 dark:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-canopy/65 via-canopy/70 to-canopy-deep/95" />
              </div>

              <div className="relative mx-auto flex max-w-[1160px] flex-col items-center px-6 py-24 text-center lg:py-32">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a5ff9b]">
                  Living Botanical Encyclopedia
                </p>
                <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.6rem,5.4vw,4.7rem)] font-medium leading-[1.04] tracking-tight text-[#f0fbf1]">
                  Every plant on Earth, one clear profile at a time
                </h1>
                <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#d0e6d5]">
                  Fast taxonomic facts and vivid botanical introductions here—then branch out to
                  our sister websites for care routines, propagation, herbal research, and
                  evolutionary origins.
                </p>

                {/* Centered Live Search */}
                <form
                  ref={searchRef}
                  onSubmit={handleHeroSearch}
                  className="relative z-30 mt-9 w-full max-w-xl text-left"
                >
                  <div className="flex items-center overflow-hidden rounded-xl border border-rule bg-card p-1.5 shadow-lg">
                    <Search className="ml-3 h-4.5 w-4.5 shrink-0 text-ink-subtle" />
                    <input
                      type="search"
                      value={heroQuery}
                      onFocus={() => setSearchFocused(true)}
                      onChange={e => {
                        setHeroQuery(e.target.value);
                        setSearchFocused(true);
                      }}
                      placeholder="Search mango, hibiscus, lotus, aam, joba…"
                      aria-autocomplete="list"
                      aria-expanded={searchFocused && suggestions.length > 0}
                      className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="whitespace-nowrap shrink-0 rounded-lg bg-leaf px-5 py-2.5 text-xs font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright"
                    >
                      Search
                    </button>
                  </div>

                  {searchFocused && suggestions.length > 0 && (
                    <div
                      role="listbox"
                      aria-label="Plant suggestions"
                      className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(360px,55vh)] overflow-y-auto overscroll-contain rounded-xl border border-rule bg-card text-ink shadow-xl"
                    >
                      {suggestions.map(item => (
                        <button
                          key={item.slug}
                          type="button"
                          role="option"
                          onClick={() => openSpecies(item.slug)}
                          className="flex w-full items-center justify-between gap-4 border-b border-rule/70 px-3.5 py-2.5 text-left last:border-b-0 hover:bg-surface focus:bg-surface focus:outline-none transition-colors"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <SuggestionThumb
                              src={item.heroImage}
                              alt={item.name}
                              accent={item.accent}
                              surface={item.surface}
                            />
                            <div className="min-w-0">
                              <p className="truncate font-serif text-sm font-medium text-ink">
                                {item.name}
                              </p>
                              <p className="truncate text-xs italic text-ink-subtle">{item.sci}</p>
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold shrink-0 text-leaf">
                            {item.cat}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </form>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#cde4d2]">
                  <span>Popular:</span>
                  {['mango', 'hibiscus', 'lotus', 'marigold', 'ixora', 'sunflower'].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => openSpecies(s)}
                      className="capitalize underline decoration-[#a5ff9b]/50 underline-offset-4 hover:text-[#a5ff9b] hover:decoration-[#a5ff9b] transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Concise Public Stats Strip */}
            <section className="border-b border-rule bg-surface">
              <div className="mx-auto grid max-w-[1160px] gap-6 px-6 py-7 text-center sm:grid-cols-3">
                <div>
                  <p className="font-serif text-3xl font-medium tabular-nums text-leaf">
                    {items.length || '—'}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">Documented plant profiles</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium tabular-nums text-ink">
                    {manifest?.groups.length || '6'}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">Botanical plant collections</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium tabular-nums text-saffron">
                    {ECOSYSTEM_WINGS.length}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">Connected ecosystem websites</p>
                </div>
              </div>
            </section>

            {/* Featured Living Monographs */}
            <section className="mx-auto max-w-[1160px] px-6 py-16 lg:py-20">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    Featured Species
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink lg:text-4xl">
                    Vivid botanical highlights
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openExplore('all', '')}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-leaf hover:underline transition-colors"
                >
                  Explore all {items.length} species
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredItems.map(item => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => openSpecies(item.slug)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-rule bg-card text-left transition-all hover:border-leaf/60 hover:shadow-md"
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
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-leaf">
                          {item.cat}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink group-hover:text-leaf transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-xs italic text-ink-subtle">{item.sci}</p>
                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                          {item.summary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-leaf">
                        Read overview →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 6 Botanical Categories */}
            <section id="categories" className="scroll-mt-20 border-t border-rule bg-surface py-16 lg:py-20">
              <div className="mx-auto max-w-[1160px] px-6">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    Browse by Form
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink lg:text-4xl">
                    Six botanical collections
                  </h2>
                </div>

                <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {manifest?.groups.map(group => (
                    <button
                      key={group.slug}
                      type="button"
                      onClick={() => openExplore(group.slug, '')}
                      className="group flex flex-col justify-between rounded-2xl border border-rule bg-card p-6 text-left transition-all hover:border-leaf/60 hover:shadow-md"
                      style={{
                        backgroundImage: `linear-gradient(140deg, ${group.accent}1a 0%, transparent 65%)`,
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl font-medium text-ink group-hover:text-leaf transition-colors">
                          {group.label}
                        </h3>
                        <span className="font-mono text-sm font-semibold tabular-nums text-leaf">
                          {group.count}
                        </span>
                      </div>
                      <p className="mt-4 text-xs font-semibold text-leaf">Browse collection →</p>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* The Ecosystem Gateways */}
            <section id="ecosystem" className="scroll-mt-20 border-t border-rule py-16 lg:py-20">
              <div className="mx-auto max-w-[1160px] px-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                    Our Ecosystem
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink lg:text-4xl">
                    One home, specialized sister websites
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                    Rather than crowding one page with every guide, Plantipedia gives you clean
                    botanical identity first—and leads you to dedicated companion sites whenever you
                    want hands-on care, propagation, herbal research, or evolutionary history.
                  </p>
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {ECOSYSTEM_WINGS.map(wing => (
                    <div
                      key={wing.name}
                      className="flex flex-col justify-between rounded-2xl border border-rule bg-card p-6 transition-colors hover:border-leaf/50"
                      style={{
                        backgroundImage: `linear-gradient(155deg, ${wing.accent}18 0%, transparent 65%)`,
                      }}
                    >
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf">
                          {wing.status}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl font-medium text-ink">
                          {wing.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                          {wing.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-rule">
                        {wing.href ? (
                          <a
                            href={wing.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf hover:underline"
                          >
                            Visit {wing.name}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs font-medium text-ink-subtle">
                            In development
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Concise About Mission */}
            <section id="about" className="scroll-mt-20 border-t border-rule bg-surface py-16 lg:py-20">
              <div className="mx-auto max-w-2xl px-6 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                  About Plantipedia
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
                  Built to grow across all of plant life
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted">
                  Plantipedia is an expanding botanical reference designed to make naming,
                  understanding, and appreciating plants effortless—starting with beloved garden
                  and tropical species and steadily expanding into flora worldwide.
                </p>
                <button
                  type="button"
                  onClick={() => openExplore('all', '')}
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-leaf px-5 py-2.5 text-xs font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright"
                >
                  Explore the Directory
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          </>
        )}

        {view.mode === 'explore' && (
          <ExploreView
            items={items}
            groups={manifest?.groups || []}
            initialGroup={view.group}
            initialQuery={view.query}
            onSelectSpecies={openSpecies}
          />
        )}

        {view.mode === 'species' && (
          <SpeciesTemplatePage
            slug={view.slug}
            allItems={items}
            onBack={() => openExplore('all', '')}
            onSelectSlug={openSpecies}
          />
        )}
      </main>

      <footer className="border-t border-rule bg-canopy text-[#cde4d2]">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-5 px-6 py-10 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-serif text-base font-medium text-[#f0fbf1]">Plantipedia</span>
            <span className="mx-2 text-[#a5ff9b]/50" aria-hidden="true">·</span>
            <span>Living botanical encyclopedia</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => openExplore('all', '')}
              className="hover:text-[#a5ff9b] transition-colors"
            >
              Explore
            </button>
            <a
              href="https://shahjahankabir22459-ship-it.github.io/my-garden/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#a5ff9b] transition-colors"
            >
              My Garden
            </a>
            <a
              href="https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#a5ff9b] transition-colors"
            >
              Origins
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
