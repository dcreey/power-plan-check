// Lab rule 38: every entry a visitor can see carries its own date in plain words, or "Not checked yet". These draw the
// real page (test/helpers/page.js) for every state and delivery company and look at what it wrote.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../lib/dates.js');
const G = require('../lib/guide.js');
const { render } = require('./helpers/page.js');
const opts = require('../data/options.json');
const dflt = require('../data/default-rates.json');
const averages = require('../data/state-averages.json');
const delivery = require('../data/delivery-rates.json');
const enf = require('../data/il-enforcement.json');

// The clock the page sees is set from the data, never from today or a fixed day, so a refresh can't break these tests.
const FILES = { TX: 'texas-plans', OH: 'oh-offers', MA: 'ma-offers', DC: 'dc-offers', RI: 'ri-offers' };
const updated = (st) => require(`../data/${FILES[st]}.json`).updated;
const at = (iso, days = 0) => new Date(Date.parse(iso + 'T12:00:00Z') + days * 864e5).toISOString().slice(0, 10) + 'T12:00:00';
const allDates = (x) => (x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => (['updated', 'checked', 'linkChecked'].includes(k) && typeof v === 'string' ? [v] : allDates(v))) : []);
const NOW = at(['texas-plans', 'oh-offers', 'ma-offers', 'dc-offers', 'ri-offers', 'il-ptc-history', 'tdu-puct', 'options', 'default-rates', 'delivery-rates', 'state-averages', 'il-enforcement'].flatMap((f) => allDates(require(`../data/${f}.json`))).sort().pop());
const TX = ['oncor', 'centerpoint', 'aep-central', 'aep-north', 'tnmp', 'lubbock'];
const VIEWS = [...TX.map((a) => ['TX', a]), ...dflt.states.flatMap((s) => s.utilities.map((u) => [s.state, u.key]))];
const OFFERS = { TX: 'oncor', OH: 'duke-ohio', MA: 'eversource-east', DC: 'pepco-dc', RI: 'rie' };
const url = (st, area) => `?st=${st}&area=${area}&all=1`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DATE = /(?:Updated|Checked|Link checked) [A-Z][a-z]{2} \d{1,2}, \d{4}|Not checked yet/;
const REAL = /(?:Updated|Checked|checked) [A-Z][a-z]{2} \d{1,2}, \d{4}/;
const asofs = (h) => [...h.matchAll(/<span class="asof">([^<]*)<\/span>/g)].map((m) => m[1]);
// Entries that are links or sums rather than something looked up: nothing was copied or checked.
const UNDATED = /^<li><b>(Use less|Discounts &amp; bill help|A supplier contract<|Green power)/;

