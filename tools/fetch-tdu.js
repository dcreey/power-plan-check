// Fetches PUCT monthly residential delivery (TDU) rate report PDFs into data/tdu-puct.json.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const BASE = 'https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/';
const REPORTS = { Oncor: ['oncor'], CenterPoint: ['centerpoint'], TNMP: ['tnmp'], AEP: ['aep-central', 'aep-north'] };
const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const CACHE = path.join(__dirname, '..', 'cache', 'tdu');

function fit(bills) {
  const n = bills.length, mx = bills.reduce((s, b) => s + b[0], 0) / n, my = bills.reduce((s, b) => s + b[1], 0) / n;
  const k = bills.reduce((s, b) => s + (b[0] - mx) * (b[1] - my), 0) / bills.reduce((s, b) => s + (b[0] - mx) ** 2, 0);
  return { monthly: +(my - k * mx).toFixed(2), perKwh: +(k * 100).toFixed(4) };
}

function parseReport(text, columns) {
  const asOf = (text.match(/As of ([A-Z][a-z]+ \d{1,2}, \d{4})/) || text.match(/([A-Z][a-z]+ \d{1,2}, \d{4})/) || text.match(/(\d{1,2}\/\d{1,2}\/\d{4})/) || [])[1] || null;
  const lines = text.split('\n'), start = lines.findIndex((l) => /Residential/.test(l));
  const out = columns.map(() => ({ listed: {}, bills: [] }));
  let precise = false;
  for (const l of lines.slice(Math.max(0, start - 3), start + 20)) {
    const v = [...l.matchAll(/\$\s*\(?([\d.]+)\)?/g)].map((m) => parseFloat(m[1]));
    if (!v.length) continue;
    const put = (fn) => columns.forEach((_, i) => fn(out[i], v[i] ?? v[0]));
    const setOnce = (k, fn = (x) => x) => (o, x) => { if (o.listed[k] == null) o.listed[k] = fn(x); };
    if (/Customer Charge/.test(l)) put(setOnce('customer'));
    else if (/Metering Charge/.test(l)) put(setOnce('metering'));
    else if (/Volumetric/.test(l)) { precise = /0\.\d{5,}/.test(l); put(setOnce('perKwh', (x) => +(x * 100).toFixed(4))); }
    else { const m = l.match(/Average Residential Customer Bill \(([\d,]+) kWh\)/); if (m) put((o, x) => o.bills.push([+m[1].replace(',', ''), x])); if (m && /2,000/.test(m[1])) break; }
  }
  return out.map((o) => {
    const f = fit(o.bills), listedMonthly = (o.listed.customer || 0) + (o.listed.metering || 0);
    return { asOf, monthly: Math.abs(listedMonthly - f.monthly) < 0.1 ? +listedMonthly.toFixed(2) : f.monthly, perKwh: precise && Math.abs(o.listed.perKwh - f.perKwh) < 0.01 ? o.listed.perKwh : f.perKwh, fitted: f, listed: o.listed, averageBills: o.bills };
  });
}

async function main() {
  fs.mkdirSync(CACHE, { recursive: true });
  const tdu = {};
  for (const [name, keys] of Object.entries(REPORTS)) {
    const url = BASE + name + '_Rate_Report.pdf', res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    const file = path.join(CACHE, name + '.pdf');
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    const rows = parseReport(execFileSync('pdftotext', ['-layout', file, '-']).toString(), keys);
    keys.forEach((k, i) => (tdu[k] = { ...rows[i], source: url }));
    await new Promise((r) => setTimeout(r, 2000));
  }
  console.log(tdu);
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'tdu-puct.json'), JSON.stringify({ source: 'https://www.puc.texas.gov/industry/electric/rates/tdr.aspx', updated: new Date().toISOString().slice(0, 10), tdu }, null, 1) + '\n');
}
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { parseReport, fit };
