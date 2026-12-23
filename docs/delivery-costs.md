> **Unverified AI research.** Written by Antigravity (another AI) on 2026-12-23 and copied here as it came, for reference. It has not been checked as a whole, and it marks some of its own items UNCONFIRMED. Nothing here is used by the site directly: the values the site uses were each read in the tariff or rate summary and are in `data/delivery-rates.json`, with their sources in SOURCES.md (DECISIONS 43). Known differences: Illinois, the small Pennsylvania companies and the Maryland companies other than Potomac Edison are not used; Duke Energy Ohio Rider DCI and AES Ohio Rider RCR were left out.

# Full Residential Electricity Bill Costs (Delivery, Riders & Taxes) for Power Plan Check

**Research Date:** December 23, 2026  
**Scope:** All 29 residential delivery utility territories across **Texas (6)**, **Massachusetts (4: Eversource East, Eversource West, National Grid Mainland/Nantucket, Unitil)**, **Ohio (6)**, **Illinois (2)**, **Pennsylvania (7)**, and **Maryland (4)** — matching the deregulated markets covered (or planned) in Power Plan Check (`/Users/dcreey/dev/power-plan-check`).  
**Source Standard:** Primary government, regulatory commission, statutory, and utility tariff sources only. Anything not directly confirmed in a primary source is explicitly marked **UNCONFIRMED**.

---

## 1. Context: What Power Plan Check Already Has vs. What Is Needed

From reading `README.md`, `SOURCES.md`, `RESEARCH.md`, `DECISIONS.md`, `lib/cost.js`, `data/tdu-puct.json`, and `data/default-rates.json`:

- **Texas (`data/tdu-puct.json`, `lib/cost.js`):** Already fetches PUCT Monthly TDU Rate Reports for Oncor, CenterPoint, AEP Texas Central, AEP Texas North, and TNMP (combined fixed monthly + volumetric per-kWh totals as of Dec 1, 2026), and reads Lubbock Power & Light (`$2.50/mo + 6.008¢/kWh`) from EFLs. **Missing:** itemized rider breakdowns (crucially revealing **expiring Dec 31, 2026** surcharges on Oncor and TNMP that overstate 2027 annual projections!), official LP&L tariff verification, and Texas taxes/assessments (PUCA, MGRT, opting-in municipal sales tax).
- **Outside Texas (`data/default-rates.json`, `DECISIONS.md #40`):** Only has default supply rates ("Price to Compare" / Basic Service / Potomac Edison SOS) and currently approximates non-supply costs via `billSplit()` in `lib/cost.js` using state-level EIA Electric Power Monthly Table 5.6.B averages (Jan–Oct 2026: TX 16.03¢, MA 30.33¢, OH 18.91¢, IL 19.28¢, PA 21.31¢, MD 21.40¢) minus supply. **Missing:** all 23 non-TX utility delivery territories' tariffs, fixed customer charges, riders, seasonal/tiered blocks, transmission placement rules, and state/local taxes.
- **Architectural constraints (`DECISIONS.md #1, #11, #18, #26`):** Plain Node 22+ with zero npm dependencies (`fetch` + `pdftotext`), weekly GitHub Actions refresh, zero paid APIs, strict `robots.txt` compliance (never read `icc.illinois.gov` or bot-blocked HTML pages), and no ZIP-code lookup requirement.

### Cross-State Structural Matrix (Critical for Avoiding Double-Counting)

| State | Where Is Transmission Billed? | Residential State Sales Tax | Extra Local/State Taxes Outside Delivery Riders? | Delivery Seasonal / Tiered Structure? |
| :--- | :--- | :--- | :--- | :--- |
| **TX** | **In Delivery** (TCRF / LP&L bundled) | **0% (Exempt)** | **Yes:** PUCA (`0.1667%`), MGRT (`0%–1.997%` grossed up by city pop.), City Sales Tax (`0%–2%` in opting-in cities). Franchise fees embedded in IOU base rates (itemized in LP&L). | Flat monthly + flat ¢/kWh. **Watch calendar riders:** Oncor Rider MG (Dec only) & Rider IS (ends Dec 31, 2026); TNMP Rider IS (ends Dec 31, 2026); AEP Central NDC (Jun only). |
| **MA** | **In Delivery** (separate from Basic Service) | **0% (Exempt)** | **No.** Statutory Renewable (`0.05¢`) & Energy Efficiency (`0.25¢ + EERF`) are already itemized delivery charges. | Standard R-1 is flat year-round. Optional **Heat Pump rates** cut delivery Nov 1–Apr 30 (`-4.3¢` to `-9.5¢/kWh`). 6-tier Low-Income discounts (25%–92%) eff. Nov 1, 2026. |
| **OH** | **In Delivery** (Non-bypassable: BTCR, BTR, TCRR, NMB) | **0% (Exempt)** | **No.** Statutory **Ohio kWh Tax** (`0.465¢ / 0.419¢ / 0.363¢`) and **PIPP Rider** (formerly USF) are billed as non-bypassable delivery riders. Local electric taxes preempted. | Base distribution is flat year-round. **Watch % riders:** AEP (`+16.25%`), Duke (`+18.77%*`), AES (`+16.92%`) multiply **both** Customer Charge and Base Distribution ¢/kWh. kWh tax tiers at 2,000 / 15,000 kWh. |
| **IL** | **In Supply / PTC** (replaced by ARES; NOT in Delivery) | **0% (Exempt)** | **Yes:** Tiered **IL Electricity Excise Tax** (`0.330¢` ≤2k kWh), optional **Municipal Utility Tax** (up to `0.61¢` ≤2k kWh, e.g., Chicago), and **Chicago IMF** (`0.53¢` ≤2k kWh) or suburban Franchise Cost %. | **ComEd:** 4 housing/heat delivery classes (SFNH/MFNH/SFH/MFH) + `% ADJ` multipliers + volatile monthly Rider CFRA/CMC. **Ameren IL:** Summer flat vs. Non-Summer 2-tier (`0–800` / `>800 kWh`) + `% MYRP/RBA`. |
| **PA** | **SPLIT by utility:**<br>• **PPL & Duquesne:** 100% **In Supply / PTC**<br>• **PECO & FE PA (4 districts):** NITS/TSC **In Supply / PTC**; NMB/NBT **In Delivery** | **0% (Exempt)** | **No.** **5.9% PA Gross Receipts Tax (GRT)** is already embedded via `1.0627×` gross-up inside both delivery tariffs and utility/EGS supply rates. | Flat monthly + flat ¢/kWh. **Watch embedding:** PECO & PPL Rate R/RS tariff lines **already embed** per-kWh riders; Duquesne & FE PA add them on top. Then multiply **STAS %** and **DSIC %**. |
| **MD** | **In Supply / SOS** (all 4 IOUs; replaced by supplier; NOT in Delivery) | **0% (Exempt)** | **Yes (State + County):** State Delivery Tax (`0.062¢/kWh`) & Env. Surcharge (`≤0.015¢/kWh`), **Pepco-only** `2.0408%` GRT on T&D, and **County Energy Taxes**: Prince George's (`1.6426¢`), Montgomery (`1.106¢` / `1.13242¢` grossed up), Baltimore City (`0.3588¢`). | **Pepco:** Seasonal Summer (Jun–Oct) vs. Winter (Nov–May). **BGE, Delmarva, Potomac Edison:** Flat year-round. **Monthly BSA/Rider 25** decoupling on BGE, Pepco, Delmarva (none on PE). |

---

## 2. Per-Utility Residential Delivery Charges, Riders & Taxes

---

### 2.1 Texas (ERCOT — 6 Delivery Utilities)

#### Texas Statewide & Local Residential Electricity Taxes / Assessments (Apply Across All 6 TDUs)

