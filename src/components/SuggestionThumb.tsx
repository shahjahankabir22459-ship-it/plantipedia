import { useEffect, useState } from 'react';
import { Leaf } from 'lucide-react';
import { resolvePublicAssetUrl } from '../lib/speciesStore';

export function SuggestionThumb({
  src,
  accent,
  surface,
}: {
  src?: string | null;
  accent: string;
  surface: string;
}) {
  const [failed, setFailed] = useState(false);
  const resolved = resolvePublicAssetUrl(src);

  useEffect(() => {
    setFailed(false);
  }, [resolved]);

  if (!resolved || failed) {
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
      src={resolved}
      alt=""
      aria-hidden="true"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-10 w-10 shrink-0 rounded-lg border border-rule/60 bg-surface object-cover"
    />
  );
}
