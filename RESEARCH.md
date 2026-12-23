# Research notes (December 22–23, 2026)

## Texas: Power to Choose and EFLs

- **The CSV export works and is complete enough.** <https://www.powertochoose.org/en-us/Plan/ExportToCsv> returned 1,877 plans (944 English, 933 Spanish duplicates, plus an `END OF FILE` row). Columns include the delivery area (`TduCompanyName`), prices at 500/1,000/2,000 kWh, term, cancellation fee, renewable %, prepaid, time-of-use, rate type, a `MinUsageFeesCredits` flag, the EFL link (`FactsURL`) and the enrollment link. Delivery areas: Oncor 338 rows, CenterPoint 343, AEP Texas Central 332, TNMP 330, AEP Texas North 327, Lubbock 205, Nueces Coop 2.
- **The brief's Gexa example checks out.** "Gexa Choice Plus 12" in the Oncor area is listed at 19.2¢ / 6.3¢ / 12.4¢. Its EFL: energy 11.57¢/kWh, Oncor delivery $4.06/month + 6.8673¢/kWh, and a $125 bill credit at 1,000 kWh or more. At 999 kWh that's 18.84¢/kWh; at 1,000 kWh, 6.34¢. Delivery charges changed on December 1, 2026 (see below), so the same plan now costs 6.45¢ at 1,000 kWh.
- **Bill credits dominate the top of the list.** In every delivery area, 7 to 10 of the 10 plans with the lowest advertised 1,000 kWh price depend on a bill credit at 1,000 kWh. That's 47 parsed plans with a credit at 1,000 kWh or more, plus about 29 unparsed plans whose advertised prices show the same dip (the 1,000 kWh price is 2¢ or more below the straight line between the 500 and 2,000 kWh prices). Every parsed plan with that dip turned out to have a credit, so the dip is a reliable warning even without the EFL.
- **For a household just under 1,000 kWh most of the year** (test household A: 13,160 kWh, 8 months between 880 and 990 kWh), the plan advertised cheapest in the Oncor area costs about $1,970 a year against $1,594 for the cheapest plan for that household, and ranks 82nd of 93.
- **Minimum-usage fees are gone, for now.** No current EFL has a non-zero minimum-usage fee; several still print a "$0.00" line for one. The parser and cost math support them (and unit tests cover them) in case they come back.
- **EFLs follow 16 TAC §25.475**, but layouts vary widely: more than 100 label variants for the same charges. Most EFLs are PDFs that `pdftotext -layout` reads well. Exceptions:
  - Octopus Energy: HTML page with the terms as JSON, but not the $5 autopay discount the averages include (seen only on the rendered page).
  - Express Energy, TriEagle and Veteran Energy: pages built by JavaScript, no text without a browser.
  - Just Energy, Amigo and Tara "Simply Days": free daytime hours (a credit for energy used 9 a.m.–4 p.m., 33% of use assumed), plus a one-time $49.99 fee that the EFL spreads as 1/12 into its averages.
  - Chariot "Bright Nights": free nights, 35% of use assumed.
  - Texans Choice "Texas Instant": a $125 base charge that includes delivery, and an energy charge only above 1,000 kWh.
  - Pronto Power: daily fee ($0.39/day = $11.70 per 30 days), and the variable rate in the same row as the averages.
  - Spark: the credit "if your monthly usage is greater than 1,000 kWh", yet the EFL's own 1,000 kWh average includes it. The label contradicts itself at exactly 1,000 kWh.
  - Some EFLs (Discount Power and others) print no delivery charges at all.
- **Many EFLs show out-of-date delivery charges.** The PUCT's monthly report "as of December 1, 2026" gives Oncor $4.06 + 6.97¢/kWh and TNMP $7.56 + 9.34¢/kWh. 136 Oncor EFLs still use 6.8673¢ and 112 TNMP EFLs still use 7.771¢, so their advertised prices are about 0.10¢ (Oncor) and 1.57¢ (TNMP) per kWh too low. AEP, CenterPoint and Lubbock EFLs match. So the most common value across EFLs is not a safe source for delivery charges: on the newest EFL date (December 22) both old and new values appear. The PUCT reports are the source, and the site prices every plan with them.
- **EFL dates:** 809 of 834 parsed EFLs carry a date: 507 from December 2026, 258 from November, 44 from September and October.
- **Politeness:** about 80 hosts, one request at a time per host with 2-second gaps. One host (artemis-api.apge.com) answered 15 requests with HTTP 429; a retry at 10-second gaps fetched them all.

## Delivery charges (TDU)

- The PUCT publishes a monthly report per utility (Oncor, CenterPoint, AEP for both Central and North, TNMP) with the customer charge, metering charge, per-kWh charge, and average bills at 500/1,000/2,000 kWh. AEP's per-kWh charge is rounded to 0.1¢ and its average bills include percentage-of-revenue charges, so the per-kWh number is fitted from the average bills: 5.6906¢ (EFLs say 5.6898¢).
- Lubbock Power & Light isn't in the PUCT reports. The value on EFLs ($2.50 + 6.008¢) is used.
- Delivery charges change at least twice a year (March and September), and also after rate cases (Oncor on June 1 and again by December 1, 2026).