// Every entry in one drawn view. inline: the parts of the page that list entries, each needing a date of its own.
function assertDated(st, area, r) {
  const at = `${st} ${area}`;
  const all = r.answer + r.guide + r.list;
  // Discounts, bill help, community solar and shutoff rules: in the summary, so it shows while the entry is closed.
  const cards = [...r.guide.matchAll(/<details class="disc-item"[\s\S]*?<summary>([\s\S]*?)<\/summary>/g)].map((m) => m[1]);
  const shown = [...G.entries(opts, st, area, 'help'), ...G.entries(opts, st, area, 'note')];
  assert.equal(cards.length, shown.length, `${at}: every program is drawn`);
  for (const c of cards) assert.match(asofs(c).join(), DATE, `${at}: ${c}`);
  // Optional rates, town programs, and the plans or offers named in "Your options".
  for (const li of r.guide.match(/<ul class="options"[\s\S]*?<\/ul>/)[0].match(/<li>[\s\S]*?<\/li>/g)) if (!UNDATED.test(li)) assert.match(asofs(li).join(), DATE, `${at}: ${li}`);
  // Plans and offers: each row, and each short alternative.
  for (const t of all.matchAll(/<table class="plans">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/g)) for (const row of t[1].replace(/<table class="mini">[\s\S]*?<\/table>/g, '').match(/<tr[\s\S]*?<\/tr>/g) || []) assert.match(asofs(row).join(), DATE, `${at}: ${row.slice(0, 300)}`);
  for (const ul of all.match(/<ul class="alts">[\s\S]*?<\/ul>/g) || []) for (const li of ul.match(/<li>[\s\S]*?<\/li>/g) || []) assert.match(asofs(li).join(), DATE, `${at}: ${li}`);
  for (const b of r.list.match(/<details class="unpriced">[\s\S]*?<\/details>/g) || []) for (const li of b.match(/<li>[\s\S]*?<\/li>/g) || []) assert.match(asofs(li).join(), DATE, `${at}: ${li}`);
  // The utility's own price, the delivery charges and the state average, each where it's shown.
  const answer = asofs(r.answer).join('\n');
  if (st === 'TX') assert.match(asofs(r.list).join('\n'), new RegExp(`Delivery charges: (${DATE.source})`), at);
  else if (dflt.states.find((s) => s.state === st).noChoiceWhy || !delivery.companies[area]) { if (/households paid/.test(r.answer)) assert.match(answer, new RegExp(`State average: (${DATE.source})`), at); } else assert.match(answer, new RegExp(`Delivery charges: (${DATE.source})`), at);
  // Copy for AI: every program with its date.
  for (const l of r.copy.split('\n').filter((x) => /^- (Bill help|Protection)/.test(x))) assert.match(l, new RegExp(`\\[(${DATE.source})`), `${at}: ${l}`);
}

test('every entry shows its date', async () => {
  assert.ok(VIEWS.length > 150);
  for (const [st, area] of VIEWS) {
    const r = await render(url(st, area), { now: NOW });
    assertDated(st, area, r);
    // Each program's own date, not just any date.
    for (const e of [...G.entries(opts, st, area, 'help'), ...G.entries(opts, st, area, 'note')]) {
      const want = D.line(e, null, new Date(NOW));
      assert.ok(r.guide.includes(`<b>${esc(e.name)}</b><span class="asof">${want}</span></summary>`), `${st} ${e.id}: ${want}`);
      assert.ok(r.copy.includes(`${e.name}${e.blocksChoice ? ' [Can\'t use competitive supplier while enrolled]' : ''} [${want}]`), `${st} ${e.id} in Copy for AI`);
    }
    const s = dflt.states.find((x) => x.state === st), u = s && s.utilities.find((x) => x.key === area);
    if (u && (u.periods || []).length) {
      const price = asofs(r.answer).find((t) => /price (for|until|from) /.test(t));
      assert.ok(price && DATE.test(price), `${st} ${area}: the price's date and the period it's for`);
      // A period read on its own day has its own date; otherwise the utility's.
      // The card shows the price for the months ahead (from next month), so its date line is that price's, not today's.
      const next = new Date(NOW); next.setDate(1);
      const ahead = Array.from({ length: 12 }, (_, i) => new Date(next.getFullYear(), next.getMonth() + 1 + i, 15).toISOString().slice(0, 10));
      const first = ahead.map((d) => u.periods.find((x) => (!x.from || x.from <= d) && (!x.to || x.to >= d))).find(Boolean);
      for (const p of first ? [first] : []) assert.ok(price.startsWith(D.line(p.updated || p.checked ? p : u, null, new Date(NOW))) && price.includes(D.validity(p)), `${st} ${area}: ${price}`);
      if (!first) assert.ok(u.periods.some((p) => price.startsWith(D.line(p.updated || p.checked ? p : u, null, new Date(NOW)))), `${st} ${area}: ${price}`);
    }
  }
  // "My utility isn't listed": the statewide programs.
  for (const st of ['TX', ...dflt.states.map((s) => s.state)]) {
    const shown = [...G.entries(opts, st, null, 'help'), ...G.entries(opts, st, null, 'note')];
    const got = [...(await render(url(st, 'none'), { now: NOW })).guide.matchAll(/<\/b><span class="asof">([^<]*)<\/span><\/summary>/g)].map((m) => m[1]);
    assert.deepEqual(got, shown.map((e) => D.line(e, null, new Date(NOW))), st);
  }
  // Illinois: the price history, town programs and each Attorney General action.
  const il = (await render(url('IL', 'comed'), { now: NOW })).list;
  assert.match(il, /historical prices to compare<\/a>, through [A-Z][a-z]+ \d{4}\.<span class="asof">Updated [A-Z][a-z]{2} \d+, \d{4}/);
  for (const a of enf.actions) assert.ok(il.split('<li>').some((li) => li.includes(esc(a.name)) && asofs(li).includes(D.line(a, null, new Date(NOW)))), a.name);

  // One with no date in any file: every entry says so, and no date appears from anywhere else.
  const strip = (x) => { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (['updated', 'checked', 'linkChecked'].includes(k)) delete x[k]; else strip(x[k]); } };
  for (const [st, area] of [...Object.entries(OFFERS), ['IL', 'comed'], ['PA', 'peco'], ['NY', dflt.states.find((s) => s.state === 'NY').utilities[0].key], ['GA', dflt.states.find((s) => s.state === 'GA').utilities[0].key]]) {
    const r = await render(url(st, area), { now: NOW, change: (f, j) => strip(j) });
    assertDated(st, area, r);
    for (const part of ['answer', 'guide', 'list', 'copy']) assert.doesNotMatch(r[part].replace(/<details class="disc-item"[\s\S]*?<\/details>/g, (d) => d.match(/<summary>[\s\S]*?<\/summary>/)[0]), REAL, `${st} ${area} ${part}: a date with no record behind it`);
  }
});

