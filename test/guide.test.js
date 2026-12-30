// "What can I change?" (lib/guide.js): the next-step rules, the options data, and the real Illuminating bill.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../lib/guide.js');
const V = require('../lib/verdict.js');
const C = require('../lib/cost.js');
const opts = require('../data/options.json');
const dr = require('../data/delivery-rates.json');
const near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);

const ohBase = { st: 'OH', util: 'illuminating', utilName: 'The Illuminating Company', ptcCents: 11.24, ptcEnds: 'Dec 31, 2026', stayCost: 1700, offersListed: true, help: G.entries(opts, 'OH', 'illuminating', 'help') };
// The household on the real bill (DECISIONS 44): 12 months, December 1,239 kWh.
const months = [1405, 1766, 1631, 942, 844, 1113, 1343, 1385, 1630, 996, 978, 1239];

test('Ohio, on an 8.79¢ + $14.95 36-month contract at the bill\'s usage: saves about $195 a year; check the end date', () => {
  const year = G.offerYear(months, 8.79, 14.95, () => 11.24);
  near(year, months.reduce((a, k) => a + V.monthSaving(k, 8.79, 14.95, 11.24), 0), 1e-9); // the same as the offer check
  near(year, 194.76, 0.01);
  const s = G.nextStep({ ...ohBase, answers: { contract: 'yes' }, offerCheck: { cents: 8.79, fee: 14.95, year } });
  assert.equal(s.kind, 'contract-saves');
  assert.match(s.text, /saves about \$195 a year against the 11\.24¢ standard price: put its end date in your calendar/);
  // At a flat 1,239 kWh every month it would be about $185.
  near(G.offerYear(Array(12).fill(1239), 8.79, 14.95, () => 11.24), 184.9, 0.1);
});

