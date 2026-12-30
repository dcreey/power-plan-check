// A bill in dollars instead of kWh: the estimate, that it can be corrected, and that the dollars stay on the page.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../lib/cost.js');
const avg = require('../data/state-averages.json');
const { render } = require('./helpers/page.js');

test('a year of kWh from one bill: a usual month, or a named month of a typical year', () => {
  assert.deepEqual(C.yearFromBill(150, 15, null, 'texas'), { monthKwh: 1000, year: 12000 });
  const aug = C.yearFromBill(150, 15, 7, 'texas'), apr = C.yearFromBill(150, 15, 3, 'texas');
  assert.ok(aug.year < 12000 && apr.year > 12000, 'a Texas August is a big month, April a small one');
  assert.ok(Math.abs(C.profileMonths(aug.year, 'texas')[7] - 1000) < 10, 'the estimate gives that month back');
  for (const bad of [0, -5, NaN, '']) assert.equal(C.yearFromBill(bad, 15, null, 'texas'), null);
  assert.equal(C.yearFromBill(150, undefined, null, 'north'), null);
});

test('typing a bill fills in kWh with a stated estimate, a correction wins, and the dollars go nowhere', async () => {
  let note, estimated, corrected;
  const r = await render('?st=OH&area=duke-ohio', { act: async (p) => {
    await p.set('bill', '173.41');
    note = p.el('billNote').innerHTML; estimated = { annual: +p.el('annual').value, copy: p.el('copyText').textContent, summary: p.el('usageSummary').textContent };
    await p.set('annual', '9000');
    corrected = { copy: p.el('copyText').textContent, summary: p.el('usageSummary').textContent };
  } });
  const want = C.yearFromBill(173.41, avg.states.OH.cents, null, 'north');
  assert.equal(estimated.annual, want.year);
  assert.match(note, /Estimate:/);
  assert.match(note, new RegExp(`${avg.states.OH.cents}¢ per kWh with delivery and taxes`));
  assert.match(note, /type it above to correct this/);
  assert.match(note, /Checked [A-Z][a-z]{2} \d/);
  assert.match(estimated.copy, /estimated from a bill in dollars, so approximate/);
  assert.match(estimated.summary, /Estimated from your bill/);
  assert.doesNotMatch(corrected.copy, /estimated from a bill/);
  assert.match(corrected.copy, /the yearly total I entered/);
  assert.ok(Math.abs(r.months.reduce((a, b) => a + b, 0) - 9000) < 12);
  for (const where of [r.urls.join(' '), JSON.stringify(r.saved), estimated.copy, corrected.copy]) assert.doesNotMatch(where, /173/);
});
