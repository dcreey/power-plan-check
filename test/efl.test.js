// EFL parsing: each fixture is the price section of a real Electricity Facts Label (December 2026) with a
// layout the parser has to handle. A parse passes only if it reproduces the label's own three averages.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parseEfl, resolve, creditWindow, feeBelow, rangeOf, findAverages, normalize, eflDate } = require('../lib/efl.js');
const { parseReport } = require('../tools/fetch-tdu.js');

const fx = (name) => fs.readFileSync(path.join(__dirname, 'fixtures', name), 'utf8');
function read(name, table) {
  const parsed = parseEfl(fx(name));
  const r = resolve(parsed, table || null);
  assert.ok(r.ok, `${name}: ${r.reason} ${JSON.stringify(r.got)} vs ${JSON.stringify(parsed.averages)}`);
  return { ...r, parsed };
}

test('Gexa Choice Plus (Oncor): $125 credit at 1,000 kWh, advertised 6.3¢', () => {
  const { plan, parsed } = read('gexa-choice-plus-oncor.txt');
  assert.deepEqual(parsed.averages.values, [19.2, 6.3, 12.4]);
  assert.equal(plan.energy[0].cents, 11.57);
  assert.deepEqual(plan.credits, [{ amount: 125, min: 1000, max: null }]);
  assert.deepEqual(plan.tdu, { monthly: 4.06, perKwh: 6.8673 });
});

test('APG&E SimpleSaver: credit stated as ">= 1,000 kWh" in a numbered list', () => {
  const { plan } = read('apge-simplesaver-aepc.txt');
  assert.equal(plan.energy[0].cents, 12.286);
  assert.equal(plan.base, 0);
  assert.deepEqual(plan.credits, [{ amount: 125, min: 1000, max: null }]);
});

test('Spark Sure Saver: credit in a sentence; "greater than 1,000" matches the averages only as 1,000 or more', () => {
  const { plan, notes } = read('spark-sure-saver-aepc.txt');
  assert.equal(plan.energy[0].cents, 11.89);
  assert.equal(plan.credits.length, 1);
  assert.equal(plan.credits[0].amount, 100);
  assert.equal(plan.credits[0].min, 1000);
  assert.ok(notes.some((n) => /or more/.test(n)));
});

test('Chariot Bright Nights: time of use at the 35% night share the label assumes', () => {
  const { plan } = read('chariot-bright-nights-aepn.txt');
  assert.equal(plan.base, 9.95);
  const night = plan.tou.shares.find((s) => s.cents === 0);
  assert.equal(night.share, 0.35);
});

test('Texans Choice Instant: energy charge only above 1,000 kWh, delivery bundled into a $125 base charge', () => {
  const { plan } = read('texans-choice-instant-aepc.txt');
  assert.equal(plan.base, 125);
  assert.deepEqual(plan.energy, [{ from: 0, to: 1000, cents: 0 }, { from: 1000, to: null, cents: 14 }]);
  assert.deepEqual(plan.tdu, { monthly: 0, perKwh: 0 });
  assert.equal(plan.credits.length, 0);
});

test('Discount Power (Lubbock): the label prints no delivery charges; the shared table fills them in', () => {
  const parsed = parseEfl(fx('discount-saver-lubbock.txt'));
  assert.equal(resolve(parsed, null).ok, false);
  const { plan, notes } = read('discount-saver-lubbock.txt', { monthly: 2.5, perKwh: 6.008 });
  assert.equal(plan.energy[0].cents, 6.9169);
  assert.ok(notes.includes('TDU from shared table'));
});

test('Varsity: "Usage Charge" is the energy charge, not a fee', () => {
  const { plan } = read('varsity-touchdown-cnp.txt');
  assert.equal(plan.energy[0].cents, 5);
  assert.deepEqual(plan.tdu, { monthly: 4.9, perKwh: 6.5611 });
});

test('Rhythm: a $5 autopay credit every month', () => {
  const { plan } = read('rhythm-digital-choice-aepc.txt');
  assert.equal(plan.energy[0].cents, 5.436);
  assert.deepEqual(plan.credits, [{ amount: 5, min: 0, max: null, condition: 'autopay' }]);
});

test('credit thresholds', () => {
  assert.deepEqual(creditWindow('when usage is >= 1,000 kWh'), { min: 1000, max: null });
  assert.deepEqual(creditWindow('if usage is at least 1000 kWh'), { min: 1000, max: null });
  assert.deepEqual(creditWindow('when usage is greater than 999 kWh'), { min: 1000, max: null });
  assert.deepEqual(creditWindow('for usage between 1000 and 2000 kWh'), { min: 1000, max: 2000 });
  assert.deepEqual(creditWindow('when usage is 1,000 kWh or more and less than 2,001 kWh'), { min: 1000, max: 2000 });
  assert.equal(feeBelow('$9.95 if usage < 1000 kWh'), 1000);
  assert.equal(feeBelow('if usage is less than or equal to 999 kWh'), 1000);
});

test('usage ranges in labels', () => {
  assert.deepEqual(rangeOf('Energy Charge (0 - 1,000 kWh)'), { from: 0, to: 1000 });
  assert.deepEqual(rangeOf('Energy Charge (> 1,000 kWh)'), { from: 1000, to: null });
  assert.deepEqual(rangeOf('Energy Charge 1,001 kWh and above'), { from: 1000, to: null });
});

test('averages: a row with an extra rate first (Pronto) uses the last three numbers', () => {
  const lines = normalize('Average price per kWH (Based on 30 days usage)   500   1000   2000\n  AEP TCC   16.4¢   17.9¢   16.4¢   15.7¢\n').split('\n');
  assert.deepEqual(findAverages(lines).values, [17.9, 16.4, 15.7]);
});

test('averages in dollars are converted to cents', () => {
  const lines = normalize('Average Price per kWh   $0.145   $0.132   $0.125').split('\n');
  assert.deepEqual(findAverages(lines).values.map((v) => +v.toFixed(3)), [14.5, 13.2, 12.5]);
});

test('EFL dates', () => {
  assert.equal(eflDate('Electricity Facts Label\nDate: 11/13/2026\n'), '2026-11-13');
  assert.equal(eflDate('December 22, 2026\nElectricity Facts Label'), '2026-12-22');
  assert.equal(eflDate('Ranchero\n01-Sep-2026\n'), '2026-09-01');
  assert.equal(eflDate('EFL\nDecember 11th, 2026'), '2026-12-11');
});

test('PUCT monthly report: Oncor listed charges and AEP fitted to the average bills', () => {
  const [oncor] = parseReport(fx('puct-oncor-report.txt'), ['oncor']);
  assert.equal(oncor.monthly, 4.06);
  assert.equal(oncor.perKwh, 6.97);
  assert.equal(oncor.asOf, 'December 1, 2026');
  const [central, north] = parseReport(fx('puct-aep-report.txt'), ['aep-central', 'aep-north']);
  assert.equal(central.monthly, 3.24);
  assert.ok(Math.abs(central.perKwh - 5.6898) < 0.002);
  assert.ok(Math.abs(north.perKwh - 5.5751) < 0.002);
});
