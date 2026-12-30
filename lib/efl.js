// Reads an Electricity Facts Label (EFL, PUCT 16 TAC §25.475) as plain text and returns the plan's price terms:
// base charge, energy tiers, time-of-use rates, bill credits and their thresholds, minimum-usage fees, delivery
// (TDU) charges, and the three average prices the EFL states at 500, 1,000 and 2,000 kWh.
//
// There are well over a hundred layouts, so this doesn't match labels one by one. It finds every price on the
// page, decides what each one is from the words around it, builds the plan, and then checks it the only way
// that matters: by recomputing the EFL's own three average prices. When that check fails it tries a short list
// of other readings (see resolve()) and keeps the first that reproduces all three averages, saying which.
'use strict';
const { averageCents } = require('./cost.js');

const NUM = String.raw`(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?`;
const num = (s) => parseFloat(String(s).replace(/,/g, ''));

function normalize(text) {
  return text
    .replace(/[\u00a0\u2000-\u200b\u202f]/g, ' ')
    .replace(/[\u20b5\u00a2]/g, '¢')
    .replace(/\uFB01/g, 'fi')
    .replace(/\uFB02/g, 'fl')
    .replace(/[\u2264]/g, '<=')
    .replace(/[\u2265]/g, '>=')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/kilowatt[- ]?\s*hours?/gi, 'kWh')
    .replace(/\bkw\s*h\b/gi, 'kWh')
    .replace(/(\d)\s*cents?\b/gi, '$1¢')
    .replace(/¢\s*(?:¢|cents?)/gi, '¢')
    .replace(/\(\s*¢\s*\)/g, '¢')
    .replace(/\r/g, '');
}

// The three average prices (cents per kWh), how many decimals each was shown with, and the lines they're on.
// Usually one row of three numbers after an "Average price" label; sometimes split over lines, sometimes with
// an extra number first (Pronto lists its variable rate in the same row), in which case the last three count.
function findAverages(lines) {
  const valsOf = (line) => {
    const cleaned = line
      .replace(/\b(500|1,?000|2,?000)\s*kWh/gi, ' ')
      .replace(/per\s+kWh|\/\s*kWh|\(\s*¢\s*per\s*kWh\s*\)|based on 30 days/gi, ' ');
    const re = new RegExp(String.raw`(\$\s*)?` + NUM + String.raw`\s*(¢)?`, 'g');
    const out = [];
    for (let m; (m = re.exec(cleaned)); ) {
      if (/[\d.]/.test(cleaned[m.index - 1] || '')) continue;
      const v = num(m[2] + (m[3] ? '.' + m[3] : ''));
      if (m[1] && v < 1) out.push({ v: v * 100, d: Math.max(0, (m[3] || '').length - 2) });
      else if (!m[1] && v >= 0.5 && v < 100) out.push({ v, d: (m[3] || '').length });
    }
    return out;
  };
  for (let i = 0; i < lines.length; i++) {
    if (!/average\s+(?:monthly\s+)?price|avg\.?\s+price|average\s+price/i.test(lines[i])) continue;
    if (/disclosure is an example|will vary|may vary|depend|includes the|does not include|reflect|assumes|is based|calculated|shown above/i.test(lines[i])) continue;
    const vals = [], used = [];
    for (let k = i; k < Math.min(lines.length, i + 5) && vals.length < 3; k++) {
      let v = valsOf(lines[k]);
      if (k > i && /[a-z]{4,}/i.test(lines[k].replace(/\b(average|price|per|kwh|hour|kilowatt|use|usage|monthly|cents?|in)\b/gi, '')) && !v.length) continue;
      if (v.length > 3) v = v.slice(-3);
      if (v.length) { vals.push(...v); used.push(k); }
    }
    if (vals.length >= 3) return { values: vals.slice(0, 3).map((x) => x.v), decimals: vals.slice(0, 3).map((x) => x.d), line: i, lines: used };
  }
  return null;
}

