import { FormEvent, useState } from 'react';
import {
  DaughterSite,
  ROUTING_STRATEGIES,
  RoutingStrategy,
} from '../data/ecosystem';
import { Plus, Trash2 } from 'lucide-react';

interface EcosystemMapProps {
  daughters: DaughterSite[];
  routing: RoutingStrategy;
  onRoutingChange: (next: RoutingStrategy) => void;
  onToggleDaughter: (id: string) => void;
  onAddDaughter: (site: DaughterSite) => void;
  onRemoveDaughter: (id: string) => void;
}

const STRATEGIES: RoutingStrategy[] = ['subdomains', 'subpaths', 'multi-domain'];

export function EcosystemMap({
  daughters,
  routing,
  onRoutingChange,
  onToggleDaughter,
  onAddDaughter,
  onRemoveDaughter,
}: EcosystemMapProps) {
  const [selectedId, setSelectedId] = useState<string>('my-garden');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newRole, setNewRole] = useState('');

  const selected = daughters.find(d => d.id === selectedId) || daughters[0];
  const routeMeta = ROUTING_STRATEGIES[routing];

  const getUrl = (site: DaughterSite) =>
    routing === 'subdomains'
      ? site.subdomain
      : routing === 'subpaths'
        ? site.subpath
        : site.customDomain;

  const activeCount = daughters.filter(d => d.enabled).length;

  // Radial coordinates for clean hub-and-spoke SVG diagram
  const centerX = 320;
  const centerY = 230;
  const radiusX = 225;
  const radiusY = 158;

  const positioned = daughters.map((site, i) => {
    const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / daughters.length;
    return {
      site,
      x: centerX + Math.cos(angle) * radiusX,
      y: centerY + Math.sin(angle) * radiusY,
    };
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = newName.trim();
    const cleanSlug = (newSlug.trim() || trimmedName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!trimmedName || !cleanSlug) return;
    if (daughters.some(d => d.slug === cleanSlug || d.id === cleanSlug)) return;

    const custom: DaughterSite = {
      id: `custom-${cleanSlug}`,
      name: trimmedName,
      slug: cleanSlug,
      subdomain: `${cleanSlug}.plantipedia.org`,
      subpath: `plantipedia.org/${cleanSlug}`,
      customDomain: `${cleanSlug}.org`,
      status: 'Custom',
      role: newRole.trim() || 'Satellite Wing',
      summary: `Custom daughter website attached to the Plantipedia mothership registry under the ${cleanSlug} namespace.`,
      audience: 'Dedicated topical audience sharing canonical species slugs.',
      sharedPackages: ['@plantipedia/core', '@plantipedia/tokens', '@plantipedia/nav'],
      dataContract: `Reads base species registry; stores custom attributes under extensions.${cleanSlug}.`,
      accentHex: '#14532d',
      enabled: true,
      seedCategories: [],
    };
    onAddDaughter(custom);
    setSelectedId(custom.id);
    setNewName('');
    setNewSlug('');
    setNewRole('');
    setShowAddForm(false);
  };

  return (
    <section id="ecosystem" className="scroll-mt-20 border-t border-rule py-20 lg:py-24 bg-limestone/45">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-subtle">
              04 · Mothership & Daughter Topology
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink lg:text-[2.5rem] lg:leading-[1.12]">
              One botanical core, many focused daughter sites
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Your GitHub account already holds four interconnected repositories. Instead of letting
              each diverge into isolated HTML, promote{' '}
              <span className="font-medium text-ink">plantipedia-upgrade</span> as the canonical
              mothership registry and attach <span className="font-medium text-ink">my-garden</span>,{' '}
              <span className="font-medium text-ink">abiogenesis</span>, and future wings around it.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-subtle">
              URL Strategy
            </span>
            <div
              className="flex items-center gap-1 rounded-lg bg-parchment/80 p-1"
              role="group"
              aria-label="Choose URL routing strategy"
            >
              {STRATEGIES.map(id => {
                const active = routing === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onRoutingChange(id)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      active ? 'bg-paper text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {ROUTING_STRATEGIES[id].label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-y border-rule py-5 md:grid-cols-3 text-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Search Authority
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">{routeMeta.seoNote}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Accounts & Sessions
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">{routeMeta.ssoNote}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Deployment & Best Fit
            </p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
              {routeMeta.recommendation}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          {/* Interactive Hub-and-Spoke Map */}
          <div className="rounded-xl border border-rule bg-paper p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="text-xs text-ink-subtle">
                <span className="font-mono tabular-nums text-ink">{activeCount}</span> active
                daughters · select any node to inspect its contract
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm(v => !v)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-rule bg-limestone/60 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-limestone"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Daughter
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleSubmit}
                className="mb-5 grid gap-3 rounded-lg border border-rule bg-limestone/50 p-4 sm:grid-cols-3"
              >
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="Site name (e.g. Orchid Lab)"
                  className="rounded-md border border-rule bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
                />
                <input
                  type="text"
                  value={newSlug}
                  onChange={e => setNewSlug(e.target.value)}
                  placeholder="Slug (e.g. orchids)"
                  className="rounded-md border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newRole}
                    onChange={e => setNewRole(e.target.value)}
                    placeholder="Role / focus"
                    className="min-w-0 flex-1 rounded-md border border-rule bg-paper px-3 py-2 text-xs text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="whitespace-nowrap shrink-0 rounded-md bg-forest px-3 py-2 text-xs font-medium text-paper hover:bg-forest-deep transition-colors"
                  >
                    Save
                  </button>
                </div>
              </form>
            )}

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 640 460"
                className="mx-auto block w-full max-w-[640px]"
                role="img"
                aria-label="Plantipedia mothership and daughter website topology diagram"
              >
                {/* Concentric archival guide ellipses */}
                <ellipse
                  cx={centerX}
                  cy={centerY}
                  rx={radiusX}
                  ry={radiusY}
                  fill="none"
                  stroke="#d9d1c2"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <ellipse
                  cx={centerX}
                  cy={centerY}
                  rx={128}
                  ry={92}
                  fill="none"
                  stroke="#e8e1d4"
                  strokeWidth="1"
                />

                {/* Spokes */}
                {positioned.map(({ site, x, y }) => {
                  const isSelected = selected?.id === site.id;
                  return (
                    <line
                      key={`line-${site.id}`}
                      x1={centerX}
                      y1={centerY}
                      x2={x}
                      y2={y}
                      stroke={site.enabled ? (isSelected ? '#14532d' : '#a8a29e') : '#d6d3d1'}
                      strokeWidth={isSelected ? 2 : 1.1}
                      strokeDasharray={site.enabled ? undefined : '4 4'}
                    />
                  );
                })}

                {/* Mothership Center Node */}
                <g transform={`translate(${centerX}, ${centerY})`}>
                  <rect
                    x={-88}
                    y={-40}
                    width={176}
                    height={80}
                    rx={12}
                    fill="#14532d"
                  />
                  <text
                    y={-11}
                    textAnchor="middle"
                    className="fill-[#e6efe9] font-serif text-[16px] font-medium"
                  >
                    Plantipedia Core
                  </text>
                  <text
                    y={9}
                    textAnchor="middle"
                    className="fill-[#c7dfd0] font-mono text-[10px]"
                  >
                    plantipedia.org
                  </text>
                  <text
                    y={26}
                    textAnchor="middle"
                    className="fill-[#a9ccb5] font-sans text-[10px]"
                  >
                    107 Species · Canonical API
                  </text>
                </g>

                {/* Daughter Nodes */}
                {positioned.map(({ site, x, y }) => {
                  const isSelected = selected?.id === site.id;
                  const label = site.name.length > 20 ? `${site.name.slice(0, 19)}…` : site.name;
                  return (
                    <g
                      key={site.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => setSelectedId(site.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${site.name}`}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(site.id);
                        }
                      }}
                    >
                      <rect
                        x={-78}
                        y={-30}
                        width={156}
                        height={60}
                        rx={8}
                        fill={isSelected ? '#e6efe9' : site.enabled ? '#fbf9f5' : '#f2eee6'}
                        stroke={isSelected ? '#14532d' : site.enabled ? '#c9c0b0' : '#d6d3d1'}
                        strokeWidth={isSelected ? 1.8 : 1}
                      />
                      <text
                        y={-8}
                        textAnchor="middle"
                        fill={site.enabled ? '#1c1917' : '#78716c'}
                        className="font-serif text-[13px] font-medium"
                      >
                        {label}
                      </text>
                      <text
                        y={10}
                        textAnchor="middle"
                        fill={site.enabled ? '#57534e' : '#a8a29e'}
                        className="font-mono text-[9.5px]"
                      >
                        {site.enabled ? `/${site.slug}` : 'Planned · Off'}
                      </text>
                      <text
                        y={22}
                        textAnchor="middle"
                        fill="#78716c"
                        className="font-sans text-[8.8px]"
                      >
                        {site.status}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Selected Daughter Dossier */}
          {selected && (
            <div className="rounded-xl border border-rule bg-paper p-7">
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
                <div>
                  <p className="text-xs text-ink-subtle">
                    {selected.status}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    {selected.role}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-ink">
                    {selected.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-forest">{getUrl(selected)}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleDaughter(selected.id)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected.enabled
                        ? 'bg-forest text-paper hover:bg-forest-deep'
                        : 'border border-rule bg-limestone text-ink hover:bg-parchment'
                    }`}
                  >
                    {selected.enabled ? 'Included' : 'Enable'}
                  </button>
                  {selected.status === 'Custom' && (
                    <button
                      type="button"
                      onClick={() => {
                        onRemoveDaughter(selected.id);
                        setSelectedId('my-garden');
                      }}
                      aria-label={`Remove ${selected.name}`}
                      className="rounded-md border border-rule p-1.5 text-ink-subtle hover:text-rust transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Purpose & Context
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-ink-muted">{selected.summary}</dd>
                </div>

                {selected.repoName && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                      Existing Repository
                    </dt>
                    <dd className="mt-1 font-mono text-xs text-ink">{selected.repoName}</dd>
                  </div>
                )}

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Primary Audience
                  </dt>
                  <dd className="mt-1 text-ink-muted">{selected.audience}</dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Data Contract
                  </dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">{selected.dataContract}</dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                    Shared Workspace Packages
                  </dt>
                  <dd className="mt-1.5 font-mono text-xs leading-relaxed text-ink">
                    {selected.sharedPackages.join('  ·  ')}
                  </dd>
                </div>

                {selected.seedCategories.length > 0 && (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                      Existing Seed Categories from Catalog
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {selected.seedCategories.join(' · ')}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
