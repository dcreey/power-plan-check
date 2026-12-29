# District of Columbia (DC)

- **Research date:** 2026-12-24
- **Retail choice status:** Full residential and commercial retail electricity choice (100% of customers; single electric distribution utility — Potomac Electric Power Company [Pepco]; 0 electric cooperatives; 0 municipal utilities). Major consumer-protection legislation reforming retail suppliers (**GRID Act, Bill B26-0602**) passed the D.C. Council unanimously in December 2026 and is pending Mayoral/Congressional review.
- **Primary regulatory commission:** Public Service Commission of the District of Columbia (**DCPSC**), 1325 G Street NW, Suite 800, Washington, DC 20005 | (202) 626-5100 | `https://dcpsc.org/`
- **Ratepayer advocate:** Office of the People's Counsel (**OPC**), `https://opc-dc.gov/`
- **Energy & assistance agency:** Department of Energy and Environment (**DOEE**), `https://doee.dc.gov/`

---

## 1. Retail Electricity Choice Status

The District of Columbia has **full retail electricity choice** for all residential and commercial customer classes:

- **Enabling statute:** *Retail Electric Competition and Consumer Protection Act of 1999* (D.C. Law 13-107, effective May 9, 2000), codified at **D.C. Code § 34-1501 et seq.**
  - **D.C. Code § 34-1502(a)–(b)** (`https://code.dccouncil.gov/us/dc/council/code/sections/34-1502`): Deregulates the supply and sale of electricity except as expressly provided in Chapter 15 and mandates customer choice for all consumers regardless of customer class.
  - **D.C. Code § 34-1509** (`https://code.dccouncil.gov/us/dc/council/code/sections/34-1509`): Establishes **Standard Offer Service (SOS)** as default electricity supply for customers who do not select a competitive electricity supplier, cannot arrange competitive supply, or whose supplier fails to deliver.
- **Utility landscape and exclusions:**
  - **Potomac Electric Power Company (Pepco)** (an Exelon subsidiary) is the **sole electric distribution utility** in the District of Columbia (serving ~318,780 residential customers per 2024 EIA Form 861 Table 5.a).
  - **Electric cooperatives:** 0. **Municipal electric utilities:** 0.
  - **No low-income or class exclusions:** Residential customers across all schedules—including low-income households enrolled in the **Residential Aid Discount (RAD)**—are legally permitted to choose a DCPSC-licensed competitive electricity supplier or remain on Pepco's SOS (**15 DCMR § 4105.5**; confirmed on DCPSC's utility assistance page, `https://dcpsc.org/Consumers-Corner/Programs/Utility-discount-programs,-bill-credits-and-other.aspx`).
  - **Residential market participation:** According to DOEE's September 2025 market study (citing DCPSC 2025 market-share data), roughly **10%** of DC residential customers (representing ~11–12% of residential kWh) were served by competitive retail suppliers during July 2023–August 2024, compared with over 80% of commercial electricity volume.
- **Commission retail choice overview:** `https://dcpsc.org/Consumers-Corner/Service-Providers/Retail-Choice.aspx`

---

## 2. Retail Choice Details

### Official Shopping Portal & Machine-Readable Data

- **Official portal:** **DC Power Connect** — informational WordPress front-end at `https://dcpowerconnect.com/` and Angular offer-search application at `https://search.dcpowerconnect.com/search-offers` (operated by DCPSC).
- **Free downloadable offer data / Public JSON API (CONFIRMED):**
  - The web UI does not display a bulk CSV/JSON download button (only per-offer PDF export), **however** the official Angular application (`https://search.dcpowerconnect.com/search-offers`) queries an **unauthenticated, free public REST JSON API** hosted on DCPSC's eDocket infrastructure (`https://edocket.dcpsc.org/apis/api/`):
    - **Residential offers list (JSON):**
      `https://edocket.dcpsc.org/apis/api/retail-choice/offers?isCommercial=false&isRetail=true&renewablePercentMin=0&renewablePercentMax=100&itemsPerPage=50&pageNumber=1`
      *(Tested live on 2026-12-24: returned HTTP 200 `application/json` with **22 active residential offers** across **8 licensed suppliers** — 21 Fixed, 1 Variable — ranging from **$0.1649/kWh to $0.2714/kWh**.)*
    - **Individual offer details (JSON — includes cancellation/ETF `fees` array and `offerDetails`):**
      `https://edocket.dcpsc.org/apis/api/retail-choice/offers/{supplierOfferingId}`
      *(Tested live on 2026-12-24 for ID `3362`: returned HTTP 200 JSON including `rateAmt`, `termMonths`, `rateTypeName`, `renewableWindPct`, `renewableSolarPct`, `validFromDate`, `validToDate`, `signupUrl`, `offerDetails`, and `fees: [{"feeDescription":"cancellation fee","feeAmt":150.0,"feeTypeName":"Termination","frequency":"One-time"}]`.)*
    - **Batch compare (JSON):** `https://edocket.dcpsc.org/apis/api/retail-choice/compare?offerIds={id1},{id2}` *(returns summary objects with `fees: null`, so per-offer detail requests are needed to capture ETFs and monthly fees).*
    - **Rate types lookup (JSON):** `https://edocket.dcpsc.org/apis/api/retail-choice/rate-types` (`1 = Fixed`, `2 = Variable`, `3 = Non-volumetric`).
    - **Offer Terms of Service & PDF export:** `https://edocket.dcpsc.org/apis/api/retail-choice/supplier-applications/offers/{id}/term-of-service` and `https://edocket.dcpsc.org/apis/api/retail-choice/exportPDFDetailOffer/{id}/{monthlyUsage}`.
- **Update frequency:** Offers are supplier-entered into DCPSC's portal with explicit per-offer `validFromDate` and `validToDate` timestamps (e.g., `2026-12-01` to `2026-12-31`, `2026-12-10` to `2027-01-12`). No fixed batch-refresh cadence is published.
- **robots.txt, WAF, and Terms of Use observations (tested 2026-12-24):**
  - `https://dcpowerconnect.com/robots.txt`: HTTP 200 (`User-Agent: *` / `Disallow:` — permits all crawling; served behind Sucuri/Cloudproxy + Cloudflare).
  - `https://search.dcpowerconnect.com/robots.txt`: Returns SPA fallback HTML (no `Disallow` directives).
  - `https://edocket.dcpsc.org/robots.txt`: Returns SPA fallback HTML (no `Disallow` directives); `https://dcpsc.org/robots.txt` returns HTTP 404.
  - Both `dcpsc.org` and `edocket.dcpsc.org` sit behind Cloudflare (`__cf_bm` cookie), but plain HTTP GET requests via `curl` succeeded cleanly with HTTP 200 and zero WAF/CAPTCHA challenges.
  - **Terms / Disclaimer** (`https://dcpowerconnect.com/disclaimer/`): States the microsite *"is intended to allow for access to public information"*, disclaims warranties of accuracy or timeliness, and contains no prohibition on automated retrieval or non-commercial data use.

