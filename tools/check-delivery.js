// Verifies data/delivery-rates.json printed values against live source PDFs/HTML and reports stale entries.
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { stale } = require('../lib/delivery-age.js');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'delivery-rates.json'), 'utf8'));
const squash = (s) => s.replace(/\s+/g, ' ');
// D.C. Code disallows scraping; www.maine.gov returns 403 to scripts (both checked manually).
const NOFETCH = ['code.dccouncil.gov', 'www.maine.gov'];

async function text(url, cache) {
  if (cache.has(url)) return cache.get(url);
  const r = await fetch(url, { headers: { 'user-agent': 'power-plan-check (open data; github.com/dcreey/power-plan-check)' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  let t;
  if (/html/i.test(r.headers.get('content-type') || '')) {
    t = squash((await r.text()).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' '));
  } else {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ppc-'));
    try {
      const f = path.join(dir, 'x.pdf');
      fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
      t = squash(execFileSync('pdftotext', ['-layout', f, '-'], { maxBuffer: 1 << 28 }).toString());
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  }
  cache.set(url, t);
  return t;
}

async function main() {
  const cache = new Map();
  let bad = 0;
  for (const [key, co] of Object.entries(data.companies)) {
    const items = [...(co.fixed || []), ...(co.perKwh || []), ...(co.pct || [])], missing = [];
    let byHand = 0;
    for (const it of items) {
      const src = co.sources[it.src || 0];
      if (NOFETCH.some((h) => src.includes(h))) { byHand++; continue; }
      try { if (!(await text(src, cache)).includes(it.p)) missing.push(`${it.name} (${it.p})`); }
      catch (e) { missing.push(`${it.name}: ${e.message}`); }
    }
    if (missing.length) { bad++; console.log(`${key}: not found in the source: ${missing.join('; ')}`); }
    else console.log(`${key}: ${items.length - byHand} values found${byHand ? `, ${byHand} to check by hand` : ''}`);
  }
  for (const s of stale(data, new Date())) console.log(`${s.key}: ${s.why}`);
  if (bad) { console.log(`${bad} companies need a look.`); process.exitCode = 1; }
}
main().catch((e) => { console.error(e); process.exit(1); });
