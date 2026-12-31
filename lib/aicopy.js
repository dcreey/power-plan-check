// Plain-text prompt builder and Ask links for "Take it to your AI".
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PPCAiCopy = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const MAX_CHARS = 20000, MAX_URL = 6000;
  // Tested Dec 2026: Gemini and Copilot ignore prompt query params.
  const AI = {
    claude: { name: 'Claude', base: 'https://claude.ai/new?q=' },
    chatgpt: { name: 'ChatGPT', base: 'https://chatgpt.com/?prompt=' },
    grok: { name: 'Grok', base: 'https://grok.com/?q=' },
    perplexity: { name: 'Perplexity', base: 'https://www.perplexity.ai/?q=' },
  };
  const ASK = 'Answer from this data. If something isn\'t in it, say so rather than guess.';

  const dollars = (x) => (!Number.isFinite(x) ? '?' : (x < 0 ? '-$' : '$') + Math.round(Math.abs(x)).toLocaleString('en-US'));
  const cents = (x, dp = 2) => (!Number.isFinite(x) ? '?' : x.toFixed(dp) + '¢');
  const cell = (v) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').replace(/\|/g, '/').trim();

  function table(t, includeMine, n) {
    const keep = t.cols.map((c) => includeMine || !c.mine);
    const cols = t.cols.filter((_, i) => keep[i]);
    const rows = t.rows.slice(0, n).map((r) => '| ' + r.filter((_, i) => keep[i]).map(cell).join(' | ') + ' |');
    return ['| ' + cols.map((c) => cell(c.h)).join(' | ') + ' |', '|' + cols.map(() => '---').join('|') + '|', ...rows].join('\n');
  }

  function render(m, includeMine, limits) {
    const out = [`${m.intro} Page: ${m.url}`];
    const mine = (m.mine || []).filter(Boolean);
    if (mine.length) out.push(includeMine ? mine.join('\n') : `(${m.withheld || 'My own numbers are left out.'})`);
    (m.blocks || []).forEach((b, bi) => {
      if (b.mine && !includeMine) return;
      const part = b.heading ? ['## ' + b.heading] : [];
      for (const l of b.lines || []) {
        if (typeof l === 'string' && l) part.push(l);
        else if (l && (includeMine || !l.mine)) part.push(l.text);
      }
      if (b.table && b.table.rows.length) {
        const n = limits[bi] ?? b.table.rows.length, total = b.table.total ?? b.table.rows.length;
        part.push(table(b.table, includeMine, n));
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

  function build(m, opts) {
    const includeMine = !!(opts && opts.includeMine), maxChars = (opts && opts.maxChars) || MAX_CHARS, limits = {};
    let text = render(m, includeMine, limits);
    for (let guard = 0; text.length > maxChars && guard < 1000; guard++) {
      let bi = -1, most = 0;
      (m.blocks || []).forEach((b, i) => {
        if (!b.table) return;
        const n = limits[i] ?? b.table.rows.length;
        if (n > most) { most = n; bi = i; }
      });
      if (bi < 0 || most <= 1) break;
      limits[bi] = Math.max(1, Math.floor(most * 0.8));
      text = render(m, includeMine, limits);
    }
    return text;
  }

  function askLink(service, text, opts) {
    const ai = AI[service];
    if (!ai) throw new Error('unknown AI: ' + service);
    const o = opts || {}, full = ai.base + encodeURIComponent(text);
    if (!o.includesMine && full.length <= (o.maxUrl || MAX_URL)) return { href: full, copyFirst: false };
    const short = `I'm using Power Plan Check (${o.url || 'https://power-plans.usefulailab.org/'}). I've copied the data from it; I'll paste it next.${o.question ? ' Then please help with this: ' + o.question : ''}`;
    return { href: ai.base + encodeURIComponent(short), copyFirst: true };
  }

  return { build, askLink, dollars, cents, AI, MAX_CHARS, MAX_URL };
});