test('on a contract that costs more: say so, and how to leave (Illinois: no cancellation fee)', () => {
  const s = G.nextStep({ ...ohBase, answers: { contract: 'yes' }, offerCheck: { cents: 13, fee: 0, year: -250 } });
  assert.equal(s.kind, 'contract-costs');
  assert.match(s.text, /costs about \$250 a year more.*cancellation fee/);
  const il = G.nextStep({ ...ohBase, st: 'IL', answers: { contract: 'yes' }, offerCheck: { cents: 13, fee: 0, year: -250 } });
  assert.match(il.text, /can't charge a cancellation fee/);
});

test('on a contract, nothing entered: read the bill and enter it', () => {
  assert.equal(G.nextStep({ ...ohBase, answers: { contract: 'yes' } }).kind, 'contract-check');
  assert.equal(G.nextStep({ ...ohBase, answers: { contract: 'unsure' } }).kind, 'check-bill');
});

test('may qualify for help: apply; states with low-income supplier bars (OH PIPP, PA major CAP, MD OHEP/RCAP, IL LIHEAP/ESDA) warn you can\'t choose a supplier', () => {
  const s = G.nextStep({ ...ohBase, answers: { help: 'yes', contract: 'yes' } });
  assert.equal(s.kind, 'help');
  assert.match(s.text, /^You may qualify for PIPP Plus.*apply here\. On it you can't choose a supplier/);
  assert.ok(s.url.startsWith('https://'));
  const pa = G.nextStep({ ...ohBase, st: 'PA', util: 'ppl', utilName: 'PPL Electric', help: G.entries(opts, 'PA', 'ppl', 'help'), answers: { help: 'yes' } });
  assert.match(G.nextStep({ ...ohBase, answers: { contract: 'yes' }, calcWhere: 'at the end of the list below' }).text, /"Check an offer" at the end of the list below/);
  assert.match(pa.text, /^You may qualify for your utility's Customer Assistance Program.*can't choose a supplier/);
  const md = G.nextStep({ ...ohBase, st: 'MD', util: 'potomac-edison-md', utilName: 'Potomac Edison', help: G.entries(opts, 'MD', 'potomac-edison-md', 'help'), answers: { help: 'yes' } });
  assert.match(md.text, /can't choose a supplier/);
  const ma = G.nextStep({ ...ohBase, st: 'MA', util: 'eversource-east', utilName: 'Eversource', help: G.entries(opts, 'MA', 'eversource-east', 'help'), answers: { help: 'yes' } });
  assert.match(ma.text, /^You may qualify for your utility's discount rate/);
  assert.doesNotMatch(ma.text, /can't choose/);
  // "Not sure" ranks below a contract question, above price advice.
  assert.equal(G.nextStep({ ...ohBase, answers: { help: 'unsure' } }).kind, 'help');
  assert.equal(G.nextStep({ ...ohBase, answers: { help: 'unsure', contract: 'yes' } }).kind, 'contract-check');
});

test('not on a contract: a fixed offer that clears the bar, else the standard price', () => {
  const best = { name: 'APG&E, 9.49¢ fixed for 24 months', save: 210, months: 12, kind: 'switch', headline: 'Switch' };
  const s = G.nextStep({ ...ohBase, answers: { contract: 'no' }, best });
  assert.equal(s.kind, 'fixed-saves');
  assert.match(s.text, /A fixed plan below the standard price would save about \$210 over 12 months: APG&E/);
  const stay = G.nextStep({ ...ohBase, answers: {}, best: { ...best, kind: 'stay', save: 20 } });
  assert.equal(stay.kind, 'stay');
  assert.match(stay.text, /^The standard price is the best deal right now/);
  const oi = G.nextStep({ ...ohBase, answers: {}, best: { ...best, kind: 'only-if', headline: 'Only if you keep it the whole term' } });
  assert.match(oi.text, /only if you keep it the whole term/);
});

test('wants a price that can\'t change: name how long the standard price lasts and what a longer fixed price costs', () => {
  const best = { name: 'X', save: 20, months: 12, kind: 'stay', headline: 'Stay' };
  const s = G.nextStep({ ...ohBase, answers: { fixed: 'yes' }, best, fixedAlt: { name: 'AEP Energy, 10.35¢ 12 mo. fixed', save: -30, months: 12 } });
  assert.equal(s.kind, 'stay-fixed');
  assert.match(s.text, /fixed only until Dec 31, 2026\. For a price fixed longer, AEP Energy, 10\.35¢ 12 mo\. fixed would cost about \$30 more over 12 months/);
  assert.equal(G.nextStep({ ...ohBase, answers: { fixed: 'no' }, best, fixedAlt: { name: 'A', save: -30, months: 12 } }).kind, 'stay');
  const il = G.nextStep({ ...ohBase, st: 'IL', offersListed: false, shopAt: { name: 'Plug In Illinois', url: 'https://plugin.illinois.gov/' }, ptcAdjusts: true, ptcAbout: true, ptcEnds: 'May 31, 2027', answers: { fixed: 'yes' } });
  assert.match(il.text, /about 11\.24¢ \(at your usage\) standard price.*for one with a price fixed longer.*set until May 31, 2027, plus a monthly adjustment/);
});

test('Pennsylvania: the Standard Offer where the utility has it; elsewhere shop on PAPowerSwitch', () => {
  const so = G.entries(opts, 'PA', 'peco', 'rate').find((e) => e.saveFromPtcPct);
  assert.ok(so, 'PECO has the Standard Offer');
  assert.ok(!G.entries(opts, 'PA', 'ppl', 'rate').some((e) => e.saveFromPtcPct), 'PPL does not');
  const base = { st: 'PA', util: 'peco', utilName: 'PECO', ptcCents: 12.965, ptcEnds: 'May 31, 2027', stayCost: 1556, offersListed: false, shopAt: { name: 'PAPowerSwitch', url: 'https://www.papowerswitch.com/' }, help: [], answers: {} };
  const s = G.nextStep({ ...base, standardOffer: { save: 1556 * 0.07, url: so.url } });
  assert.equal(s.kind, 'standard-offer');
  assert.match(s.text, /About \$109 a year/);
  assert.equal(G.nextStep({ ...base, util: 'ppl', utilName: 'PPL Electric' }).kind, 'shop');
});

test('Texas: best plan vs month-to-month, the rollover, and "I don\'t need a fixed price"', () => {
  const tx = { best: { name: 'A · Simple 12', total: 1800 }, fallback: { name: 'M · Monthly', total: 2000 } };
  const s = G.nextStep({ st: 'TX', answers: {}, help: [], tx });
  assert.equal(s.kind, 'fixed-saves');
  assert.match(s.text, /Pick A · Simple 12: about \$1,800 a year, \$200 less than the cheapest month-to-month plan.*roll to a month-to-month price/);
  const cheapM = { ...tx, fallback: { name: 'M · Monthly', total: 1650 } };
  assert.equal(G.nextStep({ st: 'TX', answers: { fixed: 'no' }, help: [], tx: cheapM }).kind, 'month-to-month');
  assert.equal(G.nextStep({ st: 'TX', answers: { fixed: 'yes' }, help: [], tx: cheapM }).kind, 'fixed-saves');
  assert.match(G.nextStep({ st: 'TX', answers: { contract: 'yes' }, help: [], tx }).text, /end date.*roll to a month-to-month price/);
  // Not answered and month to month is cheaper by the bar: the fixed plan, with the trade-off named.
  const un = G.nextStep({ st: 'TX', answers: {}, help: [], tx: cheapM });
  assert.doesNotMatch(G.nextStep({ st: 'TX', answers: { fixed: 'yes' }, help: [], tx: cheapM }).text, /doesn't matter/);
  assert.match(un.text, /^Pick A · Simple 12: about \$1,800 a year with a fixed price\. M · Monthly \(month to month\) costs about \$150 a year less now, but its price can change any month/);
});

test('options data: every shown entry has an official https source and a checked date or null; unconfirmed ones never show', () => {
  for (const [st, list] of Object.entries(opts.states)) {
    for (const e of list) {
      assert.ok(/^https:\/\//.test(e.source) && /^https:\/\//.test(e.url), `${e.id} source`);
      assert.ok('checked' in e && (e.checked === null || /^\d{4}-\d{2}-\d{2}$/.test(e.checked)), `${e.id}: a real date, or null (never checked)`);
      assert.ok(['help', 'aggregation', 'rate', 'note'].includes(e.kind), e.id);
    }
    assert.ok(G.entries(opts, st, null).every((e) => e.confirmed));
  }
  for (const st of ['MA', 'OH', 'PA', 'IL', 'MD', 'TX']) assert.ok(G.entries(opts, st, null, 'help').length >= 1, `${st} has a help program`);
  assert.ok(!G.entries(opts, 'IL', 'comed', 'help').some((e) => e.id === 'il-pipp'));
  assert.ok(G.jumps(opts, 'IL', 'comed').some((x) => /PJM/.test(x.text)));
  assert.ok(!G.jumps(opts, 'IL', 'ameren-il').some((x) => /PJM/.test(x.text)), 'Ameren Illinois is not on PJM');
  assert.ok(!G.jumps(opts, 'MA', 'unitil').some((x) => /PJM/.test(x.text)));
});

test('delivery share and using less, Illuminating at the bill\'s 1,239 kWh: about half the bill is delivery and tax', () => {
  const co = dr.companies.illuminating, taxes = dr.states.OH.taxes;
  const b = C.monthBill(co, 1239, taxes);
  const sh = G.deliveryShare({ supply: (1239 * 11.24) / 100, delivery: b.delivery, taxes: b.taxes });
  near(sh.share, 0.457, 0.01);
  const other = (k) => { const x = C.monthBill(co, k, taxes); return x.delivery + x.taxes; };
  const less = G.usingLess([1239], 11.24, other);
  near(less.supply, 13.93, 0.01);
  assert.ok(less.delivery > 5, 'a cut also lowers per-kWh delivery charges');
  assert.equal(G.usingLess([1000], 10, null).delivery, null);
});

test('New York (monthly variable supply, ptcCents=null): offer check never compares against 0.00¢', () => {
  const nyBase = { st: 'NY', util: 'coned', utilName: 'Con Edison', ptcCents: null, ptcEnds: '', stayCost: 0, offersListed: false, shopAt: { name: 'NY DPS Power to Choose', url: 'https://documents.dps.ny.gov/PTC/home' }, help: G.entries(opts, 'NY', 'coned', 'help') };
  const c = G.nextStep({ ...nyBase, answers: { contract: 'yes' }, offerCheck: { cents: 10.5, fee: 0, year: null } });
  assert.equal(c.kind, 'contract-check');
  assert.match(c.text, /10\.5¢.*changes every month/);
  assert.doesNotMatch(c.text, /0\.00¢/);
  const s = G.nextStep({ ...nyBase, answers: {} });
  assert.equal(s.kind, 'shop');
  assert.match(s.text, /recent Con Edison bills/);
  assert.doesNotMatch(s.text, /0\.00¢/);
});

test('2026 HHS Federal Poverty Guidelines (FPL) for 48 states+DC, Alaska, and Hawaii', () => {
  assert.equal(G.fpl('TX', 1, 100), 15960);
  assert.equal(G.fpl('TX', 2, 100), 21640);
  assert.equal(G.fpl('OH', 4, 100), 33000);
  assert.equal(G.fpl('OH', 1, 175), 27930);
  assert.equal(G.fpl('OH', 2, 175), 37870);
  assert.equal(G.fpl('AK', 1, 100), 19950);
  assert.equal(G.fpl('AK', 2, 100), 27050);
  assert.equal(G.fpl('HI', 1, 100), 18360);
  assert.equal(G.fpl('HI', 2, 100), 24890);
});

test('verified State Median Income (SMI) scaling matches official 1-person, 2-person, and 4-person limits', () => {
  assert.equal(G.smi('MA', 1, 60), 53585);
  assert.equal(G.smi('MA', 4, 60), 103049);
  assert.equal(G.smi('MA', 2, 60), 70073);
  assert.equal(G.smi('MN', 1, 50), 38464);
  assert.equal(G.smi('MN', 2, 50), 50299);
  assert.equal(G.smi('MN', 4, 50), 73969);
  assert.equal(G.smi('DC', 1, 60), 63024);
  assert.equal(G.smi('DC', 4, 60), 121200);
  assert.equal(G.smi('TX', 1, 60), null); // unverified SMI state returns null, never fabricated
});

test('cardLimits translates % FPL and % SMI for 1–2 people by default and exact size when chosen', () => {
  const def = G.cardLimits('OH', 'Caps bills at 175% of federal poverty guidelines.', null);
  assert.equal(def.who, 'for 1–2 people');
  assert.match(def.text, /175% of the poverty level: \$27,930 \(1 person\) or \$37,870 \(2 people\)\/yr/);

  const four = G.cardLimits('OH', 'Caps bills at 175% of federal poverty guidelines.', 4);
  assert.equal(four.who, 'for 4 people');
  assert.match(four.text, /175% of the poverty level: \$57,750\/yr \(\$4,813\/mo\)/);

  // Ranges and decimals (AZ APS 0%–75.99% FPL & 76%–200% FPL; CA FERA between 200% and 250% FPL; MA 60%–80% SMI)
  const az = G.cardLimits('AZ', '60% off at 0%–75.99% FPL and 25% off at 76%–200% FPL.', null);
  assert.match(az.text, /up to 75\.99% of the poverty level: \$12,128 \(1 person\) or \$16,444 \(2 people\)\/yr/);
  assert.match(az.text, /76%–200% of the poverty level: \$12,130–\$31,920 \(1 person\) or \$16,446–\$43,280 \(2 people\)\/yr/);

  const ca = G.cardLimits('CA', 'households between 200% and 250% of federal poverty guidelines', null);
  assert.match(ca.text, /200%–250% of the poverty level: \$31,920–\$39,900 \(1 person\) or \$43,280–\$54,100 \(2 people\)\/yr/);

  const ma = G.cardLimits('MA', '60%–80% of state median income', 2);
  assert.match(ma.text, /60%–80% of the state's median income: \$70,073–\$93,431\/yr/);

  // AMI note without inventing county-level numbers
  const dc = G.cardLimits('DC', 'Up to 80% of area median income.', null);
  assert.match(dc.text, /area's median income vary by county/);
});

test('childMatch flags young-child priority, minor protections, and family benefits only when children entered', () => {
  const idLiheap = { name: 'Idaho LIHEAP', text: 'Oct priority for seniors/disabled/children under 6.' };
  const idWinter = { name: 'Winter Moratorium', text: 'Protects households with children ≤18 from shutoff.' };
  const caCare = { name: 'CARE', text: 'Qualify via WIC, CalWORKs, or NSLP.' };
  assert.equal(G.childMatch(idLiheap, 0, false), null);
  assert.equal(G.childMatch(idLiheap, 1, false), null);
  assert.equal(G.childMatch(idLiheap, 1, true).kind, 'young');
  assert.equal(G.childMatch(idWinter, 2, false).kind, 'minor');
  assert.equal(G.childMatch(caCare, 1, false).kind, 'family');
});

test('corrected entries stay corrected: Penelec has no Standard Offer, and links that returned 404 are gone', () => {
  for (const u of ['peco', 'met-ed', 'penn-power', 'west-penn']) assert.ok(G.entries(opts, 'PA', u, 'rate').some((e) => e.saveFromPtcPct === 7), u);
  for (const u of ['penelec', 'ppl', 'duquesne']) assert.ok(!G.entries(opts, 'PA', u, 'rate').some((e) => e.saveFromPtcPct), u);
  const dead = ['https://psc.ga.gov/consumer-corner/', 'https://www.puc.texas.gov/consumer/lowincome/assistance/', 'https://www.dteenergy.com/us/en/residential/service-request/pricing/rate-options/time-of-day.html'];
  for (const e of Object.values(opts.states).flat()) for (const u of dead) assert.ok(e.url !== u && e.source !== u, `${e.id}: ${u}`);
});

test('no unexplained initials in any entry, and the harder words that stay get a plain meaning', () => {
  for (const e of Object.values(opts.states).flat()) {
    const t = `${e.name} ${e.short || ''} ${e.text}`;
    assert.doesNotMatch(t, /% FPL|\bFPG\b|\bSMI\b|\bAMI\b|\bIOUs?\b|(?<![-\w])TOU\b(?!-)|\barrears\b/, e.id);
    const terms = G.words(t).map((w) => w.term);
    if (/\bRiders?\b/.test(t)) assert.ok(terms.includes('Rider'), e.id);
    if (/arrearage/i.test(t)) assert.ok(terms.includes('Arrearage'), e.id);
  }
  assert.deepEqual(G.words('Free help with your bill.'), []);
});

test('facing a shutoff: a state rule comes first, urgent programs next, and phone numbers only from those entries', () => {
  for (const [st, u] of [['CA', 'pge'], ['TX', 'oncor'], ['FL', 'fpl'], ['NY', 'coned'], ['PA', 'peco'], ['IL', 'comed'], ['OH', 'duke-ohio'], ['GA', 'georgia-power'], ['NC', 'duke-nc'], ['MI', 'dte']]) {
    const h = G.shutoffHelp(opts, st, u);
    assert.ok(h.rules.length, `${st}: a rule`);
    assert.ok(h.help.length, `${st}: a program`);
    assert.ok(!h.help.some((e) => h.rules.includes(e)), `${st}: nothing twice`);
    for (const p of h.phones) assert.ok(p.e.text.includes(p.number) || p.number === '2-1-1', `${st} ${p.number}`);
  }
  assert.equal(G.shutoffHelp(opts, 'TX', 'oncor').rules[0].id, 'tx-shutoff-bans');
  assert.match(G.shutoffHelp(opts, 'NY', 'coned').phones[0].number, /800-342-3355/);
  const none = G.shutoffHelp({ states: { ZZ: [] } }, 'ZZ', null);
  assert.deepEqual([none.rules, none.help, none.phones, none.more], [[], [], [], 0]);
});
