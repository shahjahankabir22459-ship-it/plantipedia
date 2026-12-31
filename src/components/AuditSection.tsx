import { useMemo, useState } from 'react';
import { AUDIT_FINDINGS, AuditSeverity } from '../data/ecosystem';
import { ChevronDown, ChevronUp } from 'lucide-react';

type FilterOption = 'All' | AuditSeverity;
const FILTERS: FilterOption[] = ['All', 'Critical', 'Architecture', 'SEO & Media', 'Strength'];

const SEVERITY_STYLE: Record<AuditSeverity, string> = {
  Critical: 'text-[#9a3412]',
  Architecture: 'text-[#7c5218]',
  'SEO & Media': 'text-[#44403c]',
  Strength: 'text-[#14532d]',
};

export function AuditSection() {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [expandedId, setExpandedId] = useState<string>('fork-url-drift');

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: AUDIT_FINDINGS.length,
      Critical: 0,
      Architecture: 0,
      'SEO & Media': 0,
      Strength: 0,
    };
    for (const f of AUDIT_FINDINGS) {
      map[f.severity] += 1;
    }
    return map;
  }, []);

  const visible = useMemo(
    () => (filter === 'All' ? AUDIT_FINDINGS : AUDIT_FINDINGS.filter(f => f.severity === filter)),
    [filter],
  );

  return (
    <section id="audit" className="scroll-mt-20 border-t border-rule py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              06 · Original Repository Audit
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              What stands ready, and what blocks scaling
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Every finding below was measured directly from the cloned source of{' '}
              <span className="font-mono text-[13px] text-ink">plantipedia-upgrade</span>. The core
              taxonomy and search logic are unusually clean, while hardcoded fork origins, duplicated
              HTML shells, and external image hotlinks will slow down a multi-site ecosystem.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-limestone p-1"
            role="tablist"
            aria-label="Filter audit findings"
          >
            {FILTERS.map(option => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-paper text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option}
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-ink-subtle">
                    {counts[option]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 border-t border-rule">
          {visible.map((finding, index) => {
            const isOpen = expandedId === finding.id;
            return (
              <div key={finding.id} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : finding.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:bg-limestone/40 px-2 -mx-2 rounded-sm"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
                      <span className="font-mono tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${SEVERITY_STYLE[finding.severity]}`}>
                        {finding.severity}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11.5px] text-ink-subtle">
                        {finding.evidence}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-medium text-ink group-hover:text-forest transition-colors">
                      {finding.title}
                    </h3>
                  </div>

                  <span className="mt-2 shrink-0 text-ink-subtle group-hover:text-ink transition-colors">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="grid gap-8 pb-8 pt-1 md:grid-cols-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                        Observed State
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {finding.detail}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                        Mothership Impact
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {finding.ecosystemImpact}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                        Recommended Action
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink font-medium">
                        {finding.remediation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
