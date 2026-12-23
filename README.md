# Power Plan Check

See what an electricity plan will really cost you, based on how much power you actually use.

An open database of electricity plans' real terms, plus a static website that prices every plan against a household's 12 months of usage and hands the result to the AI chat of your choice. A [Useful AI Lab](https://usefulailab.org) project: <https://usefulailab.org/projects/power-plan-check>.

**Status: proof of concept (December 2026).** See [REPORT.md](REPORT.md) for what works, what doesn't, and what a person must check.

## What it does

- **Texas:** reads every English plan on [Power to Choose](https://www.powertochoose.org/) (944 in December 2026) and each plan's Electricity Facts Label (EFL). It extracts the base charge, energy charge (tiers, time of use), bill credits and their usage thresholds, minimum-usage fees and delivery charges. A reading is kept only if it reproduces the three average prices the EFL itself states, at 500, 1,000 and 2,000 kWh. 87% of all plans (96% of the labels that could be downloaded and read as text) pass that check.
- Every plan is priced with the same current delivery charges, from the PUCT's monthly report. About 250 EFLs still show older Oncor or TNMP delivery charges, so their advertised prices are too low by 0.1¢ (Oncor) or 1.57¢ (TNMP) per kWh.
- **Other states:** utilities' default supply rates ("price to compare") for Massachusetts, Pennsylvania, Ohio, Illinois and Potomac Edison in Maryland, each from an official source with its period. Supplier offers: Massachusetts from the state's energyswitchma.gov, and Ohio (all six utilities, about 830 offers) from PUCO's Apples to Apples charts. Illinois offers aren't collected, because the Illinois Commerce Commission's offer server asks automated tools not to read it. Instead Illinois gets what utility customers actually paid each month since 2017 (Plug In Illinois's price-to-compare history, with the monthly adjustment), the ICC's own figures on supplier customers and town aggregation, the Attorney General's actions against suppliers, and a calculator for any offer or town rate (DECISIONS.md 26–31).
- **The website** takes a delivery area and 12 monthly kWh numbers (or a typical year). It ranks plans by what the year would cost and flags the traps: missed bill credits, short terms, variable rates, autopay-only credits, and offers above the price to compare. "Ask Claude", "Ask ChatGPT" and "Copy for any AI" buttons send the numbers and plan terms to your own AI chat.

## Run it

You need Node 22 or newer and `pdftotext` (poppler). There are no npm dependencies.

```sh
node tools/fetch.js          # Power to Choose CSV and every EFL, politely, cached in cache/ (about 10 minutes)
node tools/fetch.js --retry  # try failed downloads again, more slowly
node tools/fetch-tdu.js      # current delivery charges from the PUCT's monthly reports
node tools/fetch-ma.js       # Massachusetts basic service and offers (energyswitchma.gov)
node tools/fetch-oh.js       # Ohio prices to compare and offers (PUCO Apples to Apples charts)
node tools/fetch-il.js       # Illinois price-to-compare history (Plug In Illinois PDF; needs pdftotext)
node tools/build-data.js     # parse, check, and write data/
npm test                     # parser and cost-math tests, including checks on the committed data
sh build.sh                  # site into dist/
python3 -m http.server 8932 --directory dist   # then open http://127.0.0.1:8932/
```

`data/default-rates.json` is maintained by hand from the official sources listed in it and in [SOURCES.md](SOURCES.md).

## Files

| Path | What |
| --- | --- |
| `lib/efl.js` | EFL parser: finds every price, classifies it, and resolves the reading against the EFL's own averages |
| `lib/cost.js` | Cost math, shared by the build, the tests and the website |
| `tools/` | Fetchers and the data build |
| `data/texas-plans.json` | Every Texas plan: Power to Choose's facts, the terms read from its EFL, the check, and flags |
| `data/parse-report.json` | Counts and every failure, with its reason and host |
| `data/tdu.json`, `data/tdu-puct.json` | Delivery charges: today's (PUCT) and every value seen on EFLs |
| `data/default-rates.json`, `data/ma-offers.json`, `data/oh-offers.json`, `data/il-ptc-history.json`, `data/il-enforcement.json` | Other states: default rates, Massachusetts and Ohio offers, Illinois price history and Attorney General actions |
| `site/` | The website: plain HTML, CSS and JavaScript, no outside scripts |
| `test/` | `node:test` tests; `test/fixtures/` holds the price sections of real EFLs |

## Cost

Nothing to run. The site is static files, and the data is rebuilt by a free weekly GitHub Actions job (`.github/workflows/update.yml`) that proposes a pull request. No paid AI or paid APIs anywhere. Your usage stays in your browser unless you press an Ask button.

## License

MIT. The data comes from public government sources and the providers' own facts labels; see [SOURCES.md](SOURCES.md).
