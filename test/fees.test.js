// Cancellation fees (lib/offers.js), who may win "No cancellation fee", and the date beside the Texas answer.
// Before December 30, 2026 the site read "20.00 per month remaining" as no fee at all.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const O = require('../lib/offers.js');
const C = require('../lib/cost.js');
const V = require('../lib/verdict.js');
const tx = require('../data/texas-plans.json');
const oh = require('../data/oh-offers.json');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('every way the Texas list has written a cancellation fee', () => {
  const kind = (raw, term) => { const f = O.parseFee(raw, term); return [f.kind, f.amount, f.max]; };
  for (const raw of ['0.00', '0', '$0.00']) assert.deepEqual(kind(raw, 12), ['none', 0, 0], raw);
  for (const raw of ['150.00', '150', '$150.00']) assert.deepEqual(kind(raw, 12), ['flat', 150, 150], raw);
  for (const raw of ['20.00 per month remaining', '20/remaining month.', '20.00 per remaining month', '20/month remaning', '20 / remaining month', '20/month remaining', '$20/month remaining', '$20.00 for each month left']) assert.deepEqual(kind(raw, 12), ['monthly', 20, 240], raw);
  assert.deepEqual(kind('15 per remaining month', 24), ['monthly', 15, 360]);
  assert.deepEqual(kind('20/month remaining', 0), ['monthly', 20, null], 'no term: no made-up ceiling');
});

test('a missing or unreadable fee is not known, never none', () => {
  for (const raw of ['', null, undefined, 'N/A', 'see EFL', 'not listed', 'yes', '20 or 30', '150 in the first 6 months', '10% of the balance', '-5']) assert.equal(O.parseFee(raw, 12).kind, 'unknown', String(raw));
  assert.equal(O.feeText(O.parseFee('', 12)), 'cancellation fee not known, check the label');
  assert.equal(O.feeCell(O.parseFee('see EFL', 12)), 'not known');
});

test('fees in plain words', () => {
  assert.equal(O.feeText(O.parseFee('20/remaining month.', 12)), 'to cancel: $20 for each month left, up to $240');
  assert.equal(O.feeText(O.parseFee('150.00', 12)), '$150 to cancel');
  assert.equal(O.feeText(O.parseFee('0.00', 12)), 'no cancellation fee');
  assert.equal(O.feeCell(O.parseFee('7.5 per month remaining', 3)), '$7.50 for each month left (up to $22.50)');
});

test('every distinct fee in the Texas data: none only for an explicit zero, and an amount is always the one listed', () => {
  for (const raw of new Set(tx.plans.map((p) => p.cancelFee))) {
    const f = O.parseFee(raw, 12);
    assert.equal(f.kind === 'none', /^\$?0*(\.0+)?$/.test(raw) && raw !== '', `"${raw}" read as ${f.kind}`);
    if (f.kind === 'flat' || f.kind === 'monthly') assert.equal(f.amount, parseFloat(String(raw).replace(/[$,]/g, '')), raw);
    if (/month/i.test(raw)) assert.notEqual(f.kind, 'flat', raw);
  }
});

test('no Texas plan with a fee, or an unreadable one, is picked as "No cancellation fee"', () => {
  const homes = [[960, 900, 880, 910, 990, 1250, 1500, 1600, 1300, 980, 920, 970], [1300, 1150, 1100, 1200, 1500, 1900, 2300, 2400, 2000, 1500, 1200, 1350], Array(12).fill(500)];
  for (const area of Object.keys(tx.tdu)) for (const months of homes) {
    const list = tx.plans.filter((p) => p.tdu === area && p.terms && p.termMonths >= 12).map((p) => ({ p, t: C.yearCost(p.terms, months, tx.tdu[area]).total })).sort((a, b) => a.t - b.t);
    for (const a of O.pickAlts(list, (x) => ({ noFee: O.parseFee(x.p.cancelFee, x.p.termMonths).kind === 'none', term: x.p.termMonths, renew: x.p.renewablePct }))) {
      if (a.why !== 'No cancellation fee') continue;
      assert.ok(+a.x.p.cancelFee === 0 && a.x.p.cancelFee !== '', `${a.x.p.rep} ${a.x.p.product}: ${a.x.p.cancelFee}`);
    }
  }
  // The list may hold no such plan at all, so the pick itself is exercised here.
  const fee = (raw) => ({ noFee: O.parseFee(raw, 12).kind === 'none', term: 12, renew: 0 });
  const alts = O.pickAlts(['', 'see EFL', '20/month remaining', '0.00'], fee);
  assert.equal(alts.find((a) => a.why === 'No cancellation fee').x, '0.00', 'a best plan with an unknown fee still gets a no-fee alternative');
});

