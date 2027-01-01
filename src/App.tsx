import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router';
import {
  CategoryMeta,
  EcosystemWing,
  PlantIndexItem,
  fetchCategories,
  fetchEcosystemWings,
  fetchPlantIndex,
  getPlantRoute,
  resolvePublicAssetUrl,
  scoreSpeciesSearch,
  setPageMeta,
} from './lib/speciesStore';
import { BotanicalCover } from './components/BotanicalCover';
import { CountUpStat } from './components/CountUpStat';
import { ExploreView } from './components/ExploreView';
import { LeafMark } from './components/LeafMark';
import { SearchModal } from './components/SearchModal';
import { SpeciesTemplatePage } from './components/SpeciesTemplatePage';
import { SuggestionThumb } from './components/SuggestionThumb';
import { ArrowRight, ArrowUp, ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';

const THEME_STORAGE_KEY = 'plantipedia_theme';
const POPULAR_SLUGS = ['mango', 'hibiscus', 'lotus', 'marigold', 'ixora', 'sunflower'];
const HOME_TITLE = 'Plantipedia — Living Botanical Encyclopedia';
const HOME_DESCRIPTION =
  'Explore flowering plants, fruit trees, herbs, succulents, and indoor flora on Plantipedia—connected to dedicated garden, origins, and botanical companion guides.';

const NAV_ITEMS = [
  { key: 'explore', label: 'Explore', to: '/explore' },
  { key: 'categories', label: 'Categories', to: '/#categories' },
  { key: 'ecosystem', label: 'Ecosystem', to: '/#ecosystem' },
  { key: 'about', label: 'About', to: '/#about' },
] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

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

function NotFoundView() {
  useEffect(() => {
    setPageMeta(
      'Page Not Found | Plantipedia',
      'The page you requested could not be found on Plantipedia. Return home or explore the plant directory.',
    );
  }, []);

  return (
    <section className="mx-auto max-w-[1160px] px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">404</p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
        We couldn’t find that page in Plantipedia. It may have moved, or the address may be
        mistyped.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-primary btn-md btn-pill">
          Back to Home
        </Link>
        <Link to="/explore" className="btn-glass btn-md btn-pill">
          Explore Directory
        </Link>
      </div>
    </section>
  );
}

function HomeView({
  items,
  categories,
  ecosystem,
}: {
  items: PlantIndexItem[];
  categories: CategoryMeta[];
  ecosystem: EcosystemWing[];
}) {
  const navigate = useNavigate();
  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setPageMeta(HOME_TITLE, HOME_DESCRIPTION);
  }, []);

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

  const suggestions = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return scoreSpeciesSearch(items, heroQuery).slice(0, 12);
  }, [items, heroQuery]);

  const featuredItems = useMemo(() => {
    const order = [
      'mango',
      'hibiscus',
      'lotus',
      'marigold',
      'ixora',
      'rose',
      'bougainvillea',
      'crown-of-thorns',
      'allamanda',
    ];
    const ordered = order
      .map(slug => items.find(item => item.slug === slug))
      .filter((x): x is PlantIndexItem => Boolean(x));
    return ordered.length > 0 ? ordered : items.filter(i => i.featured).slice(0, 9);
  }, [items]);

  const popularItems = useMemo(() => {
    return POPULAR_SLUGS
      .map(slug => items.find(i => i.slug === slug))
      .filter((x): x is PlantIndexItem => Boolean(x));
  }, [items]);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!heroQuery.trim()) {
      navigate('/explore');
      return;
    }
    const top = suggestions[0];
    if (top) {
      setSearchFocused(false);
      navigate(getPlantRoute(top));
    } else {
      navigate(`/explore?q=${encodeURIComponent(heroQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Centered Vivid Conservatory Hero */}
      <section className="relative z-20 -mt-20 bg-canopy pt-20 text-[#e8f5e9]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={resolvePublicAssetUrl('src/assets/images/vivid_hero_canopy_1798024039132.jpg') || ''}
            alt="Sunlit botanical conservatory filled with emerald palms, hibiscus blossoms, and marigolds"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-50 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-canopy/65 via-canopy/70 to-canopy-deep/95" />
        </div>

        <div className="relative mx-auto flex max-w-[1160px] flex-col items-center px-6 py-24 text-center lg:py-32">
          <p className="hero-kicker text-xs font-semibold uppercase tracking-[0.18em] text-[#a5ff9b]">
            Living Botanical Encyclopedia
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.5rem,5.4vw,4.7rem)] font-medium leading-[1.04] tracking-tight text-[#f0fbf1]">
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '60ms' }}>
                Every
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '120ms' }}>
                plant
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '180ms' }}>
                on
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '230ms' }}>
                Earth,
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '300ms' }}>
                one
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '350ms' }}>
                clear
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '400ms' }}>
                profile
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '450ms' }}>
                at
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '490ms' }}>
                a
              </span>
            </span>{' '}
            <span className="hero-word-mask">
              <span className="hero-word" style={{ ['--hero-delay' as string]: '530ms' }}>
                time
              </span>
            </span>
          </h1>
          <p
            className="hero-rise mt-5 max-w-xl text-base leading-[1.7] text-[#d0e6d5]"
            style={{ ['--hero-delay' as string]: '360ms' }}
          >
            Fast taxonomic facts and vivid botanical introductions here—then branch out to our
            sister websites for care routines, propagation, herbal research, and evolutionary
            origins.
          </p>

          {/* Centered Live Search */}
          <form
            ref={searchRef}
            onSubmit={handleHeroSearch}
            className="hero-rise relative z-30 mt-9 w-full max-w-xl text-left"
            style={{ ['--hero-delay' as string]: '470ms' }}
          >
            <div className="flex items-center overflow-hidden rounded-2xl border border-rule bg-card p-1.5 shadow-lg transition-shadow focus-within:border-[#a5ff9b] focus-within:ring-2 focus-within:ring-[#a5ff9b]">
              <Search className="ml-3 h-4.5 w-4.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              <input
                type="search"
                value={heroQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={e => {
                  setHeroQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search mango, hibiscus, lotus, aam, joba…"
                aria-label="Search plants"
                aria-autocomplete="list"
                aria-controls={searchFocused && suggestions.length > 0 ? 'hero-search-suggestions' : undefined}
                aria-expanded={searchFocused && suggestions.length > 0}
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <button type="submit" className="btn-primary btn-md btn-pill">
                Search
              </button>
            </div>

            {searchFocused && suggestions.length > 0 && (
              <div
                id="hero-search-suggestions"
                role="listbox"
                aria-label="Plant suggestions"
                className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(360px,55vh)] overflow-y-auto overscroll-contain rounded-xl border border-rule bg-card text-ink shadow-xl"
              >
                {suggestions.map(item => (
                  <Link
                    key={item.slug}
                    to={getPlantRoute(item)}
                    role="option"
                    aria-selected={false}
                    onClick={() => setSearchFocused(false)}
                    className="flex w-full items-center justify-between gap-4 border-b border-rule/70 px-3.5 py-2.5 text-left last:border-b-0 hover:bg-surface focus-visible:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-leaf transition-colors"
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
                    <span className="text-[11px] font-semibold shrink-0 text-leaf">
                      {item.category}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </form>

          {/* Hero popular-term glass capsules with gloss, hover lift and focus ring */}
          <div
            className="hero-rise relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#cde4d2]"
            style={{ ['--hero-delay' as string]: '560ms' }}
          >
            <span className="mr-0.5 font-medium">Popular:</span>
            {popularItems.map(item => (
              <Link key={item.slug} to={getPlantRoute(item)} className="hero-chip">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Concise Public Stats Strip */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto grid max-w-[1160px] gap-6 px-6 py-7 text-center sm:grid-cols-3">
          <div>
            <CountUpStat
              value={items.length}
              durationMs={1400}
              className="font-serif text-3xl font-medium text-leaf"
            />
            <p className="mt-1 text-xs text-ink-muted">Documented plant profiles</p>
          </div>
          <div>
            <CountUpStat
              value={categories.length}
              durationMs={1250}
              className="font-serif text-3xl font-medium text-ink"
            />
            <p className="mt-1 text-xs text-ink-muted">Botanical plant collections</p>
          </div>
          <div>
            <CountUpStat
              value={ecosystem.length}
              durationMs={1250}
              className="font-serif text-3xl font-medium text-saffron"
            />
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
          <Link to="/explore" className="btn-glass btn-sm btn-pill self-start sm:self-auto">
            Explore all {items.length} species
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map(item => (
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
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="inline-flex rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[10.5px] font-semibold text-leaf">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink group-hover:text-leaf transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs italic text-ink-subtle">{item.sci}</p>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                  <span>Read overview</span>
                  <ArrowRight className="card-arrow h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Botanical Categories */}
      <section id="categories" className="scroll-mt-24 border-t border-rule bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
              Browse by Form
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink lg:text-4xl">
              Six botanical collections
            </h2>
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(group => (
              <Link
                key={group.slug}
                to={`/explore?category=${encodeURIComponent(group.slug)}`}
                className="plant-card plant-card-interactive group flex flex-col justify-between p-6 text-left"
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
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                  <span>Browse collection</span>
                  <ArrowRight className="card-arrow h-3.5 w-3.5" aria-hidden="true" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Ecosystem Gateways */}
      <section id="ecosystem" className="scroll-mt-24 border-t border-rule py-16 lg:py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
              Our Ecosystem
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink lg:text-4xl">
              One home, specialized sister websites
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              Rather than crowding one page with every guide, Plantipedia gives you clean botanical
              identity first—and leads you to dedicated companion sites whenever you want hands-on
              care, propagation, herbal research, or evolutionary history.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystem.map(wing => (
              <div
                key={wing.name}
                className="plant-card flex flex-col justify-between p-6"
                style={{
                  backgroundImage: `linear-gradient(155deg, ${wing.accent}18 0%, transparent 65%)`,
                }}
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf">
                    {wing.status}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-ink">{wing.name}</h3>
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
                      className="btn-glass btn-sm btn-pill"
                    >
                      Visit {wing.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-ink-subtle">In development</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Concise About Mission */}
      <section id="about" className="scroll-mt-24 border-t border-rule bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-2xl px-6">
          <div className="plant-card p-8 text-center sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
              About Plantipedia
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Built to grow across all of plant life
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-ink-muted">
              Plantipedia is an expanding botanical reference designed to make naming, understanding,
              and appreciating plants effortless—starting with beloved garden and tropical species
              and steadily expanding into flora worldwide.
            </p>
            <Link to="/explore" className="btn-primary btn-lg btn-pill mt-7">
              Explore the Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [items, setItems] = useState<PlantIndexItem[]>([]);
  const [categories, setCategories] = useState<CategoryMeta[]>([]);
  const [ecosystem, setEcosystem] = useState<EcosystemWing[]>([]);
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const location = useLocation();
  const navListRef = useRef<HTMLDivElement>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const desktopSearchBtnRef = useRef<HTMLButtonElement>(null);
  const mobileSearchBtnRef = useRef<HTMLButtonElement>(null);
  const lastSearchTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [underline, setUnderline] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const activeNavKey = useMemo(() => {
    if (location.pathname === '/explore') return 'explore';
    if (location.pathname === '/' && location.hash === '#categories') return 'categories';
    if (location.pathname === '/' && location.hash === '#ecosystem') return 'ecosystem';
    if (location.pathname === '/' && location.hash === '#about') return 'about';
    return null;
  }, [location.pathname, location.hash]);

  const updateUnderline = useCallback(() => {
    if (!activeNavKey || !navListRef.current) {
      setUnderline(prev => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const activeEl = navItemRefs.current[activeNavKey];
    if (!activeEl) {
      setUnderline(prev => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setUnderline({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      visible: true,
    });
  }, [activeNavKey]);

  useEffect(() => {
    updateUnderline();
    window.addEventListener('resize', updateUnderline);
    return () => window.removeEventListener('resize', updateUnderline);
  }, [updateUnderline]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;
    setLoadError(null);
    Promise.all([fetchPlantIndex(), fetchCategories(), fetchEcosystemWings()])
      .then(([idx, cats, wings]) => {
        if (!active) return;
        setItems(idx);
        setCategories(cats);
        setEcosystem(wings);
        setCatalogLoaded(true);
      })
      .catch(err => {
        if (!active) return;
        setLoadError(err instanceof Error ? err.message : 'Unable to load Plantipedia catalog.');
      });
    return () => {
      active = false;
    };
  }, [retryToken]);

  // Scroll to hash section on home, or top of page on route change
  useEffect(() => {
    setMenuOpen(false);
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  // Mobile drawer accessibility: scroll lock, focus trap, Esc close, focus restore
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const first = drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      first?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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
      if (menuBtnRef.current && menuBtnRef.current.offsetParent !== null) {
        menuBtnRef.current.focus();
      }
    };
  }, [menuOpen]);

  const openSearchFrom = (source: 'desktop' | 'mobile') => {
    lastSearchTriggerRef.current =
      source === 'desktop' ? desktopSearchBtnRef.current : mobileSearchBtnRef.current;
    setSearchOpen(true);
  };

  const creditsUrl = `${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}CREDITS.md`;
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink flex flex-col">
      {/* Floating Frosted Glass Header */}
      <header
        className={`sticky z-40 px-3 transition-all duration-200 sm:px-6 ${
          scrolled ? 'top-2' : 'top-3'
        }`}
      >
        <div
          className={`glass-surface mx-auto flex max-w-[1160px] items-center justify-between gap-4 rounded-2xl border border-rule/80 px-4 transition-all duration-200 sm:px-5 ${
            scrolled ? 'h-14' : 'h-16'
          }`}
        >
          {/* Logo with leaf SVG mark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl"
          >
            <LeafMark className="h-6 w-6 shrink-0" />
            <span>Plantipedia</span>
          </Link>

          {/* Desktop centered navigation with sliding underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center"
          >
            <div ref={navListRef} className="relative flex items-center gap-4 lg:gap-7">
              {NAV_ITEMS.map(item => {
                const isActive = activeNavKey === item.key;
                return (
                  <Link
                    key={item.key}
                    ref={el => {
                      navItemRefs.current[item.key] = el;
                    }}
                    to={item.to}
                    aria-current={isActive ? (item.key === 'explore' ? 'page' : 'true') : undefined}
                    className={`whitespace-nowrap shrink-0 rounded-md py-1.5 text-sm font-medium transition-colors hover:text-leaf ${
                      isActive ? 'text-leaf font-semibold' : 'text-ink-muted'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-0.5 h-[2px] rounded-full bg-leaf transition-all duration-300 ease-out"
                style={{
                  transform: `translateX(${underline.left}px)`,
                  width: `${underline.width}px`,
                  opacity: underline.visible ? 1 : 0,
                }}
              />
            </div>
          </nav>

          {/* Desktop right controls */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <button
              ref={desktopSearchBtnRef}
              type="button"
              onClick={() => openSearchFrom('desktop')}
              aria-label="Open search"
              title="Search plants"
              className="btn-icon btn-sm"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light green theme' : 'Switch to dark green theme'}
              title={theme === 'dark' ? 'Light Green Mode' : 'Dark Green Mode'}
              className="btn-glass btn-sm btn-pill"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">Dark</span>
                </>
              )}
            </button>
            <Link to="/explore" className="btn-primary btn-sm btn-pill">
              Browse Flora
            </Link>
          </div>

          {/* Mobile controls (< md) */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              ref={mobileSearchBtnRef}
              type="button"
              onClick={() => openSearchFrom('mobile')}
              aria-label="Open search"
              className="btn-icon btn-sm"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light green theme' : 'Switch to dark green theme'}
              className="btn-icon btn-sm"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="btn-icon btn-sm"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile right-side frosted glass drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#04150d]/55 backdrop-blur-sm md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={e => e.stopPropagation()}
            className="glass-surface flex h-full w-[min(320px,86vw)] flex-col border-l border-rule/80 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-rule/70 pb-4">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-ink"
              >
                <LeafMark className="h-6 w-6" />
                <span>Plantipedia</span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="btn-icon btn-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
              {NAV_ITEMS.map(item => {
                const isActive = activeNavKey === item.key;
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    aria-current={isActive ? (item.key === 'explore' ? 'page' : 'true') : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 font-serif text-2xl font-medium transition-colors ${
                      isActive
                        ? 'bg-surface text-leaf'
                        : 'text-ink hover:bg-surface/70 hover:text-leaf'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-rule/70 pt-5">
              <Link
                to="/explore"
                onClick={() => setMenuOpen(false)}
                className="btn-primary btn-lg btn-pill w-full"
              >
                Browse Flora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search modal */}
      <SearchModal
        open={searchOpen}
        items={items}
        popularSlugs={POPULAR_SLUGS}
        returnFocusRef={lastSearchTriggerRef}
        onClose={() => setSearchOpen(false)}
      />

      <main id="main-content" className="flex-1">
        {loadError ? (
          <div className="mx-auto flex min-h-[60vh] max-w-[1160px] items-center justify-center px-6 py-20">
            <div className="glass-gradient-card w-full max-w-lg rounded-3xl p-8 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
                Catalog unavailable
              </p>
              <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
                Could not load plant catalog
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{loadError}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setRetryToken(n => n + 1)}
                  className="btn-primary btn-md btn-pill"
                >
                  Retry
                </button>
                <Link to="/" className="btn-glass btn-md btn-pill">
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<HomeView items={items} categories={categories} ecosystem={ecosystem} />}
            />
            <Route
              path="/explore"
              element={
                <ExploreView items={items} groups={categories} loading={!catalogLoaded} />
              }
            />
            <Route
              path="/:categorySlug/:plantSlug"
              element={<SpeciesTemplatePage allItems={items} catalogLoaded={catalogLoaded} />}
            />
            <Route path="*" element={<NotFoundView />} />
          </Routes>
        )}
      </main>

      {/* Four-column Responsive Footer */}
      <footer className="border-t border-rule bg-canopy text-[#d0e6d5]">
        <div className="mx-auto max-w-[1160px] px-6 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand */}
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-[#f0fbf1]"
              >
                <LeafMark className="h-6 w-6" />
                <span>Plantipedia</span>
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#bdd8c4]">
                Living botanical encyclopedia exploring plants clearly, one species profile at a
                time.
              </p>
            </div>

            {/* Column 2: Browse */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a5ff9b]">
                Browse
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/explore" className="hover:text-[#a5ff9b] transition-colors">
                    Explore All Plants
                  </Link>
                </li>
                <li>
                  <Link to="/#categories" className="hover:text-[#a5ff9b] transition-colors">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/#ecosystem" className="hover:text-[#a5ff9b] transition-colors">
                    Ecosystem
                  </Link>
                </li>
                <li>
                  <Link to="/#about" className="hover:text-[#a5ff9b] transition-colors">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Ecosystem (from ecosystem.json) */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a5ff9b]">
                Ecosystem
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {ecosystem.map(wing => (
                  <li key={wing.name}>
                    {wing.href ? (
                      <a
                        href={wing.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#a5ff9b] transition-colors"
                      >
                        <span>{wing.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="text-[#9bb8a3]">
                        {wing.name} <span className="text-xs opacity-80">· Coming soon</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Directory info */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a5ff9b]">
                Directory
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#bdd8c4]">
                Browse {items.length || '—'} plant profiles across {categories.length || '—'}{' '}
                botanical collections and {ecosystem.length || '—'} companion sites.
              </p>
              <Link to="/explore" className="btn-primary btn-sm btn-pill mt-4">
                Browse Flora
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#bdd8c4] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {currentYear} Plantipedia</span>
              <span aria-hidden="true" className="text-[#a5ff9b]/40">·</span>
              <span>
                Photos via Unsplash &amp; Pexels —{' '}
                <a
                  href={creditsUrl}
                  className="underline decoration-[#a5ff9b]/50 underline-offset-4 hover:text-[#a5ff9b] transition-colors"
                >
                  CREDITS.md
                </a>
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="btn-glass btn-sm btn-pill self-start sm:self-auto"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
