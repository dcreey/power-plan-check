'use strict';
const GRACE_DAYS = 14;
function stale(data, now) {
  const out = [], day = 864e5;
  for (const [key, co] of Object.entries(data.companies)) {
    if (!(now - new Date(co.checked + 'T00:00:00Z') <= 365 * day)) out.push({ key, why: `last checked ${co.checked || 'never'}, more than 12 months ago` });
    if (!(now - new Date(co.nextChange + 'T00:00:00Z') <= GRACE_DAYS * day)) out.push({ key, why: co.nextChange ? `rates were due to change ${co.nextChange}; check the source and update nextChange` : 'missing nextChange date; check the source and set nextChange' });
  }
  return out;
}
module.exports = { stale, GRACE_DAYS };
