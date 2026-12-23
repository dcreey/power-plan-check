// Turns a cached EFL (PDF or HTML) into plain text. PDFs go through pdftotext -layout (poppler);
// HTML has its tags removed, keeping table cells apart and rows on their own lines.
'use strict';
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', cent: '¢', ge: '≥', le: '≤', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };

function htmlToText(html) {
  return html
    .replace(/<(script|style|head)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|li|h\d|table|section)>/gi, '\n')
    .replace(/<\/t[dh]>/gi, '   ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n');
}

function pdfToText(file) {
  return execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', file, '-'], { maxBuffer: 20e6, timeout: 30000 }).toString('utf8');
}

function toText(file) {
  if (file.endsWith('.pdf')) return pdfToText(file);
  return htmlToText(fs.readFileSync(file, 'utf8'));
}
module.exports = { toText, htmlToText, pdfToText };