test('the date line: three different phrases, and none for a missing, unreal or future date', () => {
  const now = new Date('2026-12-30T12:00:00');
  assert.equal(D.line({ updated: '2026-12-23' }, null, now), 'Updated Dec 23, 2026');
  assert.equal(D.line({ checked: '2026-12-23' }, null, now), 'Checked Dec 23, 2026');
  assert.equal(D.line({ linkChecked: '2026-12-23' }, null, now), 'Link checked Dec 23, 2026');
  assert.equal(D.line({ checked: '2026-12-30' }, { updated: '2026-12-24' }, now), 'Updated Dec 24, 2026 · Checked Dec 30, 2026');
  for (const bad of [undefined, null, '', 'soon', '2026-02-30', '2027-06-01', 'Dec 1, 2026']) assert.equal(D.line({ checked: bad }, null, now), 'Not checked yet', String(bad));
  // A file's date never stands in for an entry unless the caller names the file as one download.
  assert.equal(D.line({}, null, now), 'Not checked yet');
});

test('old offers show a warning in every state with an offer list, and current ones don\'t', async () => {
  for (const [st, area] of Object.entries(OFFERS)) {
    const old = await render(url(st, area), { now: at(updated(st), 8) });
    assert.match(old.answer, /<p id="listDate" class="unk">(?:Supplier offers: )?Updated [A-Z][a-z]{2} \d+, \d{4} \(8 days ago\)\. <b>This list is 8 days old\./, st);
    assert.match(old.copy, /This list is 8 days old/, st);
    const fresh = await render(url(st, area), { now: at(updated(st), 7) });
    assert.match(fresh.answer, /<p id="listDate" class="note">(?:Supplier offers: )?Updated/, st);
    assert.doesNotMatch(fresh.answer + fresh.copy, /days old/, st);
    const none = await render(url(st, area), { now: NOW, change: (f, j) => { delete j.updated; } });
    assert.match(none.answer, /<p id="listDate" class="unk">(?:Supplier offers: )?Not checked yet/, st);
  }
});