## Usage data

- **Smart Meter Texas** (ERCOT-run portal) gives each customer their own 15-minute interval data and monthly reads. SMT's interface guide lists CSV, Green Button XML and JSON among its formats. A walkthrough shows the "Energy Data 15 Min Intervals" report exported as a spreadsheet. CenterPoint's customers use SMT rather than a utility-hosted Green Button. Not used yet. Next step: read an SMT export, or a Green Button file, in the browser, so time-of-use plans can be priced on real hourly shares.
- Elsewhere, Green Button "Download My Data" exists at many utilities, with varying support.

## Outside Texas

- **Default rates are what matter most.** People who switch suppliers pay more on average:
  - Massachusetts: $87.4 million net loss from July 2024 to June 2025, and $738.7 million over ten years (Attorney General).
  - Illinois: more than $206 million in the last year and $2.3 billion since 2015 (Citizens Utility Board, from the ICC's report).
  - Connecticut and Pennsylvania have similar findings (from the brief, not re-checked here).
- **Massachusetts:** energyswitchma.gov's own JSON query returns, per utility, the basic service rate for the current period and the next one (for example Eversource East 17.323¢ from August 2026 to January 2027, then 15.576¢ from February to July 2027), plus every supplier offer with term, early termination fee, auto-renewal and new-customer-only. Of 136 supplier offers across the 5 utilities, 47 are priced above basic service in both known periods, and only 15 are below both. Town programs (municipal aggregation) appear for the ZIP you enter. Boston's Community Choice Electricity, for example, offers 13.644–16.231¢ fixed through December 2027, below basic service. They vary town by town, so they aren't shown yet.
- **Pennsylvania:** the PA PUC's press release lists every utility's price to compare from December 1, 2026. Prices change June 1 and December 1. PAPowerSwitch has no export.
- **Ohio:** each PUCO Apples to Apples page states the utility's price to compare and its period: AES Ohio 10.86¢ (June 2026 to May 2027); Duke 10.49¢ (December 2026 only); Ohio Edison 11.07¢, Illuminating 11.24¢, Toledo Edison 11.26¢ and AEP Ohio 10.19¢ (October to December 2026). Each page also lists every supplier offer in HTML (about 130–160 table rows per utility), which could be collected next.
- **Illinois:** Plug In Illinois gives ComEd 10.103¢ (October 2026 to May 2027, without the monthly adjustment) and Ameren's two tiers, 10.441¢ for the first 800 kWh and 8.262¢ above (October 2026 to May 2027). Ameren's page components don't add up to its totals.
- **Maryland:** Potomac Edison 12.433¢ through May 31, 2027 (FirstEnergy). BGE, Pepco, Delmarva and SMECO weren't collected.
- **Connecticut:** January 1, 2027 standard service rates were filed (reported as Eversource 14.929¢ and UI 15.65¢) but not approved when checked. EnergizeCT blocks automated access.
- Secondary "rate" sites (electricityrates.com, fedratecalc, and similar) often disagree with official numbers or with each other. Only official sources are used.

## Illinois alternatives

Plug In Illinois's offer list is served from icc.illinois.gov, whose robots.txt is `User-agent: *` / `Disallow: /` (checked December 23, 2026; only the ICC's own Elastic and Siteimprove crawlers are allowed). Here is what else was checked, and what can be used.

