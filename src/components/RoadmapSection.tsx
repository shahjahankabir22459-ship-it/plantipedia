import { ROADMAP_TASKS } from '../data/ecosystem';
import { Check } from 'lucide-react';

interface RoadmapSectionProps {
  completedIds: string[];
  onToggleTask: (id: string) => void;
  onResetProgress: () => void;
}

export function RoadmapSection({
  completedIds,
  onToggleTask,
  onResetProgress,
}: RoadmapSectionProps) {
  const total = ROADMAP_TASKS.length;
  const doneCount = completedIds.length;
  const percent = Math.round((doneCount / total) * 100);

  return (
    <section id="roadmap" className="scroll-mt-20 border-t border-rule py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              05 · Execution Sequence
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              A four-phase plan from static repo to ecosystem
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Check off milestones as you execute them—progress saves locally in your browser and
              updates your exported Markdown blueprint.
            </p>
          </div>

          <div className="w-full max-w-xs">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-medium text-ink tabular-nums">
                {doneCount} of {total} milestones complete
              </span>
              <button
                type="button"
                onClick={onResetProgress}
                className="text-ink-subtle hover:text-ink underline underline-offset-4 transition-colors"
              >
                Reset
              </button>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-parchment">
              <div
                className="h-full rounded-full bg-forest transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {[1, 2, 3, 4].map(phase => {
            const tasks = ROADMAP_TASKS.filter(t => t.phase === phase);
            const phaseDone = tasks.filter(t => completedIds.includes(t.id)).length;
            return (
              <div key={phase} className="border-t border-rule pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-ink-subtle">
                      Phase 0{phase} · {tasks[0].phaseWindow}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
                      {tasks[0].phaseTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-ink-subtle">
                    {phaseDone}/{tasks.length}
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {tasks.map(task => {
                    const checked = completedIds.includes(task.id);
                    return (
                      <li key={task.id}>
                        <button
                          type="button"
                          onClick={() => onToggleTask(task.id)}
                          aria-pressed={checked}
                          className="group flex w-full items-start gap-3.5 rounded-lg border border-rule bg-paper p-4 text-left transition-colors hover:border-forest/50"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? 'border-forest bg-forest text-paper'
                                : 'border-rule bg-limestone/40 group-hover:border-forest'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-medium leading-snug ${
                                checked ? 'text-ink-subtle line-through' : 'text-ink'
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                              {task.detail}
                            </p>
                            <p className="mt-2 font-mono text-[11px] text-forest">
                              Output: {task.deliverable}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
