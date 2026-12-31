// Offer pricing, cancellation fee parsing, alternatives, and list freshness.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCOffers = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const rateCost = (rate, kwh) => (rate.tiers ? rate.tiers.reduce((s, t) => s + Math.max(0, Math.min(kwh, t.to == null ? Infinity : t.to) - (t.from || 0)) * t.cents, 0) : kwh * rate.cents) / 100;
  const monthCost = (o, kwh) => (o.flat ? o.flat.amount + (Math.max(0, kwh - o.flat.upTo) * o.cents) / 100 : (kwh * o.cents) / 100 + (o.monthlyFee || 0));

  function knownMonths(o) {
    const term = o.termMonths >= 1 ? o.termMonths : 1;
    return o.rateType === 'variable' ? Math.min(12, o.introMonths || 1) : Math.min(12, o.introMonths && o.introMonths < term ? o.introMonths : term);
  }

  function compare(o, months, ptc, latest) {
    if (!(o.cents > 0) && !o.flat) return null;
    const n = knownMonths(o);
    let kwh = 0, cost = 0, ptcCost = 0, posted = 0;
    for (let i = 0; i < n; i++) {
      const k = months[i] || 0, r = ptc[i] || latest;
      kwh += k; cost += monthCost(o, k);
      if (r) ptcCost += rateCost(r, k);
      if (ptc[i]) posted++;
    }
    if (kwh <= 0) return null;
    const cents = (cost * 100) / kwh;
    const ptcCents = ptc.slice(0, n).some(Boolean) || latest ? (ptcCost * 100) / kwh : null;
    return { months: n, kwh, cost, cents, ptcCents, allPosted: posted === n, diff: posted === n ? cost - ptcCost : null, above: ptcCents != null && cents > ptcCents + 1e-9, changesAfter: n < 12 ? n : null };
  }

  function historyRate(row, withPea) {
    const pea = withPea ? row.pea || 0 : 0;
    return row.above800 != null ? { tiers: [{ from: 0, to: 800, cents: row.cents + pea }, { from: 800, to: null, cents: row.above800 + pea }] } : { cents: row.cents + pea };
  }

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

  const monthsSoFar = (rows, now) => { const m = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`; return rows.filter((r) => r.month <= m); };

  function matchActions(name, enf) {
    const n = ' ' + String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
    if (n.trim().length < 3) return [];
    const hit = (words) => (words || []).some((w) => n.includes(' ' + w + ' '));
    const out = enf.actions.filter((a) => hit(a.match)).map((a) => ({ kind: 'action', a }));
    for (const [label, words] of Object.entries((enf.earlierSettled && enf.earlierSettled.match) || {})) if (hit(words)) out.push({ kind: 'earlier', name: label });
    return out;
  }

  const UNKNOWN_FEE = { kind: 'unknown', amount: null, max: null };
  function readFee(amount, monthly, termMonths) {
    if (!(amount >= 0)) return UNKNOWN_FEE;
    if (amount === 0) return { kind: 'none', amount: 0, max: 0 };
    return monthly ? { kind: 'monthly', amount, max: termMonths >= 1 ? Math.round(amount * termMonths * 100) / 100 : null } : { kind: 'flat', amount, max: amount };
  }
  function parseFee(raw, termMonths) {
    const s = String(raw == null ? '' : raw).trim().toLowerCase();
    if (s === 'none') return readFee(0);
    const m = s.match(/^\$?\s*(\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!m) return UNKNOWN_FEE;
    const amount = parseFloat(m[1].replace(/,/g, '')), rest = m[2].trim();
    if (!rest) return readFee(amount, false);
    // Match "remaning" typo seen on Texas Power to Choose; unknown phrasing stays unknown.
    const words = rest.replace(/[/.]/g, ' ').trim().split(/\s+/);
    const monthly = words.some((w) => /^months?$/.test(w)) && words.every((w) => /^(per|for|each|every|months?|rema\w*ing|left)$/.test(w));
    return monthly ? readFee(amount, true, termMonths) : UNKNOWN_FEE;
  }
  function texasFee(p) {
    const list = parseFee(p.cancelFee, p.termMonths);
    return p.labelCancelFee ? { ...parseFee(p.labelCancelFee, p.termMonths), listed: feeCell(list) } : list;
  }
  function ohioFee(x) {
    const note = String(x.cancelDetails || '').replace(/\bno (?:[a-z]+ ){0,3}fees?\b/gi, '');
    if (!x.cancelFee && /\bfees?\b/i.test(note)) return UNKNOWN_FEE;
    return readFee(x.cancelFee == null ? NaN : x.cancelFee, x.cancelFeePerMonthLeft, x.termMonths);
  }
  const feeUsd = (x) => '$' + (x % 1 ? x.toFixed(2) : x.toLocaleString('en-US'));
  const listed = (f) => (f.listed ? ` (from the plan's label; the state's list says ${f.listed})` : '');
  const feeText = (f, where) => (f.kind === 'none' ? 'no cancellation fee' : f.kind === 'flat' ? `${feeUsd(f.amount)} to cancel${listed(f)}` : f.kind === 'monthly' ? `to cancel: ${feeUsd(f.amount)} for each month left${f.max ? `, up to ${feeUsd(f.max)}` : ''}${listed(f)}` : `cancellation fee not known, check the ${where || 'label'}`);
  const feeCell = (f) => (f.kind === 'none' ? 'none' : f.kind === 'flat' ? feeUsd(f.amount) + listed(f) : f.kind === 'monthly' ? `${feeUsd(f.amount)} for each month left${f.max ? ` (up to ${feeUsd(f.max)})` : ''}${listed(f)}` : 'not known');
  const feeForVerdict = (f) => ({ cancelFee: f.max || f.amount || 0, cancelUpTo: f.kind === 'monthly', cancelUnknown: f.kind === 'unknown' });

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

  function listAge(updated, now, st = 'TX') {
    const tx = st === 'TX', where = tx ? 'on the facts label' : 'with the supplier', what = tx ? 'plans' : 'offers';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(updated || '');
    const d = m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : null;
    if (!d || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]) return { days: null, old: true, text: 'Not checked yet: we don\'t know when this list was downloaded.', warning: `Prices may have changed: check the price ${where} before you sign up.` };
    const days = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12) - d) / 864e5));
    const old = days > 7;
    return {
      days, old,
      text: `Updated ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} (${days === 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago'}).`,
      warning: old ? `This list is ${days} days old. Some of these ${what} may be gone or cost more now: check the price ${where} before you sign up.` : '',
    };
  }

  return { parseFee, texasFee, ohioFee, feeText, feeCell, feeForVerdict, pickAlts, listAge, monthCost, knownMonths, compare, rateCost, historyRate, monthsSoFar, pastCompare, matchActions };
});
