function getSpeciesPath(slug) {
  const clean = String(slug || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const a = clean[0] || '_';
  const ab = clean.slice(0, 2).padEnd(2, '_');
  return `./data/species/${a}/${ab}/${clean}.json`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function boot() {
  const root = document.getElementById('plant-root');
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || 'mango';

  try {
    const res = await fetch(getSpeciesPath(slug));
    if (!res.ok) throw new Error(`Article not found for "${slug}"`);
    const data = await res.json();

    document.documentElement.style.setProperty('--accent', data.theme.accent);
    document.documentElement.style.setProperty('--surface', data.theme.surface);
    document.documentElement.style.setProperty('--ink', data.theme.ink);
    document.title = `${data.names.common} (${data.names.scientific}) | Plantipedia`;

    const grid = el('div', 'grid');
    const main = el('article');
    main.append(
      el('h1', '', data.names.common),
      el('p', 'sci', data.names.scientific),
      el('p', 'summary', data.summary),
    );

    for (const sec of data.sections || []) {
      const section = el('section');
      section.id = sec.id;
      section.append(el('h2', '', sec.heading));
      for (const p of sec.paragraphs || []) section.append(el('p', '', p));
      if (sec.bullets?.length) {
        const ul = el('ul');
        for (const b of sec.bullets) ul.append(el('li', '', b));
        section.append(ul);
      }
      if (sec.topicLink) {
        const a = el('a', '', `${sec.topicLink.buttonLabel} →`);
        a.href = sec.topicLink.url;
        a.target = '_blank';
        a.rel = 'noreferrer';
        a.style.cssText = 'display:inline-block;margin-top:8px;font-weight:600;color:var(--accent);';
        section.append(a);
      }
      main.append(section);
    }

    const aside = el('aside', 'box');
    const head = el('div', 'box-head');
    head.append(el('strong', '', data.names.common));
    const dl = el('dl');
    for (const [k, v] of Object.entries(data.quickFacts || {})) {
      dl.append(el('dt', '', k), el('dd', '', v));
    }
    aside.append(head, dl);
    grid.append(main, aside);
    root.replaceChildren(grid);
  } catch (err) {
    root.replaceChildren(el('p', '', err.message));
  }
}

boot();
