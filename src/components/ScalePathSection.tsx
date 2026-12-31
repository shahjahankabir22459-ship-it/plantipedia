import { useState } from 'react';
import { SCALE_TIERS } from '../data/starterFiles';

function computeShard(input: string) {
  const slug = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'plant';
  const a = slug[0] || '_';
  const ab = slug.slice(0, 2).padEnd(2, '_');
  return {
    slug,
    jsonPath: `data/species/${a}/${ab}/${slug}.json`,
    searchShard: `data/index/${a}.json`,
    route: `/species/${slug}`,
    mediaPath: `cdn.plantipedia.org/media/${a}/${ab}/${slug}/hero.avif`,
  };
}

export function ScalePathSection() {
  const [tierId, setTierId] = useState('seed');
  const [testPlant, setTestPlant] = useState('Sequoia sempervirens');

  const tier = SCALE_TIERS.find(t => t.id === tierId) || SCALE_TIERS[0];
  const shard = computeShard(testPlant);

  return (
    <section id="scale" className="scroll-mt-20 border-t border-rule py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              03 · Scaling to All Plant Life
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              Designed for 390,000+ species without rewriting an article
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              A single <span className="font-mono text-[13px] text-ink">plants.data.js</span> file
              breaks down long before 10,000 species. Prefix-sharded JSON files and a single
              universal <span className="font-mono text-[13px] text-ink">template.html</span> keep
              the content format permanent while storage, search, and rendering evolve cleanly
              underneath.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-limestone p-1"
            role="tablist"
            aria-label="Catalog scale stages"
          >
            {SCALE_TIERS.map(t => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tierId === t.id}
                onClick={() => setTierId(t.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  tierId === t.id ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {t.speciesCount}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Scale Tier Breakdown */}
        <div className="mt-10 rounded-xl border border-rule bg-paper p-7">
          <div className="flex flex-col gap-2 border-b border-rule pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-xs text-ink-subtle">{tier.label}</p>
              <h3 className="mt-1 font-serif text-3xl font-medium tabular-nums text-ink">
                {tier.speciesCount} species
              </h3>
            </div>
            <p className="font-mono text-xs text-forest">{tier.typicalJsonPayload}</p>
          </div>

          <dl className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                File Storage
              </dt>
              <dd className="mt-1.5 leading-relaxed text-ink-muted">{tier.storageMode}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                Search Index
              </dt>
              <dd className="mt-1.5 leading-relaxed text-ink-muted">{tier.searchStrategy}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                Template Rendering
              </dt>
              <dd className="mt-1.5 leading-relaxed text-ink-muted">{tier.renderingStrategy}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                Sitemaps & Key Shift
              </dt>
              <dd className="mt-1.5 leading-relaxed text-ink-muted">
                <span className="font-medium text-ink">{tier.sitemapCount}.</span> {tier.keyUpgrade}
              </dd>
            </div>
          </dl>
        </div>

        {/* Interactive Deterministic Shard Calculator */}
        <div className="mt-8 grid gap-6 rounded-xl border border-rule bg-limestone/60 p-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <label
              htmlFor="shard-test-input"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
            >
              Try Any Future Plant Name
            </label>
            <input
              id="shard-test-input"
              type="text"
              value={testPlant}
              onChange={e => setTestPlant(e.target.value)}
              placeholder="e.g. Rafflesia arnoldii, Ginkgo biloba, Neem"
              className="mt-2 w-full rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
            />
            <p className="mt-2 text-xs text-ink-subtle">
              Every species deterministically resolves to the same small folder bucket—preventing
              slow single-directory lookups even at global scale.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 font-mono text-xs">
            <div className="rounded-lg border border-rule bg-paper p-3.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Canonical Slug URL
              </p>
              <p className="mt-1 break-all text-forest">{shard.route}</p>
            </div>
            <div className="rounded-lg border border-rule bg-paper p-3.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Article JSON Path
              </p>
              <p className="mt-1 break-all text-ink">{shard.jsonPath}</p>
            </div>
            <div className="rounded-lg border border-rule bg-paper p-3.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Search Shard
              </p>
              <p className="mt-1 break-all text-ink">{shard.searchShard}</p>
            </div>
            <div className="rounded-lg border border-rule bg-paper p-3.5">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Media Bucket Path
              </p>
              <p className="mt-1 break-all text-ink-muted">{shard.mediaPath}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
