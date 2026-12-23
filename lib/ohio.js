// Reads one PUCO "Apples to Apples" chart page (energychoice.ohio.gov, residential electric, one utility) into
// the utility's posted price to compare and every supplier offer's terms. Plain HTML, no dependencies.
'use strict';

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
function decode(s) {
  return String(s || '')
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&([a-z]+|#39);/gi, (m, n) => (n.toLowerCase() in ENT ? ENT[n.toLowerCase()] : m));
}
// HTML to one line of text. Entities are decoded twice because the dialog strings are escaped twice.
function text(s) {
  return decode(decode(String(s || '')).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const MONTHS = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
function isoDate(s) {
  const m = String(s).match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  if (!m || !MONTHS[m[1].toLowerCase()]) return null;
  return `${m[3]}-${String(MONTHS[m[1].toLowerCase()]).padStart(2, '0')}-${m[2].padStart(2, '0')}`;
}

// The page's sentence: '... residential "Price to Compare" for the generation supply portion of your bill for the
// period (of) October 1, 2026 through December 31, 2026 is $0.1107 per kWh'. The first such sentence is the
// standard one; a second one for electric-heating customers is ignored.
function priceToCompare(pageText) {
  const t = pageText.replace(/Compar\s+e/g, 'Compare');
  const m = t.match(/Price to Compare.{0,120}?period (?:of )?([A-Za-z]+\.? \d{1,2},? \d{4}) (?:through|to|-) ([A-Za-z]+\.? \d{1,2},? \d{4}),? (?:is|will be) \$\s?(0?\.\d+)/);
  if (!m) return null;
  return { from: isoDate(m[1]), to: isoDate(m[2]), cents: Math.round(parseFloat(m[3]) * 100 * 10000) / 10000 };
}

const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, first: 1 };
const num = (s) => (s == null ? null : /^\d+$/.test(s) ? +s : WORDS[s.toLowerCase()] ?? null);

// How many months the listed price lasts before it changes, when the offer says so in words.
function introFromText(s) {
  let m = s.match(/for (?:the )?(?:first|initial) (\d+|one|two|three|four|five|six|twelve) (?:billing )?months?/i)
    || s.match(/for (\d+|one|two|three|four|five|six|twelve) (?:billing )?months?,? then/i);
  if (m) return num(m[1]);
  if (/(?:for the )?first (?:billing )?month,? (?:and |then )|first month billing cycle/i.test(s)) return 1;
  return null;
}

function parseRow(r) {
  const tds = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1]);
  if (tds.length < 10) return null;
  const cell = tds.map(text);
  const dialogs = {};
  for (const m of r.matchAll(/showTextInDialog\("([^"]*)",\s*"((?:[^"\\]|\\.)*)"\)/g)) dialogs[m[1]] = text(m[2].replace(/\\"/g, '"'));
  const name = text((r.match(/class='retail-title'>([^<]*)/) || [])[1]);
  const links = {};
  for (const m of tds[1].matchAll(/<a[^>]*href='([^']*)'[^>]*>([^<]*)<\/a>/g)) {
    if (/^https?:/i.test(m[1])) links[m[2].trim()] = m[1];
  }
  const dollars = (s) => { const m = String(s).match(/\$\s?([\d,]*\.?\d+)/); return m ? parseFloat(m[1].replace(/,/g, '')) : 0; };
  const rate = parseFloat(cell[2]);
  const details = dialogs['Offer Details'] || '';
  const introDetails = dialogs['Introductory Price Details'] || '';
  const promo = dialogs['Promotional Offer Details'] || '';
  const etfText = dialogs['Early Termination Details'] || '';
  const termM = cell[6].match(/(\d+)\s*mo/);
  const introCol = cell[5].match(/^Yes\s*(\d+)\s*mo/i);
  const all = [details, introDetails, promo].join(' ');
  const offer = {
    supplier: name,
    cents: Number.isFinite(rate) && rate > 0 ? Math.round(rate * 100 * 10000) / 10000 : null,
    rateType: /variable/i.test(cell[3]) ? 'variable' : 'fixed',
    renewablePct: parseFloat(cell[4]) || 0,
    termMonths: termM ? +termM[1] : null,
    introMonths: introCol ? +introCol[1] : introFromText(all),
    cancelFee: dollars(cell[7]),
    cancelFeePerMonthLeft: /each (?:remaining )?month|per (?:remaining )?month|for each month|month or partial month remaining/i.test(etfText),
    monthlyFee: dollars(cell[8]),
    newCustomerOnly: /new (?:residential )?customers? only|exclusively (?:available )?(?:for|to) new|new, online customers|new residential customers|for new customers|available to new customers/i.test(all),
    // Only for customers who also buy natural gas from the supplier.
    gasBundle: /bundle (?:natural )?gas (?:&|and) electric/i.test(all),
    details: details || null,
    introDetails: introDetails || null,
    cancelDetails: etfText || null,
    promo: promo || null,
    terms: links['Terms of Service'] || null,
  };
  // A flat monthly charge covering usage up to a limit, with each kWh above it at the listed rate
  // ("Monthly charge of $124.00 for up to 1000 kwh of monthly usage. Usage over 1000 kwh will be additional at 9.99cents").
  const flat = details.match(/monthly charge of \$([\d.]+) for up to ([\d,]+)\s*kwh/i);
  if (flat) {
    offer.flat = { amount: parseFloat(flat[1]), upTo: parseInt(flat[2].replace(/,/g, ''), 10) };
    offer.monthlyFee = 0;
  } else if (!offer.cents && /tiered by usage|fixed monthly price|per month/i.test(details)) {
    offer.unpriced = 'A fixed monthly bill tiered by usage; the chart gives no per-kWh price to work from.';
  } else if (!offer.cents) {
    offer.unpriced = 'No price listed.';
  }
  return offer;
}

function parsePage(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<input type="hidden"[^>]*>/gi, '');
  const pageText = text(body);
  const rows = body.match(/<tr>\s*<td[^>]*>\s*<div align="center">\s*<input id="ctl00_ContentPlaceHolder1_lstOffers_ctrl\d+_chkSelect"[\s\S]*?<\/tr>/g) || [];
  const found = pageText.match(/(\d+) Records Found/);
  return {
    priceToCompare: priceToCompare(pageText),
    recordsFound: found ? +found[1] : null,
    offers: rows.map(parseRow).filter(Boolean),
  };
}

module.exports = { parsePage, parseRow, priceToCompare, introFromText, text };
