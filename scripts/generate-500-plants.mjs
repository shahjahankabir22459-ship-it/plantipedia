import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NEW_SPECIES } from './new-species-list.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PLANTS_DIR = path.join(ROOT, 'public', 'data', 'plants');

const UA = 'PlantipediaBot/1.0 (https://github.com/shahjahankabir22459-ship-it/plantipedia; educational encyclopedia)';
const TARGET_TOTAL_PHOTOS = 5;
const MIN_TOTAL_PHOTOS = 2;
const UPDATED_AT = '2027-01-01';

const CATEGORY_THEMES = {
  'flowering-plants': { accent: '#be123c', surface: '#fff1f3', ink: '#59081d' },
  'fruit-plants': { accent: '#c26b0c', surface: '#fef5e8', ink: '#5c2f05' },
  'trees-palms': { accent: '#166534', surface: '#edf7f0', ink: '#0c3b1e' },
  'herbs-shrubs': { accent: '#15803d', surface: '#eef9f1', ink: '#0b3d1e' },
  'succulents-cacti': { accent: '#b45309', surface: '#fdf4eb', ink: '#572804' },
  'indoor-climbers': { accent: '#0f766e', surface: '#effaf8', ink: '#073c38' },
};

const PLANT_TYPES = {
  'Flowering Plant': 'Flowering perennial or annual herb',
  'Flowering Shrub': 'Flowering shrub',
  'Flowering Climber': 'Flowering climbing vine',
  'Flowering Tree': 'Flowering tree',
  'Aquatic Plant': 'Aquatic flowering plant',
  'Fruit Tree': 'Fruit-bearing tree',
  'Fruit Plant': 'Fruit-bearing plant',
  'Fruit Shrub': 'Fruit-bearing shrub',
  'Fruit Climber': 'Fruit-bearing climbing vine',
  'Fruit Cactus': 'Fruit-bearing cactus',
  'Fruit Palm': 'Fruit-bearing palm',
  Tree: 'Woody tree',
  'Medicinal Tree': 'Aromatic and medicinal tree',
  Palm: 'Palm tree',
  Herb: 'Herbaceous plant',
  'Medicinal Herb': 'Medicinal herb',
  'Medicinal Plant': 'Medicinal perennial plant',
  'Vegetable Plant': 'Cultivated vegetable plant',
  Grass: 'Grass (Poaceae or fibre crop)',
  'Succulent Plant': 'Succulent plant',
  'Succulent Shrub': 'Woody succulent shrub',
  'Indoor Plant': 'Ornamental foliage plant',
};

const REJECT_PATTERNS = [
  /logo/i,
  /icon/i,
  /flag/i,
  /\bmap\b/i,
  /distribution/i,
  /range[_\s-]?map/i,
  /coat[_\s-]?of[_\s-]?arms/i,
  /stamp/i,
  /diagram/i,
  /chart/i,
  /graph/i,
  /drawing/i,
  /illustration/i,
  /herbarium/i,
  /specimen/i,
  /k[öo]hler/i,
  /curtis/i,
  /sowerby/i,
  /bluff/i,
  /commons-logo/i,
  /wikispecies/i,
  /question[_\s-]?book/i,
  /symbol/i,
  /edit-clear/i,
  /ambox/i,
  /stub/i,
  /nuvola/i,
  /oojs/i,
  /red[_\s-]?pencil/i,
  /button/i,
  /arrow/i,
  /compass/i,
  /globe/i,
  /wiki/i,
  /painting/i,
  /watercolor/i,
  /watercolour/i,
  /etching/i,
  /lithograph/i,
  /engraving/i,
  /plate[_\s-]/i,
  /\bpl\.[_\s-]/i,
  /botanical[_\s-]?magazine/i,
  /botanica/i,
  /acta[_\s-]?eruditorum/i,
  /beic/i,
  /flora[_\s-]?batava/i,
  /kew/i,
  /schema/i,
  /structure/i,
  /molecule/i,
  /chemical/i,
  /formula/i,
  /nutrit/i,
  /coin/i,
  /banknote/i,
  /medal/i,
  /emblem/i,
  /crest/i,
  /seal/i,
  /poster/i,
  /cover/i,
  /book/i,
  /manuscript/i,
  /signature/i,
  /portrait/i,
  /statue/i,
  /plaque/i,
  /sign[_\s-]/i,
  /collage/i,
  /montage/i,
  /disambig/i,
  /padlock/i,
  /semi-protection/i,
  /loudspeaker/i,
  /speaker/i,
  /video/i,
  /audio/i,
  /zoom/i,
  /magnifying/i,
  /taxobox/i,
  /status[_\s-]?iucn/i,
  /iucn/i,
  /exhibit/i,
  /microscop/i,
  /cross[_\s-]?section/i,
  /chromosome/i,
  /phylogen/i,
  /cladogram/i,
  /banner/i,
  /\b(1[5-8]\d{2}|19[0-5]\d)\b/,
  /lamaw/i,
  /smoothie/i,
  /salad/i,
  /soup/i,
  /curry/i,
  /cooked/i,
  /fried/i,
  /roasted/i,
  /baked/i,
  /cake/i,
  /dessert/i,
  /ice[_\s-]?cream/i,
  /guacamole/i,
  /toast/i,
  /recipe/i,
  /dish/i,
  /pickle/i,
  /\bjam\b/i,
  /jelly/i,
  /bottle/i,
  /cosmetic/i,
  /shampoo/i,
  /soap/i,
  /powder/i,
  /capsule/i,
  /tablet/i,
  /supermarket/i,
  /grocery/i,
  /warehouse/i,
  /factory/i,
  /museum/i,
  /library/i,
  /page[_\s-]?\d/i,
  /flag_of/i,
  /locator/i,
  /world_map/i,
  /cuisin/i,
  /market_stall/i,
];

