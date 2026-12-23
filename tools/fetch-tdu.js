// Current residential delivery (TDU) charges from the PUCT's monthly rate reports, one PDF per utility:
// https://www.puc.texas.gov/industry/electric/rates/tdr.aspx
//   node tools/fetch-tdu.js
// Each report lists a customer charge, a metering charge, a per-kWh charge, and the average residential bill at
// 500, 1,000 and 2,000 kWh. The per-kWh charge is rounded in some reports (AEP's to 0.1¢), and the average bills
// also include charges billed as a percentage of revenue, so the monthly and per-kWh numbers are fitted to the
// three average bills, then compared with the listed charges.
// Writes data/tdu-puct.json. Lubbock Power & Light isn't regulated by the PUCT for rates and isn't included.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const BASE = 'https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/';
const REPORTS = { Oncor: ['oncor'], CenterPoint: ['centerpoint'], TNMP: ['tnmp'], AEP: ['aep-central', 'aep-north'] };
const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const CACHE = path.join(__dirname, '..', 'cache', 'tdu');

function fit(bills) {
  // bills: [[kWh, $], ...] → monthly + perKwh (cents), least squares
  const n = bills.length, mx = bills.reduce((s, b) => s + b[0], 0) / n, my = bills.reduce((s, b) => s + b[1], 0) / n;
  const k = bills.reduce((s, b) => s + (b[0] - mx) * (b[1] - my), 0) / bills.reduce((s, b) => s + (b[0] - mx) ** 2, 0);
  return { monthly: +(my - k * mx).toFixed(2), perKwh: +(k * 100).toFixed(4) };
}

function parseReport(text, columns) {
  const asOf = (text.match(/As of ([A-Z][a-z]+ \d{1,2}, \d{4})/) || text.match(/([A-Z][a-z]+ \d{1,2}, \d{4})/) || text.match(/(\d{1,2}\/\d{1,2}\/\d{4})/) || [])[1] || null;
  const lines = text.split('\n');
  const start = lines.findIndex((l) => /Residential/.test(l));
  const block = lines.slice(Math.max(0, start - 3), start + 20);
  const money = (l) => [...l.matchAll(/\$\s*\(?([\d.]+)\)?/g)].map((m) => parseFloat(m[1]));
  const out = columns.map(() => ({ listed: {}, bills: [] }));
  let precise = false;
  for (const l of block) {
    const v = money(l);
    if (!v.length) continue;
    const put = (fn) => columns.forEach((_, i) => fn(out[i], v[i] ?? v[0]));
    const once = (k, x) => (o) => { if (o.listed[k] == null) o.listed[k] = x(o); };
    if (/Customer Charge/.test(l)) put((o, x) => once('customer', () => x)(o));
    else if (/Metering Charge/.test(l)) put((o, x) => once('metering', () => x)(o));
    else if (/Volumetric/.test(l)) { precise = /0\.\d{5,}/.test(l); put((o, x) => once('perKwh', () => +(x * 100).toFixed(4))(o)); }
    else { const m = l.match(/Average Residential Customer Bill \(([\d,]+) kWh\)/); if (m) put((o, x) => o.bills.push([+m[1].replace(',', ''), x])); if (m && /2,000/.test(m[1])) break; }
  }
  // The listed charges when they're precise and agree with the average bills; otherwise the fitted ones.
  return out.map((o) => {
    const f = fit(o.bills);
    const listedMonthly = (o.listed.customer || 0) + (o.listed.metering || 0);
    const monthly = Math.abs(listedMonthly - f.monthly) < 0.1 ? +listedMonthly.toFixed(2) : f.monthly;
    const perKwh = precise && Math.abs(o.listed.perKwh - f.perKwh) < 0.01 ? o.listed.perKwh : f.perKwh;
    return { asOf, monthly, perKwh, fitted: f, listed: o.listed, averageBills: o.bills };
  });
}

async function main() {
  fs.mkdirSync(CACHE, { recursive: true });
  const tdu = {};
  for (const [name, keys] of Object.entries(REPORTS)) {
    const url = BASE + name + '_Rate_Report.pdf';
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    const file = path.join(CACHE, name + '.pdf');
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    const text = execFileSync('pdftotext', ['-layout', file, '-']).toString();
    const rows = parseReport(text, keys);
    keys.forEach((k, i) => (tdu[k] = { ...rows[i], source: url }));
    await new Promise((r) => setTimeout(r, 2000));
  }
  console.log(tdu);
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'tdu-puct.json'), JSON.stringify({ source: 'https://www.puc.texas.gov/industry/electric/rates/tdr.aspx', fetched: new Date().toISOString().slice(0, 10), tdu }, null, 1) + '\n');
}
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { parseReport, fit };
