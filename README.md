# Power Plan Check

See what an electricity plan will really cost you, based on how much power you actually use.

An open database of electricity plans' real terms, plus a static website that prices every plan against a household's 12 months of usage and hands the result to the AI chat of your choice. A [Useful AI Lab](https://usefulailab.org) project: <https://usefulailab.org/projects/power-plan-check>.

**Status: proof of concept (December 2026).** See [REPORT.md](REPORT.md) for what works, what doesn't, and what a person must check.

## What it does

- **Texas:** reads every English plan on [Power to Choose](https://www.powertochoose.org/) (944 in December 2026) and each plan's Electricity Facts Label (EFL). It extracts the base charge, energy charge (tiers, time of use), bill credits and their usage thresholds, minimum-usage fees and delivery charges. A reading is kept only if it reproduces the three average prices the EFL itself states, at 500, 1,000 and 2,000 kWh. 87% of all plans (96% of the labels that could be downloaded and read as text) pass that check.
- Every plan is priced with the same current delivery charges, from the PUCT's monthly report. About 250 EFLs still show older Oncor or TNMP delivery charges, so their advertised prices are too low by 0.1¢ (Oncor) or 1.57¢ (TNMP) per kWh.
- **All 50 states + DC:** utilities' default supply rates ("price to compare") for Massachusetts, Pennsylvania, Ohio, Illinois, Potomac Edison in Maryland, the District of Columbia, Rhode Island, Maine, Connecticut, New Jersey, Delaware, New Hampshire and New York, each from an official source with its period (New York's utilities adjust supply monthly). Supplier offers: Massachusetts from energyswitchma.gov, Ohio (all six utilities, about 830 offers) from PUCO's Apples to Apples charts, the District of Columbia from DC Power Connect, and Rhode Island from Empower RI. Illinois offers aren't collected because `icc.illinois.gov` disallows automated access; instead Illinois gets Plug In Illinois's price-to-compare history since 2017, ICC figures on supplier customers and town aggregation, Attorney General actions, and a calculator (DECISIONS.md 26–31). The 37 states without individual residential supplier choice (including California's 25 opt-out CCAs, Michigan's full 10% cap, and Virginia's July 2026 ban) get a rough bill from EIA's January–October 2026 state average, optional utility rate plans (TOU/EV/demand), community solar, and verified bill-help programs (DECISIONS.md 46–55). The full 50-state + DC research archive lives in `docs/states/`.
- **The website** asks for the state, the delivery company (from the bill) and a year of usage (a typical home, 12 months from the bills, or an estimate from one bill in dollars), and leads with the answer: the best supplier and plan for that household, up to three alternatives that differ in a way a shopper cares about (no cancellation fee, a longer fixed price, 100% renewable, no bill credit to miss), and "Should I switch?" in plain words for the state. Outside Texas it says whether any offer beats the utility's standard price at all, in dollars. Areas without supplier choice (Texas city utilities and co-ops, Massachusetts light plants, Ohio and Illinois co-ops and city systems) get an option of their own that says so and shows no offers. The full ranked list, with its warning flags, is behind an expander; a short "How to use this site" and a FAQ are too. **Copy for AI** and **Ask Claude / ChatGPT / Grok / Perplexity** take exactly the current view (top 25 options, the price to compare, sources, caveats, and the household's usage if "Include my numbers" is ticked) to the person's own AI chat. Before the list, **What can I change?** explains the delivery company (can't change; its share of the bill) and the supplier (can), asks three quick questions that stay on the page, lists every option open in the state with what it saves or costs a year, and ends with one next step. Choices live in the address (`?st=TX&area=oncor&short=1`); usage never does.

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

`data/delivery-rates.json` is maintained by hand too: each value is entered only after a person reads it in the tariff. `node tools/check-delivery.js` (weekly, in the data workflow) downloads every tariff and confirms each value still appears; the tests fail 14 days after a company's next scheduled change (from the calendar in `docs/delivery-costs.md`) or when its values were last checked more than 12 months ago. `data/default-rates.json` is maintained by hand from the official sources listed in it and in [SOURCES.md](SOURCES.md).

