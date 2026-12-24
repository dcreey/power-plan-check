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
