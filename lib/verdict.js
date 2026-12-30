// "Should I switch?": a verdict for the offer a person selected, worked out from their usage. Shared by the
// website and the tests. No dependencies. DECISIONS 44.
//
// A verdict: { kind: 'switch' | 'stay' | 'only-if' | 'other', headline, reasons: [string], checkBy: string|null }.
//   switch   the offer saves at least the bar over the months compared, with no catch
//   stay     it doesn't (or no offer is selected): stay on the standard price
//   only-if  it saves, but only under a condition, named in the headline
//   other    Texas: another plan is cheaper by more than the bar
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

  // The least a switch should save to be worth the trouble (paperwork, a contract to watch, a renewal to catch):
  // $50 a year (prorated to the months compared) or 5% of what staying costs over them, whichever is larger.
  function bar(stayCost, months) {
    return Math.max(BAR_YEAR * (months || 12) / 12, BAR_SHARE * (stayCost || 0));
  }

  // "Check by" month for a price that ends after termMonths: one month before it ends. start: the first month on it.
  function checkBy(start, termMonths) {
    if (!start || !(termMonths >= 1)) return null;
    const d = new Date(start.getFullYear(), start.getMonth() + termMonths - 1, 1);
    return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  }

  // A month's supply saving of an offer (cents per kWh + a monthly fee) against a flat price to compare, in dollars.
  function monthSaving(kwh, offerCents, fee, ptcCents) { return (kwh * (ptcCents - offerCents)) / 100 - (fee || 0); }
  // The monthly use (kWh) above which an offer with a monthly fee beats the price to compare; null if it never does.
  function breakEven(fee, offerCents, ptcCents) { return fee > 0 && ptcCents > offerCents ? (fee * 100) / (ptcCents - offerCents) : null; }

  // Outside Texas. o:
  //   offer       name of the selected offer ("APG&E, 11.28¢ fixed for 36 months"), or null when none is selected
  //   stay        what staying means ("Ohio Edison's standard price")
  //   offerCost, stayCost, months   supply dollars over the months compared (fees included), and how many
  //   cancelFee   dollars, or 0/null; cancelUpTo: that's the most it can be; cancelUnknown: the list doesn't say
  //   termMonths, variable, rollsTo  how long the price lasts; variable: it can change monthly; rollsTo: what follows
  //   start       Date of the first month on the offer (for the check-by line)
  //   catches     usage traps that the person must avoid, as "Only if ..." clauses ("your use stays above 1,000 kWh")
  //   history     { low, high, period, offerCents } cents per kWh: the standard price's range over the past year
  //   resets      how often the standard price changes (a sentence)
  //   aggregation a note about town programs, or ''
  //   fee, offerCents, ptcCents   a monthly fee and the two prices per kWh, for the break-even line
  //   onContract  true from the offer check: the person may already be on this offer
  function verdict(o) {
    const reasons = [];
    let kind, headline, check = null;
    if (!o.offer) {
      kind = 'stay';
      headline = `Stay on ${o.stay}`;
      reasons.push(o.noOffer || 'No offer is selected. Enter one to check it against the standard price.');
    } else {
      const save = o.stayCost - o.offerCost, min = bar(o.stayCost, o.months), per = `over the ${o.months} month${o.months === 1 ? '' : 's'}`;
      const catches = [];
      if (save <= 0) {
        kind = 'stay';
        headline = `Stay on ${o.stay}`;
        reasons.push(`${cap(o.offer)} would cost about ${usd(save)} more ${per} at your usage.`);
      } else if (save < min) {
        kind = 'stay';
        headline = `Stay on ${o.stay}`;
        reasons.push(`${cap(o.offer)} saves only about ${usd(save)} ${per}, under the ${usd(min)} worth switching for ($50 a year or 5% of the cost, whichever is larger).`);
      } else {
        reasons.push(`${cap(o.offer)} saves about ${usd(save)} ${per} at your usage (${usd(o.offerCost)} vs ${usd(o.stayCost)}).`);
        if (o.cancelFee > save) catches.push(`you keep it the whole term: cancelling ${costs(o)} ${usd(o.cancelFee)}, more than the ${usd(save)} it saves`);
        else if (o.cancelFee > 0) reasons.push(`Cancelling ${costs(o)} ${usd(o.cancelFee)}, less than the savings.`);
        if (o.cancelUnknown) reasons.push(feeUnknown('terms'));
        for (const c of o.catches || []) catches.push(c);
        if (o.history && o.history.offerCents > o.history.low) catches.push(`the standard price stays above ${o.history.offerCents.toFixed(2)}¢: over ${o.history.period} it went as low as ${o.history.low.toFixed(2)}¢`);
        if (catches.length) {
          kind = 'only-if';
          headline = `Only if ${catches[0]}`;
          for (const c of catches.slice(1)) reasons.push(`Also only if ${c}.`);
        } else {
          kind = 'switch';
          headline = `Switch to ${o.offer}: about ${usd(save)} less ${per}`;
        }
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

  // Texas: no standard price. Compares the selected plan with the best plan for the usage and with the cheapest
  // month-to-month plan (what's left with no contract). Each { name, total (a year), cancelFee, cancelUpTo, cancelUnknown,
  // termMonths, catches }.
  function texas(o) {
    const sel = o.sel, best = o.best, fb = o.fallback, reasons = [];
    const min = bar(best.total, 12);
    let kind, headline;
    const over = sel.total - best.total;
    if (sel.name !== best.name && over >= min) {
      kind = 'other';
      headline = `Pick ${best.name} instead: about ${usd(over)} less a year`;
      reasons.push(`${sel.name} costs about ${usd(sel.total)} a year at your usage; ${best.name} about ${usd(best.total)}.`);
    } else {
      const catches = [...(sel.catches || [])];
      const vsFb = fb ? fb.total - sel.total : null;
      if (vsFb != null && vsFb < 0 && -vsFb >= min) catches.push(`you want the price fixed: the cheapest month-to-month plan (${fb.name}) costs about ${usd(-vsFb)} a year less now, but its price can change any month`);
      if (vsFb != null && sel.cancelFee > vsFb && vsFb > 0) catches.push(`you keep it the whole term: cancelling ${costs(sel)} ${usd(sel.cancelFee)}, more than the ${usd(vsFb)} a year it saves over month to month`);
      if (sel.name !== best.name) reasons.push(`${best.name} is about ${usd(over)} a year cheaper, under the ${usd(min)} worth choosing for.`);
      else reasons.push(`It's the cheapest plan for your usage: about ${usd(sel.total)} a year, delivery included.`);
      if (fb && fb.name !== sel.name) if (vsFb > 0) reasons.push(`About ${usd(vsFb)} a year less than the cheapest month-to-month plan (${fb.name}, ${usd(fb.total)}).`); else if (-vsFb < min) reasons.push(`The cheapest month-to-month plan (${fb.name}) costs about ${usd(-vsFb)} a year less, under the ${usd(min)} worth giving up a fixed price for.`);
      if (catches.length) { kind = 'only-if'; headline = `Only if ${catches[0]}`; for (const c of catches.slice(1)) reasons.push(`Also only if ${c}.`); }
      else { kind = 'switch'; headline = `Choose ${sel.name}${vsFb > 0 ? `: about ${usd(vsFb)} a year less than month to month` : ''}`; }
    }
    if (sel.cancelUnknown) reasons.push(feeUnknown('facts label'));
    const check = checkBy(o.start, sel.termMonths);
    if (check) reasons.push(`Check by ${check}: the contract ends after ${sel.termMonths} months and moves to a month-to-month price, usually higher.`);
    return { kind, headline, reasons, checkBy: check };
  }

  // A stable id for an offer from its own terms (MA and OH lists have none): supplier, price, term.
  function offerId(supplier, cents, term) {
    return `${String(supplier || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}-${cents}-${String(term == null ? '' : term).replace(/\D+/g, '') || 0}`;
  }

  return { bar, checkBy, verdict, texas, offerId, monthSaving, breakEven, BAR_YEAR, BAR_SHARE };
});
