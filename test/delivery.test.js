// Whole-bill math outside Texas (data/delivery-rates.json), with worked examples checked by hand against the tariffs.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../lib/cost.js');
const { stale } = require('../lib/delivery-age.js');
const dr = require('../data/delivery-rates.json');
const dflt = require('../data/default-rates.json');
const near = (a, b, d = 0.005) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);
const bill = (key, kwh) => C.monthBill(dr.companies[key], kwh, dr.states[dr.companies[key].state].taxes);

test('MA, Eversource East R-1 at 600 kWh: $10 + 600 x $0.18635 = $121.81, no tax', () => {
  const b = bill('eversource-east', 600);
  near(b.delivery, 121.81);
  assert.equal(b.taxes, 0);
});

test('OH, Ohio Edison RS at 750 kWh: $7.799 + 750 x 8.06217¢ delivery, 0.465¢ kWh tax', () => {
  const b = bill('ohio-edison', 750);
  near(b.delivery, 7.799 + 7.5 * 8.06217); // $68.27
  near(b.taxes, 3.4875);
});

test('OH, the kWh tax drops to 0.419¢ above 2,000 kWh (ORC 5727.81)', () => {
  near(bill('ohio-edison', 2500).taxes, 20 * 0.465 + 5 * 0.419); // $11.395
});

test('OH, AEP Ohio RS at 1,000 kWh: percentage riders apply to the base charges only', () => {
  const base = 13.5 + 34.7738;
  const expect = 13.5 + 1.26 + 0.48 + 10 * (3.47738 + 4.4118 + 0.63634 + 0.04541 - 0.1906) + base * (5.72428 + 8.10747 + 2.42007) / 100;
  near(bill('aep-ohio', 1000).delivery, expect); // $106.89
});

test('PA, PECO Rate R at 700 kWh: ($11.29 + 700 x $0.10303) x (1 - 0.04% + 1.05%)', () => {
  near(bill('peco', 700).delivery, (11.29 + 72.121) * 1.0101); // $84.25
});

test('MD, Potomac Edison R at 1,000 kWh: $6.32 + 4.5609¢ x 1,000, + 0.062¢ franchise tax', () => {
  const b = bill('potomac-edison-md', 1000);
  near(b.delivery, 6.32 + 45.609); // $51.93
  near(b.taxes, 0.62);
});

test('every company is one the site covers, with sources, an effective date, and its gaps named when partial', () => {
  const keys = new Set(dflt.states.flatMap((s) => s.utilities.map((u) => u.key)));
  for (const [k, co] of Object.entries(dr.companies)) {
    assert.ok(keys.has(k), k);
    assert.ok(co.sources.length && co.effective && co.nextChange, k);
    assert.ok(co.status === 'full' || (co.status === 'partial' && co.missing), k);
    for (const i of [...co.fixed, ...co.perKwh, ...(co.pct || [])]) assert.ok(i.p && co.sources[i.src || 0], `${k}: ${i.name}`);
  }
});

test('delivery charges are current: none past its next scheduled change (+14 days), file checked within 12 months', () => {
  assert.deepEqual(stale(dr, new Date()), [], 'Run node tools/check-delivery.js, read the new tariff sheets, update data/delivery-rates.json');
  const last = Object.values(dr.companies).map((c) => c.nextChange).sort().pop();
  const after = new Date(Date.parse(last + 'T00:00:00Z') + 15 * 864e5);
  const keys = stale(dr, after).map((x) => x.key);
  for (const k of Object.keys(dr.companies)) assert.ok(keys.includes(k), k);
});
