// Rhode Island: reads Empower RI, the Division of Public Utilities and Carriers' rate board
// (www.ri.gov/app/dpuc/empowerri/rate_card, residential), one page, server-rendered HTML; ri.gov's robots.txt disallows
// only /opengovernment/browse. The page lists Rhode Island Energy's Last Resort Service rate and every fixed residential
// supplier offer (3 months or longer) with term, price, renewable share and the supplier's own plan note.
//   node tools/fetch-ri.js            (or: node tools/fetch-ri.js <saved page.html> to parse a saved copy)
// Writes data/ri-offers.json in the shape of data/ma-offers.json.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const URL = 'https://www.ri.gov/app/dpuc/empowerri/rate_card';
const ent = (s) => s.replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '\'').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
const text = (h) => ent(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// The plan note's cancellation fee: "$50 Early Termination Fee", "no early termination fee", or not stated.
function etfFrom(note) {
  if (/no (monthly service fee and no )?early termination fee|no (cancellation|termination) fee/i.test(note)) return 'none';
  const m = note.match(/\$\s?(\d+(?:\.\d+)?)\s*(early termination|termination|cancellation)/i);
  return m ? `$${(+m[1]).toFixed(2)}` : null;
}

function parse(html) {
  const chunks = html.split("<tr class='offer-data'>").slice(1);
  const rows = chunks.map((c) => {
    const supplier = ent((c.match(/<img alt="([^"]+)"/) || [])[1] || '').trim();
    const tds = [...c.matchAll(/<td style='width: \d+%;'>([\s\S]*?)<\/td>/g)].slice(0, 6).map((m) => text(m[1]));
    const modal = (c.match(/ id='plan-details-\d+' role='dialog'>([\s\S]*?)<a aria-label='Close'/) || [])[1] || '';
    const note = text(modal.replace(/<h3[\s\S]*?<\/h3>/, '').replace(/<a [\s\S]*?<\/a>/g, '')).replace(/\s*Plan term: .*$/, '').trim();
    return { supplier, renewableText: tds[0], term: tds[1], cents: parseFloat(tds[2]), renewablePct: parseFloat(tds[5]) || 0, note };
  });
  const lrs = rows.find((r) => /RI Energy/i.test(r.supplier) || /Price to Compare/i.test(r.note));
  const offers = rows.filter((r) => r !== lrs && r.cents > 0).map((r) => {
    const etf = etfFrom(r.note);
    return {
      supplier: r.supplier.replace(/,?\s+(LLC|Inc\.?)$/, ''),
      cents: r.cents,
      monthlyFee: 0,
      structure: 'Fixed',
      term: r.term,
      newCustomerOnly: /new customers only/i.test(r.note),
      earlyTermination: etf || 'not listed',
      etfUnknown: !etf,
      renewablePct: r.renewablePct,
      note: r.note.slice(0, 300),
    };
  }).sort((a, b) => a.cents - b.cents);
  const asOf = (html.match(/As of:\s*([A-Z][a-z]+ \d{1,2}, \d{4})/) || [])[1] || null;
  return { lrs: lrs ? { cents: lrs.cents, period: lrs.renewableText ? null : null, note: lrs.note } : null, offers, asOf };
}

async function main() {
  const file = process.argv[2];
  let html;
  if (file) html = fs.readFileSync(file, 'utf8');
  else {
    const r = await fetch(URL, { headers: { 'User-Agent': UA } });
    if (!r.ok) throw new Error(`${r.status} ${URL}`);
    html = await r.text();
  }
  const p = parse(html);
  if (!p.lrs || !p.offers.length) throw new Error('Empower RI page not understood: no Last Resort Service row or no offers');
  const out = {
    source: URL + ' (Rhode Island Division of Public Utilities and Carriers, Empower RI)',
    fetched: new Date().toISOString().slice(0, 10),
    asOf: p.asOf,
    note: 'Empower RI lists fixed offers of 3 months or longer and no monthly fees (its monthly cost is price x usage). Rhode Island law caps a residential cancellation fee at $50 or twice an average month\'s bill, whichever is less, and bans automatic renewal (R.I. Gen. Laws §§39-26.7-6, 39-26.7-5(m)). A fee is shown only when the supplier\'s note states it.',
    utilities: [{ utility: 'rie', name: 'Rhode Island Energy', lastResortCents: p.lrs.cents, lastResortNote: p.lrs.note, offers: p.offers }],
  };
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'ri-offers.json'), JSON.stringify(out, null, 1) + '\n');
  console.log(`Last Resort Service ${p.lrs.cents}¢; ${p.offers.length} offers`);
}
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { parse, etfFrom };
