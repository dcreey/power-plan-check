// "What can I change?" (lib/guide.js): the next-step rules, the options data, and the real Illuminating bill.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../lib/guide.js');
const V = require('../lib/verdict.js');
const C = require('../lib/cost.js');
const opts = require('../data/options.json');
const dr = require('../data/delivery-rates.json');
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);

const ohBase = { st: 'OH', util: 'illuminating', utilName: 'The Illuminating Company', ptcCents: 11.24, ptcEnds: 'Dec 31, 2026', stayCost: 1700, offersListed: true, help: G.entries(opts, 'OH', 'illuminating', 'help') };
// The household on the real bill (DECISIONS 44): 12 months, December 1,239 kWh.
const months = [1405, 1766, 1631, 942, 844, 1113, 1343, 1385, 1630, 996, 978, 1239];

test('Ohio, on an 8.79¢ + $14.95 36-month contract at the bill\'s usage: saves about $195 a year; check the end date', () => {
  const year = G.offerYear(months, 8.79, 14.95, () => 11.24);
  near(year, months.reduce((a, k) => a + V.monthSaving(k, 8.79, 14.95, 11.24), 0), 1e-9); // the same as the offer check
  near(year, 194.76, 0.01);
  const s = G.nextStep({ ...ohBase, answers: { contract: 'yes' }, offerCheck: { cents: 8.79, fee: 14.95, year } });
  assert.equal(s.kind, 'contract-saves');
  assert.match(s.text, /saves about \$195 a year against the 11\.24¢ standard price: put its end date in your calendar/);
  // At a flat 1,239 kWh every month it would be about $185.
  near(G.offerYear(Array(12).fill(1239), 8.79, 14.95, () => 11.24), 184.9, 0.1);
});

