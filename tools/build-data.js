// Builds the Texas plan data from the cached Power to Choose CSV and EFLs (run tools/fetch.js first).
//   node tools/build-data.js
// Writes:
//   data/texas-plans.json   every English plan: the CSV's facts plus the terms read from its EFL, and whether
//                           those terms reproduce the EFL's own 500/1,000/2,000 kWh averages
//   data/tdu.json           delivery charges per delivery area (most common value across EFLs)
//   data/parse-report.json  how many parsed, how, and every failure with its reason, by host
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { parseCsv } = require('../lib/csv.js');
const { toText } = require('../lib/totext.js');
const { parseFee } = require('../lib/offers.js');
const { parseEfl, labelFee, resolve, check } = require('../lib/efl.js');
const { idFor } = require('./fetch.js');
const { averageCents } = require('../lib/cost.js');

const ROOT = path.join(__dirname, '..');
const EFL_DIR = path.join(ROOT, 'cache', 'efl');
const OUT = path.join(ROOT, 'data');

const TDU_KEYS = {
  'ONCOR ELECTRIC DELIVERY COMPANY': 'oncor',
  'CENTERPOINT ENERGY HOUSTON ELECTRIC LLC': 'centerpoint',
  'AEP TEXAS CENTRAL': 'aep-central',
  'AEP TEXAS NORTH': 'aep-north',
  'TEXAS-NEW MEXICO POWER COMPANY': 'tnmp',
  'LUBBOCK POWER & LIGHT SYSTEM': 'lubbock',
  'NUECES ELECTRIC COOPERATIVE': 'nueces',
};

function textFor(url) {
  const id = idFor(url);
  const noteFile = path.join(EFL_DIR, id + '.json');
  if (!fs.existsSync(noteFile)) return { error: 'not fetched' };
  const note = JSON.parse(fs.readFileSync(noteFile, 'utf8'));
  if (note.error) return { error: 'fetch failed: ' + note.error, note };
  if (note.status !== 200) return { error: 'HTTP ' + note.status, note };
  const src = path.join(EFL_DIR, `${id}.${note.kind}`);
  if (!fs.existsSync(src)) return { error: 'no file', note };
  if (note.kind === 'html') {
    const html = fs.readFileSync(src, 'utf8');
    const oct = octopus(html);
    if (oct) return { octopus: oct, note };
  }
  const txt = path.join(EFL_DIR, id + '.txt');
  if (!fs.existsSync(txt)) fs.writeFileSync(txt, toText(src));
  const t = fs.readFileSync(txt, 'utf8');
  if (t.replace(/\s/g, '').length < 200) return { error: note.kind === 'html' ? 'page built by JavaScript, no text' : 'no text in file (scanned image?)', note };
  return { text: t, note };
}

// Each area's delivery charges and the day they were downloaded (updated): the PUCT reports' own download, or the
// plan list's for charges read off the labels.
function currentCharges(fromEfls, puct, csvDate) {
  const out = {};
  for (const k of new Set([...Object.keys(fromEfls), ...Object.keys(puct.tdu)])) {
    const q = puct.tdu[k], e = fromEfls[k];
    out[k] = q ? { monthly: q.monthly, perKwh: q.perKwh, source: 'PUCT monthly report', asOf: q.asOf, updated: puct.updated } : { monthly: e.monthly, perKwh: e.perKwh, source: 'newest EFLs', asOf: e.newestEfl, updated: csvDate };
  }
  return out;
}

// Octopus Energy's EFL pages carry the terms as JSON (__NEXT_DATA__). Standing rate is in cents.
function octopus(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  try {
    const s = JSON.parse(m[1]).props.pageProps.eflSnapshot.snapshotData;
    const r = s.rates;
    const plan = {
      base: parseFloat(r.monthlySubscriptionFees || 0) / 100,
      energy: [{ from: 0, to: null, cents: parseFloat(r.energyCharge) }],
      credits: [], fees: [], perKwhCredits: [],
      tdu: { monthly: parseFloat(r.serviceProviderStandingRate) / 100, perKwh: parseFloat(r.serviceProviderConsumptionRate) },
    };
    const a = s.averagePrices;
    const averages = { values: [a['500_kwh'], a['1000_kwh'], a['2000_kwh']].map(parseFloat), decimals: [2, 2, 2] };
    const complex = r.discountedRates || r.ioDiscountedRates || (r.penaltyRates && parseFloat(r.penaltyRates)) || r.usageDiscountAmount || s.productDetails.basedOnTimeOfUse;
    return { plan, averages, complex: !!complex, date: (JSON.parse(m[1]).props.pageProps.eflSnapshot.activeFrom || '').slice(0, 10) || null };
  } catch {
    return null;
  }
}