### Default / Standard Supply Price — Pepco DC Standard Offer Service (SOS)

- **Tariff & authority:** Pepco DC Electric Tariff (*Electricity—P.S.C. of D.C. No. 1*), **Rider "SOS" – Standard Offer Service** (Pages R-41 to R-41.1) and **Procurement Cost Adjustment (PCA)** (Page R-41.8), governed by **D.C. Code § 34-1509**, **15 DCMR Chapter 41**, and **DCPSC Formal Case No. 1017**.
- **How often it resets:** **Annually**, typically effective **June 1 through May 31** (split into two seasonal rate windows: **Summer: June–October** and **Winter: November–May**), based on multi-year laddered wholesale full-requirements auctions conducted in December and January (overseen by DCPSC consultant Bates White).
- **2026–2027 SOS Order & Deferred Effective Date:** On **May 20, 2026**, DCPSC issued **Order No. 22869** in Formal Case No. 1017 approving the 2026–2027 SOS retail rates after removing Community Renewable Energy Facility (CREF) administrative/billing costs from the SOS Administrative Charge. In its **May 27, 2026 Compliance Filing** (`https://edocket.dcpsc.org/apis/api/Filing/download?attachId=243515&guidFileName=d0b8b55c-6de8-4346-a7f8-8bfcf7b1daef.pdf`), Pepco deferred billing implementation by one month from June 1 to **July 1, 2026** (running through **May 31, 2027**), with the one-month June 2026 revenue lag reconciled through the PCA.
- **Next scheduled reset:** **June 1, 2027** (no January 2027 SOS rate change).
- **Exact 2026–2027 Residential SOS Rates (Schedule "R" & Rider "RAD"):**
  *(Note: Both **Generation** and **Transmission** are billed under Rider "SOS" for default-service customers and bypassed when switching to a competitive supplier.)*

| Component (Schedule R — Rider "SOS", Page R-41.1) | Prior Year (Jun 2025–Oct 2025 & Jun 2026) | Prior Winter (Nov 2025–May 2026) | Summer 2026 (Jul 1, 2026 – Oct 31, 2026) | **Current Winter (Nov 1, 2026 – May 31, 2027)** |
|---|---|---|---|---|
| **Generation Minimum Charge** (first 30 kWh or fraction)* | $3.94 / mo | $4.18 / mo | $4.40 / mo | **$4.57 / mo** |
| **Generation Energy Charge** (>30 kWh) | $0.12800 / kWh | $0.13597 / kWh | $0.14238 / kWh | **$0.14795 / kWh** |
| **SOS Administrative Charge** (>30 kWh)* | $0.00320 / kWh | $0.00320 / kWh | $0.00440 / kWh | **$0.00440 / kWh** |
| *Subtotal: Generation + Admin (>30 kWh)* | *$0.13120 / kWh* | *$0.13917 / kWh* | *$0.14678 / kWh* | ***$0.15235 / kWh*** |
| **Transmission Minimum Charge** (first 30 kWh) | $0.12 / mo | $0.12 / mo | $0.12 / mo | **$0.12 / mo** |
| **Transmission Energy Charge** (>30 kWh) | $0.01924 / kWh | $0.01924 / kWh | $0.01924 / kWh | **$0.01924 / kWh** |
| **Combined SOS Marginal Rate (>30 kWh, ex-PCA)** | *$0.15044 / kWh* | *$0.15841 / kWh* | *$0.16602 / kWh* | ***$0.17159 / kWh*** |
| **Pepco Forecasted Class-Avg Shopping Credit (Gen+Trans, ex-PCA)** *(Attachment C, p. 1 of 6)* | $0.14977 / kWh | $0.15758 / kWh | **$0.16534 / kWh** | **$0.17075 / kWh** *(Annual avg: $0.16821/kWh)* |
| **Procurement Cost Adjustment (PCA)** (>30 kWh, Page R-41.8)** | — | — | +$0.00316 / kWh | **+$0.00316 / kWh** *(per DCPSC Calculator)* |
| **Effective All-In SOS Price to Compare (incl. PCA)** | — | — | **~16.85¢–16.92¢/kWh** | **~17.39¢–17.48¢/kWh** |

*\*Per Page R-41.1 footnotes, the Generation Minimum Charge for Jul 2026–May 2027 includes `$0.13/month` for the Administrative Charge (`30 kWh × $0.00440`); for usage above 30 kWh, the `$0.00440/kWh` Administrative Charge is billed in addition to the `$0.14238` / `$0.14795` Generation Energy Charge (verified against both Pepco Attachment C and DCPSC Electric Bill Calculator JS). Note also that July 2026–May 2027 residential SOS rates include a `$0.01040/kWh` Capacity Price Adjustment reconciling RFP capacity proxies to the 2026–2027 PJM Base Residual Auction.*
*\*\*PCA is a periodic true-up rider (Page R-41.8). The `$0.00316/kWh` figure is confirmed in the live DCPSC Electric Bill Calculator (`https://dcpsc.org/Utility-Information/Electric/Electric-Bill-Calculator.aspx`); Pepco's 2026 PCA update docket (ET2026-01 / Order No. 22810) remained subject to Commission reconciliation (`UNCONFIRMED` whether a post-May 2026 PCA rate revision took effect).*

- **Bill impact reported by DCPSC** (`https://dcpsc.org/Utility-Information/Electric/Electricity-Standard-Offer-Service-(SOS)-Rates.aspx`): Effective July 1, 2026, an average residential SOS customer using 614 kWh/month saw a **7.0% ($9.56/month)** total bill increase vs. Summer 2025 (and +3.3% / +$4.66/month transitioning from Winter 2025–2026 to Summer 2026).

### Switching Rules (15 DCMR Ch. 3 § 327 & Ch. 41 § 4105)

Primary sources: DCPSC Compiled Title 15 DCMR Chapter 3 (`15-3-Compiled-(3).pdf.aspx`) and Chapter 41 (`15-41-Compiled-(1).pdf.aspx`).

- **Rescission period:** **3 business days** without penalty (**15 DCMR § 327.15**).
  - **Exact trigger** (§ 327.15(a)–(d)): Begins on the applicable date when: (a) the customer signs the written contract; (b) a positive Third-Party Verification (TPV) or electronic recording is made; (c) the customer transmits electronic acceptance online; or (d) the customer receives the Completed Written Contract by U.S. Mail (rebuttable presumption of receipt **3 days** after mailing).
  - **How to rescind** (§ 327.42): Customer notifies the **Energy Supplier (not Pepco)** within the 3-business-day window; contract becomes invalid and non-binding.
  - **EDI hold during rescission** (§ 327.39): The electric supplier **may not** transmit the EDI enrollment transaction to Pepco until after the 3-business-day rescission period expires.