test('on a contract that costs more: say so, and how to leave (Illinois: no cancellation fee)', () => {
  const s = G.nextStep({ ...ohBase, answers: { contract: 'yes' }, offerCheck: { cents: 13, fee: 0, year: -250 } });
  assert.equal(s.kind, 'contract-costs');
  assert.match(s.text, /costs about \$250 a year more.*cancellation fee/);
  const il = G.nextStep({ ...ohBase, st: 'IL', answers: { contract: 'yes' }, offerCheck: { cents: 13, fee: 0, year: -250 } });
  assert.match(il.text, /can't charge a cancellation fee/);
});

test('on a contract, nothing entered: read the bill and enter it', () => {
  assert.equal(G.nextStep({ ...ohBase, answers: { contract: 'yes' } }).kind, 'contract-check');
  assert.equal(G.nextStep({ ...ohBase, answers: { contract: 'unsure' } }).kind, 'check-bill');
});

test('may qualify for help: apply; states with low-income supplier bars (OH PIPP, PA major CAP, MD OHEP/RCAP, IL LIHEAP/ESDA) warn you can\'t choose a supplier', () => {
  const s = G.nextStep({ ...ohBase, answers: { help: 'yes', contract: 'yes' } });
  assert.equal(s.kind, 'help');
  assert.match(s.text, /^You may qualify for PIPP Plus.*apply here\. On it you can't choose a supplier/);
  assert.ok(s.url.startsWith('https://'));
  const pa = G.nextStep({ ...ohBase, st: 'PA', util: 'ppl', utilName: 'PPL Electric', help: G.entries(opts, 'PA', 'ppl', 'help'), answers: { help: 'yes' } });
  assert.match(G.nextStep({ ...ohBase, answers: { contract: 'yes' }, calcWhere: 'at the end of the list below' }).text, /"Check an offer" at the end of the list below/);
  assert.match(pa.text, /^You may qualify for your utility's Customer Assistance Program.*can't choose a supplier/);
  const md = G.nextStep({ ...ohBase, st: 'MD', util: 'potomac-edison-md', utilName: 'Potomac Edison', help: G.entries(opts, 'MD', 'potomac-edison-md', 'help'), answers: { help: 'yes' } });
  assert.match(md.text, /can't choose a supplier/);
  const ma = G.nextStep({ ...ohBase, st: 'MA', util: 'eversource-east', utilName: 'Eversource', help: G.entries(opts, 'MA', 'eversource-east', 'help'), answers: { help: 'yes' } });
  assert.match(ma.text, /^You may qualify for your utility's discount rate/);
  assert.doesNotMatch(ma.text, /can't choose/);
  // "Not sure" ranks below a contract question, above price advice.
  assert.equal(G.nextStep({ ...ohBase, answers: { help: 'unsure' } }).kind, 'help');
  assert.equal(G.nextStep({ ...ohBase, answers: { help: 'unsure', contract: 'yes' } }).kind, 'contract-check');
});

test('not on a contract: a fixed offer that clears the bar, else the standard price', () => {
  const best = { name: 'APG&E, 9.49¢ fixed for 24 months', save: 210, months: 12, kind: 'switch', headline: 'Switch' };
  const s = G.nextStep({ ...ohBase, answers: { contract: 'no' }, best });
  assert.equal(s.kind, 'fixed-saves');
  assert.match(s.text, /A fixed plan below the standard price would save about \$210 over 12 months: APG&E/);
  const stay = G.nextStep({ ...ohBase, answers: {}, best: { ...best, kind: 'stay', save: 20 } });
  assert.equal(stay.kind, 'stay');
  assert.match(stay.text, /^The standard price is the best deal right now/);
  const oi = G.nextStep({ ...ohBase, answers: {}, best: { ...best, kind: 'only-if', headline: 'Only if you keep it the whole term' } });
  assert.match(oi.text, /only if you keep it the whole term/);
});

test('wants a price that can\'t change: name how long the standard price lasts and what a longer fixed price costs', () => {
  const best = { name: 'X', save: 20, months: 12, kind: 'stay', headline: 'Stay' };
  const s = G.nextStep({ ...ohBase, answers: { fixed: 'yes' }, best, fixedAlt: { name: 'AEP Energy, 10.35¢ 12 mo. fixed', save: -30, months: 12 } });
  assert.equal(s.kind, 'stay-fixed');
  assert.match(s.text, /fixed only until Dec 31, 2026\. For a price fixed longer, AEP Energy, 10\.35¢ 12 mo\. fixed would cost about \$30 more over 12 months/);
  assert.equal(G.nextStep({ ...ohBase, answers: { fixed: 'no' }, best, fixedAlt: { name: 'A', save: -30, months: 12 } }).kind, 'stay');
  const il = G.nextStep({ ...ohBase, st: 'IL', offersListed: false, shopAt: { name: 'Plug In Illinois', url: 'https://plugin.illinois.gov/' }, ptcAdjusts: true, ptcAbout: true, ptcEnds: 'May 31, 2027', answers: { fixed: 'yes' } });
  assert.match(il.text, /about 11\.24¢ \(at your usage\) standard price.*for one with a price fixed longer.*set until May 31, 2027, plus a monthly adjustment/);
});

test('Pennsylvania: the Standard Offer where the utility has it; elsewhere shop on PAPowerSwitch', () => {
  const so = G.entries(opts, 'PA', 'peco', 'rate').find((e) => e.saveFromPtcPct);
  assert.ok(so, 'PECO has the Standard Offer');
  assert.ok(!G.entries(opts, 'PA', 'ppl', 'rate').some((e) => e.saveFromPtcPct), 'PPL does not');
  const base = { st: 'PA', util: 'peco', utilName: 'PECO', ptcCents: 12.965, ptcEnds: 'May 31, 2027', stayCost: 1556, offersListed: false, shopAt: { name: 'PAPowerSwitch', url: 'https://www.papowerswitch.com/' }, help: [], answers: {} };
  const s = G.nextStep({ ...base, standardOffer: { save: 1556 * 0.07, url: so.url } });
  assert.equal(s.kind, 'standard-offer');
  assert.match(s.text, /About \$109 a year/);
  assert.equal(G.nextStep({ ...base, util: 'ppl', utilName: 'PPL Electric' }).kind, 'shop');
});

test('Texas: best plan vs month-to-month, the rollover, and "I don\'t need a fixed price"', () => {
  const tx = { best: { name: 'A · Simple 12', total: 1800 }, fallback: { name: 'M · Monthly', total: 2000 } };
  const s = G.nextStep({ st: 'TX', answers: {}, help: [], tx });
  assert.equal(s.kind, 'fixed-saves');
  assert.match(s.text, /Pick A · Simple 12: about \$1,800 a year, \$200 less than the cheapest month-to-month plan.*roll to a month-to-month price/);
  const cheapM = { ...tx, fallback: { name: 'M · Monthly', total: 1650 } };
  assert.equal(G.nextStep({ st: 'TX', answers: { fixed: 'no' }, help: [], tx: cheapM }).kind, 'month-to-month');
  assert.equal(G.nextStep({ st: 'TX', answers: { fixed: 'yes' }, help: [], tx: cheapM }).kind, 'fixed-saves');
  assert.match(G.nextStep({ st: 'TX', answers: { contract: 'yes' }, help: [], tx }).text, /end date.*roll to a month-to-month price/);
  // Not answered and month to month is cheaper by the bar: the fixed plan, with the trade-off named.
  const un = G.nextStep({ st: 'TX', answers: {}, help: [], tx: cheapM });
  assert.doesNotMatch(G.nextStep({ st: 'TX', answers: { fixed: 'yes' }, help: [], tx: cheapM }).text, /doesn't matter/);
  assert.match(un.text, /^Pick A · Simple 12: about \$1,800 a year with a fixed price\. M · Monthly \(month to month\) costs about \$150 a year less now, but its price can change any month/);
});

test('options data: every shown entry has an official https source and a checked date; unconfirmed ones never show', () => {
  for (const [st, list] of Object.entries(opts.states)) {
    for (const e of list) {
      assert.ok(/^https:\/\//.test(e.source) && /^https:\/\//.test(e.url), `${e.id} source`);
      assert.match(e.checked, /^\d{4}-\d{2}-\d{2}$/, e.id);
      assert.ok(['help', 'aggregation', 'rate', 'note'].includes(e.kind), e.id);
    }
    assert.ok(G.entries(opts, st, null).every((e) => e.confirmed));
  }
  for (const st of ['MA', 'OH', 'PA', 'IL', 'MD', 'TX']) assert.ok(G.entries(opts, st, null, 'help').length >= 1, `${st} has a help program`);
  assert.ok(!G.entries(opts, 'IL', 'comed', 'help').some((e) => e.id === 'il-pipp'));
  assert.ok(G.jumps(opts, 'IL', 'comed').some((x) => /PJM/.test(x.text)));
  assert.ok(!G.jumps(opts, 'IL', 'ameren-il').some((x) => /PJM/.test(x.text)), 'Ameren Illinois is not on PJM');
  assert.ok(!G.jumps(opts, 'MA', 'unitil').some((x) => /PJM/.test(x.text)));
});

test('delivery share and using less, Illuminating at the bill\'s 1,239 kWh: about half the bill is delivery and tax', () => {
  const co = dr.companies.illuminating, taxes = dr.states.OH.taxes;
  const b = C.monthBill(co, 1239, taxes);
  const sh = G.deliveryShare({ supply: (1239 * 11.24) / 100, delivery: b.delivery, taxes: b.taxes });
  near(sh.share, 0.457, 0.01);
  const other = (k) => { const x = C.monthBill(co, k, taxes); return x.delivery + x.taxes; };
  const less = G.usingLess([1239], 11.24, other);
  near(less.supply, 13.93, 0.01);
  assert.ok(less.delivery > 5, 'a cut also lowers per-kWh delivery charges');
  assert.equal(G.usingLess([1000], 10, null).delivery, null);
});

test('New York (monthly variable supply, ptcCents=null): offer check never compares against 0.00¢', () => {
  const nyBase = { st: 'NY', util: 'coned', utilName: 'Con Edison', ptcCents: null, ptcEnds: '', stayCost: 0, offersListed: false, shopAt: { name: 'NY DPS Power to Choose', url: 'https://documents.dps.ny.gov/PTC/home' }, help: G.entries(opts, 'NY', 'coned', 'help') };
  const c = G.nextStep({ ...nyBase, answers: { contract: 'yes' }, offerCheck: { cents: 10.5, fee: 0, year: null } });
  assert.equal(c.kind, 'contract-check');
  assert.match(c.text, /10\.5¢.*changes every month/);
  assert.doesNotMatch(c.text, /0\.00¢/);
  const s = G.nextStep({ ...nyBase, answers: {} });
  assert.equal(s.kind, 'shop');
  assert.match(s.text, /recent Con Edison bills/);
  assert.doesNotMatch(s.text, /0\.00¢/);
});
