// Cost math shared by the data build and browser.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCCost = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const tierCents = (tiers, kwh) => (tiers || []).reduce((s, t) => s + Math.max(0, Math.min(kwh, t.to == null ? Infinity : t.to) - (t.from || 0)) * t.cents, 0);
  const energyCents = (plan, kwh) => (plan.tou?.shares?.length ? plan.tou.shares.reduce((s, x) => s + x.share * kwh * x.cents, 0) : tierCents(plan.energy, kwh));

  function monthCost(plan, kwh, tdu) {
    const d = plan.tduIncluded ? { monthly: 0, perKwh: 0 } : tdu || plan.tdu || { monthly: 0, perKwh: 0 };
    let c = (plan.base || 0) + energyCents(plan, kwh) / 100 + (d.monthly || 0) + (kwh * (d.perKwh || 0)) / 100;
    for (const cr of plan.credits || []) if (kwh >= (cr.min || 0) && (cr.max == null || kwh <= cr.max)) c -= cr.amount;
    for (const cr of plan.perKwhCredits || []) if (kwh >= (cr.min || 0) && (cr.max == null || kwh <= cr.max)) c -= (kwh * cr.cents) / 100;
    for (const f of plan.fees || []) if (kwh < f.below) c += f.amount;
    return c;
  }

  const averageCents = (plan, kwh, tdu) => (monthCost(plan, kwh, tdu) * 100) / kwh;
  function yearCost(plan, months, tdu) {
    const per = months.map((k) => monthCost(plan, k, tdu));
    return { total: per.reduce((a, b) => a + b, 0), months: per };
  }
  const supplyCost = (rate, kwh) => (rate.tiers ? tierCents(rate.tiers, kwh) : kwh * rate.cents) / 100;

  // Rounded monthly load shares (Jan..Dec, sum = 1): ERCOT residential vs northern climate.
  const PROFILES = {
    texas: [0.075, 0.066, 0.065, 0.065, 0.078, 0.098, 0.113, 0.118, 0.1, 0.078, 0.066, 0.078],
    north: [0.092, 0.083, 0.08, 0.07, 0.07, 0.081, 0.098, 0.1, 0.083, 0.071, 0.077, 0.095],
  };
  const profileMonths = (annualKwh, profile) => (PROFILES[profile] || PROFILES.texas).map((s) => Math.round(annualKwh * s));

  function yearFromBill(dollars, cents, month, profile) {
    if (!(dollars > 0) || !(cents > 0)) return null;
    const monthKwh = (dollars * 100) / cents;
    const share = month == null ? 1 / 12 : (PROFILES[profile] || PROFILES.texas)[month];
    if (!(share > 0)) return null;
    return { monthKwh: Math.round(monthKwh), year: Math.round(monthKwh / share / 100) * 100 };
  }

  const deliveryCost = (tdu, months) => months.reduce((a, k) => a + tdu.monthly + (k * tdu.perKwh) / 100, 0);

  function billSplit(allInCents, supplyCents, kwh) {
    if (!(allInCents > 0) || !(supplyCents > 0) || supplyCents >= allInCents) return null;
    const otherCents = allInCents - supplyCents;
    return { otherCents, share: otherCents / allInCents, supply: (kwh * supplyCents) / 100, other: (kwh * otherCents) / 100 };
  }

  function tieredCents(tax, kwh) {
    if (!tax.tiers) return kwh * tax.cents;
    let left = kwh, lo = 0, total = 0;
    for (const t of tax.tiers) {
      const hi = t.upTo == null ? Infinity : t.upTo;
      const n = Math.max(0, Math.min(left, hi - lo));
      total += n * t.cents; left -= n; lo = hi;
      if (left <= 0) break;
    }
    return total;
  }

  function monthBill(co, kwh, taxes, opts) {
    const o = opts || {};
    const on = (x) => !x.months || o.month == null || x.months.includes(o.month);
    const sum = (xs, f) => (xs || []).filter(on).reduce((a, x) => a + f(x), 0);
    const fixed = sum(co.fixed, (x) => x.dollars);
    const energy = sum(co.perKwh, (x) => tieredCents(x, kwh) / 100);
    const base = sum((co.fixed || []).filter((x) => x.base), (x) => x.dollars) + sum((co.perKwh || []).filter((x) => x.base), (x) => tieredCents(x, kwh) / 100);
    const pctBase = sum((co.pct || []).filter((x) => x.of === 'base'), (x) => (base * x.pct) / 100);
    const pctAll = sum((co.pct || []).filter((x) => x.of === 'all'), (x) => ((fixed + energy + pctBase) * x.pct) / 100);
    const delivery = fixed + energy + pctBase + pctAll;
    const kwhTax = sum((taxes || []).filter((t) => t.pct == null), (t) => tieredCents(t, kwh) / 100);
    const billed = delivery + kwhTax + (o.supply || 0);
    const pctTax = sum((taxes || []).filter((t) => t.pct != null), (t) => (billed * t.pct / 100) * (t.aboveKwh ? Math.max(0, kwh - t.aboveKwh) / Math.max(1, kwh) : 1));
    return { delivery, taxes: kwhTax + pctTax, fixed, energy, pct: pctBase + pctAll };
  }

  return { monthCost, averageCents, yearCost, supplyCost, deliveryCost, billSplit, monthBill, energyCents, PROFILES, profileMonths, yearFromBill };
});
