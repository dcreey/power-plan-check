# Report: Power Plan Check proof of concept (night of December 22, 2026)

## Summary

The Texas data is real and checked. Of the 944 English plans on Power to Choose, **822 (87%) have terms that reproduce all three average prices on their own facts label**. That's 96% of the labels that could be downloaded and read as text. Another 12 match only with fitted delivery charges and are marked as a weaker check. The website ranks plans by a year of real monthly bills for any household, flags the traps, and compares offers with default rates in five other states, including every residential supplier offer in Ohio (827). Illinois, whose offer list may not be read automatically, gets what utility customers actually paid over the last year, the ICC's own figures, and the Attorney General's actions against suppliers. 41 tests pass.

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
  - Ohio: 6 utilities, plus 827 supplier offers from PUCO's Apples to Apples charts (below).
  - Illinois: 2 utilities, including Ameren's tiers.
  - Maryland: Potomac Edison only.

  Months with no published rate show as unknown and aren't guessed.
- **Ohio supplier offers** (`tools/fetch-oh.js`, `lib/ohio.js`, `data/oh-offers.json`): all six utilities' residential charts, 827 offers, read from the plain pages (six loads, 3 seconds apart). Each offer keeps its rate, fixed or variable, term, introductory months, monthly fee, cancellation fee (and whether it's per month left), new-customers-only, gas-bundle-only, promotion text, the supplier's own details and its terms-of-service link. Each page's count of records matches the rows read, and its stated price to compare matches `default-rates.json`.
  - Priced: 822 of 827. Not priced: Santanna's bills tiered by usage, with no per-kWh price (5, one per utility).
  - Introductory or variable: 33 offers have an introductory price, and 65 are variable. "Fixed rate … for two months then defaults to a variable rate" is read from the details where the chart's introductory column says No.
  - Fees: 145 have a monthly fee, up to $45.32 (SFE's $1.49 daily charge). 4 Choice's flat $31–$124 a month covers usage up to a limit, and is priced that way.
  - Promotions are shown, not subtracted: 162 offers, such as reward dollars and rebates.
  - Household A, priced per kWh against each utility's latest posted price to compare: **536 of 822 priced offers cost more**. Among the 549 whose price lasts a year, 395 cost more. By utility: AEP Ohio 129 of 144, Duke 127 of 154, AES Ohio 100 of 119, Ohio Edison 81 of 148, Illuminating 53 of 131, Toledo Edison 46 of 131.
- **Illinois, without the offer list.** Plug In Illinois's offers, aggregation list, supplier list and complaint scorecards are all served from icc.illinois.gov, whose robots.txt disallows every automated agent, so none are read (RESEARCH.md, "Illinois alternatives"). The site gives Illinois households:
  - **What utility customers actually paid over the last 12 months**, priced at their own usage. This is the price to compare plus each month's adjustment, from Plug In Illinois's history (`tools/fetch-il.js`, every month since January 2017). At the test usage, ComEd supply cost $1,060 (10.93¢ per kWh) and Ameren $967.
  - ComEd's adjustment averaged +1.03¢ in 2026, so the earlier "near zero" note was wrong and is fixed.
  - **The ICC's own figures** (2026 annual report, from ilga.gov): supplier customers paid about $206 million more in a year, 1.34¢ per kWh more in ComEd's area and 2.86¢ in Ameren's (year totals). This confirms CUB's $206 million.
  - **Statewide aggregation figures:** ICC averages of 8.66¢ and 11.962¢. CUB's August 2026 counts: 245 of 259 Ameren-area programs above Ameren's rate, but only 6 of 175 in ComEd's area. There's a link to the state's list for a town's own rate.
  - **A calculator for any offer or town rate,** compared both with the months ahead and with the last 12 months actually paid. An optional supplier name is checked against Attorney General actions.
  - **Illinois Attorney General actions** (`data/il-enforcement.json`): 7 actions from 2023 to 2026, plus 8 earlier settlements, each with its release. Lawsuits are worded as allegations.
  - **A drafted request to the ICC** (`docs/illinois-request.md`, not sent) for permission or a feed, the complaint scorecards, and the per-supplier rate reports the ICC says are available on request.
- **Website** (`site/`, plain HTML/CSS/JS, strict CSP, no outside scripts):
  - Takes a delivery area and 12 months of usage (or a typical year), kept in the browser and shareable via `#` links.
  - Ranks plans by year cost, shows each month's bill, and compares against "the plans that look cheapest on Power to Choose".
  - Flags missed bill credits ("misses its $125 credit in 8 of 12 months"), short terms, variable rates, time of use, autopay-only credits, and labels with old delivery charges.
  - Lists unpriced plans with a bill-credit warning derived from their advertised prices.
  - Outside Texas: shows the price to compare month by month, ranks Massachusetts and Ohio offers against it, and has an offer calculator elsewhere.
  - Ohio: offers whose price lasts a year are ranked first; shorter, introductory and variable prices are listed apart, compared only over the months they last. Flags: more than the price to compare (with the dollar difference when every month compared has a posted price), introductory then variable, variable, fixed for only N months, monthly fee, flat bill, cancellation fee (per month left), only if you also buy gas from the supplier (Santanna's lowest prices), new customers only, and promotion not counted. Each offer opens to show the supplier's details and its terms of service.
  - **Shopper-first layout (December 23, 2026):** the best option for the household, up to three alternatives with what makes each different, "Should I switch?" per state, and outside Texas whether any offer beats the standard price at all, in dollars. Areas with no supplier choice say so and show no offers. The full list, "How to use this site" and a FAQ (delivery company vs supplier, price to compare, bill-credit traps, power and meter, how to switch and cancel, contract end, who can choose) are behind expanders. On a 1366×768 laptop the answer fits on one screen for Texas, Massachusetts and Ohio; Illinois runs slightly over with an offer entered. Screenshots: `docs/screenshots/*-laptop.jpg`, `*-phone.jpg`.
  - **Copy for AI and Ask Claude / ChatGPT / Grok / Perplexity** (`lib/aicopy.js`, 5 tests): the current view as text (Texas Oncor at a typical 9,700 kWh: 8,300 characters, top 25 of 93 plans), with "Include my numbers" (on by default). Checked in the browser: the "See what's copied" text for TX, MA, OH, IL, PA, MD and an area without choice; toggled off, no usage or costs in the text; every Ask link with numbers on carries only the short note; Copy for AI by keyboard; filters and back/forward through the address; an old `#` usage link loads once and leaves the address. No console errors.
  - When none of the next 12 months has a posted rate (Ohio: most periods end December 31, 2026), it shows the latest posted price and its period, and compares offers per kWh only, with no dollar totals.
  - Illinois: checked in the browser for ComEd and Ameren, including the past-year table, the aggregation and Attorney General sections, an 11.49¢ offer, and supplier-name matches (Clearview, Spark). Screenshot: `docs/screenshots/illinois-laptop.jpg`.
  - Checked in the browser for Texas (Oncor, CenterPoint), Massachusetts, Pennsylvania, Ohio (Ohio Edison, Duke's flat bills and SFE's fee checked by hand, AES Ohio with posted months), Illinois (Ameren's tiers, ComEd with the Plug In Illinois note) and Maryland, with no console errors. Screenshots: `docs/screenshots/`.
- **Tests** (`npm test`, 41 passing):
  - Copy for AI: rounding, the 20,000-character cap with "top N of M", the personal-data toggle, and the link-length rule (no usage in any Ask link).
  - Illinois:
    - the price-history parser, including Ameren's two tiers
    - ComEd's May 2026 price with its adjustment (17.826¢), matching the ICC report's Table 18
    - the history agreeing with `default-rates.json`
    - the past-year math
    - the Attorney General data: primary-source URLs, dates, types, and lawsuits worded as allegations
    - supplier-name matching on whole words only
  - Ohio: a trimmed real chart (8 offers covering each odd case, including a gas-bundle-only offer), introductory months from words, months known, fees, flat bills, no-dollar comparisons when no price to compare is posted, and, on the committed data, every utility read and its price to compare agreeing with the table.
  - 8 real EFL layouts.
  - Thresholds, tiers, dates, averages-row quirks.
  - PUCT report parsing.
  - The bill-credit cliff (999 vs 1,000 kWh: 18.84¢ vs 6.34¢).
  - Credit and fee boundaries, bundled delivery.
  - Three made-up households ranked on synthetic plans.
  - On the committed data: every priced plan reproduces its own label (checked as a share of plans, so a bad week for one provider's host doesn't fail the build).
- **Household rankings on the real data** (`node tools/market-report.js`, which the weekly PR also posts with 15 random plans to check by hand). Household A uses just under 1,000 kWh in 8 months; household B is always above 1,000. In every area, the plan advertised cheapest ranks 58th to 83rd for household A and costs $376–$596 a year more than the best plan for it. For household B, a bill-credit plan is the cheapest in 5 of 6 areas. In other words the ranking does what it should: credit plans win only for households that reliably reach the threshold.
- **Repo:** MIT LICENSE, CLAUDE.md with the lab-rules block (identical to `docs/lab-rules.md`), `.gitignore` (covers `.env`), CI, the Security caller, a weekly data workflow that proposes a PR, and Dependabot. actionlint, zizmor and shellcheck pass locally.

## Size of what the site serves

`dist/` after `sh build.sh` (December 23, 2026): **15 files, 1.45 MB, about 160 KB gzipped.** The biggest are `texas-plans.json` (910 KB, 85 KB gzipped) and `oh-offers.json` (391 KB, 47 KB gzipped). A visitor downloads only the page and the chosen state's file, so one visit is at most about 100 KB compressed.

If every choice state were added (about 57 utility areas in 16 states, roughly 100–150 offers each, at Ohio's ~470 bytes per offer with full details), the offer files would total about 3–4 MB (0.4–0.5 MB gzipped), and `dist/` about 5 MB in roughly 30 files. A visit would still load one state's file, under 100 KB compressed for any state but Texas.

## What doesn't work yet

- **13% of Texas plans aren't priced.** That's 91 the parser couldn't get (download failures and JavaScript pages) and 19 it couldn't match. The site lists them and warns about the likely bill credits. Express Energy, TriEagle and Veteran need a headless browser. Amigo and Tara need their hosts to come back (try again later).
- **Time-of-use plans use the EFL's assumed share** (for example 35% at night), not the household's. Interval data from Smart Meter Texas would fix this; there is no importer yet.
- **No ZIP lookup:** you pick your delivery company. No public ZIP-to-area table was found.
- **No offers are collected for Illinois** (robots.txt, above), **Pennsylvania or Maryland.** Illinois towns' own aggregation rates aren't shown either; only statewide figures and a link.
- **Ohio prices after the known months are unknown,** so a year can't be totaled for most offers. Until January's prices to compare are posted, all but AES Ohio's are compared with the rate that ends December 31, 2026. Ohio's electric-heating price to compare and its government aggregation programs aren't included.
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
5. **The loss figures:** the Massachusetts AG's $87.4M (mass.gov blocks automated reading, so the report itself wasn't read). The Illinois $206M is now checked against the ICC report itself ($6.46M + $10.73M a month).
6. **Wording on the site:** the "Should I switch?" text per state, the areas-without-choice text (Texas non-ERCOT utilities, the Massachusetts example towns, Ohio PIPP Plus; see SOURCES.md, "Who can choose"), the FAQ's Texas cancellation-fee line, "not financial advice", how traps are described, and the fairness of "Looks cheapest on Power to Choose" next to named providers.
7. **Terms of use:** none were found for Power to Choose, energyswitchma.gov or energychoice.ohio.gov. A quick note to PUCT, DOER and PUCO before publishing would be prudent.
8. **Illinois:**
   - Review and send `docs/illinois-request.md` to the ICC's Office of Retail Market Development.
   - Check `data/il-enforcement.json` against the releases, especially whether the Spark and Residents lawsuits have since been resolved.
   - Check the wording of the Attorney General section on the site.
9. **Ohio offers:** spot-check a few against the chart (the weekly PR lists 5 at random), especially introductory months read from words and the flat-bill offers.

## Next steps

1. Owner: the repo is public at `github.com/dcreey/power-plan-check`; push these local commits when ready (each push is the owner's call), and change `status` in the site's `projects.js` from idea when ready.
2. Read Smart Meter Texas interval CSV / Green Button XML in the browser: real monthly totals in one step, and real time-of-use shares.
3. Headless-browser fetch for the three JavaScript EFL hosts; parse cancellation fees per month remaining.
4. Massachusetts town aggregation by ZIP; Ohio government aggregation; Illinois offers if the ICC allows it.
5. Missing Maryland utilities and Connecticut once PURA approves January rates; then New Jersey and New York.
6. The weekly PR already lists 15 random plans to check (the project page promises people check a sample each refresh). Make that check part of merging.
7. Replace the typical-year shapes with ERCOT's published residential load profiles.

## How to see it

```sh
npm test && sh build.sh && python3 -m http.server 8932 --directory dist
# http://127.0.0.1:8932/?st=TX&area=oncor, then open "enter your 12 months" and type household A:
# 960, 900, 880, 910, 990, 1250, 1500, 1600, 1300, 980, 920, 970 (Jan..Dec; an old #TX/oncor/... link still loads them once)
```