const toSlug = s =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function isGoodFilename(title) {
  if (!/^File:/i.test(title)) return false;
  if (!/\.(jpe?g|png)$/i.test(title)) return false;
  const clean = title.replace(/^File:/i, '');
  if (clean.length < 6) return false;
  return !REJECT_PATTERNS.some(re => re.test(clean));
}

function normalizeKey(str) {
  return decodeURIComponent(String(str || ''))
    .toLowerCase()
    .replace(/^file:/, '')
    .replace(/^.*[\\/]/, '')
    .replace(/^\d+px-/, '')
    .replace(/\?.*$/, '')
    .replace(/[^a-z0-9]/g, '');
}

function stripUtm(url) {
  return String(url || '').replace(/\?utm_.*$/i, '');
}

function cleanCaption(fileTitle, commonName) {
  let c = fileTitle
    .replace(/^File:/i, '')
    .replace(/\.(jpe?g|png)$/i, '')
    .replaceAll('_', ' ')
    .replace(/^\d{4}-\d{2}-\d{2}(?:\s+\d{2}[.:]\d{2}(?:[.:]\d{2})?)?\s*/g, '')
    .replace(/\bStarr[- ]\d+[- ]\d+\b/gi, '')
    .replace(/\b(IMG|DSC|DSCN|PXL|DCIM)[- _]?\d+\b/gi, '')
    .replace(/\(\d+\)/g, '')
    .replace(/\s+\d{8}(?:_\d+)?\b/g, '')
    .replace(/\s+[A-Z]$/g, '')
    .replace(/\s+\d{1,2}$/g, '')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
  if (!c || c.length < 5 || /^[\d\s-]+$/.test(c)) {
    return commonName;
  }
  if (c.length > 78) c = c.slice(0, 75).trimEnd() + '…';
  return c;
}

function cleanProse(text) {
  return String(text || '')
    .replace(/\[\s*(?:citation needed|clarification needed|verify|note \d+|who\?|when\?|dubious)\s*\]/gi, '')
    .replace(/\[\d+\]/g, '')
    // Remove pronunciation / IPA inside parentheses only when clearly IPA/audio markers exist
    .replace(/\([^)]*(?:pronunciation:|listen|ˈ|ˌ|ə|ɛ|ɔ|ɪ|ʊ|ʃ|ʒ|ŋ|θ|ð|ɑː|iː|uː)[^)]*\)/gi, '')
    // Remove empty or punctuation-only parentheses left behind
    .replace(/\(\s*[;,:\s]*\)/g, '')
    .replace(/\(\s*;\s*/g, '(')
    .replace(/;\s*\)/g, ')')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/ {2,}/g, ' ')
    .replace(/\u00a0/g, ' ')
    .trim();
}

const ABBREV_END = /\b(?:Mr|Mrs|Dr|St|Prof|vs|etc|e\.g|i\.e|cf|var|subsp|ssp|sp|spp|syn|fig|no|ca|approx|cm|mm|in|ft|approx|[A-Z])\.$/i;

