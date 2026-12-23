'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('../lib/aicopy');

const URL0 = 'https://power-plans.usefulailab.org/?st=TX&area=oncor';
function model(rows) {
  return {
    intro: 'Electricity plans in Texas (Oncor), ranked for my usage, from Power Plan Check.',
    url: URL0,
    mine: ['My use (kWh): Jan 2027 961, Feb 2027 902'],
    withheld: 'My usage and the costs worked out from it are left out.',
    blocks: [
      { heading: 'Plans', lines: ['93 plans priced.', { text: 'At my usage the best costs $1,234.', mine: true }],
        table: { cols: [{ h: '#' }, { h: 'Plan' }, { h: 'My year', mine: true }, { h: 'Facts label' }],
          rows: Array.from({ length: rows }, (_, i) => [i + 1, 'Plan ' + i, A.dollars(1000 + i), 'https://example.com/efl/' + 'x'.repeat(80) + i]),
          total: rows, noun: 'plans' } },
    ],
    sources: ['Power to Choose, 2026-12-22'],
    caveats: ['Taxes not included.'],
    question: 'Which plan is best for me?',
  };
}

test('rounding: whole dollars, cents to 2 places', () => {
  assert.equal(A.dollars(1234.56), '$1,235');
  assert.equal(A.dollars(-12.4), '-$12');
  assert.equal(A.cents(12.3456), '12.35¢');
  assert.equal(A.cents(9.1, 3), '9.100¢');
  assert.equal(A.dollars(NaN), '?');
});

test('the text has the page, the data, sources, caveats, the question and the no-guessing instruction', () => {
  const t = A.build(model(3), { includeMine: true });
  assert.match(t, /^Electricity plans in Texas .* Page: https:\/\/power-plans/);
  assert.match(t, /\| # \| Plan \| My year \| Facts label \|/);
  assert.match(t, /Sources: Power to Choose, 2026-12-22/);
  assert.match(t, /Keep in mind: Taxes not included\./);
  assert.match(t, /Question: Which plan is best for me\?/);
  assert.match(t, /say so rather than guess/);
});

test('personal toggle: usage, personal lines and personal columns are left out', () => {
  const on = A.build(model(3), { includeMine: true });
  const off = A.build(model(3), { includeMine: false });
  assert.match(on, /961/);
  assert.match(on, /\$1,234/);
  assert.doesNotMatch(off, /961|902/);
  assert.doesNotMatch(off, /My year|\$1,00/);
  assert.doesNotMatch(off, /\$1,234/);
  assert.match(off, /\(My usage and the costs worked out from it are left out\.\)/);
});

test('size cap: a big table is cut to fit and says top N of M', () => {
  const t = A.build(model(400), { includeMine: true });
  assert.ok(t.length <= A.MAX_CHARS, t.length);
  const m = t.match(/Top (\d+) of 400 plans\. All of them: (\S+)\)/);
  assert.ok(m, 'says how many');
  assert.ok(+m[1] > 10 && +m[1] < 400);
  assert.equal(m[2], URL0);
  assert.doesNotMatch(A.build(model(5), { includeMine: true }), /Top \d+ of/);
});

test('Ask links: data in the link only if short and nothing personal; otherwise the short "I\'ve copied it" form', () => {
  const small = A.build(model(2), { includeMine: false });
  const a = A.askLink('chatgpt', small, { includesMine: false, url: URL0 });
  assert.equal(a.copyFirst, false);
  assert.ok(a.href.startsWith('https://chatgpt.com/?prompt='));
  assert.equal(decodeURIComponent(a.href.split('?prompt=')[1]), small);

  const big = A.build(model(60), { includeMine: false });
  const b = A.askLink('claude', big, { includesMine: false, url: URL0, question: 'Which plan?' });
  assert.equal(b.copyFirst, true);
  assert.ok(b.href.length < 1000);
  assert.match(decodeURIComponent(b.href), /I've copied the data from it; I'll paste it next/);

  const mine = A.build(model(2), { includeMine: true });
  for (const s of Object.keys(A.AI)) {
    const c = A.askLink(s, mine, { includesMine: true, url: URL0 });
    assert.equal(c.copyFirst, true);
    assert.doesNotMatch(decodeURIComponent(c.href), /961|902/, s + ' link must not carry usage');
    assert.ok(c.href.startsWith(A.AI[s].base));
  }
  assert.throws(() => A.askLink('gemini', 'x', {}));
});
