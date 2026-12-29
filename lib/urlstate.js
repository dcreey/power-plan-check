// The page's choices in its address (lab rule: choices in the query, never usage). Shared by the website and the
// tests, so a link round-trips: decode(encode(view)) gives the same view. No dependencies.
//   view: { st, area, opts, all, q, offerC, offerF, offerS, pick }
//   cfg:  { states: {TX: ..}, questions: {best: ..}, defaults: {short: false, ..}, none: 'none' }
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCUrl = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function decode(q, view, cfg) {
    const st = q.get('st');
    if (st && cfg.states[st]) view.st = st;
    view.area = q.get('area') || null;
    view.opts = view.opts || {};
    for (const k of Object.keys(cfg.defaults)) view.opts[k] = q.has(k) ? q.get(k) === '1' : cfg.defaults[k];
    view.all = q.get('all') === '1';
    view.q = cfg.questions[q.get('q')] ? q.get('q') : 'best';
    view.offerC = q.get('offer') || '';
    view.offerF = q.get('fee') || '';
    view.offerS = (q.get('supplier') || '').slice(0, 80);
    view.pick = (q.get('pick') || '').slice(0, 80);
    return view;
  }

  function encode(view, cfg) {
    const q = new URLSearchParams();
    q.set('st', view.st);
    if (view.area) q.set('area', view.area);
    if (view.st === 'TX') {
      for (const k of Object.keys(cfg.defaults)) if (view.opts[k] !== cfg.defaults[k]) q.set(k, view.opts[k] ? '1' : '0');
      if (view.all) q.set('all', '1');
    }
    if (view.q !== 'best') q.set('q', view.q);
    if (view.area !== cfg.none) {
      if ((view.st === 'TX' || view.st === 'MA' || view.st === 'OH' || view.st === 'DC' || view.st === 'RI') && view.pick) q.set('pick', view.pick);
      if (view.st !== 'TX' && view.st !== 'MA' && view.st !== 'DC' && view.st !== 'RI') {
        if (view.offerC) q.set('offer', view.offerC);
        if (view.offerF) q.set('fee', view.offerF);
        if (view.st === 'IL' && view.offerS) q.set('supplier', view.offerS);
      }
    }
    return '?' + q.toString();
  }

  return { decode, encode };
});