function splitSentences(text) {
  const cleaned = cleanProse(text);
  if (!cleaned) return [];
  const sents = [];
  let start = 0;
  let parenDepth = 0;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')' && parenDepth > 0) parenDepth--;
    else if ((ch === '.' || ch === '!' || ch === '?') && parenDepth === 0) {
      const next = cleaned[i + 1];
      const prev = cleaned[i - 1];
      // Do not split decimals or inside numbers
      if (ch === '.' && /\d/.test(prev || '') && /\d/.test(next || '')) continue;
      // Only split when followed by whitespace + capital/quote/bracket, or end of string
      const atEnd = i === cleaned.length - 1;
      const followedBySpace = next === ' ' || next === '\n' || next === '\t';
      if (!atEnd && !followedBySpace) continue;
      const chunk = cleaned.slice(start, i + 1).trim();
      if (ch === '.' && ABBREV_END.test(chunk)) continue;
      if (atEnd) {
        if (chunk.length > 0) sents.push(chunk);
        start = cleaned.length;
        break;
      }
      // Look ahead past spaces
      let j = i + 1;
      while (j < cleaned.length && /\s/.test(cleaned[j])) j++;
      const lead = cleaned[j];
      if (!lead || /[A-Z"“'(0-9]/.test(lead)) {
        if (chunk.length > 0) sents.push(chunk);
        start = j;
        i = j - 1;
      }
    }
  }
  if (start < cleaned.length) {
    const tail = cleaned.slice(start).trim();
    if (tail.length > 0) sents.push(tail);
  }
  return sents.filter(s => s.length > 20);
}

function trimToSentences(text, maxChars = 420, maxSentences = 2) {
  const sents = splitSentences(text);
  if (sents.length === 0) return '';
  let out = '';
  for (let i = 0; i < Math.min(sents.length, maxSentences); i++) {
    const candidate = out ? `${out} ${sents[i]}` : sents[i];
    if (out && candidate.length > maxChars) break;
    out = candidate;
  }
  if (out.length > maxChars + 80) {
    out = out.slice(0, maxChars).replace(/\s+\S*$/, '') + '.';
  }
  return out;
}

function extractNativeRange(text) {
  const clean = cleanProse(text);
  const patterns = [
    /\bnative to\s+([^.;,]{3,65}(?:,\s*[^.;,]{3,40})?)/i,
    /\boriginat(?:ed|es|ing)\s+in\s+([^.;,]{3,65})/i,
    /\bendemic to\s+([^.;,]{3,60})/i,
    /\bindigenous to\s+([^.;,]{3,60})/i,
  ];
  for (const re of patterns) {
    const m = clean.match(re);
    if (m && m[1]) {
      let range = m[1]
        .replace(/\b(?:where it|and is|and has|and was|as well as|including|such as|which is|but is|now found|often)\b.*$/i, '')
        .replace(/\s+/g, ' ')
        .replace(/[,;:\s]+$/, '')
        .trim();
      if (range.length >= 4 && range.length <= 75) {
        return range.charAt(0).toUpperCase() + range.slice(1);
      }
    }
  }
  return null;
}

async function fetchJson(url, retries = 3) {
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        await new Promise(r => setTimeout(r, 700 * (attempt + 1)));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
  return null;
}

function deriveClade(gbif) {
  const cls = String(gbif?.class || '');
  const phylum = String(gbif?.phylum || '');
  if (cls === 'Magnoliopsida') return 'Eudicots';
  if (cls === 'Liliopsida') return 'Monocots';
  if (cls === 'Pinopsida' || cls === 'Ginkgoopsida' || cls === 'Cycadopsida') return 'Gymnosperms';
  if (cls === 'Polypodiopsida' || phylum === 'Pteridophyta') return 'Ferns (Monilophytes)';
  if (phylum === 'Tracheophyta') return 'Vascular plants';
  return cls || phylum || 'Tracheophytes';
}

