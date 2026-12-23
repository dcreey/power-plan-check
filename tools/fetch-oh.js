// Ohio: reads PUCO's Energy Choice Ohio "Apples to Apples" charts (energychoice.ohio.gov), one plain page per
// utility's residential chart, the same pages a visitor sees. Each page lists the utility's price to compare and
// every supplier's residential offer. No forms are submitted (the site's Excel/CSV/XML exports are form posts).
//   node tools/fetch-oh.js            uses today's cached pages if present
//   node tools/fetch-oh.js --refresh  downloads them again
// Writes data/oh-offers.json. Pages are cached in cache/oh/, one request every 3 seconds.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { parsePage } = require('../lib/ohio');

const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const ROOT = path.join(__dirname, '..');
const CACHE = path.join(ROOT, 'cache', 'oh');
const TERRITORIES = [
  { id: 2, key: 'aep-ohio', name: 'AEP Ohio (Ohio Power)' },
  { id: 3, key: 'toledo-edison', name: 'Toledo Edison' },
  { id: 4, key: 'duke-ohio', name: 'Duke Energy Ohio' },
  { id: 6, key: 'illuminating', name: 'The Illuminating Company' },
  { id: 7, key: 'ohio-edison', name: 'Ohio Edison' },
  { id: 9, key: 'aes-ohio', name: 'AES Ohio' },
];
const urlFor = (id) => `https://energychoice.ohio.gov/ApplesToApplesComparision.aspx?Category=Electric&TerritoryId=${id}&RateCode=1`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);

async function page(id, refresh) {
  const file = path.join(CACHE, `t${id}.html`);
  if (!refresh && fs.existsSync(file) && fs.statSync(file).mtime.toISOString().slice(0, 10) === today()) {
    return { html: fs.readFileSync(file, 'utf8'), cached: true };
  }
  const res = await fetch(urlFor(id), { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`territory ${id}: HTTP ${res.status}`);
  const html = await res.text();
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, html);
  return { html, cached: false };
}

async function main() {
  const refresh = process.argv.includes('--refresh');
  const out = [];
  for (const t of TERRITORIES) {
    const { html, cached } = await page(t.id, refresh);
    const p = parsePage(html);
    if (!p.priceToCompare) throw new Error(`${t.key}: price to compare not found on the page`);
    if (p.recordsFound != null && p.recordsFound !== p.offers.length) throw new Error(`${t.key}: page says ${p.recordsFound} offers, read ${p.offers.length}`);
    // Empty fields are left out to keep the file small; sign-up links are left out (they carry referral tracking).
    const offers = p.offers.map((o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== false && v !== '')));
    out.push({ utility: t.key, name: t.name, source: urlFor(t.id), priceToCompare: p.priceToCompare, offers });
    console.log(t.key, JSON.stringify(p.priceToCompare), p.offers.length, 'offers', cached ? '(cached)' : '');
    if (!cached) await sleep(3000);
  }
  const file = path.join(ROOT, 'data', 'oh-offers.json');
  fs.writeFileSync(file, JSON.stringify({ source: 'https://energychoice.ohio.gov/ApplesToApplesCategory.aspx?Category=Electric (PUCO Apples to Apples charts, residential)', fetched: today(), utilities: out }) + '\n');
}
if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { TERRITORIES };
