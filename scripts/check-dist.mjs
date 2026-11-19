// Post-build sanity check: every sitemap <loc> has a prerendered file, the
// sitemap lists each route once, and every prerendered page has an H1.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const locs = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
let bad = 0;
const fail = (msg) => { bad += 1; console.error('FAIL', msg); };

if (new Set(locs).size !== locs.length) fail('duplicate sitemap entries');
for (const loc of locs) {
  const path = new URL(loc).pathname;
  if (!path.endsWith('/')) fail(`${loc} is not trailing-slash`);
  const file = join(dist, path, 'index.html');
  if (!existsSync(file)) { fail(`${loc} has no ${file}`); continue; }
  const html = readFileSync(file, 'utf8');
  if (!/<h1[\s>]/.test(html)) fail(`${loc} has no <h1>`);
  // The page body must be prerendered inside <main>, not outlined into a
  // hidden Suspense segment after the footer (see src/entry-server.jsx).
  if (/hidden id="S:/.test(html)) fail(`${loc} has its content in a hidden Suspense segment`);
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
  if (!/<h1[\s>]/.test(main)) fail(`${loc} has no <h1> inside <main>`);
  // Every URL in JSON-LD must use the canonical trailing-slash form.
  for (const [, url] of html.matchAll(/"(?:url|item|@id)":"(https:\/\/dedhamairporttaxi\.com[^"#]*)"/g)) {
    if (!new URL(url).pathname.endsWith('/')) fail(`${loc} JSON-LD URL without trailing slash: ${url}`);
  }
  if (!html.includes(`href="${loc}"`) || !/rel="canonical"/.test(html)) fail(`${loc} canonical mismatch`);
  const nodes = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { nodes.push(JSON.parse(json)); } catch { fail(`${loc} has invalid JSON-LD`); }
  }
  // One business entity per page, and every { "@id": … } reference must
  // resolve to a node defined on the same page (see src/data/schema.js).
  if (nodes.length > 0) {
    const defined = new Map();
    const refs = [];
    const types = [];
    const walk = (value) => {
      if (Array.isArray(value)) return value.forEach(walk);
      if (!value || typeof value !== 'object') return;
      const keys = Object.keys(value);
      if (keys.length === 1 && keys[0] === '@id') refs.push(value['@id']);
      else if (value['@id']) defined.set(value['@id'], value);
      if (value['@type']) types.push(value['@type']);
      Object.values(value).forEach(walk);
    };
    walk(nodes);
    const business = defined.get('https://dedhamairporttaxi.com/#business');
    if (!business || business['@type'] !== 'LocalBusiness') fail(`${loc} JSON-LD has no LocalBusiness #business node`);
    if (types.includes('Organization')) fail(`${loc} JSON-LD has a separate Organization node`);
    for (const ref of refs) if (!defined.has(ref)) fail(`${loc} JSON-LD reference does not resolve: ${ref}`);
  }
}
if (!existsSync(join(dist, '404.html'))) fail('missing 404.html');
console.log(`check-dist: ${locs.length} sitemap URLs checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