async function fetchGbifTaxonomy(scientificName) {
  const sciClean = scientificName.replace(/×/g, ' ').replace(/\s+/g, ' ').trim();
  const url = `https://api.gbif.org/v1/species/match?name=${encodeURIComponent(sciClean)}`;
  const data = await fetchJson(url);
  if (!data || data.kingdom !== 'Plantae') {
    const genus = sciClean.split(' ')[0];
    const genusData = await fetchJson(`https://api.gbif.org/v1/species/match?name=${encodeURIComponent(genus)}`);
    if (genusData && genusData.kingdom === 'Plantae') {
      return {
        Kingdom: 'Plantae',
        Clade: deriveClade(genusData),
        Order: genusData.order || null,
        Family: genusData.family || null,
        Genus: genusData.genus || genus,
        Species: scientificName,
      };
    }
    return {
      Kingdom: 'Plantae',
      Clade: 'Tracheophytes',
      Genus: genus,
      Species: scientificName,
    };
  }
  const result = {
    Kingdom: 'Plantae',
    Clade: deriveClade(data),
  };
  if (data.order) result.Order = data.order;
  if (data.family) result.Family = data.family;
  result.Genus = data.genus || sciClean.split(' ')[0];
  result.Species = scientificName;
  return result;
}

async function fetchWikipediaArticleByTitle(title) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
    `&titles=${encodeURIComponent(title)}` +
    '&prop=extracts|pageimages|images&explaintext=1&exsectionformat=wiki&imlimit=45&pithumbsize=960';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return null;
  const page = Object.values(data.query.pages)[0];
  if (!page || page.missing !== undefined) return null;
  const extract = String(page.extract || '').trim();
  if (!extract || /may refer to:/i.test(extract.slice(0, 200))) return null;
  const titles = [];
  if (page.pageimage) titles.push(`File:${page.pageimage}`);
  for (const img of page.images || []) {
    if (img.title) titles.push(img.title);
  }
  return {
    title: page.title,
    extract,
    imageTitles: [...new Set(titles)].filter(isGoodFilename),
  };
}

async function searchWikipediaTitle(query) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json' +
    `&list=search&srlimit=3&srsearch=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);
  return (data?.query?.search || []).map(h => h.title);
}

function parseWikiSections(extract) {
  const sections = [];
  let currentHeading = '__lead__';
  let currentLines = [];

  for (const rawLine of extract.split('\n')) {
    const m = rawLine.match(/^={2,}\s*(.+?)\s*={2,}\s*$/);
    if (m) {
      const text = currentLines.join('\n').trim();
      if (text) sections.push({ heading: currentHeading, level: rawLine.startsWith('===') ? 3 : 2, text });
      currentHeading = m[1].trim();
      currentLines = [];
    } else {
      currentLines.push(rawLine);
    }
  }
  const tail = currentLines.join('\n').trim();
  if (tail) sections.push({ heading: currentHeading, level: 2, text: tail });
  return sections;
}

const SKIP_HEADINGS = /^(see also|references|external links|further reading|notes|sources|gallery|citations|bibliography|footnotes|attributes|links)$/i;

function extractParagraphs(rawText, maxParas = 4, maxLen = 780) {
  const paras = rawText
    .split(/\n+/)
    .map(p => cleanProse(p))
    .filter(p => p.length >= 45 && !/^[\s•*\-—]+$/.test(p) && !/^\{/.test(p));
  const out = [];
  for (const p of paras) {
    if (out.length >= maxParas) break;
    let clipped = p;
    if (clipped.length > maxLen) {
      clipped = trimToSentences(clipped, maxLen, 5);
    }
    if (clipped.length >= 40) out.push(clipped);
  }
  return out;
}

function buildSectionBuckets(wikiSections) {
  const buckets = {
    lead: [],
    description: [],
    taxonomy: [],
    habitat: [],
    ecology: [],
    uses: [],
    cultivation: [],
    facts: [],
  };

  for (const s of wikiSections) {
    if (SKIP_HEADINGS.test(s.heading)) continue;
    const h = s.heading.toLowerCase();
    const paras = extractParagraphs(s.text, 5, 760);
    if (paras.length === 0) continue;

    if (s.heading === '__lead__') {
      buckets.lead.push(...paras);
    } else if (/descript|morpholog|character|appear|anatomy|structure|growth habit|flower|fruit|leaf|leaves|seed|bark|wood/i.test(h)) {
      buckets.description.push(...paras);
    } else if (/taxonom|classif|phylogen|etymolog|naming|nomenclat|name|origin/i.test(h)) {
      if (/etymolog|naming|name/i.test(h)) buckets.facts.push(...paras);
      else buckets.taxonomy.push(...paras);
    } else if (/distribut|habitat|range|geograph|native|spread|invasiv|conservat|climate|zone/i.test(h)) {
      buckets.habitat.push(...paras);
    } else if (/ecolog|pollinat|reproduc|biolog|life cycle|predator|pest|disease|symbio|dispersal/i.test(h)) {
      if (/pest|disease/i.test(h)) buckets.cultivation.push(...paras);
      else buckets.ecology.push(...paras);
    } else if (/use|culinar|food|cook|edib|nutrit|medicin|phytochem|chemist|toxic|poison|economic|commerc|product|application|timber|fiber|fibre|oil|tea|dye|ornament|landscape|garden merit/i.test(h)) {
      buckets.uses.push(...paras);
    } else if (/cultivat|grow|care|propagat|agronom|horticult|harvest|prun|soil|water|plant|product|farm/i.test(h)) {
      buckets.cultivation.push(...paras);
    } else if (/histor|cultur|symbol|myth|folklore|art|literat|religion|tradition|trivia|notable|record|variety|varieties|cultivar/i.test(h)) {
      buckets.facts.push(...paras);
    }
  }

  return buckets;
}

function paragraphsToBullets(paras, maxBullets = 6) {
  const bullets = [];
  for (const p of paras) {
    for (const s of splitSentences(p)) {
      if (bullets.length >= maxBullets) break;
      if (s.length >= 35 && s.length <= 260) {
        bullets.push(s);
      }
    }
    if (bullets.length >= maxBullets) break;
  }
  return bullets;
}

async function getCommonsSearchTitles(query) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    `&list=search&srnamespace=6&srlimit=25&srsearch=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);
  return (data?.query?.search || []).map(h => h.title).filter(isGoodFilename);
}

