#!/bin/sh
# Builds the static site into dist/ (Cloudflare build command: sh build.sh, output directory: dist).
# Copies only what the site serves: the page, its script and styles, the shared cost math, and the public data.
set -e
rm -rf dist
mkdir -p dist/data
cp site/index.html site/app.js site/style.css llms.txt robots.txt _headers dist/
cp lib/cost.js dist/cost.js
cp lib/offers.js dist/offers.js
cp lib/dates.js dist/dates.js
cp lib/aicopy.js dist/aicopy.js
cp lib/verdict.js dist/verdict.js
cp lib/guide.js dist/guide.js
cp lib/urlstate.js dist/urlstate.js
node tools/build-sitemap.js dist/sitemap.xml
cp data/texas-plans.json data/default-rates.json data/ma-offers.json data/dc-offers.json data/ri-offers.json data/oh-offers.json data/il-ptc-history.json data/il-enforcement.json data/parse-report.json data/tdu.json data/tdu-puct.json data/delivery-rates.json data/options.json data/state-averages.json dist/data/
