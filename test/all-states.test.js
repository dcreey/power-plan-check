// Full 50-state + DC coverage invariants (DECISIONS 55): every US state + DC is present across site/index.html,
// site/app.js, data/options.json, data/default-rates.json, and sitemap.xml, with official https sources, EIA prices,
// low-income supplier-bar checks, and no-choice guide guarantees.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const G = require('../lib/guide.js');
const S = require('../tools/build-sitemap.js');
const U = require('../lib/urlstate.js');
const dflt = require('../data/default-rates.json');
const opts = require('../data/options.json');

const ROOT = path.join(__dirname, '..');
const ALL_51 = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS',
  'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC',
  'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
].sort();

test('all 50 states + DC are covered in index.html, app.js, options.json, default-rates.json and sitemap.xml', () => {
  const html = fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8');
  const app = fs.readFileSync(path.join(ROOT, 'site/app.js'), 'utf8');
  const htmlCodes = [...html.match(/<select id="state">[\s\S]*?<\/select>/)[0].matchAll(/value="([A-Z]{2})"/g)].map((m) => m[1]).sort();
  assert.deepEqual(htmlCodes, ALL_51, 'index.html state dropdown covers all 51 jurisdictions');
  assert.deepEqual([...S.states()].sort(), ALL_51, 'CHOICE table in site/app.js covers all 51 jurisdictions');
  assert.deepEqual(Object.keys(opts.states).sort(), ALL_51, 'data/options.json covers all 51 jurisdictions');
  const dfltCodes = ['TX', ...dflt.states.map((s) => s.state)].sort();
  assert.deepEqual(dfltCodes, ALL_51, 'data/default-rates.json covers all 50 non-TX jurisdictions');

  const allInLine = app.match(/const ALL_IN = \{[\s\S]*?cents: \{([^}]+)\}/)[1];
  const allInCodes = [...allInLine.matchAll(/([A-Z]{2}):\s*([\d.]+)/g)];
  assert.deepEqual(allInCodes.map((m) => m[1]).sort(), ALL_51, 'ALL_IN EIA prices cover all 51 jurisdictions');
  for (const [, code, cents] of allInCodes) {
    assert.ok(+cents > 10 && +cents < 60, `${code} EIA average ${cents}¢ in sane range`);
  }

  const nameLine = app.match(/const STATE_NAMES = \{([^}]+)\}/)[1];
  const nameCodes = [...nameLine.matchAll(/([A-Z]{2}):/g)].map((m) => m[1]).sort();
  assert.deepEqual(nameCodes, ALL_51, 'STATE_NAMES covers all 51 jurisdictions');

  const xml = S.build();
  assert.equal((xml.match(/<loc>/g) || []).length, 52, 'sitemap has home page + 51 jurisdictions');
});

test('every state has confirmed help options and valid utility keys in data/options.json', () => {
  const validUtils = new Map();
  validUtils.set('TX', new Set(['oncor', 'centerpoint', 'aep-central', 'aep-north', 'tnmp', 'lubbock']));
  for (const s of dflt.states) validUtils.set(s.state, new Set(s.utilities.map((u) => u.key)));

  for (const st of ALL_51) {
    const confirmed = G.entries(opts, st, null);
    assert.ok(confirmed.length >= 1, `${st} has at least 1 confirmed option`);
    const anyHelp = (opts.states[st] || []).some((e) => e.confirmed && e.kind === 'help');
    assert.ok(anyHelp, `${st} has at least 1 confirmed help program`);
    for (const e of opts.states[st]) {
      if (e.utilities) {
        for (const u of e.utilities) {
          assert.ok(validUtils.get(st).has(u), `${st} ${e.id}: unknown utility key "${u}"`);
        }
      }
    }
  }
});