1. **Other ICC sources.**
   - Everything on icc.illinois.gov is covered by that robots.txt, every path and not just `/plugin/`. That includes:
     - Plug In Illinois's municipal aggregation list (`/plugin/MunicipalAggrigationList`)
     - its list of suppliers (`/plugin/suppliers`)
     - the monthly Complaint Scorecards and the switching statistics (`/downloads/public/`)
     - e-Docket
   - None of these were read.
   - **The ORMD 2026 annual report (Section 20-110) can be used.** The ICC files it with the General Assembly, and ilga.gov publishes it ([PDF](https://www.ilga.gov/Documents/Reports/ReportsSubmitted/7101RSGAEmail15943RSGAAttachORMD%20Section%2020-110%20Report%202026.pdf)). ilga.gov's robots.txt allows `/Documents/`, with a 10-second crawl delay. This is the legislature publishing a public report, not a way around the ICC's rule. It covers June 2025 to May 2026:
     - 1.14 million residential customers were on supplier service in May 2026: 19.1% of ComEd's customers and 39.9% of Ameren's.
     - Residential supplier customers paid $6.46 million a month more than ComEd's price to compare including the adjustment, and $10.73 million more than Ameren's. That is about $206 million a year, which confirms the Citizens Utility Board's figure. Per kWh, that's 1.28¢ more in ComEd's area and 3.05¢ more in Ameren's (1.82¢ and 2.43¢ without the adjustment).
     - Offers posted on Plug In Illinois in May 2026: 48 for ComEd and 15 for Ameren. The average fixed offer was 11.94¢. Posting is voluntary, and suppliers must honor the prices they post.
     - The average aggregation rate was 8.66¢ in ComEd's area and 11.962¢ in Ameren's, excluding green programs and those that match the price to compare. 443 programs were active.
     - Rates suppliers actually charged ranged from 2.2¢ to 38¢. Fees ranged from $0.25 a day to $9.99 a month, and flat bills from $19.99 to $273 a month.
     - Per-supplier annual rate reports are "available upon request" (footnote 16).
   - The ORMD's ComEd price including the adjustment for May 2026 (17.826¢, Table 18) matches Plug In Illinois's history (9.660 + 8.166). The tests check this.
2. **Plug In Illinois's own host (plugin.illinois.gov)** allows all agents. Its **historical prices to compare** cover ComEd and Ameren every month since January 2017, with each month's Purchased Electricity Adjustment (PEA), and come as PDF and Excel. The PDF is now read weekly (`tools/fetch-il.js`).
   - Over 2026, ComEd's adjustment averaged **+1.03¢** (from -1.55¢ to +8.17¢ in May). Ameren's averaged -0.17¢. The earlier note that ComEd's adjustment would "average near zero" was wrong and has been corrected.
3. **Citizens Utility Board.**
   - Its robots.txt allows reading, but its pages say "All Rights Reserved" and no reuse terms were found, so its facts are cited and linked, never copied.
   - Its August 26, 2026 review of the state's aggregation list found 434 active, priced programs:
     - Ameren: 245 of 259 priced above Ameren's rate.
     - ComEd: 6 of 175 above, 89 below, 70 matching ComEd's price and 10 nearly equal.
   - It publishes no data file, and it gives the $2.3 billion lost since 2015.
4. **Illinois Attorney General.** illinoisattorneygeneral.gov has no robots.txt (404), and no terms-of-use page was found. Its press releases give a citable list of actions against suppliers and their marketing vendors:
   - Rushmore Energy, June 4, 2026: $500,000, no marketing until December 15, 2029.
   - Clearview Electric, September 8, 2025: $8.4 million, permanent ban.
   - Direct Energy Services, April 17, 2025: $12 million, 12-month ban.
   - Spark Energy, January 16, 2025: lawsuit, pending.
   - Palmco Power IL (Indra Energy), December 18, 2024: $3.5 million, 18-month ban.
   - Teleperformance, a vendor, September 23, 2024: $10 million, no supplier marketing through July 31, 2026.
   - Residents Energy, October 2, 2023: lawsuit, pending.
   - The April 2025 release also lists eight suppliers settled with earlier, without dates or amounts.

   These are stored in `data/il-enforcement.json` with each release's URL.
5. **ComEd and Ameren.**
   - Their prices to compare are already used.
   - comed.com is a JavaScript application; its robots.txt request returns the app page.
   - ameren.com's robots.txt allows reading.
   - Neither was found to publish its own list of suppliers serving its area, nor any per-supplier customer counts or prices. Those are in the ORMD report only as totals.
6. **Suppliers' own sites.** Robots.txt was checked for 10 large suppliers:
   - Inspire Clean Energy disallows everything.
   - Ambit disallows `/rates-and-plans/illinois`.
   - Verde disallows its utility pages.
   - CleanChoice returned 403.
   - Constellation, IGS, Just Energy and XOOM allow most paths.

   Most show prices only after a ZIP code is entered (a form), their terms weren't reviewed, and, unlike Plug In Illinois postings, those prices carry no duty to honor them. **Not recommended.**
7. **Illinois Power Agency and aggregation.**
   - ipa.illinois.gov allows reading, but it publishes no per-town rates; the IPA's aggregation role is procurement guidance.
   - Per-town rates are on each town's or broker's own pages (for example Good Energy notices for Clinton and Alton), scattered and often out of date, or in the ICC's list, which is blocked.
   - Third-party copies of the ICC list (electricchoice.com and similar) aren't used, because they're built from the blocked list and have their own terms.
8. **Asking the ICC.** A draft request is in `docs/illinois-request.md`, for the owner to send. It asks for:
   - permission or a feed for the offer, aggregation and supplier lists
   - the complaint scorecards
   - the per-supplier annual rate reports

   The strongest ask is the rate reports, which the report says are available on request.

**Recommendation:** for each Illinois household, combine:

- the utility's price to compare for the months ahead
- **what utility customers actually paid over the last 12 months**, adjustment included, priced at the household's own usage
- the ICC's finding that supplier customers paid more on average
- the statewide aggregation figures, with a link to the state's list so people can find their town's rate
- the calculator, which takes any offer or town rate and compares it both ways
- the Attorney General's actions, matched to a supplier name the user types

Build nothing that reads icc.illinois.gov, and send the ICC request. Everything above is built except the request, which is the owner's to send.