test('Texas: where the label and the state\'s list give different fees, the label\'s is used and the list\'s is named', async () => {
  const { labelFee } = require('../lib/efl.js');
  const row = (a) => `Contract Term 12 months ${a} associated with terminating service? Can my price change during the contract period? Yes`;
  assert.equal(labelFee(row('Yes; $150.00 Do I have a termination fee or any fee')), '150.00');
  assert.equal(labelFee('Contract Term 36 Month Do I have a termination fee Yes, in the amount of $20.00 (twenty dollars) for each whole month remaining in service? Can my price change'), '20.00 per month remaining');
  // Nothing readable, a blank amount, or two amounts: no guess.
  for (const t of ['', null, row('Do I have a termination fee Yes - $'), row('Do I have a termination fee $150 or $200'), row('No fee: $10')]) assert.equal(labelFee(t), null, String(t));
  const p = { cancelFee: '125.00', labelCancelFee: '150.00', termMonths: 12 };
  assert.equal(O.feeText(O.texasFee(p)), '$150 to cancel (from the plan\'s label; the state\'s list says $125)');
  assert.equal(O.feeCell(O.texasFee(p)), '$150 (from the plan\'s label; the state\'s list says $125)');
  assert.equal(O.feeForVerdict(O.texasFee(p)).cancelFee, 150);
  assert.equal(O.feeText(O.texasFee({ cancelFee: '0.00', labelCancelFee: '100.00' })), '$100 to cancel (from the plan\'s label; the state\'s list says none)');
  assert.equal(O.feeText(O.texasFee({ cancelFee: '125.00', termMonths: 12 })), '$125 to cancel');
  assert.match(O.feeCell(O.texasFee({ cancelFee: '20/remaining month.', labelCancelFee: '20.00', termMonths: 4 })), /^\$20 \(from the plan's label; the state's list says \$20 for each month left/);
  const { render } = require('./helpers/page.js');
  // A made-up difference on a real plan: the state may correct its list any week.
  const x = tx.plans.find((p) => p.terms && p.termMonths >= 12 && !p.prepaid);
  const r = await render(`?st=TX&area=${x.tdu}&all=1&short=1&pick=${x.id}`, { change: (f, j) => { if (f === 'texas-plans.json') Object.assign(j.plans.find((p) => p.id === x.id), { cancelFee: '125.00', labelCancelFee: '150.00' }); } });
  assert.match(r.answer, /to cancel \(from the plan&#39;s label; the state&#39;s list says \$|to cancel \(from the plan's label; the state's list says \$/);
  assert.match(r.copy, /from the plan's label; the state's list says \$/);
});

test('Ohio: $0 on the chart, but the supplier\'s own note speaks of a fee: not known', () => {
  assert.equal(O.ohioFee({ cancelFee: 0, cancelDetails: 'An early termination fee allows us to secure this low rate for you for the full length of the term. No other fees apply!' }).kind, 'unknown');
  assert.equal(O.ohioFee({ cancelFee: 0, cancelDetails: 'To cancel, write or call us. If you cancel, you may be subject to a fee.' }).kind, 'unknown');
  for (const d of [undefined, 'No Cancel Fees!', 'No early termination fees.', 'Customers can cancel with no termination fees at any given time.', 'Cancel anytime with no ETF', 'N/A']) assert.equal(O.ohioFee({ cancelFee: 0, cancelDetails: d }).kind, 'none', d);
  assert.equal(O.ohioFee({}).kind, 'unknown');
  assert.deepEqual(O.ohioFee({ cancelFee: 7.5, cancelFeePerMonthLeft: true, termMonths: 3 }), { kind: 'monthly', amount: 7.5, max: 22.5 });
  for (const u of oh.utilities) for (const x of u.offers) if (/may be subject to a fee|fee allows us/i.test(x.cancelDetails || '')) assert.notEqual(O.ohioFee(x).kind, 'none', x.supplier);
});

test('DC: a termination fee on the remaining months is per month left', () => {
  const { offer } = require('../tools/fetch-dc.js');
  const o = { companyName: 'WGL', planName: 'x', rateTypeName: 'Fixed', termMonths: 24, rateAmt: 0.2, validToDate: '2027-01-14', supplierOfferingId: 1 };
  const x = offer(o, { fees: [{ feeTypeName: 'Termination', feeDescription: 'Termination fee applies on the remaining months of contract', feeAmt: 10, frequency: 'One-time' }] });
  assert.deepEqual(O.parseFee(x.earlyTermination, 24), { kind: 'monthly', amount: 10, max: 240 });
});

test('the verdict counts a per-month fee at its most, and says when a fee is not known', () => {
  const best = { name: 'A', total: 1500, termMonths: 12 }, fallback = { name: 'M', total: 1600 };
  const v = V.texas({ sel: { ...best, ...O.feeForVerdict(O.parseFee('20/month remaining', 12)) }, best, fallback });
  assert.match(v.headline, /cancelling can cost up to \$240, more than the \$100/);
  const u = V.texas({ sel: { ...best, ...O.feeForVerdict(O.parseFee('', 12)) }, best, fallback });
  assert.ok(u.reasons.some((r) => /cancellation fee isn't known: check the facts label/.test(r)));
});

test('the list\'s date in plain words, with a warning once it is over 7 days old', () => {
  const at = (d) => O.listAge('2026-12-23', new Date(2026, 11, d, 9));
  assert.match(at(23).text, /^Updated Dec 23, 2026 \(today\)/);
  assert.equal(at(30).old, false);
  assert.equal(at(30).warning, '');
  assert.equal(at(31).old, true);
  assert.match(at(31).warning, /8 days old/);
  for (const bad of [undefined, '', 'soon']) assert.ok(O.listAge(bad, new Date()).old, 'no date: warn');
});

test('the page reads fees and the date only through lib/offers.js', () => {
  const app = read('site/app.js');
  assert.doesNotMatch(app, /\+\s*[\w.]+\.cancelFee\b/, 'no bare number conversion of a fee');
  const card = app.slice(app.indexOf("'Your selection')}<p class=\"big\"><b>${esc(p.rep)}"), app.indexOf("kicker('Other good options')}<ul"));
  assert.match(card, /\$\{ageHtml\(age\)\}/, 'the date is in the answer card, not only in the list');
  assert.match(app, /const ageHtml = .*id="listDate".*age\.warning/);
});

test('the weekly job pushes only its own data branch and links to its pull request (it may not open one)', () => {
  const y = read('.github/workflows/update.yml');
  assert.doesNotMatch(y, /gh pr create/, 'this repository refuses pull requests from workflows, so the job would fail');
  assert.doesNotMatch(y, /pull-requests:/, 'no permission it doesn\'t use');
  assert.match(y, /^permissions: \{\}$/m);
  assert.match(y, /branch="data\/\$\(date -u \+%Y-%m-%d\)-/);
  const pushes = y.split('\n').filter((l) => /git push/.test(l));
  assert.equal(pushes.length, 1);
  assert.match(pushes[0], /"HEAD:refs\/heads\/\$branch"$/);
  assert.match(y, /compare\/main\.\.\.\$\{branch\}\?expand=1/);
  assert.match(y, /GITHUB_STEP_SUMMARY/);
});