- **Switching speed (off-cycle / 3-business-day switching):**
  - **15 DCMR §§ 327.35 and 4105.7(c):** Pepco must transfer a customer to a competitive electricity supplier **no later than 3 business days** after receiving the supplier's EDI enrollment transaction, and must transfer a customer **back to SOS no later than 3 business days** after receiving the customer's request. Switching is **not** delayed until the next billing/meter-read cycle.
  - **15 DCMR § 327.38:** Energy suppliers must process customer cancellation requests within **3 business days** of receipt.
- **Per-cycle frequency limits:** **None** specified in 15 DCMR § 327 or § 4105. If multiple enrollments arrive on the same day, Pepco accepts the **last enrollment received at day's end** (§§ 327.35, 4105.7(c)).
- **Minimum stay / hold periods on returning to SOS:** **None for residential customers.** **15 DCMR § 4105.5** and Pepco Rider SOS Page R-41 explicitly state: *"All residential customers shall be eligible to switch from Standard Offer Service to competitive Suppliers and return to Standard Offer Service without restrictions."* *(Note: DCPSC **Order No. 19897** in Formal Case No. 1017, issued April 12, 2019, established the 5% long-term renewable energy PPA pilot for SOS load—subsequently incorporated into 15 DCMR Ch. 41—rather than the no-minimum-stay rule, which is directly codified in 15 DCMR § 4105.5 and Rider SOS Page R-41.)*
- **Account blocks / switch-holds:** No mandatory or standardized residential "switch-hold" or account-freeze rule exists in 15 DCMR § 327 or Ch. 41 (`UNCONFIRMED` whether Pepco offers a voluntary consumer account-lock tool). However, **15 DCMR § 4105.6** provides that valid competitive supplier contract provisions and exit fees remain enforceable, and **15 DCMR § 4105.4** provides retroactive restoration to prior service in cases of unauthorized switching ("slamming") or mistake.

### Cancellation-Fee (ETF) Rules, Contract Caps, and Breaking December 2026 Legislation

- **Currently effective rules (15 DCMR § 327, as of December 24, 2026):**
  - **Early termination fees (ETFs):** **No statutory or regulatory dollar cap** is currently in force. Suppliers must clearly state early-termination conditions, notice periods, remedies, and the exact dollar amount of any early cancellation fee in the contract (**15 DCMR § 327.8(m)**). Live residential offers on DC Power Connect on Dec. 24, 2026 include ETFs (e.g., `$150` one-time termination fee).
  - **Variable rates & price caps:** **No ban or rate cap** is currently in force under 15 DCMR § 327. Variable rates are permitted provided the supplier discloses that variable rates may be based on market conditions and may result in higher or lower costs than initial rates (**15 DCMR § 327.7–327.8**).
  - **Negative-option ban:** Prohibited for new enrollments (**15 DCMR § 327.12**), though contract renewals are expressly excluded from the negative-option prohibition.
  - **Expiration & automatic ("Evergreen") renewal rules:**
    - **Expiration/termination notice (15 DCMR § 327.44):** Supplier must send written notice at least **35 days** prior to contract expiration/termination, stating that failure to choose a new supplier returns the customer to Pepco SOS.
    - **Renewal / Evergreen notice (15 DCMR § 327.45):** For voluntary or automatic ("Evergreen") renewals, supplier must send written notice at least **45 days** prior to renewal, clearly highlighting any material changes (rate, billing option, billing cycle) and stating how to terminate the renewal **without penalty** and return to SOS.
  - **Telemarketing & door-to-door rules:** Telephone solicitations limited to **9:00 a.m.–9:00 p.m.** with mandatory TPV or recorded verbal consent retained for 3 years and written contract sent within 5 business days (**15 DCMR §§ 327.16–327.18**). Customers may opt out of all or specific solicitation channels (**§ 327.9**).
- **BREAKING LEGISLATIVE DEVELOPMENT (December 2026) — GRID Act (Bill B26-0602):**
  - In early December 2026 (Dec. 1–2, 2026), the D.C. Council **unanimously passed Bill B26-0602**, the *Guiding Renewable Interconnection and Distribution (GRID) Amendment Act of 2026*, which incorporated core retail-choice consumer protections from **Bill B26-0750** (*Retail Energy Market Consumer Protection Amendment Act of 2026*, introduced July 8, 2026).
  - As of **December 24, 2026**, B26-0602 has passed Council and been transmitted for Mayoral review (and subsequent mandatory 30-day Congressional review under the D.C. Home Rule Act) and is **not yet effective codified law**.
  - Per Council and advocacy summaries of final passage, B26-0602 is reported to: (1) **ban residential early termination fees** so customers can cancel at any time without penalty, (2) establish a **retail supplier price cap (reportedly 110% of Pepco SOS)**, (3) tighten liability for deceptive agent marketing, (4) impose an **18-month pause** on new multiyear utility rate plans, and (5) legalize UL-listed plug-in balcony solar up to 1,200 W AC. *(Exact enrolled statutory text, effective date, and applicability/funding clauses remain `UNCONFIRMED` because the LIMS public API requires authentication and the enrolled act is not yet published in the D.C. Code.)*

### Municipal / Community Choice Aggregation (CCA)

- **Statutory authority:** **D.C. Code § 34-1515** (`https://code.dccouncil.gov/us/dc/council/code/sections/34-1515`) authorizes the Mayor to develop and administer a **municipal aggregation program** for DC ratepayers (`§ 34-1515(a)(1)`), charge an administrative fee deposited into the **Municipal Aggregation Fund** (`§ 34-1515(a)(1A)(B)`, `(a-1)`, amended Dec. 6, 2025 by D.C. Law 26-55 § 7112), and directs **OPC** to assist persons seeking to implement **customer-based aggregation programs** (`§ 34-1515(b)(1)`).
- **Prevalence & opt-out status:** **No active residential opt-out municipal / Community Choice Aggregation (CCA) program operates in DC**, and there is no official residential CCA portal or program list. Opt-out mechanics have not been implemented by regulation for residential customers.

### Official Reports: Do Switchers Pay More or Less?

- **DOEE Market Analysis (September 26, 2025) — PRIMARY OFFICIAL REPORT:**
  - *Retail Electricity Competition in DC: Market Trends and Analysis* (Jennifer Richmond & Andrew Held, DOEE Energy Administration, Research, Analytics, and Development Branch): `https://doee.dc.gov/sites/default/files/dc/sites/doee/publication/attachments/market_trends_paper_final_2.pdf`
  - **Study period & scope:** 14 months (**July 2023 – August 2024**), covering **53 retail suppliers** serving residential customers in Pepco DC territory, benchmarked against Pepco's average SOS price to compare (**12.01¢/kWh** during the study window).
  - **Key residential findings:**
    - **Net residential consumer loss:** **$17.85 million** over 14 months (excluding Master Metered Apartments), equal to **30% of all residential retail electricity supply charges**.
    - **Average residential price premium:** Residential customers on third-party suppliers paid an average of **70% more per kWh** than Pepco's default SOS rate.
    - **Disproportionate harm to low-income / Utility Assistance (UA) households:** UA recipients made up **~25% of retail suppliers' residential accounts** despite representing only **~8% of all DC residential customers**. UA households on third-party suppliers suffered a **$4.04 million net consumer loss** (**33%** of all UA retail supply charges) and paid an average **80% price premium per kWh** over Pepco SOS.
    - **Arrears disparity:** As of August 2024, **55%** of residential retail-supply customers were in arrears versus **25%** of Pepco SOS customers, and average monthly arrears among retail-supply customers were **nearly double** those of SOS customers.
  - **Commercial contrast:** Commercial customers achieved an estimated **net consumer gain of $193.57 million** (45% of commercial supply charges) during the same 14-month period.