const IGNORE = /if you (?:are not|do not|don't|choose|elect|request|pay)|not enrolled|paper (?:bill|statement)|breakage|late (?:fee|payment)|processing fee|reconnect|disconnect|returned (?:check|payment)|deposit|non.?recurring|switch(?:ing)? fee|out.of.cycle|meter read|underground|example/i;
const RENEWABLE_CREDIT = /distributed|excess|renewable generation|buyback|buy.?back|solar|export|ADFIT|SRC/i;
const TDU_WORDS = /\btdu\b|\btdsp\b|\btdsps\b|delivery|oncor|centerpoint|center point|aep\b|texas.?new mexico|\btnmp\b|lubbock|lp&l|nueces|pass.?through|transmission|distribution|utility charge|wires|poles/i;
const CREDIT_WORDS = /credit|discount|rebate|bonus|reward/i;
const FEE_WORDS = /minimum usage|min\.? usage|low usage|small usage|minimum bill|minimum monthly|minimum charge|usage fee/i;
const DAY_WORDS = /\bday(?:time)?\b|peak|on.peak|weekday/i;
const NIGHT_WORDS = /night|off.peak|weekend|free|sunday|saturday/i;

// Usage range in a label, like "0-1000 kWh", "> 1,000 kWh", "first 500 kWh", "1,001 kWh and above".
function rangeOf(s) {
  let m;
  if ((m = s.match(/(\d[\d,]*)\s*(?:-|to|through)\s*(\d[\d,]*)\s*kWh/i))) {
    const a = num(m[1]);
    return { from: a <= 1 ? 0 : a - (a % 10 === 1 ? 1 : 0), to: num(m[2]) };
  }
  if ((m = s.match(/(?:>=?|over|above|greater than(?: or equal to)?|in excess of|exceeding|more than)\s*(\d[\d,]*)\s*kWh/i))) return { from: num(m[1]), to: null };
  if ((m = s.match(/(\d[\d,]*)\s*kWh\s*(?:and|or)\s*(?:above|over|more|greater|higher)/i))) { const a = num(m[1]); return { from: a % 10 === 1 ? a - 1 : a, to: null }; }
  if ((m = s.match(/(?:first|up to|<=|<|less than|below)\s*(\d[\d,]*)\s*kWh/i))) return { from: 0, to: num(m[1]) };
  if ((m = s.match(/(?:all|additional)\s*kWh\s*(?:over|above)\s*(\d[\d,]*)/i))) return { from: num(m[1]), to: null };
  return null;
}

// Threshold of a credit: { min, max } in kWh (inclusive), from the sentence describing it.
function creditWindow(s) {
  let m;
  const w = { min: null, max: null };
  if ((m = s.match(/between\s*(\d[\d,]*)\s*(?:kWh\s*)?(?:and|-|to)\s*(\d[\d,]*)/i))) return { min: num(m[1]), max: num(m[2]) };
  if ((m = s.match(/(\d[\d,]*)\s*(?:kWh\s*)?(?:-|to|through)\s*(\d[\d,]*)\s*kWh/i))) return { min: num(m[1]), max: num(m[2]) };
  if ((m = s.match(/(?:>=|at least|greater than or equal to|equal to or greater than|above or equal to|equal to or (?:more|above) than|minimum of|no less than)\s*(\d[\d,]*)/i))) w.min = num(m[1]);
  else if ((m = s.match(/(\d[\d,]*)\s*kWh\s*(?:or|and)\s*(?:more|greater|above|higher|over)/i))) w.min = num(m[1]);
  else if ((m = s.match(/(?:>|greater than|more than|exceeds?|exceeding|above|over|in excess of)\s*(\d[\d,]*)/i))) w.min = num(m[1]) + 1;
  else if ((m = s.match(/(\d[\d,]*)\s*kWh/i))) w.min = num(m[1]);
  if ((m = s.match(/(?:<=|less than or equal to|equal to or less than|up to|no more than|maximum of)\s*(\d[\d,]*)/i)) && num(m[1]) > (w.min || 0)) w.max = num(m[1]);
  else if ((m = s.match(/(?:<|less than|below|under)\s*(\d[\d,]*)/i)) && num(m[1]) > (w.min || 0)) w.max = num(m[1]) - 1;
  return w;
}
function feeBelow(s) {
  const m = s.match(/(?:<|less than|below|under|fewer than|lower than)\s*(\d[\d,]*)/i) || s.match(/(?:<=|less than or equal to)\s*(\d[\d,]*)/i);
  if (!m) return null;
  return /<=|or equal/i.test(m[0]) ? num(m[1]) + 1 : num(m[1]);
}

// Every price on the page with what it seems to be.
function extractItems(lines, skip) {
  const items = [];
  let label = '';
  for (let i = 0; i < lines.length; i++) {
    if (skip.has(i)) continue;
    const line = lines[i];
    const words = line.replace(/\$?\s*\d[\d,.]*\s*(?:¢|\$)?/g, ' ').replace(/\b(per|kWh|billing|cycle|month|bill|monthly|and|the|a)\b/gi, ' ').replace(/[^A-Za-z]+/g, ' ').trim();
    if (words.length >= 4) label = line;
    else label = (label + ' ' + line).slice(-300);
    let ctx = words.length >= 4 ? line : label;
    // A value whose label sits on the next line (labels centered between two value rows in some layouts).
    const next = lines[i + 1] || '';
    if (words.length < 4 && !/\d/.test(next) && /[A-Za-z]{4,}/.test(next) && next.trim().split(/\s+/).length <= 8) ctx = next;
    const res = [
      { re: new RegExp(NUM + String.raw`\s*¢\s*(?:per|\/|a)?\s*(?:kWh)?`, 'g'), unit: 'c' },
      { re: new RegExp(String.raw`\$\s*(0?)\.(\d{3,})\s*(?:per|\/)\s*kWh`, 'g'), unit: 'd/kwh', special: true },
      { re: new RegExp(String.raw`\$\s*` + NUM + String.raw`\s*(?:\$\s*)?(?:\/|per|each|a)?\s*(?:bill(?:ing)?\s*(?:month|cycle|period)|month|cycle|mo\b)`, 'gi'), unit: '$' },
      { re: new RegExp(NUM + String.raw`\s*\$\s*(?:\/|per)\s*(?:bill(?:ing)?\s*(?:month|cycle|period)|month|cycle)`, 'gi'), unit: '$' },
      { re: new RegExp(String.raw`\$\s*` + NUM + String.raw`\s*per\s*30\s*days`, 'gi'), unit: '$' },
      { re: new RegExp(String.raw`\$\s*` + NUM + String.raw`\s*(?:¢\s*)?(?:cents\s*)?per\s*day`, 'gi'), unit: 'skipday' },
      { re: new RegExp(String.raw`\$\s*` + NUM + String.raw`(?![\d.])`, 'g'), unit: '$?' },
    ];
    const taken = [];
    // A row of three or more cent prices is an average-price table (often the small-commercial one), not a charge.
    const centCount = (line.match(/\d\s*¢/g) || []).length;
    const averagesRow = centCount >= 3 && !/charge|rate|fee|credit/i.test(line.replace(/\(¢ per kWh\)/i, ''));
    for (const { re, unit, special } of res) {
      for (let m; (m = re.exec(line)); ) {
        const s = m.index, e = s + m[0].length;
        if (taken.some(([a, b]) => s < b && e > a)) continue;
        taken.push([s, e]);
        let v = special ? num('0.' + m[2]) : num(m[1] + (m[2] ? '.' + m[2] : ''));
        let u = unit;
        if (special) { v *= 100; u = 'c'; }
        if (u === 'c' && /%/.test(line.slice(e, e + 2))) continue;
        if (u === 'c' && averagesRow) continue;
        const before = line.slice(0, s);
        const after = line.slice(e, e + 140);
        const beforeWords = before.replace(/[^A-Za-z]+/g, ' ').trim();
        const label = (beforeWords.length >= 3 ? before : ctx).trim();
        const near = label + ' ' + after;
        items.push({ unit: u, value: v, decimals: (special ? 0 : (m[2] || '').length), line: i, text: line.trim(), near: near.trim(), label, after, ctx: ctx.trim() });
      }
    }
  }
  return items;
}

// What a price is, judged first by the words just before it on its line (its label), then by the words after
// it (credits and fees are often named after the amount: "$125 credit when ..."), then by the lines above.
function classify(it) {
  const label = it.label;
  const after = it.after.slice(0, 60);
  const la = label + ' ' + after;
  if (it.unit === 'skipday') return 'skip';
  if (/small commercial|demand meter|non.demand|commercial customers/i.test(it.label + ' ' + it.ctx)) return 'skip';
  if (/average/i.test(label) && it.unit === 'c' && !/charge|rate/i.test(label)) return 'skip';
  if (IGNORE.test(la)) return 'skip';
  if (CREDIT_WORDS.test(la) && !RENEWABLE_CREDIT.test(la)) return it.unit === 'c' ? 'kwhcredit' : 'credit';
  if (FEE_WORDS.test(la)) return it.unit === 'c' ? 'skip' : 'fee';
  if (TDU_WORDS.test(label)) return it.unit === 'c' ? 'tduKwh' : 'tduMonth';
  if (/energy|base|usage charge|rate|price/i.test(label)) return it.unit === 'c' ? 'energy' : it.unit === '$?' && !/base|monthly|customer|service|fixed/i.test(label) ? 'skip' : 'base';
  if (TDU_WORDS.test(it.ctx) || TDU_WORDS.test(after)) return it.unit === 'c' ? 'tduKwh' : 'tduMonth';
  if (it.unit === 'c') return 'energy';
  if (it.unit === '$' || /base|monthly|customer charge|service charge|fixed charge|account|meter/i.test(la)) return it.unit === '$?' && !/base|monthly|customer charge|service charge|fixed/i.test(la) ? 'skip' : 'base';
  return 'skip';
}

// Bill credits described in sentences, e.g. "A $125 bill credit will be applied when usage is >= 1,000 kWh".
function proseCredits(flat) {
  const out = [];
  const re = /(?:\$\s?(\d[\d,]*(?:\.\d+)?)\s*(?:\$\s*)?(?:per bill(?:ing)? (?:month|cycle)\s*)?(?:[a-z-]+\s+){0,4}?(?:credit|discount|reward)|(?:credit|discount|reward)s?\s*(?:of|in the amount of|:|=)?\s*\$\s?(\d[\d,]*(?:\.\d+)?))([^.;]{0,260})/gi;
  for (let m; (m = re.exec(flat)); ) {
    const amount = num(m[1] || m[2]);
    const start = Math.max(0, m.index - 160);
    const sentence = flat.slice(start, m.index + m[0].length + 60);
    // The sentence the credit is in, which may name the usage threshold before the amount.
    const sStart = Math.max(flat.lastIndexOf('. ', m.index) + 2, m.index - 200);
    const local = (flat.slice(sStart, m.index) + m[0] + ' ' + flat.slice(m.index + m[0].length, m.index + m[0].length + 60))
      .replace(/500\s*kWh\s*1,?000\s*kWh\s*2,?000\s*kWh/gi, ' ')
      .replace(/^.*(?:components|following):/i, ' ');
    if (RENEWABLE_CREDIT.test(local)) continue;
    if (/one.time|first (?:bill|month|invoice)|after (?:\d+|six|three|twelve) (?:months|billing)|redemption|claim|anniversary|referral|refer a friend|sign.?up bonus|enrollment|loyalty|gift card|total bill credit/i.test(sentence)) continue;
    if (!/kWh/i.test(local)) continue;
    const w = creditWindow(local.replace(/\$\s?\d[\d,.]*/g, ' '));
    if (w.min == null) continue;
    if (amount > 0) out.push({ amount, min: w.min, max: w.max, text: local.trim().slice(0, 200) });
  }
  return out;
}

function proseFees(flat) {
  const out = [];
  const re = /(?:minimum usage|min\.? usage|usage)\s*(?:fee|charge)[^.;]{0,160}?\$\s?(\d[\d,]*(?:\.\d+)?)[^.;]{0,160}|\$\s?(\d[\d,]*(?:\.\d+)?)\s*(?:minimum usage|min\.? usage|usage)\s*(?:fee|charge)[^.;]{0,200}/gi;
  for (let m; (m = re.exec(flat)); ) {
    const amount = num(m[1] || m[2]);
    const below = feeBelow(m[0]);
    if (below && amount > 0) out.push({ amount, below, text: m[0].trim().slice(0, 200) });
  }
  return out;
}

const uniqBy = (arr, key) => { const s = new Set(); return arr.filter((x) => { const k = key(x); if (s.has(k)) return false; s.add(k); return true; }); };

// Parse: returns { averages, components, candidates } — components are the raw readings, candidates the plans to try.
function parseEfl(rawText) {
  const text = normalize(rawText);
  const lines = text.split('\n');
  const averages = findAverages(lines);
  const skip = new Set();
  if (averages) for (const k of averages.lines) skip.add(k);
  const items = extractItems(lines, skip).map((it) => ({ ...it, kind: classify(it) }));
  const flat = lines.map((l) => l.trim()).join(' ').replace(/\s+/g, ' ');

  const energy = [];
  const base = [];
  const tduKwh = [];
  const tduMonth = [];
  let credits = [];
  let fees = [];
  const kwhCredits = [];
  for (const it of items) {
    if (it.kind === 'energy') energy.push({ cents: it.value, range: rangeOf(it.near), day: DAY_WORDS.test(it.near), night: NIGHT_WORDS.test(it.near), text: it.text });
    else if (it.kind === 'base') base.push(it.value);
    else if (it.kind === 'tduKwh') tduKwh.push(it.value);
    else if (it.kind === 'tduMonth') tduMonth.push(it.value);
    else if (it.kind === 'credit') {
      const w = creditWindow(it.near.replace(/\$\s?\d[\d,.]*/g, ' ') + ' ' + (lines[it.line + 1] || ''));
      if (w.min != null && it.value > 0) credits.push({ amount: it.value, min: w.min, max: w.max, text: it.text });
      // A credit with no usage threshold, such as an autopay or paperless discount, applies every month.
      else if (it.value > 0 && it.value < 50 && /auto.?pay|paperless|e.?bill|ebill|loyalty|monthly/i.test(it.near)) credits.push({ amount: it.value, min: 0, max: null, condition: /auto.?pay/i.test(it.near) ? 'autopay' : /paperless|bill/i.test(it.near) ? 'paperless' : 'monthly', text: it.text });
    } else if (it.kind === 'kwhcredit') {
      const w = creditWindow(it.near.replace(/\d[\d,.]*\s*¢/g, ' '));
      kwhCredits.push({ cents: it.value, min: w.min || 0, max: w.max, text: it.text });
    } else if (it.kind === 'fee') {
      const below = feeBelow(it.near + ' ' + (lines[it.line + 1] || ''));
      if (below && it.value > 0) fees.push({ amount: it.value, below, text: it.text });
    }
  }
  credits = uniqBy([...credits, ...proseCredits(flat)], (c) => `${c.amount}|${c.min}|${c.max}`);
  // Same amount and threshold read twice with and without a max: keep the more specific one.
  credits = credits.filter((c) => !(c.max == null && credits.some((o) => o !== c && o.amount === c.amount && o.min === c.min && o.max != null)));
  fees = uniqBy([...fees, ...proseFees(flat)], (f) => `${f.amount}|${f.below}`);
  // "Greater than 1,000 kWh" usually means 1,000 or more on the EFL itself; keep both readings for the check.
  for (const c of [...credits]) if (c.min && c.min % 10 === 1) credits.push({ ...c, min: c.min - 1, alt: true });

  // Time-of-use share stated on the EFL ("assumes that 35% of the Average Monthly Use occurs during ... nights").
  let touShare = null;
  const sm = flat.match(/(\d{1,2}(?:\.\d+)?)\s*%\s*(?:of\s*(?:the\s*|your\s*|total\s*|average\s*)*(?:monthly\s*)?(?:use|usage|consumption|kWh)|(?:consumption|usage)\s*(?:during|in|on))[^.]{0,160}/i);
  if (sm) touShare = { pct: num(sm[1]) / 100, night: NIGHT_WORDS.test(sm[0]), day: DAY_WORDS.test(sm[0]) && !NIGHT_WORDS.test(sm[0]) };
  // Usage in some hours is free (its energy charge is credited back), e.g. "Day Hours" or "free nights".
  const freeHours = /credit for (?:the )?energy charges? (?:resulting from|for) (?:energy )?(?:consumed|used)|free (?:nights|weekends|days|hours|power)|no energy charge (?:during|for)/i.test(flat);
  // Only above a threshold: "The Energy Charge is only applicable to usage above 1000 kWh".
  const om = flat.match(/energy charge is only (?:applicable|charged|billed) (?:to|for|on) (?:usage|kWh)? ?(?:above|over|in excess of|greater than) (\d[\d,]*)/i);
  const energyAbove = om ? num(om[1]) : null;
  // A one-time fee the EFL spreads over the averages: "1/12 of this set up cost is included in the average prices".
  let oneTime = null;
  const ot = flat.match(/one.time[^$.]{0,80}\$\s?(\d[\d,]*(?:\.\d+)?)[^.]{0,120}\.\s*[^.]{0,40}1\/12 of (?:this|the)/i);
  if (ot) oneTime = num(ot[1]);

  return {
    averages,
    components: {
      base: uniqNums(base), energy: uniqBy(energy, (e) => `${e.cents}|${JSON.stringify(e.range)}|${e.day}|${e.night}`),
      tduKwh: uniqNums(tduKwh), tduMonth: uniqNums(tduMonth), credits, fees, kwhCredits: uniqBy(kwhCredits, (c) => `${c.cents}|${c.min}`), touShare, freeHours, energyAbove, oneTime,
    },
    date: eflDate(text),
    text,
  };
}
const uniqNums = (a) => [...new Set(a)];

// The EFL's own date (ISO), from the first date-looking text near the top: "Date: 11/13/2026",
// "December 22, 2026", "2026-12-22", "01-Sep-2026", "December 11th, 2026".
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function eflDate(text) {
  const head = text.split('\n').slice(0, 25).join(' ');
  const iso = (y, m, d) => (y >= 2020 && y <= 2035 && m >= 1 && m <= 12 && d >= 1 && d <= 31 ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null);
  let m;
  if ((m = head.match(/\b(\d{1,2})\/(\d{1,2})\/(20\d\d)\b/))) return iso(+m[3], +m[1], +m[2]);
  if ((m = head.match(/\b(20\d\d)-(\d{2})-(\d{2})\b/))) return iso(+m[1], +m[2], +m[3]);
  if ((m = head.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)/i))) return iso(+m[3], MON[m[1].toLowerCase()], +m[2]);
  if ((m = head.match(/\b(\d{1,2})[- ](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[- ](20\d\d)/i))) return iso(+m[3], MON[m[2].toLowerCase()], +m[1]);
  return null;
}

