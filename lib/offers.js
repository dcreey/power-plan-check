// Prices a supplier offer (Ohio's Apples to Apples charts) against a household's months of usage and the
// utility's price to compare. Shared by the website and the tests. No dependencies.
//
// An offer: { cents, rateType: 'fixed'|'variable', termMonths, introMonths, monthlyFee, flat: { amount, upTo } }.
// A price to compare: { cents } or { tiers: [{ from, to, cents }] } (cents per kWh, supply only).
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCOffers = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function rateCost(rate, kwh) {
    if (rate.tiers) {
      let s = 0;
      for (const t of rate.tiers) s += Math.max(0, Math.min(kwh, t.to == null ? Infinity : t.to) - (t.from || 0)) * t.cents;
      return s / 100;
    }
    return (kwh * rate.cents) / 100;
  }

  // Supply cost of one month on the offer, in dollars.
  function monthCost(o, kwh) {
    if (o.flat) return o.flat.amount + (Math.max(0, kwh - o.flat.upTo) * o.cents) / 100;
    return (kwh * o.cents) / 100 + (o.monthlyFee || 0);
  }

  // How many months, from the start, the listed price is known to last (at most 12). A variable price is known for
  // its introductory months, or only the first month; a fixed price for its term (month to month counts as one).
  function knownMonths(o) {
    const term = o.termMonths >= 1 ? o.termMonths : 1;
    if (o.rateType === 'variable') return Math.min(12, o.introMonths || 1);
    return Math.min(12, o.introMonths && o.introMonths < term ? o.introMonths : term);
  }

  // Compares an offer with the price to compare over the months its price is known.
  //   months: kWh per month, from the first month on the offer
  //   ptc:    the posted price to compare for each of those months, or null where none is posted yet
  //   latest: the latest posted price to compare, used for months with none posted
  // Returns the effective price per kWh of each (fees included), and a dollar difference only when every month
  // compared has a posted price to compare.
  function compare(o, months, ptc, latest) {
    if (!o.cents && !o.flat) return null;
    const n = knownMonths(o);
    let kwh = 0, cost = 0, ptcCost = 0, posted = 0;
    for (let i = 0; i < n; i++) {
      const k = months[i] || 0;
      const r = ptc[i] || latest;
      kwh += k;
      cost += monthCost(o, k);
      if (r) ptcCost += rateCost(r, k);
      if (ptc[i]) posted++;
    }
    if (kwh <= 0) return null;
    const cents = (cost * 100) / kwh;
    const ptcCents = ptc.slice(0, n).some(Boolean) || latest ? (ptcCost * 100) / kwh : null;
    return {
      months: n,
      kwh,
      cost,
      cents,
      ptcCents,
      allPosted: posted === n,
      diff: posted === n ? cost - ptcCost : null,
      above: ptcCents != null && cents > ptcCents + 1e-9,
      changesAfter: n < 12 ? n : null,
    };
  }

  return { monthCost, knownMonths, compare, rateCost };
});