- **OPC Consumer Advocacy:** The Office of the People's Counsel (`https://opc-dc.gov/`) publishes *A Consumer's Guide to Third Party Suppliers* and recurring consumer alerts warning residents about door-to-door and telephone solicitation tactics, teaser rates rolling onto high variable rates, and slamming.

---

## 3. Utilities & Optional Utility Rate Plans

*Full retail electricity choice applies to 100% of DC residents served by the District's sole electric distribution utility, **Pepco DC** (0 electric cooperatives, 0 municipal utilities). Below are Pepco DC's optional residential utility schedules and bill-lowering programs verified in Electricity—P.S.C. of D.C. No. 1 (Table of Contents revised May 27, 2026):*

- **Deleted legacy residential schedules:** **Schedule "AE"** (Residential All-Electric Service) and **Schedule "R-TM" / "R-TM-EX"** (Time-Metered Residential Service) have been **deleted** from Pepco's DC tariff and consolidated into Schedule "R".
- **Schedule "R-PIV" — Residential Plug-In Vehicle Charging (Whole-Home TOU, Page R-19):**
  - **Availability:** Residential customers owning or leasing a plug-in electric vehicle with >30 miles electric range (single whole-home meter; Net Energy Metering customers are eligible).
  - **Distribution charges:** Identical to Schedule "R" ($18.09/mo + $0.01982 first 400 kWh + $0.05659 Summer / $0.03952 Winter >400 kWh).
  - **SOS Generation TOU rates (On-Peak = 12:00 p.m. – 8:00 p.m., Monday–Friday excluding holidays):**
    - *Summer (Jul–Oct 2026):* On-Peak **$0.28781/kWh**, Off-Peak **$0.10015/kWh**, Admin **$0.00440/kWh**.
    - *Winter (Nov 2026–May 2027 — Current):* On-Peak **$0.31318/kWh**, Off-Peak **$0.10178/kWh**, Admin **$0.00440/kWh**.
    - *Transmission:* $0.12/mo (first 30 kWh) + $0.01924/kWh (>30 kWh), plus PCA.
- **Rider "PIV-GREEN" — Plug-In Vehicle Green Rider (Page R-57):** Optional 100% renewable energy add-on for EV charging customers (Formal Case No. 1155 / ET2022-06; adjusted biannually; exact Dec. 2026 tariff sheet rate `UNCONFIRMED`, search indicated ~$0.02408/kWh in early 2026).
- **Rider "R-DLC" — Residential Direct Load Control (Page R-50):** Voluntary AC cycling / demand-response bill credit program (exact current annual credit `UNCONFIRMED` in tariff PDF).
- **Community Solar (Rider "CNM" — Page R-52) & Net Energy Metering (Rider "NEM" — Page R-45):** Governed by **D.C. Code § 34-1518** and **§ 34-1518.01** (Community Renewable Energy Facilities up to 5 MW; subscribers may offset up to 120% of prior 12-month usage, with Solar for All subscribers exempt from the 120% cap).
- **Budget Billing & Low-Income Programs:** See Section 5.

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Pepco DC Residential Delivery & Total Bill Structure — Schedule "R"

- **Tariff:** Potomac Electric Power Company, *Electricity—P.S.C. of D.C. No. 1*, **Residential Service – Schedule "R"** (Pages R-3 to R-3.1) and associated riders.
- **Regulatory & Rate Case Status (Formal Case No. 1176):**
  - On November 26, 2024 (**Order No. 22328**), DCPSC approved a modified two-year Multiyear Rate Plan (MRP) extended pilot authorizing **$99.7 million** for Rate Year 1 (Jan. 1–Dec. 31, 2025) and **$23.7 million** for Rate Year 2 (Jan. 1–Dec. 31, 2026; cumulative $123.4M).
  - In **March 2026**, the D.C. Court of Appeals vacated Order Nos. 22328 and 22358 for lack of a trial-type evidentiary hearing. In **Order No. 22860** (May 8, 2026), DCPSC denied motions to suspend rates and **reauthorized Pepco's 2026 Schedule "R" distribution rates as interim rates** (subject to future adjustment) pending remand hearings.
  - **No Rate Year 3 (Jan. 1, 2027) base distribution rate increase is scheduled**, and the pending GRID Act (B26-0602) would impose an 18-month moratorium on new multiyear rate plans.
- **Transmission Placement (CRITICAL FOR BILL MODELING):**
  - **Transmission is billed in SUPPLY (Rider "SOS"), NOT in Delivery.** Under Pepco DC's unbundled tariff, SOS customers pay Pepco's FERC-approved Network Integrated Transmission Service (NITS) charge (`$0.12` first 30 kWh + `$0.01924/kWh` >30 kWh) under Rider "SOS". Customers who switch to a competitive third-party electricity supplier receive **both Generation and Transmission** from that supplier and pay **$0** transmission to Pepco.

#### Complete Schedule "R" Distribution, Rider & Tax Breakdown (as of December 24, 2026)

