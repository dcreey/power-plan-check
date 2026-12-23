# Report: Power Plan Check proof of concept (night of December 22, 2026)

## Summary

The Texas data is real and checked. Of the 944 English plans on Power to Choose, **822 (87%) have terms that reproduce all three average prices on their own facts label**. That's 96% of the labels that could be downloaded and read as text. Another 12 match only with fitted delivery charges and are marked as a weaker check. The website ranks plans by a year of real monthly bills for any household, flags the traps, and compares offers with default rates in five other states. 24 tests pass.

The headline finding, reproduced with the real data: for a household that uses a little under 1,000 kWh in most months, **the plan Power to Choose shows as cheapest costs about $376 more a year than the best plan for that household, and ranks 82nd of 93**. In every Texas delivery area, 7 to 10 of the 10 plans advertised cheapest depend on a bill credit at 1,000 kWh.

## What works

- **Texas pipeline** (`tools/fetch.js`, `tools/build-data.js`, `lib/efl.js`):
  - Downloads the CSV and about 940 EFLs politely, with a cache and retries.
  - Parses PDFs and HTML into structured terms: base charge, energy tiers, time of use and free hours, bill credits with thresholds (including credits that only apply in a usage window), minimum-usage fees, autopay credits, one-time fees, delivery charges, and bundled delivery.
  - Checks each reading against the EFL's own 500/1,000/2,000 kWh averages.
  - `data/parse-report.json` lists every failure, with its reason and host.
- **Counts:**

  | | Plans |
  | --- | --- |
  | Matched on the first, direct reading | 773 |
  | Matched with another reading, recorded per plan (Octopus autopay discount 29, base-charge choice 15, "or more" threshold 5) | 49 |
  | Matched only with fitted delivery charges (weaker check) | 12 |
  | EFL read but not matched | 19 |
  | EFL not downloadable (Amigo and Tara hosts down, Just Energy deals 522, NEC Co-op 403) | 56 |
  | EFL is a JavaScript page with no text (Express, TriEagle, Veteran) | 35 |

- **Delivery charges from the PUCT's monthly reports** (`tools/fetch-tdu.js`). Every plan is priced with today's charges. This exposed 248 EFLs (136 Oncor, 112 TNMP) whose advertised prices still use delivery charges from before December 1. Those prices are too low by about 0.10¢ (Oncor) and 1.57¢ (TNMP) per kWh.
- **Default-rate table** (`data/default-rates.json`), from official sources only, each with its period:
  - Massachusetts: 5 utilities, current and next period, plus 136 supplier offers from energyswitchma.gov.
  - Pennsylvania: 11 utilities, from December 1, 2026.
  - Ohio: 6 utilities.
  - Illinois: 2 utilities, including Ameren's tiers.
  - Maryland: Potomac Edison only.

  Months with no published rate show as unknown and aren't guessed.