## Files

| Path | What |
| --- | --- |
| `lib/efl.js` | EFL parser: finds every price, classifies it, and resolves the reading against the EFL's own averages |
| `lib/cost.js` | Cost math, shared by the build, the tests and the website |
| `lib/verdict.js`, `lib/urlstate.js` | The "Should I switch?" verdict for the selected offer, and the choices kept in the address; shared by the website and the tests |
| `lib/guide.js`, `data/options.json` | "What can I change?": the options open in each state, priced at the household's usage, and one next step from three answers kept only on the page; help programs, town programs and optional rates, each with its official source and the date it was checked, if it was |
| `lib/dates.js` | The date line every entry carries (see [Dates](#dates)), shared by the website, Copy for AI and the tests |
| `lib/aicopy.js` | The Copy for AI text and the Ask links (size cap, personal-data toggle, link-length rule), shared by the website and the tests |
| `tools/` | Fetchers and the data build |
| `data/texas-plans.json` | Every Texas plan: Power to Choose's facts, the terms read from its EFL, the check, and flags |
| `data/state-averages.json` | Each state's average all-in price (EIA), for rough bills |
| `data/parse-report.json` | Counts and every failure, with its reason and host |
| `data/tdu.json`, `data/tdu-puct.json` | Delivery charges: today's (PUCT) and every value seen on EFLs |
| `data/delivery-rates.json` | Delivery charges and statewide taxes per delivery company outside Texas, read from each tariff (checked by `tools/check-delivery.js`; the tests fail once a company is past its next scheduled rate change) |
| `data/default-rates.json`, `data/ma-offers.json`, `data/dc-offers.json`, `data/ri-offers.json`, `data/oh-offers.json`, `data/il-ptc-history.json`, `data/il-enforcement.json` | Other states: default rates, Massachusetts and Ohio offers, Illinois price history and Attorney General actions |
| `site/` | The website: plain HTML, CSS and JavaScript, no outside scripts |
| `test/` | `node:test` tests; `test/fixtures/` holds the price sections of real EFLs |

## Dates

Every entry on the page shows its own date (lab rule 38). The fields are the same in every data file, all `YYYY-MM-DD`:

| Field | Page says | Means |
| --- | --- | --- |
| `updated` | "Updated Dec 23, 2026" | A script last copied it from the source. It's on the file when one download filled the whole file (`texas-plans`, `*-offers`, `il-ptc-history`, `tdu-puct`); an entry's own `updated` or `checked` is shown as well. |
| `checked` | "Checked Dec 30, 2026" | Someone or something opened the source and found this fact there. Always on the entry, never on the file: `options.json` (each program), `default-rates.json` (each utility's price, or one of its `periods` read on another day), `delivery-rates.json` (each company), `state-averages.json` (each state), `il-enforcement.json` (each action). |
| `linkChecked` | "Link checked Dec 28, 2026" | Only that the link opened. No entry has one yet. |
| none, or `null` | "Not checked yet" | No record. Never filled in from the file, the build or another entry. |

`reviewed` on a file is when it was last gone through (`refresh.yml` reads it); it's never shown as an entry's date. A price's own period (`from`, `to`, `validTo`) is shown beside its date. Offer lists are downloaded weekly, so one more than 7 days old carries a warning.

## Cost

Nothing to run. The site is static files, and the data is rebuilt by a free weekly GitHub Actions job (`.github/workflows/update.yml`) that pushes the new data to a branch and links to its pull request in the run's summary; a person opens, checks and merges it. No paid AI or paid APIs anywhere. Your usage stays in your browser: it's never in the page's address, and the Ask links never carry it (with "Include my numbers" ticked, the data is copied for you to paste).

## License

MIT. The data comes from public government sources and the providers' own facts labels; see [SOURCES.md](SOURCES.md).