async function resolveImageInfos(titles, matchHints = []) {
  if (titles.length === 0) return [];
  const batch = titles.slice(0, 25);
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    `&titles=${encodeURIComponent(batch.join('|'))}` +
    '&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=960';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];

  const titleOrder = new Map(batch.map((t, i) => [t.replaceAll('_', ' ').toLowerCase(), i]));
  const items = [];

  for (const page of Object.values(data.query.pages)) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (info.mime !== 'image/jpeg' && info.mime !== 'image/png') continue;
    if (!info.width || !info.height) continue;
    if (info.width < 500 || info.height < 350) continue;
    const ratio = info.width / info.height;
    if (ratio < 0.55 || ratio > 2.25) continue;
    const src = stripUtm(info.thumburl || info.url);
    if (!src || !/^https:\/\//i.test(src)) continue;

    const low = String(page.title || '').toLowerCase();
    const isRelevant = matchHints.some(h => h.length >= 4 && low.includes(h));
    const isJpeg = info.mime === 'image/jpeg';
    const order = titleOrder.get(low.replaceAll('_', ' ')) ?? 99;
    items.push({ title: page.title, src, isRelevant, isJpeg, order, ratio });
  }

  items.sort((a, b) => {
    if (a.isRelevant !== b.isRelevant) return a.isRelevant ? -1 : 1;
    if (a.isJpeg !== b.isJpeg) return a.isJpeg ? -1 : 1;
    const aLand = a.ratio >= 0.9 && a.ratio <= 1.85 ? 0 : 1;
    const bLand = b.ratio >= 0.9 && b.ratio <= 1.85 ? 0 : 1;
    if (aLand !== bLand) return aLand - bLand;
    return a.order - b.order;
  });

  return items;
}

async function fetchSpeciesPhotos(common, sci, wikiTitlesA = [], wikiTitlesB = []) {
  const sciClean = sci.replace(/×/g, ' ').replace(/\s+/g, ' ').trim();
  const genus = (sciClean.split(' ')[0] || '').toLowerCase();
  const commonWord = common.toLowerCase().split(' ')[0];
  const matchHints = [genus, commonWord].filter(Boolean);

  const seenKeys = new Set();
  const picked = [];

  const tryAdd = infoList => {
    for (const info of infoList) {
      if (picked.length >= TARGET_TOTAL_PHOTOS) break;
      const k1 = normalizeKey(info.title);
      const k2 = normalizeKey(info.src);
      if (seenKeys.has(k1) || seenKeys.has(k2)) continue;
      seenKeys.add(k1);
      seenKeys.add(k2);
      const caption = cleanCaption(info.title, common);
      picked.push({
        src: info.src,
        alt: `${common} (${sci}) — ${caption}`,
        caption,
      });
    }
  };

  const combined = [...new Set([...wikiTitlesA, ...wikiTitlesB])];
  if (combined.length > 0) {
    const infos = await resolveImageInfos(combined, matchHints);
    tryAdd(infos);
  }

  if (picked.length < TARGET_TOTAL_PHOTOS) {
    const commonsSci = await getCommonsSearchTitles(sciClean);
    const relevant = commonsSci.filter(t => {
      const low = t.toLowerCase();
      return matchHints.some(h => h.length >= 4 && low.includes(h));
    });
    const infos = await resolveImageInfos(relevant.length > 0 ? relevant : commonsSci, matchHints);
    tryAdd(infos);
  }

  if (picked.length < MIN_TOTAL_PHOTOS) {
    const commonsCommon = await getCommonsSearchTitles(`${common} plant`);
    const infos = await resolveImageInfos(commonsCommon, matchHints);
    tryAdd(infos);
  }

  return picked;
}

