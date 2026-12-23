// When data/delivery-rates.json needs checking again: a company is stale 14 days after its next scheduled rate change
// (nextChange, from the rate calendar; utilities often post new sheets a few days late), or when the file was last
// checked more than 12 months ago. Used by the tests (so CI fails) and tools/check-delivery.js.
'use strict';
const GRACE_DAYS = 14;
function stale(data, now) {
  const out = [];
  const day = 864e5;
  const checked = new Date(data.checked + 'T00:00:00Z');
  if (now - checked > 365 * day) out.push({ key: 'all', why: `last checked ${data.checked}, more than 12 months ago` });
  for (const [key, co] of Object.entries(data.companies)) {
    const next = new Date(co.nextChange + 'T00:00:00Z');
    if (now - next > GRACE_DAYS * day) out.push({ key, why: `rates were due to change ${co.nextChange}; check the source and update nextChange` });
  }
  return out;
}
module.exports = { stale, GRACE_DAYS };