test('the data uses one set of names for dates: updated, checked, linkChecked', () => {
  const real = (d) => D.line({ checked: d }) !== D.NONE;
  for (const f of ['texas-plans', 'oh-offers', 'ma-offers', 'dc-offers', 'ri-offers', 'il-ptc-history', 'tdu-puct']) {
    const j = require(`../data/${f}.json`);
    assert.ok(real(j.updated) && !('fetched' in j), f);
  }
  for (const f of ['options', 'default-rates', 'delivery-rates', 'state-averages', 'il-enforcement']) assert.ok(!('checked' in require(`../data/${f}.json`)), `${f}: no one date for the whole file`);
  for (const [k, c] of Object.entries(delivery.companies)) assert.ok(real(c.checked), k);
  for (const [k, s] of Object.entries(averages.states)) assert.ok('checked' in s, k);
  for (const s of dflt.states) for (const u of s.utilities) if ((u.periods || []).length) assert.ok('updated' in u || 'checked' in u, `${s.state} ${u.key}`);
});

test('the Texas data build writes the day each area\'s delivery charges were downloaded', () => {
  const { currentCharges } = require('../tools/build-data.js');
  const c = currentCharges({ oncor: { monthly: 1, perKwh: 2, newestEfl: '2026-12-01' }, lubbock: { monthly: 3, perKwh: 4, newestEfl: '2026-12-02' } }, { updated: '2027-01-03', tdu: { oncor: { monthly: 5, perKwh: 6, asOf: 'January 1, 2027' } } }, '2027-01-04');
  assert.equal(c.oncor.updated, '2027-01-03');
  assert.equal(c.lubbock.updated, '2027-01-04');
  for (const [k, t] of Object.entries(require('../data/texas-plans.json').tdu)) assert.notEqual(D.line(t, null, new Date(NOW)), D.NONE, k);
});

test('the shutoff help: every rule, program and phone number shows its date, for every state', async () => {
  for (const [st, area] of [...VIEWS, ...['TX', ...dflt.states.map((s) => s.state)].map((s) => [s, 'none'])]) {
    const r = await render(url(st, area), { now: NOW });
    const h = G.shutoffHelp(opts, st, area === 'none' ? null : area);
    for (const e of [...h.rules, ...h.help]) {
      assert.ok(r.shutoff.includes(`<b>${esc(e.name)}</b><span class="asof">${D.line(e, null, new Date(NOW))}</span>`), `${st} ${e.id}`);
    }
    assert.equal((r.shutoff.match(/href="tel:/g) || []).length, h.phones.length, st);
    for (const p of h.phones) assert.ok(r.shutoff.includes(`</span><span class="asof">${D.line(p.e, null, new Date(NOW))}</span>`), `${st} ${p.number}`);
    if (!h.rules.length) assert.match(r.shutoff, /We don't have/, st);
    assert.equal(/nobody has confirmed that entry/.test(r.shutoff), [...h.rules, ...h.help].some((e) => D.line(e, null, new Date(NOW)) === D.NONE), st);
  }
});

test('dates on the page are written in words, never 2026-10-01', async () => {
  for (const [st, area] of VIEWS) {
    const r = await render(url(st, area), { now: NOW });
    for (const part of ['answer', 'guide', 'shutoff', 'list', 'copy']) {
      const t = r[part].replace(/<[^>]+>/g, ' ').replace(/https?:\/\/\S+/g, ''), m = /.{0,60}\b20\d\d-\d\d-\d\d\b/.exec(t);
      assert.ok(!m, `${st} ${area} ${part}: ${m && m[0]}`);
    }
  }
  assert.equal(D.range('2026-10-01', '2026-12-31'), 'Oct 1 to Dec 31, 2026');
  assert.equal(D.range('2026-12-01', '2027-01-31'), 'Dec 1, 2026 to Jan 31, 2027');
  assert.equal(D.range('', '2026-12-31'), 'until Dec 31, 2026');
  assert.equal(D.range('2027-01-01', null), 'Jan 1, 2027 onward');
});
