import { useEffect, useState } from 'react';
import {
  ArticleSection,
  SpeciesIndexItem,
  SpeciesRecord,
  TopicLink,
  fetchSpeciesBySlug,
} from '../lib/speciesStore';
import { BotanicalCover } from './BotanicalCover';
import { ArrowLeft, ArrowUpRight, BookOpen, X } from 'lucide-react';

interface SpeciesTemplatePageProps {
  slug: string;
  allItems: SpeciesIndexItem[];
  onBack: () => void;
  onSelectSlug: (slug: string) => void;
}

export function SpeciesTemplatePage({
  slug,
  allItems,
  onBack,
  onSelectSlug,
}: SpeciesTemplatePageProps) {
  const [record, setRecord] = useState<SpeciesRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<{
    section: ArticleSection;
    link: TopicLink;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    setRecord(null);
    setActiveTopic(null);

    fetchSpeciesBySlug(slug)
      .then(data => {
        if (!active) return;
        setRecord(data);
        document.title = `${data.names.common} (${data.names.scientific}) | Plantipedia`;
      })
      .catch(err => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load this plant profile.');
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-[1160px] px-6 py-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-leaf hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Plantipedia
        </button>
        <div className="mt-8 rounded-xl border border-rule bg-card p-10 text-center">
          <h1 className="font-serif text-3xl text-ink">Plant article unavailable</h1>
          <p className="mt-3 text-sm text-ink-muted">{error}</p>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="mx-auto max-w-[1160px] px-6 py-20">
        <p className="text-sm text-ink-subtle">Loading article…</p>
      </div>
    );
  }

  const related = record.relatedSlugs
    .map(s => allItems.find(item => item.slug === s))
    .filter((x): x is SpeciesIndexItem => Boolean(x));

  const familyLabel = record.classification.Family || record.category;

  return (
    <article className="pb-24">
      {/* Species Header */}
      <div
        className="border-b border-rule bg-surface/80"
        style={{
          backgroundImage: `linear-gradient(125deg, ${record.theme.accent}22 0%, transparent 65%)`,
        }}
      >
        <div className="mx-auto max-w-[1160px] px-6 py-10 lg:py-14">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to directory
          </button>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                {record.category} · {familyLabel}
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-tight text-ink">
                {record.names.common}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-ink-muted">
                {record.names.scientific}
              </p>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-ink">
                {record.summary}
              </p>

              {record.names.synonyms.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-subtle">
                  <span className="font-semibold text-ink">Common & regional names:</span>
                  <span>{record.names.synonyms.join(' · ')}</span>
                </div>
              )}

              {record.inMyGarden && (
                <div className="mt-6">
                  <a
                    href="https://shahjahankabir22459-ship-it.github.io/my-garden/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-leaf px-4 py-2.5 text-xs font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright"
                  >
                    See {record.names.common} in My Garden
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-rule bg-card shadow-sm">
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

      {/* Full Encyclopedia Article Layout */}
      <div className="mx-auto max-w-[1160px] px-6 pt-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:items-start">
          {/* Main Reading Column */}
          <div className="min-w-0">
            {/* Table of Contents */}
            <nav
              aria-label="Article contents"
              className="mb-10 rounded-xl border border-rule bg-surface/70 px-5 py-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                Contents
              </p>
              <ol className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink">
                {record.sections.map((sec, idx) => (
                  <li key={sec.id}>
                    <a
                      href={`#section-${sec.id}`}
                      className="hover:text-leaf hover:underline underline-offset-4 transition-colors"
                    >
                      <span className="mr-1 font-mono text-ink-subtle">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Full Article Sections */}
            <div className="space-y-12">
              {record.sections.map(sec => (
                <section
                  key={sec.id}
                  id={`section-${sec.id}`}
                  className="scroll-mt-24 border-b border-rule/70 pb-10 last:border-b-0"
                >
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-ink lg:text-[1.75rem]">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.length > 0 && (
                    <div className="mt-4 max-w-2xl space-y-4 text-[15.5px] leading-[1.8] text-ink-muted">
                      {sec.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  )}

                  {/* Detailed Scientific Classification Table */}
                  {sec.id === 'classification' && (
                    <div className="mt-5 max-w-xl overflow-hidden rounded-xl border border-rule bg-card">
                      <dl className="divide-y divide-rule text-sm">
                        {Object.entries(record.classification).map(([rank, value]) => (
                          <div key={rank} className="grid grid-cols-[140px_1fr] gap-4 px-5 py-3">
                            <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                              {rank}
                            </dt>
                            <dd className={`font-medium text-ink ${rank === 'Genus' || rank === 'Species' ? 'italic' : ''}`}>
                              {value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {/* Supporting Bullet List */}
                  {sec.id !== 'classification' && sec.bullets.length > 0 && (
                    <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-muted">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {/* Notable Fact Box */}
                  {sec.note && (
                    <div className="mt-5 max-w-2xl rounded-xl border border-rule bg-surface px-5 py-4 text-sm leading-relaxed text-ink">
                      {sec.note}
                    </div>
                  )}

                  {/* Dedicated Button to Full Companion Topic Article */}
                  {sec.topicLink && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {sec.topicLink.live ? (
                        <a
                          href={sec.topicLink.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-rule bg-card px-4 py-2.5 text-xs font-semibold text-leaf transition-colors hover:border-leaf hover:bg-surface"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {sec.topicLink.buttonLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTopic({ section: sec, link: sec.topicLink! })}
                          className="inline-flex items-center gap-2 rounded-lg border border-rule bg-card px-4 py-2.5 text-xs font-semibold text-leaf transition-colors hover:border-leaf hover:bg-surface"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          {sec.topicLink.buttonLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <span className="text-xs text-ink-subtle">
                        on {sec.topicLink.siteName}
                      </span>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Related Species */}
            {related.length > 0 && (
              <section className="mt-12 border-t border-rule pt-10">
                <h2 className="font-serif text-2xl font-medium text-ink">Related Plants</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {related.map(item => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => onSelectSlug(item.slug)}
                      className="group overflow-hidden rounded-xl border border-rule bg-card text-left transition-all hover:border-leaf/60"
                    >
                      <BotanicalCover
                        name={item.name}
                        sci={item.sci}
                        category={item.cat}
                        heroImage={item.heroImage}
                        accent={item.accent}
                        surface={item.surface}
                        compact
                        className="aspect-[4/3] w-full"
                      />
                      <div className="p-4">
                        <p className="font-serif text-base font-medium text-ink group-hover:text-leaf transition-colors">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs italic text-ink-subtle">{item.sci}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Infobox Sidebar */}
          <aside className="sticky top-24 overflow-hidden rounded-2xl border border-rule bg-card shadow-xs">
            <div className="px-5 py-4 text-white" style={{ backgroundColor: record.theme.accent }}>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/85">
                Botanical Profile
              </p>
              <p className="mt-1 font-serif text-xl font-medium leading-tight">
                {record.names.common}
              </p>
              <p className="mt-0.5 text-xs italic text-white/85">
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
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* Full Topic Companion Article Drawer */}
      {activeTopic && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-rule bg-paper p-7 shadow-2xl"
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeTopic.link.buttonLabel}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf">
                  {activeTopic.link.siteName} · {record.names.common}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                  {activeTopic.section.heading}
                </h3>
                <p className="mt-0.5 text-xs italic text-ink-subtle">
                  {record.names.scientific}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close topic reader"
                className="rounded-lg border border-rule bg-card p-2 text-ink-subtle hover:border-leaf hover:text-ink transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-[15px] leading-[1.8] text-ink-muted">
              <p className="rounded-xl border border-rule bg-surface px-4 py-3 text-sm text-ink">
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

            <div className="mt-auto border-t border-rule pt-6">
              <p className="text-xs text-ink-subtle">
                Dedicated companion article address:
              </p>
              <p className="mt-1 font-mono text-xs text-leaf break-all">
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
