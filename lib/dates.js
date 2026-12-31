(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCDates = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const NONE = 'Not checked yet';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function fmt(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
    return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[3] ? `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}` : '';
  }
  // Allow 1 day grace for time-zone differences.
  const past = (iso, now) => { const f = fmt(iso); return f && Date.parse(iso) <= +(now || Date.now()) + 864e5 ? f : ''; };

  function line(entry, download, now) {
    const e = entry || {};
    const u = past(e.updated || (download && download.updated), now), c = past(e.checked, now), l = past(e.linkChecked, now);
    const out = [u && `Updated ${u}`, c && `Checked ${c}`].filter(Boolean);
    return out.length ? out.join(' · ') : l ? `Link checked ${l}` : NONE;
  }
  function range(from, to) {
    const a = fmt(from), b = fmt(to);
    if (a && b) return `${a.slice(-4) === b.slice(-4) ? a.slice(0, -6) : a} to ${b}`;
    return b ? `until ${b}` : a ? `${a} onward` : '';
  }
  function validity(p) {
    const a = p && fmt(p.from), b = p && fmt(p.to);
    return a && b ? `price for ${range(p.from, p.to)}` : b ? `price until ${b}` : a ? `price from ${a}` : '';
  }

  return { NONE, fmt, line, range, validity };
});
