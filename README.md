# Power Plan Check

See what an electricity plan will really cost you, based on how much power you actually use.

An open database of electricity plans' real terms, plus a static website that prices every plan against a household's 12 months of usage and hands the result to the AI chat of your choice. A [Useful AI Lab](https://usefulailab.org) project: <https://usefulailab.org/projects/power-plan-check>.

**Status: proof of concept (December 2026).** See [REPORT.md](REPORT.md) for what works, what doesn't, and what a person must check.

## What it does

- **Texas:** reads every English plan on [Power to Choose](https://www.powertochoose.org/) (944 in December 2026) and each plan's Electricity Facts Label (EFL). It extracts the base charge, energy charge (tiers, time of use), bill credits and their usage thresholds, minimum-usage fees and delivery charges. A reading is kept only if it reproduces the three average prices the EFL itself states, at 500, 1,000 and 2,000 kWh. 87% of all plans (96% of the labels that could be downloaded and read as text) pass that check.
- Every plan is priced with the same current delivery charges, from the PUCT's monthly report. About 250 EFLs still show older Oncor or TNMP delivery charges, so their advertised prices are too low by 0.1¢ (Oncor) or 1.57¢ (TNMP) per kWh.
- **Other states:** utilities' default supply rates ("price to compare") for Massachusetts, Pennsylvania, Ohio, Illinois and Potomac Edison in Maryland, each from an official source with its period. Supplier offers: Massachusetts from the state's energyswitchma.gov, and Ohio (all six utilities, about 830 offers) from PUCO's Apples to Apples charts. Illinois offers aren't collected, because the Illinois Commerce Commission's offer server asks automated tools not to read it. Instead Illinois gets what utility customers actually paid each month since 2017 (Plug In Illinois's price-to-compare history, with the monthly adjustment), the ICC's own figures on supplier customers and town aggregation, the Attorney General's actions against suppliers, and a calculator for any offer or town rate (DECISIONS.md 26–31). Added December 2026 (DECISIONS.md 46–54): the District of Columbia (Pepco's Standard Offer, about 20 offers from the PSC's DC Power Connect, and the whole Pepco bill) and Rhode Island (Last Resort Service, Empower RI's offers, the whole RI Energy bill); Maine (Standard Offer and the whole CMP/Versant bill), Connecticut (Eversource and UI Standard Service) and New Jersey (PSE&G and JCP&L price to compare), each with a link to the official offer list instead of offers; and Michigan and Virginia, where households can't choose a supplier, with a rough bill, the utility's optional plans and bill help.
- **The website** asks for the state, the delivery company (from the bill) and a year of usage (a typical home, or 12 months from the bills), and leads with the answer: the best supplier and plan for that household, up to three alternatives that differ in a way a shopper cares about (no cancellation fee, a longer fixed price, 100% renewable, no bill credit to miss), and "Should I switch?" in plain words for the state. Outside Texas it says whether any offer beats the utility's standard price at all, in dollars. Areas without supplier choice (Texas city utilities and co-ops, Massachusetts light plants, Ohio and Illinois co-ops and city systems) get an option of their own that says so and shows no offers. The full ranked list, with its warning flags, is behind an expander; a short "How to use this site" and a FAQ are too. **Copy for AI** and **Ask Claude / ChatGPT / Grok / Perplexity** take exactly the current view (top 25 options, the price to compare, sources, caveats, and the household's usage if "Include my numbers" is ticked) to the person's own AI chat. Before the list, **What can I change?** explains the delivery company (can't change; its share of the bill) and the supplier (can), asks three quick questions that stay on the page, lists every option open in the state with what it saves or costs a year, and ends with one next step. Choices live in the address (`?st=TX&area=oncor&short=1`); usage never does.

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

`data/delivery-rates.json` is maintained by hand too: each value is entered only after a person reads it in the tariff. `node tools/check-delivery.js` (weekly, in the data workflow) downloads every tariff and confirms each value still appears; the tests fail 14 days after a company's next scheduled change (from the calendar in `docs/delivery-costs.md`) or when the file is 12 months old. `data/default-rates.json` is maintained by hand from the official sources listed in it and in [SOURCES.md](SOURCES.md).

## Files

| Path | What |
| --- | --- |
| `lib/efl.js` | EFL parser: finds every price, classifies it, and resolves the reading against the EFL's own averages |
| `lib/cost.js` | Cost math, shared by the build, the tests and the website |
| `lib/verdict.js`, `lib/urlstate.js` | The "Should I switch?" verdict for the selected offer, and the choices kept in the address; shared by the website and the tests |
| `lib/guide.js`, `data/options.json` | "What can I change?": the options open in each state, priced at the household's usage, and one next step from three answers kept only on the page; help programs, town programs and optional rates, each with its official source and checked date |
| `lib/aicopy.js` | The Copy for AI text and the Ask links (size cap, personal-data toggle, link-length rule), shared by the website and the tests |
| `tools/` | Fetchers and the data build |
| `data/texas-plans.json` | Every Texas plan: Power to Choose's facts, the terms read from its EFL, the check, and flags |
| `data/parse-report.json` | Counts and every failure, with its reason and host |
| `data/tdu.json`, `data/tdu-puct.json` | Delivery charges: today's (PUCT) and every value seen on EFLs |
| `data/delivery-rates.json` | Delivery charges and statewide taxes per delivery company outside Texas, read from each tariff (checked by `tools/check-delivery.js`; the tests fail once a company is past its next scheduled rate change) |
| `data/default-rates.json`, `data/ma-offers.json`, `data/dc-offers.json`, `data/ri-offers.json`, `data/oh-offers.json`, `data/il-ptc-history.json`, `data/il-enforcement.json` | Other states: default rates, Massachusetts and Ohio offers, Illinois price history and Attorney General actions |
| `site/` | The website: plain HTML, CSS and JavaScript, no outside scripts |
| `test/` | `node:test` tests; `test/fixtures/` holds the price sections of real EFLs |

## Cost

Nothing to run. The site is static files, and the data is rebuilt by a free weekly GitHub Actions job (`.github/workflows/update.yml`) that proposes a pull request. No paid AI or paid APIs anywhere. Your usage stays in your browser: it's never in the page's address, and the Ask links never carry it (with "Include my numbers" ticked, the data is copied for you to paste).

## License

MIT. The data comes from public government sources and the providers' own facts labels; see [SOURCES.md](SOURCES.md).
