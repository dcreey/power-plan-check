# Hawaii (HI) — Residential Electricity Market, Rates & Assistance Research

*Research Date: December 23, 2026*  
*Target Project: Power Plan Check (`https://power-plans.usefulailab.org` — Node 22 `fetch` + `pdftotext`, free public primary sources, respecting `robots.txt`)*

---

## 1. Retail Electricity Choice Status

* **Residential Retail Choice Status:** **None.** Hawaii residential households **cannot** choose an independent retail electricity supplier. Every island operates as a single vertically integrated, rate-regulated electric utility service territory.
* **Isolated Island Grids:** Hawaii consists of **six physically isolated island electric grids** (Oʻahu, Hawaiʻi Island, Maui, Lānaʻi, Molokaʻi, and Kauaʻi) with **no interstate transmission connections** and no inter-island electrical tie cables. As a result, Hawaii has no FERC-regulated wholesale RTO/ISO market, and retail electricity rates reflect island-specific generation mixes (still heavily exposed to imported petroleum fuel oil and diesel, alongside growing utility-scale and rooftop solar/storage).
* **Statutory & Regulatory Authority:**
  * **Hawaiʻi Public Utilities Commission (HPUC):** Regulated under **Hawaiʻi Revised Statutes (HRS) Chapter 269** (`HRS § 269-1` defining public utilities; `HRS § 269-6` granting general supervision over all public utilities; `HRS § 269-16` governing rate regulation). Both the investor-owned utilities (Hawaiian Electric Companies) and the state's sole electric cooperative (Kauaʻi Island Utility Cooperative) are rate-regulated by the HPUC.
  * **Narrow Non-Residential Renewable Wheeling Exception (`HRS § 269-46.4`):** Hawaii law authorizes the HPUC to establish policies and procedures strictly limited to the **wheeling of renewable electricity** for eligible projects with generating capacity of **not less than 100 kW-ac and not more than 2 MW-ac**, and expressly **exempts member-owned cooperative electric utilities** (KIUC). This statutory wheeling authorization does **not** create residential retail electricity supplier choice.
  * **Municipal / Community Aggregation:** **None.** Hawaii has no statutory retail choice or Community Choice Aggregation (CCA) framework.

---

## 2. Non-Choice Market: Main Utilities & Bill-Lowering Options

### Main Utilities in Hawaii (Verified Count: 3 IOUs, 1 Co-op, 0 Municipals)

Per the U.S. Energy Information Administration (*Electric Sales, Revenue, and Average Price*, 2024 annual tables — **Table 6** Residential Sector and **Table 10** All Sectors, the latest annual edition released October 7, 2025), Hawaii has **exactly four retail electric utilities** statewide (plus behind-the-meter third-party solar providers such as Sunrun, Tesla, SunPower, Sunnova, and Spruce Finance):

| Utility | Island(s) Served | Ownership | 2024 Residential Customers | Share of HI Residential | 2024 Total Customers (All Sectors) | 2024 Residential Avg. Price (¢/kWh) |
|---|---|---|---:|---:|---:|---:|
| **Hawaiian Electric Co., Inc. (HECO)** | Oʻahu | Investor-Owned (HEI) | 276,206 | 61.9% | 309,839 | 42.87¢ |
| **Hawaiʻi Electric Light Co., Inc. (HELCO)** | Hawaiʻi Island | Investor-Owned (HEI) | 78,386 | 17.6% | 89,923 | 48.31¢ |
| **Maui Electric Co., Ltd. (MECO)** | Maui, Lānaʻi, Molokaʻi | Investor-Owned (HEI) | 61,811 | 13.8% | 71,906 | 43.96¢ |
| *Subtotal: Hawaiian Electric Industries (HEI) IOUs* | *5 islands* | *3 IOUs* | *416,403* | *93.3%* | *471,668* | *—* |
| **Kauaʻi Island Utility Cooperative (KIUC)** | Kauaʻi | Electric Cooperative | 30,109 | 6.7% | 35,316 | 41.29¢ |
| **Municipal Electric Utilities** | — | Municipal | **0** | **0.0%** | **0** | — |
| **Hawaii Utility Total** | **6 island grids** | **3 IOUs + 1 Co-op** | **446,512** | **100.0%** | **506,984** | **42.86¢** |

*(Note: Combined HEI utilities serve **93.3%** of Hawaii residential customers and **94.6%** of utility electricity MWh sales across all sectors [8,218,910 MWh of 8,691,377 MWh].)*

### Options a Household Still Has to Lower Its Bill

