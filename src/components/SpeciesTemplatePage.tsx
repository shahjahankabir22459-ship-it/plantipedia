import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronRight,
  Droplets,
  Globe2,
  Home,
  Leaf,
  Ruler,
  Share2,
  Sprout,
  X,
} from 'lucide-react';
import {
  ArticleSection,
  PlantGalleryImage,
  PlantIndexItem,
  PlantSource,
  SpeciesRecord,
  TopicLink,
  fetchSpeciesBySlug,
  getPlantRoute,
  resolvePublicAssetUrl,
  setPageMeta,
} from '../lib/speciesStore';
import { BotanicalCover } from './BotanicalCover';
import { LightboxGallery } from './LightboxGallery';
import { ContentsItem, SpeciesContentsDrawer } from './SpeciesContentsDrawer';

interface SpeciesTemplatePageProps {
  allItems: PlantIndexItem[];
  catalogLoaded: boolean;
}

const SAVED_STORAGE_KEY = 'plantipedia-saved-plants';

function readSavedSlugs(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeSavedSlugs(slugs: string[]): void {
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(slugs));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

function cleanHeading(heading: string): string {
  return heading.replace(/^\d+\.\s*/, '').trim();
}

function slugifyCategory(label: string): string {
  return label
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizeGallery(record: SpeciesRecord): PlantGalleryImage[] {
  const seen = new Set<string>();
  const out: PlantGalleryImage[] = [];

  const push = (entry: string | PlantGalleryImage | null | undefined, altFallback: string) => {
    if (!entry) return;
    const obj: PlantGalleryImage =
      typeof entry === 'string' ? { src: entry, alt: altFallback } : entry;
    const key = obj.src.trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push({
      src: key,
      alt: obj.alt || altFallback,
      caption: obj.caption,
    });
  };

  push(record.heroImage, `${record.names.common} (${record.names.scientific})`);
  for (const img of record.images || []) {
    push(img, `${record.names.common} photo`);
  }
  for (const img of record.gallery || []) {
    push(img, `${record.names.common} photo`);
  }
  return out;
}

function extractSources(record: SpeciesRecord): PlantSource[] {
  const out: PlantSource[] = [];
  if (Array.isArray(record.sources)) {
    for (const s of record.sources) {
      if (typeof s === 'string' && s.trim()) {
        out.push({ label: s.trim() });
      } else if (s && typeof s === 'object' && typeof s.label === 'string' && s.label.trim()) {
        out.push({ label: s.label.trim(), url: s.url });
      }
    }
  }
  const refSection = record.sections.find(sec => sec.id === 'references');
  if (refSection) {
    for (const bullet of refSection.bullets) {
      if (bullet.trim()) out.push({ label: bullet.trim() });
    }
    for (const para of refSection.paragraphs) {
      if (para.trim()) out.push({ label: para.trim() });
    }
  }
  return out;
}

function computeReadingMinutes(record: SpeciesRecord): number {
  const chunks: string[] = [record.summary];
  for (const sec of record.sections) {
    chunks.push(sec.heading, ...sec.paragraphs, ...sec.bullets);
    if (sec.note) chunks.push(sec.note);
  }
  const words = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function cleanFact(val: string | undefined): string | null {
  if (!val) return null;
  const trimmed = val.trim();
  if (!trimmed || /^recorded in full flora$/i.test(trimmed)) return null;
  return trimmed;
}

function isLightAccent(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lum(r) + 0.7152 * lum(g) + 0.0722 * lum(b);
  // White contrast is (1.05) / (L + 0.05); use dark ink when white contrast < 4.5:1
  return 1.05 / (L + 0.05) < 4.5;
}

export function SpeciesTemplatePage({ allItems, catalogLoaded }: SpeciesTemplatePageProps) {
  const { categorySlug, plantSlug } = useParams();
  const slug = plantSlug || '';
  const indexEntry = allItems.find(item => item.slug === slug);

  const [record, setRecord] = useState<SpeciesRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<{
    section: ArticleSection;
    link: TopicLink;
  } | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [isPinnedDesktop, setIsPinnedDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1440px)').matches : false,
  );
  const [isSaved, setIsSaved] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const topicDialogRef = useRef<HTMLDivElement>(null);
  const topicTriggerRef = useRef<HTMLButtonElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1440px)');
    const onChange = (e: MediaQueryListEvent) => setIsPinnedDesktop(e.matches);
    setIsPinnedDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setIsSaved(Boolean(slug) && readSavedSlugs().includes(slug));
  }, [slug]);

  useEffect(() => {
    if (!slug) {
      setError('No plant address was provided.');
      return;
    }
    let active = true;
    setError(null);
    setRecord(null);
    setActiveTopic(null);
    setActiveSectionId('');

    fetchSpeciesBySlug(slug, indexEntry?.file)
      .then(data => {
        if (!active) return;
        setRecord(data);
        setPageMeta(
          `${data.names.common} (${data.names.scientific}) | Plantipedia`,
          data.summary.slice(0, 160),
        );
        if (data.sections.length > 0) setActiveSectionId(data.sections[0].id);
      })
      .catch(err => {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Unable to load this plant profile.';
        setError(message);
        setPageMeta(
          'Plant article unavailable | Plantipedia',
          'The requested plant profile could not be loaded in Plantipedia.',
        );
      });

    return () => {
      active = false;
    };
  }, [slug, indexEntry?.file, retryToken]);

  // Topic drawer: Escape dismissal, body scroll lock, Tab focus trap, focus restoration
  useEffect(() => {
    if (!activeTopic) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      topicDialogRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveTopic(null);
        return;
      }
      if (e.key === 'Tab' && topicDialogRef.current) {
        const focusable = Array.from(
          topicDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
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
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      topicTriggerRef.current?.focus();
    };
  }, [activeTopic]);

  const articleSections = useMemo(
    () => (record ? record.sections.filter(s => s.id !== 'references') : []),
    [record],
  );
  const sources = useMemo(() => (record ? extractSources(record) : []), [record]);

  const tocItems: ContentsItem[] = useMemo(() => {
    const items = articleSections.map((sec, idx) => ({
      id: sec.id,
      label: cleanHeading(sec.heading),
      number: String(idx + 1).padStart(2, '0'),
    }));
    if (sources.length > 0) {
      items.push({
        id: 'sources',
        label: 'Sources',
        number: String(items.length + 1).padStart(2, '0'),
      });
    }
    return items;
  }, [articleSections, sources.length]);

  // Scrollspy & fade-up section reveals
  useEffect(() => {
    if (!record) return;
    const sectionNodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-species-section]'),
    );
    if (sectionNodes.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      sectionNodes.forEach(node => node.classList.add('is-visible'));
    }

    if (typeof IntersectionObserver === 'undefined') {
      sectionNodes.forEach(node => node.classList.add('is-visible'));
      return;
    }

    // Reveal observer
    const revealObserver = prefersReduced
      ? null
      : new IntersectionObserver(
          entries => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
        );

    if (revealObserver) {
      sectionNodes.forEach(node => revealObserver.observe(node));
    }

    // Active-section scrollspy observer
    const spyObserver = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-species-section');
          if (id) setActiveSectionId(id);
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: 0 },
    );

    sectionNodes.forEach(node => spyObserver.observe(node));

    return () => {
      revealObserver?.disconnect();
      spyObserver.disconnect();
    };
  }, [record, tocItems.length]);

  // Same-category related plants (3–4 cards, excluding current plant)
  const related = useMemo(() => {
    if (!record) return [];
    const targetCategorySlug = indexEntry?.categorySlug || categorySlug || '';
    const sameCategory = allItems.filter(
      item =>
        item.slug !== record.slug &&
        (targetCategorySlug
          ? item.categorySlug === targetCategorySlug
          : item.category === record.category),
    );

    const chosen: PlantIndexItem[] = [];
    const used = new Set<string>();

    for (const relSlug of record.relatedSlugs) {
      const match = sameCategory.find(item => item.slug === relSlug);
      if (match && !used.has(match.slug)) {
        chosen.push(match);
        used.add(match.slug);
      }
      if (chosen.length >= 4) break;
    }

    if (chosen.length < 4) {
      for (const candidate of sameCategory) {
        if (!used.has(candidate.slug)) {
          chosen.push(candidate);
          used.add(candidate.slug);
        }
        if (chosen.length >= 4) break;
      }
    }

    return chosen;
  }, [record, allItems, indexEntry?.categorySlug, categorySlug]);

  if (catalogLoaded && indexEntry && categorySlug && categorySlug !== indexEntry.categorySlug) {
    return <Navigate to={getPlantRoute(indexEntry)} replace />;
  }

  // Restyled "Plant article unavailable" error view
  if (error) {
    return (
      <div className="species-page-backdrop flex min-h-[70vh] items-center justify-center px-6 py-20">
        <div className="glass-gradient-card w-full max-w-lg rounded-3xl p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rule bg-surface text-leaf">
            <Sprout className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
            Plantipedia Archive
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Plant article unavailable
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {error} This species profile may have moved or its data file could not be reached right
            now.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setRetryToken(n => n + 1)}
              className="btn-primary btn-md btn-pill"
            >
              Retry
            </button>
            <Link to="/explore" className="btn-glass btn-md btn-pill">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Browse Explore
            </Link>
            <Link to="/" className="btn-glass btn-md btn-pill">
              <Home className="h-4 w-4" aria-hidden="true" />
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading plant profile"
        className="species-page-backdrop pb-20"
      >
        <div className="-mt-20 bg-canopy-deep pb-14 pt-28">
          <div className="mx-auto max-w-[1160px] px-6 min-[1440px]:max-w-[1440px]">
            <div className="h-6 w-52 animate-pulse rounded-full bg-white/10" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-4">
                <div className="h-6 w-36 animate-pulse rounded-full bg-white/10" />
                <div className="h-14 w-3/4 animate-pulse rounded-2xl bg-white/10" />
                <div className="h-7 w-1/2 animate-pulse rounded-xl bg-white/10" />
                <div className="h-16 max-w-xl animate-pulse rounded-xl bg-white/10" />
              </div>
              <div className="aspect-[4/3] w-full max-w-md animate-pulse rounded-2xl bg-white/10 lg:ml-auto" />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1160px] px-6 pt-12 min-[1440px]:max-w-[1440px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 2 }).map((_, idx) => (
              <div key={idx} className="glass-gradient-card h-20 animate-pulse rounded-2xl" />
            ))}
          </div>
          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-4">
              <div className="h-8 w-48 animate-pulse rounded-xl bg-surface" />
              <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-surface" />
              <div className="h-4 w-5/6 max-w-2xl animate-pulse rounded bg-surface" />
              <div className="h-4 w-4/6 max-w-2xl animate-pulse rounded bg-surface" />
            </div>
            <div className="glass-gradient-card h-72 animate-pulse rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  const resolvedHero = resolvePublicAssetUrl(record.heroImage);
  const currentCategorySlug =
    indexEntry?.categorySlug || categorySlug || slugifyCategory(record.category);
  const familyValue = cleanFact(record.quickFacts.Family || record.classification.Family);
  const nativeRangeValue = cleanFact(record.origin || record.quickFacts['Native range']);
  const heightValue = cleanFact(record.height || record.quickFacts.Height);
  const waterNeedsValue = cleanFact(
    record.waterNeeds || record.quickFacts['Water needs'] || record.quickFacts.Watering,
  );

  // Build quick-fact icon tiles strictly from fields that exist in this plant file
  const quickFactTiles = [
    familyValue
      ? { key: 'family', label: 'Family', value: familyValue, Icon: Leaf }
      : null,
    nativeRangeValue
      ? { key: 'native', label: 'Native range', value: nativeRangeValue, Icon: Globe2 }
      : null,
    heightValue
      ? { key: 'height', label: 'Height', value: heightValue, Icon: Ruler }
      : null,
    waterNeedsValue
      ? { key: 'water', label: 'Water needs', value: waterNeedsValue, Icon: Droplets }
      : null,
  ].filter(
    (
      tile,
    ): tile is { key: string; label: string; value: string; Icon: typeof Leaf } => tile !== null,
  );

  const tileGridClass =
    quickFactTiles.length >= 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : quickFactTiles.length === 3
        ? 'sm:grid-cols-3'
        : quickFactTiles.length === 2
          ? 'sm:grid-cols-2'
          : 'grid-cols-1';

  const galleryImages = normalizeGallery(record);
  const readingMinutes = computeReadingMinutes(record);

  const handleToggleSave = () => {
    const existing = readSavedSlugs();
    let next: string[];
    if (existing.includes(record.slug)) {
      next = existing.filter(s => s !== record.slug);
      setIsSaved(false);
      showToast(`Removed ${record.names.common} from saved`);
    } else {
      next = [...existing, record.slug];
      setIsSaved(true);
      showToast(`Saved ${record.names.common}`);
    }
    writeSavedSlugs(next);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${record.names.common} (${record.names.scientific}) | Plantipedia`,
      text: record.summary,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Link copied to clipboard');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('Link copied to clipboard');
      } catch {
        showToast('Could not copy link');
      }
      document.body.removeChild(textarea);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) {
      setActiveSectionId(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <article className="species-page-backdrop pb-24">
      {/* Full-width Hero Banner with dark gradient & dark-mode glow */}
      <header className="relative -mt-20 overflow-hidden bg-canopy-deep pt-20 text-white">
        {/* Background plant photo + dark emerald gradient scrim */}
        {resolvedHero && (
          <img
            src={resolvedHero}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-55"
          />
        )}
        <div
          aria-hidden="true"
          className="species-hero-glow pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#04150d] via-[#061b13]/72 to-[#04150d]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04150d]/85 via-[#061b13]/45 to-transparent"
        />

        <div className="relative mx-auto max-w-[1160px] px-6 pb-12 pt-8 sm:pb-16 sm:pt-12 min-[1440px]:max-w-[1440px]">
          {/* Top bar: Glass-pill breadcrumbs + Save / Share glass icon buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
              <Link to="/explore" className="hero-breadcrumb-pill">
                Explore
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
              <Link
                to={`/explore?category=${encodeURIComponent(currentCategorySlug)}`}
                className="hero-breadcrumb-pill"
              >
                {record.category}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/55" aria-hidden="true" />
              <span aria-current="page" className="hero-breadcrumb-pill text-[#a5ff9b]">
                {record.names.common}
              </span>
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleSave}
                aria-pressed={isSaved}
                aria-label={
                  isSaved
                    ? `Remove ${record.names.common} from saved plants`
                    : `Save ${record.names.common}`
                }
                title={isSaved ? 'Saved' : 'Save plant'}
                className="hero-icon-btn"
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label={`Share ${record.names.common}`}
                title="Share plant"
                className="hero-icon-btn"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Hero foreground content */}
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              {/* Glass capsules for category & origin (only when present) */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="hero-chip">{record.category}</span>
                {nativeRangeValue && (
                  <span className="hero-chip">
                    <Globe2 className="mr-1.5 h-3 w-3 text-[#a5ff9b]" aria-hidden="true" />
                    {nativeRangeValue}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.4vw,4.35rem)] font-medium leading-[1.04] tracking-tight text-white">
                {record.names.common}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-[#d8f1dc] sm:text-2xl">
                {record.names.scientific}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#e8f5e9]/90">
                {record.summary}
              </p>

              {record.names.synonyms.length > 0 && (
                <p className="mt-5 text-xs text-[#cde3cf]/85">
                  <span className="font-semibold text-white">Also known as: </span>
                  {record.names.synonyms.join(' · ')}
                </p>
              )}

              {record.inMyGarden && (
                <div className="mt-6">
                  <a
                    href="https://shahjahankabir22459-ship-it.github.io/my-garden/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary btn-md btn-pill"
                  >
                    See {record.names.common} in My Garden
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </div>

            {/* Hero photo frame with soft dark-mode glow */}
            <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
              <div
                aria-hidden="true"
                className="species-hero-glow pointer-events-none absolute -inset-6 rounded-3xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#082619]/70 shadow-2xl">
                <BotanicalCover
                  name={record.names.common}
                  sci={record.names.scientific}
                  category={record.category}
                  heroImage={record.heroImage}
                  accent={record.theme.accent}
                  surface={record.theme.surface}
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Left-edge floating glass drawer trigger (below 1440px) */}
      {!isPinnedDesktop && (
        <SpeciesContentsDrawer
          items={tocItems}
          activeId={activeSectionId}
          readingMinutes={readingMinutes}
          onSelectSection={scrollToSection}
          onBackToTop={scrollToTop}
          isPinnedDesktop={false}
        />
      )}

      {/* Main Encyclopedia Layout */}
      <div className="mx-auto max-w-[1160px] px-6 pt-12 min-[1440px]:max-w-[1440px]">
        {/* Quick facts icon tiles (only fields that exist in plant JSON) */}
        {quickFactTiles.length > 0 && (
          <section aria-label="Quick botanical facts" className="mb-12">
            <div className={`grid grid-cols-1 gap-4 ${tileGridClass}`}>
              {quickFactTiles.map(({ key, label, value, Icon }) => (
                <div
                  key={key}
                  className="glass-gradient-card flex items-start gap-3.5 rounded-2xl p-4 sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rule/80 bg-surface text-leaf">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-snug text-ink">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start min-[1440px]:grid-cols-[268px_minmax(0,1fr)_320px] min-[1440px]:gap-10">
          {/* Pinned sticky Contents rail on 1440px+ viewports */}
          {isPinnedDesktop && (
            <SpeciesContentsDrawer
              items={tocItems}
              activeId={activeSectionId}
              readingMinutes={readingMinutes}
              onSelectSection={scrollToSection}
              onBackToTop={scrollToTop}
              isPinnedDesktop
            />
          )}

          {/* Reading Column */}
          <div className="min-w-0">
            <div className="space-y-16 lg:space-y-20">
              {articleSections.map((sec, idx) => {
                const isIntro = sec.id === 'introduction';
                const numLabel = String(idx + 1).padStart(2, '0');
                return (
                  <section
                    key={sec.id}
                    id={`section-${sec.id}`}
                    data-species-section={sec.id}
                    className="section-reveal scroll-mt-24 border-b border-rule/60 pb-14 last:border-b-0 last:pb-0 lg:pb-16"
                  >
                    {/* Mono section number + short leaf rule */}
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.08em] text-leaf tabular-nums">
                        {numLabel}
                      </span>
                      <span className="h-px w-8 bg-leaf/65" aria-hidden="true" />
                    </div>
                    <h2 className="mt-2.5 font-serif text-2xl font-medium tracking-tight text-ink sm:text-[1.85rem]">
                      {cleanHeading(sec.heading)}
                    </h2>

                    {sec.paragraphs.length > 0 && (
                      <div className="mt-5 max-w-2xl space-y-5 text-[15.5px] leading-[1.85] text-ink-muted">
                        {sec.paragraphs.map((p, i) => (
                          <p
                            key={i}
                            className={isIntro && i === 0 ? 'article-dropcap text-ink' : undefined}
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Detailed Scientific Classification Table */}
                    {sec.id === 'classification' && (
                      <div className="glass-gradient-card mt-6 max-w-xl overflow-hidden rounded-2xl">
                        <dl className="divide-y divide-rule/70 text-sm">
                          {Object.entries(record.classification).map(([rank, value]) => (
                            <div
                              key={rank}
                              className="grid grid-cols-[130px_1fr] gap-4 px-5 py-3.5 sm:grid-cols-[150px_1fr]"
                            >
                              <dt className="text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-subtle">
                                {rank}
                              </dt>
                              <dd
                                className={`font-medium text-ink ${
                                  rank === 'Genus' || rank === 'Species' ? 'italic' : ''
                                }`}
                              >
                                {value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}

                    {/* Supporting Bullet List */}
                    {sec.id !== 'classification' && sec.bullets.length > 0 && (
                      <ul className="mt-5 max-w-2xl list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink-muted">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {/* Notable Fact Box */}
                    {sec.note && (
                      <div className="mt-6 max-w-2xl rounded-2xl border border-rule bg-surface/80 px-5 py-4 text-sm leading-relaxed text-ink">
                        {sec.note}
                      </div>
                    )}

                    {/* Companion Topic Link */}
                    {sec.topicLink && (
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        {sec.topicLink.live ? (
                          <a
                            href={sec.topicLink.url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-glass btn-md btn-pill"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sec.topicLink.buttonLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={e => {
                              topicTriggerRef.current = e.currentTarget;
                              setActiveTopic({ section: sec, link: sec.topicLink! });
                            }}
                            className="btn-glass btn-md btn-pill"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{sec.topicLink.buttonLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <span className="text-xs text-ink-subtle">
                          on {sec.topicLink.siteName}
                        </span>
                      </div>
                    )}

                    {/* 2–5 plant photos right inside the article after the opening section */}
                    {idx === 0 && (
                      <LightboxGallery images={galleryImages} plantName={record.names.common} />
                    )}
                  </section>
                );
              })}

              {/* Sources card — ONLY rendered if the plant JSON lists sources/references */}
              {sources.length > 0 && (
                <section
                  id="section-sources"
                  data-species-section="sources"
                  className="section-reveal scroll-mt-24"
                >
                  <div className="glass-gradient-card max-w-2xl rounded-2xl p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.08em] text-leaf tabular-nums">
                        {String(articleSections.length + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px w-8 bg-leaf/65" aria-hidden="true" />
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-medium text-ink">Sources</h2>
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                      {sources.map((src, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf"
                            aria-hidden="true"
                          />
                          {src.url ? (
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-leaf hover:underline"
                            >
                              {src.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <span>{src.label}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}
            </div>

          </div>

          {/* Right Botanical Profile Infobox — matches original website */}
          {(() => {
            const darkHeaderText = isLightAccent(record.theme.accent);
            return (
              <aside className="sticky top-24 overflow-hidden rounded-2xl border border-rule bg-card shadow-xs">
                <div
                  className={`px-5 py-4 ${darkHeaderText ? 'text-[#1a1204]' : 'text-white'}`}
                  style={{ backgroundColor: record.theme.accent }}
                >
                  <p
                    className={`text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                      darkHeaderText ? 'text-[#1a1204]/80' : 'text-white/85'
                    }`}
                  >
                    Botanical Profile
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium leading-tight">
                    {record.names.common}
                  </p>
                  <p
                    className={`mt-0.5 text-xs italic ${
                      darkHeaderText ? 'text-[#1a1204]/80' : 'text-white/85'
                    }`}
                  >
                    {record.names.scientific}
                  </p>
                </div>

                <dl className="divide-y divide-rule px-5 py-2 text-sm">
                  {Object.entries(record.quickFacts).map(([label, val]) => (
                    <div key={label} className="py-3">
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                        {label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-ink">{val}</dd>
                    </div>
                  ))}
                </dl>

                {record.inMyGarden && (
                  <div className="border-t border-rule bg-surface/80 p-4">
                    <p className="text-xs font-medium text-ink">
                      Featured in the author’s personal garden collection.
                    </p>
                    <a
                      href="https://shahjahankabir22459-ship-it.github.io/my-garden/"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf hover:underline"
                    >
                      Open My Garden
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                )}
              </aside>
            );
          })()}
        </div>

        {/* Related Plants (full-width 3–4 cards from the same category, excluding this plant) */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-rule pt-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
              Same Category
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium text-ink">
              Related {record.category}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map(item => (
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
                    compact
                    className="aspect-[4/3] w-full"
                  />
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="inline-flex rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[10.5px] font-semibold text-leaf">
                        {item.category}
                      </span>
                      <p className="mt-2 font-serif text-base font-medium leading-snug text-ink transition-colors group-hover:text-leaf">
                        {item.title}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-xs italic text-ink-subtle">
                        {item.sci}
                      </p>
                    </div>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-leaf">
                      <span>Open profile</span>
                      <ArrowRight className="card-arrow h-3.5 w-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Share / Save Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="glass-gradient-card toast-in fixed bottom-6 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-ink shadow-xl"
        >
          <Check className="h-3.5 w-3.5 text-leaf" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {/* Full Topic Companion Article Drawer */}
      {activeTopic && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          onClick={() => setActiveTopic(null)}
        >
          <div
            ref={topicDialogRef}
            className="glass-gradient-card flex h-full w-full max-w-xl flex-col overflow-y-auto rounded-l-3xl p-7 shadow-2xl"
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeTopic.link.buttonLabel}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule/70 pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
                  {activeTopic.link.siteName} · {record.names.common}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                  {cleanHeading(activeTopic.section.heading)}
                </h3>
                <p className="mt-0.5 text-xs italic text-ink-subtle">
                  {record.names.scientific}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close topic reader"
                className="btn-icon btn-sm"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.8] text-ink-muted">
              <p className="rounded-xl border border-rule bg-surface/80 px-4 py-3 text-sm text-ink">
                {activeTopic.link.summary}
              </p>

              {activeTopic.section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              {activeTopic.section.bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5">
                  {activeTopic.section.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {activeTopic.section.note && (
                <p className="rounded-xl border border-rule bg-card px-4 py-3.5 text-sm text-ink">
                  {activeTopic.section.note}
                </p>
              )}
            </div>

            <div className="mt-auto border-t border-rule/70 pt-6">
              <p className="text-xs text-ink-subtle">
                Dedicated companion article address:
              </p>
              <p className="mt-1 break-all font-mono text-xs text-leaf">
                {activeTopic.link.url}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                This full topic guide will move directly to {activeTopic.link.siteName} once that
                companion website launches.
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
