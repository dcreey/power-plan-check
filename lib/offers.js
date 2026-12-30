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

  // A past month's price to compare as a rate: flat, or Ameren's two tiers (first 800 kWh, then the rest).
  // withPea adds that month's Purchased Electricity Adjustment, which is what utility customers actually paid.
  function historyRate(row, withPea) {
    const pea = withPea ? row.pea || 0 : 0;
    if (row.above800 != null) return { tiers: [{ from: 0, to: 800, cents: row.cents + pea }, { from: 800, to: null, cents: row.above800 + pea }] };
    return { cents: row.cents + pea };
  }

  // What the household's usage would have cost over the last n months of history (rows sorted by month,
  // 'YYYY-MM'), on the utility (price to compare plus each month's adjustment) and on a flat offer.
  //   byCal: kWh by calendar month, January first
  function pastCompare(rows, byCal, offer, n) {
    const last = rows.slice(-(n || 12));
    let utility = 0, offerCost = 0, kwh = 0;
    for (const r of last) {
      const k = byCal[+r.month.slice(5, 7) - 1] || 0;
      kwh += k;
      utility += rateCost(historyRate(r, true), k);
      offerCost += (k * offer.cents) / 100 + (offer.monthlyFee || 0);
    }
    return { from: last[0] && last[0].month, to: last.length ? last[last.length - 1].month : null, months: last.length, kwh, utility, offer: offerCost, diff: offerCost - utility };
  }

  // The history rows up to now's calendar month: the utilities post a month's price and adjustment before it starts,
  // and nobody has paid it yet.
  function monthsSoFar(rows, now) {
    const m = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    return rows.filter((r) => r.month <= m);
  }

  // Enforcement actions whose match words appear in a supplier name typed by the user.
  function matchActions(name, enf) {
    const n = ' ' + String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
    if (n.trim().length < 3) return [];
    const hit = (words) => (words || []).some((w) => n.includes(' ' + w + ' '));
    const out = enf.actions.filter((a) => hit(a.match)).map((a) => ({ kind: 'action', a }));
    for (const [label, words] of Object.entries((enf.earlierSettled && enf.earlierSettled.match) || {})) {
      if (hit(words)) out.push({ kind: 'earlier', name: label });
    }
    return out;
  }

  // ---------- Cancellation fees ----------
  // Every list writes them its own way: "150.00", "$20/month remaining", "15 per remaining month", "none", "not listed".
  // Read here, once, into { kind, amount, max }:
  //   none     the list says there is none (an explicit zero or "none")
  //   flat     amount dollars
  //   monthly  amount dollars for each month left on the contract; max: all of them, when the term is known
  //   unknown  missing, or not one of the shapes above. Never shown as none, and never picked as "no fee".
  const UNKNOWN_FEE = { kind: 'unknown', amount: null, max: null };
  function readFee(amount, monthly, termMonths) {
    if (!(amount >= 0)) return UNKNOWN_FEE;
    if (amount === 0) return { kind: 'none', amount: 0, max: 0 };
    if (!monthly) return { kind: 'flat', amount, max: amount };
    return { kind: 'monthly', amount, max: termMonths >= 1 ? Math.round(amount * termMonths * 100) / 100 : null };
  }
  function parseFee(raw, termMonths) {
    const s = String(raw == null ? '' : raw).trim().toLowerCase();
    if (s === 'none') return readFee(0);
    const m = s.match(/^\$?\s*(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return UNKNOWN_FEE;
    const amount = parseFloat(m[1].replace(/,/g, '')), rest = m[2].trim();
    if (!rest) return readFee(amount, false);
    // Only words that say "for each month left" ("remaning" is on the Texas list); anything else isn't guessed at.
    const words = rest.replace(/[/.]/g, ' ').trim().split(/\s+/);
    const monthly = words.some((w) => /^months?$/.test(w)) && words.every((w) => /^(per|for|each|every|months?|rema\w*ing|left)$/.test(w));
    return monthly ? readFee(amount, true, termMonths) : UNKNOWN_FEE;
  }
  // A Texas plan: the fee on its label, which binds, where it differs from the state list's. fee.listed: the list's figure.
  function texasFee(p) {
    const list = parseFee(p.cancelFee, p.termMonths);
    return p.labelCancelFee ? { ...parseFee(p.labelCancelFee, p.termMonths), listed: feeCell(list) } : list;
  }
  // An Ohio offer: the chart's dollar amount, unless it's $0 and the supplier's own note speaks of a fee.
  function ohioFee(x) {
    const note = String(x.cancelDetails || '').replace(/\bno (?:[a-z]+ ){0,3}fees?\b/gi, '');
    if (!x.cancelFee && /\bfees?\b/i.test(note)) return UNKNOWN_FEE;
    return readFee(x.cancelFee == null ? NaN : x.cancelFee, x.cancelFeePerMonthLeft, x.termMonths);
  }
  const feeUsd = (x) => '$' + (x % 1 ? x.toFixed(2) : x.toLocaleString('en-US'));
  // As a phrase. where: what to read when it isn't known ("label", "terms").
  const listed = (f) => (f.listed ? ` (from the plan's label; the state's list says ${f.listed})` : '');
  function feeText(f, where) {
    if (f.kind === 'none') return 'no cancellation fee';
    if (f.kind === 'flat') return `${feeUsd(f.amount)} to cancel${listed(f)}`;
    if (f.kind === 'monthly') return `to cancel: ${feeUsd(f.amount)} for each month left${f.max ? `, up to ${feeUsd(f.max)}` : ''}${listed(f)}`;
    return `cancellation fee not known, check the ${where || 'label'}`;
  }
  // As a table cell.
  function feeCell(f) {
    if (f.kind === 'none') return 'none';
    if (f.kind === 'flat') return feeUsd(f.amount) + listed(f);
    if (f.kind === 'monthly') return `${feeUsd(f.amount)} for each month left${f.max ? ` (up to ${feeUsd(f.max)})` : ''}${listed(f)}`;
    return 'not known';
  }
  // For lib/verdict.js: the most cancelling can cost, and whether that's a ceiling or not known at all.
  const feeForVerdict = (f) => ({ cancelFee: f.max || f.amount || 0, cancelUpTo: f.kind === 'monthly', cancelUnknown: f.kind === 'unknown' });

  // Up to three alternatives to the best option (list[0]), each different from it in a way a shopper cares about.
  // tr(x): { noFee, fee, term, renew, credit }; noFee is true only when the list says there's no cancellation fee.
  function pickAlts(list, tr) {
    if (!list.length) return [];
    const b = tr(list[0]), out = [], used = new Set([0]);
    const take = (pred, why) => {
      if (out.length >= 3) return;
      const i = list.findIndex((x, j) => j < 60 && !used.has(j) && pred(tr(x)));
      if (i > 0) { used.add(i); out.push({ x: list[i], why: typeof why === 'function' ? why(tr(list[i])) : why }); }
    };
    if (!b.noFee) take((t) => t.noFee === true, 'No cancellation fee');
    if (b.fee > 0) take((t) => !t.fee, 'No monthly fee');
    if (b.term && b.term < 24) take((t) => t.term >= 24, (t) => `Price fixed for ${t.term} months`);
    else if (b.term >= 24) take((t) => t.term >= 12 && t.term < b.term, (t) => `Shorter commitment: ${t.term} months`);
    if (b.renew < 100) take((t) => t.renew >= 100, '100% renewable');
    if (b.credit) take((t) => !t.credit, 'Simple pricing: no bill credit to miss');
    for (let j = 1; out.length < 3 && j < list.length; j++) if (!used.has(j)) { used.add(j); out.push({ x: list[j], why: 'Next cheapest' }); }
    return out;
  }

  // ---------- How old a list is ----------
  // updated: 'YYYY-MM-DD', the day the list was downloaded. The weekly job (.github/workflows/update.yml) downloads every
  // state's list each Monday, so over 7 days old gets a warning. where: what to check the price on before signing up.
  const LIST_DAYS = { TX: 7, OH: 7, MA: 7, DC: 7, RI: 7 };
  function listAge(updated, now, st = 'TX') {
    const tx = st === 'TX', where = tx ? 'on the facts label' : 'with the supplier', what = tx ? 'plans' : 'offers';
    const d = new Date(updated + 'T12:00:00');
    if (!updated || isNaN(d)) return { days: null, old: true, text: 'Not checked yet: we don\'t know when this list was downloaded.', warning: `Prices may have changed: check the price ${where} before you sign up.` };
    const days = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12) - d) / 864e5));
    const old = days > LIST_DAYS[st];
    return {
      days, old,
      text: `Updated ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} (${days === 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago'}).`,
      warning: old ? `This list is ${days} days old. Some of these ${what} may be gone or cost more now: check the price ${where} before you sign up.` : '',
    };
  }

  return { parseFee, texasFee, ohioFee, feeText, feeCell, feeForVerdict, pickAlts, listAge, monthCost, knownMonths, compare, rateCost, historyRate, monthsSoFar, pastCompare, matchActions };
});
