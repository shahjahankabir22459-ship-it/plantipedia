import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const PUBLIC_DATA = path.join(PUBLIC_DIR, 'data');

function fail(message) {
  console.error(`\n[Plantipedia data check FAILED] ${message}\n`);
  process.exit(1);
}

function readJson(filePath, label) {
  if (!fs.existsSync(filePath)) {
    fail(`Missing required ${label}: ${path.relative(ROOT, filePath)}`);
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in ${label} (${path.relative(ROOT, filePath)}): ${err.message}`);
  }
}

function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

const categories = readJson(path.join(PUBLIC_DATA, 'categories.json'), 'categories.json');
if (!Array.isArray(categories) || categories.length === 0) {
  fail('public/data/categories.json must be a non-empty array.');
}
const categorySlugs = new Set();
for (const [i, cat] of categories.entries()) {
  for (const field of ['slug', 'label', 'accent', 'surface']) {
    if (!isNonEmptyString(cat?.[field])) {
      fail(`categories.json[${i}] is missing required field "${field}".`);
    }
  }
  if (typeof cat.count !== 'number') {
    fail(`categories.json[${i}] ("${cat.slug}") must have a numeric "count" field.`);
  }
  if (categorySlugs.has(cat.slug)) {
    fail(`Duplicate category slug in categories.json: "${cat.slug}".`);
  }
  categorySlugs.add(cat.slug);
}

const ecosystem = readJson(path.join(PUBLIC_DATA, 'ecosystem.json'), 'ecosystem.json');
if (!Array.isArray(ecosystem) || ecosystem.length === 0) {
  fail('public/data/ecosystem.json must be a non-empty array.');
}
for (const [i, wing] of ecosystem.entries()) {
  for (const field of ['name', 'status', 'accent', 'description']) {
    if (!isNonEmptyString(wing?.[field])) {
      fail(`ecosystem.json[${i}] is missing required field "${field}".`);
    }
  }
  if (!(wing.href === null || isNonEmptyString(wing.href))) {
    fail(`ecosystem.json[${i}] ("${wing.name}") must have "href" as a non-empty string or null.`);
  }
}

const index = readJson(path.join(PUBLIC_DATA, 'index.json'), 'index.json');
if (!Array.isArray(index) || index.length === 0) {
  fail('public/data/index.json must be a non-empty array.');
}

const seenSlugs = new Set();
for (const [i, entry] of index.entries()) {
  for (const field of ['title', 'slug', 'category', 'categorySlug', 'summary', 'file']) {
    if (!isNonEmptyString(entry?.[field])) {
      fail(`index.json[${i}] is missing required field "${field}".`);
    }
  }
  if (!('image' in entry) || !(entry.image === null || isNonEmptyString(entry.image))) {
    fail(`index.json[${i}] ("${entry.slug}") must include "image" as a non-empty string or null.`);
  }
  if (!categorySlugs.has(entry.categorySlug)) {
    fail(`index.json[${i}] ("${entry.slug}") references unknown categorySlug "${entry.categorySlug}".`);
  }
  if (seenSlugs.has(entry.slug)) {
    fail(`Duplicate slug in index.json: "${entry.slug}".`);
  }
  seenSlugs.add(entry.slug);

  const normalizedRel = entry.file.replace(/^\.\//, '');
  const plantPath = path.join(PUBLIC_DIR, normalizedRel);
  if (!fs.existsSync(plantPath)) {
    fail(`index.json[${i}] ("${entry.slug}") points to missing file: public/${normalizedRel}`);
  }
  const plant = readJson(plantPath, `plant "${entry.slug}"`);
  if (plant.slug !== entry.slug) {
    fail(`Plant file public/${normalizedRel} has slug "${plant.slug}", expected "${entry.slug}".`);
  }
  if (!isNonEmptyString(plant.names?.common) || !isNonEmptyString(plant.names?.scientific)) {
    fail(`Plant file public/${normalizedRel} is missing names.common or names.scientific.`);
  }
  if (!isNonEmptyString(plant.summary)) {
    fail(`Plant file public/${normalizedRel} is missing required "summary".`);
  }
  if (!Array.isArray(plant.sections) || plant.sections.length === 0) {
    fail(`Plant file public/${normalizedRel} must contain a non-empty "sections" array.`);
  }
}

console.log(
  `[Plantipedia data check OK] Validated ${index.length} plants, ${categories.length} categories, and ${ecosystem.length} ecosystem wings.`,
);