function buildArticle(row, idx, gbif, wikiArticle, photos) {
  const [common, sci, category, groups, synonyms] = row;
  const slug = toSlug(common);
  const primaryGroup = groups[0] || 'flowering-plants';
  const theme = CATEGORY_THEMES[primaryGroup] || CATEGORY_THEMES['flowering-plants'];

  const wikiSections = wikiArticle ? parseWikiSections(wikiArticle.extract) : [];
  const buckets = buildSectionBuckets(wikiSections);

  const leadAll = buckets.lead.length > 0 ? buckets.lead : [];
  const summarySource =
    leadAll[0] ||
    `${common} (${sci}) is a species belonging to the botanical family ${gbif.Family || 'Plantae'}.`;
  const summary = trimToSentences(summarySource, 280, 2);

  const introParas =
    leadAll.length > 0
      ? leadAll.slice(0, 3)
      : [
          `${common} (${sci}) is a notable species classified in the genus ${gbif.Genus || sci.split(' ')[0]}${gbif.Family ? ` within the family ${gbif.Family}` : ''}.`,
        ];

  const descriptionParas =
    buckets.description.length > 0
      ? buckets.description.slice(0, 4)
      : introParas.length > 1
        ? [introParas[1]]
        : [];

  const nativeRange =
    extractNativeRange(buckets.habitat.join(' ')) ||
    extractNativeRange(leadAll.join(' '));

  const quickFacts = {};
  if (gbif.Family) quickFacts.Family = gbif.Family;
  if (PLANT_TYPES[category]) quickFacts['Plant type'] = PLANT_TYPES[category];
  if (nativeRange) quickFacts['Native range'] = nativeRange;
  if (gbif.Genus) quickFacts.Genus = gbif.Genus;
  quickFacts['Scientific name'] = sci;
  if (Array.isArray(synonyms) && synonyms.length > 0) {
    quickFacts['Known aliases'] = synonyms.slice(0, 3).join(', ');
  }

  const sections = [
    {
      id: 'introduction',
      heading: 'Introduction',
      paragraphs: introParas,
      bullets: [],
    },
  ];

  if (descriptionParas.length > 0) {
    sections.push({
      id: 'description',
      heading: 'Botanical description',
      paragraphs: descriptionParas,
      bullets: [],
    });
  }

  const classLine = gbif.Family
    ? `${common} (${sci}) belongs to the family ${gbif.Family}${gbif.Order ? ` in the order ${gbif.Order}` : ''}. Its scientific classification is listed below.`
    : `${common} (${sci}) is classified in the genus ${gbif.Genus}. Its scientific classification is listed below.`;

  const taxParas = [classLine];
  if (buckets.taxonomy.length > 0) {
    taxParas.push(buckets.taxonomy[0]);
  }
  sections.push({
    id: 'classification',
    heading: 'Scientific classification',
    paragraphs: taxParas,
    bullets: [],
  });

  if (buckets.habitat.length > 0) {
    sections.push({
      id: 'habitat',
      heading: 'Habitat and distribution',
      paragraphs: buckets.habitat.slice(0, 4),
      bullets: [],
      topicLink: {
        siteName: 'Plantipedia Atlas',
        buttonLabel: `Full Habitat & Distribution guide for ${common}`,
        url: `https://atlas.plantipedia.org/species/${slug}`,
        live: false,
        summary: `Native range maps, climate suitability zones, soil ecology, and global distribution history for ${common}.`,
      },
    });
  }

  if (buckets.ecology.length > 0) {
    sections.push({
      id: 'ecology',
      heading: 'Ecology and reproduction',
      paragraphs: buckets.ecology.slice(0, 3),
      bullets: [],
      topicLink: {
        siteName: 'Plantipedia Origins',
        buttonLabel: `Explore Evolution & Ecology of ${common}`,
        url: 'https://shahjahankabir22459-ship-it.github.io/plantipedia-origin/',
        live: true,
        summary: `Pollination relationships, ecological niches, and the deep evolutionary story connecting ${common} to early plant lineages.`,
      },
    });
  }

  if (buckets.uses.length > 0) {
    const usesParas = buckets.uses.slice(0, 2);
    const usesBullets = buckets.uses.length > 2 ? paragraphsToBullets(buckets.uses.slice(2), 5) : [];
    sections.push({
      id: 'uses',
      heading: 'Uses and importance',
      paragraphs: usesParas,
      bullets: usesBullets,
      topicLink: {
        siteName: 'Herbal & Uses',
        buttonLabel: `Full Uses & Ethnobotany article on ${common}`,
        url: `https://uses.plantipedia.org/species/${slug}`,
        live: false,
        summary: `Cultural history, horticultural roles, documented traditional uses, and practical safety guidance for ${common}.`,
      },
    });
  }

  if (buckets.cultivation.length > 0) {
    const cultParas = buckets.cultivation.slice(0, 2);
    const cultBullets = buckets.cultivation.length > 2 ? paragraphsToBullets(buckets.cultivation.slice(2), 5) : [];
    sections.push({
      id: 'cultivation',
      heading: 'Cultivation and care',
      paragraphs: cultParas,
      bullets: cultBullets,
      topicLink: {
        siteName: 'Plantipedia Grow',
        buttonLabel: `Full Cultivation & Care guide for ${common}`,
        url: `https://grow.plantipedia.org/species/${slug}`,
        live: false,
        summary: `Detailed watering cadence, soil recipes, fertilizer schedules, pruning calendars, and propagation methods for ${common}.`,
      },
    });
  }

  if (buckets.facts.length > 0) {
    const factBullets = paragraphsToBullets(buckets.facts, 5);
    if (factBullets.length >= 2) {
      sections.push({
        id: 'facts',
        heading: 'Interesting facts',
        paragraphs: [],
        bullets: factBullets,
      });
    }
  }

  const heroImage = photos[0]?.src ?? null;
  const images = photos.slice(1, 5);

  return {
    schemaVersion: '2.0',
    slug,
    legacyId: 108 + idx,
    status: 'published',
    inMyGarden: false,
    updatedAt: UPDATED_AT,
    names: {
      common,
      scientific: sci,
      synonyms: Array.isArray(synonyms) ? synonyms : [],
    },
    classification: gbif,
    category,
    groups,
    featured: false,
    summary,
    theme,
    heroImage,
    images,
    quickFacts,
    sections,
    relatedSlugs: [],
  };
}

