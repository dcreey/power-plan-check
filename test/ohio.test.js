'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { parsePage, introFromText } = require('../lib/ohio');
const O = require('../lib/offers');

const page = parsePage(fs.readFileSync(path.join(__dirname, 'fixtures', 'puco-apples-to-apples.html'), 'utf8'));
const by = (name) => page.offers.find((o) => o.supplier.startsWith(name) && (o.cents || o.unpriced));

test('Ohio chart: price to compare and every row read', () => {
  assert.deepEqual(page.priceToCompare, { from: '2026-10-01', to: '2026-12-31', cents: 11.07 });
  assert.equal(page.recordsFound, 8);
  assert.equal(page.offers.length, 8);
});

test('Ohio chart: offer terms', () => {
  const fixed = by('Shipley');
  assert.equal(fixed.cents, 11.49);
  assert.equal(fixed.rateType, 'fixed');
  assert.equal(fixed.termMonths, 12);
  assert.equal(fixed.introMonths, null);
  assert.equal(fixed.newCustomerOnly, true);
  // Variable after a 2-month fixed price, stated only in the offer's details.
  assert.equal(by('Nordic').introMonths, 2);
  assert.equal(by('Nordic').rateType, 'variable');
  // "Yes 1 mo." in the introductory column.
  assert.equal(by('American Power').introMonths, 1);
  assert.equal(by('Greenlight').introMonths, 6);
  // A $1.49 daily charge listed as a $45.32 monthly fee, and a cancellation fee per month left.
  const sfe = by('SFE');
  assert.equal(sfe.monthlyFee, 45.32);
  assert.equal(sfe.cancelFee, 7.5);
  assert.equal(sfe.cancelFeePerMonthLeft, true);
  assert.match(sfe.promo, /Reward Dollars/);
  // A flat monthly charge up to 1,000 kWh is not a monthly fee on top of the rate.
  const flat = by('4 Choice');
  assert.deepEqual(flat.flat, { amount: 124, upTo: 1000 });
  assert.equal(flat.monthlyFee, 0);
  // A bill tiered by usage with no per-kWh price is left unpriced rather than guessed.
  const tiered = page.offers.find((o) => o.supplier.startsWith('Santanna') && !o.cents);
  assert.ok(tiered.unpriced);
  // Only for customers who also buy gas from the supplier.
  const bundle = page.offers.find((o) => o.supplier.startsWith('Santanna') && o.cents);
  assert.equal(bundle.cents, 9.04);
  assert.equal(bundle.gasBundle, true);
  assert.equal(bundle.newCustomerOnly, true);
  assert.equal(fixed.gasBundle, false);
});

test('introductory months from words', () => {
  assert.equal(introFromText('Fixed rate of 0.10599/kWh for two months then defaults to a variable rate.'), 2);
  assert.equal(introFromText('$0.1099/kWh first month, then monthly variable rate'), 1);
  assert.equal(introFromText('9 Cents per KWH for initial 6 months, Variable continuously thereafter'), 6);
  assert.equal(introFromText('A simple variable rate that lasts as long as you need.'), null);
});

const months = [900, 850, 700, 600, 650, 900, 1100, 1050, 800, 600, 700, 850];
const ptc = { cents: 11.07 };

test('offer pricing: months known, fees and flat bills', () => {
  assert.equal(O.knownMonths(by('Shipley')), 12);
  assert.equal(O.knownMonths(by('Nordic')), 2);
  assert.equal(O.knownMonths(by('SFE')), 3);
  assert.equal(O.knownMonths({ rateType: 'variable', termMonths: 36 }), 1);
  assert.equal(O.knownMonths({ rateType: 'fixed', termMonths: 0 }), 1);
  assert.equal(O.knownMonths({ rateType: 'fixed', termMonths: 24 }), 12);
  // Flat: $124 up to 1,000 kWh, then 9.99¢.
  assert.equal(O.monthCost(by('4 Choice'), 900), 124);
  assert.ok(Math.abs(O.monthCost(by('4 Choice'), 1100) - (124 + 9.99)) < 1e-9);
  // SFE: 3 months of 2,450 kWh at 10.78¢ plus 3 × $45.32.
  const c = O.compare(by('SFE'), months, Array(12).fill(ptc), null);
  assert.equal(c.months, 3);
  assert.ok(Math.abs(c.cost - (2450 * 0.1078 + 3 * 45.32)) < 1e-9);
  assert.ok(Math.abs(c.diff - (c.cost - 2450 * 0.1107)) < 1e-9);
  assert.equal(c.above, true);
  assert.equal(c.changesAfter, 3);
});

test('offer pricing: with no posted price to compare, compares per kWh with the latest and gives no dollar total', () => {
  const c = O.compare(by('Shipley'), months, Array(12).fill(null), ptc);
  assert.equal(c.allPosted, false);
  assert.equal(c.diff, null);
  assert.ok(Math.abs(c.ptcCents - 11.07) < 1e-9);
  assert.equal(c.above, true);
  assert.equal(c.changesAfter, null);
  // Tiered price to compare (Ameren-style) is priced by tier.
  const tiered = { tiers: [{ from: 0, to: 800, cents: 10 }, { from: 800, to: null, cents: 8 }] };
  assert.ok(Math.abs(O.rateCost(tiered, 900) - 88) < 1e-9);
  assert.equal(O.compare(page.offers.find((o) => o.unpriced), months, Array(12).fill(ptc), null), null);
});

test('Ohio data: every utility read, and its posted price to compare agrees with default-rates.json', () => {
  const oh = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'oh-offers.json'), 'utf8'));
  const rates = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'default-rates.json'), 'utf8'));
  const ohio = rates.states.find((s) => s.state === 'OH');
  assert.equal(oh.utilities.length, 6);
  for (const u of oh.utilities) {
    assert.ok(u.offers.length > 50, `${u.utility}: ${u.offers.length} offers`);
    const priced = u.offers.filter((o) => o.cents || o.flat).length;
    assert.ok(priced / u.offers.length > 0.95, `${u.utility}: ${priced}/${u.offers.length} priced`);
    const hand = ohio.utilities.find((x) => x.key === u.utility);
    assert.ok(hand, `${u.utility} missing from default-rates.json`);
    const p = u.priceToCompare;
    // Where the hand-entered table has the same period, the numbers must agree; a newly posted period is fine
    // (the site adds it), so the weekly refresh isn't blocked by it.
    const same = hand.periods.find((q) => q.from === p.from && q.to === p.to);
    if (same) assert.equal(same.cents, p.cents, `${u.utility}: chart says ${p.cents}¢, table ${same.cents}¢`);
  }
});
