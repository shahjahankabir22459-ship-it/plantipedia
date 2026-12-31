import { KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';

export interface CategoryOption {
  slug: string;
  label: string;
  count: number;
}

interface CategoryListboxProps {
  options: CategoryOption[];
  value: string;
  onChange: (slug: string) => void;
}

export function CategoryListbox({ options, value, onChange }: CategoryListboxProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selectedOption = options.find(o => o.slug === value) || options[0];

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const idx = Math.max(
      0,
      options.findIndex(o => o.slug === value),
    );
    setActiveIndex(idx);

    const prevOverflow = isMobile ? document.body.style.overflow : '';
    if (isMobile) document.body.style.overflow = 'hidden';

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && isMobile && sheetRef.current) {
        const focusable = Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>(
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

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleGlobalKey);
    return () => {
      if (isMobile) document.body.style.overflow = prevOverflow;
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleGlobalKey);
    };
  }, [open, options, value, isMobile]);

  const moveFocus = (delta: number) => {
    if (options.length === 0) return;
    let next = activeIndex;
    for (let step = 0; step < options.length; step++) {
      next = (next + delta + options.length) % options.length;
      if (options[next].count > 0 || options[next].slug === 'all') {
        setActiveIndex(next);
        return;
      }
    }
  };

  const handleSelect = (opt: CategoryOption) => {
    if (opt.count === 0 && opt.slug !== 'all') return;
    onChange(opt.slug);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveFocus(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveFocus(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      const first = options.findIndex(o => o.count > 0 || o.slug === 'all');
      if (first >= 0) setActiveIndex(first);
    } else if (e.key === 'End') {
      e.preventDefault();
      for (let i = options.length - 1; i >= 0; i--) {
        if (options[i].count > 0 || options[i].slug === 'all') {
          setActiveIndex(i);
          break;
        }
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const opt = options[activeIndex];
      if (opt) handleSelect(opt);
    }
  };

  const activeOptId = `${listId}-opt-${activeIndex}`;

  const renderOptions = () =>
    options.map((opt, idx) => {
      const isSelected = opt.slug === value;
      const isDisabled = opt.count === 0 && opt.slug !== 'all';
      const isActive = idx === activeIndex;
      return (
        <div
          key={opt.slug}
          id={`${listId}-opt-${idx}`}
          role="option"
          aria-selected={isSelected}
          aria-disabled={isDisabled}
          onMouseEnter={() => {
            if (!isDisabled) setActiveIndex(idx);
          }}
          onClick={() => handleSelect(opt)}
          className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
            isDisabled
              ? 'cursor-not-allowed opacity-45 text-ink-subtle'
              : 'cursor-pointer'
          } ${
            isSelected
              ? 'bg-surface font-semibold text-leaf'
              : isActive && !isDisabled
                ? 'bg-surface/75 text-ink'
                : 'text-ink'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate">{opt.label}</span>
            <span className="font-mono text-xs tabular-nums text-ink-subtle">
              · {opt.count}
            </span>
          </span>
          {isSelected && <Check className="h-4 w-4 shrink-0 text-leaf" aria-hidden="true" />}
        </div>
      );
    });

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? activeOptId : undefined}
        onClick={() => setOpen(prev => !prev)}
        onKeyDown={handleKeyDown}
        className="btn-glass btn-md w-full justify-between sm:w-auto sm:min-w-[230px]"
      >
        <span className="truncate">
          {selectedOption ? `${selectedOption.label} · ${selectedOption.count}` : 'All plants'}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Desktop popover */}
      {open && !isMobile && (
        <div
          id={listId}
          role="listbox"
          aria-label="Filter by botanical category"
          onKeyDown={handleKeyDown}
          className="glass-surface listbox-panel-in absolute left-0 top-full z-40 mt-2 w-72 space-y-0.5 rounded-2xl border border-rule/80 p-2 shadow-xl"
        >
          {renderOptions()}
        </div>
      )}

      {/* Mobile bottom sheet */}
      {open && isMobile && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-[#04150d]/55 backdrop-blur-sm"
          onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Choose category"
            onClick={e => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="glass-surface sheet-panel-in w-full rounded-t-3xl border-t border-rule/80 p-5 pb-8 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between border-b border-rule/70 pb-3">
              <p className="font-serif text-lg font-medium text-ink">Choose category</p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Close category menu"
                className="btn-icon btn-sm"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div
              id={listId}
              role="listbox"
              aria-label="Filter by botanical category"
              className="max-h-[60vh] space-y-1 overflow-y-auto"
            >
              {renderOptions()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