- **Website** (`site/`, plain HTML/CSS/JS, strict CSP, no outside scripts):
  - Takes a delivery area and 12 months of usage (or a typical year), kept in the browser and shareable via `#` links.
  - Ranks plans by year cost, shows each month's bill, and compares against "the plans that look cheapest on Power to Choose".
  - Flags missed bill credits ("misses its $125 credit in 8 of 12 months"), short terms, variable rates, time of use, autopay-only credits, and labels with old delivery charges.
  - Lists unpriced plans with a bill-credit warning derived from their advertised prices.
  - Outside Texas: shows the price to compare month by month, ranks Massachusetts offers against it, and has an offer calculator elsewhere.
  - Ask Claude / Ask ChatGPT / Copy for any AI, as in Card Benefits.
  - When none of the next 12 months has a posted rate (Ohio: most periods end December 31, 2026), it shows the latest posted price and its period, and compares offers per kWh only, with no dollar totals.
  - Checked in the browser for Texas (Oncor, CenterPoint), Massachusetts, Pennsylvania, Ohio, Illinois (Ameren's tiers) and Maryland, with no console errors. Screenshots: `docs/screenshots/`.
- **Tests** (`npm test`, 24 passing):
  - 8 real EFL layouts.
  - Thresholds, tiers, dates, averages-row quirks.
  - PUCT report parsing.
  - The bill-credit cliff (999 vs 1,000 kWh: 18.84¢ vs 6.34¢).
  - Credit and fee boundaries, bundled delivery.
  - Three made-up households ranked on synthetic plans.
  - On the committed data: every priced plan reproduces its own label (checked as a share of plans, so a bad week for one provider's host doesn't fail the build).
- **Household rankings on the real data** (`node tools/market-report.js`, which the weekly PR also posts with 15 random plans to check by hand). Household A uses just under 1,000 kWh in 8 months; household B is always above 1,000. In every area, the plan advertised cheapest ranks 58th to 83rd for household A and costs $376–$596 a year more than the best plan for it. For household B, a bill-credit plan is the cheapest in 5 of 6 areas. In other words the ranking does what it should: credit plans win only for households that reliably reach the threshold.
- **Repo:** MIT LICENSE, CLAUDE.md with the lab-rules block (identical to `docs/lab-rules.md`), `.gitignore` (covers `.env`), CI, the Security caller, a weekly data workflow that proposes a PR, and Dependabot. actionlint, zizmor and shellcheck pass locally.

## What doesn't work yet

- **13% of Texas plans aren't priced.** That's 91 the parser couldn't get (download failures and JavaScript pages) and 19 it couldn't match. The site lists them and warns about the likely bill credits. Express Energy, TriEagle and Veteran need a headless browser. Amigo and Tara need their hosts to come back (try again later).
- **Time-of-use plans use the EFL's assumed share** (for example 35% at night), not the household's. Interval data from Smart Meter Texas would fix this; there is no importer yet.
- **No ZIP lookup:** you pick your delivery company. No public ZIP-to-area table was found.
- **Ohio's supplier offers aren't collected,** though each Apples to Apples page has them in HTML. No offers are collected for Pennsylvania, Illinois or Maryland.
- **Maryland is partial** (BGE, Pepco, Delmarva and SMECO are missing). Connecticut, New Jersey, New York, New Hampshire, Maine, Rhode Island, Delaware and DC aren't collected.
- **Cancellation fees "per month remaining"** (Rhythm, BKV: $20 per month) aren't in the CSV's `CancelFee` and aren't parsed, so those plans show no fee.
- **Taxes, city underground charges and one-time fees** (other than ones the EFL spreads into its averages) aren't included.
- **Typical-year profiles** are rounded shapes, not from a cited dataset.
- **The data is a snapshot** (December 22–23, 2026). Ohio's periods end December 31, 2026, so its rates need updating in January.

## What a human expert must check

1. **A sample of parsed EFLs against the PDFs:** say 20 at random plus every "resolved" and "weaker check" plan (`check.direct: false` in `data/texas-plans.json`). The check against the averages is strong but not proof: a wrong reading can match three rounded numbers by coincidence. I spot-checked 8 random plans by hand and all were right.
2. **Bill-credit boundaries:** whether ">" vs ">=" thresholds are read as the provider bills them. Spark's EFL says "greater than 1,000" but its 1,000 kWh average includes the credit.
3. **Delivery charges:** that PUCT's December 1 report is what customers are billed today (Oncor 6.97¢, TNMP 9.34¢), and that pricing every plan with them is fair to plans whose EFLs show old charges.
4. **Default rates:**
   - Each number against its source.
   - Whether Pennsylvania prices really end May 31, 2027.
   - National Grid fixed vs variable basic service.
   - ComEd's purchased electricity adjustment.
   - Ameren's components not adding up.
5. **The loss figures:** the Massachusetts AG's $87.4M (mass.gov blocks automated reading, so the report itself wasn't read) and the ICC report behind CUB's $206M.
6. **Wording on the site:** "not financial advice", how traps are described, and the fairness of "Looks cheapest on Power to Choose" next to named providers.
7. **Terms of use:** none were found for Power to Choose or energyswitchma.gov. A quick note to PUCT and DOER before publishing would be prudent.

## Next steps

1. Owner: create `github.com/dcreey/power-plan-check`, push, and change `status` in the site's `projects.js` from idea when ready.
2. Read Smart Meter Texas interval CSV / Green Button XML in the browser: real monthly totals in one step, and real time-of-use shares.
3. Headless-browser fetch for the three JavaScript EFL hosts; parse cancellation fees per month remaining.
4. Ohio offers from the Apples to Apples HTML; Massachusetts town aggregation by ZIP.
5. Missing Maryland utilities and Connecticut once PURA approves January rates; then New Jersey and New York.
6. The weekly PR already lists 15 random plans to check (the project page promises people check a sample each refresh). Make that check part of merging.
7. Replace the typical-year shapes with ERCOT's published residential load profiles.

## How to see it

```sh
cd /Users/dcreey/dev/power-plan-check && npm test && sh build.sh && python3 -m http.server 8932 --directory dist
# http://127.0.0.1:8932/#TX/oncor/960,900,880,910,990,1250,1500,1600,1300,980,920,970   (household A)
```