| Line Item | Tariff / Statutory Citation | Rate (Non-RAD Residential) | Effective Date / Reset Cadence | Applies to RAD? |
|---|---|---|---|---|
| **Fixed Customer Charge** | Schedule "R" (RY2, FC 1176 / Order No. 22860) | **$18.09 / month** *(up from $17.09 in 2025)* | Jan. 1, 2026 (interim pending remand) | **Waived (100% RAC credit)** |
| **Supplier Consolidated Billing Credit** | Schedule "R" | **-$0.62 / month** *(only if supplier issues consolidated bill)* | Jan. 1, 2026 | N/A |
| **Distribution Energy — First 400 kWh** (Summer & Winter) | Schedule "R" | **$0.01982 / kWh** | Jan. 1, 2026 | **Waived (100% RAC credit)** |
| **Distribution Energy — Excess >400 kWh (Summer, Jun–Oct)** | Schedule "R" | **$0.05659 / kWh** | Jan. 1, 2026 | **Waived (100% RAC credit)** |
| **Distribution Energy — Excess >400 kWh (Winter, Nov–May)** | Schedule "R" | **$0.03952 / kWh** | Jan. 1, 2026 | **Waived (100% RAC credit)** |
| **Delivery Tax (Rider "DT")** | D.C. Code § 47-2501(d-1)(1)(B)(i); Page R-32 | **$0.00700 / kWh** *(nonres pays +$0.0007 Ballpark tax)* | Statutory | Yes |
| **Sustainable Energy Trust Fund (Rider "SETF")** | D.C. Code § 8-1774.10(b)(2)(U); Page R-47 | **$0.001666 / kWh** *(FY 2027 statutory; DCPSC calc still shows FY26 $0.002056)* | **Oct. 1, 2026 (FY 2027)** *(D.C. Law 26-55 / 26-189)* | **Exempt (§ 8-1774.10(b)(4))** |
| **Mayor's Energy Surcharge Fund (Rider "MESF")** | D.C. Code § 8-1774.10a(b)(2)(B); Page R-60 | **$0.005544 / kWh** *(FY 2027 statutory; DCPSC calc still shows FY26 $0.004854)* | **Oct. 1, 2026 (FY 2027)** *(enacted D.C. Law 26-55, Dec. 6, 2025)* | `UNCONFIRMED` *(not exempted in § 8-1774.10a text)* |
| **Energy Assistance Trust Fund (Rider "EATF")** | D.C. Code § 8-1774.11(b)(2); Page R-48 | **$0.0002322 / kWh** | Statutory | **Exempt (§ 8-1774.11(b)(4))** |
| **Public Space Occupancy Surcharge (Rider "PSOS")** | Page R-33 (Docket ET00-2) | **$0.00235 / kWh** *(per DCPSC Calculator)* | Annual reset (typically Mar. 1) | Yes |
| **RAD Surcharge (Rider "RADS")** | Page R-46 (Docket PEPRADR) | **$0.001155 / kWh** *(per DCPSC Calculator)* | Periodic true-up | **Exempt** |
| **Underground Project Charge (Rider "UPC" / DC PLUG)** | Page R-51 (FC 1168) | **$0.00055 / kWh** *(per DCPSC Calculator; DDOT Underground Rider Page R-54 deleted / $0.00)* | Annual true-up | **Exempt** |
| **Bill Stabilization Adjustment (Rider "BSA" — decoupling)** | Page R-49 (FC 1176) | **+$0.000134 / kWh** *(DCPSC Calculator snapshot; floats monthly)* | Monthly (`UNCONFIRMED` exact Dec. 2026 filing) | Yes |
| **Excess Deferred Income Tax Credit (Rider "EDIT")** | Page R-55 | **-$0.00047 / kWh** (≤400 kWh); **-$0.00133 / kWh** (>400 kWh Summer); **-$0.00093 / kWh** (>400 kWh Winter) *(per DCPSC Calculator)* | Periodic true-up | Yes |
| **D.C. Gross Sales Tax** | **D.C. Code § 47-2005(24)(A)** | **0% (EXEMPT)** for both Pepco & competitive electric suppliers | Statutory | Exempt |

- **Illustrative Total Monthly Bill (639 kWh EIA average monthly usage, Winter Nov. 2026–May 2027, Non-RAD SOS, using FY27 statutory SETF/MESF):**
  - *Delivery (Base + Riders + Taxes):* `$18.09` customer charge + `$7.93` (400 × `$0.01982`) + `$9.45` (239 × `$0.03952`) + `$11.91` net riders/taxes (`$0.0186312/kWh` × 639) − `$0.41` EDIT credit = **`$46.97`** (`7.35¢/kWh` delivery).
  - *Supply (SOS Generation + Admin + PCA + Transmission):* `$4.57` (first 30 kWh Gen) + `$90.10` (609 × `$0.14795`) + `$2.68` (609 × `$0.00440` Admin) + `$1.92` (609 × `$0.00316` PCA) + `$0.12` (first 30 kWh Trans) + `$11.72` (609 × `$0.01924` Trans) = **`$111.11`** (`17.39¢/kWh` supply).
  - *Estimated Total Bill:* **`$158.08 / month`** (**`24.74¢/kWh`** all-in) — closely aligning with EIA's September 2026 YTD average of **24.96¢/kWh** and Pepco's Attachment C forecasted Winter average of **24.953¢/kWh**.
  - *(Note: DCPSC notes on its "Understanding Your Electric Bill" page that as of 2026, DCPSC directly regulates ~27% of a standard Pepco bill—base distribution and Commission-approved riders—while ~73% is driven by regional PJM wholesale supply/transmission and statutory mandates.)*

### EIA Residential Benchmarks for District of Columbia

- **2026 YTD Average Retail Electricity Price (EIA *Electric Power Monthly*, Table 5.6.B):**
  - **September 2026 YTD:** **24.96 ¢/kWh** residential average (vs. **21.44 ¢/kWh** September 2025 YTD — reflecting the steep 2025–2026 PJM capacity/SOS and Pepco MRP rate increases).
  - Source: `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b` *(Note: EIA released its December 2026 EPM issue on Dec. 22, 2026; October 2026 YTD Excel file could not be parsed directly due to WAF/binary encoding — see `UNCONFIRMED`.)*
- **2024 Final Annual Residential Consumption, Price & Bill (EIA *Electric Sales, Revenue, and Average Price*, Table 5.a, Form EIA-861, released October 7, 2025):**
  - Source PDF (directly verified): `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`
  - **Residential customers:** **318,780**
  - **Average monthly consumption:** **639 kWh/month** (vs. U.S. average **863 kWh/month**)
  - **2024 average retail price:** **17.71 ¢/kWh** (vs. U.S. average **16.48 ¢/kWh**)
  - **2024 average monthly bill:** **$113.23/month** (vs. U.S. average **$142.26/month**)
  - *(Note: EIA discontinued the standalone Table 5.a report after the 2024 edition; future annual utility/state data is published via Form EIA-861 bulk files at `https://www.eia.gov/electricity/data/eia861/`.)*

### Free Machine-Readable Sources to Keep Rates Current

1. **Competitive Offers (Live JSON REST API — Best-in-Class):**
   - `https://edocket.dcpsc.org/apis/api/retail-choice/offers?isCommercial=false&isRetail=true&renewablePercentMin=0&renewablePercentMax=100&itemsPerPage=50&pageNumber=1`
   - `https://edocket.dcpsc.org/apis/api/retail-choice/offers/{supplierOfferingId}` (for ETFs/fees and full plan text).
   - Zero authentication, zero cost, HTTP 200 JSON, robots.txt permissive.
2. **DCPSC Electric Bill Calculator (HTML/JS Rate Variables):**
   - `https://dcpsc.org/Utility-Information/Electric/Electric-Bill-Calculator.aspx` embeds plaintext JavaScript variables for Schedule R, SOS Generation/Admin/PCA/Transmission, and all riders. **Caveat:** Manual maintenance by DCPSC lags some statutory updates (as of Dec. 24, 2026, it reflects FY26 SETF/MESF rather than FY27 statutory rates and a static BSA snapshot).
3. **DCPSC eDocket Compliance PDFs:**
   - Annual SOS tariff filings under **Formal Case No. 1017** (e.g., `attachId=243515` for 2026–2027); distribution/rider filings under **Formal Case No. 1176** and **ET00-2** (`https://edocket.dcpsc.org/`).
