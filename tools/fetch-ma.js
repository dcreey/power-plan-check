// Massachusetts: reads the state's own comparison site, energyswitchma.gov (Department of Energy Resources), the
// same way its pages do: one query per utility for a sample ZIP code in its area. Each answer includes the
// utility's basic service rate (the default, "price to compare") and every supplier's residential offer.
//   node tools/fetch-ma.js
// Writes data/ma-offers.json. Municipal aggregation offers are town by town; they're counted but not kept.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const UA = 'PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)';
const SAMPLES = [
  { id: 2, key: 'eversource-east', name: 'Eversource (NSTAR, Eastern MA)', zip: '02108' },
  { id: 4, key: 'eversource-west', name: 'Eversource (WMECo, Western MA)', zip: '01103' },
  { id: 1, key: 'national-grid', name: 'National Grid', zip: '01608' },
  { id: 3, key: 'national-grid-nantucket', name: 'National Grid (Nantucket)', zip: '02554' },
  { id: 5, key: 'unitil', name: 'Unitil (Fitchburg Gas & Electric)', zip: '01420' },
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cents = (s) => (String(s || '').match(/(\d+(?:\.\d+)?)\s*¢/g) || []).map((x) => parseFloat(x));

async function main() {
  const out = [];
  for (const u of SAMPLES) {
    const res = await fetch('https://www.energyswitchma.gov/consumers/compare', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({ customerClassId: 1, distributionCompanyId: u.id, distributionCompanyTownName: null, zipCode: u.zip, town: null, monthlyUsage: 600 }),
    });
    const rows = await res.json();
    const utilRow = rows.find((r) => r.isDistributionCompany);
    const periods = (utilRow.contractTerm || '').split('|').map((s) => s.trim());
    const prices = cents(utilRow.pricePerUnit);
    const offers = rows.filter((r) => !r.isDistributionCompany && !r.isMunicipalAggregationDefault && !/community choice|aggregation|municipal/i.test(r.supplierName)).map((r) => ({
      supplier: r.supplierName,
      cents: cents(r.pricePerUnit)[0] ?? null,
      monthlyFee: r.pricePerMonth ? parseFloat(String(r.pricePerMonth).replace(/[^\d.]/g, '')) || 0 : 0,
      structure: r.pricingStructureDescription,
      term: (r.contractTerm || '').trim(),
      newCustomerOnly: !!r.isNewCustomerOnly,
      earlyTermination: r.earlyTerminationDetailExport || (r.hasEarlyTerminationFee ? 'yes' : 'none'),
      autoRenew: !!r.hasAutomaticRenewal,
      renewablePct: r.renewableEnergyProductPercentage || 0,
      introductory: r.introductoryPrice || null,
    }));
    const muni = rows.filter((r) => /community choice|aggregation|municipal/i.test(r.supplierName) || r.isMunicipalAggregationDefault).length;
    out.push({
      utility: u.key, name: u.name, sampleZip: u.zip,
      basicService: periods.map((p, i) => ({ period: p, cents: prices[i] ?? null })),
      offers, municipalAggregationRowsAtSampleZip: muni,
    });
    console.log(u.key, prices, offers.length, 'offers');
    await sleep(3000);
  }
  const file = path.join(__dirname, '..', 'data', 'ma-offers.json');
  fs.writeFileSync(file, JSON.stringify({ source: 'https://www.energyswitchma.gov/ (POST /consumers/compare, as the site itself does)', fetched: new Date().toISOString().slice(0, 10), utilities: out }, null, 1) + '\n');
}
main().catch((e) => { console.error(e); process.exit(1); });
