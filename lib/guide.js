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
  // "I'm facing a shutoff": the state's rules (entries marked shutoff), help that can pay a past-due bill, urgent help
  // first, and the phone numbers those entries give. Nothing here that isn't an entry with its own date.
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

  // 2026 HHS Federal Poverty Guidelines (ASPE, effective Jan 2026): base for 1 person + increment per added person.
  const FPL_2026 = { base: 15960, step: 5680, AK: { base: 19950, step: 7100 }, HI: { base: 18360, step: 6530 } };
  // Verified 60% State Median Income (4-person annual baseline) from ACF LIHEAP-IM-2026-01 & state agencies (SOURCES.md).
  // Scaled by federal 45 CFR 96.85 household-size multipliers (1p=52%, 2p=68%, 3p=84%, 4p=100%, 5p=116%, 6p=132%, +3%/add'l).
  const SMI60_4 = {
    AR: 56776, AZ: 67764, CA: 76886, CT: 93681, DC: 121200, DE: 77654, ID: 65448, IL: 79405, IN: 66607,
    LA: 60381, MA: 103049, ME: 73213, MN: 88763, MS: 51424, MT: 69463, ND: 79536, NH: 93680, NJ: 98602,
    NY: 82224, OR: 77550, RI: 83481, SC: 61525, SD: 70801, VA: 86109, WI: 76661, WV: 58848, WY: 68959,
  };
  const SMI_SCALE = [0, 0.52, 0.68, 0.84, 1.0, 1.16, 1.32];

  function fpl(st, people, pct) {
    const n = Math.max(1, Math.round(people || 1));
    const g = FPL_2026[st] || FPL_2026;
    return Math.round((g.base + (n - 1) * g.step) * ((pct || 100) / 100));
  }

  function smi(st, people, pct) {
    const base = SMI60_4[st];
    if (!base) return null;
    const n = Math.max(1, Math.round(people || 1));
    const mult = n <= 6 ? SMI_SCALE[n] : 1.32 + (n - 6) * 0.03;
    return Math.round(base * mult * ((pct || 60) / 60));
  }

  function parseIncomeRefs(text) {
    const s = String(text || '');
    const refs = [];
    const seen = new Set();
    const add = (kind, lo, hi, label) => {
      const key = `${kind}:${lo == null ? '' : lo}-${hi}`;
      if (seen.has(key)) return;
      seen.add(key);
      refs.push({ kind, lo, hi, label });
    };
    // Ranges and single percentages tied to Federal Poverty Level / Guidelines (FPL, FPIG, FPG).
    const fplRe = /(?:between\s+)?(\d{1,3}(?:\.\d+)?)%(?:\s*(?:[–-]|and)\s*(\d{1,3}(?:\.\d+)?)%)?\s*(?:of\s+(?:the\s+)?)?(?:(?:[A-Z]{2}|Alaska|Hawaii|federal)\s+)?(?:federal\s+poverty(?:\s+(?:level|guidelines?|limit))?|FPL|FPIG|FPG)\b/gi;
    let m;
    while ((m = fplRe.exec(s))) {
      const a = parseFloat(m[1]), b = m[2] != null ? parseFloat(m[2]) : null;
      if (b != null) add('fpl', a, b, a === 0 ? `up to ${b}% of the poverty level` : `${a}%–${b}% of the poverty level`);
      else add('fpl', null, a, `${a}% of the poverty level`);
    }
    // Ranges and single percentages tied to State Median Income (SMI).
    const smiRe = /(?:between\s+)?(\d{1,3}(?:\.\d+)?)%(?:\s*(?:[–-]|and)\s*(\d{1,3}(?:\.\d+)?)%)?\s*(?:of\s+(?:the\s+)?)?(?:(?:[A-Z]{2}|[A-Za-z]+(?:\s+[A-Za-z]+)?)\s+)?(?:state\s+median\s+income|SMI)\b/gi;
    while ((m = smiRe.exec(s))) {
      const a = parseFloat(m[1]), b = m[2] != null ? parseFloat(m[2]) : null;
      if (b != null) add('smi', a, b, a === 0 ? `up to ${b}% of the state's median income` : `${a}%–${b}% of the state's median income`);
      else add('smi', null, a, `${a}% of the state's median income`);
    }
    const hasAmi = /\b(?:\d{1,3}%\s*(?:of\s+(?:the\s+)?)?(?:area\s+median\s+income|AMI)|area\s+median\s+income|AMI)\b/i.test(s);
    return { refs, hasAmi };
  }

  // Translate % FPL / % SMI mentions in a discount entry into dollar amounts.
  // people == null defaults to showing 1-person and 2-person households.
  function cardLimits(st, text, people) {
    const { refs, hasAmi } = parseIncomeRefs(text);
    const n = people > 0 ? Math.max(1, Math.round(people)) : null;
    const calc = (kind, sz, pct) => (kind === 'fpl' ? fpl(st, sz, pct) : smi(st, sz, pct));
    const items = [];
    for (const r of refs) {
      const hi1 = calc(r.kind, n || 1, r.hi);
      if (hi1 == null) {
        items.push(`${r.label}: set annually by the state (check official link)`);
        continue;
      }
      if (n) {
        if (r.lo != null && r.lo > 0) {
          const loV = calc(r.kind, n, r.lo);
          items.push(`${r.label}: ${usd(loV)}–${usd(hi1)}/yr (${usd(loV / 12)}–${usd(hi1 / 12)}/mo)`);
        } else {
          items.push(`${r.label}: ${usd(hi1)}/yr (${usd(hi1 / 12)}/mo)`);
        }
      } else {
        const hi2 = calc(r.kind, 2, r.hi);
        if (r.lo != null && r.lo > 0) {
          const lo1 = calc(r.kind, 1, r.lo), lo2 = calc(r.kind, 2, r.lo);
          items.push(`${r.label}: ${usd(lo1)}–${usd(hi1)} (1 person) or ${usd(lo2)}–${usd(hi2)} (2 people)/yr`);
        } else {
          items.push(`${r.label}: ${usd(hi1)} (1 person) or ${usd(hi2)} (2 people)/yr`);
        }
      }
    }
    if (hasAmi) items.push('Limits based on the area\'s median income vary by county (check official link)');
    if (!items.length) return null;
    const who = n ? `for ${n} ${n === 1 ? 'person' : 'people'}` : 'for 1–2 people';
    return { who, items, text: `Dollar limits ${who}: ${items.join(' · ')}.` };
  }

  // Plain meanings of the words an entry uses, for the note under it. Program names keep their official words.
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
  function words(text) {
    const t = String(text || '');
    return WORDS.filter(([re]) => re.test(t)).map(([, term, means]) => ({ term, means }));
  }

  // Reference strip showing 2026 FPL (and verified 60% SMI, or 50% SMI for MN) for the state & household size.
  function incomeBenchmarks(st, people) {
    const n = people > 0 ? Math.max(1, Math.round(people)) : null;
    const smiPct = st === 'MN' ? 50 : 60;
    const hasSmi = SMI60_4[st] != null;
    const fplTag = `of the federal poverty level${st === 'AK' ? ' (Alaska)' : st === 'HI' ? ' (Hawaii)' : ''}`;
    if (n) {
      const f150 = fpl(st, n, 150), f200 = fpl(st, n, 200);
      const parts = [
        `150% ${fplTag} = ${usd(f150)}/yr (${usd(f150 / 12)}/mo)`,
        `200% ${fplTag} = ${usd(f200)}/yr (${usd(f200 / 12)}/mo)`,
      ];
      if (hasSmi) {
        const s = smi(st, n, smiPct);
        parts.push(`${smiPct}% of ${st}'s median income = ${usd(s)}/yr (${usd(s / 12)}/mo)`);
      }
      return { who: `${n} ${n === 1 ? 'person' : 'people'}`, parts, text: `2026 income limits many programs use, for ${n} ${n === 1 ? 'person' : 'people'}: ${parts.join(' · ')}.` };
    }
    const parts = [
      `150% ${fplTag} = ${usd(fpl(st, 1, 150))} (1 person) / ${usd(fpl(st, 2, 150))} (2 people)`,
      `200% ${fplTag} = ${usd(fpl(st, 1, 200))} (1 person) / ${usd(fpl(st, 2, 200))} (2 people)`,
    ];
    if (hasSmi) {
      parts.push(`${smiPct}% of ${st}'s median income = ${usd(smi(st, 1, smiPct))} (1 person) / ${usd(smi(st, 2, smiPct))} (2 people)`);
    }
    return { who: '1–2 people', parts, text: `2026 yearly income limits many programs use, for 1–2 people: ${parts.join(' · ')}.` };
  }

  // Flag discount/protection entries that specifically mention young children, minors, or family benefits.
  function childMatch(entry, children, hasYoung) {
    const c = Math.max(0, Math.round(children || 0));
    const young = !!hasYoung;
    if (!c && !young) return null;
    const s = `${entry.name || ''} ${entry.text || ''}`;
    if (young && /\b(?:child(?:ren)?\s+(?:under\s+(?:age\s+)?[256]|≤\s*[256])|infant|young\s+children)\b/i.test(s)) {
      return { kind: 'young', label: 'Child under 6 priority / rule' };
    }
    if (/\bchildren\s+(?:under\s+18|≤\s*18)\b/i.test(s)) {
      return { kind: 'minor', label: 'Children in home rule' };
    }
    if (/\b(?:TANF|WIC|NSLP|Head\s+Start|CalWORKs|WV\s+WORKS|school\s+lunch)\b/i.test(s)) {
      return { kind: 'family', label: 'Family benefit auto-qualifies' };
    }
    return null;
  }

  return { words, entries, shutoffHelp, jumps, deliveryShare, usingLess, offerYear, nextStep, bar, fpl, smi, parseIncomeRefs, cardLimits, incomeBenchmarks, childMatch };
});
