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
| ICC Office of Retail Market Development, [2026 annual report (Section 20-110)](https://www.ilga.gov/Documents/Reports/ReportsSubmitted/7101RSGAEmail15943RSGAAttachORMD%20Section%2020-110%20Report%202026.pdf), as filed with and published by the Illinois General Assembly | Illinois losses ($206 million a year, the sum of Tables 21 and 22; 1.34¢/2.86¢ per kWh more, the year totals), switching counts, aggregation averages (8.66¢ / 11.962¢), Table 18 check | ilga.gov's robots.txt allows `/Documents/` (crawl delay 10 s). Read once, by hand; figures entered in `default-rates.json`. The ICC's own copy on icc.illinois.gov isn't read. |
| Illinois Attorney General press releases (links per entry in `data/il-enforcement.json`) | Enforcement actions against suppliers and vendors | No robots.txt (404) and no terms page found. Each release read once; only what it states is recorded. |
| Citizens Utility Board, [August 26, 2026 aggregation review](https://www.citizensutilityboard.org/blog/2026/08/26/cub-analysis-dont-assume-your-towns-municipal-aggregation-deal-will-save-you-money/) | Counts of aggregation programs above/below the utility price | robots.txt allows reading; pages say "All Rights Reserved", so facts are cited and linked, text and images aren't copied. |
| FirstEnergy, <https://www.firstenergycorp.com/customer_choice/maryland.html> | Potomac Edison (Maryland) standard offer service price | The utility's own public page. |
| Massachusetts Attorney General, [2026 competitive supply report press release](https://www.mass.gov/news/new-report-massachusetts-residents-lost-over-738-million-through-competitive-electric-supply-contracts-over-the-last-decade) | $87.4 million net loss (July 2024 to June 2025), $738.7 million over ten years | Public. Read in a browser on December 23, 2026 (our scripted requests got HTTP 403; an independent check got HTTP 200 with plain curl). |
| Citizens Utility Board, [August 10, 2026](https://www.citizensutilityboard.org/blog/2026/08/10/cub-review-of-state-data-comed-ameren-residential-customers-have-lost-more-than-2-3-billion-to-alternative-power-suppliers-over-last-decade/), summarizing the ICC Office of Retail Market Development's annual report | Illinois: $206 million over the last year, $2.3 billion since 2015 | A nonprofit's reading of state data; the ICC report itself should be cited once checked. |

## Who can choose (cited on the site, read December 23, 2026)

| Source | Used for |
| --- | --- |
| PURA (Texas Utilities Code) [§40.051](https://statutes.capitol.texas.gov/Docs/UT/htm/UT.40.htm#40.051) and [§41.051](https://statutes.capitol.texas.gov/Docs/UT/htm/UT.41.htm#41.051) | Texas city utilities' governing bodies and co-ops' boards decide "when or if" to offer customer choice. The official site is a script app, so the text was read on the texas.public.law copy. (The PUCT FAQ cited before, puc.texas.gov/consumer/facts/faq/muni, now returns HTTP 404.) El Paso Electric, Entergy Texas, SWEPCO and Xcel (outside ERCOT) being outside retail choice is widely documented but should be checked against a PUCT page. |
| Mass.gov, [municipally owned electric companies](https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies); [220 CMR 11.02](https://www.mass.gov/files/220_cmr_11.00_6_17_16_0.pdf) | Massachusetts light plants (about 40) aren't served by competitive suppliers; the regulation excludes a municipal light department from "competitive supplier". The example towns should be checked against the list. |
| Energy Choice Ohio, [FAQs](https://energychoice.ohio.gov/Pages/FAQs.aspx) and [aggregation](https://energychoice.ohio.gov/Pages/What%20is%20Aggregation.aspx) | Co-op, city power system and PIPP Plus customers aren't eligible for choice; government aggregation exists. |
| Illinois Power Agency, [customer electric choice](https://ipa.illinois.gov/electricity-procurement/customer-electric-choice.html) | Choice is open to ComEd, Ameren Illinois and MidAmerican customers. |
| [16 TAC §25.475](https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-475) | No cancellation fee in Texas when a customer moves and gives a forwarding address (FAQ). |
| [16 TAC §25.483](https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-483) (i)-(j) | Texas: no shutoff in an extreme weather emergency, or while an aid agency's pledge is being paid (read December 30, 2026). | Public law. |
| Mich. Admin. Code [R 460.130](https://www.law.cornell.edu/regulations/michigan/Mich-Admin-Code-R-460-130) to [460.133](https://www.law.cornell.edu/regulations/michigan/Mich-Admin-Code-R-460-133); [220 ILCS 5/8-205](https://www.ilga.gov/documents/legislation/ilcs/documents/022000050K8-205.htm); [16 NYCRR 11.5](https://www.law.cornell.edu/regulations/new-york/16-NYCRR-11.5) | Shutoff rules in Michigan, Illinois and New York (read December 30, 2026). | Public law. |

## How often you can switch (cited on the site, read December 23, 2026)

Leads from `docs/switching-limits.md` (an AI agent's research). Only what was read in the source itself is used; "no rule limits how often" means none of these rules sets a limit.

| Source | Used for |
| --- | --- |
| [16 TAC §25.474](https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-474) | Texas: a switch can be asked for on a specific date (self-selected switch); 3 federal business days to rescind after getting the terms of service, not for move-ins. |
| [16 TAC §25.480](https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-480) | Texas: a provider may put a switch-hold on during a deferred payment plan ((j)(7)), removed after the deferred balance is paid ((j)(8)), or when a level or average payment plan is set up while the customer is delinquent ((h)(5)). Holds for meter tampering (§25.126) aren't mentioned on the site. |
| [M.G.L. c. 164 §1F](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXII/Chapter164/Section1F) (8)(a)(ix) | Massachusetts: rescind until midnight on the third day after receiving the written confirmation. ("No minimum stay on basic service" was dropped: this statute doesn't say it.) |
| [Ohio Adm. Code 4901:1-10-29](https://codes.ohio.gov/ohio-administrative-code/rule-4901:1-10-29) | Ohio: 7 days from the postmark on the utility's notice to rescind (G(1)(c)); no costs or penalties for returning to the standard offer when a contract ends (I(1)). |
| [Ohio Edison supplier tariff](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/OE-Supplier-Tariff-Master-FINAL.pdf) | Ohio: a switch is effective on the next meter read date if received at least 12 calendar days before it. |
| 83 Ill. Adm. Code [412.210](https://www.ilga.gov/commission/jcar/admincode/083/083004120C02100R.html), [412.220](https://www.ilga.gov/commission/jcar/admincode/083/083004120C02200R.html) | Illinois: 10 calendar days after the utility's enrollment notice to rescind; residential customers may end a supplier contract at any time without termination fees. |
| Ameren Illinois [Rider BGS](https://www.ameren.com/-/media/rates/files/illinois/aiel22rdbgs.pdf) (Sheet 22.002) and [Rider RTP](https://www.ameren.com/-/media/rates/files/illinois/aiel27rdrtp.pdf) (Sheet 27) | A customer returning to BGS who doesn't choose a supplier or RTP by the meter read at the end of the second full billing month stays on BGS for 12 consecutive months, and may return to the same supplier only if the return was in error or inadvertent; a DS-1 customer leaving RTP can't rejoin it for 12 months. |
| [220 ILCS 5/16-115E](https://www.ilga.gov/Documents/legislation/ilcs/documents/022000050K16-115E.htm) | Illinois: suppliers can't enroll customers with LIHEAP in the past 12 months or on PIPP, except government aggregation or an ICC-approved savings guarantee plan. |
| [52 Pa. Code §57.174](https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/052/chapter57/s57.174.html&d=reduce) | Pennsylvania: the utility makes the change within 3 business days of the enrollment transaction. |
| [COMAR 20.53.04.02](https://www.law.cornell.edu/regulations/maryland/COMAR-20-53-04-02) | Maryland: enrollments and drops effective within 3 business days (B); the utility needn't process more than two enrollments and two drops per customer per bill cycle (E). |
| [Md. Code, Pub. Util. §7-510(d)](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gpu&section=7-510&enactments=false) (current text) and [2026 Laws of Maryland Ch. 353](https://mgaleg.maryland.gov/2026RS/Chapters_noln/CH_353_hb1532e.pdf) (HB 1532) | Maryland residential supply other than standard offer: non-green prices at most 100% of the standard offer rate on the agreement date (terms up to 23 months), 105% (24–35), 110% (36); terms at most 36 months; non-green auto-renewal only with notice 90 and 30 days before; green power may not auto-renew; variable rates only time-of-use, seasonal (twice a year at most), or never above the standard offer rate. Ch. 353 made the 100/105/110% caps, the 36-month limit and the third variable type (its exact effective date for this section wasn't checked). **Correction:** an earlier version said contracts from 2025 can't charge a cancellation fee. That clause was struck from SB 1 (Ch. 537) before enactment and isn't in §7-510; it was read from text that lost the strike-through. |

Not used, because the source couldn't be read or doesn't say it: Texas switches in 1–4 business days (ERCOT protocols, not read); ComEd's 18-day notice and its hourly-plan (Rate BESH) 12-month lockout and Ameren's 10-day-plus-2 notice (tariffs not found); Massachusetts switching at the next meter read with 2 business days' notice (not in 220 CMR 11.04–11.05); Ohio's one switch per billing month; Maryland's "Do Not Transfer" list.

## Why switchers pay more, and what's on the bill (cited on the site, read December 23, 2026)

| Source | Used for |
| --- | --- |
| Massachusetts Attorney General, [March 31, 2026 press release](https://www.mass.gov/news/new-report-massachusetts-residents-lost-over-738-million-through-competitive-electric-supply-contracts-over-the-last-decade) | $87.4 million net loss July 2024–June 2025; $738.7 million over ten years; low-income $286 vs $181 a year; suppliers 10–30% above basic service caused over 51% of losses. Read in a browser (mass.gov refuses automated requests). The full report (mass.gov/doc/2026-competitive-supply-report) couldn't be read as text, so its other figures (share of households paying more) aren't used. |
| ICC Office of Retail Market Development, [2026 annual report](https://www.ilga.gov/Documents/Reports/ReportsSubmitted/7101RSGAEmail15943RSGAAttachORMD%20Section%2020-110%20Report%202026.pdf) | June 2025–May 2026, including the monthly adjustment, the year totals in Tables 21 and 22: ComEd 1.341¢/kWh more ($80 more at 500 kWh a month), Ameren 2.858¢ more ($171), mostly aggregation. The report's prose also gives 1.27¢/1.28¢ (ComEd) and 3.05¢ (Ameren, the average of the monthly figures); the site uses the year totals only. Table 21's printed 15-year total doesn't match the sum of its rows, so it isn't used; variable rates from 2.2¢ to 38¢; separate fees $0.25 a day to $9.99 a month. |
| Maryland Office of People's Counsel, [Consumer information on retail suppliers](https://opc.maryland.gov/Portals/0/Files/Publications/Consumer-Learning/Consumer%20information%20on%20retail%20suppliers%20FY24.pdf) (September 2023) | The standard offer is set through competitive auctions; door-to-door and phone sales warnings. Its line that supplier prices aren't regulated predates the 2024 and 2026 laws and isn't used. |
| Ameren Illinois [Rider BGS](https://www.ameren.com/-/media/rates/files/illinois/aiel22rdbgs.pdf) | The monthly Purchased Electricity Adjustment aligns supply costs with billings (passed on at cost). |
| [Md. Code, Pub. Util. §7-510(d)](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gpu&section=7-510&enactments=false) | Renewal notice, green power, variable rates and price caps, as in the row above. |
| EIA Electric Power Monthly, [Table 5.6.B](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b), and its [technical notes](https://www.eia.gov/electricity/monthly/pdf/technotes.pdf) | Residential average price, all in, January–October 2026 (preliminary): TX 16.03¢, MA 30.33¢, OH 18.91¢, IL 19.28¢, PA 21.31¢, MD 21.40¢. The notes say revenue includes all charges and the utility's taxes, and power marketers' sales are surveyed. Our scripted requests got "Access Denied"; read with a fetch tool twice, same figures (an independent check got HTTP 200 with plain curl and the same values). |

Not used: Connecticut, Pennsylvania and Ohio agency figures on switchers' losses (none read); Maryland OPC's 2018 figures (too old; the report wasn't read). Typical supply/delivery splits from utilities' sample bills weren't collected: the site's split is the EIA average minus the supply price, labeled rough.

## Delivery charges and statewide taxes (data/delivery-rates.json, read December 23, 2026)

Each value is in the file with the text as printed and its source; `tools/check-delivery.js` confirms they're still there.

| Source | Used for |
| --- | --- |
| Eversource [Greater Boston](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) and [Western MA](https://www.eversource.com/docs/default-source/rates-tariffs/wma-rates.pdf) rate summaries, Sept 1, 2026 | Rate R-1: $10.00 + 18.635¢ per kWh (eleven lines) |
| National Grid [Massachusetts Electric](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) and [Nantucket](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/nant_delivery.pdf) delivery summaries, Oct 1, 2026 | R-1: $10.00 + 22.829¢ (Nantucket 23.178¢) |
| [Unitil MA residential rates](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf), Nov 1, 2026 | R1: $8.50 + 27.798¢ |
| FirstEnergy Ohio tariff books: [Ohio Edison](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/OE-2026-Electric-Service.pdf), [Illuminating](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/CEI-2026-Electric-Service.pdf), [Toledo Edison](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/TE-2026-Electric-Service.pdf) | Rate RS and its riders; Rider TAS left out (not billed to suppliers' customers) |
| [AEP Ohio tariff book, December 2026](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) | Schedule RS, the riders sheet 104-1 marks as applying to suppliers' customers |
| [Duke Energy Ohio tariff (PUCO)](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) | Rate RS and riders; DCI and PSR not used (see DECISIONS 43) |
| AES Ohio sheets [D17](https://vault.aes.com/sites/aesvault.com/files/2026-01/D17-Residential-1-1-2026.pdf), [T8](https://vault.aes.com/sites/aesvault.com/files/2026-06/T08-TCRR-6-1-2026-rf.pdf), D28, D29, D30, D32, D36, D37, D39, D41 (linked from [the rates page](https://www.aes-ohio.com/rates-tariffs)) | Residential rate and riders; D31 not found |
| [Ohio Revised Code §5727.81](https://codes.ohio.gov/ohio-revised-code/section-5727.81) | kWh tax: 0.465¢ (first 2,000), 0.419¢, 0.363¢ |
| PECO [Supplement 41](https://www.puc.pa.gov/pcdocs/1960169.pdf) and [tariff](https://www.peco.com/cdn/assets/v3/assets/blt1b5616c79bacadb4/bltc70b88d49d2a1491/6abbe397d463362a37c0f102/Current_Electric_tariff_eff_Oct_1_2026_(003).pdf?branch=prod_alias) | Rate R, STAC, DSIC |
| [PPL tariff No. 202](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) | Rate RS, STAS, DSIC |
| Duquesne Light PUC filings [1859015](https://www.puc.pa.gov/pcdocs/1859015.pdf), [1904364](https://www.puc.pa.gov/pcdocs/1904364.pdf), [1927034](https://www.puc.pa.gov/pcdocs/1927034.pdf), [1908047](https://www.puc.pa.gov/pcdocs/1908047.pdf), [1950968](https://www.puc.pa.gov/pcdocs/1950968.pdf) | Rate RS, universal service, energy efficiency, STAS, DSIC |
| [FirstEnergy Pennsylvania tariff](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/PA/tariffs/fe-pa-retail-tariff.pdf) | Rate RS for Met-Ed, Penelec, Penn Power, West Penn and riders USC, EE&C, DSS, LEDC, SMT-C, DSIC, STAS |
| [Potomac Edison tariff](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) and [2026 EmPOWER filing](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/pending-tariff-revisions/PE-2026-EmPOWER-Surcharge.pdf) | Schedule R and surcharges, franchise tax surcharge; transmission left out (standard-offer customers only) |
| [M.G.L. c. 64H §6](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter64H/Section6), [Texas Tax Code §151.317](https://texas.public.law/statutes/tex._tax_code_section_151.317) | No sales tax on a home's electricity |

Not used: the Antigravity research in `docs/delivery-costs.md` (unverified) except as a map to these sources; ComEd, Ameren Illinois, Citizens', Pike, UGI, Wellsboro, BGE, Pepco, Delmarva.

## What can I change? (data/options.json and the guide, read December 23, 2026)

Each program, town program and optional rate is in `data/options.json` with its source and, where someone found it there, the date (`checked`); only `confirmed: true` entries appear on the page. Eligibility limits and amounts are shown only where the source states them.

| Source | Used for |
| --- | --- |
| Mass.gov (DPU Consumer Division), [Help paying your utility bill](https://www.mass.gov/info-details/help-paying-your-utility-bill) | Discount rate (benefit programs that qualify; six tiers from November 1, 2026; electric discounts 25%–92%), HEAP, arrearage management ($300, 60 days), budget billing, municipal aggregation |
| Mass. DPU, [Basic service information and rates](https://www.mass.gov/info-details/basic-service-information-and-rates) | Basic service bought on the open market twice a year, half a year's supply each time; 6-month fixed price; monthly pricing option; "does not make any profit" |
| ISO New England, [Winter 2026 Quarterly Markets Report](https://www.iso-ne.com/static-assets/documents/100037/a02_2026_07_21_mc_winter_2026_qmr_report.pdf) | Pipelines constrained in winter, driven by residential heating; higher gas prices the main driver of winter energy costs |
| PJM, [2025/2026 Base Residual Auction report](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2025-2026/2025-2026-base-residual-auction-report.pdf) | RTO capacity price $269.92/MW-day for 2025/26 vs $28.92 for 2024/25 (9.3 times); the COMED, ATSI, DAY, DEOK, PPL and other zones are in it. Not applied to Ameren Illinois (not in PJM), Massachusetts, Texas or Pike County |
| PUCO, [How are electric generation rates set?](https://puco.ohio.gov/utilities/electricity/resources/how-are-electric-generation-rates-set) | Every distribution utility buys the standard service offer in competitive wholesale auctions; the auction price is its main part, plus approved riders and administration fees; PIPP Plus customers can't shop |
| PUCO, [AEP Ohio price change release](https://puco.ohio.gov/news/puco-alerts-aep-ohio-customers-to-upcoming-price-changes) (April 30, 2025) | AEP Ohio: by law passes the cost along and earns no profit on it (said for AEP only); budget billing and assistance at PUCO's assistance page |
| PUCO, [Utility assistance programs](https://puco.ohio.gov/utilities/electricity/resources/utility-assistance-programs) | PIPP Plus (past-due balance and the rest of the bill forgiven with on-time payments), HEAP |
| Ohio Consumers' Counsel, [PIPP Plus fact sheet](https://occ.ohio.gov/factsheet/pipp-plus) | 175% of the federal poverty level; 5% of income, 10% in all-electric homes, $10 minimum |
| PA PUC, [Utility assistance programs](https://www.puc.pa.gov/about-the-puc/consumer-education/utility-assistance-programs/) | CAP (150% of federal poverty guidelines, call the utility), LIHEAP (hotline), budget billing (up to four adjustments a year) |
| PA PUC, [December 1, 2026 price change release](https://www.puc.pa.gov/press-release/2026/puc-encourages-consumers-to-prepare-for-rising-winter-electric-costs-as-december-1-brings-price-changes-11132026) | Price to compare based on wholesale market rates "not directly controlled by the Commission"; December 1 change |
| PA PUC, [June 1, 2026 price change release](https://www.puc.pa.gov/press-release/2026/puc-alerts-consumers-to-june-1-electric-price-changes-and-higher-summer-energy-costs-5-20-26) | Prices for all PUC-regulated electric utilities changed June 1 |
| PAPowerSwitch (PA PUC), [Standard Offer Program](https://www.papowerswitch.com/understanding-energy/about-rates-terms/standard-offer-program/) and [Time of use](https://www.papowerswitch.com/understanding-energy/about-rates-terms/time-of-use/) | 7% below the price to compare at enrollment, 12 months, no cancellation fee, PECO, Met-Ed, Penn Power and West Penn only; time-of-use at Duquesne, PECO and PPL |
| ICC Office of Retail Market Development, [2026 annual report](https://www.ilga.gov/Documents/Reports/ReportsSubmitted/7101RSGAEmail15943RSGAAttachORMD%20Section%2020-110%20Report%202026.pdf) | Municipal aggregation (as in the Illinois rows above); each town's rate on Plug In Illinois's list |
| Illinois DCEO, [Utility bill assistance FAQ](https://dceo.illinois.gov/communityservices/utilitybillassistance/faqs.html) | LIHEAP (hotline), ComEd low-income discount from January 1, 2026 for LIHEAP-approved customers; PIPP closed to new applications October 1, 2025 to August 15, 2026 (status now unconfirmed, not shown); Ameren electric discount "projected" (not shown) |
| Plug In Illinois, [ComEd price to compare](https://plugin.illinois.gov/understanding-the-price-to-compare/price-to-compare-comed.html) | 10.103¢ October 1, 2026 to May 31, 2027; the monthly adjustment makes customers pay "no more or less than ComEd's actual cost" |
| ComEd, [rates booklet](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt3a1828306a7f3fb6/65ccef76646b600009330912/07EXE131844-Res_Rates_booklet_0723-4c_508.pdf?branch=prod_alias) (2023) and [rate options](https://www.comed.com/SmartEnergy/InnovationTechnology/Pages/RateOptions.aspx) | Hourly Pricing (hourly market price, small monthly fee) and budget billing |
| Maryland DHS, [About energy assistance](https://dhs.maryland.gov/office-of-home-energy-programs/about-energy-assistance/) | EUSP (OHEP's electric grant, once per July–June year; apply online or 1-800-332-6347), Arrearage Retirement (up to $2,000, bill at least $300, once in five years), budget billing |
| Maryland Office of People's Counsel, [Summer 2025 electric rates guide](https://opc.maryland.gov/Portals/0/Files/Publications/Summer%202025%20Electric%20Rates%20Factsheet%206-12-25.pdf?ver=QCUNu6o6_wS67lPH7YZsVA%3D%3D) | Standard offer bought in four auctions over two years (25% each); utilities earn a small administrative fee, not their usual return; PJM capacity passed through; Potomac Edison's increase from October 2025 bills |
| TDHCA, [Community Affairs](https://www.tdhca.texas.gov/programs/community-affairs-division) | CEAP, through local agencies; Help for Texans page |
| Texas Senate Research Center, [SB 1976 bill analysis (2017)](https://capitol.texas.gov/tlodocs/85R/analysis/html/SB01976S.htm) | LITE-UP Texas's System Benefit Fund ran out by September 1, 2016; the bill didn't reinstate it |

Automated link checks get 403 from mass.gov and 404 from puco.ohio.gov; both sets of pages were read in a browser on December 23, 2026.

Not used: the Citizens Utility Board's count of Ameren-area town programs above Ameren's price (not an agency; it stays in the Illinois list section only); National Grid's discount-rate page (blocked automated reading; the mass.gov table covers it); PUCO's other release pages (404 to automated tools); a "no profit" statement for Pennsylvania's price to compare (none found on an official page, so the site doesn't say it); Maryland and Pennsylvania town aggregation (not confirmed); Texas level or average payment plans; the Illinois PIPP's current status; Ameren Illinois's low-income electric discount.

## States added from the batch-1 research (read December 24, 2026; DECISIONS 46-)

Antigravity's reports were leads; these are the documents each value was read in.

### District of Columbia

| Source | Used for | Terms found |
| --- | --- | --- |
| DC Power Connect JSON, <https://edocket.dcpsc.org/apis/api/retail-choice/offers?isCommercial=false&isRetail=true&renewablePercentMin=0&renewablePercentMax=100&itemsPerPage=50&pageNumber=1> and `/offers/{id}` (DC PSC) | Every residential offer and its fees (`tools/fetch-dc.js`) | The service behind search.dcpowerconnect.com; no robots.txt is served at edocket.dcpsc.org (the address returns the web app); dcpowerconnect.com's disclaimer says the site is for access to public information. |
| Pepco Rider SOS, Formal Case 1017 compliance filing, May 27, 2026, <https://edocket.dcpsc.org/apis/api/Filing/download?attachId=243515&guidFileName=d0b8b55c-6de8-4346-a7f8-8bfcf7b1daef.pdf> | Standard Offer Service, Schedule R, November 2026 to May 2027; Attachment C averages for the test | Public filing. |
| D.C. Register, July 17, 2026, notice on Pepco's PCA filing, <https://dcpsc.org/PSCDC/media/PDFFiles/DC-Register-FC-1017-FC-1134-ET-2026-01-7-17-26.pdf> | The proposed 0.638¢ Procurement Cost Adjustment (not used in the price; DECISIONS 48) | Public notice. |
| DC PSC Electric Bill Calculator, <https://dcpsc.org/Utility-Information/Electric/Electric-Bill-Calculator.aspx> | Schedule R customer charge, distribution blocks, riders | Commission page; its SETF and MESF are fiscal 2026's. |
| D.C. Code §8-1774.10 (SETF), §8-1774.10a (MESF), §47-2501(d-1) (delivery tax), §34-1502, <https://code.dccouncil.gov/> | Fiscal-2027 surcharges, the 0.7¢ delivery tax, who can choose | Public domain; the site asks scripts not to read it, so it's read by hand only. |
| 15 DCMR Chapter 41 (§4105.5) and Chapter 3 (§§327.15, 327.35), dcpsc.org | Switching rules | Public regulations. |
| DC PSC, utility discount programs, <https://dcpsc.org/Consumers-Corner/Programs/Utility-discount-programs,-bill-credits-and-other.aspx>; DOEE LIHEAP, <https://doee.dc.gov/liheap> | RAD, the senior and disabled credit, LIHEAP | Public pages. |
| EIA Electric Power Monthly Table 5.6.B (as above), October 2026 year to date | All-in residential price: DC 25.09¢ (and CT 27.27¢, ME 30.34¢, NH 27.28¢, RI 29.54¢, NJ 24.09¢, NY 29.12¢, MI 21.95¢, DE 18.21¢, VA 17.09¢) | Read with plain curl, HTTP 200. |

### Rhode Island

| Source | Used for | Terms found |
| --- | --- | --- |
| Empower RI rate card, <https://www.ri.gov/app/dpuc/empowerri/rate_card> (Division of Public Utilities and Carriers) | Every residential offer, Last Resort Service row (`tools/fetch-ri.js`; `test/fixtures/empower-ri-rate-card.html` is the December 24, 2026 page) | ri.gov's robots.txt disallows only /opengovernment/browse; public state page. |
| RI Energy Summary of Rates, Last Resort Service (R.I.P.U.C. No. 2096), October 1, 2026, <https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-10-1-Summary-of-Rates-2096.pdf> | Last Resort Service, October 2026 to March 2027 | Public tariff. |
| RI Energy Summary of Retail Delivery Rates (R.I.P.U.C. No. 2095), December 1, 2026, <https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-12-1_Summary_of_Rates_2095.pdf> | A-16 delivery charges | Public tariff. |
| A-60 Low Income Rate tariff (R.I.P.U.C. No. 2283), effective September 1, 2026, ripuc.ri.gov | The 25%/30% discount and who qualifies | Public tariff. |
| R.I. Gen. Laws §44-13-4 and RI Energy's letter on H-7703, June 2, 2026, <https://www.rilegislature.gov/Special/comdoc/House%20Finance%202026/06-02-2026--H7703--Nicholas%20S._Ucci(Rhode%20Island%20Energy)--FIN.pdf> | The 4% gross earnings tax | Public. |
| R.I. Gen. Laws §§39-26.7-5, 39-26.7-6, 39-3-1.2, webserver.rilegislature.gov | Switching by the next billing cycle, the $50 cancellation-fee cap, no automatic renewal, town aggregation | Public. |

### Connecticut

| Source | Used for | Terms found |
| --- | --- | --- |
| Office of Consumer Counsel, consumer alert, November 18, 2026, <https://portal.ct.gov/-/media/occ/11182026-consumer-alert-standard-service-rate-increase.pdf> | Standard Service, July 2026 and January 2027 | Public PDF. |
| C.G.S. chapter 283 (§16-245o), <https://www.cga.ct.gov/current/pub/chap_283.htm> | Supplier rules | Public statute. |
| Heating Help, utility assistance, <https://portal.ct.gov/heatinghelp/utility-assistance-information> | Low Income Discount Rate, Matching Payment Program, CEAP | Public page. |

### New Jersey

| Source | Used for | Terms found |
| --- | --- | --- |
| PSE&G price to compare, October 1, 2026, <https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/electric-ptc-website--2026-10-01.ashx> | PSE&G price to compare | Public PDF. |
| JCP&L price to compare, December 1, 2026, <https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/New%20Jersey/PriceToCompare.pdf> | JCP&L price to compare | Public PDF. |
| NJ BPU assistance programs, <https://www.nj.gov/bpu/assistance/programs/>; shopping, <https://www.nj.gov/bpu/commercial/shopping.html> | USF, PAGE, Lifeline; the link out | Public pages. |

### Maine

| Source | Used for | Terms found |
| --- | --- | --- |
| Maine PUC, Standard Offer rates (CMP, Versant BHD, Versant MPD small), <https://www.maine.gov/mpuc/regulated-utilities/electricity/standard-offer-rates> | Standard Offer 2026 and 2027 | www.maine.gov returns 403 to scripts; read once from the www1.maine.gov copy (DECISIONS 51). |
| Maine PUC, Residential Electricity Rates in Maine as of July 1, 2026, <https://www.maine.gov/mpuc/regulated-utilities/electricity/delivery-rates> | Rate A delivery for CMP and both Versant districts | As above. |
| Maine PUC, consumer assistance programs, <https://www.maine.gov/mpuc/consumer-assistance/programs> | LIAP, AMP, LIHEAP | As above. |
| 36 M.R.S. §1760(9-B), §1811; 35-A M.R.S. §3203, legislature.maine.gov | Sales tax above 750 kWh; no cancellation fees, 5-day cancel, renewals | Public statutes. |

### Michigan

| Source | Used for | Terms found |
| --- | --- | --- |
| MCL 460.10a, <https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-10A> | The 10% cap on alternative suppliers | Public statute. |
| MPSC news release, February 2, 2026, <https://www.michigan.gov/mpsc/commission/news-releases/2026/02/02/states-electric-choice-program-remains-fully-subscribed-in-2025> | The cap is full, with a queue | michigan.gov returns 403 to scripts (and to the fetch tool); read through a web search summary. |
| DTE residential rate card, <https://www.dteenergy.com/content/dam/dteenergy/deg/website/residential/Service-Request/pricing/residential-pricing-options/ResidentialElectricRateCard.pdf> | D1.11 and D1.13 plan descriptions, RIA and senior credits | Rates in effect as of February 6, 2025, before surcharges and taxes. |
| Consumers Energy, Explanation of Unbundled Electricity Charges, January 2027, <https://www.consumersenergy.com/-/media/CE/Documents/rates/explanation-of-residential-electric-charges.pdf>; payment assistance, <https://www.consumersenergy.com/residential/account-and-billing/billing-and-payment/payment-assistance> | RSP, RSH, RPM plan hours; CARE, senior credit, SER | Public pages. |

### Virginia

| Source | Used for | Terms found |
| --- | --- | --- |
| Va. Code §56-577 and §56-585.6, law.lis.virginia.gov | No residential choice for Dominion and Appalachian Power; PIPP from January 1, 2027 | Public statutes. |
| Dominion Schedule 1G, <https://cdn-dominionenergy-prd-001.azureedge.net/-/media/content/rates-and-tariffs/pdfs/virginia/residential/schedule-1g.pdf> | Off-Peak Plan hours and conditions | Public tariff. |
| VDSS PIPP page, <https://www.dss.virginia.gov/relief/pipp/> | Where to apply | Public page. |

## Checked but not used

- Connecticut: EnergizeCT blocks automated access; January 2027 standard service rates were filed but not approved when checked.
- PAPowerSwitch, Maryland: no export found.
- Illinois offers, the municipal aggregation list, the supplier list, complaint scorecards and e-Docket: all on icc.illinois.gov, which disallows automated reading. Third-party copies of the aggregation list (electricchoice.com and similar) aren't used either.
- Illinois suppliers' own sites: not used (RESEARCH.md, Illinois alternatives, item 6).
- National Grid's rate pages returned HTTP 403 to our automated requests. mass.gov did too with a browser-like User-Agent, but answers plain curl (independent check, December 23, 2026).
- Smart Meter Texas and Green Button: see RESEARCH.md. Not used; people type in or paste their own numbers.
- Express Energy, TriEagle and Veteran Energy EFLs are pages built by JavaScript with no text. Amigo and Tara Energy's EFL hosts (webs.amigoenergy.com, webs.taraenergy.com) didn't answer, and webs.justenergydeals.com returned HTTP 522. NEC Co-op Energy returned HTTP 403 to our user agent; we didn't try to get around that.

## Prices compared with their sources on December 30, 2026

- **Default rates (`checked` in `data/default-rates.json`):** each source opened with a plain request and the price found there: Pennsylvania (11 utilities, PUC release), Ohio (6, PUCO charts), Illinois (ComEd, Ameren), Potomac Edison, Pepco DC, RI Energy, Connecticut (2), New Jersey (2), Liberty NH and NHEC. Illinois's pages had moved on to January 2027 prices (ComEd 10.158¢; Ameren 10.582¢, 8.403¢ above 800 kWh), which were added; the October to December ones are dated from the price history's download, December 23. Maine's were read December 24 (www.maine.gov refuses scripts). Massachusetts's come from the energyswitchma.gov download. No record for Eversource NH and Unitil NH (puc.nh.gov returned 403) or Delmarva Delaware (the page has no price a script can read).
- **Delivery charges (`checked` in `data/delivery-rates.json`):** `tools/check-delivery.js` found every value of 20 companies. Pepco DC and Maine's three keep December 24, when the values a script may not read were read by hand.
- **Illinois town programs:** the ICC report's and the Citizens Utility Board's figures.
- **DC Power Connect offer 3376:** every field.

## All 50 states + DC and Batch 6 discounts (added December 28, 2026)

- **EIA Electric Power Monthly, [Table 5.6.B](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b):** Fetched directly on December 28, 2026 for all 50 states and the District of Columbia (January–October 2026 YTD residential all-in averages in `data/state-averages.json`). Compared again with the table on December 30, 2026: all 51 the same.
- **Batch 6 discounts & low-income supplier restrictions (`TX`, `MA`, `OH`, `PA`, `IL`, `MD`):** Every entry added or updated in `data/options.json` carries its primary official `https://` `url` and `source` (plus `sourceChoice` where `blocksChoice: true` applies — OH `ORC §4928.54` / `OAC 4901:1-44-04`, PA `52 Pa. Code §69.265` & PUC CAP orders, MD `Md. Code, Pub. Util. §4-308`, IL `220 ILCS 5/16-115E` & Ameren `Rider ESDA`, NY PSC Case `15-M-0127` / `GetLowIncomeESCOs`). Full per-state source lists and `UNCONFIRMED` audits are archived in `docs/states/<STATE>-discounts.md` and `docs/states/batch-6-summary.md`.
- **Remaining 38 states (`DE`, `NH`, `NY`, `CA`, and Batches 2–5):** Every utility, statutory no-choice citation, optional rate plan, community solar program, and assistance program in `data/default-rates.json`, `data/options.json` and `site/app.js` links directly to its primary official `https://` source. Full per-state research reports and `robots.txt`/WAF audits are archived in `docs/states/<STATE>.md` and `docs/states/batch-1-summary.md` through `batch-5-summary.md`.
- **Full 51-jurisdiction discount & shutoff-protection enrichment (December 28, 2026):** All 45 non-Batch-6 states in `data/options.json` (275 entries across all 50 states + DC; most have not been checked since against their source, and the page says "Not checked yet" on those) were enriched from the primary official tariffs, statutes, PUC rules, LIHEAP/SMI tables, and assistance portals verified in `docs/states/<STATE>.md`. Every entry carries an official `https://` `url` and `source`. They were all stamped `checked: "2026-12-28"`, but no record shows that each source was opened, and three of the links returned 404, so on December 30 the stamp was removed (DECISIONS 62); items marked `UNCONFIRMED` in the research reports are omitted or stated only to the extent confirmed.
- **2026 Federal Poverty Guidelines & FY 2027 State Median Income dollar translations (`lib/guide.js`, December 29, 2026):**
  - **HHS ASPE 2026 Poverty Guidelines** (<https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines>): 48 contiguous states & DC (`$15,960` for 1 person, `+$5,680` per additional person), Alaska (`$19,950`, `+$7,100`), Hawaii (`$18,360`, `+$6,530`).
  - **HHS ACF LIHEAP-IM-2026-01 (FY 2027 State Median Income estimates & 45 CFR §96.85 household-size scaling)** (<https://www.acf.gov/ocs/policy-guidance/liheap-im-2026-01-state-median-income-estimates-optional-use-fy26-and-mandatory>): 4-person 60% SMI baselines for 27 verified states cross-checked against official state agency tables (`mn.gov` for MN 50% SMI, `mass.gov`, `doee.dc.gov`, `csd.ca.gov`, `portal.ct.gov`, `oregon.gov`, etc.), scaled by federal household-size weights (`52% / 68% / 84% / 100% / 116% / 132%`, `+3%` per additional member). States without a primary-source-verified SMI table are not fabricated and instead note that limits are set annually by the state agency.
- **Shutoff rules and bill help checked December 30, 2026:** each entry in `data/options.json` with `checked: "2026-12-30"` was compared with its official page: its `source` or `url`, plus these pages that hold some of the facts: New York payment plans ([16 NYCRR 11.10](https://www.law.cornell.edu/regulations/new-york/16-NYCRR-11.10)) and shutoff hotline ([DPS](https://dps.ny.gov/file-complaint)); Virginia's 60 days ([§56-245.1:4](https://law.lis.virginia.gov/vacode/title56/chapter10/section56-245.1:4/)); Minnesota's medical ([§216B.098](https://www.revisor.mn.gov/statutes/cite/216B.098)) and military ([§325E.028](https://www.revisor.mn.gov/statutes/cite/325E.028)) rules; Missouri's cold ([§393.109](https://revisor.mo.gov/main/OneSection.aspx?section=393.109)) and hot ([§393.108](https://revisor.mo.gov/main/OneSection.aspx?section=393.108)) weather rules; Arizona's rule ([R14-2-211](https://www.law.cornell.edu/regulations/arizona/Ariz-Admin-Code-SS-R14-2-211)); Texas deposits, moving, switch-holds and medical status (16 TAC §25.478, §25.475, §25.480, §25.497); and the phone numbers of the [Texas PUC](https://www.puc.texas.gov/agency/about/consumer-assistance/), [North Carolina Public Staff](https://publicstaff.nc.gov/), [Pennsylvania PUC](https://www.puc.pa.gov/) and [Georgia PSC](https://psc.ga.gov/contact-the-gpsc/). State rules were read at the state's own site where it allowed it, otherwise at Cornell's Legal Information Institute.
