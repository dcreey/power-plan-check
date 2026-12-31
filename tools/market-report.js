// Prints a Markdown market summary and random spot-check checklist for weekly data updates.
'use strict';
const path = require('node:path');
const C = require('../lib/cost.js');
const O = require('../lib/offers.js');
const data = (f) => require(path.join(__dirname, '..', 'data', f));
const d = data('texas-plans.json'), r = data('parse-report.json'), oh = data('oh-offers.json');

const A = [960, 900, 880, 910, 990, 1250, 1500, 1600, 1300, 980, 920, 970];
const B = [1300, 1150, 1100, 1200, 1500, 1900, 2300, 2400, 2000, 1500, 1200, 1350];
const c = r.counts, out = [
  `**Plans:** ${c.plans}; priced and checked ${c.direct + c.resolved} (${Math.round(c.parsedShare * 100)}%), weaker check ${c.weak}, not matched ${c.failed}, EFL not downloadable ${c.fetchFailed}, no text ${c.noText}.`, '',
  '| Area | Priced (12+ months, fixed) | Advertised cheapest: rank for household A | Cheapest for A | Cheapest for B |', '| --- | --- | --- | --- | --- |',
];
for (const area of Object.keys(d.tdu)) {
  const tdu = d.tdu[area], plans = d.plans.filter((p) => p.tdu === area && p.terms && p.termMonths >= 12 && p.rateType !== 'Variable');
  if (!plans.length) continue;
  const rank = (m) => plans.map((p) => ({ p, t: C.yearCost(p.terms, m, tdu).total })).sort((a, b) => a.t - b.t);
  const ra = rank(A), rb = rank(B), ad = [...ra].sort((a, b) => a.p.csvCents[1] - b.p.csvCents[1])[0];
  out.push(`| ${area} | ${plans.length} | ${ad.p.rep} ${ad.p.product} (${ad.p.csvCents[1]}¢): #${ra.indexOf(ad) + 1}, $${Math.round(ad.t - ra[0].t)} more | ${ra[0].p.rep} ${ra[0].p.product}, $${Math.round(ra[0].t)} | ${rb[0].p.rep} ${rb[0].p.product}, $${Math.round(rb[0].t)} |`);
}
out.push('', `**EFLs with older delivery charges than the PUCT's current ones:** ${d.plans.filter((p) => p.tduGap1000 >= 0.05).length}.`, '');
const priced = d.plans.filter((p) => p.terms);
const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const pick = shuffle(priced.filter((p) => p.check.direct)).slice(0, 10).concat(shuffle(priced.filter((p) => !p.check.direct)).slice(0, 5));
out.push('**Check these against their facts labels before merging:**', '');
for (const p of pick) out.push(`- [ ] ${p.rep}, ${p.product} (${p.tdu}): ${JSON.stringify(p.terms)}${p.check.direct ? '' : ` (${p.check.notes.join('; ')})`} [EFL](${p.efl})`);

out.push('', `**Ohio (PUCO charts, ${oh.updated}):**`, '', '| Utility | Price to compare | Offers | More than it for A | Price lasts under a year |', '| --- | --- | --- | --- | --- |');
for (const u of oh.utilities) {
  const p = u.priceToCompare, cs = u.offers.map((x) => O.compare(x, A, Array(12).fill(null), p)).filter(Boolean);
  out.push(`| ${u.name} | ${p.cents}¢ (${p.from} to ${p.to}) | ${u.offers.length} | ${cs.filter((x) => x.above).length} | ${cs.filter((x) => x.changesAfter).length} |`);
}
out.push('', '**Check these Ohio offers against the chart:**', '');
for (const { u, x } of shuffle(oh.utilities.flatMap((u) => u.offers.map((x) => ({ u, x })))).slice(0, 5)) {
  out.push(`- [ ] ${x.supplier} (${u.name}): ${x.cents}¢ ${x.rateType}, ${x.termMonths} mo.${x.introMonths ? `, intro ${x.introMonths} mo.` : ''}, fee $${x.monthlyFee || 0}/mo, cancel fee ${O.feeCell(O.ohioFee(x))}${x.flat ? `, flat $${x.flat.amount} up to ${x.flat.upTo} kWh` : ''} [chart](${u.source})`);
}
console.log(out.join('\n'));
