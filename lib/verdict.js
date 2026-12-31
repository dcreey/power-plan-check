// "Should I switch?" verdicts (switch | stay | only-if | other).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCVerdict = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const usd = (x) => '$' + Math.round(Math.abs(x)).toLocaleString('en-US');
  const costs = (o) => (o.cancelUpTo ? 'can cost up to' : 'costs');
  const feeUnknown = (where) => `Its cancellation fee isn't known: check the ${where} before you sign up.`;
  const BAR_YEAR = 50, BAR_SHARE = 0.05;

  const bar = (stayCost, months) => Math.max(BAR_YEAR * (months || 12) / 12, BAR_SHARE * (stayCost || 0));
  function checkBy(start, termMonths) {
    if (!start || !(termMonths >= 1)) return null;
    const d = new Date(start.getFullYear(), start.getMonth() + termMonths - 1, 1);
    return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }
  const monthSaving = (kwh, offerCents, fee, ptcCents) => (kwh * (ptcCents - offerCents)) / 100 - (fee || 0);
  const breakEven = (fee, offerCents, ptcCents) => (fee > 0 && ptcCents > offerCents ? (fee * 100) / (ptcCents - offerCents) : null);

  function verdict(o) {
    const reasons = [];
    let kind, headline, check = null;
    if (!o.offer) {
      kind = 'stay'; headline = `Stay on ${o.stay}`;
      reasons.push(o.noOffer || 'No offer is selected. Enter one to check it against the standard price.');
    } else {
      const save = o.stayCost - o.offerCost, min = bar(o.stayCost, o.months), per = `over the ${o.months} month${o.months === 1 ? '' : 's'}`;
      const catches = [];
      if (save <= 0) {
        kind = 'stay'; headline = `Stay on ${o.stay}`;
        reasons.push(`${cap(o.offer)} would cost about ${usd(save)} more ${per} at your usage.`);
      } else if (save < min) {
        kind = 'stay'; headline = `Stay on ${o.stay}`;
        reasons.push(`${cap(o.offer)} saves only about ${usd(save)} ${per}, under the ${usd(min)} worth switching for ($50 a year or 5% of the cost, whichever is larger).`);
      } else {
        reasons.push(`${cap(o.offer)} saves about ${usd(save)} ${per} at your usage (${usd(o.offerCost)} vs ${usd(o.stayCost)}).`);
        if (o.cancelFee > save) catches.push(`you keep it the whole term: cancelling ${costs(o)} ${usd(o.cancelFee)}, more than the ${usd(save)} it saves`);
        else if (o.cancelFee > 0) reasons.push(`Cancelling ${costs(o)} ${usd(o.cancelFee)}, less than the savings.`);
        if (o.cancelUnknown) reasons.push(feeUnknown('terms'));
        catches.push(...(o.catches || []));
        if (o.history && o.history.offerCents > o.history.low) catches.push(`the standard price stays above ${o.history.offerCents.toFixed(2)}¢: over ${o.history.period} it went as low as ${o.history.low.toFixed(2)}¢`);
        if (catches.length) { kind = 'only-if'; headline = `Only if ${catches[0]}`; for (const c of catches.slice(1)) reasons.push(`Also only if ${c}.`); }
        else { kind = 'switch'; headline = `Switch to ${o.offer}: about ${usd(save)} less ${per}`; }
      }
      if (o.history && !(kind === 'only-if' && o.history.offerCents > o.history.low)) {
        const h = o.history;
        reasons.push(`Over ${h.period} the standard price ranged ${h.low.toFixed(2)}¢ to ${h.high.toFixed(2)}¢; ${h.offerCents <= h.low ? 'this offer would have saved even at the low' : `at the low this offer (${h.offerCents.toFixed(2)}¢) would have cost more`}.`);
      }
      const be = breakEven(o.fee, o.offerCents, o.ptcCents);
      if (be) reasons.push(`Because of its $${(+o.fee).toFixed(o.fee % 1 ? 2 : 0)} monthly fee, it saves only in months above about ${Math.round(be / 10) * 10} kWh (the break-even).`);
      if (o.variable) reasons.push('Its price is variable: it can change any month.');
      if (o.onContract) reasons.push('Already on this contract? Check its end date (on the contract or your bill): many fixed contracts, 36-month ones included, roll to a variable price when they end.');
      check = checkBy(o.start, o.termMonths);
      if (check && kind !== 'stay') reasons.push(`Check by ${check}: the price ends after ${o.termMonths} months${o.rollsTo ? ` and ${o.rollsTo}` : ''}.`);
    }
    if (o.resets) reasons.push(o.resets);
    if (o.aggregation) reasons.push(o.aggregation);
    return { kind, headline, reasons, checkBy: check };
  }

  function texas(o) {
    const { sel, best, fallback: fb } = o, reasons = [], min = bar(best.total, 12), over = sel.total - best.total;
    let kind, headline;
    if (sel.name !== best.name && over >= min) {
      kind = 'other'; headline = `Pick ${best.name} instead: about ${usd(over)} less a year`;
      reasons.push(`${sel.name} costs about ${usd(sel.total)} a year at your usage; ${best.name} about ${usd(best.total)}.`);
    } else {
      const catches = [...(sel.catches || [])], vsFb = fb ? fb.total - sel.total : null;
      if (vsFb != null && vsFb < 0 && -vsFb >= min) catches.push(`you want the price fixed: the cheapest month-to-month plan (${fb.name}) costs about ${usd(-vsFb)} a year less now, but its price can change any month`);
      if (vsFb != null && sel.cancelFee > vsFb && vsFb > 0) catches.push(`you keep it the whole term: cancelling ${costs(sel)} ${usd(sel.cancelFee)}, more than the ${usd(vsFb)} a year it saves over month to month`);
      reasons.push(sel.name !== best.name ? `${best.name} is about ${usd(over)} a year cheaper, under the ${usd(min)} worth choosing for.` : `It's the cheapest plan for your usage: about ${usd(sel.total)} a year, delivery included.`);
      if (fb && fb.name !== sel.name) {
        if (vsFb > 0) reasons.push(`About ${usd(vsFb)} a year less than the cheapest month-to-month plan (${fb.name}, ${usd(fb.total)}).`);
        else if (-vsFb < min) reasons.push(`The cheapest month-to-month plan (${fb.name}) costs about ${usd(-vsFb)} a year less, under the ${usd(min)} worth giving up a fixed price for.`);
      }
      if (catches.length) { kind = 'only-if'; headline = `Only if ${catches[0]}`; for (const c of catches.slice(1)) reasons.push(`Also only if ${c}.`); }
      else { kind = 'switch'; headline = `Choose ${sel.name}${vsFb > 0 ? `: about ${usd(vsFb)} a year less than month to month` : ''}`; }
    }
    if (sel.cancelUnknown) reasons.push(feeUnknown('facts label'));
    const check = checkBy(o.start, sel.termMonths);
    if (check) reasons.push(`Check by ${check}: the contract ends after ${sel.termMonths} months and moves to a month-to-month price, usually higher.`);
    return { kind, headline, reasons, checkBy: check };
  }

  const offerId = (supplier, cents, term) => `${String(supplier || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}-${cents}-${String(term == null ? '' : term).replace(/\D+/g, '') || 0}`;

  return { bar, checkBy, verdict, texas, offerId, monthSaving, breakEven, BAR_YEAR, BAR_SHARE };
});
