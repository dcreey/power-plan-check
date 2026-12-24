// Writes sitemap.xml: the home page and one address per state the page supports (lab rule 23).
// States come from the CHOICE table in site/app.js; lastmod is the newest checked/fetched date in data/*.json
// (the build date if none). Run by build.sh: node tools/build-sitemap.js <output file>.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://power-plans.usefulailab.org';

function states() {
  const src = fs.readFileSync(path.join(ROOT, 'site/app.js'), 'utf8');
  const start = src.indexOf('const CHOICE = {');
  if (start < 0) throw new Error('CHOICE table not found in site/app.js');
  const end = src.indexOf('\n  };', start);
  const codes = [...src.slice(start, end).matchAll(/^ {4}([A-Z]{2}): \{/gm)].map((m) => m[1]);
  if (!codes.length) throw new Error('no states found in CHOICE');
  return codes;
}

function lastmod() {
  const dir = path.join(ROOT, 'data');
  let newest = '';
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    const head = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of head.matchAll(/"(?:checked|fetched)"\s*:\s*"(\d{4}-\d{2}-\d{2})"/g)) if (m[1] > newest) newest = m[1];
  }
  return newest || new Date().toISOString().slice(0, 10);
}

function build() {
  const d = lastmod();
  const urls = [SITE + '/', ...states().map((s) => `${SITE}/?st=${s}`)];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>\n`).join('') + '</urlset>\n';
}

if (require.main === module) {
  const out = process.argv[2];
  if (!out) throw new Error('usage: node tools/build-sitemap.js <output file>');
  fs.writeFileSync(out, build());
}
module.exports = { build, states, lastmod, SITE };
