import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PLANTS_DIR = path.join(ROOT, 'public', 'data', 'plants');

const UA = 'PlantipediaBot/1.0 (https://github.com/shahjahankabir22459-ship-it/plantipedia; educational encyclopedia)';
const TARGET_TOTAL_PHOTOS = 5; // 1 heroImage + up to 4 additional verified photos
const MIN_TOTAL_PHOTOS = 2;
const CONCURRENCY = 5;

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
  /testicle/i,
  /unusual/i,
  /lamaw/i,
  /milk/i,
  /sugar/i,
  /juice/i,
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
  /cream/i,
  /powder/i,
  /capsule/i,
  /tablet/i,
  /extract/i,
  /supermarket/i,
  /grocery/i,
  /warehouse/i,
  /factory/i,
  /museum/i,
  /library/i,
  /page[_\s-]?\d/i,
];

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

async function fetchJson(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        await new Promise(r => setTimeout(r, 800 * (attempt + 1)));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise(r => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  return null;
}

async function getWikipediaImageTitles(queryTitle) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
    `&titles=${encodeURIComponent(queryTitle)}&prop=pageimages|images&imlimit=45&pithumbsize=960`;
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  const pages = Object.values(data.query.pages);
  const titles = [];
  for (const p of pages) {
    if (p.pageimage) titles.push(`File:${p.pageimage}`);
    for (const img of p.images || []) {
      if (img.title) titles.push(img.title);
    }
  }
  return [...new Set(titles)].filter(isGoodFilename);
}

async function getCommonsSearchTitles(query) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    `&list=search&srnamespace=6&srlimit=25&srsearch=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);
  const hits = data?.query?.search || [];
  return hits.map(h => h.title).filter(isGoodFilename);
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
    items.push({
      title: page.title,
      src,
      isRelevant,
      isJpeg,
      order,
      ratio,
    });
  }

  items.sort((a, b) => {
    if (a.isRelevant !== b.isRelevant) return a.isRelevant ? -1 : 1;
    if (a.isJpeg !== b.isJpeg) return a.isJpeg ? -1 : 1;
    const aLand = a.ratio >= 0.9 && a.ratio <= 1.8 ? 0 : 1;
    const bLand = b.ratio >= 0.9 && b.ratio <= 1.8 ? 0 : 1;
    if (aLand !== bLand) return aLand - bLand;
    return a.order - b.order;
  });

  return items;
}

async function processPlant(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const plant = JSON.parse(raw);
  const sciClean = String(plant.names?.scientific || '')
    .replace(/×/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const common = plant.names?.common || plant.slug;

  const seenKeys = new Set();
  if (plant.heroImage) seenKeys.add(normalizeKey(plant.heroImage));

  const picked = [];
  const need = TARGET_TOTAL_PHOTOS - (plant.heroImage ? 1 : 0);

  const tryAdd = infoList => {
    for (const info of infoList) {
      if (picked.length >= need) break;
      const k1 = normalizeKey(info.title);
      const k2 = normalizeKey(info.src);
      if (seenKeys.has(k1) || seenKeys.has(k2)) continue;
      seenKeys.add(k1);
      seenKeys.add(k2);
      const caption = cleanCaption(info.title, common);
      picked.push({
        src: info.src,
        alt: `${common} (${plant.names?.scientific || common}) — ${caption}`,
        caption,
      });
    }
  };

  const genus = (sciClean.split(' ')[0] || '').toLowerCase();
  const commonWord = common.toLowerCase().split(' ')[0];
  const matchHints = [genus, commonWord].filter(Boolean);

  // 1. Wikipedia article images by scientific name (highest quality botanical relevance)
  if (sciClean) {
    const wikiTitles = await getWikipediaImageTitles(sciClean);
    const infos = await resolveImageInfos(wikiTitles, matchHints);
    tryAdd(infos);
  }

  // 2. Fallback: Wikipedia article images by common name
  if (picked.length < need) {
    const wikiCommon = await getWikipediaImageTitles(common);
    const infos = await resolveImageInfos(wikiCommon, matchHints);
    tryAdd(infos);
  }

  // 3. Fallback: Wikimedia Commons file search by scientific name
  if (picked.length < Math.max(need, MIN_TOTAL_PHOTOS - (plant.heroImage ? 1 : 0))) {
    const commonsTitles = await getCommonsSearchTitles(sciClean || common);
    const relevant = commonsTitles.filter(t => {
      const low = t.toLowerCase();
      return matchHints.some(h => h.length >= 4 && low.includes(h));
    });
    const infos = await resolveImageInfos(relevant.length > 0 ? relevant : commonsTitles, matchHints);
    tryAdd(infos);
  }

  const next = { ...plant, images: picked };
  fs.writeFileSync(filePath, JSON.stringify(next, null, 2) + '\n', 'utf8');

  return {
    slug: plant.slug,
    total: (plant.heroImage ? 1 : 0) + picked.length,
    added: picked.length,
  };
}

async function main() {
  const args = process.argv.slice(2);
  const startArg = args.find(a => a.startsWith('--start='));
  const limitArg = args.find(a => a.startsWith('--limit='));
  const start = startArg ? Math.max(0, Number.parseInt(startArg.split('=')[1], 10) || 0) : 0;
  const limit = limitArg ? Math.max(1, Number.parseInt(limitArg.split('=')[1], 10) || 200) : 200;

  const allFiles = fs
    .readdirSync(PLANTS_DIR)
    .filter(f => f.endsWith('.json'))
    .sort()
    .map(f => path.join(PLANTS_DIR, f));
  const files = allFiles.slice(start, start + limit);

  const results = [];
  let cursor = 0;

  async function worker() {
    while (cursor < files.length) {
      const idx = cursor++;
      const res = await processPlant(files[idx]);
      results.push(res);
    }
  }

  await Promise.all(Array.from({ length: 8 }, () => worker()));

  const counts = results.map(r => r.total);
  const min = counts.length ? Math.min(...counts) : 0;
  const max = counts.length ? Math.max(...counts) : 0;
  const avg = counts.length ? (counts.reduce((a, b) => a + b, 0) / counts.length).toFixed(2) : '0';
  const underTwo = results.filter(r => r.total < 2);

  console.log(`Batch [${start}..${start + files.length - 1}] (${results.length} plants): min=${min}, max=${max}, avg=${avg}`);
  if (underTwo.length > 0) {
    console.log('Plants with < 2 photos:', underTwo);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
