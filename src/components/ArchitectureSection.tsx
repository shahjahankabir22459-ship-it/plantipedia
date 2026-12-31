import { useMemo, useState } from 'react';
import {
  DaughterSite,
  MONOREPO_TREE,
  RoutingStrategy,
  SCHEMA_V1_EXAMPLE,
  SCHEMA_V2_EXAMPLE,
} from '../data/ecosystem';
import { Check, Copy } from 'lucide-react';

type ArchTab = 'monorepo' | 'schema' | 'manifest';

interface ArchitectureSectionProps {
  daughters: DaughterSite[];
  routing: RoutingStrategy;
}

export function ArchitectureSection({ daughters, routing }: ArchitectureSectionProps) {
  const [tab, setTab] = useState<ArchTab>('monorepo');
  const [copied, setCopied] = useState(false);

  const manifestJson = useMemo(() => {
    const active = daughters.filter(d => d.enabled);
    const urlFor = (d: DaughterSite) =>
      routing === 'subdomains'
        ? `https://${d.subdomain}`
        : routing === 'subpaths'
          ? `https://${d.subpath}`
          : `https://${d.customDomain}`;

    return JSON.stringify(
      {
        mothership: {
          name: 'Plantipedia',
          origin: 'https://plantipedia.org',
          routingStrategy: routing,
          catalogApi: 'https://plantipedia.org/api/v1/species.json',
          mediaCdn: 'https://cdn.plantipedia.org/species',
        },
        sharedPackages: [
          '@plantipedia/core',
          '@plantipedia/content',
          '@plantipedia/search',
          '@plantipedia/tokens',
          '@plantipedia/nav',
          '@plantipedia/seo',
        ],
        properties: active.map(d => ({
          id: d.id,
          name: d.name,
          slug: d.slug,
          origin: urlFor(d),
          role: d.role,
          consumes: d.sharedPackages,
        })),
      },
      null,
      2,
    );
  }, [daughters, routing]);

  const currentCopyText =
    tab === 'monorepo' ? MONOREPO_TREE : tab === 'schema' ? SCHEMA_V2_EXAMPLE : manifestJson;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCopyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="architecture" className="scroll-mt-20 border-t border-rule py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              03 · Target Architecture
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              Share the spine, keep every daughter distinct
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              A monorepo lets Plantipedia evolve without forcing every daughter website to look the
              same. Species data, slug resolution, search scoring, SEO tags, and cross-site
              navigation live in versioned packages once—while each app owns its own layout, tone,
              and specialized workflows.
            </p>

            <figure className="mt-8 overflow-hidden rounded-xl border border-rule bg-limestone">
              <img
                src="/src/assets/images/botanical_specimens_desk_1798022904214.jpg"
                alt="Curated botanical specimen vials, mango leaf, marigold petals, and archival cotton folders"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-rule px-4 py-3 font-serif text-xs italic text-ink-subtle">
                Fig. 2 — Separating canonical specimen records from satellite domain tools mirrors an archival herbarium lending system.
              </figcaption>
            </figure>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex items-center gap-1 rounded-lg bg-limestone p-1"
                role="tablist"
                aria-label="Architecture blueprints"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'monorepo'}
                  onClick={() => setTab('monorepo')}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === 'monorepo' ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Monorepo Tree
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'schema'}
                  onClick={() => setTab('schema')}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === 'schema' ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Schema v1 vs v2
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'manifest'}
                  onClick={() => setTab('manifest')}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === 'manifest' ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Ecosystem Manifest
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-rule bg-paper px-3 py-1.5 text-xs font-medium text-ink hover:bg-limestone transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-forest" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            {tab === 'monorepo' && (
              <div className="mt-4 overflow-hidden rounded-xl border border-rule bg-[#162019] text-[#e6ede8]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[#a5b8aa]">
                  <span className="font-mono">plantipedia-ecosystem/</span>
                  <span>pnpm + Turborepo</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed">
                  {MONOREPO_TREE}
                </pre>
              </div>
            )}

            {tab === 'schema' && (
              <div className="mt-4 space-y-5">
                <div className="overflow-hidden rounded-xl border border-rule bg-limestone/60">
                  <div className="flex items-center justify-between border-b border-rule px-5 py-2.5 text-xs text-ink-subtle">
                    <span className="font-mono">Current · public/data/plants/&#123;slug&#125;.json + public/data/index.json</span>
                    <span>9 keys · numeric ID</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-ink-muted">
                    {SCHEMA_V1_EXAMPLE}
                  </pre>
                </div>

                <div className="overflow-hidden rounded-xl border border-rule bg-[#162019] text-[#e6ede8]">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-2.5 text-xs text-[#a5b8aa]">
                    <span className="font-mono">Proposed · @plantipedia/core (SpeciesRecord v2)</span>
                    <span>Slug key · extensions namespace</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed">
                    {SCHEMA_V2_EXAMPLE}
                  </pre>
                </div>
              </div>
            )}

            {tab === 'manifest' && (
              <div className="mt-4 overflow-hidden rounded-xl border border-rule bg-[#162019] text-[#e6ede8]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[#a5b8aa]">
                  <span className="font-mono">ecosystem.manifest.json</span>
                  <span>Synced to topology & routing choice</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-relaxed">
                  {manifestJson}
                </pre>
              </div>
            )}

            <div className="mt-6 grid gap-5 border-t border-rule pt-6 sm:grid-cols-3 text-sm">
              <div>
                <p className="font-serif text-base font-medium text-ink">Immutable Slugs</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Never tie My Garden logs to array indices. Key cross-site links by permanent slug.
                </p>
              </div>
              <div>
                <p className="font-serif text-base font-medium text-ink">Extension Isolation</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Each daughter extends <span className="font-mono text-[11px]">extensions.*</span> without altering base monographs.
                </p>
              </div>
              <div>
                <p className="font-serif text-base font-medium text-ink">Zero-DB Federation</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Build-time JSON feeds keep hosting free until user accounts truly need a database.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
