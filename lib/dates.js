// The date line every entry on the page carries (lab rule 38), shared by the website, Copy for AI and the tests.
// An entry's date fields, the same in every data file, all YYYY-MM-DD:
//   updated      a script last copied this from the source (on the file when one download filled it all, or on the entry)
//   checked      someone or something opened the source and found this fact there
//   linkChecked  only that the link opened
// None of them: "Not checked yet". A date that isn't real, or is in the future, counts as none.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCDates = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const NONE = 'Not checked yet';
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // "Dec 30, 2026", or '' when iso isn't a real date.
  function fmt(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    const d = new Date(Date.UTC(+m[1], m[2] - 1, +m[3]));
    if (d.getUTCMonth() !== m[2] - 1 || d.getUTCDate() !== +m[3]) return '';
    return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
  }
  // A day's grace for time zones.
  const past = (iso, now) => (fmt(iso) && Date.parse(iso) <= +(now || Date.now()) + 864e5 ? fmt(iso) : '');

  // "Updated Dec 23, 2026", "Checked Dec 30, 2026", both, "Link checked Dec 28, 2026", or "Not checked yet".
  // download: the file's own { updated }, only for a file that one download filled.
  function line(entry, download, now) {
    const e = entry || {};
    const u = past(e.updated || (download && download.updated), now), c = past(e.checked, now), l = past(e.linkChecked, now);
    const out = [u && `Updated ${u}`, c && `Checked ${c}`].filter(Boolean);
    return out.length ? out.join(' · ') : l ? `Link checked ${l}` : NONE;
  }
  // "Oct 1 to Dec 31, 2026", "Dec 1, 2026 to Jan 31, 2027", "until Dec 31, 2026", "Jan 1, 2027 onward".
  function range(from, to) {
    const a = fmt(from), b = fmt(to);
    if (a && b) return `${a.slice(-4) === b.slice(-4) ? a.slice(0, -6) : a} to ${b}`;
    return b ? `until ${b}` : a ? `${a} onward` : '';
  }
  // A price's own validity: "price for Oct 1 to Dec 31, 2026".
  function validity(p) {
    const a = p && fmt(p.from), b = p && fmt(p.to);
    return a && b ? `price for ${range(p.from, p.to)}` : b ? `price until ${b}` : a ? `price from ${a}` : '';
  }

  return { NONE, fmt, line, range, validity };
});