4. **D.C. Council Official Code Bulk XML/HTML (Public Domain):**
   - `https://github.com/dccouncil/law-html` and `https://github.com/dccouncil/law-xml` — authoritative for statutory per-kWh surcharges (Delivery Tax `§ 47-2501`, SETF `§ 8-1774.10`, MESF `§ 8-1774.10a`, EATF `§ 8-1774.11`).
5. **EIA API v2 (Retail Sales):**
   - `https://api.eia.gov/v2/electricity/retail-sales/data/?facets[stateid][]=DC&facets[sectorid][]=RES` (requires a free registered EIA API key; `DEMO_KEY` returned empty/throttled during testing).
6. **OpenEI URDB (`api.openei.org/utility_rates`) — NOT RECOMMENDED FOR DC:**
   - Tested live on 2026-12-24 (`eia=15270`, Potomac Electric Power Co): the newest approved residential records are **severely stale (2014–2017)**, including deleted schedules AE and R-TM. Do **not** rely on URDB for Pepco DC rates.

---

## 5. Discounts and Bill Assistance Programs

### 1. Residential Aid Discount (RAD) — Pepco Rider "RAD" / DOEE Utility Discount Program (UDP)
- **(a) Who qualifies:** DC residential Pepco customers with utility bills in the applicant's name whose gross annual household income meets **DOEE FY 2027 UDP Income Guidelines** (Oct. 1, 2026 – Sept. 30, 2027; ~80% HUD AMI; verified in DOEE `UDP Flyer fy27.pdf`):
  - **1 person:** $93,050 | **2 people:** $106,350 | **3 people:** $119,650 | **4 people:** $132,900 | **5 people:** $143,550 | **6 people:** $154,200 | **7 people:** $164,800 | **8 people:** $175,450.
- **(b) How much it saves:** Applies a monthly **Residential Aid Credit (RAC)** covering **100% of the Customer Charge ($18.09/mo)** and **100% of Distribution Energy Charges**, plus **100% exemptions** from the **RAD Surcharge (RADS)**, **SETF**, **EATF**, and **Underground Project Charge (UPC)** (listed on bills as `"RAC – Distribution"` and `"RAC Surcharges"`).
  - DOEE estimates **$300/year** (non-electric heat) to **$475/year** (electric heat); DCPSC estimates **~25%** of a typical RAD bill; Pepco's May 2026 Attachment C shows RAD distribution averages just **$0.00928/kWh ($5.29/mo)** vs. **$0.08039/kWh ($48.41/mo)** for non-RAD (~**$43.12/mo / ~$517/year** average reduction, ~32% total bill savings).
- **(c) Compatible with a competitive supplier?** **YES.** Confirmed directly on DCPSC's website: *"Customers who use a third-party supplier will still receive the RAC."* **Critical consumer warning:** DOEE's Sept. 2025 report found utility-assistance customers on third-party suppliers paid an **80% average supply premium** over Pepco SOS; RAD customers should compare carefully and generally stay on SOS unless a verified fixed offer beats SOS.
- **(d) How to apply:** Online at `https://doee.dc.gov/udp` (FY27 opened Oct. 20, 2026), mail to DOEE Utility Affordability Administration (1200 First St NE, 5th Floor, Washington, DC 20002), or call **311** / **(202) 737-4404**. Existing participants receive mailed recertification packets with 60 days to respond.

### 2. LIHEAP (Regular & Emergency/Crisis Energy Assistance — DOEE)
- **(a) Who qualifies:** DC households at or below **60% of DC State Median Income** (verified in DOEE `FY27 LIHEAP Benefit Matrix`, Sept. 29, 2026):
  - **1 person:** $63,024 | **2 people:** $82,416 | **3 people:** $101,808 | **4 people:** $121,200 | **5 people:** $140,592 | **6 people:** $159,984 *(>6 people: add 3 percentage points to 132% × $121,200 per additional member)*.
  - **Crisis/Emergency eligibility:** Household must have an **outstanding arrearage of $250 or more** after the regular LIHEAP benefit is applied **and** either (i) electric/gas service has been **disconnected** (utility disconnect letter required) or (ii) deliverable fuel tank is at **≤5% capacity**.
