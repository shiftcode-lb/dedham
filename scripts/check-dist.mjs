// Post-build sanity check: every sitemap <loc> has a prerendered file, the
// sitemap lists each route once, and every prerendered page has an H1.
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { locations, locationPath } from '../src/data/locations.js';
import { pageAreas, serviceAreas } from '../src/data/serviceAreas.js';
import { ADDRESS } from '../src/data/business.js';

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

    // Structured data must describe what is visible on the page: every FAQ
    // question is shown in <main>, and every service URL anchor (#id) exists.
    const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
    const mainText = decode(main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
    const graphNodes = nodes.flatMap((n) => n['@graph'] || [n]);
    for (const faq of graphNodes.filter((n) => n['@type'] === 'FAQPage')) {
      for (const q of faq.mainEntity) {
        if (!mainText.includes(q.name)) fail(`${loc} FAQ schema question not visible on the page: ${q.name}`);
      }
    }
    for (const node of graphNodes.filter((n) => typeof n.url === 'string' && n.url.includes('#') && n.provider)) {
      const anchor = node.url.split('#')[1];
      if (!html.includes(`id="${anchor}"`)) fail(`${loc} service "${node.name}" points to missing #${anchor}`);
      if (!mainText.includes(node.name)) fail(`${loc} service "${node.name}" is not a visible heading`);
    }
  }
  if (/<h1[^>]*class="[^"]*sr-only/.test(html)) fail(`${loc} has a visually hidden H1`);

  // GEO-06 consistency: one business name, one address, one booking label.
  if (/Dedham Livery/.test(html)) fail(`${loc} uses the name "Dedham Livery"`);
  for (const [, street] of html.matchAll(/(\d+ Allied D[^,<"]*)/g)) {
    if (street !== ADDRESS.street) fail(`${loc} has an address that differs from ADDRESS: "${street}"`);
  }
  for (const [, label] of html.matchAll(/<a\b[^>]*href="\/contact\/"[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = label.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^(book now|book a ride|book|reserve a vehicle|book point to point)$/i.test(text)) {
      fail(`${loc} has a booking link labelled "${text}" (use "Request a Ride")`);
    }
  }
}
if (!existsSync(join(dist, '404.html'))) fail('missing 404.html');

// ---- Service areas (src/data/serviceAreas.js) must agree everywhere ----
const names = serviceAreas.map((area) => area.name);
if (new Set(names).size !== names.length) fail('serviceAreas has duplicate names');
for (const loc of locations) {
  if (!names.includes(loc.name)) fail(`town page ${loc.name} is missing from serviceAreas`);
}
const ldNodes = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    const json = JSON.parse(m[1]);
    return json['@graph'] || [json];
  });
const homeHtml = readFileSync(join(dist, 'index.html'), 'utf8');
const homeNodes = ldNodes(homeHtml);
const served = (homeNodes.find((n) => n['@type'] === 'LocalBusiness')?.areaServed || []).map((p) => p.name);
if (served.length !== serviceAreas.length) fail(`business areaServed has ${served.length} areas, serviceAreas has ${serviceAreas.length}`);
for (const area of serviceAreas) {
  if (!served.includes(area.schemaName)) fail(`business areaServed is missing ${area.schemaName}`);
}
// Homepage list: every area shown, every town page linked.
const areaList = homeHtml.slice(homeHtml.indexOf('Our Service Areas'));
for (const area of serviceAreas) {
  if (!areaList.includes(`>${area.name}<`)) fail(`homepage service-area list is missing ${area.name}`);
}
for (const area of pageAreas) {
  if (!areaList.includes(`href="${area.path}"`)) fail(`homepage service-area list does not link ${area.path}`);
}
// FAQ answer names every town page (other than Dedham).
const faqText = JSON.stringify(homeNodes.find((n) => n['@type'] === 'FAQPage') || {});
for (const area of pageAreas) {
  if (area.name !== 'Dedham' && !faqText.includes(area.name)) fail(`homepage FAQ answer is missing ${area.name}`);
}
// Each town page's own structured data names its area the same way.
for (const loc of locations) {
  const area = serviceAreas.find((a) => a.name === loc.name);
  const file = join(dist, `${locationPath(loc.slug)}/index.html`);
  if (!area || !existsSync(file)) continue;
  const node = ldNodes(readFileSync(file, 'utf8')).find((n) => n.provider);
  if (node?.areaServed?.name !== area.schemaName) fail(`${loc.name} page areaServed is "${node?.areaServed?.name}"`);
}
console.log(`check-dist: ${serviceAreas.length} service areas consistent across schema, homepage, FAQ and ${locations.length} town pages`);

console.log(`check-dist: ${locs.length} sitemap URLs checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
