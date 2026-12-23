// Cost math and ranking. Made-up households; plan terms from real EFLs (December 2026).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../lib/cost.js');

const ONCOR_EFL = { monthly: 4.06, perKwh: 6.8673 };
const gexa = { base: 0, energy: [{ from: 0, to: null, cents: 11.57 }], credits: [{ amount: 125, min: 1000, max: null }] };
const flat = { base: 0, energy: [{ from: 0, to: null, cents: 5.3 }] }; // a plain fixed-rate plan, ~12.2¢ all in
const minFee = { base: 0, energy: [{ from: 0, to: null, cents: 5.0 }], fees: [{ amount: 9.95, below: 1000 }] };
const near = (a, b, d = 0.01) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);

test('Gexa Choice Plus reproduces its label: 19.2¢, 6.3¢, 12.4¢', () => {
  near(C.averageCents(gexa, 500, ONCOR_EFL), 19.2, 0.05);
  near(C.averageCents(gexa, 1000, ONCOR_EFL), 6.3, 0.05);
  near(C.averageCents(gexa, 2000, ONCOR_EFL), 12.4, 0.05);
});

test('the bill-credit cliff: 999 kWh costs about three times as much per kWh as 1,000 kWh', () => {
  const below = C.averageCents(gexa, 999, ONCOR_EFL), at = C.averageCents(gexa, 1000, ONCOR_EFL);
  near(below, 18.84, 0.01);
  near(at, 6.34, 0.01);
  assert.ok(below / at > 2.9);
  near(C.monthCost(gexa, 999, ONCOR_EFL) - C.monthCost(gexa, 1000, ONCOR_EFL), 125 - 0.1844, 0.01);
});

test('credit windows include both ends; fees apply strictly below', () => {
  const p = { base: 0, energy: [{ from: 0, to: null, cents: 10 }], credits: [{ amount: 50, min: 1000, max: 2000 }], fees: [{ amount: 10, below: 500 }] };
  const z = { monthly: 0, perKwh: 0 };
  assert.equal(C.monthCost(p, 999, z), 99.9);
  assert.equal(C.monthCost(p, 1000, z), 50);
  assert.equal(C.monthCost(p, 2000, z), 150);
  assert.equal(C.monthCost(p, 2001, z), 200.1);
  assert.equal(C.monthCost(p, 499, z), 59.9);
  assert.equal(C.monthCost(p, 500, z), 50);
});

test('tiers, time of use, and bundled delivery', () => {
  const tiers = { energy: [{ from: 0, to: 1000, cents: 0 }, { from: 1000, to: null, cents: 14 }], base: 125, tduIncluded: true };
  assert.equal(C.monthCost(tiers, 500, ONCOR_EFL), 125);
  near(C.monthCost(tiers, 2000, ONCOR_EFL), 265);
  const tou = { base: 9.95, energy: [], tou: { shares: [{ share: 0.65, cents: 7.75 }, { share: 0.35, cents: 0 }] } };
  near(C.averageCents(tou, 1000, { monthly: 3.24, perKwh: 5.5751 }), 11.9, 0.05);
});

test('typical profiles add up to the year', () => {
  for (const k of Object.keys(C.PROFILES)) near(C.PROFILES[k].reduce((a, b) => a + b, 0), 1, 1e-9);
  near(C.profileMonths(12000, 'texas').reduce((a, b) => a + b, 0), 12000, 6);
});

test('Ameren-style tiered default rate', () => {
  const ameren = { tiers: [{ from: 0, to: 800, cents: 10.441 }, { from: 800, to: null, cents: 8.262 }] };
  near(C.supplyCost(ameren, 1000), 800 * 0.10441 + 200 * 0.08262);
});

// Households (made up):
//  A: hovers just under 1,000 kWh most of the year (spring, fall, winter), 1,300-1,600 in summer
//  B: big house, always 1,100-2,400 kWh
//  C: small apartment, 350-700 kWh
const A = [960, 900, 880, 910, 990, 1250, 1500, 1600, 1300, 980, 920, 970];
const B = [1300, 1150, 1100, 1200, 1500, 1900, 2300, 2400, 2000, 1500, 1200, 1350];
const Cc = [520, 450, 400, 380, 420, 560, 680, 700, 600, 450, 400, 480];
const rank = (plans, months, tdu) => plans.map(([name, p]) => [name, C.yearCost(p, months, tdu).total]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);

