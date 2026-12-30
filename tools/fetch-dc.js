// District of Columbia: reads DC Power Connect's offer list, the Public Service Commission's own public JSON service
// (edocket.dcpsc.org/apis/api/retail-choice), the same way search.dcpowerconnect.com does: one list request for every
// residential offer, then one request per offer for its fees (the list leaves fees out). No robots.txt is served
// (the address returns the web app), and the site's disclaimer calls it public information. 2 seconds between requests.
//   node tools/fetch-dc.js
// Writes data/dc-offers.json in the shape of data/ma-offers.json. Offers whose validToDate has passed are dropped; offers
// marked for homes and businesses both (isRetail and isCommercial) are kept, as the residential search shows them.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const API = 'https://edocket.dcpsc.org/apis/api/retail-choice';
const LIST = `${API}/offers?isCommercial=false&isRetail=true&renewablePercentMin=0&renewablePercentMax=100&itemsPerPage=50&pageNumber=`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

// One offer, in the ma-offers.json shape. d: the detail answer (with fees), or null if it couldn't be read.
function offer(o, d) {
  const fees = d && Array.isArray(d.fees) ? d.fees : null;
  const etf = fees ? fees.filter((f) => /termination|cancel/i.test(`${f.feeTypeName} ${f.feeDescription}`)) : [];
  const monthly = fees ? fees.filter((f) => /month/i.test(f.frequency || '') && !/termination/i.test(f.feeTypeName || '')) : [];
  return {
    supplier: o.companyName.replace(/,?\s+(LLC|Inc\.?)(?=\s|$)/g, '').replace(/\s+d\/b\/a\s+/i, ' (') + (/d\/b\/a/i.test(o.companyName) ? ')' : ''),
    plan: o.planName.trim(),
    cents: Math.round(o.rateAmt * 100000) / 1000,
    monthlyFee: monthly.reduce((a, f) => a + f.feeAmt, 0),
    structure: o.rateTypeName,
    term: `${o.termMonths} month${o.termMonths === 1 ? '' : 's'}`,
    newCustomerOnly: false,
    earlyTermination: !fees ? 'not listed' : etf.length ? etf.map((f) => `$${f.feeAmt.toFixed(2)}${/remaining months|month(?:s)? (?:remaining|left)|(?:per|each) (?:remaining )?month/i.test(f.feeDescription || '') ? ' for each month left' : ''}`).join(' + ') : 'none',
    etfUnknown: !fees,
    renewablePct: o.renewablePct == null ? 0 : o.renewablePct,
    validTo: o.validToDate.slice(0, 10),
    offerId: o.supplierOfferingId,
  };
}

async function main() {
  const today = new Date().toISOString().slice(0, 10);
  const rows = [];
  for (let page = 1; page < 10; page++) {
    const j = await get(LIST + page);
    rows.push(...j.data);
    if (rows.length >= j.count || !j.data.length) break;
    await sleep(2000);
  }
  const live = rows.filter((o) => o.isRetail && o.validToDate.slice(0, 10) >= today && o.rateAmt > 0);
  const offers = [];
  for (const o of live) {
    await sleep(2000);
    let d = null;
    try { d = await get(`${API}/offers/${o.supplierOfferingId}`); } catch (e) { console.log(o.supplierOfferingId, e.message); }
    offers.push(offer(o, d));
  }
  offers.sort((a, b) => a.cents - b.cents);
  const out = {
    source: 'https://search.dcpowerconnect.com/search-offers (DC Public Service Commission, JSON at edocket.dcpsc.org/apis/api/retail-choice)',
    updated: today,
    note: 'renewablePct is as the PSC lists it, in percent; one supplier lists 1.00, which may mean 100%. Cancellation fees come from each offer\'s fee list; "not listed" when it couldn\'t be read.',
    utilities: [{ utility: 'pepco-dc', name: 'Pepco', offers }],
  };
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'dc-offers.json'), JSON.stringify(out, null, 1) + '\n');
  console.log(`${rows.length} listed, ${offers.length} current residential offers`);
}
if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { offer };