// Tolerance for matching a stated average shown with d decimals (half the last digit, plus rounding slack).
const tol = (d) => 0.5 * Math.pow(10, -d) + 0.011;

function check(plan, averages, tdu) {
  const kw = [500, 1000, 2000];
  const got = kw.map((k) => averageCents(plan, k, tdu));
  const ok = got.every((g, i) => Math.abs(g - averages.values[i]) <= tol(averages.decimals[i]));
  const ok2 = ok || got.every((g, i) => Math.abs(g * 1.001667 - averages.values[i]) <= tol(averages.decimals[i]));
  return { ok: ok2, assessment: !ok && ok2, got: got.map((g) => Math.round(g * 1000) / 1000) };
}

function* subsets(arr, maxSize) {
  const n = arr.length;
  for (let size = 0; size <= Math.min(n, maxSize); size++) {
    const idx = [...Array(size).keys()];
    if (size === 0) { yield []; continue; }
    while (true) {
      yield idx.map((i) => arr[i]);
      let k = size - 1;
      while (k >= 0 && idx[k] === n - size + k) k--;
      if (k < 0) break;
      idx[k]++;
      for (let j = k + 1; j < size; j++) idx[j] = idx[j - 1] + 1;
    }
  }
}

// Builds the energy part of a plan from the energy readings: tiers if they have ranges, time of use if they're
// labeled day/night, otherwise a single flat rate (or the sum of several, e.g. energy + a per-kWh adder).
function energyOptions(energy, touShare, c = {}) {
  const opts = [];
  const flats = energy.filter((e) => !e.range);
  if (c.energyAbove && flats.length) opts.push({ energy: [{ from: 0, to: c.energyAbove, cents: 0 }, { from: c.energyAbove, to: null, cents: flats[0].cents }], how: `energy charge only above ${c.energyAbove} kWh` });
  if (touShare && c.freeHours && flats.length) {
    for (const share of [touShare.pct, 1 - touShare.pct]) opts.push({ tou: { shares: [{ share, cents: 0, free: true }, { share: 1 - share, cents: flats[0].cents }] }, energy: [], how: `free hours at ${Math.round(share * 100)}% of use, share from EFL` });
  }
  const tiered = energy.filter((e) => e.range);
  if (tiered.length >= 2) {
    const sorted = [...tiered].sort((a, b) => a.range.from - b.range.from);
    const tiers = sorted.map((e, i) => ({ from: e.range.from, to: e.range.to != null ? e.range.to : (sorted[i + 1] ? sorted[i + 1].range.from : null), cents: e.cents }));
    if (tiers[0].from === 0) opts.push({ energy: tiers, how: 'tiers' });
  }
  const day = energy.filter((e) => e.day && !e.night);
  const night = energy.filter((e) => e.night);
  if (day.length && night.length && touShare) {
    const p = touShare.pct;
    const nShare = touShare.day ? 1 - p : p;
    opts.push({ tou: { shares: [{ share: 1 - nShare, cents: day[0].cents }, { share: nShare, cents: night[0].cents }] }, energy: [], how: 'time of use, share from EFL' });
  }
  const flat = energy.filter((e) => !e.range);
  for (const e of flat) opts.push({ energy: [{ from: 0, to: null, cents: e.cents }], how: 'flat' });
  if (flat.length >= 2) opts.push({ energy: [{ from: 0, to: null, cents: flat.reduce((s, e) => s + e.cents, 0) }], how: 'sum of per-kWh charges' });
  if (flat.length >= 3) for (const pair of subsets(flat, 2)) if (pair.length === 2) opts.push({ energy: [{ from: 0, to: null, cents: pair[0].cents + pair[1].cents }], how: 'sum of two per-kWh charges' });
  return opts;
}