async function processRow(row, idx, { force }) {
  const [common, sci] = row;
  const slug = toSlug(common);
  const outPath = path.join(PLANTS_DIR, `${slug}.json`);
  if (!force && fs.existsSync(outPath)) {
    const existing = JSON.parse(fs.readFileSync(outPath, 'utf8'));
    const photoCount = (existing.heroImage ? 1 : 0) + (existing.images?.length || 0);
    return { slug, status: 'skipped', photoCount, sections: existing.sections?.length || 0 };
  }

  const sciClean = sci.replace(/×/g, ' ').replace(/\s+/g, ' ').trim();
  const [gbif, wikiSci, wikiCommon] = await Promise.all([
    fetchGbifTaxonomy(sci),
    fetchWikipediaArticleByTitle(sciClean),
    fetchWikipediaArticleByTitle(common),
  ]);

  let wikiBest = null;
  if (wikiSci && wikiCommon) {
    wikiBest = wikiCommon.extract.length > wikiSci.extract.length ? wikiCommon : wikiSci;
  } else {
    wikiBest = wikiCommon || wikiSci;
  }

  if (!wikiBest || wikiBest.extract.length < 400) {
    const hits = await searchWikipediaTitle(`${common} ${sciClean}`);
    for (const h of hits) {
      const candidate = await fetchWikipediaArticleByTitle(h);
      if (candidate && candidate.extract.length > (wikiBest?.extract.length || 0)) {
        const low = candidate.extract.slice(0, 600).toLowerCase();
        const genus = sciClean.split(' ')[0].toLowerCase();
        if (low.includes(genus) || low.includes(common.toLowerCase())) {
          wikiBest = candidate;
          break;
        }
      }
    }
  }

  const photos = await fetchSpeciesPhotos(
    common,
    sci,
    wikiSci?.imageTitles || [],
    wikiCommon?.imageTitles || [],
  );

  const article = buildArticle(row, idx, gbif, wikiBest, photos);
  fs.writeFileSync(outPath, JSON.stringify(article, null, 2) + '\n', 'utf8');

  return {
    slug,
    status: 'created',
    photoCount: (article.heroImage ? 1 : 0) + article.images.length,
    sections: article.sections.length,
    extractLen: wikiBest?.extract.length || 0,
    hasFamily: Boolean(gbif.Family),
  };
}

