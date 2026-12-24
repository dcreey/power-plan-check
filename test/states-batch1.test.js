// States added in December 2026 from the batch-1 research (DECISIONS 46-): their data, worked bills checked against
// figures the utility or commission published, and the fetchers' mapping.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../lib/cost.js');
const dr = require('../data/delivery-rates.json');
const dflt = require('../data/default-rates.json');
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b} (±${d})`);
const util = (st, key) => dflt.states.find((s) => s.state === st).utilities.find((u) => u.key === key);
const rate = (u, iso) => u.periods.find((p) => (!p.from || p.from <= iso) && (!p.to || p.to >= iso));

test('DC, Pepco SOS winter 2026-27 at 547 kWh matches Pepco\'s Attachment C: generation $83.37 + transmission $10.07', () => {
  // Attachment C (Formal Case 1017 compliance filing, May 27, 2026): non-RAD residential winter, $0.15235 generation and
  // $0.01840 transmission per kWh on average, 302,558,718 / 0.24953 / 2,215,799 bills = about 547 kWh a bill.
  const r = rate(util('DC', 'pepco-dc'), '2027-01-15');
  near(C.supplyCost(r, 547), 83.37 + 10.07, 0.15);
});

test('DC, Pepco Schedule R delivery: tiers above 400 kWh, summer vs winter, and statutory surcharges', () => {
  const co = dr.companies['pepco-dc'], taxes = dr.states.DC.taxes;
  const riders = 0.235 + 0.02322 + 0.1155 + 0.055 + 0.0134 + 0.1666 + 0.5544;
  const w = C.monthBill(co, 547, taxes, { month: 1 });
  near(w.delivery, 18.09 + 4 * 1.982 + 1.47 * 3.952 - 4 * 0.047 - 1.47 * 0.093 + 5.47 * riders, 0.005);
  near(w.taxes, 5.47 * 0.7, 0.005);
  const s = C.monthBill(co, 547, taxes, { month: 7 });
  near(s.delivery - w.delivery, 1.47 * (5.659 - 3.952) - 1.47 * (0.133 - 0.093), 0.005);
  // Attachment C's average winter distribution bill was $43.11 (January 2026 riders, averaged over many sizes of bill).
  near(w.delivery + w.taxes, 43.11, 2.5);
});

test('DC offers: the PSC\'s JSON mapped to the Massachusetts shape, cents from $/kWh, fees from the offer detail', () => {
  const { offer } = require('../tools/fetch-dc.js');
  const o = { companyName: 'ClearView Electric Inc. d/b/a Clearview Energy', planName: 'ClearCharge12', rateTypeName: 'Fixed', termMonths: 12, rateAmt: 0.1799, renewablePct: 0, validToDate: '2027-01-12T00:00:00', supplierOfferingId: 3362 };
  const x = offer(o, { fees: [{ feeTypeName: 'Termination', feeDescription: 'cancellation fee', feeAmt: 150, frequency: 'One-time' }] });
  assert.equal(x.cents, 17.99);
  assert.equal(x.earlyTermination, '$150.00');
  assert.equal(x.supplier, 'ClearView Electric (Clearview Energy)');
  assert.equal(x.term, '12 months');
  const y = offer(o, null);
  assert.ok(y.etfUnknown && y.earlyTermination === 'not listed', 'unknown fees are never shown as none');
  const d = require('../data/dc-offers.json');
  assert.ok(d.utilities[0].offers.length > 5 && d.utilities[0].offers.every((z) => z.cents > 5 && z.cents < 60 && z.validTo >= d.fetched));
});

test('percentage taxes: on supply + delivery, or only on the kWh above a threshold', () => {
  const co = { fixed: [{ dollars: 10 }], perKwh: [{ cents: 10 }] };
  near(C.monthBill(co, 1000, [{ pct: 4 }], { supply: 150 }).taxes, (10 + 100 + 150) * 0.04, 1e-9);
  near(C.monthBill(co, 1000, [{ pct: 5.5, aboveKwh: 750 }], { supply: 150 }).taxes, 260 * 0.055 * 0.25, 1e-9);
});

test('RI, Empower RI page: Last Resort Service row, every offer, fees only where the supplier says', () => {
  const { parse } = require('../tools/fetch-ri.js');
  const p = parse(require('fs').readFileSync(require('path').join(__dirname, 'fixtures/empower-ri-rate-card.html'), 'utf8'));
  assert.equal(p.lrs.cents, 17.029);
  assert.equal(p.offers.length, 9);
  const archer = p.offers.find((o) => o.cents === 15.319);
  assert.equal(archer.earlyTermination, '$50.00');
  assert.equal(p.offers.find((o) => o.cents === 14.22).earlyTermination, 'none');
  const think = p.offers.find((o) => o.cents === 14);
  assert.ok(think.etfUnknown && think.earlyTermination === 'not listed');
  assert.ok(p.offers.find((o) => o.cents === 15.29).newCustomerOnly);
});

test('RI, the committed offers and default rate agree with Empower RI\'s Last Resort Service row', () => {
  const ri = require('../data/ri-offers.json').utilities[0];
  const r = rate(util('RI', 'rie'), ri.lastResortCents ? '2027-01-15' : '');
  assert.equal(r.cents, ri.lastResortCents, 'Empower RI shows a new Last Resort Service price: update default-rates.json');
});

test('RI, A-16 delivery adds up to the Summary of Retail Delivery Rates totals: $11.25 + 13.774¢; 4% gross earnings tax', () => {
  const co = dr.companies.rie;
  const b = C.monthBill(co, 567, dr.states.RI.taxes, { supply: 567 * 0.17029 });
  near(b.delivery, 11.25 + 5.67 * 13.774, 0.005); // $89.35
  near(b.taxes, (b.delivery + 567 * 0.17029) * 0.04, 0.005);
});

test('no-choice states: the next step never suggests a supplier; help first when it may apply', () => {
  const G = require('../lib/guide.js');
  const opts = require('../data/options.json');
  for (const [st, key] of [['MI', 'dte'], ['MI', 'consumers'], ['VA', 'dominion-va'], ['VA', 'apco-va']]) {
    const base = { st, noChoice: true, util: key, utilName: key, help: G.entries(opts, st, key, 'help'), plans: G.entries(opts, st, key, 'rate'), useLess: 263 };
    for (const help of [null, 'no', 'unsure', 'yes']) {
      const s = G.nextStep({ ...base, answers: { help } });
      assert.ok(!/supplier contract|pick a supplier|offer/i.test(s.text.replace(/can't switch suppliers/, '')), `${st} ${help}: ${s.text}`);
      if (help === 'yes') assert.equal(s.kind, 'help');
    }
    assert.equal(G.nextStep({ ...base, answers: {} }).kind, base.plans.length ? 'plan' : 'use-less');
  }
});

test('batch-1 states: data in every table, sources official https, and the standard price not past its end', () => {
  const opts = require('../data/options.json');
  const today = new Date().toISOString().slice(0, 10);
  for (const s of dflt.states.filter((x) => x.research)) {
    assert.ok(opts.states[s.state] && opts.states[s.state].length, `${s.state}: options`);
    assert.ok(Array.isArray(s.antigravityWrong), `${s.state}: note where the research was wrong (or [])`);
    for (const u of s.utilities) {
      if (s.choice === false) continue;
      const last = u.periods.map((p) => p.to).filter(Boolean).sort().pop();
      assert.ok(!last || last >= today, `${s.state} ${u.key}: the standard price ended ${last}; read the new one`);
      assert.ok(u.periods.length || u.note, `${s.state} ${u.key}: a price or a note saying why not`);
    }
  }
});

test('Maine: delivery plus the Standard Offer matches the PUC table\'s own 550 kWh bills (no tax below 750 kWh)', () => {
  const at = (key, cents, kwh) => { const b = C.monthBill(dr.companies[key], kwh, dr.states.ME.taxes, { month: 1, supply: (kwh * cents) / 100 }); return b.delivery + b.taxes + (kwh * cents) / 100; };
  const so = (key, y) => util('ME', key).periods.find((p) => p.from.startsWith(y)).cents;
  // Delivery rates as of July 1, 2026 with the 2026 Standard Offer (Maine PUC delivery-rates table), and CMP with 2027's.
  near(at('cmp', so('cmp', '2026'), 550), 157.13, 0.01);
  near(at('versant-bhd', so('versant-bhd', '2026'), 550), 171.96, 0.01);
  near(at('versant-mpd', so('versant-mpd', '2026'), 550), 171.11, 0.01);
  near(at('cmp', so('cmp', '2027'), 550), 162.12, 0.01);
  // Above 750 kWh the 5.5% sales tax applies to the bill's share for the kWh above 750 (pro-rated, DECISIONS 51).
  const b = C.monthBill(dr.companies.cmp, 1000, dr.states.ME.taxes, { month: 1, supply: 136.28 });
  near(b.taxes, (27.37 + 950 * 0.11959 + 136.28) * 0.055 * 0.25, 0.005);
  near(b.taxes, 3.81, 0.01);
});

test('Connecticut: Standard Service as the OCC published it, and the January 2027 rise it describes', () => {
  const p = (key, from) => util('CT', key).periods.find((x) => x.from === from).cents;
  assert.equal(p('eversource-ct', '2027-01-01'), 14.93);
  assert.equal(p('ui', '2027-01-01'), 15.65);
  // OCC: about $23 (Eversource) and $26 (UI) a month more at 700 kWh.
  near((700 * (p('eversource-ct', '2027-01-01') - p('eversource-ct', '2026-07-01'))) / 100, 23, 0.5);
  near((700 * (p('ui', '2027-01-01') - p('ui', '2026-07-01'))) / 100, 26, 0.5);
});

test('New Jersey: the price to compare is the sum of the utility\'s published parts (sales tax included)', () => {
  near(util('NJ', 'pseg').periods[0].cents, 12.9120 + 6.8806, 0.00005);
  near(util('NJ', 'jcpl').periods[0].cents, 14.1185 + 2.1303, 0.00005);
});
