import { useEffect, useRef, useState } from 'react';

interface CountUpStatProps {
  value: number;
  durationMs?: number;
  className?: string;
}

export function CountUpStat({ value, durationMs = 1400, className = '' }: CountUpStatProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const startedRef = useRef(false);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!value || value <= 0) {
      setDisplay(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || startedRef.current) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * value);
        setDisplay(current);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      setDisplay(0);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, durationMs]);

  return (
    <p ref={ref} className={`tabular-nums ${className}`}>
      {value > 0 ? (
        <>
          <span className="sr-only">{value}</span>
          <span aria-hidden="true">{display}</span>
        </>
      ) : (
        '—'
      )}
    </p>
  );
}
