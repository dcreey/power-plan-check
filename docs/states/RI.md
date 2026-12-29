# Rhode Island (RI)

- **Research date:** 2026-12-24
- **Choice status:** Full retail electricity choice for ~98–99% of households served by **The Narragansett Electric Company d/b/a Rhode Island Energy** (PPL Corporation subsidiary); **no retail choice** in two quasi-municipal utility districts (**Clear River Electric & Water District** [formerly Pascoag Utility District] and **Block Island Utility District**).
- **Primary regulatory bodies:**
  - **Rhode Island Public Utilities Commission (RIPUC)** — sets distribution, transmission, Last Resort Service (LRS), and tariff rates (`https://ripuc.ri.gov/`).
  - **Rhode Island Division of Public Utilities and Carriers (DPUC)** — registers and regulates competitive electric suppliers (nonregulated power producers, "NPPs"), operates the **Empower RI** shopping portal, and enforces consumer protection rules (`https://ripuc.ri.gov/` / `https://www.ri.gov/app/dpuc/empowerri`).

---

## 1. Retail Electricity Choice Status

- **Statutory basis:** **Utility Restructuring Act of 1996** (P.L. 1996, ch. 316, § 1), codified at **R.I. Gen. Laws § 39-1-27.3(a)** (`https://webserver.rilegislature.gov/Statutes/TITLE39/39-1/39-1-27.3.htm`), requires every electric distribution company—*except* **Pascoag Utility District** and **Block Island Utility District**—to offer retail access from nonregulated power producers to all customers. Residential consumer protections are codified in the **Nonregulated Power Producer Consumer Bill of Rights**, **R.I. Gen. Laws Ch. 39-26.7** (`https://webserver.rilegislature.gov/Statutes/TITLE39/39-26.7/INDEX.htm`), implemented by DPUC rule **815-RICR-30-05-2** (`https://rules.sos.ri.gov/regulations/part/815-30-05-2`).
- **Full-choice territory (~98–99% of RI):** **The Narragansett Electric Company d/b/a Rhode Island Energy** (acquired by PPL Corporation from National Grid USA on May 25, 2022, per DPUC Order No. 24322 in Docket No. D-21-09). Serves ~497,000+ total electric customers across all five RI counties (EIA Form 861 / Table 5.a reports **457,383** residential electric customers statewide in 2024).
- **Non-choice exclusions:**
  - **Clear River Electric & Water District (CREW)** — formerly **Pascoag Utility District** (renamed following merger with Harrisville Fire District water department; statutorily exempted as Pascoag Utility District under R.I. Gen. Laws § 39-1-27.3(a)). Serves ~4,300–4,900 customers in the villages of Pascoag and Harrisville (Town of Burrillville).
  - **Block Island Utility District (BIUD)** d/b/a **Block Island Power Company** — quasi-municipal corporation statutorily exempted under R.I. Gen. Laws § 39-1-27.3(a). Serves ~1,600–2,000 customers on Block Island (Town of New Shoreham).
  - **Electric cooperatives:** **0** retail electric cooperatives operate in Rhode Island (BIUD is a voting member of NRECA, but is legally a quasi-municipal utility district).
- **Low-income customer eligibility for retail choice:** Low-income customers on **Rate A-60** are **not** excluded from shopping with competitive suppliers or participating in municipal aggregation. Under **R.I.P.U.C. No. 2283** (effective Sept. 1, 2026) and proposed **R.I.P.U.C. No. 2315** (targeted Jan. 8, 2027), the A-60 percentage bill discount explicitly applies to both utility delivery charges and competitive/aggregated supply billed via RI Energy's Complete Billing Service. Note: R.I. Gen. Laws § 39-26.7-6(g) authorizes DPUC to review placing hardship cases on default service, but no mandatory restriction bars A-60 customers from competitive supply.

---

## 2. Retail Choice Details

