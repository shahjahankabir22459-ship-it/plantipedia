import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Clock, List, X } from 'lucide-react';

export interface ContentsItem {
  id: string;
  label: string;
  number: string;
}

interface SpeciesContentsDrawerProps {
  items: ContentsItem[];
  activeId: string;
  readingMinutes: number;
  onSelectSection: (id: string) => void;
  onBackToTop: () => void;
  isPinnedDesktop: boolean;
}

export function SpeciesContentsDrawer({
  items,
  activeId,
  readingMinutes,
  onSelectSection,
  onBackToTop,
  isPinnedDesktop,
}: SpeciesContentsDrawerProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    items.findIndex(item => item.id === activeId),
  );

  // Close drawer on Escape or outside click, lock scroll, trap Tab focus, and restore focus to trigger tab
  useEffect(() => {
    if (!open || isPinnedDesktop) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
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

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, isPinnedDesktop]);

  // Focus first close button when drawer opens on mobile/tablet/laptop
  useEffect(() => {
    if (!open || isPinnedDesktop) return;
    const firstBtn = panelRef.current?.querySelector<HTMLButtonElement>('[data-toc-close]');
    firstBtn?.focus();
  }, [open, isPinnedDesktop]);

  const handleChoose = (id: string) => {
    onSelectSection(id);
    if (!isPinnedDesktop && window.matchMedia('(max-width: 767px)').matches) {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const renderBody = (showClose: boolean) => (
    <>
      <div className="flex items-start justify-between gap-3 border-b border-rule/70 pb-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
            Contents
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
            <span className="tabular-nums">
              {items.length} {items.length === 1 ? 'section' : 'sections'}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="h-3 w-3 text-leaf" aria-hidden="true" />
              {readingMinutes} min read
            </span>
          </div>
        </div>

        {showClose && (
          <button
            type="button"
            data-toc-close
            onClick={() => {
              setOpen(false);
              triggerRef.current?.focus();
            }}
            aria-label="Close contents menu"
            className="btn-icon btn-sm"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Progress bar summary */}
      <div className="mt-3.5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-leaf transition-all duration-300"
            style={{
              width: `${items.length > 0 ? Math.round(((activeIndex + 1) / items.length) * 100) : 0}%`,
            }}
          />
        </div>
      </div>

      <ol className="mt-4 space-y-1">
        {items.map((item, idx) => {
          const isCurrent = item.id === activeId;
          const isDone = idx < activeIndex;
          return (
            <li key={item.id}>
              <a
                href={`#section-${item.id}`}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={e => {
                  e.preventDefault();
                  handleChoose(item.id);
                }}
                className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] transition-colors ${
                  isCurrent
                    ? 'bg-leaf/12 font-semibold text-leaf'
                    : 'text-ink-muted hover:bg-surface/65 hover:text-ink'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] transition-colors ${
                    isCurrent
                      ? 'border-leaf bg-leaf text-leaf-ink shadow-[0_0_0_3px_color-mix(in_srgb,var(--pt-leaf)_22%,transparent)]'
                      : isDone
                        ? 'border-leaf/60 bg-leaf/15 text-leaf'
                        : 'border-rule bg-surface/60 text-ink-subtle'
                  }`}
                >
                  {isDone ? <Check className="h-2.5 w-2.5" strokeWidth={2.8} /> : idx + 1}
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 border-t border-rule/70 pt-3.5">
        <button
          type="button"
          onClick={() => {
            onBackToTop();
            if (!isPinnedDesktop && window.matchMedia('(max-width: 767px)').matches) {
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
          className="btn-glass btn-sm btn-pill w-full"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          Back to top
        </button>
      </div>
    </>
  );

  // Sticky rail pinned on 1440px+ viewports
  if (isPinnedDesktop) {
    return (
      <nav
        aria-label="Article contents"
        className="glass-gradient-card sticky top-24 max-h-[calc(100vh-7.5rem)] w-[268px] overflow-y-auto rounded-2xl p-5"
      >
        {renderBody(false)}
      </nav>
    );
  }

  // Slide-out drawer triggered by a left-edge glass tab below 1440px
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="species-contents-drawer"
        aria-label="Open article contents"
        onClick={() => setOpen(prev => !prev)}
        className="glass-surface fixed left-0 top-28 z-30 inline-flex items-center gap-1.5 rounded-r-2xl border border-l-0 border-rule/90 px-3 py-2.5 text-xs font-semibold text-ink shadow-lg transition-all hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
      >
        <List className="h-4 w-4 text-leaf" aria-hidden="true" />
        <span className="hidden sm:inline">Contents</span>
      </button>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-20 z-40 bg-[#04150d]/30 backdrop-blur-[2px]"
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <nav
            id="species-contents-drawer"
            ref={panelRef}
            aria-label="Article contents"
            onClick={e => e.stopPropagation()}
            className="glass-gradient-card drawer-left-in ml-0 h-full w-[300px] max-w-[calc(100vw-2rem)] overflow-y-auto rounded-r-2xl p-5 shadow-2xl"
          >
            {renderBody(true)}
          </nav>
        </div>
      )}
    </>
  );
}
