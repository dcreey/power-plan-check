// "What can I change?": household options, next-step guide, income limits, and shutoff help.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCGuide = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const usd = (x) => '$' + Math.round(Math.abs(x)).toLocaleString('en-US');
  const BAR_YEAR = 50, BAR_SHARE = 0.05;
  const bar = (stayCost, months) => Math.max(BAR_YEAR * (months || 12) / 12, BAR_SHARE * (stayCost || 0));

  const entries = (opts, st, util, kind) => ((opts && opts.states && opts.states[st]) || [])
    .filter((e) => e.confirmed && (!kind || e.kind === kind) && (!e.utilities || e.utilities.includes(util)));

  const PHONE = /\b(?:1-)?\d{3}-\d{3}-\d{4}\b|\b(?:2-1-1|211)\b(?!-)/g;
  const URGENT = /crisis|emergency|past[- ]due|arrear|shut-?off|disconnect|LIHEAP|HEAP\b|energy assistance/i;
  function shutoffHelp(opts, st, util) {
    const rules = entries(opts, st, util).filter((e) => e.shutoff)
      .sort((a, b) => /shut-?off|disconnect|moratorium/i.test(b.name) - /shut-?off|disconnect|moratorium/i.test(a.name));
    const all = entries(opts, st, util, 'help').filter((e) => !e.shutoff);
    const score = (e) => (URGENT.test(e.name) ? 2 : 0) + (/crisis|emergency|past[- ]due|arrear|shut-?off|disconnect/i.test(e.text) ? 1 : 0);
    const help = all.map((e, i) => ({ e, i, s: score(e) })).filter((x) => x.s).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 5).map((x) => x.e);
    const phones = [], seen = new Set();
    for (const e of [...rules, ...help]) for (const m of String(e.text).match(PHONE) || []) {
      const number = m === '211' ? '2-1-1' : m.replace(/^1-/, '');
      if (!seen.has(number)) { seen.add(number); phones.push({ number, e }); }
    }
    return { rules, help, more: all.length - help.length, phones: phones.slice(0, 5) };
  }

  function jumps(opts, st, util) {
    const pj = (opts && opts.priceJumps) || {};
    return [
      ...(pj[st] || []).filter((x) => !x.utilities || x.utilities.includes(util)),
      ...(pj.common || []).filter((x) => x.states.includes(st) && !(x.utilitiesNot || []).includes(util)),
    ];
  }

  function deliveryShare(b, rough) {
    const delivery = b.delivery + (b.taxes || 0), total = b.supply + delivery;
    return total > 0 ? { share: delivery / total, delivery, total, rough: !!rough } : null;
  }

  function usingLess(months, supplyCents, other, cut) {
    const c = cut || 0.1;
    let supply = 0, delivery = 0;
    months.forEach((k, i) => {
      supply += (k * c * supplyCents) / 100;
      if (other) delivery += other(k, i) - other(k * (1 - c), i);
    });
    return { cut: c, supply, delivery: other ? delivery : null, total: supply + (other ? delivery : 0) };
  }

  const offerYear = (months, cents, fee, ptcCentsFor) => months.reduce((a, k, i) => a + (k * (ptcCentsFor(i, k) - cents)) / 100 - (fee || 0), 0);

  function nextStep(o) {
    const a = o.answers || {};
    const ptc = o.ptcCents > 0 ? `${o.ptcAbout ? 'about ' : ''}${o.ptcCents.toFixed(2)}¢${o.ptcAbout ? ' (at your usage)' : ''}` : '';
    const stdPrice = ptc ? `the ${ptc} standard price` : 'the standard price';
    const holds = o.ptcEnds ? (o.ptcAdjusts ? ` It's set until ${o.ptcEnds}, plus a monthly adjustment.` : ` It holds until ${o.ptcEnds}.`) : '';
    const help = o.help || [], blocks = help.find((h) => h.blocksChoice);
    if (a.help === 'yes' && help.length) {
      const h = help[0];
      return { kind: 'help', text: `You may qualify for ${h.short || h.name}: apply here.${blocks === h ? ' On it you can\'t choose a supplier, so apply before signing a supplier contract.' : ''}`, url: h.url, linkText: `Apply: ${h.name}` };
    }
    if (o.st === 'TX') return texasStep(o, a);
    if (o.noChoice) {
      if (a.help === 'unsure' && help.length) return { kind: 'help', text: `Check whether you qualify for ${help[0].short || help[0].name}: it's the biggest saving here if you do.`, url: help[0].url, linkText: help[0].name };
      const p = (o.plans || [])[0];
      if (p) return { kind: 'plan', text: `You can't switch suppliers here, so look at ${o.utilName}'s plans: ${p.short || p.name} can cost less if you move use away from its peak hours. Using 10% less would save roughly ${usd(o.useLess || 0)} a year.`, url: p.url, linkText: p.name };
      return { kind: 'use-less', text: `You can't switch suppliers here. Using 10% less would save roughly ${usd(o.useLess || 0)} a year.` };
    }
    if (a.contract === 'yes') {
      const oc = o.offerCheck;
      if (oc && oc.cents > 0) {
        if (oc.year == null) return { kind: 'contract-check', text: `You're on a contract at ${oc.cents}¢${oc.fee ? ` + $${oc.fee}/month` : ''}. Because ${o.utilName}'s standard supply price changes every month, compare that against the supply rate on your past few bills—and put your contract's end date in your calendar.` };
        if (oc.year >= 0) return { kind: 'contract-saves', text: `You're on a contract that saves about ${usd(oc.year)} a year against ${stdPrice}: put its end date in your calendar. Many contracts roll to a variable price when they end.` };
        return { kind: 'contract-costs', text: `Your contract costs about ${usd(oc.year)} a year more than ${stdPrice}. ${o.st === 'IL' ? 'Illinois suppliers can\'t charge a cancellation fee: call your utility to go back to its price, or pick a cheaper offer.' : 'Check its cancellation fee; if leaving costs less than that, call your utility to go back to its price, or pick a cheaper offer.'}` };
      }
      if (o.offersListed === false || o.st === 'OH') return { kind: 'contract-check', text: `Find your contract's price per kWh and any monthly fee in the supply section of your bill, and enter them in "Check an offer" ${o.calcWhere || 'above'} to see what it saves. Then put its end date in your calendar.` };
      return { kind: 'contract-check', text: `Find your supplier's price per kWh in the supply section of your bill. If it's above ${stdPrice}, you're paying more: check the cancellation fee and call your utility to go back. Either way, put the contract's end date in your calendar.` };
    }
    if (a.contract === 'unsure') return { kind: 'check-bill', text: `Check the supply section of your bill: if it names a company other than ${o.utilName}, you're on a supplier contract. Then answer "Yes" above to see what it costs you.` };
    if (a.help === 'unsure' && help.length) {
      const h = help[0];
      return { kind: 'help', text: `Check whether you qualify for ${h.short || h.name}: it's the biggest saving here if you do.${blocks === h ? ' On it you can\'t choose a supplier.' : ''}`, url: h.url, linkText: h.name };
    }
    const b = o.best;
    if (b && b.kind === 'switch' && b.save > 0 && b.entered) return { kind: 'offer-saves', text: `The offer you entered would save about ${usd(b.save)} over ${b.months} months, if its price stays fixed that long: check how long it lasts, and put its end date in your calendar when you sign.` };
    if (b && b.kind === 'switch' && b.save > 0) return { kind: 'fixed-saves', text: `A fixed plan below the standard price would save about ${usd(b.save)} over ${b.months} months: ${b.name}. Put its end date in your calendar when you sign.` };
    if (o.standardOffer && (o.standardOffer.save >= bar(o.stayCost, 12) || a.fixed === 'yes')) return { kind: 'standard-offer', text: `Ask ${o.utilName} for its Standard Offer: 7% below the price to compare, fixed for 12 months, no fee to leave. About ${usd(o.standardOffer.save)} a year at your usage.`, url: o.standardOffer.url, linkText: 'Standard Offer Program' };
    if (b && b.kind === 'only-if' && b.save > 0) return { kind: 'only-if', text: `Stay on the standard price unless you're sure of this: ${b.name} saves about ${usd(b.save)} over ${b.months} months, but ${b.headline.replace(/^Only if /, 'only if ')}.` };
    if (o.offersListed === false) return { kind: 'shop', text: ptc ? `Stay on ${stdPrice} unless an offer beats it: look on ${o.shopAt.name}${a.fixed === 'yes' ? ' for one with a price fixed longer' : ''}, and check any offer in "Check an offer" above.${holds}` : `Compare offers on ${o.shopAt.name} against the supply rate on your recent ${o.utilName} bills, and enter one in "Check an offer" above to see what it costs over a year.`, url: o.shopAt.url, linkText: o.shopAt.linkText || o.shopAt.name };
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

  // 2026 HHS FPL (ASPE) and 4-person 60% SMI baselines (ACF LIHEAP-IM-2026-01, 45 CFR 96.85 multipliers).
  const FPL_2026 = { base: 15960, step: 5680, AK: { base: 19950, step: 7100 }, HI: { base: 18360, step: 6530 } };
  const SMI60_4 = {
    AR: 56776, AZ: 67764, CA: 76886, CT: 93681, DC: 121200, DE: 77654, ID: 65448, IL: 79405, IN: 66607,
    LA: 60381, MA: 103049, ME: 73213, MN: 88763, MS: 51424, MT: 69463, ND: 79536, NH: 93680, NJ: 98602,
    NY: 82224, OR: 77550, RI: 83481, SC: 61525, SD: 70801, VA: 86109, WI: 76661, WV: 58848, WY: 68959,
  };
  const SMI_SCALE = [0, 0.52, 0.68, 0.84, 1.0, 1.16, 1.32];
  const fpl = (st, people, pct) => { const g = FPL_2026[st] || FPL_2026; return Math.round((g.base + (Math.max(1, Math.round(people || 1)) - 1) * g.step) * ((pct || 100) / 100)); };
  function smi(st, people, pct) {
    const base = SMI60_4[st];
    if (!base) return null;
    const n = Math.max(1, Math.round(people || 1));
    return Math.round(base * (n <= 6 ? SMI_SCALE[n] : 1.32 + (n - 6) * 0.03) * ((pct || 60) / 60));
  }

  function parseIncomeRefs(text) {
    const s = String(text || ''), refs = [], seen = new Set();
    const collect = (re, kind, unit) => {
      for (let m; (m = re.exec(s)); ) {
        const a = parseFloat(m[1]), b = m[2] != null ? parseFloat(m[2]) : null;
        const lo = b != null ? a : null, hi = b != null ? b : a;
        const key = `${kind}:${lo ?? ''}-${hi}`;
        if (seen.has(key)) continue;
        seen.add(key);
        refs.push({ kind, lo, hi, label: b != null ? (a === 0 ? `up to ${b}% ${unit}` : `${a}%–${b}% ${unit}`) : `${a}% ${unit}` });
      }
    };
    collect(/(?:between\s+)?(\d{1,3}(?:\.\d+)?)%(?:\s*(?:[–-]|and)\s*(\d{1,3}(?:\.\d+)?)%)?\s*(?:of\s+(?:the\s+)?)?(?:(?:[A-Z]{2}|Alaska|Hawaii|federal)\s+)?(?:federal\s+poverty(?:\s+(?:level|guidelines?|limit))?|FPL|FPIG|FPG)\b/gi, 'fpl', 'of the poverty level');
    collect(/(?:between\s+)?(\d{1,3}(?:\.\d+)?)%(?:\s*(?:[–-]|and)\s*(\d{1,3}(?:\.\d+)?)%)?\s*(?:of\s+(?:the\s+)?)?(?:(?:[A-Z]{2}|[A-Za-z]+(?:\s+[A-Za-z]+)?)\s+)?(?:state\s+median\s+income|SMI)\b/gi, 'smi', "of the state's median income");
    return { refs, hasAmi: /\b(?:\d{1,3}%\s*(?:of\s+(?:the\s+)?)?(?:area\s+median\s+income|AMI)|area\s+median\s+income|AMI)\b/i.test(s) };
  }

  function cardLimits(st, text, people) {
    const { refs, hasAmi } = parseIncomeRefs(text);
    const n = people > 0 ? Math.max(1, Math.round(people)) : null;
    const calc = (kind, sz, pct) => (kind === 'fpl' ? fpl(st, sz, pct) : smi(st, sz, pct));
    const items = [];
    for (const r of refs) {
      if (calc(r.kind, n || 1, r.hi) == null) { items.push(`${r.label}: set annually by the state (check official link)`); continue; }
      const rng = (sz, div = 1) => (r.lo > 0 ? `${usd(calc(r.kind, sz, r.lo) / div)}–${usd(calc(r.kind, sz, r.hi) / div)}` : usd(calc(r.kind, sz, r.hi) / div));
      items.push(n ? `${r.label}: ${rng(n)}/yr (${rng(n, 12)}/mo)` : `${r.label}: ${rng(1)} (1 person) or ${rng(2)} (2 people)/yr`);
    }
    if (hasAmi) items.push('Limits based on the area\'s median income vary by county (check official link)');
    if (!items.length) return null;
    const who = n ? `for ${n} ${n === 1 ? 'person' : 'people'}` : 'for 1–2 people';
    return { who, items, text: `Dollar limits ${who}: ${items.join(' · ')}.` };
  }

  const WORDS = [
    [/\bRiders?\b/, 'Rider', 'a separate line on the bill, approved by the state, that adds or takes off money'],
    [/investor-owned/i, 'Investor-owned utility', 'an ordinary company that sells or delivers power, not a co-op or a city'],
    [/\bLIHEAP\b|\bHEAP\b/, 'LIHEAP', 'the federal program that helps pay home energy bills; states run it, some under their own name'],
    [/\bPIPP\b/, 'PIPP', 'a plan where you pay a share of your income instead of the full bill'],
    [/federal poverty/i, 'Federal poverty level', 'a yearly income figure set by the government for each household size'],
    [/state median income|area median income/i, 'Median income', 'the middle household\'s income: half earn more, half less'],
    [/time-of-use|\bTOU\b/i, 'Time-of-use', 'the price changes with the hour'],
    [/arrear/i, 'Arrearage', 'unpaid past bills'],
    [/levelized|budget billing|balanced billing|equal pay|budget\/|budget bill/i, 'Budget or levelized billing', 'about the same payment every month, adjusted to your real use later'],
    [/moratorium/i, 'Moratorium', 'a time when shutoffs are not allowed'],
    [/weatherization/i, 'Weatherization', 'insulation, sealing and similar work so the home needs less energy'],
    [/demand charge|\/kW\b/i, 'Demand charge', 'a charge for your highest use at one time, not for the total'],
  ];
  const words = (text) => WORDS.filter(([re]) => re.test(String(text || ''))).map(([, term, means]) => ({ term, means }));

  function incomeBenchmarks(st, people) {
    const n = people > 0 ? Math.max(1, Math.round(people)) : null;
    const smiPct = st === 'MN' ? 50 : 60;
    const fplTag = `of the federal poverty level${st === 'AK' ? ' (Alaska)' : st === 'HI' ? ' (Hawaii)' : ''}`;
    const fmt = (label, fn) => (n ? `${label} = ${usd(fn(n))}/yr (${usd(fn(n) / 12)}/mo)` : `${label} = ${usd(fn(1))} (1 person) / ${usd(fn(2))} (2 people)`);
    const parts = [fmt(`150% ${fplTag}`, (sz) => fpl(st, sz, 150)), fmt(`200% ${fplTag}`, (sz) => fpl(st, sz, 200))];
    if (SMI60_4[st] != null) parts.push(fmt(`${smiPct}% of ${st}'s median income`, (sz) => smi(st, sz, smiPct)));
    const who = n ? `${n} ${n === 1 ? 'person' : 'people'}` : '1–2 people';
    return { who, parts, text: `2026 ${n ? '' : 'yearly '}income limits many programs use, for ${who}: ${parts.join(' · ')}.` };
  }

  function childMatch(entry, children, hasYoung) {
    if (!(Math.max(0, Math.round(children || 0)) || hasYoung)) return null;
    const s = `${entry.name || ''} ${entry.text || ''}`;
    if (hasYoung && /\b(?:child(?:ren)?\s+(?:under\s+(?:age\s+)?[256]|≤\s*[256])|infant|young\s+children)\b/i.test(s)) return { kind: 'young', label: 'Child under 6 priority / rule' };
    if (/\bchildren\s+(?:under\s+18|≤\s*18)\b/i.test(s)) return { kind: 'minor', label: 'Children in home rule' };
    if (/\b(?:TANF|WIC|NSLP|Head\s+Start|CalWORKs|WV\s+WORKS|school\s+lunch)\b/i.test(s)) return { kind: 'family', label: 'Family benefit auto-qualifies' };
    return null;
  }

  return { words, entries, shutoffHelp, jumps, deliveryShare, usingLess, offerYear, nextStep, bar, fpl, smi, parseIncomeRefs, cardLimits, incomeBenchmarks, childMatch };
});
