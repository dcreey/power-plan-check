// The sitemap lists the home page and every state the page supports; robots.txt points to it (lab rule 23).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const S = require('../tools/build-sitemap.js');
const options = require('../data/options.json');
const root = path.join(__dirname, '..');

test('sitemap lists the home page and every supported state', () => {
  const xml = S.build();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.ok(locs.includes(S.SITE + '/'));
  const sts = S.states();
  assert.deepEqual([...sts].sort(), Object.keys(options.states).sort(), 'app.js states match the data');
  for (const s of sts) assert.ok(locs.includes(`${S.SITE}/?st=${s}`), s);
  assert.equal(locs.length, sts.length + 1);
  assert.equal((xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length, locs.length);
});

test('robots.txt allows everyone and points to the sitemap', () => {
  const r = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
  assert.match(r, /^Sitemap: https:\/\/power-plans\.usefulailab\.org\/sitemap\.xml$/m);
  assert.match(r, /^Allow: \/$/m);
});

test('build.sh publishes sitemap.xml and robots.txt; llms.txt names the sitemap', () => {
  const b = fs.readFileSync(path.join(root, 'build.sh'), 'utf8');
  assert.match(b, /build-sitemap\.js dist\/sitemap\.xml/);
  assert.match(b, /robots\.txt/);
  assert.match(fs.readFileSync(path.join(root, 'llms.txt'), 'utf8'), /power-plans\.usefulailab\.org\/sitemap\.xml/);
});