### Official Shopping Portal: Empower RI
- **URL:** `https://www.ri.gov/app/dpuc/empowerri` (mandated by **R.I. Gen. Laws § 39-26.7-4(d)**, operated by RI DPUC on `ri.gov`).
- **Direct residential offer listing URL:** `https://www.ri.gov/app/dpuc/empowerri/rate_card?rate_card%5Benergy_type%5D=Residential` (confirmed HTTP 200 on 2026-12-24 via direct `GET` without CSRF token; returns ~35 KB clean server-rendered HTML with `<tr class='offer-data'>` rows, showing 10 active residential competitive offers plus RI Energy's Standard Offer/LRS benchmark as of Dec. 24, 2026 9:09 a.m.).
- **Downloadable data (CSV/JSON/XML/API):** **None.** Appending `.json`, `.csv`, or `.xml` to `/rate_card` returns the same `text/html` page. However, the page is lightweight, unauthenticated, server-rendered HTML (Ruby on Rails / Phusion Passenger behind CloudFront), making structured HTML parsing straightforward.
- **Update frequency & listing rules (Empower RI Terms and Conditions v2, `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/2023-10/Empower%20RI%20Terms%20and%20Conditions%20v2.pdf`):**
  - Voluntary listing for DPUC-registered suppliers only (§ II.A, C).
  - **Fixed-price products only** — variable-price products are prohibited on Empower RI (§ II.G). Minimum fixed term (or fixed tier) is **3 months** (§ II.H, I.2–3).
  - Suppliers may update offers **daily**; updates post once daily (e.g., 5:00 a.m.) and must be honored for the subsequent **24-hour period** (§ II.N–P).
  - Offers shown on 2026-12-24 ranged from **14.0¢/kWh** (9-month fixed, Think Energy) and **14.22¢/kWh** (12-month fixed, $0 ETF, Major Energy) up to 17.1¢/kWh+ (100% renewable), compared to the 17.029¢/kWh Winter LRS rate.
- **`robots.txt`, WAF, and Terms of Use:**
  - `https://www.ri.gov/robots.txt` contains only `User-agent: *` / `Disallow: /opengovernment/browse` — **`/app/dpuc/empowerri` is permitted**.
  - No WAF / bot-block encountered on `ri.gov/app/dpuc/empowerri` (HTTP 200 with standard `User-Agent`).
  - Empower RI Terms and Conditions v2 contain **no prohibition against automated retrieval** of the public rate board.

### Default Supply Price: Last Resort Service (LRS)
- **Utility:** The Narragansett Electric Company d/b/a Rhode Island Energy (formerly called Standard Offer Service; statutorily transitioned to Last Resort Service under **R.I. Gen. Laws § 39-1-27.3(c)**).
- **Reset schedule:** Resets **twice per year** on fixed 6-month seasonal blocks for Residential Group (Rates A-16 and A-60): **Winter (October 1 – March 31)** and **Summer (April 1 – September 30)**. Under `815-RICR-30-05-2 § 2.4`, residential standard-offer/default rates may not be variable or time-of-use.
- **Current Residential LRS Rate (October 1, 2026 – March 31, 2027)** — approved in **RIPUC Docket No. 26-27-EL** (Compliance Filing Sept. 29, 2026, **R.I.P.U.C. No. 2096**, Sheet 1 of 1; `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/2026-09/Compliance%20-%20RIPUC%20Nos.%202095%20%26%202096%20-%20PUC%209-29-26.pdf` and `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-10-1-Summary-of-Rates-2096.pdf`):

| Component (R.I.P.U.C. No. 2096) | Rate ($/kWh) | Effective Date of Last Change |
|---|---:|---|
| Last Resort Service Base Charge | $0.14725 | 10/01/2026 |
| Last Resort Service Adjustment Factor (R.I.P.U.C. No. 2237) | $0.00350 | 04/01/2026 |
| Last Resort Service Administrative Cost Factor (R.I.P.U.C. No. 2237) | $0.00350 | 04/01/2026 |
| Renewable Energy Standard (RES) Charge (R.I. Gen. Laws § 39-26-1) | $0.01604 | 04/01/2026 |
| **Total Residential LRS Commodity Charge (A-16 & A-60)** | **$0.17029 (17.029¢/kWh)** | **10/01/2026 – 03/31/2027** |

- **Recent historical residential LRS rates** (confirmed from RIPUC LRS historical table, `https://ripuc.ri.gov/utility-information/electric/national-grid-last-resort-service`):
  - **Apr 1, 2026 – Sep 30, 2026 (Summer 2026):** **11.092¢/kWh**
  - **Oct 1, 2025 – Mar 31, 2026 (Winter 2025–26):** **14.770¢/kWh** (Docket No. 25-27-EL)
  - **Apr 1, 2025 – Sep 30, 2025 (Summer 2025):** **10.068¢/kWh**
  - **Oct 1, 2024 – Mar 31, 2025 (Winter 2024–25):** **16.387¢/kWh**
- **Upcoming Apr 1, 2027 – Sep 30, 2027 (Summer 2027) LRS rate:** Not yet filed or approved as of 2026-12-24 (typically filed in January/February).

### Switching Rules
- **Rescission period:** **Three (3) business days** from the date the customer signed the service contract or consented to a change in service provider, with **no penalty whatsoever** (**815-RICR-30-05-2 § 2.6(F)(1)(b)**). Note: **R.I. Gen. Laws § 39-26.7-5(k)(4)** requires contracts to state the right to cancel "not later than three (3) days after signature or receipt"; DPUC's implementing rule codifies the window as 3 business days.
- **Switch timing (on-cycle only):**
  - Under RI Energy's **Terms and Conditions for Nonregulated Power Producers, R.I.P.U.C. No. 2249, § 1.3.2** (pp. 3–4, `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/residential-rates/tariff-provisions/tariff-provisions/npptc122321.pdf`), a supplier's EDI enrollment transaction must be received **at least four (4) business days prior** to the customer's scheduled cycle meter read date for service to begin on that meter read date. If received 4 or fewer business days prior, the switch takes effect on the cycle meter read date in the **following month**.
  - **Returning to LRS / Disenrollment:** Under **R.I. Gen. Laws § 39-26.7-5(a)** and **815-RICR-30-05-2 § 2.5(A)**, the electric distribution company must transfer a residential customer back to default service **no later than the next billing cycle** after receiving the customer's request. Under **R.I. Gen. Laws § 39-26.7-5(k)(5)**, suppliers must offer clear, conspicuous **electronic (website) cancellation** (plus a non-internet method) guaranteeing disenrollment prior to the next meter read date if requested **at least seven (7) calendar days** before the next bill read date.
- **Per-cycle frequency limit:** Only **one** valid enrollment transaction is processed per billing enrollment period (which opens **1 business day prior** to the customer's scheduled cycle meter read date and closes **4 business days prior** to the next scheduled cycle meter read date); any subsequent enrollment submitted during the same period is rejected (**R.I.P.U.C. No. 2249, § 1.3.2**).
- **Minimum stay / return penalties:** **None** for residential customers. **R.I. Gen. Laws § 39-1-27.3(b)** explicitly prohibits charging residential customers any withdrawal fee or penalty for leaving default service for an alternative supplier, and RI Energy imposes no minimum stay when residential customers return to LRS.
- **Account blocks / switch-holds:** No voluntary residential account-level "supplier block" / switch-hold mechanism was identified in R.I.P.U.C. No. 2249 or R.I.P.U.C. No. 2300 (`UNCONFIRMED` whether RI Energy offers an informal customer-requested supplier block via customer service). Switching requires the customer's account number and the first four characters of the account name (R.I.P.U.C. No. 2249, § 1.3.2).

### Cancellation Fees, Contract Caps, and Auto-Renewal Rules
- **Statutory Residential ETF Cap (`R.I. Gen. Laws § 39-26.7-6(a)` & `815-RICR-30-05-2 § 2.6(A)`):**
  - Fixed-term residential contracts may **not** charge an early termination or cancellation fee exceeding the **lesser of $50.00 or twice the estimated bill for energy services for an average month** (conditioned on the supplier providing an average monthly bill estimate when offering the contract).
  - **Month-to-month / variable-rate contracts:** **$0** termination or early cancellation fee.
  - **In-state move:** Moving from one dwelling to another within Rhode Island while remaining with the same supplier is **not** a termination or early cancellation (**R.I. Gen. Laws §§ 39-26.7-6(a), 39-26.7-5(d)**).
- **Ban on automatic contract renewals (`R.I. Gen. Laws § 39-26.7-5(m)`):** Effective **August 1, 2019** (P.L. 2019, ch. 274/281), no competitive supplier may automatically renew a residential contract. A **new affirmative contract** is required if terms change from variable to fixed, fixed to variable, or to a different fixed rate. (Pre-Aug. 1, 2020 grandfathered variable accounts require annual written rate/LRS comparison notices; municipal aggregations under § 39-3-1.2 are exempt from § 39-26.7-5(m).)
- **Contract expiration notice (`R.I. Gen. Laws § 39-26.7-5(l)` & `815-RICR-30-05-2 § 2.5(L)`):** Written notice required **30 to 60 days** before expiration of a residential contract. (Note: `815-RICR-30-05-2 § 2.5(M)` also carries a pre-2019 45-day notice rule before post-expiration month-to-month variable rates, superseded for post-Aug. 2019 contracts by the statutory auto-renewal ban in § 39-26.7-5(m).)
- **Rate-increase advance notice (`R.I. Gen. Laws § 39-26.7-5(n)` & `815-RICR-30-05-2 § 2.5(N)`):** Written disclosure required **at least 15 days** before charging any rate **25% or more** above the original contract price or last rate notification.
- **Variable-rate / price / term caps:** Rhode Island does **not** ban variable-rate residential contracts or impose a statutory ¢/kWh price cap or maximum term cap on competitive suppliers generally (though Empower RI only lists fixed-rate offers of ≥3 months).
- **Mandatory disclosures & penalties:** Standardized contract summary form required prior to enrollment (**§ 39-26.7-5(g)–(h)**); minimum 10-point font price-expiration and recurring-fee disclosures in ads (**§ 39-26.7-5(r)**); civil penalties of **$200–$1,000 per day** per continuing violation, plus refund orders and license suspension/revocation (**§ 39-26.7-6(e)**).

### Municipal / Community Electricity Aggregation (CCA)
- **Statutory authority:** **R.I. Gen. Laws § 39-3-1.2** (`https://webserver.rilegislature.gov/Statutes/TITLE39/39-3/39-3-1.2.htm`). Municipalities (individually or jointly) may adopt an **opt-out** (or opt-in) aggregation plan by majority vote of the town meeting/town council or city council (with mayor/city manager approval), followed by public hearing and **RIPUC approval**. Excludes areas served by municipal/quasi-municipal electric utilities (Clear River and Block Island).
- **Opt-out protections:** Statute requires advance prominent rate disclosure compared to default service and penalty-free opt-out at least every 2 years (§ 39-3-1.2(a)(2), (e)(2)); in practice, all active RI Community Electricity programs allow residents to **opt out, opt down to Basic, or opt up to 100% renewable at any time with $0 fee**.
- **Prevalence & active/approved municipalities:** Very widespread in RI. Active programs (most coordinated with consultant Good Energy and supplier NextEra Energy Services on 6-month May–Nov / Nov–May cycles) include:
  - **Providence** (RIPUC Docket No. 5061; `https://electricity.providenceri.gov/`)
  - **Barrington** (RIPUC Docket No. 5047)
  - **Central Falls** (RIPUC Docket No. 5060)
  - **South Kingstown** (RIPUC Docket No. 5062)
  - **Newport** (RIPUC Docket No. 5212)
  - **Narragansett** (RIPUC Docket No. 22-10-EL)
  - **Portsmouth** (RIPUC Docket No. 5042)
  - **Westerly** (approved Nov. 6, 2024, RIPUC Order No. 25185, Docket No. 24-24-EL; two-year implementation review active Oct.–Nov. 2026)
  - **North Kingstown** (pursuing / joining regional aggregation)
- **Current Winter Rates (Nov. 2026 – May 2027 meter reads)** — confirmed directly from `https://electricity.providenceri.gov/` (shared across Providence, South Kingstown, Portsmouth, and participating joint-procurement municipalities):
  - **Standard (default, +5% RI New RECs above state RES):** **16.929¢/kWh** (0.100¢/kWh below RI Energy's 17.029¢/kWh LRS)
  - **Basic (state RES minimum):** **16.705¢/kWh** (0.324¢/kWh below LRS)
  - **100% Renewable (100% RI New RECs):** **19.344¢/kWh**
  - *(Note: Prior Summer May–Nov. 2026 Providence Standard rate was 13.519¢/kWh vs. 11.092¢/kWh RI Energy Summer LRS.)*
- **Official portal / data:** There is **no centralized statewide machine-readable municipal aggregation rate feed or portal**; each municipality maintains its own RIPUC docket and local program website.

### Official Figures on Whether Switchers Pay More or Less
- **State government figures (2019):** In connection with the 2019 residential auto-renewal ban (P.L. 2019, ch. 274/281), the Office of the Lieutenant Governor (then-Lt. Gov. Dan McKee) and DPUC cited a **PUC filing** showing that Rhode Island residential competitive-supply customers **overpaid nearly $28 million over a five-year period** (averaging roughly **$5 million per year**) compared to National Grid's Standard Offer Service (`ri.gov` official releases).
- **Post-2020 official state reports:** **UNCONFIRMED / Not published.** No standalone annual residential competitive-supplier overpayment report from RI DPUC or the RI Attorney General for 2020–2026 was located in primary state repositories (unlike the Massachusetts Attorney General's annual reports). Advocacy group Green Energy Consumers Alliance has published multi-year estimates citing ~**$70 million** in cumulative residential overpayments from third-party suppliers, while noting that municipal aggregations have generally delivered lower or more stable pricing than individual third-party contracts.

---

## 3. Utilities & Bill-Lowering Options (Non-Choice Districts & Optional Utility Rates)

### Non-Choice Utility Districts (Excluded from Retail Choice under R.I. Gen. Laws § 39-1-27.3(a))
1. **Clear River Electric & Water District (CREW)** *(formerly Pascoag Utility District)*
   - **Service area & size:** Villages of Pascoag and Harrisville in Burrillville, RI (~4,300–4,900 customers).
   - **Recent RIPUC rate dockets:** Regulated by RIPUC for annual Power Supply Service (PSS) and Transmission reconciliations. Under **Docket No. 25-48-EL** (effective Jan. 1, 2026), PSS was set at **$0.071928/kWh**. In **Docket No. 26-48-EL** (`https://ripuc.ri.gov/Docket-26-48-EL`, filed Nov. 10, 2026; evidentiary hearing Dec. 11, 2026), CREW proposed Jan. 1, 2027 rates of ~**$0.0820/kWh** PSS and ~**$0.0453/kWh** Transmission (exact final RIPUC order for Jan. 1, 2027 `UNCONFIRMED` as of 2026-12-24). Blended residential all-in rates historically average well below RI Energy (~19–26¢/kWh depending on period).
2. **Block Island Utility District (BIUD)** d/b/a **Block Island Power Company**
   - **Service area & size:** Block Island / Town of New Shoreham, RI (~1,600–2,000 customers; connected to the mainland ISO-NE grid via undersea cable).
   - **Recent RIPUC rate dockets:** Under **Docket No. 25-56-EL** (effective Jan. 1, 2026), RIPUC approved Power Supply Service Rate of **$0.0949/kWh**, Transmission Cost Rate of **$0.0836/kWh**, and Net Metering Rate of **$0.1540/kWh**, layered with seasonal distribution charges (blended residential averages historically ~37–39¢/kWh). In **Docket No. 26-50-EL** (`https://ripuc.ri.gov/Docket-26-50-EL`, general rate filing submitted Nov. 17, 2026) and companion annual reconciliation **Docket No. 26-56-EL**, BIUD proposed Jan. 1, 2027 PSS of **$0.1286/kWh** and Transmission of **$0.0704/kWh** (pending RIPUC decision as of 2026-12-24).

### Rhode Island Energy Optional Rates & Non-Switching Bill-Lowering Options
- **Time-of-Use (TOU) / EV / Hourly Residential Rates:** Rhode Island Energy does **not** currently offer a standard residential Time-of-Use, hourly, or dedicated residential EV charging delivery tariff (Rate A-16 is a flat volumetric rate year-round within each season).
- **Heat Pump Rate / Seasonal Winter Distribution Reduction (Docket No. 25-45-GE):** In RI Energy's 2025–2026 base rate case, Conservation Law Foundation proposed a separate heat pump rate. Rather than creating a separate heat pump tariff, RIPUC approved a **universal seasonal residential distribution differential** (capped at 1.5¢/kWh) lowering **all** A-16 and A-60 base distribution rates by **1.500¢/kWh in Winter (Dec. 1 – Mar. 31)** (`$0.04998/kWh` winter vs. `$0.06498/kWh` Apr.–Nov.). Additionally, under the **Heat Pump Settlement Agreement** (filed May–June 2026 in Docket No. 25-45-GE), RI Energy agreed to file a Demand Side Management (DSM) Investment Proposal by Oct. 1, 2026 providing monetary incentives for heat pump customers and a cost-of-service study.
- **Budget Billing:** Available to residential electric customers to average annual estimated bills into 12 equal monthly payments with periodic true-ups.
- **GreenUp (Voluntary Renewable Program):** Available on RI Energy bills (`https://www.rienergy.com/site/ways-to-save/rates-and-shopping/green-up`); allows customers to match 25% or 100% of usage with local New England renewable resources via partnered nonprofits (e.g., Green Energy Consumers Alliance) for an added per-kWh premium on the RI Energy bill.
- **Community Solar / Community Remote Net Metering (CRNM):** Available under **R.I. Gen. Laws Ch. 39-26.4** (see Section 5).
- **Low-Income Discounts & Bill Credits:** See Section 5 (Rate A-60 / Enhanced Electric Discount Rate, AMP, LIHEAP, Hold Harmless Credit, RGGI Credit).

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Rhode Island Energy — Residential Tariff Structure (Rates A-16 & A-60)
- **Governing Tariffs:**
  - **Rate A-16 (Basic Residential Rate):** **R.I.P.U.C. No. 2313** (effective Sept. 1, 2026, Docket No. 25-45-GE).
  - **Rate A-60 (Low Income Rate):** **R.I.P.U.C. No. 2283** (effective Sept. 1, 2026; transitioning to Enhanced Electric Discount Rate **R.I.P.U.C. No. 2315** targeted Jan. 8, 2027).
  - **Master Rate Sheet:** **R.I.P.U.C. No. 2095 — Summary of Retail Delivery Rates**, **effective December 1, 2026** (`https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-12-1_Summary_of_Rates_2095.pdf`), superseding the October 1, 2026 edition (`Compliance - RIPUC Nos. 2095 & 2096 - PUC 9-29-26.pdf`).
- **CRITICAL BILLING STRUCTURE NOTE — Transmission is billed in DELIVERY:** All transmission charges (**$0.05275/kWh**) are billed by Rhode Island Energy as part of **Retail Delivery Service**, **not** in Supply/LRS. Customers who switch to a competitive supplier or municipal aggregation continue to pay 100% of Delivery charges (including Transmission) to RI Energy; only the Supply/LRS charge (**$0.17029/kWh** Winter 2026–27) is replaced.

#### Fixed Monthly Charges (Effective Dec. 1, 2026, R.I.P.U.C. No. 2095)
| Line Item | Rate A-16 | Rate A-60 | Effective Date |
|---|---:|---:|---|
| Customer Charge | $7.47/mo | $7.47/mo | 09/01/2026 |
| RE Growth Charge (Renewable Energy Growth Program) | $3.00/mo | $3.00/mo | 10/01/2026 |
| LIHEAP Enhancement Charge (R.I. Gen. Laws § 39-1-27.12; R.I.P.U.C. No. 2312) | $0.78/mo | $0.78/mo | 01/01/2026 |
| **Total Fixed Monthly Delivery Charges** | **$11.25/mo** | **$11.25/mo** | **12/01/2026** |

#### Per-kWh Retail Delivery Service Charges (R.I.P.U.C. No. 2095, Effective Dec. 1, 2026)
| Delivery Component | Sub-Components (Sheet 1 & Sheet 2 of R.I.P.U.C. No. 2095) | Rate A-16 (Winter Dec–Mar) | Rate A-16 (Non-Winter Apr–Nov, Oct 2026 ref.) | Rate A-60 (Winter Dec–Mar) | Eff. Date |
|---|---|---:|---:|---:|---|
| **Billing Distribution Charge** | Base Distribution ($0.04998 Winter / $0.06498 Non-Winter) + ISR O&M ($0.00229) + O&M Rec ($0.00009) + CapEx ($0.00000) + CapEx Rec ($0.00055) + RDM (-$0.00237) + Pension (-$0.00348) + Storm Fund ($0.00415) + Arrearage Mgmt ($0.00009) + Low-Income Discount Recovery ($0.00223 A-16 / $0.00000 A-60) | **$0.05353** | **$0.06853** | **$0.05130** | 12/01/2026 (base) |
| **Renewable Energy Distribution Charge** | Net Metering ($0.01594) + Long-Term Contracting ($0.00353) | **$0.01947** | **$0.01947** | **$0.01947** | 04/01/2026 |
| **Transmission Charge *(in Delivery)*** | Base Transmission ($0.04411, eff. 4/1/25) + Transmission Adj. ($0.00792) + Transmission Uncollectible ($0.00072) | **$0.05275** | **$0.05275** | **$0.05275** | 04/01/2026 |
| **Transition Charge** | Base Transition ($0.00000) + Transition Adj. ($0.00000) | **$0.00000** | **$0.00000** | **$0.00000** | 04/01/2026 |
| **Energy Efficiency Charge** | EE Program ($0.00992) + System Reliability Plan ($0.00163) + Renewables ($0.00030) + EE/SRP Uncollectible ($0.00014) | **$0.01199** | **$0.01199** | **$0.01199** | 04/01/2026 |
| **Total Volumetric Delivery Charges** | **Sum of above** | **$0.13774/kWh** | **$0.15274/kWh** | **$0.13551/kWh** | **12/01/2026** |

- **Seasonal / Tiered structure:** **No usage tiers/blocks** (flat per-kWh within season). **Seasonal distribution rate** introduced via Docket No. 25-45-GE: Base Distribution drops **$0.01500/kWh** during Winter (**Dec. 1 – Mar. 31**, `$0.04998` base → `$0.05353` billing distribution) compared to Non-Winter (**Apr. 1 – Nov. 30**, `$0.06498` base → `$0.06853` billing distribution).
- **Temporary Automatic Monthly Bill Credits (2026–2027):**
  - **Hold Harmless Bill Credit (R.I.P.U.C. No. 2304, Docket Nos. 25-33-GE / 25-45-GE):** **-$14.51/month** credit on every active electric distribution account for 12 billing periods (**Oct. 2026 – Sep. 2027**; $174.12 total).
  - **RGGI Winter Bill Credit (RIPUC Docket No. 26-28-EL, $28M OER reserves per Exec. Order 26-05):** **-$20.45/month** credit on all A-16 and A-60 accounts in **Jan., Feb., and Mar. 2027** ($61.35 total).

#### Taxes & Statutory Surcharges
- **Rhode Island Gross Earnings Tax (GET):** Under **R.I. Gen. Laws § 44-13-4(2)** (`https://webserver.rilegislature.gov/Statutes/TITLE44/44-13/44-13-4.htm`), electric corporations pay **4%** of gross earnings. Because the tax collected from customers is itself gross earnings, RI Energy bills customers using the gross-up factor `0.04 / (1 - 0.04) =` **4.1667%** applied to pre-tax charges (both Delivery and Supply, after any A-60 percentage discount).
- **Rhode Island Sales Tax (7% under R.I. Gen. Laws § 44-18-18):** **EXEMPT (0%)** for electricity and gas under **R.I. Gen. Laws § 44-18-30(21)** (`https://webserver.rilegislature.gov/Statutes/TITLE44/44-18/44-18-30.htm`). *(Note: § 44-18-30(20) separately exempts heating fuels; § 44-18-30(21) specifically exempts electricity and gas.)*
- **Illustrative Dec. 2026 A-16 Total Bill at 567 kWh (EIA RI average usage) on LRS (before temporary Hold Harmless credit):**
  - Fixed Delivery: `$11.25`
  - Volumetric Delivery (Dec. winter): `567 × $0.13774 = $78.10`
  - LRS Supply (Winter 2026–27): `567 × $0.17029 = $96.55`
  - Pre-tax subtotal (before credits): `$185.90` → with 4.1667% GET gross-up: **`$193.65`** (**34.15¢/kWh** effective). Subtracting the `$14.51` Hold Harmless credit yields ~**$179** (and in Jan–Mar 2027, subtracting both `$14.51` Hold Harmless and `$20.45` RGGI credit saves `$34.96/mo`).

### EIA Benchmarks (Rhode Island — Residential Sector)
- **Average Residential Retail Electricity Price (EIA *Electric Power Monthly*, Tables 5.6.A & 5.6.B):**
  - **2026 Year-to-Date (through Oct. 2026):** **29.54¢/kWh** (vs. 29.19¢/kWh through Oct. 2025 YTD; Sept. 2026 YTD was 29.14¢/kWh).
  - **October 2026 (single month, reflecting Oct. 1 winter LRS jump):** **34.22¢/kWh** (vs. 31.18¢/kWh in Oct. 2025; Sept. 2026 was 29.93¢/kWh).
  - **2024 Annual Average (EIA Table 5.a):** **28.65¢/kWh** (vs. U.S. average 16.48¢/kWh, New England 27.68¢/kWh).
- **Average Monthly Residential Usage (EIA Table 5.a, 2024 Form EIA-861, `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf`):**
  - **567 kWh/month** (457,383 residential customers; average monthly bill **$162.40**; vs. U.S. average 863 kWh/month and $142.26/month). *(Full-year 2025 Form EIA-861 Table 5.a was not yet published on `table_5a.pdf` as of 2026-12-24; 2024 is the latest published Table 5.a.)*

### Free Machine-Readable / Automatable Data Sources
1. **RI Energy Master Rate PDFs (Direct HTTP 200, no WAF block, `robots.txt` allows):**
   - Delivery summary (`R.I.P.U.C. No. 2095`): `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-12-1_Summary_of_Rates_2095.pdf`
   - LRS summary (`R.I.P.U.C. No. 2096`): `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-10-1-Summary-of-Rates-2096.pdf`
   - Index page linking latest filenames: `https://www.rienergy.com/site/ways-to-save/rates-and-shopping/service-rates/residential-service-rates/tariff-provisions`
2. **Empower RI Competitive Offers (Direct HTTP 200 HTML, `robots.txt` allows):**
   - `https://www.ri.gov/app/dpuc/empowerri/rate_card?rate_card%5Benergy_type%5D=Residential`
3. **RIPUC Docket PDFs:** `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/...` (`robots.txt` permits `/sites/`; note that `ripuc.ri.gov` HTML pages return HTTP 403 to default Python `urllib` clients due to bot filtering, though PDF downloads via `curl` with a browser `User-Agent` succeed).
4. **OpenEI Utility Rate Database (URDB):** Free JSON API (`https://api.openei.org/utility_rates`, free API key; tracks Narragansett Electric / RI Energy schedules, though community-updated and can lag recent Docket 25-45-GE / Dec. 2026 changes).
5. **EIA API v2:** Free JSON API (`https://api.eia.gov/v2/electricity/retail-sales/`, free API key) for monthly RI residential prices, sales, and customer counts.

---

## 5. Discounts and Bill Assistance Programs

### 1. RI Energy Low-Income Rate A-60 & Enhanced Electric Discount Rate (Transitioning Jan. 8, 2027)
- **Governing Tariffs:** Currently **R.I.P.U.C. No. 2283** (effective Sept. 1, 2026); transitioning to the **Enhanced Electric Discount Rate**, proposed **R.I.P.U.C. No. 2315** (approved in RIPUC Docket No. 25-45-GE; DPUC filed Dec. 16, 2026 stating no modifications and confirming **January 8, 2027** as the target go-live date).
- **(a) Who qualifies:** Head of household or principal wage earner in an individual private dwelling/apartment/condo who receives **SSI**, is determined eligible for **LIHEAP**, or is enrolled in **Medicaid**, **SNAP**, **General Public Assistance (GPA)**, or **Rhode Island Works** (or successor programs). Annual recertification required; coordinated directly with RI DHS.
- **(b) How much it saves:**
  - **Current (through ~Jan. 7, 2027, R.I.P.U.C. No. 2283):** **25% discount** (LIHEAP, SNAP, or SSI) or **30% discount** (Medicaid, RI Works, or GPA) off total monthly bill before GET, plus exemption from the **$0.00223/kWh** Low-Income Discount Recovery Factor. Fixed charges ($11.25/mo) are not separately waived, but are reduced by the percentage discount.
  - **New 5-Tier Enhanced Electric Discount Rate (targeted Jan. 8, 2027, R.I.P.U.C. No. 2315, § 9.1–9.2):** Percentage discount off monthly "Discountable Charges" (delivery + supply, before GET) scaled to **Federal Poverty Limit (FPL)**, subject to a **$20.00 Minimum Charge** (discount cannot reduce Discountable Charges below $20.00):
    - **≤ 50% FPL:** **75% discount**
    - **> 50% to 75% FPL:** **66% discount**
    - **> 75% to 100% FPL:** **56% discount**
    - **> 100% to 150% FPL:** **38% discount**
    - **> 150% to 250% FPL** (and LIHEAP/SNAP households >250% FPL, plus ~7,572 initially untiered accounts by default): **10% discount**
- **(c) Combinable with competitive suppliers & municipal aggregation?** **YES.** Both R.I.P.U.C. No. 2283 (§ 9.1) and R.I.P.U.C. No. 2315 (§ 4.4) explicitly include *"charges for electric supply billed under either the Last Resort Service tariff or the Complete Billing Service option pursuant to § 2.1.1 of the Company's Terms and Conditions for Nonregulated Power Producers"* in discounted charges. Because residential POR suppliers and all RI municipal aggregations use Complete Billing Service, **A-60 customers keep their full percentage discount on both delivery and supply** when enrolled with a competitive supplier or municipal aggregation.
- **(d) How to apply:** Contact Rhode Island Energy at **1-855-743-1101** (or `https://www.rienergy.com`) or enroll automatically/via coordination through RI DHS / local Community Action Agency (`https://dhs.ri.gov/`).

### 2. Percentage of Income Payment Plan (PIPP)
- **Status:** **Not enacted in Rhode Island.** PIPP bills (e.g., capping energy burden at 3%–6% of income) have been introduced repeatedly in the RI General Assembly but not enacted. Instead, RIPUC approved the 5-tier FPL-scaled Enhanced Electric Discount Rate in Docket No. 25-45-GE.

### 3. LIHEAP & LIHEAP Enhancement Plan
- **Statutory/Tariff authority:** Federal LIHEAP administered by RI Department of Human Services (DHS) + state **LIHEAP Enhancement Plan** (**R.I. Gen. Laws § 39-1-27.12**, **R.I.P.U.C. No. 2312**, funded via the $0.78/mo charge collecting $6.5M–$7.5M/yr across electric and gas customers; ≥5% set aside Apr. 15–Sep. 30 for homeless households transitioning to housing to certify for AMP).
- **(a) Who qualifies:** Household gross income **≤ 60% of RI State Median Income (SMI)** (FFY 2027 limits effective Oct. 1, 2026: **$43,410/yr** for 1 person; **$56,767** for 2; **$70,124** for 3; **$83,481** for 4; **$96,837** for 5; **$110,194** for 6).
- **(b) How much it saves:** Primary heating grants vary by household income, size, and fuel type (typically ~$50–$900); emergency/crisis grants available for shutoff prevention or empty tanks (exact FFY 2027 dollar grant matrix `UNCONFIRMED` in primary DHS PDF—subject to federal appropriation). LIHEAP Enhancement Credits supplement federal grants on utility bills.
- **(c) Combinable with competitive suppliers/aggregation?** **Yes** — LIHEAP credits post to the customer's RI Energy utility account regardless of LRS vs. competitive supplier/aggregation.
- **(d) How to apply:** Through local Community Action Agencies (CAAs) or RI DHS (`https://dhs.ri.gov/programs-and-services/energy-assistance-programs/low-income-home-energy-assistance-program-liheap`, RI DHS Call Center **1-855-697-4347** [1-855-MY-RIDHS], TTY/Relay **7-1-1**).

### 4. Arrearage Management Program (AMP)
- **Statutory/Tariff authority:** **R.I. Gen. Laws § 39-2-1(d)(2)**; **R.I.P.U.C. No. 2295** (effective Sept. 1, 2026).
- **(a) Who qualifies:** RI Energy residential customer of record who: (1) is **LIHEAP-eligible**, (2) is enrolled in **Rate A-60**, (3) has a past-due balance of **≥ $300** that is **> 60 days past due**, (4) has been terminated or is scheduled for shutoff (if already terminated, must pay 25% of unpaid balance unless emergency rules lower it), and (5) agrees to a 12-month payment plan covering estimated current usage plus participation in energy efficiency and weatherization programs.
- **(b) How much it saves:** Forgives **up to $1,500 per 12-month period** of past-due arrears (1/12 of eligible arrears forgiven with each timely monthly payment; may miss at most 2 payments if paid in full by month 12). If arrears exceed $1,500, the plan may be extended past 12 months upon request if current. Re-enrollment permitted after 2 years (with CAP Agency recommendation if previously removed).
- **(c) Combinable with competitive suppliers/aggregation?** No tariff exclusion in R.I.P.U.C. No. 2295 prohibits competitive/aggregated supply, provided the account is on Rate A-60 retail delivery service (`UNCONFIRMED` whether separate third-party-billed supplier arrears qualify; POR / Complete Billing balances reside on the RI Energy account).
- **(d) How to apply:** Call Rhode Island Energy customer service or apply through a local RI Community Action Agency (CAP).

### 5. Good Neighbor Energy Fund (GNEF)
- **(a) Who qualifies:** Rhode Island households facing a temporary energy crisis who **do not qualify for LIHEAP** (or face a shortfall after exhausting other aid).
- **(b) How much it saves:** One-time crisis grant applied to heating/utility bills (exact 2026–2027 per-household maximum grant `UNCONFIRMED` in primary source; varies by available donations/campaign).
- **(c) Combinable with competitive suppliers/aggregation?** Yes (applied to utility/fuel account).
- **(d) How to apply:** Administered by **United Way of Rhode Island** (`https://www.unitedwayri.org` / call **2-1-1**) through local RI Community Action Agencies.

### 6. Temporary Utility & State Bill Credits (2026–2027)
- **Hold Harmless Bill Credit (R.I.P.U.C. No. 2304):** Automatic **-$14.51/month** for every active RI Energy electric account from **Oct. 2026 through Sep. 2027** ($174.12 total); combinable with competitive suppliers and municipal aggregation; no application needed.
- **RGGI Winter Bill Credit (RIPUC Docket No. 26-28-EL):** Automatic **-$20.45/month** for every RI Energy A-16 and A-60 residential account in **Jan., Feb., and Mar. 2027** ($61.35 total, from $28M OER RGGI reserves); combinable with competitive suppliers and municipal aggregation; no application needed.

### 7. Protected Status & Shutoff Moratoriums (Elderly, Disabled, Medical, Infant, Winter)
- **Statutory/Regulatory basis:** **R.I. Gen. Laws § 39-1-63** (enacted P.L. 2024, ch. 312/313, effective June 25, 2024) and **810-RICR-10-00-1** (*Rules and Regulations Governing the Termination of Residential Electric, Gas and Water Service*).
- **Winter Moratorium:** **November 1 (12:01 a.m.) through May 1 (11:59 p.m.)** annually (extended from April 15 in 2024). Protected Status households cannot be disconnected for nonpayment during this period.
- **Protected Categories (810-RICR-10-00-1 § 1.4):**
  - **Elderly:** Households where all adult residents are **age 62 or older** (written DPUC approval required before any shutoff; third-party notice option).
  - **Handicapped / Disabled:** Households with any resident who is handicapped/disabled (affidavit/verification; written DPUC approval required before shutoff).
  - **Seriously Ill / Medical Equipment:** Postponement of shutoff upon licensed physician certification of serious illness or life-sustaining medical equipment.
  - **Infant & Financial Hardship:** No shutoff in a home with a child **under age 2** experiencing financial hardship (if service was not previously shut off for nonpayment prior to birth).
  - **LIHEAP recipients:** Protected during the winter moratorium.
- **No standalone senior, disability, or military/veteran electric rate discount:** Rhode Island does not offer a separate utility rate discount based solely on senior age, disability, or military/veteran status; such households qualify for bill discounts via Rate A-60 income/program criteria.
- **How to enroll:** Submit age/disability affidavit, physician medical certificate, or birth/hardship certification directly to Rhode Island Energy (or CREW/BIUD) or via DPUC Consumer Section (**401-780-9700**).

### 8. Budget Billing
- Available to residential customers of RI Energy (and non-choice districts) to spread estimated annual electric bills into 12 equal monthly installments; combinable with competitive suppliers billed via Complete Billing Service. Enroll via RI Energy account portal (`https://www.rienergy.com`).

### 9. Municipal Aggregation Low-Income Provisions
- All active RI Community Electricity aggregations (e.g., Providence, South Kingstown, Portsmouth, Newport, Barrington, Central Falls, Narragansett) confirm that **Rate A-60 customers retain their full percentage discount on the entire electricity bill** (delivery + aggregation supply) and may **opt down to the lower-cost Basic tier** (16.705¢/kWh for Nov. 2026–May 2027) or opt out to LRS at any time with $0 fee.

### 10. Community Remote Net Metering (Community Solar)
- **Statutory basis:** **R.I. Gen. Laws Ch. 39-26.4** (Community Remote Net Metering). Requires participating LMI community solar projects to allocate ≥50% of credits/capacity to low- and moderate-income customers/housing.
- **Savings & credit structure:** Subscribers receive virtual net metering bill credits on their RI Energy bill (for Oct. 2026 under R.I.P.U.C. No. 2095 Addendum, A-16 credit value = **$0.27553/kWh**, A-60 = **$0.27330/kWh**, and typical C-06 fixed-LRS community host credit = **$0.25140/kWh**). Rhode Island does **not** set a statutory fixed subscriber discount percentage; individual project developers typically pass through a **10%–15% discount** on the credit value (i.e., subscriber pays 85%–90% of credit value).
- **Combinable with competitive suppliers?** **Yes** — virtual net metering credits are credited against the customer's RI Energy utility bill independently of supply provider (`UNCONFIRMED` whether any specific developer contracts restrict supplier choice).
- **How to apply:** Through individual community solar developers/programs listed via RI Office of Energy Resources (`https://energy.ri.gov/`).

---

## Sources

1. **R.I. Gen. Laws § 39-1-27.3** (Retail access, standard offer, last-resort service, Pascoag & Block Island exemptions): `https://webserver.rilegislature.gov/Statutes/TITLE39/39-1/39-1-27.3.htm`
2. **R.I. Gen. Laws Ch. 39-26.7** (§§ 39-26.7-4, 39-26.7-5, 39-26.7-6 — Nonregulated Power Producer Consumer Bill of Rights): `https://webserver.rilegislature.gov/Statutes/TITLE39/39-26.7/INDEX.htm`
3. **R.I. Gen. Laws § 39-3-1.2** (Municipal aggregation of electrical load): `https://webserver.rilegislature.gov/Statutes/TITLE39/39-3/39-3-1.2.htm`
4. **R.I. Gen. Laws § 39-2-1** (Just charges, LIHEAP enhancement charge, Arrearage Management Program): `https://webserver.rilegislature.gov/Statutes/TITLE39/39-2/39-2-1.htm`
5. **R.I. Gen. Laws § 39-1-63** (Utility termination winter moratorium Nov. 1 – May 1): `https://webserver.rilegislature.gov/Statutes/TITLE39/39-1/39-1-63.htm`
6. **R.I. Gen. Laws § 44-13-4** (4% Public Service Corporation Gross Earnings Tax on electricity): `https://webserver.rilegislature.gov/Statutes/TITLE44/44-13/44-13-4.htm`
7. **R.I. Gen. Laws § 44-18-18** (7% state sales tax) & **§ 44-18-30(21)** (sales tax exemption for electricity and gas): `https://webserver.rilegislature.gov/Statutes/TITLE44/44-18/44-18-18.htm` and `https://webserver.rilegislature.gov/Statutes/TITLE44/44-18/44-18-30.htm`
8. **815-RICR-30-05-2** (DPUC Nonregulated Power Producer Consumer Bill of Rights): `https://rules.sos.ri.gov/regulations/part/815-30-05-2`
9. **810-RICR-10-00-1** (RIPUC Rules and Regulations Governing the Termination of Residential Electric, Gas and Water Service): `https://rules.sos.ri.gov/regulations/part/810-10-00-1`
10. **RI DPUC Empower RI Portal & Live Rate Card:** `https://www.ri.gov/app/dpuc/empowerri` and `https://www.ri.gov/app/dpuc/empowerri/rate_card?rate_card%5Benergy_type%5D=Residential` (`https://www.ri.gov/robots.txt`)
11. **Empower RI Terms and Conditions v2 (Oct. 2023):** `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/2023-10/Empower%20RI%20Terms%20and%20Conditions%20v2.pdf`
12. **RIPUC Docket No. 26-27-EL** (RI Energy Winter 2026–2027 Last Resort Service Rates) & Sept. 29, 2026 Compliance Filing (R.I.P.U.C. Nos. 2095 & 2096): `https://ripuc.ri.gov/Docket-26-27-EL` and `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/2026-09/Compliance%20-%20RIPUC%20Nos.%202095%20%26%202096%20-%20PUC%209-29-26.pdf`
13. **RIPUC Last Resort Service Historical Rates Table:** `https://ripuc.ri.gov/utility-information/electric/national-grid-last-resort-service`
14. **RI Energy Summary of Retail Delivery Rates, R.I.P.U.C. No. 2095 (Effective Dec. 1, 2026):** `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-12-1_Summary_of_Rates_2095.pdf`
15. **RI Energy Summary of Last Resort Service Rates, R.I.P.U.C. No. 2096 (Effective Oct. 1, 2026):** `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/2026-10-1-Summary-of-Rates-2096.pdf`
16. **RI Energy Residential Service Rates & Tariff Provisions Portal:** `https://www.rienergy.com/site/ways-to-save/rates-and-shopping/service-rates/residential-service-rates` and `https://www.rienergy.com/site/ways-to-save/rates-and-shopping/service-rates/residential-service-rates/tariff-provisions`
17. **RI Energy Terms and Conditions for Nonregulated Power Producers (R.I.P.U.C. No. 2249):** `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/residential-rates/tariff-provisions/tariff-provisions/npptc122321.pdf`
18. **RI Energy Electric Terms and Conditions (R.I.P.U.C. No. 2300, eff. Sept. 1, 2026):** `https://www.rienergy.com/site/-/media/rie-jss-app/home/ways-to-save/rates-and-shopping/service-rates/residential-rates/tariff-provisions/tariff-provisions/Tariff-No-2300--Electric-Terms-and-ConditioSept2026.pdf`
19. **RIPUC Docket No. 25-45-GE** (RI Energy Base Distribution Rate Case, Hold Harmless Credit R.I.P.U.C. No. 2304, Heat Pump Settlement, Rate A-16 R.I.P.U.C. No. 2313, Rate A-60 R.I.P.U.C. No. 2283, AMP R.I.P.U.C. No. 2295, LIHEAP R.I.P.U.C. No. 2312, Enhanced Electric Discount Rate Tariff Advice R.I.P.U.C. No. 2315 [Nov. 13, 2026], DPUC Comments [Dec. 16, 2026]): `https://ripuc.ri.gov/Docket-25-45-GE`
20. **RIPUC Docket No. 26-28-EL** (RGGI Winter 2026–2027 Residential Bill Credits, $20.45/mo Jan–Mar 2027): `https://ripuc.ri.gov/Docket-26-28-EL` and `https://ripuc.ri.gov/sites/g/files/xkgbur841/files/2026-08/Docket%2026-28-EL%20-%202026%20RGGI%20Tariff%20Advice%20-%2008-13-2026.pdf`
21. **RIPUC Docket No. 26-48-EL** (Clear River Electric & Water District Annual Reconciliation): `https://ripuc.ri.gov/Docket-26-48-EL`
22. **RIPUC Docket No. 26-50-EL** (Block Island Utility District General Rate Filing): `https://ripuc.ri.gov/Docket-26-50-EL`
23. **Providence Community Electricity (Official Municipal Aggregation Portal):** `https://electricity.providenceri.gov/`
24. **RI Department of Human Services (DHS) — LIHEAP:** `https://dhs.ri.gov/programs-and-services/energy-assistance-programs/low-income-home-energy-assistance-program-liheap`
25. **U.S. EIA — Electric Power Monthly (Tables 5.6.A & 5.6.B, Oct. 2026 data):** `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
26. **U.S. EIA — 2024 Average Monthly Bill – Residential (Table 5.a, Form EIA-861):** `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf`

---

## UNCONFIRMED

- **Exact final RIPUC Order approving Jan. 8, 2027 effective date for Enhanced Electric Discount Rate (R.I.P.U.C. No. 2315):** DPUC filed Dec. 16, 2026 confirming no modifications and Jan. 8, 2027 as the most likely go-live date, but final formal RIPUC written order/go-live confirmation had not yet been posted as of 2026-12-24.
- **Post-2020 official RI state agency (DPUC / Attorney General) residential competitive-supplier overpayment report:** No standalone post-2020 annual state agency report quantifying RI residential switcher net losses/savings was found (the last primary state figure located is the 2019 PUC/Lt. Gov./DPUC figure of ~$28M over 5 years).
- **Upcoming Summer 2027 (Apr. 1 – Sep. 30, 2027) RI Energy LRS rate:** Not yet filed or approved as of 2026-12-24.
- **Final approved Jan. 1, 2027 tariffs for Clear River Electric & Water District (Docket No. 26-48-EL) and Block Island Utility District (Docket Nos. 26-50-EL / 26-56-EL):** Proposed rates were filed in Nov. 2026, but final written RIPUC orders were not confirmed as of 2026-12-24.
- **Voluntary customer-requested supplier switch-block / account freeze at RI Energy:** Not referenced in R.I.P.U.C. No. 2249 or R.I.P.U.C. No. 2300; unconfirmed whether RI Energy offers an informal switch-block upon customer call.
- **Exact FFY 2027 RI DHS LIHEAP dollar grant matrix & 2026–2027 Good Neighbor Energy Fund maximum per-household grant:** FFY 2027 income limits (≤60% SMI) were verified, but exact primary/crisis dollar grant tables for FFY 2027 were not found in a published primary DHS/United Way PDF as of 2026-12-24.
- **Full-year 2025 EIA Form 861 Table 5.a average monthly kWh usage for RI:** `table_5a.pdf` on `eia.gov` currently reflects 2024 annual data (567 kWh/mo); 2025 annual Form 861 Table 5.a was not yet published.
- **Complete statewide list of all municipalities exploring vs. actively operating Community Electricity Aggregation & exact supplier-contract compatibility for individual Community Remote Net Metering projects:** No centralized RI state directory exists; individual municipal websites and RIPUC dockets must be checked per town.
