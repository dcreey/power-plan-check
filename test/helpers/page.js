// Runs the real page (lib/*.js and site/app.js) in Node with a small stand-in for the browser, and returns the HTML it
// writes. Enough DOM for app.js to start, draw a view and take input; it has no layout.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.join(__dirname, '..', '..');
const html = fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([\w-]+\.js)"/g)].map((m) => m[1])
  .map((f) => new vm.Script(fs.readFileSync(path.join(ROOT, f === 'app.js' ? 'site' : 'lib', f), 'utf8'), { filename: f }));

// search: '?st=OH&area=duke-ohio&all=1'. change(file, json): alters a data file before the page sees it. now: the clock.
// act: async (page) => {...} after the first draw; page.set(id, value, event) types in a box and fires its event.
// urls and saved: every address the page set and everything it stored.
async function render(search, { change, now, act } = {}) {
  const urls = [], saved = {};
  const els = {};
  const el = (id) => {
    if (els[id]) return els[id];
    const e = { id, value: '', innerHTML: '', textContent: '', hidden: false, checked: true, dataset: {}, open: false, selectedOptions: [{ textContent: 'the state' }], options: [], style: {},
      classList: { toggle() {}, contains: () => false, add() {}, remove() {} }, on: {}, addEventListener(t, f) { (e.on[t] = e.on[t] || []).push(f); }, setAttribute() {}, removeAttribute() {}, appendChild() {}, scrollIntoView() {}, querySelector: () => null, querySelectorAll: () => [], closest: () => null };
    return (els[id] = e);
  };
  const inputs = Array.from({ length: 12 }, (_, i) => ({ value: '', dataset: { i: String(i) } }));
  const document = {
    querySelector: (s) => (/^#[\w-]+$/.test(s) ? el(s.slice(1)) : null), getElementById: el,
    querySelectorAll: (s) => (s === '#months input' ? inputs : []), addEventListener() {}, createElement: () => el('new'), body: el('body'), documentElement: el('html'),
  };
  el('annual').value = '12000';
  let failed = null;
  const fetch = async (u) => {
    const f = path.join(ROOT, u.split('?')[0]);
    const j = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (change) change(path.basename(f), j);
    return { ok: true, status: 200, json: async () => j };
  };
  const RealDate = Date;
  class FixedDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return +new RealDate(now); } }
  const location = { search, pathname: '/', origin: 'https://example.org', hash: '', href: 'https://example.org/' + search };
  const ctx = { document, location, fetch, console, URLSearchParams, URL, setTimeout: (f) => { if (act) setImmediate(f); return 0; }, clearTimeout() {}, history: { pushState(a, b, u) { urls.push(u); }, replaceState(a, b, u) { urls.push(u); } }, localStorage: { getItem: () => null, setItem(k, v) { saved[k] = v; } }, navigator: {}, addEventListener() {} };
  if (now) ctx.Date = FixedDate;
  ctx.window = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  for (const s of scripts) s.runInContext(ctx);
  for (let i = 0; i < 400 && !els.answer?.innerHTML; i++) await new Promise((r) => setImmediate(r));
  for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  if (act) {
    const settle = async () => { for (let i = 0; i < 40; i++) await new Promise((r) => setImmediate(r)); };
    await act({ el, inputs, async set(id, value, event = 'input') { el(id).value = value; for (const f of el(id).on[event] || []) await f({ target: el(id) }); await settle(); } });
  }
  const answer = el('answer').innerHTML;
  if (!answer || /Couldn't load/.test(answer)) failed = answer || 'nothing drawn';
  if (failed) throw new Error(`${search}: ${failed}`);
  return { answer, guide: el('guide').innerHTML, shutoff: el('shutoffHelp').innerHTML, list: el('results').innerHTML, copy: el('copyText').textContent, el, urls, saved, months: inputs.map((i) => +i.value) };
}
module.exports = { render };
