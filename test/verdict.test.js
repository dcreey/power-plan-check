// "Should I switch?" verdicts (lib/verdict.js), the selection in the address (lib/urlstate.js), and a real
// Illuminating Company bill (only its numbers: Nov 6 to Dec 7, 2026, 1,239 kWh, Rate RS).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const V = require('../lib/verdict.js');
const U = require('../lib/urlstate.js');
const C = require('../lib/cost.js');
const dr = require('../data/delivery-rates.json');
const dflt = require('../data/default-rates.json');
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);
const base = { stay: "Ohio Edison's standard price", months: 12, start: new Date(2027, 0, 15), resets: '', aggregation: '' };

test('the bar: $50 a year or 5% of staying, whichever is larger, prorated to the months compared', () => {
  assert.equal(V.bar(600, 12), 50);
  assert.equal(V.bar(2000, 12), 100);
  assert.equal(V.bar(300, 6), 25);
});

test('clear savings: switch, with a check-by line when the price ends', () => {
  const v = V.verdict({ ...base, offer: 'APG&E, 9¢ fixed', offerCost: 1500, stayCost: 1700, termMonths: 12, rollsTo: 'becomes variable' });
  assert.equal(v.kind, 'switch');
  assert.match(v.headline, /^Switch to APG&E, 9¢ fixed: about \$200 less over the 12 months$/);
  assert.equal(v.checkBy, 'Dec 2027');
  assert.ok(v.reasons.some((r) => /Check by Dec 2027.*becomes variable/.test(r)));
});

test('below the bar: stay', () => {
  const v = V.verdict({ ...base, offer: 'X', offerCost: 1670, stayCost: 1700 });
  assert.equal(v.kind, 'stay');
  assert.match(v.reasons[0], /saves only about \$30 .* under the \$85/);
});

test('costs more: stay', () => {
  const v = V.verdict({ ...base, offer: 'X', offerCost: 1800, stayCost: 1700 });
  assert.equal(v.kind, 'stay');
  assert.match(v.reasons[0], /would cost about \$100 more/);
});

test('a cancellation fee bigger than the savings: only if you keep it the whole term', () => {
  const v = V.verdict({ ...base, offer: 'X', offerCost: 1600, stayCost: 1700, cancelFee: 150 });
  assert.equal(v.kind, 'only-if');
  assert.match(v.headline, /^Only if you keep it the whole term: cancelling costs \$150, more than the \$100 it saves$/);
});

test('the price to compare dropped below the offer in the past year: only if it stays above', () => {
  const v = V.verdict({ ...base, offer: 'X', offerCost: 1500, stayCost: 1700, history: { low: 8.55, high: 12.1, period: 'Jan 2026 to Dec 2026', offerCents: 9.5 } });
  assert.equal(v.kind, 'only-if');
  assert.match(v.headline, /stays above 9\.50¢: over Jan 2026 to Dec 2026 it went as low as 8\.55¢/);
  const ok = V.verdict({ ...base, offer: 'X', offerCost: 1500, stayCost: 1700, history: { low: 10, high: 12.1, period: 'p', offerCents: 9.5 } });
  assert.equal(ok.kind, 'switch');
  assert.ok(ok.reasons.some((r) => /would have saved even at the low/.test(r)));
});

test('no offer selected: stay, saying why', () => {
  const v = V.verdict({ ...base, offer: null, noOffer: 'No offer entered.' });
  assert.equal(v.kind, 'stay');
  assert.deepEqual(v.reasons, ['No offer entered.']);
});