const mode = (arr) => {
  const c = new Map();
  for (const x of arr) c.set(x, (c.get(x) || 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0];
};

function main() {
  const rows = parseCsv(fs.readFileSync(path.join(ROOT, 'cache', 'ptc.csv'), 'utf8')).filter((r) => r.Language === 'English');
  const csvDate = fs.statSync(path.join(ROOT, 'cache', 'ptc.csv')).mtime.toISOString().slice(0, 10);

  // Pass 1: parse every EFL with its own numbers.
  const work = rows.map((r) => {
    const url = (r.FactsURL || '').trim();
    const tdu = TDU_KEYS[r.TduCompanyName] || r.TduCompanyName;
    const got = url ? textFor(url) : { error: 'no EFL link' };
    let parsed = null, res = null;
    if (got.octopus) {
      let r0 = check(got.octopus.plan, got.octopus.averages);
      // The rendered EFL shows a $5.00 autopay discount that the JSON leaves out; the averages include it.
      if (!r0.ok) {
        const withAutopay = { ...got.octopus.plan, credits: [{ amount: 5, min: 0, max: null, condition: 'autopay' }] };
        const r1 = check(withAutopay, got.octopus.averages);
        if (r1.ok) { got.octopus.plan = withAutopay; r0 = r1; got.octopus.autopay = true; }
      }
      res = r0.ok ? { ok: true, plan: got.octopus.plan, got: r0.got, notes: ['Octopus EFL data (JSON)'].concat(got.octopus.autopay ? ['$5 autopay discount from the rendered EFL'] : []), direct: !got.octopus.autopay } : { ok: false, reason: 'averages do not match', plan: got.octopus.plan, got: r0.got };
      if (got.octopus.complex) res = { ...res, ok: false, reason: 'discount/time-of-use terms not read yet' };
      parsed = { averages: got.octopus.averages };
    } else if (got.text) {
      parsed = parseEfl(got.text);
      res = resolve(parsed, null);
    }
    return { r, url, tdu, got, parsed, res };
  });

  // Delivery charges per area: the most common pair among EFLs that parsed with their own TDU numbers.
  // EFLs are often weeks old and delivery charges change (usually March and September, sometimes in between),
  // so the most common value can be out of date. Use the value on the most recently dated EFLs; among values
  // seen on that newest date, the most common. Every value seen is kept for checking.
  const tduVotes = {};
  for (const w of work) if (w.res && w.res.ok && /TDU from EFL|Octopus/.test(w.res.notes.join()) && w.res.plan.tdu.perKwh > 0 && w.res.plan.tdu.monthly > 0) {
    const date = (w.parsed && w.parsed.date) || (w.got.octopus && w.got.octopus.date) || null;
    (tduVotes[w.tdu] ||= []).push({ pair: `${+w.res.plan.tdu.monthly.toFixed(2)}|${+w.res.plan.tdu.perKwh.toFixed(4)}`, date });
  }
  const tduTable = {};
  for (const [k, v] of Object.entries(tduVotes)) {
    const byPair = {};
    for (const x of v) {
      const b = (byPair[x.pair] ||= { n: 0, newest: '' });
      b.n++;
      if (x.date && x.date > b.newest) b.newest = x.date;
    }
    const ranked = Object.entries(byPair).filter(([, b]) => b.n >= 3).sort((a, b) => (b[1].newest > a[1].newest ? 1 : b[1].newest < a[1].newest ? -1 : b[1].n - a[1].n));
    const [pair, b] = ranked[0] || mode(v.map((x) => x.pair));
    const [monthly, perKwh] = pair.split('|').map(Number);
    tduTable[k] = { monthly, perKwh, efls: b.n, newestEfl: b.newest, seen: Object.fromEntries(Object.entries(byPair).map(([p2, x]) => [p2, { efls: x.n, newest: x.newest }])) };
  }

  // The delivery charges every plan is priced with: the PUCT's current monthly report where there is one
  // (tools/fetch-tdu.js), otherwise the value on the newest EFLs (Lubbock).
  const eflTduTable = tduTable;
  const puctFile = path.join(OUT, 'tdu-puct.json');
  const puct = fs.existsSync(puctFile) ? JSON.parse(fs.readFileSync(puctFile, 'utf8')) : { tdu: {} };
  const currentTdu = currentCharges(eflTduTable, puct, csvDate);

  // Pass 2: retry failures with the shared delivery charges (some EFLs don't print them).
  for (const w of work) {
    if (w.parsed && w.parsed.components && !(w.res && w.res.ok) && (eflTduTable[w.tdu] || currentTdu[w.tdu])) {
      let r2 = resolve(w.parsed, eflTduTable[w.tdu]);
      if (!r2.ok && currentTdu[w.tdu]) r2 = resolve(w.parsed, currentTdu[w.tdu]);
      if (r2.ok) w.res = r2;
    }
  }
  // Pass 3: EFLs that print no delivery charges and predate the current ones: fit them (weaker check).
  for (const w of work) {
    if (w.parsed && w.parsed.components && !(w.res && w.res.ok)) {
      const r3 = resolve(w.parsed, null, { allowFit: true });
      if (r3.ok) w.res = r3;
    }
  }

  const plans = [];
  const failures = [];
  const counts = { plans: rows.length, direct: 0, resolved: 0, weak: 0, failed: 0, fetchFailed: 0, noText: 0 };
  const byHost = {};
  for (const w of work) {
    const r = w.r;
    let host = 'none';
    try { host = new URL(w.url).host; } catch { /* no link */ }
    byHost[host] ||= { plans: 0, ok: 0 };
    byHost[host].plans++;
    const csvAvg = [r.kwh500, r.kwh1000, r.kwh2000].map((x) => Math.round(parseFloat(x) * 100000) / 1000);
    const p = {
      id: r.idKey,
      tdu: w.tdu,
      rep: r.RepCompany.trim(),
      product: r.Product.trim(),
      csvCents: csvAvg,
      prepaid: r.PrePaid === 'True',
      timeOfUse: r.TimeOfUse === 'True',
      rateType: r.RateType,
      renewablePct: Number(r.Renewable) || 0,
      termMonths: Number(r.TermValue) || 0,
      cancelFee: r.CancelFee,
      ptcNewCustomer: r.NewCustomer === 'TRUE', // Power to Choose's NewCustomer column; meaning not documented
      minUsage: r.MinUsageFeesCredits === 'TRUE',
      feesCredits: r['Fees/Credits'] || '',
      efl: w.url,
      enroll: (r.EnrollURL || '').trim(),
      website: (r.Website || '').trim(),
    };
    // The label is the binding document: its fee is kept when it isn't the list's, in amount or in kind (once, or per month left).
    const onLabel = labelFee(w.got.text), lf = parseFee(onLabel, p.termMonths), cf = parseFee(p.cancelFee, p.termMonths);
    if (onLabel && (lf.kind !== cf.kind || lf.amount !== cf.amount)) p.labelCancelFee = onLabel;
    if (w.res && w.res.ok) {
      byHost[host].ok++;
      if (w.res.weak) counts.weak++; else if (w.res.direct) counts.direct++; else counts.resolved++;
      const { tdu, ...terms } = w.res.plan;
      // Delivery bundled into the plan's own charges (EFL lists zero delivery and says it's included).
      if (tdu && tdu.monthly === 0 && tdu.perKwh === 0 && w.got.text && /bundled|included in (?:the|your) (?:base|energy|monthly)|includes? (?:all )?(?:tdu|tdsp|delivery)/i.test(w.got.text)) terms.tduIncluded = true;
      p.terms = terms;
      p.eflTdu = tdu;
      p.eflCents = w.parsed.averages.values;
      p.eflDate = w.parsed.date || (w.got.octopus && w.got.octopus.date) || null;
      p.check = { recomputed: w.res.got, notes: w.res.notes, direct: !!w.res.direct, weak: !!w.res.weak };
      // The EFL's averages against the CSV's: they should match, or the EFL is a different version.
      p.csvMatchesEfl = csvAvg.every((v, i) => Math.abs(v - p.eflCents[i]) <= 0.06);
    } else {
      if (!w.got.text && !w.got.octopus) {
        if (/fetch failed|HTTP|not fetched|no file/.test(w.got.error)) counts.fetchFailed++; else counts.noText++;
      } else counts.failed++;
      p.parseError = w.got.error || (w.res && w.res.reason) || 'unknown';
      if (w.res && w.res.got) p.parseAttempt = { got: w.res.got, want: w.parsed.averages && w.parsed.averages.values, plan: w.res.plan };
      failures.push({ id: p.id, host, rep: p.rep, product: p.product, tdu: p.tdu, error: p.parseError, efl: w.url, attempt: p.parseAttempt });
    }
    // Bill-credit trap check that needs no EFL: the 1,000 kWh price far below the line from 500 to 2,000.
    const line1000 = csvAvg[0] + ((csvAvg[2] - csvAvg[0]) * 500) / 1500;
    p.csvDip = Math.round((line1000 - csvAvg[1]) * 100) / 100;
    plans.push(p);
  }

  // Flags on parsed plans.
  for (const p of plans) {
    if (!p.terms) continue;
    const tdu = currentTdu[p.tdu] || p.eflTdu;
    // How far the EFL's delivery charges are from today's, in cents per kWh at 1,000 kWh: a positive number
    // means the EFL's advertised prices are that much too low.
    if (p.eflTdu && !(p.check && p.check.weak)) p.tduGap1000 = +(((tdu.monthly - p.eflTdu.monthly) * 100 + (tdu.perKwh - p.eflTdu.perKwh) * 1000) / 1000).toFixed(3);
    const flags = [];
    const cr = p.terms.credits || [];
    if (cr.length) {
      const c0 = cr.reduce((a, b) => (a.min <= b.min ? a : b));
      const below = averageCents(p.terms, c0.min - 1, tdu), at = averageCents(p.terms, c0.min, tdu);
      flags.push({ type: 'bill-credit', kwh: c0.min, max: c0.max, amount: c0.amount, belowCents: +below.toFixed(2), atCents: +at.toFixed(2) });
    }
    for (const f of p.terms.fees || []) flags.push({ type: 'minimum-usage-fee', kwh: f.below, amount: f.amount });
    if ((p.terms.energy || []).length > 1) flags.push({ type: 'tiered' });
    if (p.terms.tou) flags.push({ type: 'time-of-use' });
    if (p.termMonths && p.termMonths < 12) flags.push({ type: 'short-term', months: p.termMonths });
    if (p.rateType === 'Variable') flags.push({ type: 'variable' });
    p.flags = flags;
  }

  const good = counts.direct + counts.resolved;
  counts.parsedShare = +(good / counts.plans).toFixed(3);
  counts.parsedShareOfFetched = +(good / (counts.plans - counts.fetchFailed - counts.noText)).toFixed(3);
  counts.withWeakShare = +((good + counts.weak) / counts.plans).toFixed(3);
  fs.mkdirSync(OUT, { recursive: true });
  const meta = { source: 'https://www.powertochoose.org/en-us/Plan/ExportToCsv', updated: csvDate, built: new Date().toISOString().slice(0, 10) };
  fs.writeFileSync(path.join(OUT, 'texas-plans.json'), JSON.stringify({ ...meta, tdu: currentTdu, plans }));
  fs.writeFileSync(path.join(OUT, 'tdu.json'), JSON.stringify({ ...meta, note: 'current: what every plan is priced with (PUCT monthly report; newest EFLs for Lubbock). onEfls: every delivery-charge pair seen on EFLs that parsed with their own numbers.', current: currentTdu, onEfls: eflTduTable }, null, 1) + '\n');
  const hosts = Object.entries(byHost).map(([h, v]) => ({ host: h, ...v, failed: v.plans - v.ok })).sort((a, b) => b.failed - a.failed);
  const reasons = {};
  for (const f of failures) reasons[f.error] = (reasons[f.error] || 0) + 1;
  fs.writeFileSync(path.join(OUT, 'parse-report.json'), JSON.stringify({ ...meta, counts, reasons, hosts, failures }, null, 1) + '\n');
  console.log(counts, reasons);
  console.log('worst hosts', hosts.slice(0, 15).map((h) => `${h.host} ${h.failed}/${h.plans}`).join('\n'));
  console.log('tdu', currentTdu);
  const gaps = plans.filter((p) => p.tduGap1000 != null);
  console.log('EFLs with out-of-date delivery charges:', gaps.filter((p) => Math.abs(p.tduGap1000) >= 0.05).length, 'of', gaps.length);
}

if (require.main === module) main();
module.exports = { octopus, currentCharges, TDU_KEYS };
