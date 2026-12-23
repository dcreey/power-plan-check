// Downloads the Power to Choose plan list and every English plan's Electricity Facts Label (EFL), politely:
// one request at a time per host, a pause between requests, and a cache so nothing is fetched twice.
//   node tools/fetch.js            fetch the CSV (if older than a day) and any EFL not in the cache
//   node tools/fetch.js --refresh  fetch the CSV again even if it is fresh
//   node tools/fetch.js --retry    fetch again the EFLs that failed with a network error, 429 or 5xx, more slowly
// Files go in cache/ (not committed): cache/ptc.csv, cache/efl/<id>.<pdf|html>, cache/efl/<id>.json (fetch notes).
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { parseCsv } = require('../lib/csv.js');

const ROOT = path.join(__dirname, '..');
const CACHE = path.join(ROOT, 'cache');
const EFL_DIR = path.join(CACHE, 'efl');
const CSV_URL = 'https://www.powertochoose.org/en-us/Plan/ExportToCsv';
const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
let HOST_DELAY_MS = 2000;
const PARALLEL_HOSTS = 6;
const TIMEOUT_MS = 30000;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const idFor = (url) => crypto.createHash('sha1').update(url).digest('hex').slice(0, 16);

async function get(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/pdf,text/html;q=0.9,*/*;q=0.5' }, redirect: 'follow', signal: ctl.signal });
    const buf = Buffer.from(await res.arrayBuffer());
    return { status: res.status, type: res.headers.get('content-type') || '', finalUrl: res.url, buf };
  } finally {
    clearTimeout(t);
  }
}

async function fetchCsv(refresh) {
  const file = path.join(CACHE, 'ptc.csv');
  if (!refresh && fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < 86400e3) return file;
  const r = await get(CSV_URL);
  if (r.status !== 200 || r.buf.length < 100000) throw new Error(`Plan list: HTTP ${r.status}, ${r.buf.length} bytes`);
  fs.writeFileSync(file, r.buf);
  return file;
}

function kindOf(r) {
  if (r.buf.subarray(0, 5).toString() === '%PDF-') return 'pdf';
  if (/html/i.test(r.type) || /<html|<!doctype/i.test(r.buf.subarray(0, 2000).toString())) return 'html';
  return 'bin';
}

async function main() {
  const refresh = process.argv.includes('--refresh');
  fs.mkdirSync(EFL_DIR, { recursive: true });
  const csv = await fetchCsv(refresh);
  const rows = parseCsv(fs.readFileSync(csv, 'utf8')).filter((r) => r.Language === 'English' && r.FactsURL);
  const urls = [...new Set(rows.map((r) => r.FactsURL.trim()))];
  const retry = process.argv.includes('--retry');
  if (retry) HOST_DELAY_MS = 10000;
  const failedBefore = (u) => {
    const f = path.join(EFL_DIR, idFor(u) + '.json');
    if (!fs.existsSync(f)) return true;
    const n = JSON.parse(fs.readFileSync(f, 'utf8'));
    return retry && (n.error || n.status === 429 || n.status >= 500);
  };
  const todo = urls.filter(failedBefore);
  console.log(`${rows.length} English plans, ${urls.length} EFL links, ${todo.length} to fetch`);
  const byHost = new Map();
  for (const u of todo) {
    let h;
    try { h = new URL(u).host; } catch { h = 'bad'; }
    if (!byHost.has(h)) byHost.set(h, []);
    byHost.get(h).push(u);
  }
  const queues = [...byHost.values()];
  let done = 0;
  async function worker() {
    for (let q; (q = queues.shift()); ) {
      for (const u of q) {
        const id = idFor(u);
        const note = { url: u, fetched: new Date().toISOString() };
        try {
          const r = await get(u);
          note.status = r.status;
          note.finalUrl = r.finalUrl;
          note.contentType = r.type;
          note.kind = kindOf(r);
          if (r.status === 200) fs.writeFileSync(path.join(EFL_DIR, `${id}.${note.kind}`), r.buf);
        } catch (e) {
          note.error = String(e.message || e);
        }
        fs.writeFileSync(path.join(EFL_DIR, id + '.json'), JSON.stringify(note, null, 1));
        if (++done % 50 === 0) console.log(`${done}/${todo.length}`);
        await sleep(HOST_DELAY_MS);
      }
    }
  }
  await Promise.all(Array.from({ length: PARALLEL_HOSTS }, worker));
  console.log('done');
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { idFor };