1. **Time-of-Use (TOU) & EV Rate Plans — CRITICAL 2026 ENROLLMENT STATUS:**
   * **Hawaiian Electric `Schedule ARD TOU R` ("Shift and Save"):** Uses a 1:2:3 daily TOU structure built around Hawaii's solar duck curve — **Daytime super off-peak (9:00 a.m.–5:00 p.m.)**, **Overnight off-peak (9:00 p.m.–9:00 a.m.)**, and **Evening Peak (5:00 p.m.–9:00 p.m.)** (Docket No. 2019-0323).
     * **CLOSED to New Customers:** Following its one-year pilot (Feb 1, 2024 – Jan 31, 2025), Hawaiian Electric **closed `Schedule ARD TOU-R` to new enrollments effective February 1, 2025**. Existing enrollees may remain on the rate or permanently opt out.
     * **Legacy TOU & EV Rates Also Closed:** Hawaiian Electric's official rate index (`https://www.hawaiianelectric.com/billing-and-payment/rates-and-regulations/hawaiian-electric-rates`) confirms that **all legacy residential TOU and EV schedules — `Schedule TOU-R`, `Schedule TOU-RI`, `Residential TOU EV`, and `Schedule ARD TOU-R` — are closed to new customers** as of December 2026. Consequently, new residential customers on HECO/HELCO/MECO default to standard tiered `Schedule R` with no currently open optional residential TOU or EV tariff (`UNCONFIRMED` when or if the HPUC will reopen `ARD TOU-R` for broad enrollment).
     * Primary sources: [Hawaiian Electric Rates Portal](https://www.hawaiianelectric.com/billing-and-payment/rates-and-regulations/hawaiian-electric-rates), [Schedule ARD TOU-R Tariff PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_ard_tou_r.pdf).
   * **KIUC `Schedule TOU-S` & EV Rebate:** KIUC's Tariff No. 1 contains `Schedule TOU-S` (Time-of-Use Solar Rate Pilot Program, eff. Sept 24, 2015: 75% of Schedule D rate from 9:00 a.m.–3:00 p.m.), which was a closed one-year pilot limited to ~300 KIUC-selected smart-meter customers — not an open standard residential TOU schedule. KIUC has no open residential EV time-of-use rate, but offers a **Residential Level II EV Charger Rebate of up to $500** for new installations or retrofits (requires ≥300 kWh/mo KIUC usage over the prior 12 months and County permit).
     * Primary sources: [KIUC Schedule TOU-S PDF](https://kiuc.coop/sites/default/files/2025-03/tariff1-tou-s.pdf), [KIUC EV Resources](https://kiuc.coop/ev), [KIUC Residential EV Rebate Form PDF](https://kiuc.coop/sites/default/files/2025-03/residential-ev-charger-rebate-application.pdf).

2. **Budget Billing / Levelized Payment Plans:**
   * **Neither Hawaiian Electric nor KIUC offers a traditional 12-month Budget Billing / Equal Payment Plan** that averages annual electric bills into fixed monthly payments.
   * **Available alternatives:** Hawaiian Electric offers **4- or 6-month interest-free installment payment arrangements** (late fees waived) and **15-day payment extensions** on past-due balances ([Hawaiian Electric Payment Arrangement Options](https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/payment-arrangement-options)). KIUC offers a **Payment Arrangement Program** and a **7-day 600-watt residential service limiter** prior to disconnection ([KIUC Billing & Collections](https://kiuc.coop/billing-collections), [KIUC Payment Assistance](https://kiuc.coop/payment-assistance)).

3. **Low-Income & Medical Bill Discounts:**
   * No universal low-income percentage discount or PIPP tariff currently exists in Hawaii. Households can lower bills via **H-HEAP (HI LIHEAP)** + Hawaiian Electric's automatic **12-month Schedule R Tier Waiver**, Hawaiian Electric's **Special Medical Needs Program ($0.04/kWh off first 500 kWh/mo; currently waitlisted)**, and KIUC Charitable Foundation credits. *(Full details in Section 4.)*

4. **Shared Solar / Community-Based Renewable Energy (CBRE):**
   * **Hawaiian Electric Shared Solar (CBRE Phase 2, Rule 29):** Open to ~250 MW statewide across Oʻahu, Maui, Hawaiʻi Island, Molokaʻi, and Lānaʻi, **plus uncapped capacity for dedicated Low- and Moderate-Income (LMI) projects** (Docket No. 2015-0389; Rule 29). Renters, condo residents, and homeowners without rooftop solar subscribe to a share of an island facility and receive monthly kWh bill credits.
     * **Active & Developing Projects:** **Palailai Solar 1** (3 MW, Kapolei, Oʻahu) entered commercial operation October 1, 2023 and enrolls Oʻahu residential subscribers via `https://communityenergyhawaii.com`. Seven dedicated LMI CBRE projects across Oʻahu, Maui, and Hawaiʻi Island, two community-owned solar+battery projects by Hoʻāhu Energy Cooperative on Molokaʻi, and Lānaʻi Solar have been selected under Phase 2 RFPs.
     * **Credit Rates:** Rule 29 sets a standard Phase 2 small-project Energy Credit Rate of **15.00 ¢/kWh** on Oʻahu (`Schedule R`, `TOU-R`, `ARD TOU-R`), while competitively procured RFP projects use contract-specific credit rates; net household savings depend on the third-party Subscriber Organization's subscription fee.
     * Primary sources: [Hawaiian Electric Shared Solar](https://www.hawaiianelectric.com/products-and-services/customer-renewable-programs/shared-solar), [HECO Rule 29 PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rules/29.pdf).
   * **KIUC Shared Solar (`Schedule CBRE`):** KIUC maintains Tariff No. 1 `Schedule CBRE` ([KIUC Schedule CBRE PDF](https://kiuc.coop/sites/default/files/2025-03/44-schedule-cbre-sheets-141-147.pdf)), though current open residential project subscription availability on Kauaʻi is `UNCONFIRMED`.

5. **Green Energy Money $aver (GEM$) On-Bill Financing & State Solar+Storage Subsidies:**
   * Administered by the **Hawaiʻi Green Infrastructure Authority (HGIA)** for **Hawaiian Electric (HECO, MECO, HELCO) residential customers only** (not KIUC). Provides **on-bill financing at a fixed 5.5% APR for up to 25 years** with no traditional credit score check (repayment obligation attaches to the electric meter, enabling **both homeowners and renters with landlord consent** to participate) for rooftop solar + battery storage, solar thermal/PV water heaters, and heat pump water heaters, subject to a **mandatory ≥5%–15% estimated net bill savings threshold**.
   * **New October 21, 2026 State Subsidies:** Under the GEM$ Clean Energy Loan Program (CELP), eligible owner-occupant households installing new solar + storage qualify for **$10,000** (<80% HHFDC AMI) or **$5,000** (80% to <140% HHFDC AMI) state-funded subsidies.
   * Primary sources: [HGIA GEM$ Programs](https://gems.hawaii.gov/green-energy-money-saver-programs/), [Homeowner-Owned Solar](https://gems.hawaii.gov/homeowner-owned-solar-applications/), [Landlord/Tenant GEM$](https://gems.hawaii.gov/landlord-tenant-applications/).

6. **Energy Efficiency Rebates & Cooperative Patronage Credits:**
   * **Hawaii Energy (Oʻahu, Maui County, Hawaiʻi Island — funded by Public Benefits Fee):** Rebates on solar water heating, heat pump water heaters, efficient AC/appliances, Rid-A-Fridge, plus free/subsidized low-income programs ([Hawaii Energy Rebates](https://hawaiienergy.com/for-homes/rebates/)).
   * **KIUC Energy Efficiency Rebates (Kauaʻi):** **$1,500 rebate** (or 0% interest loan via Gather FCU) for solar water heater replacement, **$500 rebate** for Energy Star heat pump water heater, and **$50 rebate** for water heater timer ([KIUC Solar Water Heating Programs](https://kiuc.coop/solar-water-heating-programs)).
   * **KIUC Patronage Capital Credits:** As a member-owned nonprofit cooperative, KIUC allocates annual operating margins to members and retires excess patronage capital — **over $39 million retired since 2003**, typically applied directly as electricity bill credits ([KIUC Patronage Capital](https://kiuc.coop/patronage-capital)).
   * **Hawaiian Electric Smart Renewable Energy / BYOD+:** Rooftop PV + battery export/non-export and Bring Your Own Device Plus programs ([Hawaiian Electric](https://www.hawaiianelectric.com)).

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. Hawaiian Electric Residential Bill Structure — Effective December 1, 2026

Source: **Hawaiian Electric Companies Monthly Effective Rate Summary, Effective December 1, 2026** (filed November 30, 2026; supersedes November 1, 2026): [`efs_2026_12.pdf`](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/effective_rate_summary/2026/efs_2026_12.pdf).

> **How Hawaiian Electric Computes Effective Rates (Exact Formula Verified to 6 Decimal Places):**
> * The **Revenue Balancing Account (RBA) Rate Adjustment** (a decoupling/Performance-Based Regulation percentage surcharge updated each June 1) multiplies **all** base charges, fixed customer charges, minimum charges, Green Infrastructure Fee, and non-ECRC volumetric riders (PPAC, REIP, PBF, DSM, DRAC, SolarSaver).
> * The **RBA percentage does NOT apply** to the **Energy Cost Recovery Clause (ECRC)** (or the ECRC embedded in `ARD TOU R`) or to the RBA itself.
> * Formula for `Schedule R` effective volumetric rate in tier $t$:
>   $$\text{Effective Rate}_t = (\text{Base Energy}_t + \text{PPAC} + \text{REIP} + \text{PBF} + \text{DSM} + \text{DRAC} + \text{SolarSaver}) \times (1 + \text{RBA\%}) + \text{ECRC}$$
>   *Verification on HECO Oʻahu Tier 1 (Dec 2026):* $(\$0.106812 + \$0.023160 + \$0.000168 + \$0.001776 + \$0.007041 - \$0.000138) \times 1.2089 + \$0.323070 = \$0.138819 \times 1.2089 + \$0.323070 = \$0.167818 + \$0.323070 = \mathbf{\$0.490888/\text{kWh}}$ (exact match to published PDF).

#### Table 3.1: Hawaiian Electric `Schedule R` (Standard Residential) — Effective December 1, 2026

| Component | HECO (Oʻahu) Base / **Eff.** | HELCO (Hawaiʻi Island) Base / **Eff.** | MECO — Maui Base / **Eff.** | MECO — Lānaʻi Base / **Eff.** | MECO — Molokaʻi Base / **Eff.** |
|---|---|---|---|---|---|
| *Base Rates Effective Date* | *Jan 1, 2019* | *Nov 1, 2020* | *Sep 1, 2019* | *Sep 1, 2019* | *Sep 1, 2019* |
| **Customer Charge (1-phase, /mo)** | $11.50 / **$13.90** | $11.50 / **$13.14** | $11.50 / **$13.54** | $11.50 / **$13.54** | $11.50 / **$13.54** |
| **Customer Charge (3-phase, /mo)** | $20.50 / **$24.78** | $16.00 / **$18.28** | $16.00 / **$18.84** | $16.00 / **$18.84** | $16.00 / **$18.84** |
| **Green Infrastructure Fee (GIF, /mo)** | $1.16 / **$1.40** | $1.16 / **$1.33** | $1.16 / **$1.37** | $1.16 / **$1.37** | $1.16 / **$1.37** |
| **Minimum Monthly Charge (1-ph / 3-ph)** | $25.00 / **$30.22** ($35.66 3-ph) | $25.00 / **$28.56** ($33.70 3-ph) | $25.00 / **$29.44** ($34.74 3-ph) | $25.00 / **$29.44** ($34.74 3-ph) | $25.00 / **$29.44** ($34.74 3-ph) |
| **Tier 1 Energy Charge ($/kWh)** | First 350 kWh: $0.106812 / **$0.490888** | First 300 kWh: $0.134059 / **$0.450510** | First 350 kWh: $0.121240 / **$0.473536** | First 250 kWh: $0.123123 / **$0.656494** | First 250 kWh: $0.140459 / **$0.586200** |
| **Tier 2 Energy Charge ($/kWh)** | Next 850 (351–1,200): $0.118347 / **$0.504833** | Next 700 (301–1,000): $0.167577 / **$0.488804** | Next 850 (351–1,200): $0.143840 / **$0.500152** | Next 500 (251–750): $0.148123 / **$0.685936** | Next 500 (251–750): $0.166959 / **$0.617409** |
| **Tier 3 Energy Charge ($/kWh)** | Over 1,200 kWh: $0.137121 / **$0.527529** | Over 1,000 kWh: $0.178569 / **$0.501362** | Over 1,200 kWh: $0.150240 / **$0.507689** | Over 750 kWh: $0.155123 / **$0.694180** | Over 750 kWh: $0.178459 / **$0.630953** |

*Illustrative 500 kWh/month Schedule R bill (1-phase, December 2026):*
* **Oʻahu (HECO):** `$13.90` customer + `$1.40` GIF + `350 × $0.490888 ($171.81)` + `150 × $0.504833 ($75.72)` = **`$262.83/mo`** (**52.57 ¢/kWh** all-in).
* **Hawaiʻi Island (HELCO):** `$13.14` + `$1.33` + `300 × $0.450510 ($135.15)` + `200 × $0.488804 ($97.76)` = **`$247.38/mo`** (**49.48 ¢/kWh** all-in).
* **Maui (MECO):** `$13.54` + `$1.37` + `350 × $0.473536 ($165.74)` + `150 × $0.500152 ($75.02)` = **`$255.67/mo`** (**51.13 ¢/kWh** all-in).

#### Table 3.2: Hawaiian Electric Major Riders & Surcharges (`Schedule R`) — Effective December 1, 2026

| Rider / Adjustment | Update Cadence & Effective Date | HECO (Oʻahu) | HELCO (Hawaiʻi Island) | MECO (Maui) | MECO (Lānaʻi) | MECO (Molokaʻi) | What It Recovers |
|---|---|---:|---:|---:|---:|---:|---|
| **Energy Cost Recovery Clause (ECRC)** | Monthly (12/01/2026–12/31/2026) | **$0.323070/kWh** | **$0.252470/kWh** | **$0.304920/kWh** | **$0.509400/kWh** | **$0.418690/kWh** | Utility fuel oil/diesel & IPP energy costs (largest share of HI bills — ~55%–78% of Schedule R volumetric rate) |
| **Purchased Power Adjustment Clause (PPAC)** | Monthly (12/01/2026–12/31/2026) | **$0.023160/kWh** | **$0.037451/kWh** | **$0.014379/kWh** | $0.000000/kWh | $0.000000/kWh | Non-energy purchased power capacity & O&M costs from IPPs |
| **RBA Rate Adjustment (Decoupling / PBR)** | Annual June 1 (eff. 06/01/2026) | **+20.89%** | **+14.25%** | **+17.77%** | **+17.77%** | **+17.77%** | Target-vs-actual revenue decoupling, RAM, Annual Revenue Adjustment (ARA), Performance Incentive Mechanisms (PIMs), Major Project Interim Recovery (MPIR) / Exceptional Project Recovery Mechanism (EPRM), Shared Savings, & approved pilot costs ([HECO RBA Tariff PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_rba.pdf)) |
| **Public Benefits Fund (PBF) Surcharge** | Annual July 1 (eff. 07/01/2026) | **$0.001776/kWh** | **$0.001776/kWh** | **$0.001776/kWh** | **$0.001776/kWh** | **$0.001776/kWh** | Funds Hawaii Energy conservation & efficiency programs |
| **Renewable Energy Infrastructure (REIP)** | Periodic (eff. 08/01/2026 Oʻahu; 08/17/2017 MECO) | **$0.000168/kWh** | N/A | $0.000000/kWh | $0.000000/kWh | $0.000000/kWh | Grid infrastructure for renewable integration |
| **Green Infrastructure Fee (GIF)** | Periodic (base $1.16/mo × RBA) | **$1.40/mo** eff. | **$1.33/mo** eff. | **$1.37/mo** eff. | **$1.37/mo** eff. | **$1.37/mo** eff. | Funds HGIA GEM$ clean energy financing program |
| **IRP — DSM Cost Recovery** | Semi-annual/Periodic (eff. 11/01/2026) | **$0.007041/kWh** | **$0.000053/kWh** | **$0.005779/kWh** | $0.000000/kWh | $0.000000/kWh | Demand-Side Management program cost recovery |
| **IRP — DRAC Cost Recovery** | Periodic (eff. 11/01/2026) | **($0.000138)/kWh** | N/A | $0.000000/kWh | $0.000000/kWh | $0.000000/kWh | Demand Response Adjustment Clause |
| **IRP — SolarSaver Adjustment** | Periodic | $0.000000/kWh | $0.000000/kWh | $0.000000/kWh | $0.000000/kWh | $0.000000/kWh | Legacy SolarSaver program adjustment |

#### Table 3.3: Hawaiian Electric `Schedule ARD TOU R` ("Shift and Save" — Grandfathered / Closed to New Enrollees) — Effective December 1, 2026

*(Base rates effective January 1, 2025; effective rates below include December 2026 ECRC, PPAC, RBA, PBF, DSM, DRAC, REIP.)*

| Component | HECO (Oʻahu) Eff. | HELCO (Hawaiʻi Island) Eff. | MECO (Maui) Eff. | MECO (Lānaʻi) Eff. | MECO (Molokaʻi) Eff. |
|---|---:|---:|---:|---:|---:|
| **Customer Charge (base $6.94/mo)** | **$8.39/mo** | **$7.93/mo** | **$8.17/mo** | **$8.17/mo** | **$8.17/mo** |
| **Grid Access Charge (base $9.38/mo)** | **$11.34/mo** | **$10.72/mo** | **$11.05/mo** | **$11.05/mo** | **$11.05/mo** |
| **Green Infrastructure Fee (base $1.16/mo)** | **$1.40/mo** | **$1.33/mo** | **$1.37/mo** | **$1.37/mo** | **$1.37/mo** |
| **Daytime (9:00 a.m.–5:00 p.m.)** | **$0.252205/kWh** | **$0.255489/kWh** | **$0.259803/kWh** | **$0.348661/kWh** | **$0.317213/kWh** |
| **Overnight (9:00 p.m.–9:00 a.m.)** | **$0.500350/kWh** | **$0.516460/kWh** | **$0.519400/kWh** | **$0.695231/kWh** | **$0.632334/kWh** |
| **Evening Peak (5:00 p.m.–9:00 p.m.)** | **$0.748495/kWh** | **$0.777431/kWh** | **$0.778998/kWh** | **$1.041800/kWh** | **$0.947455/kWh** |

---

### B. Kauaʻi Island Utility Cooperative (KIUC) `Schedule D` — Effective December 1, 2026

Sources: [KIUC Tariff No. 1 Schedule D PDF](https://kiuc.coop/sites/default/files/2026-03/schedule-d.pdf) (Base rates effective May 9, 2025 per D&O 41688; ERAC sheet effective March 6, 2026 per D&O 41688 & 42373) and [KIUC 2026 Rate Data Excel Workbook](https://kiuc.coop/sites/default/files/2026-11/rate-data-sheets-2026-11_2.xlsx) (Tab `12-2026`, File No. `2026-12`, effective December 1, 2026):

| Component (`Schedule D` — Residential Service) | Base Rate | Effective Dec 1, 2026 | Notes |
|---|---:|---:|---|
| **Customer Charge** | $11.42/mo | **$11.42/mo** | Fixed monthly charge |
| **Minimum Monthly Charge** | $13.50/mo | **$13.50/mo** | Applies if total bill < $13.50 |
| **Base Non-Fuel Energy Charge** | $0.20704/kWh | *(included below)* | Non-fuel & non-purchased-power cost (flat, no tiers) |
| **Base Fuel & Purchased Power Energy Charge** | $0.20188/kWh | *(included below)* | Base energy rate total = **$0.40892/kWh** |
| **Energy Rate Adjustment Clause (ERAC)** | Monthly | **+$0.034889/kWh** | Dec 2026 factor (was +$0.049828/kWh in Nov 2026) |
| **Resource Cost Adjustment Surcharge (RCAS)** | Periodic | **$0.000000/kWh** | Schedule D RCAS is $0.000/kWh (commercial is $0.002197/kWh) |
| **Total Effective Energy Charge (All kWh)** | $0.40892/kWh | **$0.44381/kWh** | Flat rate (no block tiers; no RBA multiplier; no GIF) |

*Illustrative 500 kWh/month KIUC `Schedule D` bill (December 2026):* `$11.42 + 500 × $0.44381 ($221.91)` = **`$233.33/mo`** (**46.67 ¢/kWh** all-in).

---

### C. State & Local Taxes on Residential Electricity

* **No Retail Sales Tax or Separate GET Line Item on Bills:** Hawaii has no retail sales tax, and electric utilities do **not** add the General Excise Tax (GET) or county GET surcharge as a separate line item on residential electricity bills.
* **Embedded Gross-Receipts Revenue Taxes (~8.885% Standard Composite):** Instead, Hawaii levies three statutory revenue taxes/fees directly on utility gross receipts, which are **embedded inside base tariff rates and adjustable riders** (explicitly confirmed in [HECO ECRC Tariff PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_ecrc.pdf): *"Revenue taxes shall be calculated using current rates of the Franchise Tax, Public Service Company tax, and Public Utility Commission Fee"*):
  1. **Public Service Company (PSC) Tax (`HRS § 239-5`):** **5.885% baseline** (graduated up to **8.2%** based on net-to-gross income ratio) on utility gross income, levied **in lieu of** state General Excise Tax (`HRS Ch. 237`) and county real property taxes on utility property.
  2. **County Public Utility Franchise Tax (`HRS § 240-1`):** **2.5%** of gross receipts from electric power furnished to consumers, remitted to the county.
  3. **Public Utilities Commission (PUC) Fee (`HRS § 269-30`):** **0.5%** (0.25% semi-annually in July and December) of gross income.
  * *Combined standard statutory revenue-tax factor:* **5.885% + 2.5% + 0.5% = 8.885%** (embedded in rates, so Power Plan Check should **not** add an extra retail tax multiplier on top of Hawaii published effective rates).

---

### D. EIA Residential Benchmarks (Highest Prices in the U.S.)

| Metric | Hawaii (HI) | U.S. Average | Primary Source |
|---|---:|---:|---|
| **Avg. Residential Price — Oct 2026 YTD** *(prelim.)* | **46.97 ¢/kWh** | 18.22 ¢/kWh | [EIA Electric Power Monthly Table 5.6.B](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b) |
| **Avg. Residential Price — Oct 2025 YTD** *(final)* | **40.29 ¢/kWh** | 17.21 ¢/kWh | [EIA Electric Power Monthly Table 5.6.B](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b) |
| **Avg. Residential Price — Oct 2026 (Single Month)** | **49.68 ¢/kWh** | 18.64 ¢/kWh | [EIA Electric Power Monthly Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) |
| **Avg. Residential Price — Oct 2025 (Single Month)** | **39.74 ¢/kWh** | 17.95 ¢/kWh | [EIA Electric Power Monthly Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) |
| **2024 Annual Avg. Residential Usage** *(latest Table 5A; discontinued after 2024)* | **495 kWh/mo** | 863 kWh/mo | [EIA Sales, Revenue & Avg. Price Table 5A PDF](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf) |
| **2024 Annual Avg. Residential Price** | **42.86 ¢/kWh** | 16.48 ¢/kWh | [EIA Table 5A PDF](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf) |
| **2024 Annual Avg. Monthly Residential Bill** | **$212.12/mo** | $142.26/mo | [EIA Table 5A PDF](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf) |

*(Note: Hawaii households use ~43% less grid electricity per month than the U.S. average due to mild year-round climate, solar water heating, and high rooftop PV adoption, yet still pay ~$70/month more than the national average because per-kWh rates are ~2.5× the U.S. average.)*

---

### E. Free Machine-Readable Sources & Scraping Feasibility

| Source | Format & URL Pattern | Update Cadence | `robots.txt` & Parseability Assessment |
|---|---|---|---|
| **Hawaiian Electric Monthly Effective Rate Summaries** (covers HECO, HELCO, MECO Maui/Lānaʻi/Molokaʻi — 93.3% of HI homes) | **Native-text PDF** at predictable URL: `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/effective_rate_summary/YYYY/efs_YYYY_MM.pdf` (index: `/billing-and-payment/rates-and-regulations/effective-rate-summary`) | **Monthly** (filed ~1st of each month) | **EXCELLENT.** `hawaiianelectric.com/robots.txt` only disallows 3 recipe query strings (`cuisine`, `term`, `meal-type`); all rate pages/PDFs are allowed. Verified clean text extraction with `pdftotext -layout` — all 5 island divisions + all riders in one 18-page PDF! |
| **KIUC Monthly Rate Data Workbooks** (covers Kauaʻi — remaining 6.7% of HI homes) | **Native Excel (`.xlsx`)** linked from `https://kiuc.coop/rates` (e.g., `https://kiuc.coop/sites/default/files/2026-11/rate-data-sheets-2026-11_2.xlsx`, containing one sheet per month `MM-YYYY`) + Tariff PDFs at `https://kiuc.coop/tariffs` | **Monthly** | **EXCELLENT.** `kiuc.coop/robots.txt` is standard Drupal (`Disallow: /admin/`, `/user/`, etc.) — `/rates`, `/tariffs`, and `/sites/default/files/` are fully allowed. Excel `.xlsx` parses cleanly in Node 22 with zero PDF ambiguity! *(Caveat: KIUC's standalone RCAS tariff PDF `39-schedule-rcas_2025-revised-2-1-26_0.pdf` is a scanned image unreadable by `pdftotext`, but the monthly `.xlsx` workbook includes RCAS values as numeric cells.)* |
| **HPUC Website & CDMS** | `https://puc.hawaii.gov` & Salesforce CDMS (`hpuc.my.site.com`) | Ongoing dockets | `puc.hawaii.gov/robots.txt` permits crawling with `Crawl-delay: 10`. Best used for policy/docket monitoring rather than routine monthly rate ingestion. |
| **EIA API v2 & EPM Tables** | JSON API (`api.eia.gov/v2/electricity/retail-sales/data/`) & HTML/XLS EPM tables | Monthly | Free public government data; ideal for statewide benchmark tracking. |
| **OpenEI URDB** | REST JSON API (`api.openei.org/utility_rates`) | Irregular | **NOT RECOMMENDED as primary source for HI.** Live API check for `Hawaiian Electric Co Inc` (`eiaid: 19547`) returned severely stale/historical records (e.g., 2014 start dates) and fails to capture monthly ECRC/ERAC/PPAC swings. |

---

## 4. Discounts, Bill Credits & Financial Assistance Programs

> **Retail Supplier Contract Combinability (All Programs Below):** **Not applicable (N/A)** — Hawaii has no residential retail electricity supplier choice, so all households take bundled utility service from HECO, HELCO, MECO, or KIUC. Where cross-program restrictions exist (e.g., TOU vs. Special Medical Needs), they are noted below.

### 1. Hawaiʻi Home Energy Assistance Program (H-HEAP — Federal LIHEAP)
* **Who qualifies:**
  * **Income limit:** Gross household income at or below **60% of Hawaii State Median Income (SMI)** for households of 1–10 members (for a family of 4, ~$80,656–$83,077/year depending on federal fiscal year table — exact FY 2026 DHS dollar table is not printed inside the DHS application packet PDF and is marked `UNCONFIRMED` pending county CAA table), or **150% of the Hawaii Federal Poverty Level (FPL)** for households of 11+ members. *(Note: Under federal HHS Poverty Guidelines, Hawaii has a ~15% higher FPL than the 48 contiguous states.)*
  * **Categorical eligibility:** Automatic income qualification if a household member receives **SNAP**, **TANF**, or **SSI**.
  * Must have an active residential electric (HECO, HELCO, MECO, KIUC) or gas (Hawaii Gas) account (or pay utilities separately).
* **How much it saves (FY 2026, per HHS LIHEAP Clearinghouse updated Apr 20, 2026):**
  * **Energy Credit (EC — non-crisis heating/cooling):** One-time direct utility payment of **$375 minimum to $1,400 maximum** (applications accepted strictly **June 1–June 30** annually).
  * **Energy Crisis Intervention (ECI — disconnect notice or shutoff):** One-time direct utility payment up to **$700 maximum** (accepted **year-round**, subject to strict monthly funding caps; some state guidance references up to $750 depending on appropriations).
  * *Limit:* Households may receive **only one** H-HEAP payment (EC or ECI) per program year (October 1 – September 30).
* **Supplier contract combinability:** N/A (no retail choice). Automatically triggers Hawaiian Electric's **12-month Schedule R Tier Waiver** and qualifies households for Hawaii Energy's **Energy Smart 4 Homes** and **CBRE LMI** eligibility.
* **How to apply:** **Do NOT mail to DHS** — apply exclusively through the island's Community Action Agency (Oʻahu: **HCAP**, `https://www.hcapweb.org`; Maui County: **MEO**, `https://www.meoinc.org`; Hawaiʻi Island: **HCEOC**, `https://www.hceoc.net`; Kauaʻi: **KEO**, 808-245-4077 x242). Official state portal & packet: [HI DHS H-HEAP](https://humanservices.hawaii.gov/bessd/liheap/), [2026 H-HEAP Application Packet PDF](https://humanservices.hawaii.gov/bessd/files/2026/06/2026-Application-Packet.pdf), [HHS LIHEAP Hawaii Profile](https://liheapch.acf.hhs.gov/profiles/Hawaii.htm).

### 2. Hawaiian Electric Schedule R Tier Waiver Provision
* **Who qualifies:** Any HECO, HELCO, or MECO residential customer (`Schedule R`, or grandfathered `ARD TOU R`) who receives an **H-HEAP (LIHEAP)** bill credit (automatically enrolled for 12 months).
* **How much it saves:** Waives upper-tier Non-Fuel Energy Charges so **all monthly kWh are billed at Tier 1** (e.g., on Oʻahu `Schedule R` base rates, saves **1.1535 ¢/kWh** on 351–1,200 kWh and **3.0309 ¢/kWh** above 1,200 kWh — or **~1.39 ¢/kWh to ~3.66 ¢/kWh effective** after the 20.89% RBA multiplier; on Hawaiʻi Island, saves **3.3518–4.4510 ¢/kWh** base + 14.25% RBA above 300 kWh).
* **Supplier contract combinability:** N/A (no retail choice). Combinable with H-HEAP and the Special Medical Needs Program (applies to usage above 500 kWh under SMNP).
* **How to apply:** Automatic upon receiving H-HEAP credit on a Hawaiian Electric account. Source: [HECO Schedule R Tariff PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_sch_r.pdf).

### 3. Low-Income Discount Rate & Percentage-of-Income Plan (PIPP) Status
* **Current Status:** **None.** As of December 2026, Hawaii has **no** permanent utility-wide percentage-off low-income electric discount rate (such as California CARE) and **no** Percentage-of-Income Payment Plan (such as Ohio PIPP Plus).
* **Active Regulatory Proceedings:** The HPUC opened **Docket No. 2022-0250 (Energy Equity & Justice Proceeding)** to evaluate energy-burden affordability mechanisms, convened a **State LIHEAP Working Group** with the Division of Consumer Advocacy to propose a state-funded supplement (**HI-HEAP**), and opened **Docket No. 2025-0284** to review utility disconnection policies. Whether legislation or a PUC order has enacted a permanent state-funded bill discount for 2027 is `UNCONFIRMED`. Source: [HPUC](https://puc.hawaii.gov).

### 4. Hawaiian Electric Special Medical Needs Program (SMNP)
* **Who qualifies:** Residential customers of HECO, HELCO, or MECO (`Schedule R`) with a **Hawaiʻi-licensed physician's certification** that a full-time household resident depends on home life-support equipment (respirator, hemodialysis, nebulizer, IPPB, motorized wheelchair, etc.) or has a qualifying medical condition requiring special heating/cooling (paraplegia/quadriplegia/hemiplegia, multiple sclerosis, scleroderma, life-threatening illness, or compromised immune system). **No income test**, but program is **capped at 2,000 residential customers total** across Oʻahu, Maui County, and Hawaiʻi Island — **currently at capacity and waitlisting applicants**.
* **How much it saves:** **$0.04/kWh discount** on the Non-Fuel Energy Charge for the **first 500 kWh/month** — up to **$20.00/month** base (**~$22.85–$24.18/month** effective including RBA) plus automatic referral to Hawaii Energy.
* **Supplier contract combinability:** N/A (no retail choice). **Combinable** with H-HEAP/LIHEAP, Net Energy Metering (NEM), Customer Grid Supply (CGS), and Customer Self Supply (CSS). **Cannot** be combined with Residential TOU rates or Temporary Residential Schedule G (waitlisted or TOU customers may enroll in the **Life Support Program** for outage/billing flags).
* **How to apply:** Submit physician-signed paper form by regular mail (no electronic submission): [Hawaiian Electric Special Medical Needs](https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/special-medical-needs); [HECO Schedule R Tariff PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_sch_r.pdf) (D&O No. 38164, Docket No. 2020-0056).

### 5. Shared Solar / Community-Based Renewable Energy (CBRE) — LMI Track
* **Who qualifies (HECO Rule 29, Part III, Sec. B):** Residential customers of HECO, HELCO, or MECO who either (1) self-certify household income **at or below HUD LMI income limits** (80% county Area Median Income by household size), **or** (2) participate in any of 21+ qualifying programs including **LIHEAP/H-HEAP, SNAP, Section 8, Hawaiʻi Med-QUEST, WAP, Lifeline, NSLP/CEP, Head Start, SSI, CHIP, WIC, TANF/TAONF, Hawaii Energy A&A, Spectrum Internet Assist, or Hawaiian Telcom Internet Kokua**. Lower minimum subscription of **0.5 kW AC** (vs. 1 kW AC general).
* **How much it saves:** Subscribers receive monthly utility bill credits (e.g., **15.00 ¢/kWh** fixed for Oʻahu Phase 2 small projects under Rule 29, or RFP-contracted credit rates for dedicated LMI projects) offset against a third-party Subscriber Organization fee. While LMI shared solar projects commonly market **~10%–20%** net bill savings on subscribed solar output, **no single universal statewide guaranteed discount percentage** is codified in Rule 29 — actual net savings are set per Subscriber Organization contract (`UNCONFIRMED` as a uniform statewide guarantee).
* **Supplier contract combinability:** N/A (no retail choice).
* **How to apply:** Enroll via active Subscriber Organizations listed on Hawaiian Electric's portal: [Hawaiian Electric Shared Solar](https://www.hawaiianelectric.com/products-and-services/customer-renewable-programs/shared-solar) and [Community Energy Hawaii](https://communityenergyhawaii.com); tariff rules at [HECO Rule 29 PDF](https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rules/29.pdf).

### 6. GEM$ (Green Energy Money $aver) On-Bill Financing & State Solar+Storage Subsidies
* **Who qualifies:** **Hawaiian Electric (HECO, MECO, HELCO) customers only** (not KIUC) with **≥6 months of utility history** and total aggregated gross household income **< 140% of HHFDC Area Median Income (AMI)**. Available to both **owner-occupants** and **renters** (with landlord co-signature). No traditional credit score check (obligation attaches to the utility meter).
* **How much it saves:**
  * **Mandatory Immediate Net Bill Savings:** Projects must meet estimated post-installation bill savings of **≥5%** (0 disconnect notices), **≥10%** (1–4 disconnect notices), or **≥15%** (5+ disconnect notices) after accounting for the **5.5% fixed APR, up to 25-year** on-bill payment.
  * **New State Subsidies (effective October 21, 2026 — GEM$ Clean Energy Loan Program for owner-occupied new solar + storage):** **$10,000 subsidy** for households **< 80% HHFDC AMI**; **$5,000 subsidy** for households **80% to < 140% HHFDC AMI**.
* **Supplier contract combinability:** N/A (no retail choice).
* **How to apply:** Through an enrolled GEM$ contractor via the Hawaiʻi Green Infrastructure Authority: [HGIA GEM$ Programs](https://gems.hawaii.gov/green-energy-money-saver-programs/), [Homeowner Solar](https://gems.hawaii.gov/homeowner-owned-solar-applications/), [Landlord/Tenant](https://gems.hawaii.gov/landlord-tenant-applications/).

### 7. Hawaii Energy Low-Income Efficiency Programs (PBF-Funded — HECO/HELCO/MECO)
* **Who qualifies:** Residential customers in Oʻahu, Maui County, and Hawaiʻi Island (not Kauaʻi) enrolled in **H-HEAP** (for Energy Smart 4 Homes) or residing in eligible underserved zip codes (for Community Appliance Trade-Ups — exact income/zip list varies by campaign).
* **How much it saves:**
  * **Energy Smart 4 Homes (ES4H):** **Free** home energy assessment + direct installation of energy-saving products (LEDs, low-flow showerheads, etc.) valued at **over $340**.
  * **Community Appliance Trade-Ups:** New energy-efficient appliances (e.g., refrigerators/freezers) for **as low as $250** including delivery, installation, and old-unit haul-away.
* **Supplier contract combinability:** N/A (no retail choice).
* **How to apply:** [Hawaii Energy Accessibility & Affordability Initiatives](https://hawaiienergy.com/for-homes/accessibility-affordability-initiatives/) and [Energy Smart 4 Homes](https://hawaiienergy.com/ES4Hsignup).

### 8. KIUC Charitable Foundation Utility Assistance (Kauaʻi Only)
* **Catholic Charities Hawaiʻi Utility Assistance:**
  * **Who qualifies:** Kauaʻi KIUC residential households at or below **300% of the Federal Poverty Level (FPL)**.
  * **How much it saves:** One-time bill credit up to **$300 maximum** once every 12-month period.
  * **Supplier contract combinability:** N/A.
  * **How to apply:** Call Catholic Charities Hawaiʻi at **808-241-4673** ([KIUC Payment Assistance](https://kiuc.coop/payment-assistance)).
* **KEO Low Income Assistance Program (KIUC Charitable Foundation):**
  * **Who qualifies:** Low-income Kauaʻi families/individuals (exact income threshold and max dollar credit `UNCONFIRMED` on KIUC's page).
  * **How much it saves:** One-time credit once every rolling 12-month period (exact cap `UNCONFIRMED`).
  * **How to apply:** Call Kauaʻi Economic Opportunity at **808-245-4077 x242** or email `keo@keoinc.org` ([KIUC Payment Assistance](https://kiuc.coop/payment-assistance)).

### 9. Weatherization Assistance Program (WAP)
* **Who qualifies:** Households at or below **200% of Hawaii FPL** (per [HHS LIHEAP Clearinghouse Hawaii Profile](https://liheapch.acf.hhs.gov/profiles/Hawaii.htm)).
* **How much it saves:** Free home weatherization & efficiency upgrades (exact average dollar savings `UNCONFIRMED`; 53 households served in FY 2024).
* **Supplier contract combinability:** N/A.
* **How to apply:** Through island Community Action Agencies (HCAP, MEO, HCEOC, KEO) via Hawaii Office of Community Services ([HI OCS](https://labor.hawaii.gov/ocs/)).

### 10. Medical / Life Support, Senior, Disability & Military/Veteran Programs
* **KIUC Medical Device Power Backup Rebate (Effective January 1, 2026):**
  * **Who qualifies:** Active Kauaʻi KIUC residential members relying on electricity-dependent life-support medical devices enrolled on KIUC's medically verified **Elderly & Life Support Program**.
  * **How much it saves:** One-time rebate of **up to $200** toward purchasing a qualifying battery backup or portable generator (one per account, first-come first-served).
  * **Supplier contract combinability:** N/A.
  * **How to apply:** Submit verified Elderly & Life Support Application + Medical Device Power Backup Application with itemized receipt to `energyservices@kiuc.coop` ([KIUC Medical Device Power Backup](https://kiuc.coop/medical-device-power-backup)).
* **KIUC Qualifying Member Appliance Replacement Program (Seniors 60+):**
  * **Who qualifies:** Qualifying low-income Kauaʻi seniors (**age 60+**) (exact income cutoff & maximum dollar value `UNCONFIRMED`).
  * **How much it saves:** Replaces older, inefficient refrigerators and defective electric water heaters with new efficient units (per [HHS LIHEAP Clearinghouse](https://liheapch.acf.hhs.gov/profiles/Hawaii.htm)).
  * **How to apply:** Call **808-241-4470**.
* **Hawaiian Electric Life Support Program:** Provides account flagging and notification support for customers dependent on medical life-support devices (no rate discount on its own; separate from SMNP). Apply at [Hawaiian Electric Life Support](https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/life-support).
* **Dedicated Senior, Disability, or Military/Veteran Electric Rate Discounts:** **None** on either Hawaiian Electric or KIUC.

### 11. Arrearage Forgiveness, Wildfire Moratorium, Crisis Aid, Budget Billing & Cooperative Credits
* **Arrearage Forgiveness (AMP):** **None.** Neither Hawaiian Electric nor KIUC offers a tariffed utility arrearage management/forgiveness program.
* **Maui Wildfire Disconnection Moratorium:** Hawaiian Electric has **suspended service disconnections, late fees, and interest charges for customers on Maui through February 13, 2027** ([Hawaiian Electric Payment Arrangement Options](https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/payment-arrangement-options)).
* **Community Crisis Aid & Donations:**
  * **Hawaiian Electric Ohana Energy Gift Program:** Enables friends, family, or donors to make direct payments toward a Hawaiian Electric customer's bill or donate to low-income assistance ([Ohana Energy Gift Program](https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/ohana-energy-gift-program)).
  * **Aloha United Way 2-1-1** & **The Salvation Army Basic Needs Program** (`https://hawaii.salvationarmy.org/hawaii/basicneeds`): Short-term emergency utility assistance referrals and grants (island-specific funding caps `UNCONFIRMED`).
* **Budget Billing:** **None** (neither Hawaiian Electric nor KIUC offers 12-month equalized budget billing; both offer short-term payment arrangements).
* **Municipal / Community Aggregation:** **None** in Hawaii.
* **KIUC Patronage Capital Credits:** Automatic annual equity allocation and periodic bill-credit retirements for all KIUC Kauaʻi members proportional to electricity usage (>$39M retired since 2003; annual payout varies by cooperative margins — [KIUC Patronage Capital](https://kiuc.coop/patronage-capital)).

---

## Sources

### Statutes & Regulatory Authorities
* Hawaiʻi Revised Statutes (HRS) Chapter 269 — Public Utilities Commission (`HRS § 269-1`, `§ 269-6`, `§ 269-16`, `§ 269-30` [0.5% PUC fee], `§ 269-46.4` [100 kW–2 MW renewable wheeling]): `https://www.capitol.hawaii.gov/hrscurrent/Vol05_Ch0261-0319/HRS0269/` (also indexed at `https://law.justia.com/codes/hawaii/title-15/chapter-269/`)
* HRS § 239-5 — Public Service Company Tax (5.885%–8.2% in lieu of GET/property tax): `https://law.justia.com/codes/hawaii/title-14/chapter-239/section-239-5/`
* HRS § 240-1 — Public Utilities Franchise Tax (2.5% county gross receipts tax): `https://law.justia.com/codes/hawaii/title-14/chapter-240/section-240-1/`
* Hawaiʻi Public Utilities Commission (HPUC — Dockets 2015-0389 [CBRE], 2019-0323 [PBR/ARD TOU], 2020-0056 [SMNP D&O 38164], 2022-0250 [Energy Equity], 2025-0284 [Disconnections]): `https://puc.hawaii.gov` and `https://puc.hawaii.gov/robots.txt`

### Utility Tariffs, Monthly Rate Summaries & Programs
* Hawaiian Electric Effective Rate Summary Portal & Dec 1, 2026 PDF: `https://www.hawaiianelectric.com/billing-and-payment/rates-and-regulations/effective-rate-summary` and `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/effective_rate_summary/2026/efs_2026_12.pdf`
* Hawaiian Electric Tariffs & Rules (`Schedule R`, `ARD TOU-R`, `ECRC`, `RBA`, `Rule 29` CBRE):
  * `https://www.hawaiianelectric.com/billing-and-payment/rates-and-regulations/hawaiian-electric-rates`
  * `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_sch_r.pdf`
  * `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_ard_tou_r.pdf`
  * `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_ecrc.pdf`
  * `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rates/heco_rates_rba.pdf`
  * `https://www.hawaiianelectric.com/documents/billing_and_payment/rates/hawaiian_electric_rules/29.pdf`
  * `https://www.hawaiianelectric.com/robots.txt`
* Hawaiian Electric Assistance & Renewable Pages:
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance`
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/special-medical-needs`
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/payment-arrangement-options`
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/low-income-programs`
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/ohana-energy-gift-program`
  * `https://www.hawaiianelectric.com/billing-and-payment/payment-assistance/life-support`
  * `https://www.hawaiianelectric.com/products-and-services/customer-renewable-programs/shared-solar`
* Kauaʻi Island Utility Cooperative (KIUC) Rates, Tariffs & Programs:
  * `https://kiuc.coop/rates` and `https://kiuc.coop/sites/default/files/2026-11/rate-data-sheets-2026-11_2.xlsx`
  * `https://kiuc.coop/tariffs` and `https://kiuc.coop/robots.txt`
  * `https://kiuc.coop/sites/default/files/2026-03/schedule-d.pdf`
  * `https://kiuc.coop/sites/default/files/2025-03/tariff1-tou-s.pdf`
  * `https://kiuc.coop/sites/default/files/2025-03/44-schedule-cbre-sheets-141-147.pdf`
  * `https://kiuc.coop/payment-assistance`
  * `https://kiuc.coop/billing-collections`
  * `https://kiuc.coop/patronage-capital`
  * `https://kiuc.coop/ev` and `https://kiuc.coop/sites/default/files/2025-03/residential-ev-charger-rebate-application.pdf`
  * `https://kiuc.coop/medical-device-power-backup`
  * `https://kiuc.coop/solar-water-heating-programs`

### Federal & State Agencies / Benchmarks
* U.S. EIA Electric Power Monthly — Table 5.6.A (Oct 2026/2025) & Table 5.6.B (Oct 2026/2025 YTD): `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a` and `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
* U.S. EIA Electric Sales, Revenue, and Average Price (2024 Annual — Tables 5A, 6, 10): `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`, `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_6.pdf`, `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_10.pdf`
* OpenEI Utility Rate Database (URDB) API: `https://api.openei.org/utility_rates`
* Hawaii Dept. of Human Services — H-HEAP (LIHEAP): `https://humanservices.hawaii.gov/bessd/liheap/` and `https://humanservices.hawaii.gov/bessd/files/2026/06/2026-Application-Packet.pdf`
* U.S. HHS ACF LIHEAP Clearinghouse — Hawaii Profile (updated Apr 20, 2026): `https://liheapch.acf.hhs.gov/profiles/Hawaii.htm`
* Hawaiʻi Green Infrastructure Authority — GEM$ Program: `https://gems.hawaii.gov/green-energy-money-saver-programs/`, `https://gems.hawaii.gov/homeowner-owned-solar-applications/`, `https://gems.hawaii.gov/landlord-tenant-applications/`
* Hawaii Energy (PBF Administrator): `https://hawaiienergy.com/for-homes/rebates/` and `https://hawaiienergy.com/for-homes/accessibility-affordability-initiatives/`

---

## UNCONFIRMED

Every item below could not be directly verified in a current (2025–2026) primary source and is explicitly marked `UNCONFIRMED`:

1. **Reopening Timeline for Hawaiian Electric `Schedule ARD TOU-R` ("Shift and Save"):** Closed to new enrollments Feb 1, 2025; whether or when the HPUC will reopen `ARD TOU-R` (or approve a successor residential TOU/EV tariff) for broad enrollment in 2027+ is `UNCONFIRMED`.
2. **State-Funded Low-Income Discount / HI-HEAP Legislative Outcome (2026–2027):** While HPUC Docket No. 2022-0250 and the State LIHEAP Working Group developed proposals for a state-funded HI-HEAP / low-income affordability program, whether any statutory appropriation or tariffed low-income discount has been enacted for 2027 is `UNCONFIRMED`.
3. **Exact FY 2026 HI DHS H-HEAP Income Table (Dollar Amounts by Household Size):** The 2026 DHS H-HEAP Application Packet PDF omits the exact dollar cutoff table; while HHS LIHEAP Clearinghouse confirms the **60% SMI (sizes 1–10) / 150% Hawaii FPL (11+)** rule and secondary sources cite ~$80,656–$83,077 for a family of 4, exact official FY 2026 DHS dollar thresholds per household size are `UNCONFIRMED`.
4. **Universal Guaranteed Percentage Savings for CBRE / Shared Solar LMI Subscribers:** Rule 29 sets bill-credit rules (e.g., 15.00 ¢/kWh small-project credit on Oʻahu) and LMI eligibility, not a statewide fixed net-discount percentage; whether every LMI CBRE project guarantees a 20% net bill discount (vs. developer-specific 10%–20% terms) is `UNCONFIRMED`.
5. **KIUC Active Residential CBRE Project Availability:** KIUC Tariff No. 1 includes `Schedule CBRE`, but whether any Kauaʻi community solar projects are actively open for residential subscriber enrollment in December 2026 is `UNCONFIRMED`.
6. **KEO Low Income Assistance Program (KIUC Charitable Foundation) Income Limit & Dollar Cap:** KIUC confirms the program offers a one-time credit per rolling 12-month period via KEO, but exact income limits and maximum dollar credit are `UNCONFIRMED`.
7. **KIUC Qualifying Member Appliance Replacement Program (Seniors 60+) Income Cutoff & Dollar Cap:** Confirmed on HHS LIHEAP Clearinghouse (age 60+ low-income seniors, refrigerator/water heater replacement), but exact income threshold and dollar cap are `UNCONFIRMED`.
8. **Salvation Army / Aloha United Way / WAP Dollar Caps:** Emergency utility grant dollar caps for Salvation Army Basic Needs and island-specific United Way crisis funds, as well as average WAP household savings in HI, vary by funding cycle and are `UNCONFIRMED`.
9. **KIUC Standalone RCAS Tariff PDF Text:** `39-schedule-rcas_2025-revised-2-1-26_0.pdf` is a scanned image unreadable via `pdftotext` (though exact numeric Schedule D RCAS = `$0.000/kWh` is confirmed in KIUC's December 2026 Excel Rate Data workbook).
