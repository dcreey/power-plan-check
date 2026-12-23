# Sources and their terms

Every source is public and needs no account. Downloads are cached (`cache/`, not committed), done one request at a time per host with a pause of 2 seconds (10 seconds on retries), and identify themselves as `PowerPlanCheck/0.1 (open-source research; https://usefulailab.org/projects/power-plan-check)`.

## Texas

| Source | Used for | Terms found |
| --- | --- | --- |
| Power to Choose CSV export, <https://www.powertochoose.org/en-us/Plan/ExportToCsv> (Public Utility Commission of Texas) | The plan list: provider, plan, delivery area, prices at 500/1,000/2,000 kWh, term, cancellation fee, EFL link | The site's own footer links "Export Offers" for public download. No robots.txt (the address returns the home page). The site says the PUCT "is not responsible for the accuracy, legality, or content of an external site", and that providers post their own plans. No reuse restriction found. Texas government information is generally public under the Texas Public Information Act. Fetched once a day at most. |
| Each plan's Electricity Facts Label, at the link in the CSV (about 80 provider hosts) | Each plan's charges | EFLs are disclosures every provider must publish under PUCT rule 16 TAC §25.475. We store the facts read from them and link to the original; we don't republish the documents. `test/fixtures/` holds short excerpts (the price section) of 8 EFLs as test data. |
| Octopus Energy EFL pages (octopusenergy.com/efl) | The JSON in the page (`__NEXT_DATA__`) | The rendered page was viewed once in headless Chrome to find the $5 autopay discount the JSON leaves out. |
| PUCT monthly TDU rate reports, <https://www.puc.texas.gov/industry/electric/rates/tdr.aspx> (PDFs on ftp.puc.texas.gov) | Current residential delivery charges for Oncor, CenterPoint, AEP Texas Central and North, TNMP | Public government documents. |
| 16 TAC §25.475 (PUCT rule on EFLs) | How EFLs are laid out and what they must include | Public law. |

## Other states

