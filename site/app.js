// Power Plan Check: prices every plan against the household's 12 months of usage, in the browser.
// Uses cost.js (PPCCost) for the math, the same code the data build and tests use.
/* global PPCCost, PPCOffers */
(function () {
  'use strict';
  const C = PPCCost;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (x) => (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const money2 = (x) => '$' + x.toFixed(2);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const TX_AREAS = [
    { key: 'oncor', name: 'Oncor', where: 'Dallas–Fort Worth, Waco, Tyler, Killeen, Midland–Odessa and much of north and west Texas' },
    { key: 'centerpoint', name: 'CenterPoint', where: 'Houston and surrounding area' },
    { key: 'aep-central', name: 'AEP Texas Central', where: 'Corpus Christi, Laredo, Victoria, McAllen and the Rio Grande Valley' },
    { key: 'aep-north', name: 'AEP Texas North', where: 'Abilene, San Angelo, Alpine, Vernon' },
    { key: 'tnmp', name: 'Texas-New Mexico Power (TNMP)', where: 'League City, Texas City, Lewisville, Pecos and others' },
    { key: 'lubbock', name: 'Lubbock Power & Light', where: 'Lubbock' },
  ];
  const STORE = 'ppc:v1';
  const data = {};
  const state = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ st: $('#state').value, area: $('#area').value, months: readMonths(), annual: $('#annual').value, opts: state.opts })); } catch { /* private mode */ }
  }
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 2600); }

  async function getJson(name) {
    if (!data[name]) data[name] = fetch('data/' + name).then((r) => { if (!r.ok) throw new Error(name + ': ' + r.status); return r.json(); });
    return data[name];
  }

  // The 12 months shown are the next 12 calendar months, so they can be matched with known rate periods.
  const start = new Date();
  start.setDate(1);
  start.setMonth(start.getMonth() + 1);
  const monthDates = Array.from({ length: 12 }, (_, i) => new Date(start.getFullYear(), start.getMonth() + i, 15));
  const order = monthDates.map((d) => d.getMonth());

  function buildMonths() {
    $('#months').innerHTML = monthDates.map((d, i) => `<label>${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}<input type="number" min="0" max="20000" step="1" inputmode="numeric" data-i="${i}" aria-label="kWh in ${MONTHS[d.getMonth()]} ${d.getFullYear()}"></label>`).join('');
  }
  // Inputs are in next-12-months order; stored by calendar month (Jan..Dec) so a saved year still fits next year.
  function readMonths() {
    const byCal = Array(12).fill(0);
    document.querySelectorAll('#months input').forEach((el) => { byCal[order[+el.dataset.i]] = Math.max(0, Math.round(+el.value || 0)); });
    return byCal;
  }
  function writeMonths(byCal) {
    document.querySelectorAll('#months input').forEach((el) => { el.value = byCal[order[+el.dataset.i]] || ''; });
  }
  const usageInOrder = () => { const byCal = readMonths(); return order.map((m) => byCal[m]); };

  function fillTypical() {
    const profile = $('#state').value === 'TX' ? 'texas' : 'north';
    writeMonths(C.profileMonths(Math.max(1200, +$('#annual').value || 12000), profile));
    $('#profileNote').textContent = profile === 'texas' ? 'Shape: a typical Texas home (hot summers).' : 'Shape: a typical northern home (winter and summer peaks).';
    save();
    render();
  }

  async function setupArea() {
    const st = $('#state').value;
    const sel = $('#area');
    if (st === 'TX') {
      sel.innerHTML = TX_AREAS.map((a) => `<option value="${a.key}">${esc(a.name)}</option>`).join('');
      $('#areaLabel').firstChild.textContent = 'Delivery company (on your bill) ';
    } else {
      const d = await getJson('default-rates.json');
      const s = d.states.find((x) => x.state === st);
      sel.innerHTML = s.utilities.length ? s.utilities.map((u) => `<option value="${u.key}">${esc(u.name)}</option>`).join('') : '<option value="">Not collected yet</option>';
      $('#areaLabel').firstChild.textContent = 'Utility (on your bill) ';
    }
    if (state.area && [...sel.options].some((o) => o.value === state.area)) sel.value = state.area;
    areaNote();
  }
  function areaNote() {
    const st = $('#state').value;
    const a = TX_AREAS.find((x) => x.key === $('#area').value);
    $('#areaNote').textContent = st === 'TX' && a ? `Serves ${a.where}. Your delivery company is printed on your bill; it doesn't change when you switch plans.` : '';
  }

  // ---------- Texas ----------
  function txPriced(d, area, months) {
    const tdu = d.tdu[area];
    return d.plans.filter((p) => p.tdu === area && p.terms).map((p) => {
      const y = C.yearCost(p.terms, months, tdu);
      const missed = [];
      for (const cr of p.terms.credits || []) {
        if (!cr.min) continue;
        const n = months.filter((k) => k < cr.min || (cr.max != null && k > cr.max)).length;
        if (n) missed.push({ amount: cr.amount, min: cr.min, max: cr.max, months: n });
      }
      const feeMonths = (p.terms.fees || []).map((f) => ({ ...f, months: months.filter((k) => k < f.below).length })).filter((f) => f.months);
      const kwh = months.reduce((a, b) => a + b, 0);
      return { p, total: y.total, per: y.months, avg: (y.total * 100) / kwh, missed, feeMonths };
    });
  }

  function flagsHtml(x) {
    const p = x.p, out = [];
    for (const m of x.missed) out.push(`<span class="flag bad" title="This plan's price depends on a $${m.amount} bill credit at ${m.min.toLocaleString()}${m.max ? '–' + m.max.toLocaleString() : '+'} kWh. Your usage misses it in ${m.months} month(s).">Misses its $${m.amount} credit in ${m.months} of 12 months</span>`);
    if (!x.missed.length && (p.terms.credits || []).some((c) => c.min)) out.push('<span class="flag warn" title="You get the bill credit every month at your usage, but a lower-usage month would lose it.">Depends on a bill credit</span>');
    for (const f of x.feeMonths) out.push(`<span class="flag bad">$${f.amount} minimum-usage fee in ${f.months} month(s)</span>`);
    if (p.termMonths && p.termMonths < 12) out.push(`<span class="flag warn" title="Priced as if this rate held all year. After ${p.termMonths} months the rate is unknown.">Only ${p.termMonths}-month term</span>`);
    if (p.rateType === 'Variable') out.push('<span class="flag warn" title="The price can change any month.">Variable rate</span>');
    if (p.terms.tou) out.push(`<span class="flag info" title="Priced at the share of use in each time period that the facts label assumes. Your own share may differ.">Time of use</span>`);
    if (p.prepaid) out.push('<span class="flag info">Prepaid</span>');
    if (p.check && p.check.weak) out.push('<span class="flag info" title="This label prints no delivery charges; its terms were checked with fitted ones, a weaker check.">Weaker check</span>');
    for (const c of p.terms.credits || []) if (!c.min && c.condition) out.push(`<span class="flag info" title="The price includes a $${c.amount} monthly credit that you get only with ${c.condition}.">Needs ${esc(c.condition)} for $${c.amount} credit</span>`);
    return out.join(' ');
  }
  function termsText(t) {
    const parts = [];
    if (t.base) parts.push(`base ${money2(t.base)}/month`);
    if (t.tou) parts.push('energy ' + t.tou.shares.map((s) => `${s.cents}¢ for ${Math.round(s.share * 100)}% of use`).join(', '));
    else if ((t.energy || []).length === 1) parts.push(`energy ${t.energy[0].cents}¢/kWh`);
    else parts.push('energy ' + t.energy.map((e) => `${e.cents}¢ for ${e.from}–${e.to == null ? '' : e.to} kWh`).join(', '));
    for (const c of t.credits || []) parts.push(c.min ? `$${c.amount} credit at ${c.min}${c.max ? '–' + c.max : '+'} kWh` : `$${c.amount} monthly credit${c.condition ? ' (' + c.condition + ')' : ''}`);
    for (const f of t.fees || []) parts.push(`$${f.amount} fee under ${f.below} kWh`);
    for (const c of t.perKwhCredits || []) parts.push(`${c.cents}¢/kWh credit at ${c.min}+ kWh`);
    return parts.join('; ');
  }

  async function renderTexas(months) {
    const d = await getJson('texas-plans.json');
    const area = $('#area').value;
    const o = state.opts || (state.opts = { short: false, variable: false, prepaid: true, tou: true, all: false });
    const priced = txPriced(d, area, months);
    const shown = priced.filter((x) => (o.short || !(x.p.termMonths && x.p.termMonths < 12)) && (o.variable || x.p.rateType !== 'Variable') && (o.prepaid || !x.p.prepaid) && (o.tou || !x.p.terms.tou));
    shown.sort((a, b) => a.total - b.total);
    const ad = [...shown].sort((a, b) => a.p.csvCents[1] - b.p.csvCents[1]);
    const adRank = new Map(ad.map((x, i) => [x.p.id, i + 1]));
    const inArea = d.plans.filter((p) => p.tdu === area);
    const unpriced = inArea.filter((p) => !p.terms);
    const tdu = d.tdu[area];
    const kwh = months.reduce((a, b) => a + b, 0);
    let html = '';
    if (shown.length) {
      const best = shown[0], adBest = ad[0];
      html += `<div class="summary"><p><b>Cheapest for you:</b> ${esc(best.p.rep)} · ${esc(best.p.product)}, about <b>${money(best.total)}</b> a year (${best.avg.toFixed(1)}¢ per kWh, all in).</p>`;
      if (adBest.p.id !== best.p.id) html += `<p><b>Looks cheapest on Power to Choose</b> (at exactly 1,000 kWh): ${esc(adBest.p.rep)} · ${esc(adBest.p.product)}, advertised at ${adBest.p.csvCents[1]}¢. At your usage it would cost <b>${money(adBest.total)}</b> a year, <b>${money(adBest.total - best.total)} more</b>, and it ranks #${shown.indexOf(adBest) + 1} of ${shown.length} for you.</p>`;
      html += `<p class="note">${shown.length} plans priced for ${esc(TX_AREAS.find((a) => a.key === area).name)} at ${kwh.toLocaleString()} kWh a year. Delivery charges for everyone: ${money2(tdu.monthly)} a month + ${tdu.perKwh}¢ per kWh (${esc(tdu.source)}${tdu.asOf ? ', ' + esc(tdu.asOf) : ''}). Taxes not included. Plan list from Power to Choose, ${esc(d.fetched)}.</p></div>`;
    }
    html += `<div class="filters">
      <label><input type="checkbox" data-o="short" ${o.short ? 'checked' : ''}> Include terms under 12 months</label>
      <label><input type="checkbox" data-o="variable" ${o.variable ? 'checked' : ''}> Include variable rates</label>
      <label><input type="checkbox" data-o="prepaid" ${o.prepaid ? 'checked' : ''}> Include prepaid</label>
      <label><input type="checkbox" data-o="tou" ${o.tou ? 'checked' : ''}> Include time-of-use</label></div>`;
    const list = o.all ? shown : shown.slice(0, 25);
    html += `<table class="plans"><thead><tr><th>#</th><th>Plan</th><th class="n">Your year</th><th class="n">For you</th><th class="n">Advertised<br>at 1,000 kWh</th><th>Watch out</th></tr></thead><tbody>`;
    list.forEach((x, i) => {
      const p = x.p;
      html += `<tr><td class="n">${i + 1}</td><td><details><summary><b>${esc(p.rep)}</b> · ${esc(p.product)}<br><span class="note">${p.termMonths ? p.termMonths + ' months' : 'month to month'}${p.cancelFee && +p.cancelFee ? ' · $' + esc(p.cancelFee) + ' to cancel' : ''}${p.renewablePct ? ' · ' + p.renewablePct + '% renewable' : ''}</span></summary>
        <p class="note">${esc(termsText(p.terms))}. <a href="${esc(p.efl)}" rel="noopener noreferrer" target="_blank">Facts label</a>${p.enroll ? ` · <a href="${esc(p.enroll)}" rel="noopener noreferrer" target="_blank">Provider's sign-up page</a>` : ''}</p>
        <table class="mini"><tr>${months.map((_, j) => `<th>${MONTHS[monthDates[j].getMonth()]}</th>`).join('')}</tr><tr>${months.map((k) => `<td>${k}</td>`).join('')}</tr><tr>${x.per.map((c) => `<td>${money(c)}</td>`).join('')}</tr></table>
        <p class="note">Checked: these terms give ${p.check.recomputed.join('¢, ')}¢ at 500, 1,000 and 2,000 kWh; the label says ${p.eflCents.join('¢, ')}¢.${p.csvMatchesEfl ? '' : ' The label differs from the price listed on Power to Choose, so one of them may be out of date.'}${p.tduGap1000 >= 0.05 ? ` This label uses older delivery charges than today's, so its advertised prices are about ${p.tduGap1000.toFixed(2)}¢ per kWh too low; it's priced here with today's.` : ''}${p.eflDate ? ` Label dated ${esc(p.eflDate)}.` : ''}</p></details></td>
        <td class="n">${money(x.total)}</td><td class="n">${x.avg.toFixed(1)}¢</td><td class="n">${p.csvCents[1]}¢ <span class="note">(#${adRank.get(p.id)})</span></td><td>${flagsHtml(x)}</td></tr>`;
    });
    html += '</tbody></table>';
    if (!o.all && shown.length > 25) html += `<button type="button" class="ghost" id="showAll">Show all ${shown.length}</button>`;
    // The plans that look cheapest on Power to Choose (sorted by the 1,000 kWh price), and what they'd cost you.
    const lure = ad.slice(0, 5);
    html += `<h3>The plans that look cheapest on Power to Choose</h3><p class="note">Power to Choose sorts by the price at exactly 1,000 kWh. Here's what those plans would cost you.</p><table class="plans"><thead><tr><th>Plan</th><th class="n">Advertised</th><th class="n">Your year</th><th class="n">Rank for you</th><th>Why</th></tr></thead><tbody>${lure.map((x) => `<tr><td><b>${esc(x.p.rep)}</b> · ${esc(x.p.product)}</td><td class="n">${x.p.csvCents[1]}¢</td><td class="n">${money(x.total)}</td><td class="n">#${shown.indexOf(x) + 1}</td><td>${flagsHtml(x) || '<span class="note">Simple pricing</span>'}</td></tr>`).join('')}</tbody></table>`;
    if (unpriced.length) {
      const dips = unpriced.filter((p) => p.csvDip >= 2);
      html += `<details class="unpriced"><summary>${unpriced.length} plans in this area couldn't be priced${dips.length ? `, ${dips.length} of them with signs of a bill credit at 1,000 kWh` : ''}</summary><p class="note">Their facts label couldn't be downloaded or read, or the terms read from it didn't reproduce its own prices. They're left out rather than guessed.</p><ul>${unpriced.map((p) => `<li>${esc(p.rep)} · ${esc(p.product)}: advertised ${p.csvCents.join('¢ / ')}¢ at 500 / 1,000 / 2,000 kWh${p.csvDip >= 2 ? ' <span class="flag bad">1,000 kWh price far below the others: likely a bill credit</span>' : ''} · <a href="${esc(p.efl)}" rel="noopener noreferrer" target="_blank">facts label</a> <span class="note">(${esc(p.parseError)})</span></li>`).join('')}</ul></details>`;
    }
    $('#results').innerHTML = html;
    state.lastTexas = { area, shown, ad, tdu, d };
  }

  // ---------- Other states ----------
  function rateFor(util, date) {
    const iso = date.toISOString().slice(0, 10);
    return (util.periods || []).find((p) => (!p.from || p.from <= iso) && (!p.to || p.to >= iso)) || null;
  }
  // Ohio's supplier offers, ranked by what each would cost per kWh at this household's usage over the months its
  // price is known, fees included, and compared with the price to compare for the same months.
  function ohioOffers(oh, months, rates, latest) {
    const O = PPCOffers;
    const rows = oh.offers.map((x) => ({ x, c: O.compare(x, months, rates, latest) }));
    const priced = rows.filter((r) => r.c).sort((a, b) => a.c.cents - b.c.cents);
    const unpriced = rows.filter((r) => !r.c);
    const above = priced.filter((r) => r.c.above).length;
    const changing = priced.filter((r) => r.c.changesAfter).length;
    const anyLatest = priced.some((r) => !r.c.allPosted);
    let h = `<h3>${priced.length} supplier offers</h3><p class="note">From PUCO's <a href="${esc(oh.source)}" rel="noopener noreferrer" target="_blank">Apples to Apples chart</a> (checked ${esc(state.ohFetched || '')}). Each offer is priced at your usage for the months its price is known, with its monthly fee, and compared with the price to compare for the same months${anyLatest ? '; where no price to compare is posted yet, with the latest posted one, which will change' : ''}. Rewards and rebates aren't counted.</p>`;
    h += `<p><b>${above}</b> of ${priced.length} cost more than the price to compare at your usage. <b>${changing}</b> have a price that lasts less than a year: a short term, an introductory rate, or a variable rate.</p>`;
    // A price that lasts a month can't be ranked against one that lasts a year, so they're listed apart.
    const yearLong = priced.filter((r) => !r.c.changesAfter);
    const short = priced.filter((r) => r.c.changesAfter);
    h += `<h4>Fixed for a year or more (${yearLong.length})</h4>` + offerTable(yearLong);
    h += `<details class="unpriced"><summary><b>Prices that last less than a year (${short.length})</b>: compared only over the months they last</summary>${offerTable(short)}</details>`;
    if (unpriced.length) h += `<details class="unpriced"><summary>${unpriced.length} offer(s) couldn't be priced</summary><ul>${unpriced.map((r) => `<li>${esc(r.x.supplier)}: ${esc(r.x.unpriced || 'no price listed')}${r.x.details ? ` <span class="note">(${esc(r.x.details)})</span>` : ''}</li>`).join('')}</ul></details>`;
    state.lastOhio = [...yearLong, ...short];
    return h;
  }
  function offerTable(list) {
    let h = `<table class="plans"><thead><tr><th>#</th><th>Supplier</th><th class="n">Listed</th><th class="n">For you</th><th class="n">Price to compare</th><th>Price lasts</th><th>Watch out</th></tr></thead><tbody>`;
    list.forEach((r, i) => {
      const x = r.x, c = r.c, f = [];
      if (c.above) f.push(`<span class="flag bad">More than the price to compare${c.diff != null ? ` (+${money2(c.diff)} over ${c.months} mo.)` : ''}</span>`);
      if (x.rateType === 'variable' && x.introMonths) f.push(`<span class="flag bad">Introductory: becomes a variable price after ${x.introMonths} month${x.introMonths > 1 ? 's' : ''}</span>`);
      else if (x.rateType === 'variable') f.push('<span class="flag warn">Variable: can change every month</span>');
      else if (c.changesAfter) f.push(`<span class="flag warn">Fixed for only ${c.changesAfter} month${c.changesAfter > 1 ? 's' : ''}</span>`);
      if (x.monthlyFee) f.push(`<span class="flag warn">$${x.monthlyFee}/month fee</span>`);
      if (x.flat) f.push(`<span class="flag warn">$${x.flat.amount} a month covers up to ${x.flat.upTo} kWh</span>`);
      if (x.cancelFee) f.push(`<span class="flag warn">$${x.cancelFee}${x.cancelFeePerMonthLeft ? ' per month left' : ''} to cancel</span>`);
      if (x.gasBundle) f.push('<span class="flag warn">Only if you also buy gas from them</span>');
      if (x.newCustomerOnly) f.push('<span class="flag info">New customers only</span>');
      if (x.promo) f.push('<span class="flag info">Promotion (not counted)</span>');
      const notes = [x.details, x.introDetails && `Introductory price: ${x.introDetails}`, x.cancelDetails && `Cancelling: ${x.cancelDetails}`, x.promo && `Promotion: ${x.promo}`].filter(Boolean);
      h += `<tr><td class="n">${i + 1}</td><td><details><summary><b>${esc(x.supplier)}</b>${x.renewablePct ? ` <span class="note">${x.renewablePct}% renewable</span>` : ''}</summary>${notes.map((t) => `<p class="note">${esc(t)}</p>`).join('')}${x.terms ? `<p class="note"><a href="${esc(x.terms)}" rel="noopener noreferrer" target="_blank">Supplier's terms of service</a></p>` : ''}</details></td>
        <td class="n">${x.cents}¢</td><td class="n">${c.cents.toFixed(2)}¢</td><td class="n">${c.ptcCents == null ? '?' : c.ptcCents.toFixed(2) + '¢'}${c.allPosted ? '' : '<br><span class="note">latest posted</span>'}</td><td>${x.rateType === 'variable' ? (x.introMonths ? `${x.introMonths} mo., then variable` : 'variable') : x.termMonths >= 1 ? `${x.termMonths} mo. fixed` : 'month to month'}</td><td>${f.join(' ')}</td></tr>`;
    });
    return h + '</tbody></table>';
  }

  // ---------- Illinois ----------
  // The past 12 months of the utility's price to compare with each month's adjustment (what utility customers
  // actually paid), statewide figures on suppliers and town aggregation, and the Attorney General's actions.
  // Plug In Illinois's offer and aggregation lists are served from icc.illinois.gov, which asks automated tools
  // not to read it, so they're linked rather than shown.
  const fmtMonth = (m) => `${MONTHS[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`;
  async function illinoisContext(util, s) {
    const [hist, enf] = await Promise.all([getJson(s.historyFile), getJson(s.enforcementFile)]);
    const rows = hist[util.key === 'comed' ? 'comed' : 'ameren'];
    const byCal = readMonths();
    const past = PPCOffers.pastCompare(rows, byCal, { cents: 0 }, 12);
    const last = rows.slice(-12);
    let h = `<h3>What ${esc(util.name)}'s customers actually paid, ${fmtMonth(past.from)} to ${fmtMonth(past.to)}</h3>
      <p class="note">The price to compare plus each month's Purchased Electricity Adjustment, which the utility sets after the fact (a charge when positive, a credit when negative). From Plug In Illinois's <a href="${esc(hist.source)}" rel="noopener noreferrer" target="_blank">historical prices to compare</a>.</p>
      <table class="mini"><tr><th></th>${last.map((r) => `<th>${MONTHS[+r.month.slice(5, 7) - 1]}</th>`).join('')}</tr>
      <tr><td>Price</td>${last.map((r) => `<td>${r.cents}${r.above800 != null ? `/${r.above800}` : ''}</td>`).join('')}</tr>
      <tr><td>Adj.</td>${last.map((r) => `<td>${r.pea > 0 ? '+' : ''}${r.pea}</td>`).join('')}</tr></table>
      <p>At your usage, supply from ${esc(util.name)} over those 12 months would have cost about <b>${money(past.utility)}</b> (${past.kwh ? ((past.utility * 100) / past.kwh).toFixed(2) : '0'}¢ per kWh, adjustment included).${util.key === 'ameren-il' ? ' Ameren\'s rate above 800 kWh applies October to May.' : ''}</p>`;
    if (s.aggregation) h += `<h3>Town programs (municipal aggregation)</h3><p>${esc(s.aggregation.text)} ${s.aggregation.sources.map((x) => `<a href="${esc(x.url)}" rel="noopener noreferrer" target="_blank">${esc(x.by)}</a>`).join(' · ')}</p><p class="note">Your town's current rate is on <a href="${esc(s.aggregation.list)}" rel="noopener noreferrer" target="_blank">Plug In Illinois's list of aggregation communities</a>; enter it below to compare.</p>`;
    h += `<h3>Supplier offers</h3><p class="note">Suppliers post offers on <a href="https://plugin.illinois.gov/your-available-choices/offers-begin.html" rel="noopener noreferrer" target="_blank">Plug In Illinois</a> and must honor those prices. They aren't collected here: the server that provides them (icc.illinois.gov) asks automated tools not to read it. Enter one below.</p>`;
    const banText = (a) => (a.banUntil === 'permanent' ? 'Permanent ban on marketing in Illinois.' : a.banUntil ? `${a.ban} (to ${a.banUntil}).` : a.ban ? `${a.ban}${a.banEndedAbout ? `, which ended about ${a.banEndedAbout}` : ''}.` : '');
    h += `<details class="unpriced"><summary><b>Illinois Attorney General actions against suppliers</b> (${enf.actions.length}, checked ${esc(enf.checked)})</summary><p class="note">${esc(enf.about)}</p><ul>${enf.actions.map((a) => `<li><b>${esc(a.name)}</b>${a.dba ? ` (${esc(a.dba)})` : ''}, ${esc(a.role)}: ${a.type === 'lawsuit' ? `sued ${esc(a.date)}, pending as of ${esc(enf.checked)}` : `${esc(a.type)} ${esc(a.date)}${a.amount ? `, $${(a.amount / 1e6).toLocaleString('en-US')} million` : ''}`}. ${esc(a.summary)} ${esc(banText(a))} <a href="${esc(a.source)}" rel="noopener noreferrer" target="_blank">Release</a></li>`).join('')}</ul><p class="note">${esc(enf.earlierSettled.text)} ${enf.earlierSettled.names.map(esc).join(', ')}. ${esc(enf.total.text)}</p></details>`;
    return { html: h, rows, byCal, enf, util };
  }
  function illinoisOffer(il, c, f, supplier) {
    const pastEl = $('#offerPast'), warnEl = $('#offerWarn');
    if (c) {
      const p = PPCOffers.pastCompare(il.rows, il.byCal, { cents: c, monthlyFee: f }, 12);
      pastEl.innerHTML = `Over the last 12 months (${fmtMonth(p.from)} to ${fmtMonth(p.to)}), at your usage, this price would have cost <b>${money(p.offer)}</b> vs <b>${money(p.utility)}</b> on ${esc(il.util.name)}'s rate with its adjustments: <b>${money(Math.abs(p.diff))} ${p.diff > 0 ? 'more' : 'less'}</b>. The past doesn't set future prices, but it shows how the offer compares with what utility customers really paid.`;
    } else pastEl.textContent = '';
    const hits = PPCOffers.matchActions(supplier, il.enf);
    warnEl.innerHTML = hits.length ? hits.map((x) => (x.kind === 'action'
      ? `<span class="flag bad">Illinois Attorney General: ${x.a.type === 'lawsuit' ? 'lawsuit (allegations, pending) against' : esc(x.a.type) + ' with'} ${esc(x.a.name)}, ${esc(x.a.date)}</span> <a href="${esc(x.a.source)}" rel="noopener noreferrer" target="_blank">read it</a>`
      : `<span class="flag warn">Illinois Attorney General lists ${esc(x.name)} among suppliers it settled with earlier</span> <a href="${esc(il.enf.earlierSettled.source)}" rel="noopener noreferrer" target="_blank">source</a>`)).join('<br>') + `<br><span class="note">${esc(il.enf.matchNote)}</span>` : '';
  }

  async function renderOther(months, st) {
    const d = await getJson('default-rates.json');
    const s = d.states.find((x) => x.state === st);
    const util = s.utilities.find((u) => u.key === $('#area').value);
    let html = '';
    state.lastOhio = null;
    if (s.losses) html += `<p class="callout">${esc(s.losses.text)} <a href="${esc(s.losses.source)}" rel="noopener noreferrer" target="_blank">${esc(s.losses.by)}</a></p>`;
    if (!util) { $('#results').innerHTML = html + `<p>${esc(s.note || 'Not collected yet.')}</p>`; return; }
    // Ohio: the chart pages state the current price to compare; add it when the hand-entered table lacks that period,
    // so newly posted rates reach the site with the weekly refresh.
    let oh = null;
    if (st === 'OH') {
      const ohd = await getJson('oh-offers.json');
      state.ohFetched = ohd.fetched;
      oh = ohd.utilities.find((x) => x.utility === util.key) || null;
      const p = oh && oh.priceToCompare;
      if (p && !(util.periods || []).some((q) => q.from === p.from && q.to === p.to)) util.periods = [...(util.periods || []), { from: p.from, to: p.to, cents: p.cents }];
    }
    const rates = monthDates.map((dt) => rateFor(util, dt));
    const known = rates.map((r) => !!r);
    const ptcCost = months.map((k, i) => (rates[i] ? C.supplyCost(rates[i], k) : null));
    const knownN = known.filter(Boolean).length;
    const ptcTotal = ptcCost.reduce((a, b) => a + (b || 0), 0);
    // When none of the next 12 months has a posted rate (Ohio's periods often end before the next is posted),
    // compare against the latest posted price per kWh instead, and say which period it was for. No dollar totals.
    const latest = [...(util.periods || [])].sort((a, b) => String(b.to || '9999').localeCompare(String(a.to || '9999')))[0];
    const avgKwh = months.reduce((a, b) => a + b, 0) / 12;
    const latestCents = latest ? (C.supplyCost(latest, avgKwh) * 100) / avgKwh : null;
    const periodText = (p) => `${p.from ? p.from : 'until'}${p.from && p.to ? ' to ' : ''}${p.to || (p.from ? ' onward' : '')}`;
    const rateText = (r) => (r.tiers ? r.tiers.map((t) => `${t.cents}¢ (${t.from}–${t.to == null ? '' : t.to} kWh)`).join(', ') : r.cents + '¢');
    html += `<h3>${esc(util.name)}: ${esc(s.term.toLowerCase())}</h3><table class="mini"><tr>${months.map((_, j) => `<th>${MONTHS[monthDates[j].getMonth()]}</th>`).join('')}</tr><tr>${rates.map((r) => `<td>${r ? (r.tiers ? r.tiers.map((t) => t.cents + '¢').join('/') : r.cents + '¢') : '<span class="unk">?</span>'}</td>`).join('')}</tr><tr>${ptcCost.map((c) => `<td>${c == null ? '' : money(c)}</td>`).join('')}</tr></table>`;
    html += `<p class="note">Supply only, from <a href="${esc(util.source || s.source)}" rel="noopener noreferrer" target="_blank">the official source</a>. ${esc(util.note || '')} ${esc(s.note || '')} ${knownN < 12 && knownN > 0 ? `<b>${12 - knownN} month(s) have no published rate yet</b>, so comparisons below cover only the ${knownN} known month(s).` : ''}</p>`;
    if (knownN) html += `<p>On the standard rate, supply for the known months costs about <b>${money(ptcTotal)}</b>.</p>`;
    else if (latest) html += `<p>The latest posted ${esc(s.term.toLowerCase())} is <b>${esc(rateText(latest))}</b>, for ${esc(periodText(latest))}. The price for the months ahead isn't posted yet, so offers are compared with it per kWh only.</p>`;
    if (st === 'MA') {
      const ma = await getJson('ma-offers.json');
      const u = ma.utilities.find((x) => x.utility === util.key);
      if (u) {
        const offers = u.offers.filter((x) => x.cents).map((x) => {
          const cost = months.reduce((a, k, i) => a + (known[i] ? (k * x.cents) / 100 + (x.monthlyFee || 0) : 0), 0);
          const aboveAll = rates.filter(Boolean).every((r) => x.cents > r.cents);
          const aboveNow = rates[0] && x.cents > rates[0].cents;
          return { x, cost, diff: cost - ptcTotal, aboveAll, aboveNow };
        }).sort((a, b) => a.cost - b.cost);
        html += `<p class="note">${offers.length} supplier offers listed on energyswitchma.gov for this utility (checked ${esc(ma.fetched)}). Town programs (municipal aggregation) vary by town and aren't shown; check your town's.</p>`;
        html += `<table class="plans"><thead><tr><th>Supplier</th><th class="n">Price</th><th>Term</th><th class="n">Known months</th><th class="n">vs standard rate</th><th>Watch out</th></tr></thead><tbody>`;
        for (const o of offers) {
          const f = [];
          if (o.aboveAll) f.push('<span class="flag bad">Above the standard rate in every known month</span>');
          else if (o.aboveNow) f.push('<span class="flag warn">Above the current standard rate</span>');
          if (!/fixed/i.test(o.x.structure || '')) f.push(`<span class="flag warn">${esc(o.x.structure || 'Not fixed')}</span>`);
          if (o.x.autoRenew) f.push('<span class="flag warn" title="Renews automatically, often at a higher variable price.">Renews automatically</span>');
          if (o.x.monthlyFee) f.push(`<span class="flag warn">$${o.x.monthlyFee}/month fee</span>`);
          if (o.x.newCustomerOnly) f.push('<span class="flag info">New customers only</span>');
          html += `<tr><td>${esc(o.x.supplier)}${o.x.renewablePct ? ` <span class="note">${o.x.renewablePct}% renewable</span>` : ''}</td><td class="n">${o.x.cents}¢</td><td>${esc(o.x.term)}${o.x.earlyTermination && o.x.earlyTermination !== 'none' ? `<br><span class="note">${esc(o.x.earlyTermination)} to cancel</span>` : ''}</td><td class="n">${money(o.cost)}</td><td class="n ${o.diff > 0 ? 'unk' : ''}">${o.diff > 0 ? '+' : ''}${money(o.diff)}</td><td>${f.join(' ')}</td></tr>`;
        }
        html += '</tbody></table>';
      }
    } else if (st === 'OH' && oh) {
      html += ohioOffers(oh, months, rates, latest);
    }
    let il = null;
    if (st === 'IL') {
      il = await illinoisContext(util, s);
      html += il.html;
    }
    if (st !== 'MA') {
      html += `<div class="offer"><p>${st === 'IL' ? 'Got an offer from a supplier, or want to check your town\'s aggregation rate? Enter it to compare with the utility\'s rate at your usage.' : 'Got an offer from a supplier? Enter it to compare with the standard rate at your usage.'}</p>
        <label>Price (¢ per kWh) <input id="offerC" type="number" step="0.001" min="0" max="100" value="${esc(state.offerC || '')}"></label>
        <label>Monthly fee ($) <input id="offerF" type="number" step="0.01" min="0" max="100" value="${esc(state.offerF || '')}"></label>
        ${st === 'IL' ? `<label>Supplier (optional) <input id="offerS" type="text" maxlength="80" autocomplete="off" value="${esc(state.offerS || '')}"></label>` : ''}
        <p id="offerOut"></p><p id="offerPast"></p><p id="offerWarn"></p></div>`;
    }
    $('#results').innerHTML = html;
    const oc = $('#offerC');
    if (oc) {
      const upd = () => {
        state.offerC = $('#offerC').value; state.offerF = $('#offerF').value;
        if ($('#offerS')) state.offerS = $('#offerS').value;
        const c = +state.offerC, f = +state.offerF || 0;
        if (il) illinoisOffer(il, c, f, state.offerS || '');
        if (!c) { $('#offerOut').textContent = ''; return; }
        if (!knownN) {
          if (latestCents == null) { $('#offerOut').textContent = ''; return; }
          const eff = c + (f * 100) / Math.max(1, avgKwh);
          $('#offerOut').innerHTML = `At your average ${Math.round(avgKwh)} kWh a month, the offer works out to <b>${eff.toFixed(2)}¢</b> per kWh, ${eff > latestCents ? '<b>above</b>' : '<b>below</b>'} the latest posted price to compare (${latestCents.toFixed(2)}¢, ${esc(periodText(latest))}). The next price to compare isn't posted yet, so this can change.`;
          return;
        }
        const cost = months.reduce((a, k, i) => a + (known[i] ? (k * c) / 100 + f : 0), 0);
        const diff = cost - ptcTotal;
        $('#offerOut').innerHTML = `Over the ${knownN} known month(s): <b>${money(cost)}</b> with the offer vs <b>${money(ptcTotal)}</b> on the standard rate: the offer would cost <b>${money(Math.abs(diff))} ${diff > 0 ? 'more' : 'less'}</b>. ${diff > 0 ? '' : 'Check how long the price lasts and what it changes to afterward; many offers renew at a higher variable price.'}`;
      };
      $('#offerC').addEventListener('input', upd);
      $('#offerF').addEventListener('input', upd);
      if ($('#offerS')) $('#offerS').addEventListener('input', upd);
      upd();
    }
    state.lastOther = { s, util, rates, ptcTotal, knownN, latest, rateText, periodText };
  }

  async function render() {
    const months = usageInOrder();
    const st = $('#state').value;
    if (months.reduce((a, b) => a + b, 0) <= 0) { $('#results').innerHTML = '<p class="muted">Enter your monthly use above, or fill in a typical year.</p>'; return; }
    try {
      if (st === 'TX') await renderTexas(months);
      else await renderOther(months, st);
    } catch (e) {
      $('#results').innerHTML = `<p class="unk">Couldn't load the plan data (${esc(e.message)}).</p>`;
    }
  }

  // ---------- Ask your AI ----------
  const QUESTIONS = {
    best: 'Which of these plans is best for my usage? Explain the trade-offs, and anything in the terms I should watch out for.',
    traps: 'Explain, for my month-by-month usage, how the bill credits and minimum-usage fees in these plans change what I would actually pay. Which months hurt?',
    switch: 'I may already be on a plan with a cancellation fee. Help me work out whether switching to one of these would save money after the fee. Ask me for my current plan\'s terms first.',
    default: 'Should I stay with my utility\'s standard rate or take a competitive offer? Consider how long offers last and what they renew at.',
  };
  function prompt() {
    const months = usageInOrder();
    const st = $('#state').value;
    const usage = months.map((k, i) => `${MONTHS[monthDates[i].getMonth()]} ${monthDates[i].getFullYear()}: ${k}`).join(', ');
    const q = QUESTIONS[$('#question').value];
    if (st === 'TX' && state.lastTexas) {
      const { area, shown, ad, tdu, d } = state.lastTexas;
      const pick = [...shown.slice(0, 8)];
      for (const x of ad.slice(0, 3)) if (!pick.includes(x)) pick.push(x);
      const lines = pick.map((x) => `- ${x.p.rep} "${x.p.product}": ${x.p.termMonths || 'month-to-month'} months, cancel fee $${x.p.cancelFee || 0}, ${x.p.rateType}; ${termsText(x.p.terms)}; my 12-month cost about ${money(x.total)}; advertised ${x.p.csvCents.join('/')}¢ at 500/1000/2000 kWh; facts label ${x.p.efl}`);
      return `My home's electricity use (kWh) by month: ${usage}. I'm in Texas, in the ${TX_AREAS.find((a) => a.key === area).name} delivery area (delivery charges: $${tdu.monthly}/month + ${tdu.perKwh}¢/kWh, the same for every plan).\n\n${q}\n\nPlans from Power to Choose (${d.fetched}), with terms read from each plan's Electricity Facts Label by Power Plan Check (usefulailab.org/projects/power-plan-check) and checked against the label's own average prices. Costs exclude taxes. Terms change, so say if something looks off and check the facts label:\n${lines.join('\n')}`;
    }
    if (state.lastOther) {
      const { s, util, rates, ptcTotal, knownN, latest, rateText, periodText } = state.lastOther;
      const offers = st === 'OH' && state.lastOhio ? `\n\nThe lowest-priced supplier offers for my usage, from PUCO's Apples to Apples chart (${state.ohFetched}), priced over the months each price is known, monthly fees included, rewards not counted:\n${state.lastOhio.slice(0, 8).map((r) => `- ${r.x.supplier}: ${r.x.cents}¢/kWh listed, ${r.c.cents.toFixed(2)}¢ for me; ${r.x.rateType}${r.x.introMonths ? `, introductory for ${r.x.introMonths} month(s)` : ''}; term ${r.x.termMonths || 0} months; monthly fee $${r.x.monthlyFee || 0}; cancel fee $${r.x.cancelFee || 0}${r.x.cancelFeePerMonthLeft ? ' per month left' : ''}${r.x.details ? `; "${r.x.details.slice(0, 200)}"` : ''}`).join('\n')}` : '';
      if (!knownN) return `My home's electricity use (kWh) by month: ${usage}. I'm in ${s.name}, served by ${util.name}. Its latest posted ${s.term.toLowerCase()} (supply only) is ${latest ? rateText(latest) + ', for ' + periodText(latest) : 'not collected'}; the price for the coming months isn't posted yet. ${s.losses ? s.losses.text : ''}\n\n${q}${offers}\n\nSource: ${util.source || s.source}, via Power Plan Check (usefulailab.org/projects/power-plan-check).`;
      return `My home's electricity use (kWh) by month: ${usage}. I'm in ${s.name}, served by ${util.name}. Its ${s.term.toLowerCase()} (supply only): ${rates.map((r, i) => `${MONTHS[monthDates[i].getMonth()]}: ${r ? (r.tiers ? r.tiers.map((t) => `${t.cents}¢ ${t.from}-${t.to || ''} kWh`).join(', ') : r.cents + '¢') : 'not published yet'}`).join('; ')}. That's about ${money(ptcTotal)} for supply over the ${knownN} known months. ${s.losses ? s.losses.text : ''}\n\n${q}${offers}\n\nSource: ${util.source || s.source}, via Power Plan Check (usefulailab.org/projects/power-plan-check).`;
    }
    return `My home's electricity use (kWh) by month: ${usage}.\n\n${q}`;
  }
  document.querySelector('.ask').addEventListener('click', async (e) => {
    const llm = e.target.dataset && e.target.dataset.llm;
    if (!llm) return;
    const p = prompt();
    const home = { claude: 'https://claude.ai/new', chatgpt: 'https://chatgpt.com/' }[llm];
    if (home && encodeURIComponent(p).length < 8000) { window.open(home + '?q=' + encodeURIComponent(p), '_blank', 'noopener'); return; }
    try { await navigator.clipboard.writeText(p); } catch { /* fall through */ }
    if (home) { toast('Too long for a link, so it was copied. Paste it in.'); window.open(home, '_blank', 'noopener'); }
    else toast('Copied. Paste it into any AI.');
  });

  // ---------- wiring ----------
  buildMonths();
  if (state.st) $('#state').value = state.st;
  if (state.annual) $('#annual').value = state.annual;
  $('#results').addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.o;
    if (!k) return;
    state.opts[k] = e.target.checked;
    save();
    render();
  });
  $('#results').addEventListener('click', (e) => { if (e.target.id === 'showAll') { state.opts.all = true; render(); } });
  $('#state').addEventListener('change', async () => { state.area = null; await setupArea(); save(); render(); });
  $('#area').addEventListener('change', () => { areaNote(); save(); render(); });
  $('#months').addEventListener('input', () => { $('#annual').value = readMonths().reduce((a, b) => a + b, 0); save(); clearTimeout(state.t); state.t = setTimeout(render, 250); });
  $('#fillTypical').addEventListener('click', fillTypical);
  // A link can carry the numbers after "#" (never sent to the server): #TX/oncor/960,900,... (Jan..Dec).
  function fromHash() {
    const m = decodeURIComponent(location.hash.slice(1)).split('/');
    if (m.length < 3 || ![...$('#state').options].some((o) => o.value === m[0])) return false;
    const months = m[2].split(',').map((x) => Math.max(0, Math.round(+x || 0)));
    if (months.length !== 12) return false;
    $('#state').value = m[0];
    state.area = m[1];
    state.months = months;
    return true;
  }
  (async () => {
    fromHash();
    await setupArea();
    if (state.months && state.months.some((x) => x > 0)) { writeMonths(state.months); $('#annual').value = state.months.reduce((a, b) => a + b, 0); }
    else fillTypical();
    render();
  })();
  window.addEventListener('hashchange', async () => { if (fromHash()) { await setupArea(); writeMonths(state.months); save(); render(); } });
  $('#copyLink').addEventListener('click', async () => {
    const url = location.href.split('#')[0] + '#' + [$('#state').value, $('#area').value, readMonths().join(',')].join('/');
    try { await navigator.clipboard.writeText(url); toast('Link copied. Your numbers are in the part after #, which stays in the browser.'); } catch { location.hash = url.split('#')[1]; toast('The link is in the address bar.'); }
  });
})();
