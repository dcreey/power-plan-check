// Parser for PUCO "Apples to Apples" residential electric HTML charts.
'use strict';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
const decode = (s) => String(s || '')
  .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
  .replace(/&([a-z]+|#39);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
// Dialog strings are double-escaped in PUCO HTML.
const stripTags = (s) => s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ');
const text = (s) => stripTags(decode(stripTags(decode(String(s || ''))))).replace(/\s+/g, ' ').trim();

const MONTHS = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
function isoDate(s) {
  const m = String(s).match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  const mo = m && MONTHS[m[1].toLowerCase()];
  return mo ? `${m[3]}-${String(mo).padStart(2, '0')}-${m[2].padStart(2, '0')}` : null;
}

function priceToCompare(pageText) {
  const m = pageText.replace(/Compar\s+e/g, 'Compare').match(/Price to Compare.{0,120}?period (?:of )?([A-Za-z]+\.? \d{1,2},? \d{4}) (?:through|to|-) ([A-Za-z]+\.? \d{1,2},? \d{4}),? (?:is|will be) \$\s?(0?\.\d+)/);
  return m ? { from: isoDate(m[1]), to: isoDate(m[2]), cents: Math.round(parseFloat(m[3]) * 1e6) / 1e4 } : null;
}

const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, first: 1 };
const num = (s) => (s == null ? null : /^\d+$/.test(s) ? +s : WORDS[s.toLowerCase()] ?? null);

function introFromText(s) {
  const m = s.match(/for (?:the )?(?:first|initial) (\d+|one|two|three|four|five|six|twelve) (?:billing )?months?/i)
    || s.match(/for (\d+|one|two|three|four|five|six|twelve) (?:billing )?months?,? then/i);
  if (m) return num(m[1]);
  return /(?:for the )?first (?:billing )?month,? (?:and |then )|first month billing cycle/i.test(s) ? 1 : null;
}

function parseRow(r) {
  const tds = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
  if (tds.length < 10) return null;
  const cell = tds.map(text), dialogs = {}, links = {};
  for (const m of r.matchAll(/showTextInDialog\("([^"]*)",\s*"((?:[^"\\]|\\.)*)"\)/g)) dialogs[m[1]] = text(m[2].replace(/\\"/g, '"'));
  for (const m of tds[1].matchAll(/<a[^>]*href='([^']*)'[^>]*>([^<]*)<\/a>/g)) if (/^https?:/i.test(m[1])) links[m[2].trim()] = m[1];
  const dollars = (s) => { const m = String(s).match(/\$\s?([\d,]*\.?\d+)/); return m ? parseFloat(m[1].replace(/,/g, '')) : null; };
  const rate = parseFloat(cell[2]);
  const details = dialogs['Offer Details'] || '', introDetails = dialogs['Introductory Price Details'] || '', promo = dialogs['Promotional Offer Details'] || '', etfText = dialogs['Early Termination Details'] || '';
  const termM = cell[6].match(/(\d+)\s*mo/), introCol = cell[5].match(/^Yes\s*(\d+)\s*mo/i);
  const all = [details, introDetails, promo].join(' ');
  const offer = {
    supplier: text((r.match(/class='retail-title'>([^<]*)/) || [])[1]),
    cents: Number.isFinite(rate) && rate > 0 ? Math.round(rate * 1e6) / 1e4 : null,
    rateType: /variable/i.test(cell[3]) ? 'variable' : 'fixed',
    renewablePct: parseFloat(cell[4]) || 0,
    termMonths: termM ? +termM[1] : null,
    introMonths: introCol ? +introCol[1] : introFromText(all),
    cancelFee: dollars(cell[7]),
    cancelFeePerMonthLeft: /each (?:remaining )?month|per (?:remaining )?month|for each month|month or partial month remaining/i.test(etfText),
    monthlyFee: dollars(cell[8]) || 0,
    newCustomerOnly: /new (?:residential )?customers? only|exclusively (?:available )?(?:for|to) new|new, online customers|new residential customers|for new customers|available to new customers/i.test(all),
    gasBundle: /bundle (?:natural )?gas (?:&|and) electric/i.test(all),
    details: details || null, introDetails: introDetails || null, cancelDetails: etfText || null, promo: promo || null,
    terms: links['Terms of Service'] || null,
  };
  const flat = details.match(/monthly charge of \$([\d.]+) for up to ([\d,]+)\s*kwh/i);
  if (flat) { offer.flat = { amount: parseFloat(flat[1]), upTo: parseInt(flat[2].replace(/,/g, ''), 10) }; offer.monthlyFee = 0; }
  else if (!offer.cents) offer.unpriced = /tiered by usage|fixed monthly price|per month/i.test(details) ? 'A fixed monthly bill tiered by usage; the chart gives no per-kWh price to work from.' : 'No price listed.';
  return offer;
}

function parsePage(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<input type="hidden"[^>]*>/gi, '');
  const pageText = text(body);
  const rows = body.match(/<tr>\s*<td[^>]*>\s*<div align="center">\s*<input id="ctl00_ContentPlaceHolder1_lstOffers_ctrl\d+_chkSelect"[\s\S]*?<\/tr>/g) || [];
  const found = pageText.match(/(\d+) Records Found/);
  return { priceToCompare: priceToCompare(pageText), recordsFound: found ? +found[1] : null, offers: rows.map(parseRow).filter(Boolean) };
}

module.exports = { parsePage, parseRow, priceToCompare, introFromText, text };
