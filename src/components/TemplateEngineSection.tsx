import { useMemo, useState } from 'react';
import { SAMPLE_SPECIES_JSON, SpeciesJson } from '../data/sampleSpeciesJson';
import { downloadTextFile } from '../utils/exportPlan';
import { Check, Copy, Download, Plus, RotateCcw } from 'lucide-react';

function getShardPath(slug: string): string {
  const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, '') || 'untitled';
  const a = clean[0] || '_';
  const ab = clean.slice(0, 2).padEnd(2, '_');
  return `data/species/${a}/${ab}/${clean}.json`;
}

function validateSpeciesJson(raw: string): { data: SpeciesJson | null; error: string | null } {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { data: null, error: 'Root value must be a JSON object.' };
    }
    if (!parsed.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(parsed.slug)) {
      return { data: null, error: 'Field "slug" must be lowercase letters, numbers, and hyphens.' };
    }
    if (!parsed.names?.common || !parsed.names?.scientific) {
      return { data: null, error: 'Fields "names.common" and "names.scientific" are required.' };
    }
    if (!parsed.taxonomy?.family || !parsed.taxonomy?.order) {
      return { data: null, error: 'Fields "taxonomy.order" and "taxonomy.family" are required.' };
    }
    if (!Array.isArray(parsed.sections) || parsed.sections.length === 0) {
      return { data: null, error: 'At least one entry in "sections" is required.' };
    }
    return { data: parsed as SpeciesJson, error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Invalid JSON syntax.',
    };
  }
}

function createBlankSpecies(): SpeciesJson {
  return {
    schemaVersion: '2.0',
    slug: 'neem',
    status: 'draft',
    updatedAt: '2026-12-23',
    names: {
      common: 'Neem',
      scientific: 'Azadirachta indica',
      synonyms: ['indian lilac', 'margosa tree', 'nim'],
      regional: { bn: 'নিম (Nim)' },
    },
    taxonomy: {
      kingdom: 'Plantae',
      order: 'Sapindales',
      family: 'Meliaceae',
      genus: 'Azadirachta',
      species: 'A. indica',
    },
    category: 'Medicinal Tree',
    groups: ['trees-palms', 'herbs-shrubs'],
    summary:
      'A drought-hardy evergreen tree of the mahogany family widely valued for shade, traditional botanical uses, and natural pest-deterrent extracts.',
    theme: {
      accent: '#14532d',
      surface: '#e8f0ea',
      ink: '#0d311b',
    },
    infobox: {
      Habit: 'Evergreen shade tree',
      'Mature Height': '15–20 m',
      Sunlight: 'Full sun',
      Propagation: 'Fresh seed',
    },
    sections: [
      {
        id: 'overview',
        heading: 'Botanical Description',
        paragraphs: [
          'Azadirachta indica produces feathery pinnate leaves, clusters of honey-scented white flowers, and small olive-like fruits.',
        ],
      },
    ],
    relatedSlugs: ['mango', 'guava'],
    media: {
      heroPath: 'media/n/ne/neem/hero.avif',
      alt: 'Neem branch with compound leaves',
      credit: 'Draft contributor entry',
      license: 'Verify before publishing',
    },
    extensions: {
      garden: {
        light: 'Full Sun',
        watering: 'Low once established',
        balconySuitable: false,
      },
      herbal: {
        documentedUses: true,
        caution: 'Concentrated neem oil should not be ingested.',
      },
    },
  };
}

