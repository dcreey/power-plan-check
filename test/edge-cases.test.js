// Regression and Rule 37/38 boundary tests: unknown/missing/invalid inputs are never silently coerced to 0 or "none".
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../lib/aicopy.js');
const C = require('../lib/cost.js');
const { parseCsv } = require('../lib/csv.js');
const { stale } = require('../lib/delivery-age.js');
const { eflDate } = require('../lib/efl.js');
const G = require('../lib/guide.js');
const O = require('../lib/offers.js');
const { parseRow } = require('../lib/ohio.js');
const { planFlags } = require('../tools/build-data.js');

test('planFlags skips unconditional monthly/autopay credits (min: 0) and only flags threshold cliffs', () => {
  const tdu = { monthly: 4.39, perKwh: 5.29 };
  const autopayPlan = {
    termMonths: 12,
    rateType: 'Fixed',
    terms: { base: 0, energy: [{ from: 0, to: null, cents: 10 }], credits: [{ amount: 5, min: 0, max: null, condition: 'autopay' }], fees: [] },
  };
  assert.deepEqual(planFlags(autopayPlan, tdu), []);

  const cliffPlan = {
    termMonths: 12,
    rateType: 'Fixed',
    terms: { base: 0, energy: [{ from: 0, to: null, cents: 14 }], credits: [{ amount: 100, min: 1000, max: null }], fees: [] },
  };
  const flags = planFlags(cliffPlan, tdu);
  assert.equal(flags.length, 1);
  assert.equal(flags[0].type, 'bill-credit');
  assert.equal(flags[0].kwh, 1000);
  assert.ok(Number.isFinite(flags[0].belowCents) && Number.isFinite(flags[0].atCents));
  assert.ok(flags[0].belowCents > flags[0].atCents + 9);
});

test('guide.nextStep never fabricates 0.00¢ when ptcCents is missing on an offers-listed state', () => {
  const step = G.nextStep({ st: 'MA', util: 'unitil', utilName: 'Unitil', ptcCents: null, offersListed: true, help: [], answers: { contract: 'yes' } });
  assert.equal(step.kind, 'contract-check');
  assert.doesNotMatch(step.text, /0\.00¢/);
  assert.match(step.text, /above the standard price/);
});

test('Ohio parseRow keeps missing cancellation fee as null (unknown), not 0 (none)', () => {
  const mkRow = (etfCell) => `<tr><td><input></td><td><span class='retail-title'>Acme Energy</span></td><td>0.105</td><td>Fixed</td><td>0%</td><td>No</td><td>12 mo.</td><td>${etfCell}</td><td>$0</td><td></td></tr>`;
  const missing = parseRow(mkRow('See terms'));
  assert.equal(missing.cancelFee, null);
  assert.equal(O.ohioFee(missing).kind, 'unknown');
  const zero = parseRow(mkRow('$0'));
  assert.equal(zero.cancelFee, 0);
  assert.equal(O.ohioFee(zero).kind, 'none');
});

test('offers.listAge rejects impossible calendar dates and enforces 7-day threshold for unknown states', () => {
  const now = new Date(2026, 11, 30, 12);
  assert.equal(O.listAge('2026-02-30', now, 'TX').days, null);
  assert.equal(O.listAge('2026-02-30', now, 'TX').old, true);
  assert.equal(O.listAge('2026-12-20', now, 'ZZ').old, true);
  assert.equal(O.compare({ cents: -5, rateType: 'fixed', termMonths: 12 }, Array(12).fill(1000), Array(12).fill({ cents: 10 }), null), null);
});

test('cost.yearFromBill returns null for out-of-range or NaN month indices', () => {
  assert.equal(C.yearFromBill(150, 15, -1, 'texas'), null);
  assert.equal(C.yearFromBill(150, 15, 12, 'texas'), null);
  assert.equal(C.yearFromBill(150, 15, NaN, 'north'), null);
});

test('aicopy dollars and cents return "?" for non-numeric, empty, boolean, and non-finite inputs', () => {
  for (const bad of [null, undefined, '', false, true, NaN, Infinity, -Infinity, '12']) {
    assert.equal(A.dollars(bad), '?', String(bad));
    assert.equal(A.cents(bad), '?', String(bad));
  }
});

test('delivery-age.stale flags missing or invalid nextChange dates instead of silently passing', () => {
  const now = new Date('2026-12-30T00:00:00Z');
  const out = stale({ companies: { testco: { checked: '2026-12-01', nextChange: '' }, badco: { checked: '2026-12-01', nextChange: 'not-a-date' } } }, now);
  assert.equal(out.length, 2);
  assert.deepEqual(out.map((x) => x.key), ['testco', 'badco']);
});

test('parseCsv handles empty text and eflDate rejects impossible calendar dates', () => {
  assert.deepEqual(parseCsv(''), []);
  assert.equal(eflDate('Date: 02/30/2026'), null);
  assert.equal(eflDate('Date: 2026-02-30'), null);
  assert.equal(eflDate('Date: 02/28/2026'), '2026-02-28');
});