test('household A (just under 1,000 kWh most months): the plain plan beats the bill-credit plan', () => {
  const r = rank([['gexa', gexa], ['flat', flat], ['minFee', minFee]], A, ONCOR_EFL);
  assert.equal(r[0], 'flat');
  assert.equal(r[2], 'gexa');
  // It misses its $125 credit in 8 of 12 months and costs over $300 more a year than the plain plan.
  assert.equal(A.filter((k) => k < 1000).length, 8);
  assert.ok(C.yearCost(gexa, A, ONCOR_EFL).total - C.yearCost(flat, A, ONCOR_EFL).total > 300);
});

test('household B (always over 1,000 kWh): the bill-credit plan really is cheapest', () => {
  assert.equal(rank([['gexa', gexa], ['flat', flat], ['minFee', minFee]], B, ONCOR_EFL)[0], 'gexa');
});

test('household C (small apartment): the minimum-usage-fee plan loses its edge', () => {
  const r = rank([['flat', flat], ['minFee', minFee]], Cc, ONCOR_EFL);
  // minFee's energy is 0.3¢ cheaper, but at ~5,000 kWh a year that saves ~$15 and the fee costs ~$119.
  assert.deepEqual(r, ['flat', 'minFee']);
});

// The real data: the ranking must hold up for every priced plan in the Oncor area.
const dataFile = path.join(__dirname, '..', 'data', 'texas-plans.json');
test('real data: every priced plan reproduces its own label', { skip: !fs.existsSync(dataFile) }, () => {
  const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  let n = 0;
  for (const p of d.plans) {
    if (!p.terms) continue;
    const tdu = p.eflTdu;
    [500, 1000, 2000].forEach((k, i) => {
      const got = C.averageCents(p.terms, k, tdu);
      // Same tolerance as the parser: half the last digit shown plus rounding slack, or the PUC assessment.
      const ok = Math.abs(got - p.eflCents[i]) <= 0.07 || Math.abs(got * 1.001667 - p.eflCents[i]) <= 0.07;
      assert.ok(ok, `${p.rep} ${p.product} @${k}: ${got} vs ${p.eflCents[i]}`);
    });
    n++;
  }
  assert.ok(n > 700, `${n} plans`);
});

test('real data: for household A in the Oncor area, no top-10 plan misses a bill credit, and the advertised-cheapest plans rank far down', { skip: !fs.existsSync(dataFile) }, () => {
  const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  const tdu = d.tdu.oncor;
  const plans = d.plans.filter((p) => p.tdu === 'oncor' && p.terms && p.termMonths >= 12 && p.rateType !== 'Variable');
  const priced = plans.map((p) => ({ p, total: C.yearCost(p.terms, A, tdu).total })).sort((a, b) => a.total - b.total);
  for (const x of priced.slice(0, 10)) {
    for (const c of x.p.terms.credits || []) if (c.min) assert.ok(A.every((k) => k >= c.min), `${x.p.product} misses a credit`);
  }
  const advertised = [...priced].sort((a, b) => a.p.csvCents[1] - b.p.csvCents[1]).slice(0, 3);
  for (const x of advertised) assert.ok(priced.indexOf(x) > priced.length / 2, `${x.p.product} ranks ${priced.indexOf(x) + 1}`);
  // The ranking is by the sum of monthly bills: check the winner against a hand sum.
  const w = priced[0];
  const hand = A.reduce((s, k) => s + C.monthCost(w.p.terms, k, tdu), 0);
  near(w.total, hand, 1e-9);
});

test('real data: for household B, a bill-credit plan is among the cheapest', { skip: !fs.existsSync(dataFile) }, () => {
  const d = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
  const tdu = d.tdu.oncor;
  const priced = d.plans.filter((p) => p.tdu === 'oncor' && p.terms && p.termMonths >= 12).map((p) => ({ p, total: C.yearCost(p.terms, B, tdu).total })).sort((a, b) => a.total - b.total);
  assert.ok(priced.slice(0, 5).some((x) => (x.p.terms.credits || []).some((c) => c.min >= 1000)));
});