test('every no-choice state is in NOCHOICE and never suggests switching to a retail supplier', () => {
  const app = fs.readFileSync(path.join(ROOT, 'site/app.js'), 'utf8');
  const noChoiceMatch = app.match(/const NOCHOICE = new Set\(\[([^\]]+)\]\)/)[1];
  const noChoiceSet = new Set([...noChoiceMatch.matchAll(/'([A-Z]{2})'/g)].map((m) => m[1]));
  const dfltNoChoice = dflt.states.filter((s) => s.choice === false).map((s) => s.state).sort();
  assert.deepEqual([...noChoiceSet].sort(), dfltNoChoice, 'NOCHOICE in app.js matches choice: false in default-rates.json');
  assert.equal(noChoiceSet.size, 37, '37 no-choice / CCA-only states');

  for (const s of dflt.states.filter((x) => x.choice === false)) {
    assert.ok(s.utilities.length >= 1, `${s.state} has at least 1 utility`);
    const u = s.utilities[0];
    const base = {
      st: s.state,
      noChoice: true,
      util: u.key,
      utilName: u.name,
      help: G.entries(opts, s.state, u.key, 'help'),
      plans: G.entries(opts, s.state, u.key, 'rate'),
      useLess: 180,
    };
    const yes = G.nextStep({ ...base, answers: { help: 'yes' } });
    assert.equal(yes.kind, 'help', `${s.state} help=yes recommends help`);
    const none = G.nextStep({ ...base, answers: {} });
    assert.ok(['plan', 'use-less'].includes(none.kind), `${s.state} default step is plan or use-less`);
    assert.ok(!/supplier contract|pick a supplier/i.test(none.text), `${s.state}: ${none.text}`);
  }
});

test('low-income supplier-ban states warn households before signing a supplier contract', () => {
  for (const [st, util] of [['OH', 'aep-ohio'], ['PA', 'peco'], ['MD', 'potomac-edison-md'], ['IL', 'comed'], ['IL', 'ameren-il'], ['NY', 'coned']]) {
    const help = G.entries(opts, st, util, 'help');
    assert.ok(help.length >= 1 && help[0].blocksChoice, `${st}/${util} leading help entry marks blocksChoice`);
    const step = G.nextStep({ st, util, utilName: util, help, answers: { help: 'yes' } });
    assert.equal(step.kind, 'help');
    assert.match(step.text, /can't choose a supplier/, `${st}/${util} warns about supplier restriction`);
  }
});

test('all 51 jurisdictions have comprehensive, unique, uncorrupted discount entries in data/options.json', () => {
  const seenIds = new Set();
  for (const st of ALL_51) {
    const list = opts.states[st] || [];
    assert.ok(list.length >= 3, `${st} has at least 3 options (found ${list.length})`);
    const statewideHelp = list.filter((e) => e.confirmed && e.kind === 'help' && !e.utilities);
    assert.ok(statewideHelp.length >= 1, `${st} has at least 1 statewide confirmed help option`);
    for (const e of list) {
      assert.ok(!seenIds.has(e.id), `duplicate option id: ${e.id}`);
      seenIds.add(e.id);
      const blob = `${e.name || ''} ${e.text || ''}`;
      assert.doesNotMatch(blob, /\bzsh\b/, `${e.id}: shell-expanded $0 artifact`);
      assert.doesNotMatch(blob, /(?<![0-9$]),\d{3}\b/, `${e.id}: missing leading dollar digits`);
      assert.doesNotMatch(blob, /\b(up to|at least|from|lost)\s{2,}/, `${e.id}: stripped dollar placeholder`);
    }
  }
});

test('DC and RI offer selections round-trip through urlstate without leaking offer params', () => {
  const cfg = { states: { DC: {}, RI: {}, TX: {}, PA: {} }, questions: { best: 1 }, defaults: { short: false }, none: 'none' };
  for (const st of ['DC', 'RI']) {
    const q = U.encode({ st, area: st === 'DC' ? 'pepco-dc' : 'rie', opts: { short: false }, all: false, q: 'best', offerC: '10', offerF: '5', offerS: '', pick: 'abc-123' }, cfg);
    assert.match(q, /pick=abc-123/, `${st} preserves pick in query`);
    assert.doesNotMatch(q, /offer=|fee=/, `${st} omits calculator params`);
    const dec = U.decode(new URLSearchParams(q), {}, cfg);
    assert.equal(dec.pick, 'abc-123');
  }
});

test('site/app.js places #guideNext directly below #guideQs, updates in place, and scales #annual after custom months', () => {
  const app = fs.readFileSync(path.join(ROOT, 'site/app.js'), 'utf8');
  assert.match(app, /id="guideQs"[\s\S]*?<div class="card next" id="guideNext"[\s\S]*?id="guideOptions"[\s\S]*?\$\{discountsHtml\(g\)\}/, 'next-step box sits directly beneath #guideQs and above options/discounts');
  assert.match(app, /\$\('#guide'\)\.addEventListener\('submit'/, '#guide prevents default form submit under CSP form-action none');
  assert.match(app, /\$\('#annual'\)\.addEventListener\('input', \(\) => \{ scaleAnnual\(\)/, '#annual scales custom months instead of ignoring edits');
  assert.match(app, /id="toggleDiscounts"/, 'discounts section includes Expand/Collapse all control');
});
