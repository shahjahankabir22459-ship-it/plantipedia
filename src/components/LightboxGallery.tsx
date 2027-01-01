import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PlantGalleryImage, resolvePublicAssetUrl } from '../lib/speciesStore';

interface LightboxGalleryProps {
  images: PlantGalleryImage[];
  plantName: string;
}

export function LightboxGallery({ images, plantName }: LightboxGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const lastThumbRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const resolved = images
    .map(img => ({
      ...img,
      url: resolvePublicAssetUrl(img.src),
    }))
    .filter(
      (img): img is PlantGalleryImage & { url: string } =>
        Boolean(img.url) && !failedUrls[img.url!],
    )
    .slice(0, 5);

  useEffect(() => {
    setFailedUrls({});
    setActiveIndex(null);
  }, [plantName]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveIndex(null);
        lastThumbRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex(prev => (prev === null ? 0 : (prev + 1) % resolved.length));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex(prev =>
          prev === null ? 0 : (prev - 1 + resolved.length) % resolved.length,
        );
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, resolved.length]);

  // Only render gallery when more than one image is available
  if (resolved.length <= 1) return null;

  const safeIndex = activeIndex !== null ? Math.min(activeIndex, resolved.length - 1) : null;
  const active = safeIndex !== null ? resolved[safeIndex] : null;

  const gridCols =
    resolved.length === 2
      ? 'grid-cols-2'
      : resolved.length === 4
        ? 'grid-cols-2 sm:grid-cols-4'
        : 'grid-cols-2 sm:grid-cols-3';

  return (
    <>
      <section aria-label={`${plantName} photo gallery`} className="mt-8">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
            Photo Gallery
          </p>
          <span className="font-mono text-xs tabular-nums text-ink-subtle">
            {resolved.length} photos
          </span>
        </div>

        <div className={`grid gap-3.5 ${gridCols}`}>
          {resolved.map((img, idx) => (
            <figure
              key={`${img.url}-${idx}`}
              className={`group overflow-hidden rounded-xl border border-rule bg-card shadow-xs ${
                resolved.length === 5 && idx === 0 ? 'col-span-2 sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={e => {
                  lastThumbRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                aria-label={`Open photo ${idx + 1} of ${resolved.length}: ${img.caption || img.alt || plantName}`}
                className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-leaf"
              >
                <div
                  className={`relative overflow-hidden bg-surface ${
                    resolved.length === 5 && idx === 0
                      ? 'aspect-[16/10] sm:h-full sm:min-h-[220px] sm:aspect-auto'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt || `${plantName} photo ${idx + 1}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedUrls(prev => ({ ...prev, [img.url]: true }))}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                {img.caption && resolved.length !== 5 && (
                  <figcaption className="line-clamp-1 px-3 py-2 text-[11.5px] font-medium text-ink-muted">
                    {img.caption}
                  </figcaption>
                )}
              </button>
            </figure>
          ))}
        </div>
      </section>

      {active && safeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${plantName} photo lightbox`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04150d]/92 p-4 backdrop-blur-md"
          onClick={() => {
            setActiveIndex(null);
            lastThumbRef.current?.focus();
          }}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={e => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-xs font-semibold text-white/90">
              <span className="tabular-nums">
                {safeIndex + 1} / {resolved.length}
              </span>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => {
                  setActiveIndex(null);
                  lastThumbRef.current?.focus();
                }}
                className="hero-icon-btn"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black/45">
              <img
                src={active.url}
                alt={active.alt || `${plantName} photo ${safeIndex + 1}`}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActiveIndex((safeIndex - 1 + resolved.length) % resolved.length)
                }
                className="hero-icon-btn absolute left-3 top-1/2 -translate-y-1/2"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setActiveIndex((safeIndex + 1) % resolved.length)}
                className="hero-icon-btn absolute right-3 top-1/2 -translate-y-1/2"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {active.caption && (
              <p className="mt-3 max-w-2xl text-center text-sm text-white/85">{active.caption}</p>
            )}

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {resolved.map((thumb, idx) => (
                <button
                  key={`lb-${thumb.url}-${idx}`}
                  type="button"
                  aria-label={`View photo ${idx + 1}`}
                  aria-current={idx === safeIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-14 w-16 overflow-hidden rounded-lg border-2 transition-all ${
                    idx === safeIndex
                      ? 'border-[#a5ff9b] opacity-100'
                      : 'border-white/20 opacity-60 hover:opacity-95'
                  }`}
                >
                  <img
                    src={thumb.url}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
