// "What can I change?": the household's options in its state, priced at its usage where possible, and ONE best next
// step from a few answers. Shared by the website and the tests. No dependencies. DECISIONS 45.
//
// The answers (on a supplier contract now, want a price that can't change, might qualify for help) are personal:
// the page keeps them in memory only, never in the address or in storage.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCGuide = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const usd = (x) => '$' + Math.round(Math.abs(x)).toLocaleString('en-US');
  const BAR_YEAR = 50, BAR_SHARE = 0.05; // the same bar as lib/verdict.js: worth acting on
  const bar = (stayCost, months) => Math.max(BAR_YEAR * (months || 12) / 12, BAR_SHARE * (stayCost || 0));

  // Entries from data/options.json that apply to a state and delivery company. Unconfirmed ones never reach the page.
  function entries(opts, st, util, kind) {
    return ((opts && opts.states && opts.states[st]) || []).filter((e) => e.confirmed && (!kind || e.kind === kind) && (!e.utilities || e.utilities.includes(util)));
  }
  // "Why does the standard price jump?" lines for a state and delivery company.
  function jumps(opts, st, util) {
    const pj = (opts && opts.priceJumps) || {};
    const own = (pj[st] || []).filter((x) => !x.utilities || x.utilities.includes(util));
    const common = (pj.common || []).filter((x) => x.states.includes(st) && !(x.utilitiesNot || []).includes(util));
    return [...own, ...common];
  }

  // The delivery company's share of the bill: { share, delivery, total, rough }. b: { supply, delivery, taxes } a month.
  function deliveryShare(b, rough) {
    const total = b.supply + b.delivery + (b.taxes || 0);
    if (!(total > 0)) return null;
    return { share: (b.delivery + (b.taxes || 0)) / total, delivery: b.delivery + (b.taxes || 0), total, rough: !!rough };
  }

  // Using less: what a year of 10% less use would save. perKwhOther: a function (kwh) -> delivery + taxes for a month
  // (null when they aren't collected); supplyCents: the supply price per kWh. months: kWh a month.
  function usingLess(months, supplyCents, other, cut) {
    const c = cut || 0.1;
    let supply = 0, delivery = 0;
    months.forEach((k, i) => {
      supply += (k * c * supplyCents) / 100;
      if (other) delivery += other(k, i) - other(k * (1 - c), i);
    });
    return { cut: c, supply, delivery: other ? delivery : null, total: supply + (other ? delivery : 0) };
  }

  // A year's saving of an offer (cents + monthly fee) against the standard price, month by month (lib/verdict monthSaving).
  function offerYear(months, cents, fee, ptcCentsFor) {
    return months.reduce((a, k, i) => a + (k * (ptcCentsFor(i, k) - cents)) / 100 - (fee || 0), 0);
  }

  // ONE best next step. o:
  //   st, util (key), utilName, answers { contract: yes|no|unsure|null, fixed: yes|no|null, help: yes|no|unsure|null }
  //   help        confirmed help programs for this household's state and company ([{ name, url, blocksChoice }])
  //   ptcCents    the standard price now (outside Texas); ptcEnds: when it next changes ('May 31, 2027'), or ''
  //   offerCheck  { cents, fee, year } the offer typed into "Check an offer" (year: saving a year, + saves), or null
  //   best        outside Texas: { name, save, months, kind, headline } the best offer's verdict (lib/verdict.js), or null
  //   standardOffer { name, save } a sure discount (Pennsylvania's Standard Offer), or null
  //   stayCost    supply cost of staying over a year (for the bar)
  //   offersListed  false where the site doesn't collect offers (PA, MD, IL): name the state's list instead
  //   shopAt      { name, url } the state's offer list
  //   tx          Texas: { best: { name, total }, fallback: { name, total } | null }
