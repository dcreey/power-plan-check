// Query-string round-trip for non-personal view choices (usage never enters URLs).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCUrl = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const PICK = new Set(['TX', 'MA', 'OH', 'DC', 'RI']), NO_CALC = new Set(['TX', 'MA', 'DC', 'RI']);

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
      if (PICK.has(view.st) && view.pick) q.set('pick', view.pick);
      if (!NO_CALC.has(view.st)) {
        if (view.offerC) q.set('offer', view.offerC);
        if (view.offerF) q.set('fee', view.offerF);
        if (view.st === 'IL' && view.offerS) q.set('supplier', view.offerS);
      }
    }
    return '?' + q.toString();
  }

  return { decode, encode };
});
