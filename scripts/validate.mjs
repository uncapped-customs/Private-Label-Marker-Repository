// Checks the data files before a change is merged. Run with: node scripts/validate.mjs
import fs from 'node:fs';
const read = f => { try { return JSON.parse(fs.readFileSync('data/' + f, 'utf8')); } catch (e) { fail(`data/${f} is not valid JSON: ${e.message}`); return null; } };
const errors = [];
function fail(m) { errors.push(m); }

const sources = read('sources.json') || {};
const markers = read('markers.json') || [];
const patterns = markers.flatMap(m => { const f = `patterns/${m.key}.json`; if (!fs.existsSync('data/' + f)) { fail(`data/${f} is missing (every marker in markers.json needs a patterns file)`); return []; } const list = read(f) || []; list.forEach((p, i) => { if (p.marker !== m.key) fail(`data/${f} #${i + 1} "${p.name}": marker should be "${m.key}" to match the file`); }); return list; });
for (const f of fs.readdirSync('data/patterns')) if (!markers.some(m => f === m.key + '.json')) fail(`data/patterns/${f} doesn't match any marker key in markers.json`);
const mods = read('mods.json') || [];
const parts = read('parts.json') || { categories: [], parts: [] };
const seals = read('seals.json') || [];

const keys = new Set(markers.map(m => m.key));
const conf = ['insider', 'consensus', 'claim', 'unknown'];
const types = ['Mod', 'Part', 'How-to'];
const img = new Set(fs.existsSync('img') ? fs.readdirSync('img') : []);

for (const [k, v] of Object.entries(sources)) {
  if (!v.label || !v.url) fail(`source "${k}" needs a label and a url`);
  else if (!/^https?:\/\/|^docs\//.test(v.url)) fail(`source "${k}" url should start with https:// or docs/`);
  else if (v.url.startsWith('docs/') && !fs.existsSync(v.url)) fail(`source "${k}" points at ${v.url}, which is not in the repo`);
}
const src = (where, list) => (list || []).forEach(k => { if (!sources[k]) fail(`${where}: source key "${k}" is not in data/sources.json`); });
const mk = (where, k) => { if (!keys.has(k)) fail(`${where}: marker "${k}" must be one of ${[...keys].join(', ')}`); };

const seen = new Set();
patterns.forEach((p, i) => {
  const w = `patterns/${p.marker}.json "${p.name}"`;
  for (const f of ['marker', 'name', 'years', 'milled_by', 'quantity', 'confidence']) if (p[f] === undefined || p[f] === '') fail(`${w}: missing "${f}"`);
  mk(w, p.marker);
  if (!conf.includes(p.confidence)) fail(`${w}: confidence must be one of ${conf.join(', ')}`);
  if (p.rare !== undefined && typeof p.rare !== 'boolean') fail(`${w}: rare must be true or false (or left out)`);
  src(w, p.sources);
  (p.photos || []).forEach(f => { if (!img.has(f + '.jpg')) fail(`${w}: photo "${f}" needs a file img/${f}.jpg`); });
  const id = p.marker + '|' + p.name; if (seen.has(id)) fail(`${w}: duplicate name on the same marker tab`); seen.add(id);
});
mods.forEach((x, i) => { const w = `mods.json #${i + 1} "${x.name}"`; (x.markers || []).forEach(k => mk(w, k)); if (!types.includes(x.type)) fail(`${w}: type must be one of ${types.join(', ')}`); src(w, x.sources); });
parts.parts.forEach((x, i) => { const w = `parts.json #${i + 1} "${x.name}"`; (x.markers || []).forEach(k => mk(w, k)); if (!parts.categories.includes(x.category)) fail(`${w}: category must be one of ${parts.categories.join(', ')}`); src(w, x.sources); });
seals.forEach((x, i) => { const w = `seals.json #${i + 1} "${x.location}"`; mk(w, x.marker); for (const f of ['assembly', 'location', 'size']) if (!x[f]) fail(`${w}: missing "${f}"`); src(w, x.sources); });

for (const f of img) {
  if (!/^[a-z0-9-]+\.jpg$/.test(f)) fail(`img/${f}: photo names should be lowercase letters, numbers and dashes, ending .jpg`);
  const size = fs.statSync('img/' + f).size;
  if (size > 1_500_000) fail(`img/${f} is ${(size / 1e6).toFixed(1)} MB; resize it to 1600 px on the long side first`);
}

if (errors.length) { console.error(`Found ${errors.length} problem(s):\n- ` + errors.join('\n- ')); process.exit(1); }
console.log(`All good: ${patterns.length} patterns, ${mods.length} mods, ${parts.parts.length} parts, ${seals.length} seals, ${Object.keys(sources).length} sources, ${img.size} photos.`);