//   noChoice    households can't choose a supplier (MI, VA): plans (optional rate entries), useLess (a year's saving)
  // Returns { kind, text, url?, linkText? }.
  function nextStep(o) {
    const a = o.answers || {};
    const ptc = `${o.ptcAbout ? 'about ' : ''}${(o.ptcCents || 0).toFixed(2)}¢${o.ptcAbout ? ' (at your usage)' : ''}`;
    const holds = o.ptcEnds ? (o.ptcAdjusts ? ` It's set until ${o.ptcEnds}, plus a monthly adjustment.` : ` It holds until ${o.ptcEnds}.`) : '';
    const help = o.help || [];
    const blocks = help.find((h) => h.blocksChoice);
    // 1. May qualify for help: the biggest saving there is, and in Ohio PIPP Plus decides whether you can choose at all.
    if (a.help === 'yes' && help.length) {
      const h = help[0];
      return { kind: 'help', text: `You may qualify for ${h.short || h.name}: apply here.${blocks && blocks === h ? ' On it you can\'t choose a supplier, so apply before signing a supplier contract.' : ''}`, url: h.url, linkText: `Apply: ${h.name}` };
    }
    if (o.st === 'TX') return texasStep(o, a);
    // Households can't choose a supplier: never suggest one.
    if (o.noChoice) {
      if (a.help === 'unsure' && help.length) return { kind: 'help', text: `Check whether you qualify for ${help[0].short || help[0].name}: it's the biggest saving here if you do.`, url: help[0].url, linkText: help[0].name };
      const p = (o.plans || [])[0];
      if (p) return { kind: 'plan', text: `You can't switch suppliers here, so look at ${o.utilName}'s plans: ${p.short || p.name} can cost less if you move use away from its peak hours. Using 10% less would save roughly ${usd(o.useLess || 0)} a year.`, url: p.url, linkText: p.name };
      return { kind: 'use-less', text: `You can't switch suppliers here. Using 10% less would save roughly ${usd(o.useLess || 0)} a year.` };
    }
    // 2. On a contract now.
    if (a.contract === 'yes') {
      const oc = o.offerCheck;
      if (oc && oc.cents > 0) {
        if (oc.year == null) return { kind: 'contract-check', text: `You're on a contract at ${oc.cents}¢${oc.fee ? ` + $${oc.fee}/month` : ''}. Because ${o.utilName}'s standard supply price changes every month, compare that against the supply rate on your past few bills—and put your contract's end date in your calendar.` };
        if (oc.year >= 0) return { kind: 'contract-saves', text: `You're on a contract that saves about ${usd(oc.year)} a year against the ${ptc} standard price: put its end date in your calendar. Many contracts roll to a variable price when they end.` };
        return { kind: 'contract-costs', text: `Your contract costs about ${usd(oc.year)} a year more than the ${ptc} standard price. ${o.st === 'IL' ? 'Illinois suppliers can\'t charge a cancellation fee: call your utility to go back to its price, or pick a cheaper offer.' : 'Check its cancellation fee; if leaving costs less than that, call your utility to go back to its price, or pick a cheaper offer.'}` };
      }
      if (o.offersListed === false || o.st === 'OH') return { kind: 'contract-check', text: `Find your contract's price per kWh and any monthly fee in the supply section of your bill, and enter them in "Check an offer" ${o.calcWhere || 'above'} to see what it saves. Then put its end date in your calendar.` };
      return { kind: 'contract-check', text: `Find your supplier's price per kWh in the supply section of your bill. If it's above the ${ptc} standard price, you're paying more: check the cancellation fee and call your utility to go back. Either way, put the contract's end date in your calendar.` };
    }
    if (a.contract === 'unsure') return { kind: 'check-bill', text: `Check the supply section of your bill: if it names a company other than ${o.utilName}, you're on a supplier contract. Then answer "Yes" above to see what it costs you.` };
    if (a.help === 'unsure' && help.length) {
      const h = help[0];
      return { kind: 'help', text: `Check whether you qualify for ${h.short || h.name}: it's the biggest saving here if you do.${blocks && blocks === h ? ' On it you can\'t choose a supplier.' : ''}`, url: h.url, linkText: h.name };
    }
    // 3. Not on a contract: what to pick.
    const b = o.best;
    if (b && b.kind === 'switch' && b.save > 0 && b.entered) return { kind: 'offer-saves', text: `The offer you entered would save about ${usd(b.save)} over ${b.months} months, if its price stays fixed that long: check how long it lasts, and put its end date in your calendar when you sign.` };
    if (b && b.kind === 'switch' && b.save > 0) return { kind: 'fixed-saves', text: `A fixed plan below the standard price would save about ${usd(b.save)} over ${b.months} months: ${b.name}. Put its end date in your calendar when you sign.` };
    if (o.standardOffer && (o.standardOffer.save >= bar(o.stayCost, 12) || a.fixed === 'yes')) return { kind: 'standard-offer', text: `Ask ${o.utilName} for its Standard Offer: 7% below the price to compare, fixed for 12 months, no fee to leave. About ${usd(o.standardOffer.save)} a year at your usage.`, url: o.standardOffer.url, linkText: 'Standard Offer Program' };
    if (b && b.kind === 'only-if' && b.save > 0) return { kind: 'only-if', text: `Stay on the standard price unless you're sure of this: ${b.name} saves about ${usd(b.save)} over ${b.months} months, but ${b.headline.replace(/^Only if /, 'only if ')}.` };
    if (o.offersListed === false) return { kind: 'shop', text: o.ptcCents > 0 ? `Stay on the ${ptc} standard price unless an offer beats it: look on ${o.shopAt.name}${a.fixed === 'yes' ? ' for one with a price fixed longer' : ''}, and check any offer in "Check an offer" above.${holds}` : `Compare offers on ${o.shopAt.name} against the supply rate on your recent ${o.utilName} bills, and enter one in "Check an offer" above to see what it costs over a year.`, url: o.shopAt.url, linkText: o.shopAt.linkText || o.shopAt.name };
    const fa = o.fixedAlt;
    if (a.fixed === 'yes' && fa) return { kind: 'stay-fixed', text: `The standard price is the best deal right now, but it's fixed only${o.ptcEnds ? ` until ${o.ptcEnds}` : ' for a few months'}. For a price fixed longer, ${fa.name} would ${fa.save >= 0 ? 'save' : 'cost'} about ${usd(fa.save)} ${fa.save >= 0 ? '' : 'more '}over ${fa.months} months: that's the price of certainty.` };
    return { kind: 'stay', text: `The standard price is the best deal right now: no fixed offer saves enough at your usage.${o.ptcEnds ? ` It holds until ${o.ptcEnds}; come back before then.` : ''}` };
  }

  function texasStep(o, a) {
    const t = o.tx;
    if (!t || !t.best) return { kind: 'shop', text: 'No plans match these filters. Open the list and include more kinds of plan.' };
    if (a.contract === 'yes') return { kind: 'contract-check', text: `Put your contract's end date (on your bill) in your calendar and compare here a few weeks before it. If you do nothing, you roll to a month-to-month price that's usually higher. The best plan for your usage now is ${t.best.name}, about ${usd(t.best.total)} a year.` };
    if (a.contract === 'unsure') return { kind: 'check-bill', text: 'Check your bill for your plan\'s name and end date. If it says month-to-month or variable, or the contract has ended, you\'re free to switch with no fee.' };
    const fb = t.fallback, min = bar(t.best.total, 12);
    if (fb && a.fixed === 'no' && t.best.total - fb.total >= min) return { kind: 'month-to-month', text: `${fb.name} (month to month) costs about ${usd(t.best.total - fb.total)} a year less than the best fixed plan now, but its price can change any month.` };
    const vsFb = fb ? fb.total - t.best.total : 0;
    if (fb && -vsFb >= min) return { kind: 'fixed-saves', text: `Pick ${t.best.name}: about ${usd(t.best.total)} a year with a fixed price. ${fb.name} (month to month) costs about ${usd(-vsFb)} a year less now, but its price can change any month${a.fixed === 'yes' ? '' : '; if that doesn\'t matter to you, say so above'}. Put a fixed plan's end date in your calendar: after it you roll to a month-to-month price, usually higher.` };
    return { kind: 'fixed-saves', text: `Pick ${t.best.name}: about ${usd(t.best.total)} a year${vsFb > 0 ? `, ${usd(vsFb)} less than the cheapest month-to-month plan` : ''}. Put its end date in your calendar: after it you roll to a month-to-month price, usually higher.` };
  }

  return { entries, jumps, deliveryShare, usingLess, offerYear, nextStep, bar };
});