- **(b) How much it saves:** One-time regular seasonal grant of **$250 to $1,800** (Heat in Rent = **$250**; electric heat up to **$1,800** depending on income, household size, and single-family vs. multifamily dwelling), plus Crisis/Emergency aid if disconnected.
- **(c) Compatible with a competitive supplier?** Paid directly to Pepco as a utility bill credit; no prohibition against competitive supply (as evidenced by DOEE's 2025 market study tracking UA recipients on retail suppliers).
- **(d) How to apply:** Online at `https://doee.dc.gov/liheap` (FY27 opened Oct. 20, 2026), fax (`202-671-0802` Wards 1–6; `202-673-6725` Wards 6–8), mail (1200 First St NE, 5th Floor, Washington, DC 20002), or call **311** / **(202) 737-4404**. *(Note: Effective Nov. 18, 2026, DOEE closed in-person appointment scheduling for FY27 due to high volume; DOEE warns it is the sole authorized processor of LIHEAP applications.)*

### 3. Arrearage Management Program (AMP — Pepco DC)
- **(a) Who qualifies:** Pepco DC residential customers enrolled in **RAD** with an unpaid past-due balance of **$300 or more** that is at least **60 days past due**.
- **(b) How much it saves:** Forgives qualifying pre-program arrears incrementally (monthly matching credits / 1/12th per on-time payment of current monthly bills over 12 months), potentially eliminating eligible historical arrears upon program completion. *(Exact current annual forgiveness dollar cap `UNCONFIRMED` in primary Pepco tariff text.)*
- **(c) Compatible with a competitive supplier?** RAD customers may use competitive suppliers, though specific Pepco AMP tariff rules regarding third-party supplier receivables are `UNCONFIRMED`.
- **(d) How to apply:** Contact Pepco Customer Care at **(202) 833-7500** or via Pepco My Account (`https://www.pepco.com/`).

### 4. Senior Citizens and Disabled Resident Credit (Pepco Rider "SCADRRC", Page R-56)
- **(a) Who qualifies:** DC seniors (65+) and residents with disabilities receiving either the **D.C. Homestead Deduction** or the **Senior Citizen/Disabled Property Tax Reduction** on Schedule "R", who do **not** receive RAD.
- **(b) How much it saves:** **$7.50/month** ($90/year) bill credit.
- **(c) Compatible with a competitive supplier?** Distribution-side rate credit on Schedule "R" (no SOS-only restriction listed by DCPSC).
- **(d) How to apply:** **Automatic enrollment** based on D.C. Office of Tax and Revenue property tax records. Eligible residents not seeing the credit should email Pepco or call **(202) 496-5830** (`https://dcpsc.org/Consumers-Corner/Programs/Utility-discount-programs,-bill-credits-and-other.aspx`).

### 5. Medical Equipment / Life Support & Extreme-Weather Disconnection Protections
- **Medical Disconnection Postponement (15 DCMR § 311.1):** Providing a physician's certificate or public health official notice stating disconnection would be detrimental to an occupant's health/safety requires Pepco to postpone disconnection for up to **21 days** (renewable once for an additional **21 days**, up to 42 days total), provided the customer enters a Deferred Payment Agreement (DPA). Pepco also operates an Emergency Medical Equipment / Life Support notification registry and Third-Party Notification program (`https://www.pepco.com/`).
- **Extreme-Temperature Disconnection Moratorium (15 DCMR § 310.3(a)):** Pepco may **not** disconnect residential electric service on the day preceding, the day of, or any weekend/holiday adjacent to an NWS forecast for DC of **≥95°F** (including heat index) or **≤32°F** (including wind chill). Disconnections are also barred between **5:00 p.m. Thursday and 8:00 a.m. Monday** and on legal holidays (**15 DCMR § 311.7**).
- **Compatible with a competitive supplier?** **Yes** — delivery disconnection rules apply to all Pepco customers regardless of energy supplier.

### 6. Military / Veteran Discounts
- **No standalone electric rate discount** exists exclusively for active-duty military or veterans in Pepco DC's tariff. Low-income military/veteran households qualify for UDP/RAD and LIHEAP under standard income thresholds, and **Veterans or Survivors Pension Benefit** confers categorical eligibility for Verizon Voice Lifeline ($3/mo under 65; $1/mo age 65+) per DOEE's FY27 UDP Flyer.

### 7. Budget Billing / Level Payment Plans
- **(a) Who qualifies:** All Pepco DC residential customers.
- **(b) How much it saves:** Cash-flow smoothing rather than a rate discount — averages 12 months of usage into level monthly payments, reviewed periodically (typically quarterly) with annual reconciliation.
- **(c) Compatible with a competitive supplier?** **Yes** — under **15 DCMR § 327.50**, competitive energy suppliers may also offer level-payment billing (either directly or via Pepco consolidated billing) with written disclosure of estimated annual usage and true-up terms.
- **(d) How to apply:** Pepco My Account (`https://www.pepco.com/`) or **(202) 833-7500**.

### 8. Utility Relief Funds & Energy Efficiency Credits
- **Pepco Customer Relief Fund:** One-time financial assistance grants administered by Pepco and the Salvation Army for customers facing high energy costs (linked from DOEE's LIHEAP page; exact 2026–2027 income limits and grant amounts `UNCONFIRMED` due to Pepco SPA).
- **DCSEU Efficiency Rebates & Electrification Incentives:** Funded by SETF (**D.C. Code § 8-1774.10**), offering appliance rebates, free energy efficiency upgrades for income-qualified homes (≤80% AMI), and solar/storage grants (`https://www.dcseu.com/`).

### 9. Municipal / Community Aggregation Low-Income Provisions
- **Not applicable** — DC has no active residential municipal or community choice aggregation program.

### 10. Low-Income Community Solar — DOEE Solar for All (D.C. Code § 8-1774.16 & § 34-1518.01)
- **(a) Who qualifies:** DC households with annual income **≤80% of HUD Area Median Income (AMI)** (statutorily defined in **D.C. Code § 8-1774.16(g)(1)–(3)**) or categorically eligible via **SNAP, TANF, SSI, or LIHEAP**. Open to **renters and multifamily residents** (community solar subscriptions) as well as **homeowners** (no-cost single-family rooftop installations).
- **(b) How much it saves:** Statutorily mandated to serve at least **100,000 low-income DC households by December 31, 2032**, targeting **50% electricity bill savings** (historically ~**$500/year**, for 15 years) delivered as monthly **Community Net Metering (CREF / Rider CNM)** bill credits on the Pepco bill. Solar for All subscribers are statutorily exempt from the general 120% annual usage offset cap (**D.C. Code § 34-1518.01(b)**).
- **(c) Compatible with a competitive supplier?** CREF Community Net Metering credits post directly to the subscriber's Pepco bill; however, whether third-party supply customers receive identical full SOS-valued CREF bill credits without restrictions is `UNCONFIRMED` in Pepco's Rider CNM tariff text.
- **(d) How to apply:** `https://solarforall.doee.dc.gov/`, `https://doee.dc.gov/solarforall`, DCSEU (`https://www.dcseu.com/`), or the Solar for All hotline at **(202) 299-5271**. *(Note: Single-family rooftop solar tracks may be waitlisted depending on funding cycles; verified applicants may be directed to community solar subscriptions.)*

---

## Sources

1. **Council of the District of Columbia — D.C. Official Code (Primary Statutes):**
   - D.C. Code § 34-1502 (Implementation of customer choice): `https://code.dccouncil.gov/us/dc/council/code/sections/34-1502`
   - D.C. Code § 34-1509 (Standard offer service): `https://code.dccouncil.gov/us/dc/council/code/sections/34-1509`
   - D.C. Code § 34-1515 (Aggregation programs): `https://code.dccouncil.gov/us/dc/council/code/sections/34-1515`
   - D.C. Code § 34-1518.01 (Community renewable energy facilities): `https://code.dccouncil.gov/us/dc/council/code/sections/34-1518.01`
   - D.C. Code § 47-2005(24) (Sales tax exemption for residential electricity): `https://code.dccouncil.gov/us/dc/council/code/sections/47-2005`
   - D.C. Code § 47-2501(d-1) (Electricity Delivery Tax): `https://code.dccouncil.gov/us/dc/council/code/sections/47-2501`
   - D.C. Code § 8-1774.10 (Sustainable Energy Trust Fund — FY26/FY27 rates): `https://code.dccouncil.gov/us/dc/council/code/sections/8-1774.10`
   - D.C. Code § 8-1774.10a (Mayor's Energy Surcharge Fund — FY26/FY27 rates): `https://code.dccouncil.gov/us/dc/council/code/sections/8-1774.10a`
   - D.C. Code § 8-1774.11 (Energy Assistance Trust Fund): `https://code.dccouncil.gov/us/dc/council/code/sections/8-1774.11`
   - D.C. Code § 8-1774.16 (Solar for All Program): `https://code.dccouncil.gov/us/dc/council/code/sections/8-1774.16`
   - D.C. Council LIMS — Bill B26-0602 (GRID Act): `https://lims.dccouncil.gov/Legislation/B26-0602`
2. **Public Service Commission of the District of Columbia (DCPSC):**
   - Title 15 DCMR Chapter 3 (Consumer Rights & Responsibilities, §§ 310, 311, 327): `https://dcpsc.org/getattachment/Orders-and-Regulations/Orders-Rules-and-Regulations/District-of-Columbia-Municipal-Regulations-Title-1/15-3-Compiled-(3).pdf.aspx?lang=en-US`
   - Title 15 DCMR Chapter 41 (Standard Offer Service Rules, §§ 4105–4106): `https://dcpsc.org/getattachment/Orders-and-Regulations/Orders-Rules-and-Regulations/District-of-Columbia-Municipal-Regulations-Title-1/15-41-Compiled-(1).pdf.aspx?lang=en-US`
   - Pepco DC Formal Case No. 1017 Compliance Filing (May 27, 2026, implementing Order No. 22869 — Tariff TOC, Schedule R-PIV, Rider SOS Page R-41.1, Attachment C bill impacts): `https://edocket.dcpsc.org/apis/api/Filing/download?attachId=243515&guidFileName=d0b8b55c-6de8-4346-a7f8-8bfcf7b1daef.pdf`
   - DCPSC Order No. 22869 (May 20, 2026, Formal Case No. 1017): `https://edocket.dcpsc.org/apis/api/Filing/download?attachId=243207&guidFileName=364c5efc-780a-4d94-873f-3a8412c11a25.pdf`
   - DCPSC Electricity Standard Offer Service (SOS) Rates page: `https://dcpsc.org/Utility-Information/Electric/Electricity-Standard-Offer-Service-(SOS)-Rates.aspx`
   - DCPSC Electric Bill Calculator (JS rate schedule & rider breakdown): `https://dcpsc.org/Utility-Information/Electric/Electric-Bill-Calculator.aspx`
   - DCPSC Retail Choice Overview: `https://dcpsc.org/Consumers-Corner/Service-Providers/Retail-Choice.aspx`
   - DCPSC Understanding Your Electric Bill: `https://dcpsc.org/Consumers-Corner/Information/Understanding-Your-Electric-Bill.aspx`
   - DCPSC Utility Discount Programs, Bill Credits, and Other Assistance: `https://dcpsc.org/Consumers-Corner/Programs/Utility-discount-programs,-bill-credits-and-other.aspx`
   - DCPSC DC PLUG (Power Line Undergrounding): `https://dcpsc.org/Utility-Information/Electric/DC-PLUG-Power-Line-Undergrounding.aspx`
   - DC Power Connect Portal, FAQs, Disclaimer & robots.txt: `https://dcpowerconnect.com/`, `https://dcpowerconnect.com/robots.txt`, `https://dcpowerconnect.com/faqs/`, `https://dcpowerconnect.com/disclaimer/`, `https://search.dcpowerconnect.com/search-offers`
   - DCPSC Retail-Choice Public JSON API: `https://edocket.dcpsc.org/apis/api/retail-choice/offers?isCommercial=false&isRetail=true&renewablePercentMin=0&renewablePercentMax=100`
3. **District Department of Energy and Environment (DOEE):**
   - *Retail Electricity Competition in DC: Market Trends and Analysis* (Sept. 26, 2025): `https://doee.dc.gov/sites/default/files/dc/sites/doee/publication/attachments/market_trends_paper_final_2.pdf`
   - Utility Discount Program (UDP) portal & FY 2027 Flyer: `https://doee.dc.gov/udp`, `https://doee.dc.gov/sites/default/files/dc/sites/doee/documents/UDP%20Flyer%20fy27.pdf`
   - LIHEAP portal & FY 2027 Benefit Matrix (Sept. 29, 2026): `https://doee.dc.gov/liheap`, `https://doee.dc.gov/sites/default/files/dc/sites/doee/documents/DC%20DOEE%20-%20FY27%20LIHEAP%20Benefit%20Matrix_9.29.26.docx`
   - Solar for All portal: `https://doee.dc.gov/solarforall`, `https://solarforall.doee.dc.gov/`
4. **U.S. Energy Information Administration (EIA) & OpenEI:**
   - EIA *Electric Sales, Revenue, and Average Price* 2024 Table 5.a PDF (Oct. 7, 2025): `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`
   - EIA *Electric Power Monthly* Table 5.6.B: `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
   - EIA API v2 Retail Sales endpoint: `https://api.eia.gov/v2/electricity/retail-sales/`
   - OpenEI URDB API (verified stale for Pepco `eiaid=15270`): `https://api.openei.org/utility_rates`

---

## UNCONFIRMED

- **Exact enrolled statutory text and effective date of the GRID Act (Bill B26-0602):** Passed the D.C. Council unanimously in December 2026 and transmitted for Mayoral/Congressional review; the LIMS public JSON API returned `"Valid Access Token required"` and the enrolled act is not yet published in the D.C. Code. Specific provisions (e.g., exact 110% SOS rate cap mechanics, ETF ban effective date, and applicability/funding clauses) must be verified once enacted/published in the D.C. Register.
- **Exact December 2026 monthly Bill Stabilization Adjustment (Rider "BSA") and post-May 2026 Procurement Cost Adjustment (Rider "PCA"):** DCPSC's Electric Bill Calculator shows `+$0.000134/kWh` (BSA) and `+$0.00316/kWh` (PCA), and Pepco's 2026 PCA docket (ET2026-01 / Order No. 22810) was under review; Pepco's Angular tariff portal (`pepco.com/my-account/my-bill-usage/dc-tariffs`) did not expose direct tariff PDF links via non-JS HTTP fetch.
- **RAD exemption status for the new Mayor's Energy Surcharge Fund (Rider "MESF", D.C. Code § 8-1774.10a):** Unlike SETF (`§ 8-1774.10(b)(4)`) and EATF (`§ 8-1774.11(b)(4)`), the enacted text of `§ 8-1774.10a` does not explicitly state a RAD exemption; Pepco's Rider MESF (Page R-60) and Rider RAD (Page R-29) tariff pages could not be directly retrieved to confirm whether RAD customers are exempted from MESF on Pepco bills.
- **Pepco DC optional rider exact rates (Rider "PIV-GREEN" Page R-57, Rider "R-DLC" Page R-50) and full Rider "CNM" (Page R-52) third-party supplier crediting rules:** Pepco's SPA tariff pages blocked direct PDF extraction; whether Solar for All / CREF subscribers on competitive third-party suppliers receive identical full SOS-valued Community Net Metering credits was not directly verified in Rider CNM text.
- **Pepco DC AMP annual forgiveness dollar cap, AMP third-party supplier compatibility, and Pepco Customer Relief Fund exact 2026–2027 income/grant limits:** Pepco's customer-assistance web pages are JS-rendered SPAs and no standalone AMP tariff PDF was located directly on `dcpsc.org`.
- **Voluntary residential account switch-hold / freeze tool at Pepco:** 15 DCMR § 327 and Ch. 41 contain no switch-hold rule; whether Pepco offers an optional customer-initiated account lock could not be verified directly on Pepco's website.
- **EIA December 22, 2026 EPM (October 2026 YTD) Table 5.6.B figures & EIA API v2 live pull:** Automated `curl` to `eia.gov` returned Akamai HTML blocking, `.xlsx` retrieval via tool re-encoded binary bytes, and `api.eia.gov` `DEMO_KEY` returned empty responses. September 2026 YTD (`24.96¢/kWh`) and September 2025 YTD (`21.44¢/kWh`) were confirmed from EIA Table 5.6.B search results, and 2024 final Table 5.a (`639 kWh/mo`, `17.71¢/kWh`, `$113.23/mo`) was directly parsed from the EIA PDF.
