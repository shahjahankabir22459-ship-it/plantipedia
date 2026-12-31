import { useState } from 'react';
import { STARTER_REPO_FILES } from '../data/starterFiles';
import { downloadTextFile } from '../utils/exportPlan';
import { Check, Copy, Download } from 'lucide-react';

export function StarterFilesSection() {
  const [activeId, setActiveId] = useState(STARTER_REPO_FILES[0].id);
  const [copied, setCopied] = useState(false);

  const file = STARTER_REPO_FILES.find(f => f.id === activeId) || STARTER_REPO_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(file.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const filename = file.path.split('/').pop() || file.label;
    downloadTextFile(filename, file.content, 'text/plain;charset=utf-8');
  };

  return (
    <section id="files" className="scroll-mt-20 border-t border-rule py-20 lg:py-24 bg-limestone/45">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
            02 · Drop-In Starter Architecture
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
            Five files to convert Plantipedia to JSON-first
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            These files fit directly into your existing zero-build Express repository right now. No
            heavy framework required on day one—just one universal{' '}
            <span className="font-mono text-[13px] text-ink">template.html</span>, a safe renderer,
            a JSON Schema validator, a migration script for your current 107 seed entries, and an
            automated shard/sitemap builder.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[290px_1fr] lg:items-start">
          <div className="space-y-2" role="tablist" aria-label="Starter repository files">
            {STARTER_REPO_FILES.map(item => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors ${
                    active
                      ? 'border-forest bg-paper text-ink'
                      : 'border-rule bg-paper/60 text-ink-muted hover:bg-paper hover:text-ink'
                  }`}
                >
                  <p className="font-mono text-xs font-medium text-ink">{item.path}</p>
                  <p className="mt-1 text-xs leading-snug text-ink-subtle">{item.role}</p>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 overflow-hidden rounded-xl border border-rule bg-[#162019] text-[#e6ede8]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 text-xs">
              <div className="min-w-0">
                <span className="font-mono font-medium text-white">{file.path}</span>
                <span className="ml-2 text-[#9eb3a4] hidden sm:inline">· {file.role}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white/20 transition-colors"
                >
                  {copied ? <Check className="h-3 w-3 text-[#a5ff9b]" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded bg-[#23412d] px-2.5 py-1 text-[11px] font-medium text-[#e6ede8] hover:bg-[#2f553c] transition-colors"
                >
                  <Download className="h-3 w-3" />
                  Download
                </button>
              </div>
            </div>
            <pre className="max-h-[540px] overflow-auto p-5 font-mono text-[12px] leading-relaxed">
              {file.content}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
