import { useEffect, useState } from 'react';
import { resolvePublicAssetUrl } from '../lib/speciesStore';

interface BotanicalCoverProps {
  name: string;
  sci?: string;
  category: string;
  heroImage: string | null;
  accent: string;
  surface: string;
  className?: string;
  compact?: boolean;
}

export function BotanicalCover({
  name,
  sci,
  category,
  heroImage,
  accent,
  surface,
  className = 'aspect-[4/3]',
  compact = false,
}: BotanicalCoverProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolvePublicAssetUrl(heroImage);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  if (resolvedSrc && !failed) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: surface }}>
        <img
          src={resolvedSrc}
          alt={`${name}${sci ? ` (${sci})` : ''}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-5 bg-card ${className}`}
      style={{
        backgroundImage: `linear-gradient(145deg, ${accent}24 0%, transparent 52%, ${accent}30 100%)`,
      }}
    >
      <svg
        viewBox="0 0 180 180"
        className="pointer-events-none absolute -bottom-8 -right-6 h-44 w-44 opacity-[0.26]"
        aria-hidden="true"
      >
        <path
          d="M90 165 C90 120 88 70 90 25"
          stroke={accent}
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M90 125 C50 118 32 88 26 60 C55 62 78 82 90 115 Z" fill={accent} />
        <path d="M90 100 C128 92 146 62 152 34 C122 38 100 58 90 92 Z" fill={accent} />
        <circle cx="90" cy="30" r="16" fill={accent} />
      </svg>

      <span className="relative z-10 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-leaf">
        {category}
      </span>

      <div className="relative z-10">
        <p className={`font-serif font-medium leading-tight text-ink ${compact ? 'text-xl' : 'text-2xl'}`}>
          {name}
        </p>
        {sci && <p className="mt-1 text-xs italic text-ink-muted line-clamp-1">{sci}</p>}
      </div>
    </div>
  );
}
