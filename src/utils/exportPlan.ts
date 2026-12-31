import {
  AUDIT_FINDINGS,
  DaughterSite,
  MONOREPO_TREE,
  REPO_SUMMARY,
  ROADMAP_TASKS,
  ROUTING_STRATEGIES,
  RoutingStrategy,
} from '../data/ecosystem';

export function buildBlueprintMarkdown(
  daughters: DaughterSite[],
  routing: RoutingStrategy,
  completedIds: string[],
): string {
  const activeDaughters = daughters.filter(d => d.enabled);
  const routeMeta = ROUTING_STRATEGIES[routing];
  const urlFor = (d: DaughterSite) =>
    routing === 'subdomains' ? d.subdomain : routing === 'subpaths' ? d.subpath : d.customDomain;

  const auditLines = AUDIT_FINDINGS.map(
    f => `- **[${f.severity}] ${f.title}** (\`${f.evidence}\`)  \n  ${f.remediation}`,
  ).join('\n');

  const daughterLines = activeDaughters
    .map(
      d =>
        `- **${d.name}** (\`${urlFor(d)}\`) — ${d.status} · ${d.role}  \n  ${d.summary}  \n  Shared: ${d.sharedPackages.join(', ')}`,
    )
    .join('\n');

  const roadmapLines = [1, 2, 3, 4]
    .map(phase => {
      const tasks = ROADMAP_TASKS.filter(t => t.phase === phase);
      if (!tasks.length) return '';
      return `### Phase ${phase}: ${tasks[0].phaseTitle} (${tasks[0].phaseWindow})\n${tasks
        .map(t => `- [${completedIds.includes(t.id) ? 'x' : ' '}] ${t.title} — *${t.deliverable}*`)
        .join('\n')}`;
    })
    .join('\n\n');

  return `# Plantipedia Mothership Ecosystem Blueprint

Inspected Repository: ${REPO_SUMMARY.githubUrl}
Snapshot Date: December 23, 2026
Seed Catalog (Phase 0): ${REPO_SUMMARY.totalSpecies} species (${REPO_SUMMARY.staticArticles} static HTML files + ${REPO_SUMMARY.dynamicProfiles} dynamic stubs to migrate)
Target Scope: All of plant life (~390,000+ known species)
Core Architecture: Single \`template.html\` + prefix-sharded \`data/species/{a}/{ab}/{slug}.json\`
Routing Strategy: ${routeMeta.label} (${routeMeta.headline})

---

## 1. Repository Audit Summary

${auditLines}

---

## 2. Ecosystem Topology (${activeDaughters.length} Active Properties)

Mothership Core: \`plantipedia.org\`

${daughterLines}

### Routing Trade-Off (${routeMeta.label})
- SEO: ${routeMeta.seoNote}
- Auth / SSO: ${routeMeta.ssoNote}
- Deployment: ${routeMeta.deployNote}
- Recommendation: ${routeMeta.recommendation}

---

## 3. Target Monorepo Architecture

\`\`\`text
${MONOREPO_TREE}
\`\`\`

---

## 4. Phased Migration Roadmap (${completedIds.length}/${ROADMAP_TASKS.length} Completed)

${roadmapLines}
`;
}

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