// Tries readings in order of how direct they are, returning the first that reproduces all three averages.
function resolve(parsed, tduTable, opts = {}) {
  const { averages, components: c } = parsed;
  if (!averages) return { ok: false, reason: 'no average prices found' };
  const eOpts = energyOptions(c.energy, c.touShare, c);
  if (!eOpts.length) return { ok: false, reason: 'no energy charge found' };
  let baseOpts = c.base.length ? [...new Set([c.base.reduce((a, b) => a + b, 0), ...c.base, 0])] : [0];
  if (c.oneTime) baseOpts = [...baseOpts.map((b) => +(b + c.oneTime / 12).toFixed(4)), ...baseOpts];
  const tduOpts = [];
  if (c.tduKwh.length) {
    for (const k of c.tduKwh) for (const m of c.tduMonth.length ? c.tduMonth : [0]) tduOpts.push({ tdu: { monthly: m, perKwh: k }, how: 'TDU from EFL' });
  }
  if (tduTable) tduOpts.push({ tdu: tduTable, how: 'TDU from shared table' });
  if (!tduOpts.length) tduOpts.push({ tdu: { monthly: 0, perKwh: 0 }, how: 'no TDU found' });
  // Readings of a credit and its "or equal" twin never apply together; the plain reading is tried first.
  const twins = (set) => set.some((x) => x.alt && set.some((y) => !y.alt && y.amount === x.amount && y.min === x.min + 1));
  const altCount = (set) => set.filter((x) => x.alt).length;
  const creditSets = [...subsets(c.credits, 3)].filter((set) => !twins(set)).sort((a, b) => b.length - a.length || altCount(a) - altCount(b));
  const fullCredits = c.credits.filter((x) => !x.alt).length;
  const feeSets = [...subsets(c.fees, 2)].sort((a, b) => b.length - a.length);
  const kcSets = [...subsets(c.kwhCredits, 1)].sort((a, b) => a.length - b.length);
  let tries = 0;
  for (const t of tduOpts) {
    for (const e of eOpts) {
      for (const b of baseOpts) {
        for (const cs of creditSets) {
          for (const fs of feeSets) {
            for (const kc of kcSets) {
              if (++tries > 20000) return { ok: false, reason: 'too many readings' };
              const plan = { base: b, energy: e.energy, tou: e.tou, credits: cs.map(strip), fees: fs.map(strip), perKwhCredits: kc.map(strip), tdu: t.tdu };
              const r = check(plan, averages);
              if (r.ok) {
                const notes = [e.how, t.how];
                if (cs.length < fullCredits) notes.push(`${fullCredits - cs.length} credit reading(s) left out`);
                if (altCount(cs)) notes.push('credit threshold read as "or more" to match the averages');
                if (fs.length < c.fees.length) notes.push(`${c.fees.length - fs.length} fee reading(s) left out`);
                if (b !== baseOpts[0]) notes.push('base charge chosen among readings');
                if (r.assessment) notes.push('averages include PUC assessment');
                return { ok: true, plan, got: r.got, notes, direct: tries === 1 };
              }
            }
          }
        }
      }
    }
  }
  // The EFL prints no delivery charges of its own and the shared table doesn't fit (the EFL predates the
  // current TDU rates): fit the two delivery numbers to the averages. Two unknowns, three averages: a weaker
  // check, reported separately.
  if (!c.tduKwh.length && opts.allowFit) {
    const kw = [500, 1000, 2000];
    for (const e of eOpts) for (const b of baseOpts) for (const cs of creditSets) for (const fs of feeSets) {
      const plan = { base: b, energy: e.energy, tou: e.tou, credits: cs.map(strip), fees: fs.map(strip), perKwhCredits: [], tdu: { monthly: 0, perKwh: 0 } };
      const resid = kw.map((k, i) => (averages.values[i] * k) / 100 - (averageCents(plan, k) * k) / 100);
      // least squares for resid = M + K * k / 100
      const xs = kw.map((k) => k / 100), n = 3;
      const mx = xs.reduce((a, b) => a + b) / n, my = resid.reduce((a, b) => a + b) / n;
      const K = xs.reduce((s2, x, i) => s2 + (x - mx) * (resid[i] - my), 0) / xs.reduce((s2, x) => s2 + (x - mx) ** 2, 0);
      const M = my - K * mx;
      if (!(K > 2 && K < 11 && M >= 0 && M < 15)) continue;
      const fitted = { ...plan, tdu: { monthly: +M.toFixed(2), perKwh: +K.toFixed(4) } };
      const r = check(fitted, averages);
      if (r.ok) return { ok: true, plan: fitted, got: r.got, notes: [e.how, 'TDU not printed on the EFL; fitted to the averages (weaker check)'], direct: false, weak: true };
    }
  }
  // Time of use with no stated share: solve for the share that fits, if one exists. Two rates, one unknown,
  // three averages to match, so a fit is still a real check.
  const day = c.energy.filter((x) => !x.night), night = c.energy.filter((x) => x.night);
  if (day.length && night.length) {
    for (const t of tduOpts) for (const b of baseOpts) for (let s = 0; s <= 100; s++) {
      const plan = { base: b, energy: [], tou: { shares: [{ share: 1 - s / 100, cents: day[0].cents }, { share: s / 100, cents: night[0].cents }] }, credits: [], fees: [], perKwhCredits: [], tdu: t.tdu };
      const r = check(plan, averages);
      if (r.ok) return { ok: true, plan, got: r.got, notes: [`time of use, night share ${s}% fitted to the averages`, t.how], direct: false };
    }
  }
  const first = { base: baseOpts[0], energy: eOpts[0].energy, tou: eOpts[0].tou, credits: c.credits.map(strip), fees: c.fees.map(strip), perKwhCredits: [], tdu: tduOpts[0].tdu };
  return { ok: false, reason: 'averages do not match', plan: first, got: check(first, averages).got };
}
const strip = ({ text, ...rest }) => rest;

// The cancellation fee in the label's disclosure chart ("Do I have a termination fee...? Yes, $150.00"), written as the
// state's list writes it: "150.00" or "20.00 per month remaining". Null unless the row holds exactly one amount.
// The chart's two columns run together in the text, so the row is read from "Contract Term" to the next question.
function labelFee(rawText) {
  const t = String(rawText || '').replace(/\s+/g, ' ');
  const m = t.match(/Contract Term\b(.{0,600}?)Can (?:my|the|your) price change(.{0,60})/i);
  if (!m || !/termination fee/i.test(m[1])) return null;
  const amounts = [...new Set([...m[1].matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)/g)].map((x) => parseFloat(x[1].replace(/,/g, ''))))];
  if (amounts.length !== 1) return null;
  const monthly = /(?:each|every|per)\s(?:\w+\s){0,2}month|months? (?:remaining|left)|remaining (?:\w+\s)?months?/i.test(m[1] + m[2]);
  return amounts[0].toFixed(2) + (monthly ? ' per month remaining' : '');
}

module.exports = { labelFee, eflDate, parseEfl, resolve, check, normalize, findAverages, creditWindow, feeBelow, rangeOf, proseCredits, tol };
