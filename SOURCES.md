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
| PUCO Apples to Apples charts, energychoice.ohio.gov, one page per utility (links in `data/default-rates.json`) | Ohio prices to compare and their periods | Public government pages, read once each. Each page also lists every supplier offer (not collected yet). |
| Plug In Illinois (Illinois Commerce Commission): [ComEd](https://plugin.illinois.gov/understanding-the-price-to-compare/price-to-compare-comed.html), [Ameren](https://plugin.illinois.gov/understanding-the-price-to-compare/price-to-compare-ameren-illinois.html) | Illinois prices to compare | Public government pages. |
| FirstEnergy, <https://www.firstenergycorp.com/customer_choice/maryland.html> | Potomac Edison (Maryland) standard offer service price | The utility's own public page. |
| Massachusetts Attorney General, [2026 competitive supply report press release](https://www.mass.gov/news/new-report-massachusetts-residents-lost-over-738-million-through-competitive-electric-supply-contracts-over-the-last-decade) | $87.4 million net loss (July 2024 to June 2025), $738.7 million over ten years | Public. mass.gov blocks automated downloads (HTTP 403), so the figure was confirmed through search results and press coverage, not by reading the report itself. |
| Citizens Utility Board, [August 10, 2026](https://www.citizensutilityboard.org/blog/2026/08/10/cub-review-of-state-data-comed-ameren-residential-customers-have-lost-more-than-2-3-billion-to-alternative-power-suppliers-over-last-decade/), summarizing the ICC Office of Retail Market Development's annual report | Illinois: $206 million over the last year, $2.3 billion since 2015 | A nonprofit's reading of state data; the ICC report itself should be cited once checked. |

## Checked but not used

- Connecticut: EnergizeCT blocks automated access; January 2027 standard service rates were filed but not approved when checked.
- PAPowerSwitch, Ohio (offers), Maryland: no export; Ohio's offers are in the HTML of each Apples to Apples page and could be read.
- National Grid and mass.gov rate pages return HTTP 403 to automated requests.
- Smart Meter Texas and Green Button: see RESEARCH.md. Not used; people type in or paste their own numbers.
- Express Energy, TriEagle and Veteran Energy EFLs are pages built by JavaScript with no text. Amigo and Tara Energy's EFL hosts (webs.amigoenergy.com, webs.taraenergy.com) didn't answer, and webs.justenergydeals.com returned HTTP 522. NEC Co-op Energy returned HTTP 403 to our user agent; we didn't try to get around that.
