'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parseHistory, averagePea } = require('../lib/illinois');
const O = require('../lib/offers');

const read = (...p) => fs.readFileSync(path.join(__dirname, '..', ...p), 'utf8');
const fx = parseHistory(read('test', 'fixtures', 'plugin-historical-ptc.txt'));

test('Illinois history: ComEd and Ameren rows, with Ameren\'s rate above 800 kWh', () => {
  const dec = (k) => fx[k].find((r) => r.month === '2026-12');
  assert.deepEqual(dec('comed'), { month: '2026-12', cents: 10.103, pea: -0.542 });
  assert.deepEqual(dec('ameren'), { month: '2026-12', cents: 10.441, above800: 8.262, pea: 0.494 });
  // Summer months have no above-800 rate.
  assert.deepEqual(fx.ameren.find((r) => r.month === '2026-09'), { month: '2026-09', cents: 11.326, pea: -0.2 });
  // Sorted oldest first.
  assert.ok(fx.comed[0].month < fx.comed[fx.comed.length - 1].month);
});

test('Illinois history agrees with the ICC annual report: ComEd May 2026 with the adjustment is 17.826¢', () => {
  const may = fx.comed.find((r) => r.month === '2026-05');
  assert.equal(Math.round((may.cents + may.pea) * 1000) / 1000, 17.826); // ORMD 2026 report, Table 18
});

test('Illinois history in data/ matches default-rates.json for the current period, and covers 2017 on', () => {
  const h = JSON.parse(read('data', 'il-ptc-history.json'));
  const il = JSON.parse(read('data', 'default-rates.json')).states.find((s) => s.state === 'IL');
  for (const [k, key] of [['comed', 'comed'], ['ameren', 'ameren-il']]) {
    assert.ok(h[k].length >= 100, `${k}: ${h[k].length} months`);
    const ps = il.utilities.find((u) => u.key === key).periods;
    assert.ok(h[k].some((r) => r.month === ps[0].from.slice(0, 7)));
    for (const p of ps) {
      const row = h[k].find((r) => r.month === p.from.slice(0, 7));
      if (!row) continue; // posted on the price page before the history lists it
      if (p.tiers) { assert.equal(row.cents, p.tiers[0].cents); assert.equal(row.above800, p.tiers[1].cents); } else assert.equal(row.cents, p.cents);
    }
  }
  // The ComEd note's 2026 average adjustment.
  assert.equal(averagePea(h.comed.filter((r) => r.month.startsWith('2026')), 12).toFixed(2), '1.03');
  assert.match(il.utilities.find((u) => u.key === 'comed').note, /\+1\.03¢/);
});

test('past-year comparison: utility price plus adjustment, Ameren tiers, and an offer with a fee', () => {
  const rows = [
    { month: '2026-01', cents: 10, pea: 1 },
    { month: '2026-02', cents: 10, above800: 8, pea: -1 },
  ];
  const byCal = [500, 1000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  const p = O.pastCompare(rows, byCal, { cents: 10, monthlyFee: 5 }, 12);
  // Jan: 500 × 11¢ = $55. Feb: 800 × 9¢ + 200 × 7¢ = $86.
  assert.ok(Math.abs(p.utility - 141) < 1e-9);
  assert.ok(Math.abs(p.offer - (150 + 10)) < 1e-9);
  assert.equal(p.from, '2026-01');
  assert.equal(p.to, '2026-02');
  assert.deepEqual(O.historyRate(rows[1], false), { tiers: [{ from: 0, to: 800, cents: 10 }, { from: 800, to: null, cents: 8 }] });
});

const enf = JSON.parse(read('data', 'il-enforcement.json'));

test('Attorney General actions: primary sources, real dates, known types, lawsuits worded as allegations', () => {
  assert.ok(enf.actions.length >= 5);
  for (const a of [...enf.actions, enf.earlierSettled, enf.total]) assert.match(a.source, /^https:\/\/(www\.)?illinoisattorneygeneral\.gov\//);
  for (const a of enf.actions) {
    assert.ok(['settlement', 'consent judgment', 'lawsuit'].includes(a.type), a.type);
    assert.ok(!Number.isNaN(Date.parse(a.date)) && a.date <= a.checked, a.date);
    assert.ok(a.banUntil == null || a.banUntil === 'permanent' || !Number.isNaN(Date.parse(a.banUntil)));
    if (a.type === 'lawsuit') { assert.match(a.summary, /alleg/i); assert.equal(a.amount, null); }
  }
});

test('Attorney General actions: matching a typed supplier name', () => {
  assert.equal(O.matchActions('Clearview Energy', enf)[0].a.name, 'Clearview Electric Inc.');
  assert.equal(O.matchActions('indra energy', enf)[0].a.name, 'Palmco Power IL');
  assert.equal(O.matchActions('Eligo Energy', enf)[0].kind, 'earlier');
  // Whole words only, and nothing for short or unrelated names.
  assert.deepEqual(O.matchActions('Sparkle Power', enf), []);
  assert.deepEqual(O.matchActions('MC Squared Energy Services', enf), []);
  assert.deepEqual(O.matchActions('ab', enf), []);
});

test('what customers "actually paid" leaves out months that haven\'t started, even when their price is posted', async () => {
  const { render } = require('./helpers/page.js');
  for (const [now, from, to] of [['2026-12-30', 'Jan 2026', 'Dec 2026'], ['2027-01-04', 'Feb 2026', 'Jan 2027']]) {
    for (const area of ['comed', 'ameren-il']) {
      const change = (f, j) => { if (f === 'il-ptc-history.json') for (const k of ['comed', 'ameren']) { j[k] = j[k].filter((r) => r.month < '2027-01'); j[k].push({ month: '2027-01', cents: 10, pea: 1 }, { month: '2027-02', cents: 77.777, pea: 1 }); } };
      const r = await render(`?st=IL&area=${area}`, { now: now + 'T12:00:00', change });
      assert.match(r.list, new RegExp(`actually paid, ${from} to ${to}<`), `${area} ${now}`);
      assert.match(r.list, new RegExp(`, through ${to}\\.`));
      assert.match(r.copy, new RegExp(`actually paid, ${from} to ${to} `));
      assert.doesNotMatch(r.list + r.copy, /77\.777/);
    }
  }
});