test('Texas: the best plan, another plan, and a cheaper month-to-month plan', () => {
  const best = { name: 'A', total: 1800 }, fb = { name: 'M', total: 2000 };
  assert.equal(V.texas({ sel: { ...best, termMonths: 12 }, best, fallback: fb, start: new Date(2027, 0, 15) }).kind, 'switch');
  const other = V.texas({ sel: { name: 'B', total: 1950 }, best, fallback: fb });
  assert.equal(other.kind, 'other');
  assert.match(other.headline, /^Pick A instead: about \$150 less a year$/);
  assert.equal(V.texas({ sel: { name: 'B', total: 1820 }, best, fallback: fb }).kind, 'switch'); // $20 more: under the $90 bar
  const mtm = V.texas({ sel: best, best, fallback: { name: 'M', total: 1500 } });
  assert.equal(mtm.kind, 'only-if');
  assert.match(mtm.headline, /you want the price fixed/);
  const fee = V.texas({ sel: { ...best, cancelFee: 300 }, best, fallback: fb });
  assert.match(fee.headline, /cancelling costs \$300, more than the \$200/);
});

test('the selection round-trips through the address', () => {
  const cfg = { states: { TX: 1, MA: 1, OH: 1, IL: 1, PA: 1, MD: 1 }, questions: { best: 1, switch: 1 }, defaults: { short: false, variable: false, prepaid: true, tou: true }, none: 'none' };
  for (const view of [
    { st: 'TX', area: 'oncor', opts: { ...cfg.defaults, variable: true }, all: true, q: 'switch', offerC: '', offerF: '', offerS: '', pick: '11682' },
    { st: 'OH', area: 'illuminating', opts: { ...cfg.defaults }, all: false, q: 'best', offerC: '8.79', offerF: '14.95', offerS: '', pick: V.offerId('Public Power LLC', 8.99, 12) },
    { st: 'MA', area: 'unitil', opts: { ...cfg.defaults }, all: false, q: 'best', offerC: '', offerF: '', offerS: '', pick: 'massachusetts-gas-electric-16.09-24' },
  ]) {
    const back = U.decode(new URLSearchParams(U.encode(view, cfg)), { opts: {} }, cfg);
    assert.deepEqual(back, view);
  }
  assert.equal(V.offerId('Public Power LLC', 8.99, 12), 'public-power-llc-8.99-12');
});

// A real bill (DECISIONS 44). Delivery and taxes from data/delivery-rates.json; supplier: $14.95 + 8.790¢.
test('real Illuminating bill, 1,239 kWh: delivery + kWh tax within $0.25 of $117.26; supplier $123.86; total about $241.12', () => {
  const co = dr.companies.illuminating, b = C.monthBill(co, 1239, dr.states.OH.taxes);
  near(b.delivery + b.taxes, 117.26, 0.25);
  const supply = 14.95 + (1239 * 8.79) / 100;
  near(supply, 123.86, 0.005);
  near(supply + b.delivery + b.taxes, 241.12, 0.25);
});

test('real Illuminating bill: the offer check numbers against the 11.24¢ price to compare', () => {
  const cei = dflt.states.find((s) => s.state === 'OH').utilities.find((u) => u.key === 'illuminating');
  assert.ok(cei.periods.some((p) => p.cents === 11.24 && p.from <= '2026-12-07' && p.to >= '2026-11-06'), 'the price to compare printed on the bill');
  near(V.monthSaving(1239, 8.79, 14.95, 11.24), 15.41, 0.01); // this month: about $15
  const year = [1405, 1766, 1631, 942, 844, 1113, 1343, 1385, 1630, 996, 978, 1239].reduce((a, k) => a + V.monthSaving(k, 8.79, 14.95, 11.24), 0);
  near(year, 194.76, 0.01); // about $195 a year if the price to compare held
  near(V.breakEven(14.95, 8.79, 11.24), 610.2, 0.1); // about 610 kWh a month
  const v = V.verdict({ ...base, offer: 'the offer at 8.79¢ + $14.95 a month', offerCost: 15272 * 0.0879 + 12 * 14.95, stayCost: 15272 * 0.1124, fee: 14.95, offerCents: 8.79, ptcCents: 11.24, onContract: true });
  assert.equal(v.kind, 'switch');
  assert.ok(v.reasons.some((r) => /above about 610 kWh/.test(r)));
  assert.ok(v.reasons.some((r) => /Check its end date.*36-month.*variable/.test(r)));
});
