// "Take it to your AI": builds the plain text that the Copy for AI button copies, and the Ask links.
// Shared by the website and the tests. No dependencies. Nothing is sent anywhere by this code.
//
// A model: {
//   intro: 'one line saying what this is',  url: 'the page, with its query (never anything personal)',
//   mine: ['lines with the person's own numbers'],  withheld: 'what to say when they are left out',
//   blocks: [{ heading, lines: [string | { text, mine }], mine: bool,
//              table: { cols: [{ h, mine }], rows: [[...]], total, noun } }],
//   sources: ['name, date, url'],  caveats: ['...'],  question: '...',
// }
// Anything marked `mine` (a line, a block, a table column) is dropped unless includeMine is true.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCAiCopy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MAX_CHARS = 20000;
  const MAX_URL = 6000;
  // Link formats tested on the lab site in December 2026 (Gemini and Copilot ignore prompts in links).
  const AI = {
    claude: { name: 'Claude', base: 'https://claude.ai/new?q=' },
    chatgpt: { name: 'ChatGPT', base: 'https://chatgpt.com/?prompt=' },
    grok: { name: 'Grok', base: 'https://grok.com/?q=' },
    perplexity: { name: 'Perplexity', base: 'https://www.perplexity.ai/?q=' },
  };
  const ASK = 'Answer from this data. If something isn\'t in it, say so rather than guess.';

  // Rounding: whole dollars; cents per kWh to 2 places (or as many as asked).
  const dollars = (x) => (x == null || !isFinite(x) ? '?' : (x < 0 ? '-$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'));
  const cents = (x, dp = 2) => (x == null || !isFinite(x) ? '?' : (+x).toFixed(dp) + '¢');
  const cell = (v) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').replace(/\|/g, '/').trim();

  function table(t, includeMine, n) {
    const keep = t.cols.map((c) => includeMine || !c.mine);
    const cols = t.cols.filter((_, i) => keep[i]);
    const rows = t.rows.slice(0, n).map((r) => r.filter((_, i) => keep[i]));
    const out = ['| ' + cols.map((c) => cell(c.h)).join(' | ') + ' |', '|' + cols.map(() => '---').join('|') + '|'];
    for (const r of rows) out.push('| ' + r.map(cell).join(' | ') + ' |');
    return out.join('\n');
  }

  function render(m, includeMine, limits) {
    const out = [`${m.intro} Page: ${m.url}`];
    const mine = (m.mine || []).filter(Boolean);
    if (mine.length) out.push(includeMine ? mine.join('\n') : `(${m.withheld || 'My own numbers are left out.'})`);
    (m.blocks || []).forEach((b, bi) => {
      if (b.mine && !includeMine) return;
      const part = [];
      if (b.heading) part.push('## ' + b.heading);
      for (const l of b.lines || []) {
        if (!l) continue;
        if (typeof l === 'string') part.push(l);
        else if (includeMine || !l.mine) part.push(l.text);
      }
      if (b.table && b.table.rows.length) {
        const n = limits[bi] == null ? b.table.rows.length : limits[bi];
        part.push(table(b.table, includeMine, n));
        const total = b.table.total == null ? b.table.rows.length : b.table.total;
        if (n < total) part.push(`(Top ${n} of ${total} ${b.table.noun || 'rows'}. All of them: ${m.url})`);
      }
      if (part.length) out.push(part.join('\n'));
    });
    if ((m.sources || []).length) out.push('Sources: ' + m.sources.join('; '));
    if ((m.caveats || []).length) out.push('Keep in mind: ' + m.caveats.join(' '));
    if (m.question) out.push('Question: ' + m.question);
    out.push(ASK);
    return out.join('\n\n');
  }

  // The text to copy. Over maxChars, the biggest table is cut down (and says "top N of M") until it fits.
  function build(m, opts) {
    const includeMine = !!(opts && opts.includeMine);
    const maxChars = (opts && opts.maxChars) || MAX_CHARS;
    const limits = {};
    let text = render(m, includeMine, limits);
    for (let guard = 0; text.length > maxChars && guard < 1000; guard++) {
      let bi = -1, most = 0;
      (m.blocks || []).forEach((b, i) => {
        if (!b.table) return;
        const n = limits[i] == null ? b.table.rows.length : limits[i];
        if (n > most) { most = n; bi = i; }
      });
      if (bi < 0 || most <= 1) break;
      limits[bi] = Math.max(1, Math.floor(most * 0.8));
      text = render(m, includeMine, limits);
    }
    return text;
  }

  // An Ask link. The data goes in the link only when no personal numbers are included and the whole URL stays
  // under maxUrl; otherwise the link carries a short prompt, and the page copies the data before it opens.
  function askLink(service, text, opts) {
    const ai = AI[service];
    if (!ai) throw new Error('unknown AI: ' + service);
    const o = opts || {};
    const full = ai.base + encodeURIComponent(text);
    if (!o.includesMine && full.length <= (o.maxUrl || MAX_URL)) return { href: full, copyFirst: false };
    const short = `I'm using Power Plan Check (${o.url || 'https://power-plans.usefulailab.org/'}). I've copied the data from it; I'll paste it next.${o.question ? ' Then please help with this: ' + o.question : ''}`;
    return { href: ai.base + encodeURIComponent(short), copyFirst: true };
  }

  return { build, askLink, dollars, cents, AI, MAX_CHARS, MAX_URL };
});
