// Reads Plug In Illinois's "Historical Prices-to-Compare" PDF (as text from pdftotext -layout) into monthly
// prices to compare and Purchased Electricity Adjustments (PEA) for ComEd and Ameren Illinois, in cents per kWh.
'use strict';

const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };

// A row: "Dec-26   10.441   8.262   0.494" (Ameren, with the rate above 800 kWh) or "Sep-26  11.326  -0.200".
function parseHistory(txt) {
  const out = { comed: [], ameren: [] };
  let cur = null;
  for (const line of String(txt).split('\n')) {
    if (/^\s*ComEd\s*$/.test(line)) { cur = 'comed'; continue; }
    if (/^\s*Ameren Illinois\s*$/.test(line)) { cur = 'ameren'; continue; }
    const m = line.match(/^\s*([A-Z][a-z]{2})-(\d{2})\s+(-?\d+\.\d+)(?:\s+(-?\d+\.\d+))?(?:\s+(-?\d+\.\d+))?\s*$/);
    if (!m || !cur || !MON[m[1]]) continue;
    const month = `20${m[2]}-${String(MON[m[1]]).padStart(2, '0')}`;
    const nums = [m[3], m[4], m[5]].filter((x) => x != null).map(Number);
    const row = { month, cents: nums[0] };
    if (cur === 'ameren' && nums.length === 3) { row.above800 = nums[1]; row.pea = nums[2]; }
    else if (nums.length >= 2) row.pea = nums[nums.length - 1];
    out[cur].push(row);
  }
  for (const k of Object.keys(out)) out[k].sort((a, b) => a.month.localeCompare(b.month));
  return out;
}

// Average PEA over the last n months.
function averagePea(rows, n) {
  const last = rows.slice(-n).filter((r) => r.pea != null);
  return last.length ? last.reduce((a, r) => a + r.pea, 0) / last.length : null;
}

module.exports = { parseHistory, averagePea };