export function TemplateEngineSection() {
  const [selectedSlug, setSelectedSlug] = useState<string>(SAMPLE_SPECIES_JSON[0].slug);
  const [draft, setDraft] = useState<string>(() =>
    JSON.stringify(SAMPLE_SPECIES_JSON[0], null, 2),
  );
  const [copied, setCopied] = useState(false);

  const { data: parsed, error } = useMemo(() => validateSpeciesJson(draft), [draft]);
  const [lastValid, setLastValid] = useState<SpeciesJson>(SAMPLE_SPECIES_JSON[0]);

  const activeData = parsed ?? lastValid;

  const selectSpecies = (species: SpeciesJson) => {
    setSelectedSlug(species.slug);
    setDraft(JSON.stringify(species, null, 2));
    setLastValid(species);
  };

  const handleDraftChange = (value: string) => {
    setDraft(value);
    const result = validateSpeciesJson(value);
    if (result.data) setLastValid(result.data);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    downloadTextFile(`${activeData.slug}.json`, draft, 'application/json;charset=utf-8');
  };

  const handleReset = () => {
    const match = SAMPLE_SPECIES_JSON.find(s => s.slug === selectedSlug) ?? createBlankSpecies();
    selectSpecies(match);
  };

  const handleNewBlank = () => {
    const blank = createBlankSpecies();
    selectSpecies(blank);
  };

  return (
    <section id="template" className="scroll-mt-20 border-t border-rule py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              01 · Single-Template Engine Prototype
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              One template.html, infinite plant JSON files
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Stop maintaining separate HTML files for every plant. Edit any JSON field on the left
              and watch the exact same universal <span className="font-mono text-[13px] text-ink">template.html</span>{' '}
              re-render live on the right—including theme tokens, taxonomy, sections, and
              daughter-site fields.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-limestone p-1">
            {SAMPLE_SPECIES_JSON.map(item => (
              <button
                key={item.slug}
                type="button"
                onClick={() => selectSpecies(item)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedSlug === item.slug
                    ? 'bg-paper text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.names.common}
              </button>
            ))}
            <button
              type="button"
              onClick={handleNewBlank}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedSlug === 'neem'
                  ? 'bg-paper text-forest shadow-xs'
                  : 'text-forest hover:bg-paper/70'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              New JSON
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          {/* Left: Live JSON Editor */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-rule bg-[#162019] text-[#e6ede8]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 text-xs">
              <div className="min-w-0">
                <span className="font-mono text-[#d8e8dc]">{getShardPath(activeData.slug)}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-[#b4c6b8] hover:bg-white/10 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-[#b4c6b8] hover:bg-white/10 hover:text-white transition-colors"
                >
                  {copied ? <Check className="h-3 w-3 text-[#a5ff9b]" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1 rounded bg-[#23412d] px-2.5 py-1 text-[11px] font-medium text-[#e6ede8] hover:bg-[#2f553c] transition-colors"
                >
                  <Download className="h-3 w-3" />
                  Download
                </button>
              </div>
            </div>

            <textarea
              value={draft}
              onChange={e => handleDraftChange(e.target.value)}
              spellCheck={false}
              aria-label="Edit species JSON record"
              className="min-h-[480px] flex-1 resize-none bg-transparent p-4 font-mono text-[12px] leading-relaxed text-[#e6ede8] focus:outline-none"
            />

            <div className="border-t border-white/10 px-4 py-2.5 text-xs">
              {error ? (
                <span className="font-mono text-[#fda4af]">Schema error: {error}</span>
              ) : (
                <span className="font-mono text-[#a7f3d0]">
                  Valid v2.0 record · ready for template.html
                </span>
              )}
            </div>
          </div>

          {/* Right: Live Universal template.html Output */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-rule bg-paper">
            <div className="flex items-center justify-between gap-4 border-b border-rule bg-limestone/60 px-5 py-3 text-xs text-ink-subtle">
              <span className="font-mono text-ink">template.html?slug={activeData.slug}</span>
              <span>Live rendered preview</span>
            </div>

            <div className="flex-1 p-6 lg:p-7">
              <div className="text-xs text-ink-subtle">
                Plantipedia <span aria-hidden="true">/</span> {activeData.category}{' '}
                <span aria-hidden="true">/</span> {activeData.taxonomy.family}
              </div>

              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_205px] md:items-start">
                {/* Main article body */}
                <div>
                  <h3
                    className="font-serif text-3xl font-medium tracking-tight"
                    style={{ color: activeData.theme?.ink || '#1c1917' }}
                  >
                    {activeData.names.common}
                  </h3>
                  <p className="mt-1 text-sm italic text-ink-muted">
                    {activeData.names.scientific}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-ink">
                    {activeData.summary}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-rule pt-5">
                    {activeData.sections.map(section => (
                      <div key={section.id}>
                        <h4 className="font-serif text-lg font-medium text-ink">
                          {section.heading}
                        </h4>
                        <div className="mt-2 space-y-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                          {section.paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-2.5 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-ink-muted">
                            {section.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                        {section.note && (
                          <p
                            className="mt-3 rounded-md border px-3.5 py-2.5 text-xs leading-relaxed"
                            style={{
                              borderColor: `${activeData.theme?.accent || '#14532d'}40`,
                              backgroundColor: activeData.theme?.surface || '#f2eee6',
                              color: activeData.theme?.ink || '#1c1917',
                            }}
                          >
                            {section.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-rule pt-4 text-xs text-ink-subtle">
                    <span className="font-medium text-ink">Synonyms:</span>{' '}
                    {activeData.names.synonyms.join(' · ')}
                  </div>
                </div>

                {/* Single-template dynamic infobox */}
                <aside
                  className="overflow-hidden rounded-lg border"
                  style={{
                    borderColor: `${activeData.theme?.accent || '#14532d'}35`,
                    backgroundColor: activeData.theme?.surface || '#f2eee6',
                  }}
                >
                  <div
                    className="px-3.5 py-3 text-white"
                    style={{ backgroundColor: activeData.theme?.accent || '#14532d' }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-white/80">
                      Botanical Profile
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium leading-tight">
                      {activeData.names.common}
                    </p>
                  </div>

                  <dl className="divide-y divide-black/10 px-3.5 py-2 text-xs">
                    {Object.entries(activeData.infobox).map(([label, val]) => (
                      <div key={label} className="py-2">
                        <dt className="text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                          {label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-ink">{val}</dd>
                      </div>
                    ))}
                  </dl>

                  {activeData.extensions?.garden && (
                    <div className="border-t border-black/10 px-3.5 py-3 text-[11px] text-ink-muted">
                      <p className="font-semibold text-ink">My Garden Extension</p>
                      <p className="mt-1">
                        {activeData.extensions.garden.light} ·{' '}
                        {activeData.extensions.garden.balconySuitable
                          ? 'Balcony friendly'
                          : 'Ground / orchard'}
                      </p>
                    </div>
                  )}
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