| Source | Used for | Terms found |
| --- | --- | --- |
| energyswitchma.gov (Massachusetts Department of Energy Resources), `POST /consumers/compare`, one query per utility | Basic service rates (current and next period) and every supplier offer | The same read-only query the site's own pages make. No robots.txt (404) and no terms of use found on the site. 5 queries, 3 seconds apart. |
| PA PUC press release, November 30, 2026: <https://www.puc.pa.gov/press-release/2026/consumer-reminder-december-1-electric-price-changes-puc-urges-customers-to-review-bills-and-assistance-options> | Price to compare for all 11 Pennsylvania utilities from December 1, 2026 | Public government press release. (PAPowerSwitch: "Copyright ©2025 Pennsylvania Public Utility Commission. All Rights Reserved."; not used for data.) |
| PUCO Apples to Apples charts, energychoice.ohio.gov, one page per utility (links in `data/default-rates.json`) | Ohio prices to compare and their periods, and every residential supplier offer (`tools/fetch-oh.js`, `data/oh-offers.json`) | Public government pages. No robots.txt (404 on December 23, 2026) and no terms of use found; the footer links only PUCO's privacy notice. Six plain page loads, 3 seconds apart, cached for the day; the Excel/CSV/XML exports are form posts and aren't used. Supplier sign-up links are dropped (they carry referral tracking); terms-of-service links are kept. Offer terms are posted by suppliers; PUCO doesn't vouch for them. |
| Plug In Illinois (Illinois Commerce Commission): [ComEd](https://plugin.illinois.gov/understanding-the-price-to-compare/price-to-compare-comed.html), [Ameren](https://plugin.illinois.gov/understanding-the-price-to-compare/price-to-compare-ameren-illinois.html) | Illinois prices to compare | Public government pages. plugin.illinois.gov's robots.txt allows all agents (`User-agent: *`, `Allow: /`). |
| Plug In Illinois offers, [Compare Offers](https://plugin.illinois.gov/your-available-choices/offers-begin.html) | **Not used.** The offer lists are an iframe served from `icc.illinois.gov/plugin/offers?said=N`, and icc.illinois.gov's robots.txt is `User-agent: *` / `Disallow: /` (only the ICC's own search and accessibility crawlers are allowed), checked December 23, 2026. The page says the offers are "provided and maintained by" the suppliers. | Asking the ICC for an export or permission is listed in REPORT.md. |
| Plug In Illinois, [historical prices to compare (PDF)](https://plugin.illinois.gov/understanding-the-price-to-compare/historical-prices-to-compare-pdf.html) (`tools/fetch-il.js`, `data/il-ptc-history.json`) | ComEd and Ameren price to compare and Purchased Electricity Adjustment for every month since January 2017 | plugin.illinois.gov's robots.txt allows all agents. One download a week, cached. |
| ICC Office of Retail Market Development, [2026 annual report (Section 20-110)](https://www.ilga.gov/Documents/Reports/ReportsSubmitted/7101RSGAEmail15943RSGAAttachORMD%20Section%2020-110%20Report%202026.pdf), as filed with and published by the Illinois General Assembly | Illinois losses ($206 million a year; 1.28¢/3.05¢ per kWh more), switching counts, aggregation averages (8.66¢ / 11.962¢), Table 18 check | ilga.gov's robots.txt allows `/Documents/` (crawl delay 10 s). Read once, by hand; figures entered in `default-rates.json`. The ICC's own copy on icc.illinois.gov isn't read. |
| Illinois Attorney General press releases (links per entry in `data/il-enforcement.json`) | Enforcement actions against suppliers and vendors | No robots.txt (404) and no terms page found. Each release read once; only what it states is recorded. |
| Citizens Utility Board, [August 26, 2026 aggregation review](https://www.citizensutilityboard.org/blog/2026/08/26/cub-analysis-dont-assume-your-towns-municipal-aggregation-deal-will-save-you-money/) | Counts of aggregation programs above/below the utility price | robots.txt allows reading; pages say "All Rights Reserved", so facts are cited and linked, text and images aren't copied. |
| FirstEnergy, <https://www.firstenergycorp.com/customer_choice/maryland.html> | Potomac Edison (Maryland) standard offer service price | The utility's own public page. |
| Massachusetts Attorney General, [2026 competitive supply report press release](https://www.mass.gov/news/new-report-massachusetts-residents-lost-over-738-million-through-competitive-electric-supply-contracts-over-the-last-decade) | $87.4 million net loss (July 2024 to June 2025), $738.7 million over ten years | Public. mass.gov blocks automated downloads (HTTP 403), so the figure was confirmed through search results and press coverage, not by reading the report itself. |
| Citizens Utility Board, [August 10, 2026](https://www.citizensutilityboard.org/blog/2026/08/10/cub-review-of-state-data-comed-ameren-residential-customers-have-lost-more-than-2-3-billion-to-alternative-power-suppliers-over-last-decade/), summarizing the ICC Office of Retail Market Development's annual report | Illinois: $206 million over the last year, $2.3 billion since 2015 | A nonprofit's reading of state data; the ICC report itself should be cited once checked. |

## Who can choose (cited on the site, read December 23, 2026)

| Source | Used for |
| --- | --- |
| PUCT, [municipal utilities and co-ops FAQ](https://www.puc.texas.gov/consumer/facts/faq/muni) | Texas areas served by city utilities and co-ops aren't open to choice unless they opt in. The page refused our automated read (HTTP 402); its text was confirmed through search results. El Paso Electric, Entergy Texas, SWEPCO and Xcel (outside ERCOT) being outside retail choice is widely documented but should be checked against a PUCT page. |
| Mass.gov, [municipally owned electric companies](https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies); [220 CMR 11.02](https://www.mass.gov/files/220_cmr_11.00_6_17_16_0.pdf) | Massachusetts light plants (about 40) aren't served by competitive suppliers; the regulation excludes a municipal light department from "competitive supplier". The example towns should be checked against the list. |
| Energy Choice Ohio, [FAQs](https://energychoice.ohio.gov/Pages/FAQs.aspx) and [aggregation](https://energychoice.ohio.gov/Pages/What%20is%20Aggregation.aspx) | Co-op, city power system and PIPP Plus customers aren't eligible for choice; government aggregation exists. |
| Illinois Power Agency, [customer electric choice](https://ipa.illinois.gov/electricity-procurement/customer-electric-choice.html) | Choice is open to ComEd, Ameren Illinois and MidAmerican customers. |
| [16 TAC §25.475](https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-475) | No cancellation fee in Texas when a customer moves and gives a forwarding address (FAQ). |

## Checked but not used

- Connecticut: EnergizeCT blocks automated access; January 2027 standard service rates were filed but not approved when checked.
- PAPowerSwitch, Maryland: no export found.
- Illinois offers, the municipal aggregation list, the supplier list, complaint scorecards and e-Docket: all on icc.illinois.gov, which disallows automated reading. Third-party copies of the aggregation list (electricchoice.com and similar) aren't used either.
- Illinois suppliers' own sites: not used (RESEARCH.md, Illinois alternatives, item 6).
- National Grid and mass.gov rate pages return HTTP 403 to automated requests.
- Smart Meter Texas and Green Button: see RESEARCH.md. Not used; people type in or paste their own numbers.
- Express Energy, TriEagle and Veteran Energy EFLs are pages built by JavaScript with no text. Amigo and Tara Energy's EFL hosts (webs.amigoenergy.com, webs.taraenergy.com) didn't answer, and webs.justenergydeals.com returned HTTP 522. NEC Co-op Energy returned HTTP 403 to our user agent; we didn't try to get around that.
