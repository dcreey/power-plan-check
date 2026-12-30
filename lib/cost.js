// Cost math shared by the data build (Node) and the website (browser). No dependencies.
//
// A plan's terms (all money in dollars, all energy prices in cents per kWh):
//   base       REP's fixed charge per billing cycle, $
//   energy     [{ from, to, cents }]: tiers by kWh in the cycle (to: null = no upper limit). One tier = flat rate.
//   tou        optional { shares: [{ share, cents }] }: time-of-use; priced at the shares the EFL assumes
//   credits    [{ amount, min, max }]: bill credit of $amount when min <= kWh <= max (max null = no limit)
//   fees       [{ amount, below }]: fee of $amount when kWh < below (minimum-usage fees)
//   perKwhCredits [{ cents, min, max }]: per-kWh credit for every kWh in the cycle when min <= kWh <= max
//   tdu        { monthly, perKwh }: delivery charges, $ per cycle and cents per kWh
//   tduIncluded true when the plan's own charges include delivery (no delivery charges are added)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCCost = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function energyCents(plan, kwh) {
    if (plan.tou && plan.tou.shares && plan.tou.shares.length) {
      return plan.tou.shares.reduce((s, x) => s + x.share * kwh * x.cents, 0);
    }
    let total = 0;
    for (const t of plan.energy || []) {
      const lo = t.from || 0;
      const hi = t.to == null ? Infinity : t.to;
      const inTier = Math.max(0, Math.min(kwh, hi) - lo);
      total += inTier * t.cents;
    }
    return total;
  }

  // One billing cycle's cost in dollars, before taxes. tdu overrides the plan's own delivery charges.
  function monthCost(plan, kwh, tdu) {
    // tduIncluded: the plan's own charges already include delivery (the EFL says so and lists none).
    const d = plan.tduIncluded ? { monthly: 0, perKwh: 0 } : tdu || plan.tdu || { monthly: 0, perKwh: 0 };
    let c = (plan.base || 0) + energyCents(plan, kwh) / 100 + (d.monthly || 0) + (kwh * (d.perKwh || 0)) / 100;
    for (const cr of plan.credits || []) if (kwh >= (cr.min || 0) && (cr.max == null || kwh <= cr.max)) c -= cr.amount;
    for (const cr of plan.perKwhCredits || []) if (kwh >= (cr.min || 0) && (cr.max == null || kwh <= cr.max)) c -= (kwh * cr.cents) / 100;
    for (const f of plan.fees || []) if (kwh < f.below) c += f.amount;
    return c;
  }

  // Average price in cents per kWh at a usage level, as an EFL states it.
  function averageCents(plan, kwh, tdu) {
    return (monthCost(plan, kwh, tdu) * 100) / kwh;
  }

  // A year (or any list of months) of usage → total and per-month costs.
  function yearCost(plan, months, tdu) {
    const per = months.map((k) => monthCost(plan, k, tdu));
    return { total: per.reduce((a, b) => a + b, 0), months: per };
  }

  // The default-rate ("price to compare") cost for supply only, from a table row: tiers in cents, optional.
  function supplyCost(rate, kwh) {
    if (rate.tiers) {
      let s = 0;
      for (const t of rate.tiers) s += Math.max(0, Math.min(kwh, t.to == null ? Infinity : t.to) - (t.from || 0)) * t.cents;
      return s / 100;
    }
    return (kwh * rate.cents) / 100;
  }

  // How a plan's price swings between nearby usage levels: the worst month-to-month jump in average price
  // for usage within ±window kWh of each month, used to flag bill-credit cliffs.
  function cliffs(plan, tdu) {
    const out = [];
    for (const cr of plan.credits || []) {
      if (!cr.min) continue;
      const below = averageCents(plan, cr.min - 1, tdu);
      const at = averageCents(plan, cr.min, tdu);
      out.push({ kwh: cr.min, amount: cr.amount, belowCents: below, atCents: at, max: cr.max });
    }
    for (const f of plan.fees || []) {
      out.push({ kwh: f.below, fee: f.amount, belowCents: averageCents(plan, f.below - 1, tdu), atCents: averageCents(plan, f.below, tdu) });
    }
    return out;
  }

  // Typical monthly shapes (share of a year's use per month, Jan..Dec), for people who don't have their numbers.
  // Texas: hot summers, mild winters (shape from ERCOT residential load, rounded). Others: a flatter
  // northern profile with winter and summer bumps. Both sum to 1. See DECISIONS.md.
  const PROFILES = {
    texas: [0.075, 0.066, 0.065, 0.065, 0.078, 0.098, 0.113, 0.118, 0.1, 0.078, 0.066, 0.078],
    north: [0.092, 0.083, 0.08, 0.07, 0.07, 0.081, 0.098, 0.1, 0.083, 0.071, 0.077, 0.095],
  };
  function profileMonths(annualKwh, profile) {
    const p = PROFILES[profile] || PROFILES.texas;
    return p.map((s) => Math.round(annualKwh * s));
  }

  // A year's kWh estimated from one month's bill in dollars, at the state's average all-in price (cents per kWh).
  // month: 0-11 when the bill is for that month (scaled by how much of a typical year falls in it), or null for a usual
  // month. Null when there is nothing to work from.
  function yearFromBill(dollars, cents, month, profile) {
    if (!(dollars > 0) || !(cents > 0)) return null;
    const monthKwh = (dollars * 100) / cents;
    const share = month == null ? 1 / 12 : (PROFILES[profile] || PROFILES.texas)[month];
    return { monthKwh: Math.round(monthKwh), year: Math.round(monthKwh / share / 100) * 100 };
  }

  // Texas: the delivery company's part of a year's bill, in dollars (the same whichever plan).
  function deliveryCost(tdu, months) {
    return months.reduce((a, k) => a + tdu.monthly + (k * tdu.perKwh) / 100, 0);
  }

  // Outside Texas, a rough split of the whole bill: the state's average all-in price (EIA) minus a supply price
  // leaves delivery, taxes and fees. Null when the supply price isn't below the average (no split to show).
  function billSplit(allInCents, supplyCents, kwh) {
    if (!(allInCents > 0) || !(supplyCents > 0) || supplyCents >= allInCents) return null;
    const otherCents = allInCents - supplyCents;
    return { otherCents, share: otherCents / allInCents, supply: (kwh * supplyCents) / 100, other: (kwh * otherCents) / 100 };
  }

  // Outside Texas: one month's delivery charges and statewide taxes at kwh, from data/delivery-rates.json.
  // A company's fixed ($/month) and perKwh (cents) charges are added; a perKwh charge may come in blocks (tiers, upTo = top
  // of the block, as for taxes) and may apply only in some calendar months (months: [6, 7, 8, 9, 10]). pct riders apply to
  // the base charges (of: "base") or to all its delivery charges (of: "all"). A state's taxes are per kWh, flat (cents) or
  // in blocks (tiers), or a percentage of the whole bill (pct: of supply + delivery; aboveKwh: only on the share of the
  // bill for the kWh above that, as Maine's sales tax). opts: { month (1-12), supply (the month's supply in dollars) }.
  // Without opts.supply a percentage tax is worked out on delivery only.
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

  return { monthCost, averageCents, yearCost, supplyCost, deliveryCost, billSplit, monthBill, cliffs, energyCents, PROFILES, profileMonths, yearFromBill };
});
