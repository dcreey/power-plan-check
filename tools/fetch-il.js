// Illinois: downloads Plug In Illinois's "Historical Prices-to-Compare" PDF (plugin.illinois.gov, whose robots.txt
// allows all agents) and writes every month's price to compare and Purchased Electricity Adjustment (PEA) for
// ComEd and Ameren Illinois since 2017 to data/il-ptc-history.json.
//   node tools/fetch-il.js            uses today's cached PDF if present
//   node tools/fetch-il.js --refresh  downloads it again
// Needs pdftotext (poppler). Plug In Illinois's offer, supplier and aggregation lists are served from
// icc.illinois.gov, whose robots.txt disallows all agents, so they aren't read (DECISIONS.md 26-27).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { parseHistory } = require('../lib/illinois');

const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const URL = 'https://plugin.illinois.gov/understanding-the-price-to-compare/historical-prices-to-compare-pdf.html';
const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'cache', 'il', 'hist-ptc.pdf');
const today = () => new Date().toISOString().slice(0, 10);

async function main() {
  const refresh = process.argv.includes('--refresh');
  const fresh = fs.existsSync(FILE) && fs.statSync(FILE).mtime.toISOString().slice(0, 10) === today();
  if (refresh || !fresh) {
    const res = await fetch(URL, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.subarray(0, 4).toString() !== '%PDF') throw new Error('not a PDF');
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, buf);
  }
  const txt = execFileSync('pdftotext', ['-layout', FILE, '-'], { encoding: 'utf8' });
  const h = parseHistory(txt);
  for (const k of ['comed', 'ameren']) if (h[k].length < 60) throw new Error(`${k}: only ${h[k].length} months read`);
  const updated = (txt.match(/Updated through ([A-Za-z]+ \d{4})/) || [])[1] || null;
  fs.writeFileSync(path.join(ROOT, 'data', 'il-ptc-history.json'), JSON.stringify({ source: URL, updatedThrough: updated, fetched: today(), note: 'Cents per kWh. cents: residential non-space-heat price to compare (supply + transmission); above800: Ameren\'s rate for usage above 800 kWh in non-summer months; pea: Purchased Electricity Adjustment that month (a charge when positive, a credit when negative).', ...h }) + '\n');
  // Warn (not fail) when the latest month disagrees with the hand-entered table.
  const rates = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'default-rates.json'), 'utf8')).states.find((s) => s.state === 'IL');
  for (const [k, key] of [['comed', 'comed'], ['ameren', 'ameren-il']]) {
    const last = h[k][h[k].length - 1];
    const u = rates.utilities.find((x) => x.key === key);
    const iso = last.month + '-15';
    const p = u && u.periods.find((q) => (!q.from || q.from <= iso) && (!q.to || q.to >= iso));
    const c = p && (p.tiers ? p.tiers[0].cents : p.cents);
    if (c !== last.cents) console.log(`::warning::${key} ${last.month}: history says ${last.cents}¢, default-rates.json ${c ?? 'has no period'}`);
    console.log(k, h[k].length, 'months, latest', JSON.stringify(last));
  }
}
main().catch((e) => { console.error(e.message); process.exit(1); });
