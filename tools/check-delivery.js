// Checks data/delivery-rates.json against its sources: downloads each tariff or rate summary (free, public PDFs),
// converts it with pdftotext (an HTML page: its text), and confirms every value still appears as printed (p). A value that's gone usually means
// the utility posted new rates: read the new sheet and update the file by hand (values are entered only after a person
// reads them). Also lists companies past their next scheduled change.
//   node tools/check-delivery.js          (needs pdftotext from poppler-utils)
// Exits 1 if any value is missing or a source can't be read. Changes nothing.
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { stale } = require('../lib/delivery-age.js');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'delivery-rates.json'), 'utf8'));
const squash = (s) => s.replace(/\s+/g, ' ');
const NOFETCH = ['code.dccouncil.gov', 'www.maine.gov']; // D.C. Code asks not to be scraped; www.maine.gov answers scripts with 403. Both checked by hand

async function text(url, cache) {
  if (cache.has(url)) return cache.get(url);
  const r = await fetch(url, { headers: { 'user-agent': 'power-plan-check (open data; github.com/dcreey/power-plan-check)' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  if (/html/i.test(r.headers.get('content-type') || '')) {
    const t = squash((await r.text()).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' '));
    cache.set(url, t);
    return t;
  }
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ppc-')), 'x.pdf');
  fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  const t = squash(execFileSync('pdftotext', ['-layout', f, '-'], { maxBuffer: 1 << 28 }).toString());
  cache.set(url, t);
  return t;
}

async function main() {
  const cache = new Map();
  let bad = 0;
  for (const [key, co] of Object.entries(data.companies)) {
    const items = [...(co.fixed || []), ...(co.perKwh || []), ...(co.pct || [])];
    const missing = [];
    let byHand = 0;
    for (const it of items) {
      const src = co.sources[it.src || 0];
      // Statutory amounts on sites that ask not to be read by scripts change only by law: checked by a person.
      if (NOFETCH.some((h) => src.includes(h))) { byHand++; continue; }
      try {
        const t = await text(src, cache);
        if (!t.includes(it.p)) missing.push(`${it.name} (${it.p})`);
      } catch (e) { missing.push(`${it.name}: ${e.message}`); }
    }
    if (missing.length) { bad++; console.log(`${key}: not found in the source: ${missing.join('; ')}`); }
    else console.log(`${key}: ${items.length - byHand} values found${byHand ? `, ${byHand} to check by hand` : ''}`);
  }
  for (const s of stale(data, new Date())) console.log(`${s.key}: ${s.why}`);
  if (bad) { console.log(`${bad} companies need a look.`); process.exitCode = 1; }
}
main().catch((e) => { console.error(e); process.exit(1); });