| Tax / Fee | Value | Unit | Effective Date / Authority | Notes | Primary-Source URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Texas State Sales & Use Tax** | **0%** (Exempt) | % of bill | Tex. Tax Code § 151.317(a)(1) | General 6.25% state sales tax does **not** apply to residential electricity. | [Tex. Tax Code Ch. 151](https://statutes.capitol.texas.gov/Docs/TX/htm/TX.151.htm) / [TX Comptroller](https://comptroller.texas.gov/taxes/sales/utility/) |
| **Local / Municipal Sales & Use Tax** | **0% – 2.0% max** (typically 1%–2% in opting-in cities) | % of taxable electric bill | Tex. Tax Code §§ 321.105, 321.1055, 321.101(f); 34 TAC § 3.334(l) | Exempt from county/MTA/CTD transit taxes. Only cities taxing residential utilities prior to Oct 1, 1979 (retained/reimposed) plus Ch. 344 Fire / Ch. 363 Crime Control SPDs tax residential electricity (e.g., Houston, Dallas, Fort Worth, Corpus Christi, Lubbock, Arlington, Plano, Irving, Frisco, Waco, Laredo, McAllen — ~750+ cities). | [Active Cities List](https://comptroller.texas.gov/taxes/sales/utility/cities.php) / [Active SPDs List](https://comptroller.texas.gov/taxes/sales/utility/spd-levy.php) |
| **PUCT Gross Receipts Assessment (PUCA)** | **0.1667%** (`1/6 of 1%`) | % of gross receipts | Tex. Util. Code § 16.001 | Assessed on REPs/utilities under PUCT jurisdiction; routinely passed through as "PUC Assessment" line item. | [TX Comptroller PUCA](https://comptroller.texas.gov/taxes/public-utility/) |
| **Miscellaneous Gross Receipts Tax (MGRT)** | • Unincorp. or pop. ≤1,000: **0%**<br>• Pop. 1,001–2,499: **0.581%**<br>• Pop. 2,500–9,999: **1.07%**<br>• Pop. ≥10,000: **1.997%** | % of gross receipts *(REPs often bill grossed-up `r/(1-r)`, e.g. `2.0377%` in cities ≥10k)* | Tex. Tax Code § 182.022 (2020 Census pop. eff. Q2 2023) | Statutory taxpayer is the REP; when passed through as "Gross Receipts Tax Reimbursement," the reimbursement is itself taxable gross receipts per Comptroller FAQ. | [TX Comptroller MGRT](https://comptroller.texas.gov/taxes/misc-gross-receipts/) / [MGRT FAQ](https://comptroller.texas.gov/taxes/misc-gross-receipts/faq.php) |
| **Municipal Franchise Fees** | **Embedded** in IOU base distribution; **$0.00517/kWh** itemized in LP&L | $/kWh | Tex. Util. Code § 33.008 | Not an extra residential line item for Oncor, CenterPoint, AEP, or TNMP (verified via CenterPoint Municipal Account Franchise Credit, Tariff p. 84). Included in LP&L's `$0.06008/kWh` delivery total. | [Tex. Util. Code Ch. 33](https://statutes.capitol.texas.gov/Docs/UT/htm/UT.33.htm) |

---

#### 1. Oncor Electric Delivery Company LLC (Residential Service, Tariff § 6.1.1.1.1)

> **⚠️ 2027 Annual Projection Alert:** Oncor's Dec 1, 2026 PUCT total (`$0.069700/kWh`) includes **Rider MG (`$0.001027/kWh`, billed ONLY in December)** and **Rider IS (`$0.003633/kWh`, expires Dec 31, 2026)**. Starting **Jan 1, 2027**, volumetric delivery drops by **`-$0.004660/kWh`** to **`$0.065040/kWh`** (until the next TCRF/EECRF/DCRF filing).

| Charge / Rider (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (§ 6.1.1.1.1) | **$1.48** | $/month | Jun 1, 2026 (Docket 58306) | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Metering Charge (§ 6.1.1.1.1) | **$2.58** | $/month | Jun 1, 2026 (Docket 58306) | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Distribution System Charge (§ 6.1.1.1.1) | **$0.036043** | $/kWh | Jun 1, 2026 | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider TCRF – Transmission Cost Recovery (§ 6.1.1.6.1) | **$0.021669** | $/kWh | Oct 4, 2026 (UTM Docket 59249) | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider DCRF – Distribution Cost Recovery (§ 6.1.1.6.4) | **$0.005755** | $/kWh | Oct 4, 2026 | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider EECRF – Energy Efficiency (§ 6.1.1.6.3) | **$0.001487** | $/kWh | Mar 1, 2026 | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider RCE – Rate Case Expense (§ 6.1.1.6.5) | **$0.000086** | $/kWh | Jun 1, 2026 (~1-yr term) | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider MG – Mobile Generation (§ 6.1.1.6.6) | **$0.001027** *(Dec ONLY)* | $/kWh | Dec 1, 2025 (rev. Jun 1, 2026) | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider IS – Interim Surcharge (§ 6.1.1.6.7) | **$0.003633** *(ends Dec 31, 2026)* | $/kWh | Aug 1, 2026 – Dec 31, 2026 | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| Rider NDC – Nuclear Decommissioning (§ 6.1.1.5.1) | **$0.000000** | $/kWh | Dec 15, 2025 | [Oncor Tariff PDF](https://www.oncor.com/content/dam/oncorwww/documents/about-us/regulatory/tariff-and-rate-schedules/Tariff%20for%20Retail%20Delivery%20Service.pdf.coredownload.pdf) |
| **TOTAL (Dec 2026 PUCT Report Exact Match)** | **$4.06/mo + $0.069700/kWh** *(Jan–Nov 2027 baseline: $0.065040/kWh)* | $/mo + $/kWh | Dec 1, 2026 | [PUCT Oncor Rate Report](https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/Oncor_Rate_Report.pdf) |

---

#### 2. CenterPoint Energy Houston Electric, LLC (Residential Service, Tariff § 6.1.1.1.1)

| Charge / Rider (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (§ 6.1.1.1.1) | **$2.11** | $/month | Feb 26, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Metering Charge (§ 6.1.1.1.1) | **$2.79** | $/month | Feb 26, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Distribution System Charge (§ 6.1.1.1.1) | **$0.023240** | $/kWh | Feb 26, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider TCRF – Transmission Cost Recovery (§ 6.1.1.6.3) | **$0.030812** | $/kWh | Sep 1, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider DCRF – Distribution Cost Recovery (§ 6.1.1.6.13) | **$0.006137** | $/kWh | Sep 30, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Schedule SRC II – System Restoration Bonds (§ 6.1.1.2.2) | **$0.000636** | $/kWh | Sep 1, 2026 (Docket 57559, 14-yr) | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Schedule SRC III – System Restoration Bonds (§ 6.1.1.2.3) | **$0.002848** | $/kWh | Feb 26, 2026 (Docket 58252, 14-yr) | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider ADFITC II – ADFIT Credit (§ 6.1.1.6.7) | **-$0.000023** | $/kWh | Sep 1, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider ADFITC III – ADFIT Credit (§ 6.1.1.6.8) | **-$0.000418** | $/kWh | Feb 26, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider EECRF – Energy Efficiency (§ 6.1.1.6.9) | **$0.001576** | $/kWh | Mar 1, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider TEEEF – Temp. Emergency Energy (§ 6.1.1.6.14) | **$0.000742** | $/kWh | Aug 15, 2026 (Docket 57980) | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider RCE – Rate Case Expenses (§ 6.1.1.6.6) | **$0.000048** | $/kWh | Apr 28, 2025 (3-yr term) | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Rider NDC – Nuclear Decommissioning (§ 6.1.1.5.1) | **$0.000013** | $/kWh | Apr 28, 2025 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| Zeroed Riders (Trans Sys, IRA, TC5 Refund, RRC) | **$0.000000** | $/kWh | Apr 2025 – Nov 13, 2026 | [CenterPoint Tariff PDF](https://assets.centerpointenergy.com/api/public/content/houston-electric-tariff-for-retail-delivery-service.pdf) |
| **TOTAL (Dec 2026 PUCT Report Exact Match)** | **$4.90/mo + $0.065611/kWh** | $/mo + $/kWh | Dec 1, 2026 | [PUCT CenterPoint Rate Report](https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/CenterPoint_Rate_Report.pdf) |

---

#### 3. AEP Texas Inc. — Central Division (Residential Service, Tariff § 6.1.1.1.1)

| Charge / Rider (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (§ 6.1.1.1.1) | **$1.27** | $/month | Oct 1, 2024 (Docket 56165) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Metering Charge (§ 6.1.1.1.1) | **$1.97** | $/month | Oct 1, 2024 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Distribution System Charge (§ 6.1.1.1.1) | **$0.032966** | $/kWh | Oct 1, 2024 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider TCRF – Transmission Cost Recovery (§ 6.1.1.4.1.1) | **$0.017194** | $/kWh | Sep 29, 2026 (UTM Docket 58315) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider DCRF – Distribution Cost Recovery (§ 6.1.1.4.4.1) | **$0.003660** | $/kWh | Sep 29, 2026 (UTM Docket 58315) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider EECRF – Energy Efficiency (§ 6.1.1.4.2) | **$0.001101** | $/kWh | Mar 1, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider SRC – System Restoration (Central only, § 6.1.1.4.6.1) | **$0.001217** | $/kWh | Aug 28, 2026 (Docket 49308) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider ADFIT Credit (Central only, § 6.1.1.4.7) | **-$0.000070** | $/kWh | Aug 28, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider Mobile TEEE Facilities (§ 6.1.1.4.9.1) | **$0.00083** | $/kWh | Sep 1, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider NDC – Nuclear Decomm. (Central only, § 6.1.1.3.1) | **$0.000186** *(June ONLY; $0 Dec)* | $/kWh | May 30, 2024 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Zeroed Riders (TC-3, ITR [% of base rev], RAR, RCE) | **$0.000000 / 0%** | $/kWh or % | Sep 2025 – Aug 28, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| **TARIFF SUM (non-June) / PUCT Dec 1 Fitted** | **$3.24/mo + $0.056898/kWh** *(PUCT fitted: $0.056906; +$0.000008 residual **UNCONFIRMED**)* | $/mo + $/kWh | Nov 6 / Dec 1, 2026 | [PUCT AEP Rate Report](https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/AEP_Rate_Report.pdf) |

---

#### 4. AEP Texas Inc. — North Division (Residential Service, Tariff § 6.1.1.1.1)

| Charge / Rider (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (§ 6.1.1.1.1) | **$1.27** | $/month | Oct 1, 2024 (Docket 56165) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Metering Charge (§ 6.1.1.1.1) | **$1.97** | $/month | Oct 1, 2024 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Distribution System Charge (§ 6.1.1.1.1) | **$0.032966** | $/kWh | Oct 1, 2024 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider TCRF – Transmission Cost Recovery (§ 6.1.1.4.1.1) | **$0.017194** | $/kWh | Sep 29, 2026 (UTM Docket 58315) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider DCRF – Distribution Cost Recovery (§ 6.1.1.4.4.1) | **$0.003660** | $/kWh | Sep 29, 2026 (UTM Docket 58315) | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider EECRF – Energy Efficiency (§ 6.1.1.4.2) | **$0.001101** | $/kWh | Mar 1, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Rider Mobile TEEE Facilities (§ 6.1.1.4.9.1) | **$0.00083** | $/kWh | Sep 1, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| Zeroed Riders (ITR, RAR, RCE) *(Exempt from Central SRC/ADFIT/NDC/TC-3)* | **$0.000000 / 0%** | $/kWh or % | Sep 2025 – Aug 28, 2026 | [AEP Texas Tariff PDF](https://www.aeptexas.com/lib/docs/ratesandtariffs/Texas/AEP_TEXAS_TARIFF_Eff_Nov_6-2026-TC3.pdf) |
| **TARIFF SUM / PUCT Dec 1 Fitted** | **$3.24/mo + $0.055751/kWh** *(PUCT fitted: $0.055760; +$0.000009 residual **UNCONFIRMED**)* | $/mo + $/kWh | Nov 6 / Dec 1, 2026 | [PUCT AEP Rate Report](https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/AEP_Rate_Report.pdf) |

---

#### 5. Texas-New Mexico Power Company — TNMP (Residential Service, Tariff § 6.1.1.1.1)

> **⚠️ 2027 Annual Projection Alert:** TNMP's Dec 1, 2026 PUCT total (`$0.093400/kWh`) includes **Rider IS (`$0.015690/kWh`, expires Dec 31, 2026)** — which explains the exact 1.57¢ gap Power Plan Check observed against EFLs! Starting **Jan 1, 2027**, TNMP volumetric delivery drops by **`-$0.015690/kWh`** to **`$0.077710/kWh`**.

| Charge / Rider (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (§ 6.1.1.1.1) | **$1.70** | $/month | Sep 13, 2026 (Docket 58964) | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Metering Charge (§ 6.1.1.1.1) | **$5.86** | $/month | Sep 13, 2026 | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Distribution System Charge (§ 6.1.1.1.1) | **$0.046020** | $/kWh | Sep 13, 2026 (rolled prior DCRF into base) | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider TCRF – Transmission Cost Recovery (§ 6.1.1.6.1) | **$0.028986** | $/kWh | Sep 1, 2026 | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider EECRF – Energy Efficiency (§ 6.1.1.6.2) | **$0.001642** | $/kWh | Mar 1, 2026 | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider HCRF – Hurricane Cost Recovery (§ 6.1.1.6.4) | **$0.000882** | $/kWh | Sep 13, 2026 (~5-yr term) | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider RCE – Rate Case Expense (§ 6.1.1.6.5) | **$0.000180** | $/kWh | Sep 13, 2026 (3-yr term) | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider DCRF – Distribution Cost Recovery (§ 6.1.1.6.6) | **$0.000000** | $/kWh | Sep 13, 2026 (reset after Docket 58964) | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| Rider IS – Interim Surcharge (§ 6.1.1.6.7) | **$0.015690** *(ends Dec 31, 2026)* | $/kWh | Dec 1 – Dec 31, 2026 | [TNMP Tariff PDF](https://www.tnmp.com/sites/default/files/inline-images/TNMP%20Retail%20Tariff%20%2820261201%29.pdf) |
| **TOTAL (Dec 2026 PUCT Report Exact Match)** | **$7.56/mo + $0.093400/kWh** *(Jan 1, 2027 baseline: $0.077710/kWh)* | $/mo + $/kWh | Dec 1, 2026 | [PUCT TNMP Rate Report](https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/TNMP_Rate_Report.pdf) |

---

#### 6. Lubbock Power & Light — LP&L (Municipally Owned ERCOT TDU, FY 2026–2027 Tariff § 5.3.H)

*(LP&L is a municipally owned utility whose retail delivery rates are set annually by Lubbock City Council ordinance rather than PUCT rate cases, so it is omitted from PUCT Monthly TDU Reports. Note: direct automated `curl` to `mylubbock.us` triggers a WAF bot challenge; the 4 line items below were verified via search grounding directly indexing the official PDF.)*

| Charge / Component (Tariff §) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Monthly Base / Customer Charge (§ 5.3.H) | **$2.50** | $/meter/mo | Nov 1, 2026 | [City of Lubbock FY 2026–2027 System Delivery Tariff PDF](https://www.mylubbock.us/DocumentCenter/View/10785/FY-2026-2027-System-Delivery-Tariff-PDF) |
| Separate Metering Charge / Secondary Riders | **UNCONFIRMED** *(full PDF text behind WAF)* | — | Nov 1, 2026 | [LP&L Document Portal](https://www.mylubbock.us/QuickLinks.aspx?CID=132) |
| Delivery System Charge (§ 5.3.H) | **$0.05324** | $/kWh | Nov 1, 2026 | [FY 2026–2027 System Delivery Tariff PDF](https://www.mylubbock.us/DocumentCenter/View/10785/FY-2026-2027-System-Delivery-Tariff-PDF) |
| Transition Charge (§ 5.3.H) | **$0.00167** | $/kWh | Nov 1, 2026 | [FY 2026–2027 System Delivery Tariff PDF](https://www.mylubbock.us/DocumentCenter/View/10785/FY-2026-2027-System-Delivery-Tariff-PDF) |
| Franchise Fee Equivalent (§ 5.3.H) | **$0.00517** | $/kWh | Nov 1, 2026 | [FY 2026–2027 System Delivery Tariff PDF](https://www.mylubbock.us/DocumentCenter/View/10785/FY-2026-2027-System-Delivery-Tariff-PDF) |
| **TOTAL (Matches Power Plan Check EFLs Exactly)** | **$2.50/mo + $0.06008/kWh** | $/mo + $/kWh | Nov 1, 2026 | [FY 2026–2027 System Delivery Tariff PDF](https://www.mylubbock.us/DocumentCenter/View/10785/FY-2026-2027-System-Delivery-Tariff-PDF) |

---

### 2.2 Massachusetts (4 Utility Zones — Rate R-1 Standard Residential)

#### Massachusetts Statewide Taxes & Statutory Charges

| Tax / Statutory Charge | Value | Unit | Authority | Notes | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- | :--- |
| **MA Sales & Use Tax** | **0%** (Exempt) | % | M.G.L. c. 64H, § 6(i)(2) | Residential electricity is fully exempt from MA's 6.25% sales tax. No local/municipal electric taxes exist in MA. | [M.G.L. c. 64H § 6](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleIX/Chapter64H/Section6) |
| **Renewable Energy Trust Charge** | **$0.00050** (0.05¢) | $/kWh | M.G.L. c. 25, § 20(a) | Statutory 0.5 mill/kWh; **already itemized** inside each utility's Delivery tables below. | [M.G.L. c. 25 § 20](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleII/Chapter25/Section20) |
| **Energy Efficiency Base Charge** | **$0.00250** + EERF | $/kWh | M.G.L. c. 25, § 19(a) | Statutory 2.5 mills/kWh + Mass Save EERF; **already itemized** inside each utility's Delivery tables below. | [M.G.L. c. 25 § 19](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleII/Chapter25/Section19) |
| **DPU Regulatory Assessment** | Embedded (≤0.3% util. rev.) | — | M.G.L. c. 25, § 18 | Recovered in base distribution rates; not a separate residential line item. | [M.G.L. c. 25 § 18](https://malegislature.gov/Laws/GeneralLaws/PartI/TitleII/Chapter25/Section18) |

> **MA Cross-Utility Notes:** (1) **Transmission is in DELIVERY** for all MA utilities (separate from Basic Service supply). (2) Effective **Nov 1, 2026**, all 3 MA IOUs adopted **6-tier Low-Income Discounts** on total bills (`https://www.mass.gov/info-details/help-paying-your-utility-bill`): Eversource R-2 (25%–89%), National Grid R-2 (29%–91%), Unitil R2 (32%–91%). (3) All 3 MA IOUs offer optional **Seasonal Heat Pump Rates** (Nov 1 – Apr 30) discounting delivery across all household kWh (`https://www.mass.gov/info-details/residential-electric-seasonal-heat-pump-rates`).

---

#### 7 & 8. Eversource East (EMA: Greater Boston / Cambridge / South Shore) & Eversource West (WMA, formerly WMECo) — NSTAR Electric

*(Primary-source verification of all 4 live Eversource PDFs confirms **residential delivery rates are 100% unified and identical across Eversource East and Eversource West**, sharing M.D.P.U. No. 7 [R-1] and No. 85 [R-1HP]. Only Basic Service supply differs between EMA and WMA.)*

| Charge / Rider (Rate R-1, M.D.P.U. No. 7) | R-1 Standard Value | R-1HP Heat Pump (Nov–Apr / May–Oct) | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Customer Charge | **$10.00** | $10.00 | $/month | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) / [WMA PDF](https://www.eversource.com/docs/default-source/rates-tariffs/wma-rates.pdf) |
| Distribution Energy Charge *(bundles base + PBR, Storm, Pension, Grid Mod/AMI, RAAF, AG; sub-split **UNCONFIRMED**)* | **$0.09837** | $0.05286 / $0.09837 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) / [EMA Cambridge](https://www.eversource.com/docs/default-source/rates-tariffs/ema-cambridge-rates.pdf) / [EMA South Shore](https://www.eversource.com/docs/default-source/rates-tariffs/ema-south-shore-rates.pdf) |
| Transmission Energy Charge *(in Delivery)* | **$0.04673** | $0.01492 / $0.04673 | $/kWh | Sep 1, 2026 | [WMA PDF](https://www.eversource.com/docs/default-source/rates-tariffs/wma-rates.pdf) |
| Energy Efficiency Charge (Mass Save) | **$0.02292** | $0.02292 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Net Metering Recovery Surcharge | **$0.00625** | $0.00625 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Distributed Solar Charge (SMART) | **$0.00583** | $0.00583 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Revenue Decoupling Charge (RDM) | **$0.00539** | $0.00443 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Electric Vehicle Program Charge | **$0.00104** | $0.00104 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Renewable Energy Charge | **$0.00050** | $0.00050 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Provisional System Planning Factor (PSPF) | **$0.00008** | $0.00008 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Electric Sector Modernization Plan (ESMP) | **$0.00001** | $0.00001 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| Transition Energy Charge | **-$0.00077** | -$0.00077 | $/kWh | Sep 1, 2026 | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) |
| **TOTAL DELIVERY (R-1 Standard)** | **$10.00/mo + $0.18635/kWh** *(R-3 Elec. Heat: $0.17901/kWh)* | **$0.10807** *(Nov–Apr)* / **$0.18539** *(May–Oct)* | $/mo + $/kWh | **Sep 1, 2026** | [EMA Boston PDF](https://www.eversource.com/docs/default-source/rates-tariffs/ema-greater-boston-rates.pdf) / [WMA PDF](https://www.eversource.com/docs/default-source/rates-tariffs/wma-rates.pdf) |

---

#### 9. National Grid — Massachusetts Electric Co. (Mainland) & Nantucket Electric Co. (Rate R-1)

*(Nantucket R-1 is identical to Mainland MECO except for the `+$0.00349/kWh` Cable Facilities Surcharge.)*

| Charge / Rider (Sheet 1, M.D.P.U. No. 1-26-I / 1-26-J) | MECO Mainland R-1 | Nantucket R-1 | Heat Pump (Nov–Apr) | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | ---: | ---: | :--- | :--- | :--- |
| Customer Charge | **$10.00** | **$10.00** | $10.00 | $/month | Oct 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| **Net Distribution Rate** *(20 itemized Sheet 2 factors below)* | **$0.10924** | **$0.10924** | $0.06623 | $/kWh | Oct 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| *↳ Base Distribution (Sheet 2)* | *$0.06777* | *$0.06777* | *$0.02476* | *$/kWh* | *Oct 1, 2026* | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| *↳ Sheet 2 Reconciling Riders Bundled in Net Dist:* RAAF (`$0.02389`), Winter Relief (`$0.00658`), ISRE (`$0.00558`), Storm Fund (`$0.00406`), Grid Mod (`$0.00399`), AMI (`$0.00318`), Exog. Storm (`$0.00212`), Basic Svc Adj (`$0.00051`), Elec Pay (`$0.00026`), Pension (`$0.00020`), Veg Mgmt (`$0.00006`), AG/Perf Inc (`$0.00004`), Solar Cost (`-$0.00035`), RDM (`-$0.00281`), LT Renewables (`-$0.00584`), Smart Grid/Tax Act (`$0.00000`) | *+$0.04147 net* | *+$0.04147 net* | *+$0.04147 net* | *$/kWh* | *Mar–Oct 2026* | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Net Transmission Charge *(in Delivery)* | **$0.05464** | **$0.05464** | $0.05464 | $/kWh | Mar 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Net Energy Efficiency Charge (`$0.00250` + EERF `$0.02463`) | **$0.02713** | **$0.02713** | $0.02713 | $/kWh | May 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Net Metering Recovery Surcharge | **$0.02451** | **$0.02451** | $0.02451 | $/kWh | Mar 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Distributed Solar (SMART) Charge | **$0.00935** | **$0.00935** | $0.00935 | $/kWh | Jan 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Electric Vehicle Program Factor | **$0.00315** | **$0.00315** | $0.00315 | $/kWh | Jul 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Renewables Charge | **$0.00050** | **$0.00050** | $0.00050 | $/kWh | Jan 1, 2003 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| ESMP Factor | **$0.00006** | **$0.00006** | $0.00006 | $/kWh | Jul 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Net Transition Charge (`-$0.00031` + Adj `+$0.00002`) | **-$0.00029** | **-$0.00029** | -$0.00029 | $/kWh | Mar 1, 2026 | [MECO Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) |
| Cable Facilities Surcharge *(Nantucket ONLY)* | — | **$0.00349** | +$0.00349 (Nant.) | $/kWh | Jun 1, 2022 | [Nantucket Delivery PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/nant_delivery.pdf) |
| **TOTAL DELIVERY (R-1 Standard)** | **$10.00/mo + $0.22829/kWh** | **$10.00/mo + $0.23178/kWh** | **$0.18528** (MECO) / **$0.18877** (Nant.) | $/mo + $/kWh | **Oct 1, 2026** | [MECO PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/meco_delivery.pdf) / [Nantucket PDF](https://www.nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/nant_delivery.pdf) |

---

#### 10. Unitil — Fitchburg Gas and Electric Light Company (Schedule SR, Rate R1 / RD-1)

| Charge / Rider (Schedule SR) | R1 Standard | HP-RES (Nov–Apr) | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Customer Charge | **$8.50** | $8.50 | $/month | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Distribution Charges *(Base `$0.10590` [Nov–Apr HP: `$0.03781`] + `$0.06181` combined reconciling riders [Pension, RDM, AG, LT Renewables, RAAF, Capital, Solar, Storm, Grid Mod/EV/AMI]; sub-split **UNCONFIRMED**)* | **$0.16771** | $0.09962 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Transmission Charge *(in Delivery)* | **$0.04201** | $0.01499 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Net Metering Recovery Surcharge | **$0.02717** | $0.02717 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Energy Efficiency Charge (`$0.00250` + EERF) | **$0.02622** | $0.02622 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Distributed Solar Charge (SMART) | **$0.01437** | $0.01437 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Renewable Resource Charge | **$0.00050** | $0.00050 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| Transition Charge | **$0.00000** *(not listed)* | $0.00000 | $/kWh | Nov 1, 2026 | [Unitil MA Residential Rates PDF](https://unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf) |
| **TOTAL DELIVERY (Rate R1)** | **$8.50/mo + $0.27798/kWh** | **$0.18287/kWh** *(May–Oct: $0.27798)* | $/mo + $/kWh | **Nov 1, 2026** | [Unitil MA Rates Portal](https://unitil.com/electric-gas-service/pricing-rates/rates?field_customer_type_value=resident&field_service_value=electric&field_state_value=ma) |

---

### 2.3 Ohio (6 Electric Distribution Utilities — Rate RS / Sheet D17)

#### Ohio Statewide Residential Taxes & Statutory Riders (Apply Across All 6 EDUs)

| Tax / Fee | Value | Unit | Authority / Effective Date | Notes | Primary-Source URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ohio Kilowatt-Hour (kWh) Excise Tax** | • `0–2,000 kWh`: **0.465¢**<br>• `2,001–15,000 kWh`: **0.419¢**<br>• `>15,000 kWh`: **0.363¢** | ¢/kWh | ORC § 5727.81 (May 1, 2001 – current) | **Billed inside Delivery** as a non-bypassable rider on all 6 EDUs (`KWH Tax`, `OET`, `Excise Tax`, `SKT`). Do not add a second time! | [ORC § 5727.81](https://codes.ohio.gov/ohio-revised-code/section-5727.81) / [OH Dept of Tax PDF](https://tax.ohio.gov/portals/0/communications/publications/kilowatt_hour_tax.pdf) |
| **PIPP Rider** *(replaces Universal Service Fund / USF)* | Utility-specific (see each table; `0.243¢–0.636¢/kWh` ≤833,000 kWh) | ¢/kWh | ORC § 4928.52 (HB 96); PUCO Case `26-859-EL-UNC` eff. **Oct 1, 2026** | **Billed inside Delivery** on all 6 EDUs. Replaced legacy USF statewide on Oct 1, 2026. | [ORC § 4928.52](https://codes.ohio.gov/ohio-revised-code/section-4928.52) |
| **Ohio State & County Sales Tax** | **0%** (Exempt) | % | ORC § 5739.02(B)(7) | Exempts "sales of electricity delivered through wires" from 5.75% state + county piggyback sales taxes. | [ORC § 5739.02](https://codes.ohio.gov/ohio-revised-code/section-5739.02) |
| **Municipal Electric Utility Taxes** | **0%** direct bill line item | % | ORC § 715.013 & Ch. 5745 | Preempts local taxes similar to kWh/sales tax; MELT corporate income tax is embedded in base rates. | [ORC § 715.013](https://codes.ohio.gov/ohio-revised-code/section-715.013) |

> **Ohio 2025–2026 Key Policy Shifts:** (1) **HB 15** (eff. Aug 14, 2025) repealed HB 6's **OVEC Legacy Generation Resource Rider (LGR)** and **Solar Generation Fund Rider (SGF)** — both are **$0.00/mo** across all 6 EDUs — and ended new ESPs in favor of 3-year distribution rate cases. (2) **Transmission is NON-BYPASSABLE (in Delivery)** across all 6 EDUs. (3) **AEP Ohio, Duke Energy Ohio, and AES Ohio** levy major riders as a **% of Base Distribution Charges (Customer Charge + Base Energy Charge)** — applying to *both* the fixed and volumetric base charges!

---

#### 11. AEP Ohio (Ohio Power Company — Schedule RS, P.U.C.O. No. 22)

| Charge / Rider (Sheet No.) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (Sheet 210-1) | **$13.50** | $/month | Apr 10, 2026 (Case 25-392-EL-AIR) | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Base Distribution Energy Charge (Sheet 210-1) | **3.47738¢** | ¢/kWh | Apr 10, 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Basic Transmission Cost Rider — BTCR *(Non-bypassable Delivery, Sheet 400-1)* | **4.41180¢** | ¢/kWh | Cycle 1 Oct 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Distribution Investment Rider — DIR (Sheet 412-1) | **+8.10747%** | % of base dist | Cycle 1 Dec 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Enhanced Service Reliability Rider — ESRR (Sheet 408-1) | **+5.72428%** | % of base dist | Cycle 1 Dec 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Economic Development Rider — EDR (Sheet 420-1) | **+2.42007%** | % of base dist | Cycle 1 Nov 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| gridSMART Rider (Sheet 410-1) | **$1.26** | $/month | Cycle 1 Oct 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Storm Damage Recovery Rider (Sheet 414-1) | **$0.48** *(ends Oct 2027)* | $/month | Cycle 1 Nov 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| PIPP Rider *(replaces USF, Sheet 404-1)* | **0.63634¢** *(≤833k kWh)* / **0.01756¢** *(>833k)* | ¢/kWh | Cycle 1 Oct 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| KWH Tax Rider (Sheet 402-1) | **0.465¢ / 0.419¢ / 0.363¢** | ¢/kWh | Statutory (ORC § 5727.81) | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Energy Efficiency Rider (Sheet 437-1) | **0.04541¢** | ¢/kWh | Cycle 1 Apr 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Tax Savings Credit Rider — TSCR (Sheet 432-1) | **-0.19060¢** | ¢/kWh | Apr 10, 2026 | [Dec 2026 AEP OH Tariff Book PDF](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/December_2026_Ohio_Power_Tariff_Book.pdf) |
| Zeroed Riders (LGR/OVEC, SGF, Bad Debt, SSO Credit, Power Forward) | **$0.00 / 0.0¢** | $/mo or ¢/kWh | Aug 2025 / Apr 2026 | [AEP OH Bill Calculator XLSX (Nov 30, 2026)](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/Ohio_Power_Rate_11302026.xlsx) |
| **EFFECTIVE DELIVERY TOTAL (≤2,000 kWh/mo)** | **$17.434/mo + 9.41047¢/kWh** *(incl. 16.25182% base dist riders, BTCR, PIPP, kWh Tax)* | $/mo + ¢/kWh | **Dec 2026** | [AEP OH Bill Calculator XLSX](https://www.aepohio.com/lib/docs/ratesandtariffs/Ohio/Ohio_Power_Rate_11302026.xlsx) |

---

#### 12. Duke Energy Ohio (Rate RS, P.U.C.O. Electric No. 19)

| Charge / Rider (Sheet No.) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (Sheet 30.18) | **$8.00** *(pending Case 26-0132-EL-AIR for 2027)* | $/month | Jan 3, 2023 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Base Distribution Energy Charge (Sheet 30.18) | **3.96930¢** | ¢/kWh | Jan 3, 2023 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Base Transmission Rider — BTR *(Non-bypassable Delivery, Sheet 89.16)* | **1.3150¢** less **RTEP Cr -0.0406¢** = **1.2744¢ net** | ¢/kWh | Oct 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Distribution Capital Investment — DCI (Sheet 103.45) | **+18.124%** *(Jul 1, 2026 leaf; Oct 1, 2026 update listed in TOC is **UNCONFIRMED**)* | % of base dist | Jul 1, 2026 *(Oct 1 **UNCONFIRMED**)* | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Electric Service Reliability — ESRR (Sheet 80.11) | **+2.44%** | % of base dist | Jun 12, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Economic Competitiveness Fund — DR-ECF (Sheet 105.21) | **+0.96%** | % of base dist | Jul 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Electric TCJA Credit — ETCJA (Sheet 77.10) | **-2.75%** | % of base dist | Mar 2, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Power Future Initiatives — Rider PF (Sheet 84.07) | **$0.87** | $/month | May 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Distribution Storm Rider — DSR (Sheet 101.10) | **$0.03** | $/month | Nov 3, 2025 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Ohio Excise Tax Rider — OET (Sheet 83.6) | **0.465¢ / 0.419¢ / 0.363¢** | ¢/kWh | Statutory (ORC § 5727.81) | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| PIPP Rider *(replaces USR/USF, Sheet 86.28)* | **0.24282¢** *(≤833k)* / **0.04690¢** *(>833k)* | ¢/kWh | Oct 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Distribution Decoupling — DDR (Sheet 122.13) | **0.22290¢** | ¢/kWh | Jul 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Uncollectible Expense – Dist — UE-ED (Sheet 108.18) | **0.22050¢** | ¢/kWh | Mar 2, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Uncollectible Expense – Gen — UE-GEN (Sheet 88.16) | **0.08970¢** *(SSO & POR CRES)* | ¢/kWh | Mar 2, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Demand Side Mgmt Recovery — DSMR (Sheet 107.02) | **0.03170¢** | ¢/kWh | Sep 1, 2026 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| Profit Sharing Mechanism — PSR (Sheet 126) | **UNCONFIRMED** *(omitted/scanned in master PDF)* | — | TOC: Jun 1, 2025 | [Duke OH Electric Tariff Portal](https://www.duke-energy.com/home/billing/rates/electric-tariff) |
| Zeroed Riders (LGR/OVEC, SGF, EE-PDRR) | **$0.00 / 0.0¢** | $/mo or ¢/kWh | Jan / Aug 2025 | [PUCO Duke OH Master Tariff PDF](https://dam.assets.ohio.gov/image/upload/puco.ohio.gov/empliibrary/files/docketing/tariffs/Electric/Duke%20Energy%20Ohio%20-%20Electric/PUCO%2019%20Schedules%20of%20Rates,%20Classifications,%20Rules%20and%20Regulations%20(1).pdf) |
| **EFFECTIVE DELIVERY TOTAL (≤2,000 kWh/mo)** | **$10.402/mo + 7.26152¢/kWh** *(using Jul 2026 DCI 18.124%; Oct DCI **UNCONFIRMED**)* | $/mo + ¢/kWh | **Jul–Oct 2026** | [Duke OH Bill Calculators](https://www.duke-energy.com/home/billing/reading-your-bill/calculators) |

---

#### 13. AES Ohio (The Dayton Power and Light Company — Sheet D17, P.U.C.O. No. 17)

| Charge / Rider (Sheet No.) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (Sheet D17) | **$9.75** | $/month | Jan 1, 2026 (Case 24-1009-EL-AIR) | [AES OH Sheet D17 PDF](https://vault.aes.com/sites/aesvault.com/files/2026-01/D17-Residential-1-1-2026.pdf) |
| Base Distribution Energy Charge (Sheet D17) | **4.93180¢** | ¢/kWh | Jan 1, 2026 | [AES OH Sheet D17 PDF](https://vault.aes.com/sites/aesvault.com/files/2026-01/D17-Residential-1-1-2026.pdf) |
| Transmission Cost Recovery Rider — TCRR *(Non-bypassable Delivery, Sheet T8)* | **1.79223¢** | ¢/kWh | Jun 1, 2026 | [AES OH Sheet T8 PDF](https://vault.aes.com/sites/aesvault.com/files/2026-06/T08-TCRR-6-1-2026-rf.pdf) |
| Distribution Investment Rider — DIR (Sheet D36) | **+7.4660%** | % of base dist | Oct 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Infrastructure Investment Rider — IIR / Smart Grid (Sheet D29) | **+6.8880%** | % of base dist | Oct 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Regulatory Compliance Rider — RCR (Sheet D31) | **+2.82%** *(Res Heating: 1.96%)* | % of base dist | Sep 1, 2023 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Tax Savings Credit Rider — TSCR (Sheet D41) | **-0.2577%** | % of base dist | Nov 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Storm Cost Recovery Rider (Sheet D30) | **$0.89** | $/month | Dec 1, 2026 | [AES OH Tariff Index Dec 1, 2026](https://vault.aes.com/sites/aesvault.com/files/2026-12/D2-Tariff-Index-12-1-2026.pdf) |
| Proactive Reliability Optimization — PRO (Sheet D32) | **$0.65** | $/month | Apr 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Excise Tax Surcharge Rider (Sheet D33) | **0.465¢ / 0.419¢ / 0.363¢** | ¢/kWh | Statutory (ORC § 5727.81) | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| PIPP Rider *(replaces USF, Sheet D28)* | **0.42663¢** *(≤833k)* / **0.05700¢** *(>833k)* | ¢/kWh | Oct 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Customer Programs Rider (Sheet D37) | **0.22468¢** | ¢/kWh | Jun 1, 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Economic Development Rider — EDR (Sheet D39) | **0.00725¢** | ¢/kWh | Cycle 1 Nov 2026 | [AES OH Rates & Tariffs](https://www.aes-ohio.com/rates-tariffs) |
| Zeroed Riders (LGR/OVEC D40, SGF D27, EER D38) | **$0.00 / 0.0¢** | $/mo or ¢/kWh | Jan 2021 / Aug 2025 | [AES OH Tariff Index Dec 1, 2026](https://vault.aes.com/sites/aesvault.com/files/2026-12/D2-Tariff-Index-12-1-2026.pdf) |
| **EFFECTIVE DELIVERY TOTAL (≤2,000 kWh/mo)** | **$12.939/mo + 8.68187¢/kWh** *(incl. 16.9163% base dist riders, TCRR, PIPP, kWh Tax)* | $/mo + ¢/kWh | **Dec 1, 2026** | [AES OH Tariff Index Dec 1, 2026](https://vault.aes.com/sites/aesvault.com/files/2026-12/D2-Tariff-Index-12-1-2026.pdf) |

---

#### 14, 15 & 16. FirstEnergy Ohio Utilities — Ohio Edison (OE), Cleveland Electric Illuminating (CEI), Toledo Edison (TE) (Rate RS)

*(All 3 utilities had joint base rate case `24-0468-EL-AIR` eff. Mar 1, 2026, setting a unified `$6.50/mo` Service Charge and resetting Rider DCR to `0.0000¢/kWh`. FirstEnergy OH has **zero** percentage-of-base-distribution riders on Rate RS. Sources: [OE 2026 Tariff PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/OE-2026-Electric-Service.pdf), [CEI 2026 Tariff PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/CEI-2026-Electric-Service.pdf), [TE 2026 Tariff PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/TE-2026-Electric-Service.pdf).)*

| Charge / Rider (Sheet No.) | Ohio Edison (PUCO 11) | CEI / Illuminating (PUCO 13) | Toledo Edison (PUCO 8) | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | ---: | ---: | :--- | :--- | :--- |
| Service / Customer Charge (Sheet 10) | **$6.50** | **$6.50** | **$6.50** | $/month | Mar 1, 2026 | [FE Ohio Tariffs Portal](https://www.firstenergycorp.com/content/customer/customer_choice/ohio_/ohio_tariffs.html) |
| Rider AMI – Smart Meter / Modern Grid (Sheet 106) | **$1.299** | **$0.882** | **$1.764** | $/month | Oct 1, 2026 | [OE](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/OE-2026-Electric-Service.pdf) / [CEI](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/CEI-2026-Electric-Service.pdf) / [TE](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/TE-2026-Electric-Service.pdf) |
| Base Distribution Energy Charge (Sheet 10) | **4.0988¢** | **4.8397¢** | **3.6046¢** | ¢/kWh | Mar 1, 2026 | Same tariff PDFs |
| Rider NMB – Transmission *(Non-bypassable Delivery, Sheet 119)* | **2.8249¢** | **2.9134¢** | **2.5117¢** | ¢/kWh | Apr 1, 2026 | Same tariff PDFs |
| Rider SKT – State kWh Tax (Sheet 92) | **0.465¢ / 0.419¢ / 0.363¢** | **0.465¢ / 0.419¢ / 0.363¢** | **0.465¢ / 0.419¢ / 0.363¢** | ¢/kWh | Statutory | Same tariff PDFs |
| Rider PIPP *(replaces USF, ≤833k / >833k, Sheet 90)* | **0.46487¢** / 0.10461¢ | **0.32567¢** / 0.05680¢ | **0.44700¢** / 0.05610¢ | ¢/kWh | Oct 1, 2026 | Same tariff PDFs |
| Rider CCR – Customer Credit Recovery (Sheet 122) | **0.5904¢** | **0.2491¢** | **0.2838¢** | ¢/kWh | Jul 1, 2026 | Same tariff PDFs |
| Rider DSE1 – DSM & Energy Efficiency (Sheet 115) | **0.0874¢** | **0.0874¢** | **0.0874¢** | ¢/kWh | Jul 1, 2026 | Same tariff PDFs |
| Rider PIR – Phase-In Recovery (Sheet 125) | **0.0514¢** | **0.0445¢** | **0.0256¢** | ¢/kWh | Jul 1, 2026 | Same tariff PDFs |
| Rider EDR – Economic Dev. (Sec e + i, Sheet 116) | **0.0320¢** | **0.0320¢** | **0.0320¢** | ¢/kWh | Oct 1, 2026 | Same tariff PDFs |
| Rider DUN – Dist. Uncollectible (Sheet 99) | **0.0206¢** | **0.0283¢** | **-0.0107¢** | ¢/kWh | Oct 1, 2026 | Same tariff PDFs |
| Rider DRR – Delta Revenue Recovery (Sheet 96) | **0.0006¢** | **0.0006¢** | **0.0006¢** | ¢/kWh | Oct 1, 2026 | Same tariff PDFs |
| Rider PUR – PIPP Uncollectible (Sheet 109) | **-0.0062¢** | **-0.0134¢** | **-0.0060¢** | ¢/kWh | Oct 1, 2026 | Same tariff PDFs |
| Rider TSA – Tax Savings Adjustment (Sheet 91) | **-0.1026¢** | **-0.1054¢** | **-0.0831¢** | ¢/kWh | Mar 1, 2026 | Same tariff PDFs |
| Rider DCR – Delivery Capital Recovery (Sheet 124) | **0.0000¢** | **0.0000¢** | **0.0000¢** | ¢/kWh | Dec 1, 2026 | Same tariff PDFs |
| Zeroed Riders (LGR/OVEC, SGF, CRC, DSM, etc.) | **$0.00 / 0.0¢** | **$0.00 / 0.0¢** | **$0.00 / 0.0¢** | $/mo or ¢/kWh | Aug 2025 – Jan 2026 | Same tariff PDFs |
| **EFFECTIVE DELIVERY TOTAL (≤2,000 kWh/mo)** | **$7.799/mo + 8.52717¢/kWh** | **$7.382/mo + 8.86687¢/kWh** | **$8.264/mo + 7.35790¢/kWh** | $/mo + ¢/kWh | **Dec 2026** | [FE Ohio Sample Bills](https://www.firstenergycorp.com/help_center/billing_payment/bill_information/sample_bills/ohio-sample-bills.html) |

*(Grandfathered pre-2009 electric heating accounts receive Rider RDC winter credit `>500 kWh`: OE `-1.77¢`, CEI `-1.70¢`, TE `-1.76¢/kWh`.)*

---

### 2.4 Illinois (2 Investor-Owned Utilities — ComEd & Ameren Illinois)

#### Illinois Statewide & Municipal Electricity Taxes (Apply on Top of Utility Delivery)

| Tax / Fee | Value | Unit | Authority | Primary-Source URL |
| :--- | :--- | :--- | :--- | :--- |
| **Illinois State Sales Tax (ROT)** | **0%** (Exempt) | % | 35 ILCS 120/2(a) | [35 ILCS 120/2](https://www.ilga.gov/legislation/ilcs/fulltext?DocName=003501200K2) |
| **IL State Electricity Excise Tax** | • `0–2,000 kWh`: **0.330¢**<br>• `2,001–50,000 kWh`: **0.319¢**<br>*(8 higher C&I tiers down to 0.202¢ >20M kWh)* | ¢/kWh | 35 ILCS 640/2-4 | [35 ILCS 640/2-4](https://ilga.gov/documents/legislation/ilcs/documents/003506400K2-4.htm) / [IDOR Overview](https://tax.illinois.gov/research/taxinformation/excise/elecexcise.html) |
| **Municipal Utility Tax** *(e.g., City of Chicago Electricity Use Tax)* | **Statutory Max & Chicago rate:**<br>• `0–2,000 kWh`: **0.61¢**<br>• `2,001–50,000 kWh`: **0.40¢**<br>*(0¢ in unincorporated areas; lower proportional tiers in some towns)* | ¢/kWh | 65 ILCS 5/8-11-2; Chicago Mun. Code § 3-53-160 | [65 ILCS 5/8-11-2](https://www.ilga.gov/documents/legislation/ilcs/documents/006500050K8-11-2.htm) / [City of Chicago](https://www.chicago.gov/city/en/depts/fin/supp_info/revenue/tax_list/electricity_use_tax.html) |
| **Electricity Infrastructure Maintenance Fee (IMF)** *(City of Chicago >500k pop.; plus 3 tiny Ameren towns)* | • `0–2,000 kWh`: **0.53¢**<br>• `2,001–50,000 kWh`: **0.35¢**<br>*(Replaces municipal franchise cost % in Chicago)* | ¢/kWh | 35 ILCS 645/5-5(b)(1) | [35 ILCS 645/5-5](https://ilga.gov/Documents/legislation/ilcs/documents/003506450K5-5.htm) |

> **Illinois Transmission Confirmation:** For **both ComEd and Ameren Illinois**, Transmission is **inside the Price to Compare (Supply)** (`ComEd 1.690¢/kWh`, `Ameren 2.765¢/kWh`) and replaced by competitive suppliers (ARES). **Do NOT add transmission to Illinois delivery.**

---

#### 17. ComEd — Commonwealth Edison (Ill. C.C. No. 10: Rate RDS / Rate MRPP)

*(ComEd separates residential delivery into 4 classes: **SFNH** Single-Family Non-Electric Heat, **MFNH** Multi-Family Non-Electric Heat, **SFH** Single-Family Electric Space Heat, **MFH** Multi-Family Electric Space Heat. Base MYRP rates carry `& ADJ` percentage multipliers [TPAF `+6.551%`, RBAF `+0.7668%` to `+6.9810%`, DRAF `+0.6785%` Apr–Dec 2026, IDUFR `+0.90%`] plus fixed Rider RCA [`$0.80` EAC + `$0.05` Renewable/Coal + `~$0.06` RRTP] rolled into Customer Charge and `0.062¢/kWh` DG Rebate rolled into DFC. Primary sources: [ComEd 2026 Ratebook PDF](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt86ebee5fe6ed02f8/69fcac37bd54a663d59cfe0a/2026_Ratebook.pdf?branch=prod_alias), [ComEd Jan 2026 Residential Bill Insert PDF](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt3e0ca86b8d7fead8/69826454787b3dd5429100bf/07EXE137950_Res_bill_insert_7574_508.pdf?branch=prod_alias), [ComEd 2026 Index of Filings](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt51c693930a51fa85/6aec8ac71068be04c6c4852d/2026_Index_of_Filings.pdf).)*

| Charge / Rider (Tariff / Info Sheet) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | :--- | :--- | :--- | :--- |
| **Customer Charge** *(Base 2026 / Base 2027 / Jan 2026 Effective w/ ADJ & RCA)* (Sheet 64.1) | • **SFNH:** $13.26 / $13.48 / **$15.26** *(sample bill $15.55)*<br>• **MFNH:** $9.76 / $9.90 / **$11.51**<br>• **SFH:** $15.09 / $15.23 / **$18.18**<br>• **MFH:** $10.57 / $10.66 / **$12.95** | $/month | Jan 2026 / Jan 2027 *(Oct 2026 TPAF/DRAF/RBAF revisions **UNCONFIRMED**)* | [ComEd 2026 Ratebook](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt86ebee5fe6ed02f8/69fcac37bd54a663d59cfe0a/2026_Ratebook.pdf?branch=prod_alias) / [Bill Insert](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt3e0ca86b8d7fead8/69826454787b3dd5429100bf/07EXE137950_Res_bill_insert_7574_508.pdf?branch=prod_alias) |
| **Standard Metering Charge** *(Base 2026 / Base 2027 / Jan 2026 Eff.)* (Sheet 64.1) | • **SFNH:** $3.52 / $3.50 / **$3.81**<br>• **MFNH:** $3.52 / $3.50 / **$3.82**<br>• **SFH:** $3.52 / $3.50 / **$4.03**<br>• **MFH:** $3.52 / $3.50 / **$4.01** | $/month | Jan 2026 / Jan 2027 | Same as above |
| **Distribution Facilities Charge** *(Base 2026 / Base 2027 / Jan 2026 Eff. incl. 0.062¢ DG Rebate)* (Sheet 64.1 & 56) | • **SFNH:** 5.698¢ / 5.906¢ / **6.228¢**<br>• **MFNH:** 4.354¢ / 4.510¢ / **4.791¢**<br>• **SFH:** 2.712¢ / 2.811¢ / **3.165¢**<br>• **MFH:** 2.576¢ / 2.668¢ / **2.996¢** | ¢/kWh | Jan 2026 / Jan 2027 | Same as above |
| **IL Electricity Distribution Tax (IEDT)** (Sheet 64.1) | Base **0.124¢** *(Eff. Jan 2026: **0.126¢** SFNH/MFNH; 0.134¢ SFH; 0.133¢ MFH)* | ¢/kWh | Jan 2026 – Dec 2027 | Same as above |
| **Low-Income Discount Recovery** — Rider LIDR (Info Sheet 74) | **$1.35** *(Jan: $1.17; Feb–Mar: $1.22)* | $/month | Apr 2026 – Mar 2027 | [ComEd 2026 Ratebook](https://www.comed.com/cdn/assets/v3/assets/blt3ebb3fed6084be2a/blt86ebee5fe6ed02f8/69fcac37bd54a663d59cfe0a/2026_Ratebook.pdf?branch=prod_alias) |
| **Energy Efficiency Programs** — Rider EEPP (Info Sheet 38) | **0.369¢** | ¢/kWh | Jan – Dec 2026 | Same as above |
| **Renewable Portfolio Standard** — Rider REA (Info Sheet 36) | **0.502¢** *(Jun 2025–May 2026; 11th/12th Rev. eff. May/Aug 2026 **UNCONFIRMED**)* | ¢/kWh | Jun 2025–May 2026 *(post-May **UNCONFIRMED**)* | Same as above *(Note: Plug In IL's text citing "1.69¢" appears to be a copy-paste error duplicating Transmission)* |
| **Zero Emission Standard** — Rider ZEA (Info Sheet 37) | **0.189¢** *(Sep 2025–May 2026; 19th/20th Rev. eff. May/Aug 2026 **UNCONFIRMED**)* | ¢/kWh | Sep 2025–May 2026 *(post-May **UNCONFIRMED**)* | Same as above |
| **Carbon-Free Resource Adj. (CMC)** — Rider CFRA (Info Sheet 36.1) | **Monthly volatile credit/charge** *(Jan–May 2026: `-2.381¢` to `-6.414¢`; Oct–Dec 2026 **UNCONFIRMED**)* | ¢/kWh | Monthly *(program ends May 31, 2027)* | Same as above |
| **Energy Transition Assistance (CEJA)** — Rider ETAC (Info Sheet 39) | **0.084¢** | ¢/kWh | Jan – Dec 2026 | Same as above |
| **Coal to Solar Adj.** — Rider CTS (Info Sheet 63) | **0.009¢** *(May–Sep 2026; 10th Rev. eff. Sep 16, 2026 **UNCONFIRMED**)* | ¢/kWh | May – Sep 2026 | Same as above |
| **Environmental Cost Recovery** — Rider ECR (Info Sheet 8) | **0.009¢** *(Apr–Jul 2026; 54th Rev. eff. Jul 15, 2026 **UNCONFIRMED**)* | ¢/kWh | Apr – Jul 2026 | Same as above |
| **Franchise Cost Addition** — Rider FCA (Info Sheets 10–17) | **Varies by suburb** *(system avg **3.538%**; 0% in Chicago, which pays IMF instead)* | % of delivery | Jun 2026 – May 2027 | Same as above |

---

#### 18. Ameren Illinois (Ill. C.C. No. 1: Rate DS-1 / Rate PBR-R — Unified Across Zones I, II, III)

*(Unlike ComEd, Ameren Illinois does **not** have a Carbon Mitigation Credit / Rider CFRA, and ALL late-2026 and Jan 1, 2027 riders are confirmed directly from live `ameren.com` tariff sheets.)*

| Charge / Rider (Tariff Sheet) | Late 2026 Value | Jan 1, 2027 Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | ---: | :--- | :--- | :--- |
| Customer Charge (Base, Rate PBR-R Sheet 8.011) | **$7.42** | **$8.50** | $/month | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Meter Charge (Base, Sheet 8.011) | **$5.96** | **$6.36** | $/month | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Distribution Delivery — **Summer** (Jun–Sep, flat) | **7.811¢** | **8.009¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Distribution Delivery — **Non-Summer 0–800 kWh** (Oct–May) | **4.572¢** | **4.687¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Distribution Delivery — **Non-Summer >800 kWh** (Oct–May) | **2.427¢** | **2.488¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Rate PBR-R Annual Adjustment Factor (AAF) | **+3.65%** | **+2.06%** | % of base delivery | Jan 1, 2026 / Jan 1, 2027 | [PBR-R AAF PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aielrtpbrraaf.ashx) |
| Rider RBA – Revenue Balancing Adjustment | **+3.09%** | **+1.35%** | % of base delivery | Jan 1, 2026 / Jan 1, 2027 | [Rider RBA PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/distribution-delivery/aielhsrrdrba.ashx) |
| Supplemental Customer Charges (Statutory: `$0.80` EAC + `$0.05` Renew/Coal + `$0.04` PSP) | **+$0.89** | **+$0.89** | $/month | Aug 31, 2026 – ongoing | [Sheet 38 SCC PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aiel38otscc.ashx) |
| UCB / POR Program Charge *(added to Customer Charge)* | **-$0.99** | **$0.00** *(Jan–Mar 2027)* | $/month | Apr–Dec 2026 / Jan–Mar 2027 | [UCB/POR PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhsucbporpc.ashx) |
| Rider EUA – Delivery Uncollectible Adj. *(added to Cust. Chg)* | **-$0.27** | **-$0.27** *(thru May 2027)* | $/month | Jun 2026 – May 2027 | [Rider EUA PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/historical-eua-charges/aielhsrdeua626.ashx) |
| Rider CGC – Customer Generation Charge (DG Rebates) | **+$0.31** | **+$0.72** | $/month | Jan 1, 2026 / Jan 1, 2027 | [Rider CGC PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielotcgc.ashx) |
| Rider ESDA – Low-Income Discount Adjustment | **+$2.66** | **+$2.66** *(thru May 2027)* | $/month | Oct 2026 – May 2027 | [Rider ESDA PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/power-and-energy-supply/aigshsrdesda.ashx) |
| EDT Cost Recovery (Tax Additions Sheet 41.001) | **0.12567¢** | **0.12600¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rate PBR-R PDF](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aiel8rtpbrr.ashx) |
| Rider EE – Energy Efficiency | **0.64400¢** | **0.62200¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rider EE PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhsrdee.ashx) |
| Rider REA – Renewable Energy Adjustment (RPS) | **0.470¢** | **0.470¢** | ¢/kWh | Sep 2026 – current | [Rider REA PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielifrdrea.ashx) |
| Rider CEAC – Clean Energy Assistance (ZECs) | **0.071¢** | **0.071¢** *(thru May 2027)* | ¢/kWh | Sep 2026 – May 2027 | [Rider CEAC PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhsrdceac.ashx) |
| Rider ETAC – Energy Transition Assistance (CEJA) | **0.084¢** | **0.125¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rider ETAC PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielifrdetac.ashx) |
| Rider CSESC – Coal to Solar & Storage | **0.008¢** | **0.008¢** *(Jan–Mar)* / **0.009¢** *(Apr–Dec)* | ¢/kWh | Oct 2026 / Jan 2027 | [Rider CSESC PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhscsesc.ashx) |
| Rider USS – Utility-Owned Solar & Storage | **0.0097¢** | **0.0166¢** | ¢/kWh | Jan 1, 2026 / Jan 1, 2027 | [Rider USS PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhsrduss.ashx) |
| Rider EEA – MGP Environmental *(monthly; Zone I / II / III)* | **0.00976¢ / 0¢ / 0.00659¢** *(Dec 2026)* | **0.00832¢ / 0¢ / 0.02730¢** *(Jan 2027)* | ¢/kWh | Dec 2026 / Jan 2027 | [Zone I PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhseeai.ashx) / [Zone III PDF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielhseeaiii.ashx) |
| Rider EDITA (`0.00%`), Rider EF (~26 small towns), Rider IMF (3 towns), Rider PMRR (**UNCONFIRMED**) | **0.00%** *(typical)* | **0.00%** *(typical)* | % / varies | Jan 2026 – Jan 2027 | [Rider EDITA](https://www.ameren.com/-/media/rates/illinois/non-residential/electric-rates/distribution-delivery/aielifrdedita.ashx) / [Rider EF](https://www.ameren.com/-/media/rates/illinois/residential/electric-rates/other-charges/aielifrdef.ashx) |

---

### 2.5 Pennsylvania (7 Electric Distribution Companies / Rate Districts — Rate R / RS)

#### Pennsylvania Statewide Residential Electricity Taxes

| Tax / Fee | Value | Unit | Authority | Billing Treatment | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- | :--- |
| **PA Gross Receipts Tax (GRT)** | **5.9%** *(59 mills: 44 base + 15 RNR)* | % of gross receipts | 72 P.S. § 8101; 66 Pa. C.S. § 2810 | **ALREADY EMBEDDED** (`× 1.0627` gross-up) inside both EDC delivery/rider tariffs and utility PTC / EGS advertised offers. **Do NOT add 5.9% on top.** | [PA Dept of Revenue GRT](https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/corporation-taxes/gross-receipts-tax) / [PAPowerSwitch FAQ](https://www.papowerswitch.com/frequently-asked-questions/) |
| **PA State & Local Sales Tax** | **0%** (Exempt) | % | 72 P.S. § 7204(5); 61 Pa. Code § 32.25 | Residential electricity is fully exempt from 6% state, 1% Allegheny, and 2% Philadelphia sales tax. No municipal electric utility taxes. | [PA Dept of Revenue Sales Tax](https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/sales-use-and-hotel-occupancy-tax) |

> **PA Critical Modeling Rules:** (1) **PECO and PPL** publish **all-in** per-kWh Variable Distribution charges on their Rate R / RS tariff leaves that **already embed** per-kWh delivery riders — only apply STAS/STAC % and DSIC % on top. **Duquesne Light and FirstEnergy PA** publish **base-only** Rate RS charges — **add** all per-kWh/fixed riders on top before STAS % and DSIC %. (2) **Transmission:** PPL and Duquesne place 100% of Transmission in Supply/PTC (bypassable); PECO (`NBT 0.389¢`) and FirstEnergy PA (`DSS` incl. NMB) put standard NITS/TSC in Supply/PTC and Non-Market-Based Transmission in Delivery.

---

#### 19. PECO Energy Company (Rate R — Residence Service, Pa. P.U.C. No. 8)

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Fixed Distribution Service Charge *(includes `$0.04/mo` Consumer Ed)* | **$11.29** | $/month | Jul 1, 2026 (unchanged Jan 1, 2027) | [PECO Tariff No. 8 (Sup. 37)](https://www.peco.com/cdn/assets/v3/assets/blt1b5616c79bacadb4/bltc70b88d49d2a1491/6abbe397d463362a37c0f102/Current_Electric_tariff_eff_Oct_1_2026_(003).pdf?branch=prod_alias) |
| **Variable Distribution Charge — ALL-IN** *(already embeds riders indented below; becomes **10.304¢** eff. Jan 1, 2027 per Sup. 43)* | **10.303¢** (`$0.10303`) | ¢/kWh | **Dec 1, 2026** (Sup. 41) | [PA PUC Sup. 41](https://www.puc.pa.gov/pcdocs/1960169.pdf) / [Sup. 43 (Jan 2027)](https://www.puc.pa.gov/pcdocs/1963950.pdf) |
| *↳ Embedded: Implied Base Dist (`9.465¢`), NBT Non-Bypassable Trans (`+0.389¢`, eff. Dec 1), USFC (`+0.287¢`, 2027 **UNCONFIRMED**), Phase V EEPC (`+0.232¢`), NDCA (`-0.060¢`), ICUS (`-0.009¢`, $0 Jan 1, 2027), FARS (`-0.001¢`, $0 Jan 1, 2027)* | *(Embedded in 10.303¢)* | ¢/kWh | Jan–Dec 2026 | [Sup. 41](https://www.puc.pa.gov/pcdocs/1960169.pdf) / [Sup. 42](https://www.puc.pa.gov/pcdocs/1963937.pdf) |
| State Tax Adjustment Clause — STAC *(applied separately to distribution)* | **-0.04%** | % of dist | Jan 1, 2026 *(2027 **UNCONFIRMED**)* | [PECO Tariff No. 8 (p. 34)](https://www.peco.com/cdn/assets/v3/assets/blt1b5616c79bacadb4/bltc70b88d49d2a1491/6abbe397d463362a37c0f102/Current_Electric_tariff_eff_Oct_1_2026_(003).pdf?branch=prod_alias) |
| Distribution System Improvement Charge — DSIC *(applied to dist + STAC)* | **+1.05%** | % of dist + STAC | Oct 1, 2026 *(Q1 2027 **UNCONFIRMED**)* | [PECO Tariff No. 8 (p. 49)](https://www.peco.com/cdn/assets/v3/assets/blt1b5616c79bacadb4/bltc70b88d49d2a1491/6abbe397d463362a37c0f102/Current_Electric_tariff_eff_Oct_1_2026_(003).pdf?branch=prod_alias) |
| *(Ref. — Bypassable TSC inside 12.965¢ PTC)* | *0.995¢ (NOT Delivery)* | ¢/kWh | Dec 1, 2026 | [PA PUC Sup. 40](https://www.puc.pa.gov/pcdocs/1960168.pdf) |

---

#### 20. PPL Electric Utilities (Rate RS — Residential Service, Pa. P.U.C. No. 202)

*(New Tariff No. 202 effective Jul 1, 2026 per Docket `R-2025-3057164` rolled Smart Meter SMR2 & CER into base rates and reset DSIC to `0.00%`.)*

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (Fixed) | **$15.00** | $/month | Jul 1, 2026 | [PPL Tariff No. 202 (Sup. 4)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| **Distribution Energy Charge — ALL-IN** *(already embeds ACR 5, USR, SDER)* | **6.175¢** (`$0.06175`) | ¢/kWh | **Oct 1, 2026** | [PPL Tariff No. 202 (p. 31)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| *↳ Embedded: Implied Base Dist (`4.782¢`), USR Universal Service (`+1.024¢`), SDER Storm Damage (`+0.190¢`, eff. Oct 1), ACR 5 Act 129 Phase V (`+0.179¢`)* | *(Embedded in 6.175¢)* | ¢/kWh | Jan–Oct 2026 | [PPL Tariff No. 202 (pp. 20, 26F, 29D)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| State Tax Adjustment Surcharge — STAS Part 1 *(Distribution)* | **+0.008%** | % of dist | Jul 1, 2026 *(2027 **UNCONFIRMED**)* | [PPL Tariff No. 202 (p. 19)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| STAS Part 2 *(Non-distribution / PTC)* | **+0.001%** | % of non-dist | Jan 1, 2026 | [PPL Tariff No. 202 (p. 19)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| Distribution System Improvement Charge — DSIC | **0.00%** | % of dist | Oct 1 – Dec 31, 2026 | [PPL Tariff No. 202 (p. 28)](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/October/402master4_posted-10-2-26.pdf) |
| *(Ref. — Bypassable TSC incl. NMB inside 14.428¢ PTC)* | *4.295¢ (NOT Delivery)* | ¢/kWh | Dec 1, 2026 | [PPL Dec 1, 2026 PTC PDF](https://www.pplelectric.com/site/-/media/PPLElectric/At-Your-Service/Docs/Current-Electric-Tariff/2026/November/PTC_Effective-Date_12-01-26.pdf) |

---

#### 21. Duquesne Light Company (Rate RS — Residential Service, Pa. P.U.C. No. 25)

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge (Fixed) | **$13.00** | $/month | Dec 20, 2024 (Docket R-2024-3046523) | [PA PUC Sup. 85](https://www.puc.pa.gov/pcdocs/1859015.pdf) |
| Base Distribution Energy Charge *(base only; riders added on top)* | **8.2479¢** | ¢/kWh | Dec 20, 2024 | [PA PUC Sup. 85](https://www.puc.pa.gov/pcdocs/1859015.pdf) |
| Rider No. 5 – Universal Service Charge (USC, non-CAP) | **+1.599¢** | ¢/kWh | Jan 1 – Dec 31, 2026 *(2027 Sup. 112 **UNCONFIRMED**)* | [PA PUC Sup. 97](https://www.puc.pa.gov/pcdocs/1904364.pdf) |
| Rider No. 15A – Phase V EE&C Surcharge (EEC V) | **+0.170¢** | ¢/kWh | Jun 1, 2026 | [PA PUC Sup. 104](https://www.puc.pa.gov/pcdocs/1927034.pdf) |
| Rider No. 20 – Smart Meter Charge (`$0.00`) & Rider No. 1 – RMES (`$0.00`) | **$0.00** | $/month | Jun–Jul 2026 | [SMC Letter](https://www.puc.pa.gov/pcdocs/1936650.pdf) / [RMES Letter](https://www.puc.pa.gov/pcdocs/1927162.pdf) |
| *Subtotal Pre-% Variable Delivery* | *10.0169¢* | *¢/kWh* | *Dec 2026* | *Sum: 8.2479 + 1.599 + 0.170* |
| Rider No. 10 – STAS Part 1 *(Distribution; Part 2 = 0.0000%)* | **-0.0964%** | % of dist | Jan 1, 2026 *(2027 **UNCONFIRMED**)* | [PA PUC Sup. 98](https://www.puc.pa.gov/pcdocs/1908047.pdf) |
| Rider No. 22 – DSIC | **+3.36%** | % of net dist | Oct 1 – Dec 31, 2026 *(Q1 2027 **UNCONFIRMED**)* | [PA PUC Sup. 110](https://www.puc.pa.gov/pcdocs/1950968.pdf) |
| *(Ref. — Appendix A TSC: 100% Bypassable / inside PTC)* | *Jun 1, 2026 Sup. 105 **UNCONFIRMED** (was 2.4048¢ Dec 2024; NOT Delivery)* | ¢/kWh | Jun 1, 2026 | [PA PUC Sup. 85](https://www.puc.pa.gov/pcdocs/1859015.pdf) / [Sup. 111 PTC](https://www.puc.pa.gov/pcdocs/1953124.pdf) |

---

#### 22–25. FirstEnergy Pennsylvania Electric Company (FE PA — Met-Ed, Penelec, Penn Power & West Penn Power Rate Districts, Tariff Pa. P.U.C. No. 1, Rate RS)

*(Effective Jan 1, 2024, all 4 utilities consolidated into FE PA under unified Tariff No. 1 with 4 Rate Districts; latest base rate case `R-2024-3047068` eff. Jan 1, 2025. All riders below are **added on top** of Base Rate RS. Primary source for all rows: [FE PA Retail Tariff PDF (thru Sup. 40, eff. Oct 1, 2026)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/PA/tariffs/fe-pa-retail-tariff.pdf) and [Sup. 41 Dec 1, 2026 PTC PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/PA/tariffs/FE%20PA%20Supp.%20No%2041%20PTC%20and%20HPS%20Rider%20Changes%2012-1-2026.pdf).)*

| Charge / Rider (Tariff Page) | Met-Ed | Penelec | Penn Power | West Penn Power | Unit | Effective Date |
| :--- | ---: | ---: | ---: | ---: | :--- | :--- |
| Base Customer Charge (p. 61) | **$11.25** | **$11.25** | **$11.00** | **$9.00** | $/month | Jan 1, 2025 |
| Smart Meter Tech. Charge — SMT-C (p. 198) *(⚠️ WP is per-kWh!)* | **+$0.06/mo** | **+$0.05/mo** | **+$0.03/mo** | **+0.002¢/kWh** | $/mo *(WP: ¢/kWh)* | Jan 1, 2026 *(2027 **UNCONFIRMED**)* |
| Base Distribution Energy Charge (p. 61) | **5.138¢** | **6.815¢** | **5.480¢** | **4.306¢** | ¢/kWh | Jan 1, 2025 |
| Universal Service Cost — USC (p. 185) | **+1.283¢** | **+1.844¢** | **+1.236¢** | **+1.058¢** | ¢/kWh | Jan 1 – Dec 31, 2026 *(2027 **UNCONFIRMED**)* |
| Phase V EE&C Charge (p. 194) | **+0.215¢** | **+0.222¢** | **+0.189¢** | **+0.224¢** | ¢/kWh | Jun 1, 2026 – May 31, 2027 |
| Default Service Support — DSS *(Non-bypassable: UE + **NMB Trans**, p. 213)* | **+0.546¢** | **+0.375¢** | **+0.116¢** | **+0.606¢** | ¢/kWh | Jun 1, 2026 |
| LED Conversion Charge — LEDC (p. 245) | **+0.013¢** | **+0.007¢** | **+0.009¢** | **+0.007¢** | ¢/kWh | Apr 1, 2026 – Mar 31, 2027 |
| Solar PV (SPVRC, p. 231) & TCJA (p. 183) | **0.000¢ / 0%** | **0.000¢ / 0%** | **0.000¢ / 0%** | **N/A / 0%** | ¢/kWh / % | Jun 2025 / Jan 2026 |
| **Subtotal Pre-% Fixed / Volumetric Delivery** | **$11.31/mo + 7.195¢/kWh** | **$11.30/mo + 9.263¢/kWh** | **$11.03/mo + 7.030¢/kWh** | **$9.00/mo + 6.203¢/kWh** | $/mo + ¢/kWh | **Dec 2026** |
| DSIC Rider (p. 239) | **+2.02%** | **+2.70%** | **+2.40%** | **+0.75%** | % of dist | Oct 1 – Dec 31, 2026 *(Q1 2027 **UNCONFIRMED**)* |
| State Tax Adjustment Surcharge — STAS (p. 182) | **-0.02%** | **-0.02%** | **-0.01%** | **0.00%** | % of bill | Jan 1, 2026 *(2027 **UNCONFIRMED**)* |
| *(Ref. — Bypassable PTC incl. NITS & 5.9% GRT, Sup. 41 p. 203)* | *14.422¢†* | *13.564¢* | *13.893¢* | *12.386¢* | ¢/kWh | Dec 1, 2026 – May 31, 2027 |

*†Note: FE PA Supplement No. 41 prints Met-Ed PTC as `14.422¢/kWh`, whereas the Nov 30, 2026 PA PUC press release cited in `default-rates.json` printed `14.442¢/kWh` (0.02¢ discrepancy).*

---

### 2.6 Maryland (4 Investor-Owned Utilities — Schedule R Standard Residential)

#### Maryland Statewide & County Residential Electricity Taxes / Statutory Surcharges

| Tax / Fee | Jurisdiction | Value | Unit | Authority / Effective Date | Primary-Source URL |
| :--- | :--- | ---: | :--- | :--- | :--- |
| **MD State Sales & Use Tax** | Statewide | **0%** (Exempt) | % | Md. Code, Tax-Gen. § 11-207 (6% exempt for res.) | [MD Tax-Gen. § 11-207](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gtg&section=11-207&enactments=false) |
| **MD Electric Delivery / Franchise Tax** | Statewide | **$0.00062** (0.062¢) | $/kWh | Md. Code, Tax-Gen. §§ 8-402.1, 8-403(b) | [MD Tax-Gen. § 8-403](https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gtg&section=8-403&enactments=false) |
| **MD Public Service Co. Gross Receipts Tax** | Statewide | **2.0%** *(Pepco bills **2.0408%** separately on T&D; Delmarva & PE embed in base/riders; BGE display **UNCONFIRMED**)* | % | Md. Code, Tax-Gen. § 8-403(a) | [Pepco Master Tariff (p. 9)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| **MD Environmental Surcharge (PPRP)** | Statewide | **≤ $0.00015** *(FY27: Pepco `$0.000150`, Delmarva `$0.000150`, PE `$0.000149`, BGE **UNCONFIRMED**)* | $/kWh | Md. Code, Pub. Util. § 7-203 (FY27 eff. Jul 1, 2026) | [MD Pub. Util. § 7-203](https://mgaleg.maryland.gov/mgawebsite/laws/StatuteText?article=gpu&section=7-203) |
| **Electric Universal Service Program (EUSP)** | Statewide | **$0.32** | $/month | MD PSC Order 89015 (Jun 2019 – current) | [BGE Rider 3 PDF](https://www.bge.com/cdn/assets/v3/assets/blt71bfe6e8a1c2d265/blt3c6680987cbdeb5f/Rdr_3.pdf) |
| **Montgomery County Fuel-Energy Tax** | Montgomery Co. *(Pepco/BGE/PE)* | **$0.01106** statutory / **$0.0113242** grossed up (Pepco Rider MCS) | $/kWh | Form FET-2027-B (FY27 eff. Jul 1, 2026) | [MoCo FY27 Form](https://assets.montgomerycountymd.gov/files/2026-06/FY2027PublicUtilityReturnFillable_0.pdf) / [Pepco Surcharges PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blt6afbc02ddcc5eacf/6a45513583e4e82736c79df7/Pepco_MD_Other_Surcharges_-_072026_.pdf?branch=prod_alias) |
| **Prince George's County Energy Tax** | Prince George's Co. *(Pepco/BGE)* | **$0.016426** (1.6426¢) | $/kWh | PG Co. FY27 Operating Budget (eff. Jul 1, 2026) | [PG Co. FY27 Budget PDF](https://www.princegeorgescountymd.gov/sites/default/files/media-document/Operating%20Budget%20-%20April%203,%202026.pdf) / [Pepco Surcharges PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blt6afbc02ddcc5eacf/6a45513583e4e82736c79df7/Pepco_MD_Other_Surcharges_-_072026_.pdf?branch=prod_alias) |
| **Baltimore City Energy Tax** | Baltimore City *(BGE)* | **$0.003588** (0.3588¢) | $/kWh | FY27 eff. Jul 1, 2026 – Jun 30, 2027 (CPI-indexed) | [Baltimore City BBMR Tax Rates](https://www.baltimorecity.gov/bbmr/city-tax-rates) |
| **Other Major MD Counties** *(Balt. Co., Anne Arundel, Howard, Frederick, Eastern Shore)* | Other MD counties | **$0.00** *(no residential electric energy tax confirmed)* | $/kWh | Verified absent from utility tax riders | Utility tariff books below |

> **Maryland Transmission Confirmation:** For **ALL 4 Maryland IOUs**, **Transmission is bundled into Standard Offer Service (SOS / Supply)** and replaced by competitive suppliers — **do NOT include Transmission in Maryland Delivery.**

---

#### 26. Baltimore Gas and Electric — BGE (Schedule R, Electric P.S.C. Md. E-6)

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge *(MRP Rate Year 3; pending Case No. 9888)* | **$10.00** | $/month | Jan 1, 2026 | [BGE Schedule R PDF](https://azure-na-assets.contentstack.com/v3/assets/blt71bfe6e8a1c2d265/blt10129d1f47260cd7/P3_SCH_R.pdf) |
| Universal Service Charge — EUSP (Rider 3) | **$0.32** | $/month | Jun 2019 – current | [BGE Rider 3 PDF](https://www.bge.com/cdn/assets/v3/assets/blt71bfe6e8a1c2d265/blt3c6680987cbdeb5f/Rdr_3.pdf) |
| Base Distribution Charge *(flat year-round)* | **4.859¢** (`$0.04859`) | ¢/kWh | Jan 1, 2026 | [BGE Schedule R PDF](https://azure-na-assets.contentstack.com/v3/assets/blt71bfe6e8a1c2d265/blt10129d1f47260cd7/P3_SCH_R.pdf) |
| EmPOWER Maryland Charge *(Riders 2, 15, 26: EE `1.097¢` + DR `0.198¢` + PTR `0.015¢`)* | **+1.310¢** | ¢/kWh | Jan 2026 | [BGE POLR & Misc Charges PDF](https://azure-na-assets.contentstack.com/v3/assets/blt71bfe6e8a1c2d265/blte65b1dd8c5037101/6aea4c0d81bf5329b4901d33/POLR_Rates_PTC_MiscCharges.pdf) |
| Rider 16 – MYP Adjustment Rider | **+0.086¢** | ¢/kWh | Feb 1, 2026 – Dec 31, 2027 | [BGE Rider 16 PDF](https://azure-na-assets.contentstack.com/v3/assets/blt71bfe6e8a1c2d265/blt722af29653644b4e/Rdr_16_17.pdf) |
| Rider 10 – Administrative Cost Adjustment *(credit to all delivery)* | **-0.108¢** | ¢/kWh | Oct 2026 – Jan 2027 | [BGE Rate Adj Chart PDF](https://www.bge.com/cdn/assets/v3/assets/blt71bfe6e8a1c2d265/bltf75afad89af14ef3/6acce6326214c42d62238ff5/POLR_RateAdjustmentChart_1.pdf?branch=prod_alias) |
| Rider 25 – Monthly Rate Adjustment *(Decoupling / BSA)* | **-0.173¢** *(Oct 2026; varies monthly, ±10% cap)* | ¢/kWh | Monthly | [BGE Rider 25 PDF](https://www.bge.com/cdn/assets/v3/assets/blt71bfe6e8a1c2d265/blt2d3688415bcd64de/6abe7cc5417fa7621bc4d271/Rider25.pdf?branch=prod_alias) |
| Franchise / Delivery Tax (`0.062¢`) + Env. Surcharge (`≤0.015¢` FY27 exact **UNCONFIRMED**) | **~0.077¢** | ¢/kWh | Statutory / Jul 1, 2026 | [BGE Rider 3 PDF](https://www.bge.com/cdn/assets/v3/assets/blt71bfe6e8a1c2d265/blt3c6680987cbdeb5f/Rdr_3.pdf) |
| Rider 34 – Base Distribution Revenue Offset | **UNCONFIRMED** | ¢/kWh | Eff. Jan 1, 2027 (Sup. 758) | [BGE Schedule R PDF](https://azure-na-assets.contentstack.com/v3/assets/blt71bfe6e8a1c2d265/blt10129d1f47260cd7/P3_SCH_R.pdf) |
| **DELIVERY SUBTOTAL (excl. monthly BSA & county tax)** | **$10.32/mo + ~6.224¢/kWh** *(+0.3588¢ Balt. City / +1.6426¢ PG / +1.106¢ MoCo)* | $/mo + ¢/kWh | **Oct–Dec 2026** | *(Ref. SOS Supply incl. Trans: **15.190¢** excl. Rider 8 / **14.140¢** incl. -1.050¢ Rider 8, Oct 2026–Jan 2027)* |

---

#### 27. Pepco Maryland (Schedule R, Electric P.S.C. Md. No. 1)

> **⚠️ Case No. 9820 / Order No. 92607 (Aug 28, 2026) Note:** Approved `$50.946M` increase (+5.19% avg Sch R distribution bill), unified Schedules R & R-TM, and confirmed **`$8.67/mo`** Customer Charge. Final post-Order compliance volumetric Summer/Winter ¢/kWh leaf and Nov–Dec 2026 Rider RDM are **UNCONFIRMED** (pre-Order volumetric tariff leaf shown below).

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge *(Order 92607 approved; prior leaf `$8.44`)* | **$8.67** | $/month | Order 92607 (Aug 28, 2026) | [MD PSC Order 92607 PDF (p. 139)](https://psc.maryland.gov/wp-content/uploads/2026/08/Order_PepcoRateAdj-9820.pdf) |
| Rider USC – Universal Service Charge (EUSP) | **$0.32** | $/month | Jul 2019 – current | [Pepco Master Tariff PDF (p. 84)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| Base Distribution Charge — **Seasonal** *(Pre-Order 92607 leaf; final post-Order compliance leaf **UNCONFIRMED**, ~+5.19% avg dist)* | • **Summer (Jun–Oct):** **8.760¢**<br>• **Winter (Nov–May):** **4.328¢** | ¢/kWh | Pre-Order Apr 2024 – Oct 2026 *(post-Order TBD)* | [Pepco Master Tariff PDF (p. 8)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| Rider E-MD – EmPOWER Maryland | **+2.0618¢** | ¢/kWh | Jan 2026 | [Pepco Master Tariff PDF (p. 114)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| Rider MYP Adjustment | **+0.1680¢** | ¢/kWh | May 1, 2026 – Apr 30, 2027 | [Pepco Master Tariff PDF (p. 153)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| Rider AC – Administrative Credit | **-0.1250¢** | ¢/kWh | Oct 2026 – Jan 2027 | [Pepco Admin Credit Oct 2026 PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blteda6ce8aea39a7c0/6abd91df9c17130cafc66f32/Pepco_MD_Admin_Credit_-_102026_.pdf?branch=prod_alias) |
| Rider BSA – Bill Stabilization Adjustment *(monthly)* | **+0.4347¢** *(Oct 2026; Sep: `-0.7579¢`, ±10% cap)* | ¢/kWh | Monthly | [Pepco BSA Oct 2026 PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blt048e03b25e5de0cf/6abfc95f15d5b747d1b1848e/Pepco_MD_BSA_-_102026.pdf?branch=prod_alias) |
| Rider DT (`0.0620¢`) + Rider MES Env. Surcharge (`0.0150¢`) | **+0.0770¢** | ¢/kWh | Statutory / Jul 1, 2026 | [Pepco Other Surcharges Jul 2026 PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blt6afbc02ddcc5eacf/6a45513583e4e82736c79df7/Pepco_MD_Other_Surcharges_-_072026_.pdf?branch=prod_alias) |
| **Gross Receipts Tax Surcharge** *(UNIQUE to Pepco MD)* | **+2.0408%** | % of T&D | Active (Sch. R p. 3.1) | [Pepco Master Tariff PDF (p. 9)](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| Zero / Unconfirmed Riders: DRS (`0¢`), GRC (`0¢`), ERR (`0¢`), RDM (`[TBD]`), RRC (RGGI quarterly credit **UNCONFIRMED**) | **0¢ / UNCONFIRMED** | — | Late 2026 | [Pepco Master Tariff PDF](https://www.pepco.com/cdn/assets/v3/assets/bltbb7c204688a1a6a8/blte8a580e4cc79e2c4/6abad89015d5b7d18eb100f3/9232_AND_9761_Pepco_MD_CURRENT_CLEAN_Admin_Ch_.pdf?branch=prod_alias) |
| **DELIVERY SUBTOTAL (pre-Order 92607 vol, pre-GRT, excl. BSA & county tax)** | **$8.99/mo + 10.942¢ (S) / 6.510¢ (W)** *(+2.0408% GRT; +1.13242¢ MoCo or +1.6426¢ PG Co.)* | $/mo + ¢/kWh | **Late 2026** | *(Ref. SOS Supply incl. Trans before PCA: **14.688¢/kWh** Oct 2026–May 2027)* |

---

#### 28. Delmarva Power Maryland (Schedule R, P.S.C. Md. No. 12)

| Charge / Rider | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Customer Charge *(MRP Rate Year 3)* | **$9.43** | $/month | Jan 1, 2025 – current | [Delmarva MD Master Tariff PDF (Leaf 45)](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| Rider USP – Universal Service Program (EUSP) | **$0.32** | $/month | Jan 2023 – current | [Delmarva MD Master Tariff PDF (Leaf 115)](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| Base Distribution Charge *(flat year-round; seasonality phased out by RY3)* | **7.1482¢** (`$0.071482`) | ¢/kWh | Jan 1, 2025 – current | [Delmarva MD Master Tariff PDF (Leaf 45)](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| Rider E-MD – EmPOWER Maryland | **+2.0055¢** | ¢/kWh | Jan 2026 | [Delmarva MD Master Tariff PDF (Leaf 132)](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| Rider AC – Administrative Credit | **-0.1380¢** *(Jun–Sep 2026; Oct 2026 update **UNCONFIRMED**)* | ¢/kWh | Jun 1, 2026 | [Delmarva Admin Credit Jun 2026 PDF](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/blt919c5f716ed2f78e/6a1dd7ff7b55fc6178519f62/DPL_MD_Admin_Credit_-_062026_.pdf?branch=prod_alias) |
| Rider BSA – Bill Stabilization Adjustment *(monthly)* | **-0.2557¢** *(Sep 2026; Aug: `+0.2305¢`; Oct–Dec **UNCONFIRMED**)* | ¢/kWh | Monthly | [Delmarva BSA Sep 2026 PDF](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltbc8859786ea995d7/6a8ef4adc8beba33e16a505d/DPL_MD_BSA_-_092026.pdf?branch=prod_alias) |
| Franchise / Delivery Tax (`0.0620¢`) + Env. Surcharge (`0.0150¢`) | **+0.0770¢** | ¢/kWh | Statutory / Sep 1, 2026 leaf | [Delmarva MD Master Tariff PDF (Leaf 45)](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| Zero / Expired Riders: DRS (`0¢`), GRC (`0¢`), MYP Adj (`-$0.000256` expired Jun 30, 2026; H2 **UNCONFIRMED**), RRC (RGGI **UNCONFIRMED**) | **0¢ / UNCONFIRMED** | — | Aug 2026 | [Delmarva MD Master Tariff PDF](https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/bltefc1a0bec7ba2be7/6a8ef5ad7289dd0ff6377526/2026-08-20_MASTER_DPL_MD_Tariff_Book.pdf?branch=prod_alias) |
| **DELIVERY SUBTOTAL (excl. monthly BSA)** | **$9.75/mo + 9.0927¢/kWh** | $/mo + ¢/kWh | **Sep 2026** | *(Ref. SOS Supply incl. Trans before PCA: **13.228¢/kWh** Oct 2026–May 2027; Sep PCA was `+1.0245¢`)* |

---

#### 29. Potomac Edison — FirstEnergy Maryland (Schedule R, Electric P.S.C. Md. No. 54)

*(Potomac Edison has **NO BSA / revenue decoupling**. Pending base distribution rate case **Case No. 9904** with final order expected in 2027. Primary source for all rows: [Potomac Edison Retail Tariff PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf).)*

| Charge / Rider (Tariff Page) | Value | Unit | Effective Date | Primary-Source URL |
| :--- | ---: | :--- | :--- | :--- |
| Fixed Distribution / Customer Charge (Page 6) | **$6.00** | $/month | Current (pending Case 9904) | [Potomac Edison Tariff PDF (p. 63)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Universal Service Program — EUSP (Page 5) | **$0.32** | $/month | Jun 2019 – current | [Potomac Edison Tariff PDF (p. 51)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Variable Distribution Charge *(flat year-round, Page 6)* | **2.287¢** (`$0.02287`) | ¢/kWh | Current (pending Case 9904) | [Potomac Edison Tariff PDF (p. 63)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| EmPOWER MD Surcharge (Page 5-5) | **+1.376¢** | ¢/kWh | Jan 1, 2026 | [PE 2026 EmPOWER PDF](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/pending-tariff-revisions/PE-2026-EmPOWER-Surcharge.pdf) |
| Cogeneration PURPA Project Termination Surcharge (Page 5-1) | **+0.806¢** | ¢/kWh | Jan 1, 2026 (Case 8797) | [Potomac Edison Tariff PDF (p. 52)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Grid Programs Surcharge (Page 5-11) | **+0.077¢** | ¢/kWh | **Nov 15, 2026** | [Potomac Edison Tariff PDF (p. 62)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Franchise / Delivery Tax (`0.0620¢`, Page 5-2) + Env. Surcharge (`0.0149¢`, Page 5-4) | **+0.0769¢** | ¢/kWh | Statutory / Jul 1, 2026 | [Potomac Edison Tariff PDF (pp. 53, 55)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Administrative Credit (Page 5-8) | **UNCONFIRMED** *(website-posted; updates Jan/Jun/Oct)* | ¢/kWh | Periodic | [Potomac Edison Tariff PDF (p. 59)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| Montgomery County Local Tax *(western MoCo only, Page 5-3)* | `~1.132¢` *(formula grossed up from `$0.01106`; exact PE decimal **UNCONFIRMED**)* | ¢/kWh | Jul 1, 2026 | [Potomac Edison Tariff PDF (p. 54)](https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/maryland/tariffs/PotomacEdisonRetailTariff.pdf) |
| **DELIVERY SUBTOTAL (before Admin Credit & MoCo tax)** | **$6.32/mo + 4.6229¢/kWh** | $/mo + ¢/kWh | **Nov 15, 2026** | *(Ref. Tariff SOS Supply + Trans: `10.605¢` Non-Summer / `11.220¢` Summer before ECA; FirstEnergy web page lists `12.433¢`)* |

---

## 3. Free Data Sources, Machine-Readability & Update Schedules

### 3.1 National Free APIs & Bulk Datasets

| Source | Endpoint / Download URL | Auth & Cost | Update Cadence & Lag | Strengths & Critical Limitations for Power Plan Check |
| :--- | :--- | :--- | :--- | :--- |
| **EIA API v2 — Retail Sales** *(EPM Tables 5.6.A & 5.6.B + Annual)* | `https://api.eia.gov/v2/electricity/retail-sales/data/` (`facets[sectorid][]=RES`) | Free API key (`eia.gov/opendata/`); <9,000 req/hr, 5,000 rows/req | **Monthly** (~2-mo lag) & **Annual** | **Best automated cross-check & typical-usage feed.** Returns state-level `price`, `revenue`, `sales`, and `customers`. Replaces the discontinued Table T5.a by computing `sales / customers / 12` (kWh/mo) and `revenue / customers / 12` ($/mo). **Limitation:** State-level only (no utility breakdown). |
| **Form EIA-861 Annual Bulk ZIP** (`Sales_Ult_Cust`) | `https://www.eia.gov/electricity/data/eia861/` | None (direct ZIP/XLSX) | **Annual** (Early Aug; Final **Oct**, ~10-mo lag; final 2025 released Oct 7, 2026) | Gives **utility-specific** residential customers, MWh, and revenue → exact utility average monthly kWh & all-in/delivery ¢/kWh! **Deregulated Trap:** Separates rows into *Bundled*, *Delivery-Only*, and *Energy-Only* schedules; must sum Bundled + Delivery-Only for customer/kWh totals without double-counting Energy-Only supplier rows. |
| **EIA RECS** (Residential Energy Consumption Survey) | 2020 State Table `CE2.1.ST`: `https://www.eia.gov/consumption/residential/data/2020/state/xls/CE2.1.ST.xlsx` & End-Use `CE4.6`: `https://www.eia.gov/consumption/residential/data/2020/` | None (direct XLSX) | Every 4–5 years (**2024 RECS** housing chars released Mar/May 2026; **2024 Consumption & Expenditures due Spring 2027**) | Best free primary source for **housing-type and electric-heat vs. gas-heat usage presets** (apartment vs. single-family vs. electric heating multipliers) to upgrade `lib/cost.js`'s rounded profiles. *(Exact 2020 `CE2.1.ST` kWh/household cells were **UNCONFIRMED** from search snippets — read directly from the XLSX.)* |
| **OpenEI U.S. Utility Rate Database (URDB)** | REST: `https://api.openei.org/utility_rates?version=8` <br>Bulk CSV: `https://apps.openei.org/USURDB/download/usurdb.csv.gz` <br>Bulk JSON: `https://apps.openei.org/USURDB/download/usurdb.json.gz` | Free NREL/OpenEI API key (bulk needs no key); open CC0/DOE terms | ~**Annual** refresh by NREL/ISU for major IOUs (~70% U.S. load) + crowd-sourced | **NOT suitable as primary live delivery source.** Explicitly **excludes state/local taxes** by design, **omits or lags dynamic/quarterly riders** (PA DSIC, OH ESP riders, TX TCRF, MD BSA, IL CFRA), and unevenly mixes bundled vs. delivery-only tariffs in deregulated states. Useful only as a structural fallback/sanity check (fixed charges & tier breakpoints). |
| **Catalyst Cooperative PUDL** (EIA-861 + FERC Form 1 Sched. 304) | `https://catalyst.coop/` (Parquet / SQLite / Zenodo) | None (open-source) | **Annual** (~1-yr lag) | Cleanly normalized EIA-861 + FERC Form 1 `core_ferc1__yearly_sales_by_rate_schedules_sched304` (post-2020 XBRL revenue/kWh by individual rate schedule, e.g., Rate R-1 vs. R-2). Great annual validation benchmark. |

#### Confirmed Typical Residential Monthly Usage by State (EIA Final Table T5.a — 2024 Edition)

*(EIA discontinued the standalone Table T5.a report after the 2024 edition published Oct 7, 2025; 2025 final state averages from the Oct 7, 2026 EIA-861 release are **UNCONFIRMED** via web snippets and should be pulled directly from EIA API v2 `retail-sales`.)*

| State | 2024 Avg. Monthly Consumption | 2024 Avg. All-In Price | 2024 Avg. Monthly Bill | 2020 RECS Electricity Share of Home Energy |
| :--- | ---: | ---: | ---: | ---: |
| **Texas (TX)** | **1,096 kWh/mo** | 14.94¢/kWh | $163.72 *(mirror; 1,096×14.94¢ = $163.74)* | 69% (10.26M homes) |
| **Maryland (MD)** | **929 kWh/mo** | 17.86¢/kWh | $165.87 | 52% (2.28M homes) |
| **Ohio (OH)** | **846 kWh/mo** | 15.99¢/kWh | $135.16 | 37% (4.74M homes) |
| **Pennsylvania (PA)** | **817 kWh/mo** | 17.77¢/kWh | $145.17 | 39% (5.13M homes) |
| **Illinois (IL)** | **693 kWh/mo** | 15.87¢/kWh | $109.99 | 29% (4.90M homes) |
| **Massachusetts (MA)** | **570 kWh/mo** | 29.35¢/kWh | $167.20 | 28% (2.71M homes) |

---

### 3.2 State-Specific Free Delivery Data Feeds & Automation Feasibility

| State | Best Free Machine-Readable / Regularly Published Delivery Sources | Weekly GitHub Actions Automation Verdict |
| :--- | :--- | :--- |
| **TX** | **PUCT Monthly TDU Rate Reports** (`https://ftp.puc.texas.gov/public/puct-info/industry/electric/rates/tdr/tdu/`) + stable permalink tariff PDFs for Oncor & CenterPoint + Power to Choose CSV (`ExportToCsv`) for LP&L EFL cross-check + TX Comptroller HTML tax tables (`cities.php`, `spd-levy.php`). | **HIGH (Already automated in `tools/fetch-tdu.js`).** Upgrade: parse Oncor/TNMP tariff PDFs (or maintain a tiny expiring-rider override table) so Dec-only `Rider MG` & expiring `Rider IS` don't inflate 12-month projections. Note `mylubbock.us` WAF blocks headless `curl`. |
| **MA** | **Direct Utility Rate Summary PDFs — ALL TESTED HTTP 200:**<br>• Eversource: `eversource.com/docs/default-source/rates-tariffs/{ema-greater-boston,wma}-rates.pdf`<br>• National Grid: `nationalgridus.com/media/pdfs/billing-payments/tariffs/mae/{meco_delivery,nant_delivery}.pdf` *(bypasses `nationalgrid.com` 403 HTML block!)*<br>• Unitil: `unitil.com/sites/default/files/2024-01/MA-Residential-Electric-Rates.pdf` (updated in-place!) | **HIGH (Direct PDF parseable with `pdftotext -layout`).** Only 4 stable permalink PDFs cover 100% of MA IOU delivery + heat pump rates! Verify `Content-Type: application/pdf` on Eversource (invalid slugs soft-200 HTML). |
| **OH** | • **AEP Ohio:** Monthly Excel workbook `Ohio_Power_Rate_MMDDYYYY.xlsx` + `Month_YYYY_Ohio_Power_Tariff_Book.pdf` (`aepohio.com/company/about/rates/`)<br>• **FirstEnergy (OE/CEI/TE):** Stable annual PDFs `{OE,CEI,TE}-2026-Electric-Service.pdf` (updated in-place)<br>• **AES Ohio:** `aes-ohio.com/rates-tariffs` (individual sheet PDFs + index)<br>• **Duke Ohio:** PUCO Master Tariff PDF + Duke Rate RS Excel Calculators (`duke-energy.com/home/billing/reading-your-bill/calculators`)<br>• **PUCO Utility Rate Survey:** `puco.ohio.gov/utilities/electricity/resources/ohio-utility-rate-survey` | **MEDIUM.** No single statewide Ohio delivery CSV exists. Maintain curated JSON for 6 EDUs + automated weekly HTTP `ETag`/`Last-Modified`/hash-change checks on the utility tariff/Excel URLs + AEP XLSX parser. |
| **IL** | • **ComEd:** `2026_Ratebook.pdf` & `2026_Index_of_Filings.pdf` on `comed.com/cdn/assets/...` (note `comed.com` HTML is a JS SPA; `icc.illinois.gov` is bot-blocked via `robots.txt`)<br>• **Ameren Illinois:** Clean individual `.ashx` PDFs on `ameren.com/-/media/rates/illinois/...` (`ameren.com` `robots.txt` allows reading!) | **MEDIUM.** Only 2 IOUs! Ameren's `.ashx` permalinks are stable and parseable with `pdftotext`. ComEd Contentstack URLs embed asset hashes (may rotate on upload), so monitor ComEd quarterly/semi-annually and keep `Rider CFRA` labeled as monthly/variable like PEA. |
| **PA** | • **FE PA (4 districts):** Single stable permalink `fe-pa-retail-tariff.pdf` covering Met-Ed, Penelec, Penn Power, and West Penn Power!<br>• **PPL:** Master Tariff PDF (`pplelectric.com/.../Current-Electric-Tariff/...`)<br>• **PECO:** Tariff PDF (`peco.com/cdn/assets/...`) & PA PUC `pcdocs` supplements<br>• **Duquesne Light:** PA PUC `pcdocs` compliance filings (`puc.pa.gov/filing-resources/tariffs/electric-tariffs`) | **MEDIUM.** No statewide PA delivery CSV. Curated JSON for 7 utilities + quarterly audit triggers (Jan/Apr/Jul/Oct for DSIC; Jan 1 for STAS/USC; Jun 1 for Act 129/DSS). |
| **MD** | • **Potomac Edison:** Stable permalink `PotomacEdisonRetailTariff.pdf`<br>• **BGE, Pepco, Delmarva:** Contentstack CDN tariff & monthly BSA/Admin Credit PDFs (`bge.com`, `pepco.com`, `delmarva.com`) + MD PSC Orders (`psc.maryland.gov`) + County FY budget/tax pages (Jul 1) | **MEDIUM.** Only 4 IOUs; curated JSON + hash monitoring. Treat monthly **BSA / Rider 25** decoupling similarly to IL's PEA (show recent trailing average or ~$0 neutral expectation rather than extrapolating one extreme month). |

---

### 3.3 Unified 12-Month Rate-Change Calendar (When to Refresh Curated Delivery Data)

| Calendar Date | High-Priority Delivery / Rider / Tax Changes Across the 6 States |
| :--- | :--- |
| **January 1** | **TX:** Expiring Dec 31 riders roll off (Oncor IS & MG, TNMP IS). **MA:** PBR/base & SMART updates. **OH:** Quarterly riders (DIR/DCI/IIR/AMI/EDR), semi-annual FE riders (CCR/DSE/PIR), FE TSA, base rate cases. **IL:** **Annual MYRP base delivery step** (ComEd & Ameren), MYRP AAF/RBA reconciliations, EE, ETAC, DG/CGC, USS. **PA:** **Quarterly DSIC**, **annual STAS/STAC**, USC/USFC, FE SMT-C, PPL SDER. **MD:** **EmPOWER MD**, PE PURPA, former MRP annual steps. |
| **February 1** | **MA:** Synchronized Basic Service supply reset (Feb 1 – Jul 31). **MD:** BGE/Pepco/Delmarva Admin Credit (and BGE Rider 8). |
| **March 1** | **TX:** **TCRF** semi-annual update & **EECRF** annual update; CenterPoint SRC III true-up. **MA:** National Grid major annual reconciling reset (Transmission, Transition, Net Metering, RAAF, RDM, Pension). **OH:** FirstEnergy quarterly DCR. |
| **April 1** | **OH:** Quarterly riders + **FirstEnergy NMB Transmission** annual update + AES PRO. **IL:** ComEd Rider LIDR & ECR/DRAF; Ameren UCB/POR & CSESC. **PA:** **Quarterly DSIC**, PECO Consumer Ed, FE PA LEDC. |
| **May 1** | **MA:** National Grid EERF, Grid Mod, AMI; Heat Pump rates switch off (May 1 – Oct 31). **PA:** PPL tri-annual USR (post-2026). |
| **June 1** | **OH:** **AES Ohio TCRR Transmission** & Customer Programs; FirstEnergy DCR; PJM SSO/PTC reset. **IL:** **Summer season** (Ameren flat delivery), Supply/PTC & Transmission, RPS/ZEC updates, ComEd Rider FCA (municipal franchise %), Ameren EUA/ESDA. **PA:** **Semi-annual PTC**, **Act 129 Phase V EE&C**, FE PA DSS (incl. NMB), PECO NBT, Duquesne Appendix A TSC. **MD:** Summer SOS & Transmission, Admin Credit; Pepco **Summer distribution** (Jun–Oct). |
| **July 1** | **MA:** Unitil PBRA; National Grid EV & ESMP. **OH:** Quarterly riders + FE semi-annual CCR/DSE/PIR + Duke DDR. **PA:** **Quarterly DSIC**. **MD:** **MD Environmental Surcharge** & **County Energy Taxes** (Montgomery, Prince George's, Baltimore City FY begins Jul 1). |
| **August 1** | **MA:** Synchronized Basic Service supply reset (Aug 1 – Jan 31). **TX:** AEP Central SRC/ADFIT annual true-up (~late Aug). |
| **September 1** | **TX:** **TCRF** semi-annual update; CenterPoint SRC II true-up; AEP Mobile TEEE. **OH:** FirstEnergy quarterly DCR. **IL:** Ameren REA/CEAC reconciliation. **PA:** PPL tri-annual USR (post-2026). |
| **October 1** | **OH:** **PIPP Rider** (annual), **AEP BTCR & Duke BTR Transmission**, quarterly riders (DIR/DCI/IIR/AMI). **IL:** **Non-summer season** (Oct 1 – May 31; Ameren 0–800 / >800 kWh blocks). **PA:** **Quarterly DSIC**. **MD:** Winter SOS, Admin Credit. |
| **November 1** | **TX:** LP&L municipal fiscal-year tariff (Nov 1, 2026). **MA:** **Seasonal Heat Pump delivery rates** switch ON (Nov 1 – Apr 30) & 6-tier Low-Income Discounts. **OH:** AES TSCR. **MD:** Pepco **Winter distribution** (Nov–May). |
| **December 1** | **TX:** Oncor **Rider MG (December ONLY)**; FirstEnergy OH quarterly DCR; AES OH Storm. **PA:** **Semi-annual PTC**, PECO NBT. |
| **Monthly (1st)** | **IL:** ComEd & Ameren **PEA** (supply), ComEd **Rider CFRA/CMC** (delivery), Ameren **Rider EEA**. **MD:** BGE Rider 25 & Pepco/Delmarva **BSA** (delivery decoupling), Pepco/Delmarva **PCA** (SOS). |

---

## 4. How Power Plan Check Can Estimate a Full Monthly Bill (`Supply + Delivery + Taxes`)

### 4.1 Proposed Data Schema (`data/delivery-rates.json`)

Extend `lib/cost.js` with a declarative per-utility delivery tariff object (static JSON committed in `data/`, mirroring `data/default-rates.json` and `data/tdu-puct.json`) that captures every real-world billing structure found across all 6 states without hardcoding utility-specific branches:

```json
{
  "utilityKey": "aep-ohio",
  "state": "OH",
  "schedule": "RS",
  "asOf": "2026-12-01",
  "transmissionIn": "delivery",          // "delivery" | "supply" | "split" (non-bypassable NMB/NBT already in delivery)
  "baseFixedMonthly": 13.50,             // Subject to pctOfBaseDist
  "fixedRidersMonthly": 1.74,            // NOT subject to pctOfBaseDist (e.g., gridSMART + Storm, EUSP, AMI, LIDR, ESDA)
  "baseDistTiers": {                     // Optional seasonal map ("all" | "summer" | "winter")
    "all": [{ "from": 0, "to": null, "cents": 3.47738 }]
  },
  "pctOfBaseDist": 0.1625182,            // OH (AEP/Duke/AES) & IL (ComEd TPAF/RBAF/DRAF/IDUFR, Ameren AAF/RBA)
  "perKwhDeliveryRidersCents": 4.90295,  // Non-tiered flat ¢/kWh riders (BTCR/NMB, EE, PIPP, EmPOWER, NBT, DSS, etc.)
  "tieredDeliveryCents": [               // OH kWh tax; IL Excise Tax; etc.
    { "from": 0, "to": 2000, "cents": 0.465 },
    { "from": 2000, "to": 15000, "cents": 0.419 },
    { "from": 15000, "to": null, "cents": 0.363 }
  ],
  "pctOfDelivery": {                     // PA STAS + DSIC; MD Pepco GRT (2.0408% on T&D); IL ComEd suburban FCA
    "stas": 0.0,
    "dsic": 0.0,                         // Applied to (delivery + stas)
    "grtOnTD": 0.0
  },
  "calendarOverrides": [                 // Handles Dec-only Rider MG, Jun-only AEP NDC, expiring Dec-31 Rider IS
    { "months": [12], "deltaCents": 0.1027, "note": "Oncor Rider MG (December only)" }
  ],
  "volatileRiderNote": null,             // e.g., MD BSA (~0¢/yr avg) or IL ComEd Rider CFRA (monthly credit/charge)
  "optionalLocalTaxes": []               // User-selectable presets (TX city sales+MGRT; IL Chicago vs suburb; MD MoCo/PG/BaltCity)
}
```

### 4.2 Exact Monthly Bill Calculation Pipeline (`fullMonthBill(supplyPlan, deliveryTariff, kwh, monthIndex, opts)`)

For any given billing month `m ∈ {1..12}` and usage `kwh ≥ 0`:

1. **Supply Cost (`$supply`):**
   - **Texas:** Existing `PPCCost.monthCost(plan, kwh, { monthly: 0, perKwh: 0 })` (energy tiers/TOU + REP base + credits + fees, excluding TDU).
   - **MA / OH / IL / PA / MD:** Utility default `supplyCost(defaultRate, kwh)` OR competitive supplier `supplierFixedMonthly + kwh × supplierCents / 100`.
   - **Transmission double-counting guard:** Because `default-rates.json` already includes transmission where `transmissionIn` is `"supply"` (IL, MD, PA PPL/Duquesne) or `"split"` (PA PECO, FE PA), `deliveryTariff` only carries transmission when `transmissionIn === "delivery"` (TX, MA, OH) or only the non-bypassable NMB/NBT component when `"split"`.

2. **Base Delivery + Percentage-of-Base Adjustments (`$baseDistAdj`):**
   - Pick active season's tiers (`summer` = Jun–Sep for IL Ameren, Jun–Oct for MD Pepco; `winter` = Nov–Apr for MA Heat Pump opt-in).
   - Compute `baseDistVol = sumTiered(baseDistTiers[season], kwh) / 100`.
   - Compute `baseDistSubtotal = baseFixedMonthly + baseDistVol`.
   - Apply percentage-of-base riders (OH AEP/Duke/AES; IL ComEd/Ameren MYRP & RBA):  
     `baseDistAdj = baseDistSubtotal × (1 + pctOfBaseDist)`.

3. **Additive Fixed & Volumetric Delivery Riders (`$deliveryPrePct`):**
   - Add `fixedRidersMonthly` (e.g., OH AMI/Storm/PRO, MD `$0.32` EUSP, IL LIDR/ESDA/SCC/CGC/EUA, PA FE SMT-C).
   - Add flat per-kWh riders + any active `calendarOverrides` for month `m` (e.g., TX Oncor Dec-only MG, AEP Central Jun-only NDC — **excluding expired one-off interim surcharges** like Dec 2026 Rider IS when projecting 2027 months!).
   - Add tiered per-kWh delivery riders/taxes (`tieredDeliveryCents`, e.g., OH kWh tax `0.465¢ / 0.419¢ / 0.363¢`).
   - *(Minimum bill check: when `kwh = 0`, volumetric terms = `$0`, leaving `baseFixedMonthly × (1 + pctOfBaseDist) + fixedRidersMonthly`, matching utility minimum bills.)*

4. **Percentage-of-Delivery Surcharges (`$deliveryTotal`):**
   - **PA:** `afterStas = deliveryPrePct × (1 + stas)`; `deliveryTotal = afterStas × (1 + dsic)`.
   - **MD Pepco:** `deliveryTotal = deliveryPrePct × 1.020408` (plus `0.020408 × sosTransmission` when on SOS).
   - **IL ComEd (suburban opt-in):** add `deliveryPrePct × franchisePct` (or Chicago tiered IMF instead).

5. **State & Local Taxes Outside Delivery (`$taxes`):**
   - **MA, OH, PA:** `$0.00` (all taxes either exempt or already inside delivery/supply!).
   - **IL:** State Electricity Excise Tax (`0.330¢` ≤2k / `0.319¢` >2k) + optional Municipal Utility Tax (preset: *Chicago* `0.61¢` + `0.53¢` IMF; *Suburb avg* `~0.61¢` + `3.54%` FCA; *Unincorporated* `$0`).
   - **MD:** State Delivery Tax (`0.062¢`) + Env. Surcharge (`0.015¢`) + optional County Energy Tax dropdown (*None / Other County* `$0`; *Baltimore City* `0.3588¢`; *Montgomery County* `1.13242¢`; *Prince George's County* `1.6426¢`).
   - **TX:** `preTax = $supply + $deliveryTotal`; add PUCA (`0.1667% × preTax`) + optional city tier (*Unincorporated*: `0%`; *Typical Texas City ≥10k pop.*: `2.0377%` grossed-up MGRT + `1%–2%` city sales tax on `preTax + PUCA + MGRT`).

6. **Full Monthly Bill (`$total = $supply + $deliveryTotal + $taxes`):**
   - Display a **3-part visual breakdown** on the best-option card: **Supply** (changes if you switch) + **Delivery & Riders** (fixed whichever supplier you choose) + **Taxes & Local Fees** (with a clear badge noting any excluded volatile monthly riders like IL PEA/CFRA or MD BSA).

### 4.3 Worked Full-Bill Validation Examples (at EIA 2024 Typical Monthly Usage vs. EIA Jan–Oct 2026 Benchmarks)

| State & Sample Utility | Typical Monthly kWh (EIA 2024 T5.a) | Supply (Dec 2026 Default / Sample) | Modeled Delivery + Riders | Extra State / Local Taxes | **Modeled Full Monthly Bill** | **Modeled All-In ¢/kWh** | **EIA Jan–Oct 2026 State Avg** (`SOURCES.md`) | Why They Match or Differ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **TX — Oncor** *(Jan 2027 ex-IS/MG; sample 11.0¢ REP)* | 1,096 | $120.56 | $75.34 | $8.44 *(Dallas: PUCA + MGRT + 2% city tax)* | **$204.34** | **18.64¢** | 16.03¢ | EIA TX avg includes lower-cost munis/co-ops & non-ERCOT utilities plus 500–2,000 kWh credit plans. |
| **MA — Eversource East R-1** *(Aug 26–Jan 27 BS 17.323¢)* | 570 | $98.74 | $116.22 | $0.00 | **$214.96** | **37.71¢** | 30.33¢ | **Huge insight:** EIA MA avg (30.33¢) blends in ~40 cheap municipal light plants, ~14¢ town aggregations, R-2 25%–91% discounts & R-1HP winter rates — so `billSplit()` currently understates standard R-1 Basic Service bills by ~7–11¢/kWh! |
| **OH — AEP Ohio RS** *(Dec 2026 PTC 10.19¢)* | 846 | $86.21 | $97.05 *(incl. BTCR, PIPP, kWh Tax)* | $0.00 | **$183.26** | **21.66¢** | 18.91¢ | Close match; AEP has Ohio's highest BTCR (`4.41¢`), while Duke (`~19.3¢`) and Toledo Edison (`~19.6¢`) sit right on the 18.91¢ state avg. |
| **IL — Ameren IL DS-1** *(Non-Summer PTC 10.441¢, excl. PEA)* | 693 | $72.36 | $60.49 | $2.29 *(state excise; +$4.23 if max muni tax)* | **$135.14** | **19.50¢** | 19.28¢ | **Nearly exact match** (+0.22¢ vs. EIA 19.28¢). |
| **PA — PECO Rate R** *(Dec 2026 PTC 12.965¢)* | 817 | $105.92 | $96.43 *(incl. STAC & DSIC)* | $0.00 *(GRT embedded)* | **$202.35** | **24.77¢** | 21.31¢ | PECO is PA's highest-delivery IOU; PPL at 817 kWh = **$183.33 (22.44¢)** and West Penn = **$161.32 (19.75¢)** — bracketing EIA's 21.31¢ state avg symmetrically! |
| **MD — BGE Schedule R** *(Oct 26–Jan 27 SOS 14.140¢ incl. Rdr 8, excl. BSA)* | 929 | $131.36 | $67.42 | $0.72 *(state; +$3.33 Balt. City)* | **$199.50** | **21.47¢** | 21.40¢ | **Virtually exact match** (+0.07¢ vs. EIA 21.40¢). |

---

## 5. Open Questions & Consolidated List of UNCONFIRMED Items

### 5.1 Explicitly UNCONFIRMED Tariff & Data Items (Audit Checklist)

1. **Texas:**
   - **AEP Texas Dec 1 PUCT Report `$0.000008–$0.000009/kWh` residual:** Nov 6 tariff PDF sums to `$0.056898` (Central) / `$0.055751` (North) vs. Dec 1 PUCT report fitted `$0.056906` / `$0.055760` (likely 6th decimal on Mobile TEEE `$0.00083x` or Docket 60032 compliance adjustment).
   - **LP&L full tariff PDF verbatim text:** `mylubbock.us` blocks headless `curl`; the 4 rate numbers (`$2.50` + `$0.05324` + `$0.00167` + `$0.00517` = `$0.06008/kWh`) were confirmed via search grounding, but whether separate metering or secondary rider clauses exist inside the full PDF is **UNCONFIRMED**.
2. **Massachusetts:**
   - **Eversource & Unitil sub-component split inside bundled Distribution:** Eversource (`$0.09837/kWh`) and Unitil (`$0.06181/kWh` combined riders inside `$0.16771/kWh`) publish bundled distribution totals on their Rate Summary PDFs; individual dollar values of each sub-rider inside those bundled lines are **UNCONFIRMED** (not needed for accurate total bills).
3. **Ohio:**
   - **Duke Energy Ohio Rider DCI (Oct 1, 2026) & Rider PSR (Sheet 126):** PUCO's master PDF still shows Jul 1, 2026 DCI (`18.124%`) even though the Oct 1 TOC lists a `10/01/26` revision (Case 26-719-EL-RDR); Sheet 126 (Rider PSR) is omitted/scanned. Verify on PUCO DIS (`dis.puc.state.oh.us`) or Duke's live Rate RS Excel calculator.
4. **Illinois:**
   - **ComEd post-May / Aug–Oct 2026 Informational Sheet updates:** ComEd's `2026_Index_of_Filings.pdf` shows later filings for **Rider REA (RPS)** (11th/12th Rev.), **Rider ZEA (ZEC)** (19th/20th Rev.), **Rider CFRA (CMC)** (45th–50th Rev., Oct–Dec 2026), **Rider CTS** (10th Rev.), **Rider ECR** (54th Rev.), **TPAF** (2nd Rev.), **DRAF** (34th Rev.), **RBAF** (10th–12th Rev.), and **IDUFR** (Jun–Dec 2026) whose standalone PDFs were not retrieved from `comed.com` (and `icc.illinois.gov` is bot-blocked). Also resolve Plug In Illinois's erroneous "1.69¢" ComEd RPS webpage text.
   - **Ameren Illinois Rider PMRR (Sheet 67):** Listed in TOC without an active informational sheet.
5. **Pennsylvania:**
   - **Pending Jan 1, 2027 annual/quarterly rider updates:** Aside from PECO Sup. 42/43 (ICUS/FARS reset to `$0`, Rate R Variable Dist `$0.10304/kWh`), Jan 1, 2027 rates for STAS, Q1 2027 DSIC, USC/USFC/USR, FE SMT-C, and PPL SDER are pending/unverified.
   - **Duquesne Light Appendix A (Bypassable TSC) June 1, 2026 Sup. 105:** Exact new TSC value not retrieved (not needed for delivery since 100% bypassable/inside PTC).
   - **Met-Ed Dec 1, 2026 PTC 0.02¢ discrepancy:** FE PA Sup. 41 prints `14.422¢` vs. PA PUC Nov 30 press release `14.442¢`.
6. **Maryland:**
   - **Pepco MD Case 9820 / Order 92607 compliance volumetric rates & Rider RDM:** Order 92607 confirmed `$8.67/mo` Customer Charge and ~+5.19% average Schedule R distribution impact, but the revised compliance Schedule R Summer/Winter ¢/kWh leaf and Nov–Dec 2026 Rider RDM were not yet published in the indexed tariff book.
   - **BGE:** Exact FY2027 6-decimal Environmental Surcharge (capped at `$0.00015/kWh`), Jan 1, 2027 **Rider 34** value, and whether 2% GRT/PSC assessment is embedded or shown separately on bills.
   - **Delmarva MD:** Oct 2026+ Rider AC update, post-Jun 30, 2026 Rider MYP renewal status, Oct–Dec 2026 BSA/PCA, and Rider RRC (RGGI credit).
   - **Potomac Edison:** Website-posted Administrative Credit, Energy Cost Adjustment (SOS), and exact grossed-up Montgomery County tax decimal (formula confirmed; statutory base `$0.01106/kWh`). Also track pending **Case No. 9904** (2027 order).
7. **EIA / RECS:**
   - **2025 finalized EIA-861 state averages** (released Oct 7, 2026) and **exact 2020 RECS `CE2.1.ST` per-household kWh cells** should be read directly via EIA API v2 and `CE2.1.ST.xlsx` rather than search snippets.

### 5.2 Product & Architecture Open Questions for Power Plan Check

1. **Local / County Tax Input vs. "No ZIP Input" (`DECISIONS.md #11`):** Local taxes change bills meaningfully in **Maryland** (Prince George's `+1.64¢/kWh`, Montgomery `+1.13¢/kWh`, Baltimore City `+0.36¢/kWh`), **Illinois** (Chicago `0.61¢` + `0.53¢` IMF vs. suburban `~3.54%` FCA vs. unincorporated `$0`), and **Texas** (0%–4% combined MGRT + city sales tax). Should the site add a simple optional dropdown *only* for utilities where local tax swings >$3/month (e.g., for Pepco/BGE: *"Montgomery County / Prince George's County / Baltimore City / Other MD county"*; for ComEd: *"Chicago / Suburbs / Unincorporated"*), keeping zero ZIP lookups?
2. **Housing & Heating Type Selectors (`ComEd` & `MA Heat Pump`):** ComEd's 4 residential delivery classes differ by up to **3.2¢/kWh** (`SFNH 6.23¢` vs. `MFH 3.00¢`) and **$6.67/mo** fixed (`SFH $18.18` vs. `MFNH $11.51`), and MA's seasonal Heat Pump rate cuts winter delivery by **4.3¢–9.5¢/kWh**. Should the site default to the standard single-family non-electric-heat schedule (`SFNH` / `R-1`) and expose an optional *"Apartment / multi-family"* or *"Electric heat / heat pump"* toggle?
3. **Projecting Expiring & Single-Month TX Riders:** Now that we know Oncor's Dec 2026 PUCT snapshot includes `$0.00466/kWh` of expiring/Dec-only riders (`IS` + `MG`) and TNMP includes `$0.01569/kWh` (`IS`, expiring Dec 31, 2026), should `tools/fetch-tdu.js` still price plans against the latest PUCT monthly snapshot (matching EFLs published that month) while displaying a prominent banner/adjustment for known expiring surcharges?
4. **Handling Volatile Monthly Delivery Riders (`IL ComEd CFRA` & `MD BSA/Rider 25`):** Should forward 12-month bill estimates set monthly decoupling riders (MD BSA/Rider 25, which oscillate ±0.5¢ and average near $0 over a year) to **`0¢`** with a caveat, and show ComEd's **Rider CFRA (CMC)** (which swung `-2.2¢` to `-6.4¢/kWh` in early 2026 and runs through May 2027) as a trailing-average note rather than a guaranteed future credit?
5. **Expanding Maryland SOS Supply Data:** This research retrieved primary-source 2026–2027 SOS supply rates for **BGE** (`15.190¢` / `14.140¢` w/ Rider 8), **Pepco** (`14.688¢` before PCA), and **Delmarva** (`13.228¢` before PCA) in addition to Potomac Edison. Should Power Plan Check add those 3 utilities to `data/default-rates.json` at the same time it adds MD delivery charges?
6. **Automated Weekly Drift Guard:** Since MA, OH, IL, PA, and MD lack a single machine-readable statewide delivery CSV, is the best zero-maintenance architecture for Power Plan Check a **curated `data/delivery-rates.json`** + **weekly GitHub Actions PDF URL `ETag`/SHA-256 change detector** + **automated EIA API v2 sanity check** that opens a PR/issue whenever a utility updates a tariff PDF or modeled all-in bills drift >10% from EIA?