function linkAllRelatedSlugs() {
  const files = fs.readdirSync(PLANTS_DIR).filter(f => f.endsWith('.json')).sort();
  const plants = files.map(f => ({
    filePath: path.join(PLANTS_DIR, f),
    data: JSON.parse(fs.readFileSync(path.join(PLANTS_DIR, f), 'utf8')),
  }));

  const byGroup = new Map();
  for (const p of plants) {
    const g = p.data.groups?.[0] || 'flowering-plants';
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g).push(p.data.slug);
  }

  let updated = 0;
  for (const p of plants) {
    const validRel = (p.data.relatedSlugs || []).filter(s => s !== p.data.slug);
    if (validRel.length >= 3) continue;
    const g = p.data.groups?.[0] || 'flowering-plants';
    const pool = (byGroup.get(g) || []).filter(s => s !== p.data.slug);
    const startIdx = Math.abs(
      p.data.slug.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7),
    );
    const picked = [];
    for (let i = 0; i < pool.length && picked.length < 3; i++) {
      const slug = pool[(startIdx + i * 7) % pool.length];
      if (!picked.includes(slug)) picked.push(slug);
    }
    p.data.relatedSlugs = picked;
    fs.writeFileSync(p.filePath, JSON.stringify(p.data, null, 2) + '\n', 'utf8');
    updated++;
  }
  console.log(`Linked relatedSlugs for ${updated} plants (total files: ${plants.length}).`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--link-related')) {
    linkAllRelatedSlugs();
    return;
  }

  const slugsArg = args.find(a => a.startsWith('--slugs='));
  const startArg = args.find(a => a.startsWith('--start='));
  const limitArg = args.find(a => a.startsWith('--limit='));
  const force = args.includes('--force');

  let indices = [];
  let concurrency = 6;
  if (slugsArg) {
    const wanted = new Set(slugsArg.split('=')[1].split(',').map(s => s.trim()).filter(Boolean));
    for (let i = 0; i < NEW_SPECIES.length; i++) {
      if (wanted.has(toSlug(NEW_SPECIES[i][0]))) indices.push(i);
    }
    concurrency = 2;
  } else {
    const start = startArg ? Math.max(0, Number.parseInt(startArg.split('=')[1], 10) || 0) : 0;
    const limit = limitArg ? Math.max(1, Number.parseInt(limitArg.split('=')[1], 10) || 30) : 30;
    const end = Math.min(NEW_SPECIES.length, start + limit);
    for (let i = start; i < end; i++) indices.push(i);
  }

  const results = [];
  let cursor = 0;
  async function worker() {
    while (cursor < indices.length) {
      const i = indices[cursor++];
      const res = await processRow(NEW_SPECIES[i], i, { force: force || Boolean(slugsArg) });
      results.push(res);
      if (slugsArg) await new Promise(r => setTimeout(r, 350));
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const created = results.filter(r => r.status === 'created').length;
  const skipped = results.filter(r => r.status === 'skipped').length;
  const lowPhoto = results.filter(r => r.photoCount < 2);
  const shortText = results.filter(r => r.status === 'created' && r.extractLen < 500);
  const noFamily = results.filter(r => r.status === 'created' && !r.hasFamily);

  console.log(`Processed (${results.length}): created=${created}, skipped=${skipped}`);
  if (lowPhoto.length) console.log('  Low photo (<2):', lowPhoto.map(r => `${r.slug}(${r.photoCount})`).join(', '));
  if (shortText.length) console.log('  Short text (<500):', shortText.map(r => `${r.slug}(${r.extractLen})`).join(', '));
  if (noFamily.length) console.log('  Missing family:', noFamily.map(r => r.slug).join(', '));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
