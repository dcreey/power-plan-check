# California (CA) — Residential Electricity Choice, Bill Structure & Assistance Research

**Research Date:** December 23–24, 2026  
**Prepared for:** Power Plan Check (`https://power-plans.usefulailab.org`)  
**Choice Classification:** **Limited Choice** (Direct Access suspended/capped for residential; opt-out **Community Choice Aggregation [CCA]** operates extensively in PG&E, SCE, and SDG&E territories)

---

## 1. Retail Electricity Choice Status

California is a **Limited Choice** state for residential households. Households **cannot** shop among competing private retail electricity suppliers (Energy Service Providers, or ESPs), but millions of households served by California's three large investor-owned utilities (**PG&E**, **SCE**, and **SDG&E**) participate in local public **Community Choice Aggregation (CCA)** programs on an opt-out basis.

### Direct Access (DA) — Suspended / Closed to Residential Customers
* **2001 Suspension (`AB 1X`):** During the 2000–2001 California energy crisis, the Legislature enacted Assembly Bill 1X (codified in Cal. Water Code § 80110), and the California Public Utilities Commission (CPUC) suspended new Direct Access enrollment in **Decision `D.01-09-060`** (effective September 20, 2001).
* **Capped Non-Residential Reopening (`SB 695` & `SB 237`):** Under **`Cal. Pub. Util. Code § 365.1`** (enacted by SB 695 in 2009 and implemented in CPUC `D.10-03-022`), the CPUC partially reopened Direct Access subject to utility-specific load caps **exclusively for non-residential (commercial and industrial) customers**. Subsequent legislation (**SB 237**, 2018) increased the statewide non-residential Direct Access cap by 4,000 GWh via a capped waitlist/lottery, leaving **residential customers permanently ineligible for new Direct Access enrollment**.
* **Primary Sources:** `Cal. Pub. Util. Code § 365.1` (<https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=365.1>); CPUC Direct Access overview (<https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/direct-access>).

### Community Choice Aggregation (CCA) — Extensive Opt-Out Residential Generation Choice
* **Statutory Authorization (`AB 117`, 2002):** **`Cal. Pub. Util. Code § 366.2`** authorizes California cities, counties, and Joint Powers Authorities (JPAs) to aggregate the electric generation load of residents and businesses within their boundaries.
* **Mandatory Residential Inclusion & Opt-Out Framework:** Under `Cal. Pub. Util. Code § 366.2(c)`, any public agency establishing a CCA **must offer service to all residential customers** in its jurisdiction. Eligible households are **automatically enrolled** in the local CCA after required advance notices unless they proactively **opt out** to remain on (or return to) bundled service from their incumbent IOU.
* **What Choice Exists in Practice:**
  * **Inside an active CCA footprint (within PG&E, SCE, or SDG&E territory):** Households may choose between their local CCA's generation tiers (typically a default standard tier and a 100% renewable opt-up tier, and sometimes a lower-cost saver tier) **or** opt out to their incumbent IOU's bundled generation service. They cannot shop among private third-party suppliers or switch to a neighboring jurisdiction's CCA.
  * **Outside a CCA footprint, or inside a municipal utility / rural electric cooperative / small IOU (SMJU):** Households have **no generation supplier choice** (regulated monopoly or local public utility service only).
* **Primary Sources:** `Cal. Pub. Util. Code § 366.2` (<https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=366.2>); CPUC Community Choice Aggregation Regulatory Information (<https://www.cpuc.ca.gov/consumer-support/consumer-programs-and-services/electrical-energy-and-energy-efficiency/community-choice-aggregation-and-direct-access-/cca-regulatory-information>).

---

## 2. Limited Choice (CCA / Direct Access) & Bill-Lowering Options

### A. Official Shopping / Comparison Site & Machine-Readable Data Availability
Because private residential retail suppliers are barred, California has **no** Texas Power to Choose or Ohio Apples-to-Apples competitive-offer marketplace. Instead, official comparisons are decentralized:
* **CPUC Electric Rate Comparison Website:** Hosted at <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/electric-rate-comparison>. It is an interactive web resource; **no free bulk CSV, JSON, XML, or REST API** of live CCA vs. IOU generation rates was found on CPUC's site.
* **Mandatory Joint Rate Comparisons (JRCs / Joint Rate Mailers):** Pursuant to `Cal. Pub. Util. Code § 366.2` and CPUC orders, each IOU and every CCA operating in its territory must jointly prepare, mail annually (and upon enrollment), and post **Joint Rate Comparisons** comparing typical monthly residential bills, generation rates, PCIA, and power mix side-by-side:
  * **PG&E:** Individual per-CCA Joint Rate Comparison PDFs linked via <https://www.pge.com/en/account/alternate-energy-providers/community-choice-aggregation.html> (also `pge.com/cca`).
  * **SCE:** CCA partnership / rate comparison resources via <https://www.sce.com/>.
  * **SDG&E:** Joint Rate Comparisons with San Diego Community Power (SDCP) and Clean Energy Alliance (CEA) via <https://www.sdge.com/>.
  * **Format & Update Frequency:** Published as static **PDFs** (not CSV/JSON/XML), updated annually or following major IOU/CCA rate changes.
* **CPUC Historical Electric Cost Data:** Publishes downloadable Excel (`.xlsx`) workbooks for IOU historical bundled system average rates and revenue requirements at <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/historical-electric-cost-data> (covers PG&E, SCE, SDG&E, Liberty, BVES, PacifiCorp — **not** live CCA tariff schedules).
* **CalCCA (`https://cal-cca.org/`):** Industry trade association listing active CCAs and impact data; no structured rate CSV/JSON feed.

### B. Default / Bundled Generation Rates vs. CCA Generation + PCIA + Franchise Fee Surcharge
* **How Generation Billing Works for CCA Customers:** A CCA household receives one consolidated monthly bill from its IOU (PG&E, SCE, or SDG&E). The household **does not pay** the IOU's bundled generation charge (`PG&E Generation`, `SCE Generation`, or `SDG&E Schedule EECC`). Instead, the bill includes:
  1. **IOU Delivery & Non-Bypassable Charges** (identical to bundled customers: Base Services Charge, Distribution, Transmission, PPP, Wildfire Fund Charge, etc.);
  2. **CCA Generation Charges** (set by the local CCA's governing board, aligned to the customer's IOU rate schedule such as `E-TOU-C` or `TOU-DR1`);
  3. **Power Charge Indifference Adjustment (PCIA):** A vintage-year per-kWh surcharge (or credit) levied by the IOU under `Schedule CCA-CRS` / unbundled tariffs to recover above-market legacy power contracts procured before the customer's jurisdiction departed to the CCA (`Cal. Pub. Util. Code § 366.2(f)–(g)`). **Crucially, PCIA varies by departure vintage year** (e.g., on SDG&E's August 1, 2026 `TOU-DR1` schedule, CCA PCIA spans **$0.01400/kWh** for 2009 vintage to **$0.04840/kWh** for 2024 vintage and **$0.04771/kWh** for 2025/2026 vintages; exact 2026 unbundled vintaged PCIA schedules for PG&E and SCE are **`UNCONFIRMED`**);
  4. **Franchise Fee Surcharge (FFS):** A small per-kWh surcharge collected by the IOU from CCA/DA customers to remit municipal franchise fees on third-party generation (exact 2026 per-kWh FFS figures for PG&E, SCE, and SDG&E are **`UNCONFIRMED`**).
* **Rate Change Cadence:**
  * **IOU Bundled Generation & Delivery:** Major annual reset on **January 1** via CPUC Energy Resource Recovery Account (ERRA) Forecast proceedings, plus periodic mid-year updates for General Rate Cases (GRCs), AB 205 restructuring, or regulatory advice letters (e.g., in 2026 PG&E updated `E-TOU-C` on March 1 and June 1; SDG&E updated `TOU-DR1` on January 1, April 1, June 1, and August 1).
  * **CCA Generation:** Set by each CCA's local public board (typically **annually**, occasionally semi-annually), often benchmarked to a fixed percentage below or near the incumbent IOU's generation rate net of PCIA.

### C. CCA Switching, Opt-Out, Return-to-IOU & Cancellation Rules
Verified directly from **PG&E Electric Rule 23** (`ELEC_RULES_23.pdf`, Advice `7326-E`, eff. July 17, 2024) and **PG&E Schedule E-CCA** (`ELEC_SCHEDS_E-CCA.pdf`), plus **SCE Electric Rule 23** and **SDG&E Electric Rule 27**:

| Rule / Provision | Verified California IOU Standard (PG&E Rule 23 / SCE Rule 23 / SDG&E Rule 27) |
| :--- | :--- |
| **Mandatory Notices** | At least **4 written notices**: twice prior to automatic enrollment (once within 60 days before and once within 30 days before) and at least twice during the 60-day Follow-up Notification Period immediately after enrollment (`PG&E Rule 23 § B.21–24`, `Cal. Pub. Util. Code § 366.2(c)(13)`). |
| **Free Opt-Out / Rescission Window** | **60 days prior to enrollment through 60 days after automatic enrollment** (defined in PG&E Rule 23 § B.19 as 60 calendar days or 2 billing cycles, whichever is longer). Opting out during this window returns the customer to IOU bundled service with **no re-entry fee, no TBS rate, and no 12-month minimum stay**. *(Customers who make a voluntary "positive election" to join a CCA after previously opting out are not eligible for opt-out privileges and return under Section L rules.)* |
| **Switch Execution Timing** | Takes effect on the account's **next scheduled meter read date** via CCA Service Request (CCASR). Requests made fewer than ~5 days before the meter read (e.g., per SDG&E guidance) may take one additional billing cycle. |
| **Return to IOU After 60 Days — Option 1: 6-Month Advance Notice** | Customer (or CCA on their behalf) submits **6 months' advance written notice** to return directly to standard **Bundled Portfolio Service (BPS)** while remaining on CCA service during the 6-month notice period (`PG&E Rule 23 § L`, `SCE Rule 23`, `SDG&E Rule 27`). |
| **Return to IOU After 60 Days — Option 2: Immediate Return via TBS** | Customer may return immediately (at the next scheduled meter read) onto **Transitional Bundled Service (TBS)** (`PG&E Schedule TBCC`; `SCE Schedule PC-TBS`) — variable market-indexed commodity rates plus CCA-CRS/PCIA — for **6 months**, then automatically transition to standard BPS (`PG&E Rule 23 § L.1.a & L.3`, `SCE Rule 23`). *(Exact SDG&E Rule 27 TBS schedule name is `UNCONFIRMED`.)* |
| **Minimum Stay on Returning to IOU** | **12-month (one-year) minimum commitment** to Bundled Portfolio Service (BPS). Under `PG&E Rule 23 § L.3.a`, time served on TBS counts toward the 1-year BPS commitment; **no premature departures are allowed**. To switch back to a CCA after the 1-year stay, the CCA must provide **6 months' advance written notice** (PG&E sends a courtesy reminder 8 months before the 1-year term ends; `Rule 23 § L.4`). |
| **Re-Entry / Opt-Out Fees** | **$0** during the 60-day opt-out window. After the 60-day window expires, PG&E charges the customer a **$4.24 per account** Customer Re-Entry Fee (`PG&E Schedule E-CCA, Sheet 7`). Exact 2026 residential re-entry fee in SCE and SDG&E tariffs, and individual CCA residential opt-out administrative fees (commonly $0–$5 per residential account across CCAs), are **`UNCONFIRMED`** from raw tariff/CCA PDFs. |

### D. Active CCAs (~25) & Whether CCA Customers Pay More or Less
* **Scale of California CCAs:** According to **CalCCA** and **CPUC**, California has **25 operational CCA programs** serving **over 15 million residents** across more than 200 cities, towns, and counties (roughly one-third of California's population). Major active CCAs include:
  * **PG&E Territory:** Ava Community Energy (formerly East Bay Community Energy / EBCE), CleanPowerSF, MCE (Marin Clean Energy), Peninsula Clean Energy (PCE), Silicon Valley Clean Energy (SVCE), San José Clean Energy (SJCE), Sonoma Clean Power (SCP), Central Coast Community Energy (3CE — also serves part of SCE territory), Pioneer Community Energy, Valley Clean Energy (VCE), Redwood Coast Energy Authority (RCEA), King City Community Power.
  * **SCE Territory:** Clean Power Alliance (CPA — largest CCA by load in LA/Ventura counties), Orange County Power Authority (OCPA), Lancaster Choice Energy, Apple Valley Choice Energy, Desert Community Energy, Pico Rivera Innovative Municipal Energy (PRIME), Pomona Choice Energy, Rancho Mirage Energy Authority, San Jacinto Power, Santa Barbara Clean Energy (`UNCONFIRMED` whether counted separately or merged in the current 25-CCA list).
  * **SDG&E Territory:** San Diego Community Power (SDCP), Clean Energy Alliance (CEA).
* **Official Evidence on Whether CCA Customers Pay More or Less:**
  * Unlike Massachusetts (MA AG annual report) or Illinois (ICC ORMD annual report), California has **no single statewide CPUC or Attorney General annual audit quantifying total net residential dollar gains or losses across all CCAs** (`UNCONFIRMED`).
  * Individual Joint Rate Comparisons and CalCCA summaries indicate that many CCAs intentionally set their default generation tier at a modest discount (typically ~1%–5% on generation, or roughly 1%–3% on total bill, net of PCIA) relative to IOU bundled service, while opt-up 100% renewable tiers generally cost slightly more than IOU bundled service. However, because PCIA fluctuates annually and IOU/CCA rate resets do not occur on identical dates, a given CCA's default tier can temporarily sit slightly above or below the IOU's bundled rate depending on the customer's vintage year and rate schedule.

### E. California Utility Landscape & Non-Choice Bill-Lowering Options
* **Utility Counts (CEC / CMUA / CPUC):**
  * **6 Investor-Owned Utilities (IOUs):** 3 large IOUs (**PG&E**, **SCE**, **SDG&E**) + 3 Small Multi-Jurisdictional Utilities (**Bear Valley Electric Service [BVES]**, **Liberty Utilities [CalPeco Electric]**, **PacifiCorp [Pacific Power]**).
  * **47–48 Publicly Owned Utilities (POUs):** Municipal utilities, public utility districts, and irrigation districts regulated by local elected boards rather than the CPUC (including **LADWP**, **SMUD**, Silicon Valley Power, Anaheim Public Utilities, Riverside Public Utilities, Burbank Water & Power, Glendale Water & Power, Pasadena Water & Power, Modesto Irrigation District, Turlock Irrigation District, Imperial Irrigation District, Alameda Municipal Power, Roseville Electric).
  * **4 Rural Electric Cooperatives:** Anza Electric Cooperative, Plumas-Sierra Rural Electric Cooperative, Surprise Valley Electrification Corp., and Valley Electric Association (exact CEC list verification of all 4 co-op names **`UNCONFIRMED`** directly on `energy.ca.gov`).
* **Bill-Lowering Options Available Regardless of Supplier Choice:**
  1. **Optional Rate Plans (TOU vs. Tiered vs. EV/Electrification):** Switching to the best-fitting IOU rate schedule often saves far more than choosing between a CCA and IOU bundled service (note: SCE enforces a **12-month lock** after switching onto a TOU plan):
     * **PG&E:** `E-TOU-C` (default 4–9 p.m. daily peak with baseline credit), `E-TOU-D` (5–8 p.m. weekday-only peak, no baseline credit), `E-1` (non-TOU tiered), `E-ELEC` (home electrification — heat pumps, batteries, EVs), `EV2-A` (EV charging with low 12 a.m.–3 p.m. off-peak).
     * **SCE:** `TOU-D-4-9PM` (default 4–9 p.m. TOU with baseline credit; plus extra Heat Pump Water Heater baseline allowance of 1.9 kWh/day summer / 2.6 kWh/day winter), `TOU-D-5-8PM` (5–8 p.m. TOU with baseline credit), `TOU-D-PRIME` (EV, residential battery, or heat pump — no baseline credit, lower off-peak), `Schedule D` (tiered non-TOU).
     * **SDG&E:** `TOU-DR1` (default 4–9 p.m. daily 3-period TOU with 130% baseline credit), `TOU-DR2` (2-period TOU), `Schedule DR` (tiered non-TOU), `EV-TOU-5` (EV/electrification with low super-off-peak), `TOU-ELEC` (electrification).
  2. **Budget / Level Pay Billing:** Offered by PG&E (Budget Billing), SCE (Level Pay Plan / Budget Assistant), and SDG&E (Level Pay Plan) to smooth seasonal bill swings into equalized monthly payments (no total annual savings).
  3. **Community Solar & Green Tariffs (2024–2026 AB 2316 Overhaul):**
     * **Green Tariff Shared Renewables (GTSR):** Opt-in utility green tariffs (PG&E Solar Choice, SCE Green Rate, SDG&E EcoChoice) — generally carry a small premium or modest adjustment rather than guaranteed savings.
     * **Disadvantaged Communities Green Tariff (DAC-GT):** Guaranteed **20% total electric bill discount** stacked on top of CARE/FERA + 100% solar for qualifying households in top-25% CalEnviroScreen DACs (see Section 4).
     * **AB 2316 / Community Renewable Energy (CRE) Program (CPUC `A.22-05-022`):** Through 2024–mid-2026 decisions, the CPUC largely discontinued/transitioned legacy **Community Solar Green Tariff (CSGT)** and Enhanced Community Renewables (ECR) capacity toward **DAC-GT** and established a new ReMAT-based **Community Renewable Energy (CRE)** program. The CPUC declined to adopt solar advocates' proposed **Net Value Billing Tariff (NVBT)** wholesale (distinguishing it from the utility Virtual Net Billing Tariff / `NBTV` for multifamily/VNEM).

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. Critical 2025–2026 Structural Overhaul: Income-Graduated Fixed Charge ("Base Services Charge")
Under **Assembly Bill 205 (2022)** and CPUC **Decision `D.24-05-028`** (May 2024), PG&E, SCE, and SDG&E replaced legacy residential minimum bills / small basic charges with a revenue-neutral **3-tier Income-Graduated Fixed Charge** (billed as the **Base Services Charge**) paired with an offsetting **~5¢–7¢/kWh (≈10%) reduction** in volumetric per-kWh electricity rates:

| Base Services Charge Tier | Eligibility | Daily Tariff Rate | Monthly Equivalent (~30.44 days) |
| :--- | :--- | ---: | ---: |
| **Income Tier 1 (CARE)** | Active CARE enrollees (≤200% FPG or categorical) | **$0.19713/day** | **~$6.00/month** |
| **Income Tier 2 (FERA / DRAH)** | Active FERA enrollees (200%–250% FPG) **or** deed-restricted affordable housing (≤80% AMI) | **$0.39688/day** | **~$12.08/month** |
| **Income Tier 3 (Standard)** | All other residential customers | **$0.79343/day** | **~$24.15/month** |

* **Rollout Status (Confirmed Late 2026):** Fully implemented across all three Big IOUs:
  * **SDG&E:** Effective **October 1, 2025** (confirmed in `8-1-26 Schedule TOU-DR1 Total Rates Table.pdf` & `TOU-DR1-CARE`).
  * **SCE:** Effective **November 2025** (confirmed via `sce.com` Base Services Charge & TOU rate plan pages).
  * **PG&E:** Effective **March 1, 2026** (Advice `7846-E`, confirmed verbatim in `ELEC_SCHEDS_E-TOU-C.pdf`).
* **Key Modeling Note for Power Plan Check:** On all three IOUs, **Transmission is billed in Delivery (non-bypassable)** — CCA customers pay the exact same Transmission, Distribution, Base Services Charge, and non-bypassable public-purpose/wildfire riders as bundled customers.

---

### B. Per-Utility Residential Rate Structure (Big 3 IOUs — 2026)

#### 1. Pacific Gas and Electric Company (PG&E) — Default Schedule `E-TOU-C`
* **Peak Window:** 4:00 p.m. – 9:00 p.m. **every day** (Summer: June 1 – September 30; Winter: October 1 – May 31).
* **Primary Source:** Live PG&E Tariff PDF `ELEC_SCHEDS_E-TOU-C.pdf` (<https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_E-TOU-C.pdf>), Sheet 2 (Advice `7921-E` / `D.26-04-036`, effective **June 1, 2026**) and Sheet 3 unbundled components (Advice `7846-E`, effective **March 1, 2026**). *(Note: Sheet 2 total rates were reduced slightly on June 1, 2026 relative to Sheet 3's March 1, 2026 component sum; both live sheets are shown below.)*

| Component (`Schedule E-TOU-C`) | Value | Unit | Effective Date | Applies to CCA Customers? |
| :--- | ---: | :--- | :--- | :--- |
| **Base Services Charge — Tier 3 (Standard)** | **$0.79343** (~$24.15/mo) | $/day | Mar 1 / Jun 1, 2026 | **Yes** (Delivery) |
| **Base Services Charge — Tier 2 (FERA / Affordable Housing)** | **$0.39688** (~$12.08/mo) | $/day | Mar 1 / Jun 1, 2026 | **Yes** (Delivery) |
| **Base Services Charge — Tier 1 (CARE)** | **$0.19713** (~$6.00/mo) | $/day | Mar 1 / Jun 1, 2026 | **Yes** (Delivery) |
| **Total Bundled — Summer Peak / Off-Peak** *(over baseline)* | **$0.52240 / $0.39940** | $/kWh | Jun 1, 2026 | Bundled only |
| **Total Bundled — Winter Peak / Off-Peak** *(over baseline)* | **$0.39757 / $0.36757** | $/kWh | Jun 1, 2026 | Bundled only |
| **Baseline Credit** *(applied to Baseline kWh only)* | **-$0.08140** | $/kWh | Jun 1, 2026 | **Yes** (via CIA below) |
| *Unbundled Generation — Summer Peak / Off-Peak* | *$0.20782 / $0.10482* | *$/kWh* | *Mar 1, 2026* | *No (replaced by CCA + PCIA)* |
| *Unbundled Generation — Winter Peak / Off-Peak* | *$0.13710 / $0.11042* | *$/kWh* | *Mar 1, 2026* | *No (replaced by CCA + PCIA)* |
| *Distribution — Summer Peak / Off-Peak* | *$0.20388 / $0.18388* | *$/kWh* | *Mar 1, 2026* | **Yes** |
| *Distribution — Winter Peak / Off-Peak* | *$0.14977 / $0.14645* | *$/kWh* | *Mar 1, 2026* | **Yes** |
| *Conservation Incentive Adjustment (Baseline / Over-Baseline)* | *-$0.02786 / +$0.05354* | *$/kWh* | *Mar 1, 2026* | **Yes** |
| *Transmission + TRA + Reliability Services* (`$0.04638 + $0.00453 + $0.00013`) | **$0.05104** | $/kWh | Mar 1, 2026 | **Yes** (In Delivery) |
| *Public Purpose Programs (PPP)* | **$0.00614** | $/kWh | Mar 1, 2026 | **Yes** *(CARE exempt from CARE portion)* |
| *Nuclear Decommissioning (ND)* | **-$0.00002** | $/kWh | Mar 1, 2026 | **Yes** |
| *Competition Transition Charges (CTC)* | **$0.00027** | $/kWh | Mar 1, 2026 | **Yes** |
| *Energy Cost Recovery Amount (ECRA)* | **$0.00002** | $/kWh | Mar 1, 2026 | **Yes** |
| *Wildfire Fund Charge (DWR)* | **$0.00591** | $/kWh | Mar 1, 2026 | **Yes** *(CARE & Medical Baseline exempt)* |
| *New System Generation Charge (NSGC)* | **$0.00000** | $/kWh | Mar 1, 2026 | **Yes** |
| *Wildfire Hardening Charge* | **$0.00391** | $/kWh | Mar 1, 2026 | **Yes** *(CARE/FERA exempt)* |
| *Recovery Bond Charge / Recovery Bond Credit* (`+$0.00857` / `-$0.00857`) | **$0.00000 net** | $/kWh | Mar 1, 2026 | **Yes** *(CARE/FERA exempt)* |
| *Bundled PCIA* *(CCA/DA pay vintaged PCIA instead)* | **-$0.01011** | $/kWh | Mar 1, 2026 | Vintaged PCIA applies |
| **California Climate Credit** *(Aug & Sep 2026 bill cycles)* | **-$36.18 × 2** | $/household | 2026 | **Yes** |

---

#### 2. San Diego Gas & Electric (SDG&E) — Default Schedule `TOU-DR1`
* **Peak Structure:** 3-period TOU (On-Peak 4–9 p.m., Off-Peak, Super Off-Peak) with a **Baseline Adjustment Credit up to 130% of baseline**.
* **Primary Source:** Live SDG&E Total Rates Tables effective **August 1, 2026**: `8-1-26 Schedule TOU-DR1 Total Rates Table.pdf` (<https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20TOU-DR1%20Total%20Rates%20Table.pdf>) and `8-1-26 Schedule TOU-DR1-CARE Total Rates Table.pdf` (<https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20TOU-DR1-CARE%20Total%20Rates%20Table.pdf>).

| Component (`Schedule TOU-DR1`, eff. Aug 1, 2026) | Standard Value | CARE Value | Unit | Applies to CCA Customers? |
| :--- | ---: | ---: | :--- | :--- |
| **Base Services Charge — Standard** (`$0.63391` Distr + `$0.02913` PPP + `$0.13039` LGC) | **$0.79343** (~$24.15/mo) | — | $/day | **Yes** |
| **Base Services Charge — FERA / DRAH** (`$0.23736` Distr + `$0.02913` PPP + `$0.13039` LGC) | **$0.39688** (~$12.08/mo) | — | $/day | **Yes** |
| **Base Services Charge — CARE** (`$0.06674` Distr + `$0.13039` LGC) | — | **$0.19713** (~$6.00/mo) | $/day | **Yes** |
| **UDC Delivery Total (Flat across TOU periods)** | **$0.32601** | $0.32601 *(pre-35% disc.)* | $/kWh | **Yes** |
| *↳ Breakdown of UDC Total:* Transm `$0.09096` + Distr `$0.15348` + PPP `$0.01515` + ND `$0.00000` + CTC `-$0.00007` + LGC `$0.00000` + RS `$0.00005` + TRAC `$0.06644` | *(Sum = `$0.32601`)* | *(Exempt from `-$0.00864` CARE surcharge)* | $/kWh | **Yes** (Transm in Delivery) |
| **Wildfire Fund + DWR Bond Charge (`WF-NBC + DWR-BC`)** | **$0.00591** | **$0.00000** *(exempt)* | $/kWh | **Yes** |
| **Baseline Adjustment Credit** *(up to 130% of Baseline, via TRAC)* | **-$0.10702** | **-$0.06956** *(post-35%)* | $/kWh | **Yes** |
| **Generation (`Schedule EECC`) — Summer:** On-Peak / Off-Peak / Super Off-Peak | **$0.35943 / $0.13229 / $0.04241** | *(35% CARE disc. applied)* | $/kWh | No (replaced by CCA + PCIA) |
| **Generation (`Schedule EECC`) — Winter:** On-Peak / Off-Peak / Super Off-Peak | **$0.28279 / $0.19868 / $0.10527** | *(35% CARE disc. applied)* | $/kWh | No (replaced by CCA + PCIA) |
| **Total Bundled — Summer:** On-Peak / Off-Peak / Super Off-Peak *(over 130% BL)* | **$0.69135 / $0.46421 / $0.37433** | **$0.43992 / $0.29228 / $0.23386** | $/kWh | Bundled only |
| **Total Bundled — Winter:** On-Peak / Off-Peak / Super Off-Peak *(over 130% BL)* | **$0.61471 / $0.53060 / $0.43719** | **$0.39010 / $0.33543 / $0.27472** | $/kWh | Bundled only |
| **Unbundled CCA PCIA (by departure vintage, 2009–2026)** | **$0.01400 – $0.04840** *(2025–2026: `$0.04771`)* | Same *(35% CARE disc. on total)* | $/kWh | **CCA only** |
| **California Climate Credit** *(Aug & Sep 2026 bill cycles)* | **-$49.36 × 2** | **-$49.36 × 2** | $/household | **Yes** |

---

#### 3. Southern California Edison (SCE) — Default Schedule `TOU-D-4-9PM`
* **Peak Structure:** Summer weekdays On-Peak 4–9 p.m., weekends Mid-Peak 4–9 p.m.; Winter Mid-Peak 4–9 p.m., Super-Off-Peak daytime, Off-Peak overnight.
* **Primary Source:** Live SCE Residential Time-of-Use Rate Plans page (<https://www.sce.com/residential/rates/Time-Of-Use-Residential-Rate-Plans> / <https://www.sce.com/save-money/rates-financing/residential-rate-plans/time-of-use-plans>) and SCE Base Services Charge guidance (rolled out **November 2025**). *(Note: SCE's raw tariff PDF host `library.sce.com` timed out to automated `curl`; therefore, exact 5-decimal unbundled Delivery vs. Generation rider splits, exact 2026 `TOU-D` advice-letter effective date, and exact 2026 SCE vintaged PCIA table are **`UNCONFIRMED`**.)*

| Component (`Schedule TOU-D-4-9PM`) | Bundled Rate (Over Baseline) | Bundled Rate (With -$0.09/kWh Baseline Credit) | Unit | Notes |
| :--- | ---: | ---: | :--- | :--- |
| **Base Services Charge — Standard** | **$0.79/day** (`$0.79343/day`, ~$24.15/mo) | — | $/day | Eff. Nov 2025; applies to CCA |
| **Base Services Charge — FERA / DRAH** | **~$12.08/mo** *(exact 5-decimal $/day `UNCONFIRMED`)* | — | $/mo | Applies to CCA |
| **Base Services Charge — CARE** | **~$6.00/mo** *(exact 5-decimal $/day `UNCONFIRMED`)* | — | $/mo | Applies to CCA |
| **Baseline Credit** *(up to monthly baseline)* | — | **-$0.09** | $/kWh | Applies to CCA |
| **Summer Weekdays** (On-Peak 4–9 p.m. / Off-Peak) | **59¢ / 33¢** | **50¢ / 24¢** | ¢/kWh | Rounded whole-cent display on `sce.com` |
| **Summer Weekends** (Mid-Peak 4–9 p.m. / Off-Peak) | **44¢ / 33¢** | **35¢ / 24¢** | ¢/kWh | Rounded whole-cent display on `sce.com` |
| **Winter All Days** (Mid-Peak 4–9 p.m. / Off-Peak / Super-Off-Peak) | **50¢ / 36¢ / 32¢** | **41¢ / 27¢ / 23¢** | ¢/kWh | Rounded whole-cent display on `sce.com` |
| **Unbundled Delivery vs. Generation Split & Riders (PPP, WF-NBC, DWR-BC, PCIA)** | **`UNCONFIRMED`** *(raw `library.sce.com` PDF unreachable via curl)* | — | $/kWh | Transmission is in Delivery |
| **California Climate Credit** *(Aug & Sep 2026 bill cycles)* | **-$36.00 × 2** | **-$36.00 × 2** | $/household | Applies to CCA |

---

### C. California State & Local Residential Electricity Taxes

| Tax / Surcharge | Rate | Unit | Authority | Notes & Primary Source |
| :--- | ---: | :--- | :--- | :--- |
| **California State Sales & Use Tax** | **0% (Exempt)** | % | `Cal. Rev. & Tax. Code § 6353` | Electricity delivered through mains, lines, or pipes is statutorily exempt from state and local sales tax. |
| **California Energy Resources Surcharge (Energy Commission Tax)** | **$0.0003** (`0.03¢`) | $/kWh | `Cal. Rev. & Tax. Code § 40016` | Statutory state per-kWh surcharge funding the California Energy Commission; confirmed at three-tenths of a mill (**$0.0003/kWh**) for both **2025 and 2026** via CDTFA/CEC (<https://www.cdtfa.ca.gov/taxes-and-fees/energy-resources-surcharge.htm>). |
| **Municipal Utility Users Tax (UUT)** | **0% – 11%** | % of electric bill | Local city/county ordinances | Levied by charter/general-law cities and some counties across California (historically ~150+ cities; exact 2026 count of electric-taxing jurisdictions **`UNCONFIRMED`**). Tracked by the California State Controller's Office (<https://bythenumbers.sco.ca.gov/>) and `uutinfo.org`. Unincorporated areas and non-taxing cities pay 0%. |

---

### D. EIA Benchmarks for California (Primary-Source Verified)
* **Average Residential Electricity Price (EIA *Electric Power Monthly*, Table 5.6.B — Year-to-Date through October 2026):**
  * **Jan–Oct 2026 YTD (preliminary):** **32.40 ¢/kWh** (2nd highest in the United States, behind Hawaii).
  * **Jan–Oct 2025 YTD:** **31.43 ¢/kWh**.
  * *Source:* <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b> (fetched directly December 23, 2026).
* **Average Monthly Residential Usage & Bill (EIA *Average Monthly Bill — Residential*, Table 5A — 2024 Annual, latest published):**
  * **Average Monthly Consumption:** **503 kWh/month** (vs. U.S. average **863 kWh/month**).
  * **Average Retail Price (2024 full year):** **31.97 ¢/kWh** (vs. U.S. average 16.48 ¢/kWh).
  * **Average Monthly Bill (2024 full year):** **$160.86/month** (vs. U.S. average $142.26/month), across **14,217,180** residential customers.
  * *Source:* <https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf> (fetched directly December 23, 2026). *(Full-year 2025 Table 5A not yet published / **`UNCONFIRMED`**.)*

---

### E. Free Machine-Readable Sources & `robots.txt` / Scraping Audit (for Power Plan Check)

| Source | URL / Endpoint | Format & `pdftotext` / API Readability | `robots.txt` & Automated Access Status (Checked Dec 2026) |
| :--- | :--- | :--- | :--- |
| **PG&E Tariff Book PDFs** | `https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_E-TOU-C.pdf` (stable per-schedule names, e.g., `E-1`, `E-TOU-D`, `E-ELEC`, `EV2`, `D-CARE`, `E-FERA`, `ELEC_RULES_23.pdf`) | **Excellent:** Stable URLs, HTTP 200 to plain `curl`, clean tabular text via `pdftotext -layout`. | `pge.com/robots.txt` allows `*` (only disallows `/mobile/`, `/mobile_jbri/`, and `GPTBot`). **Friendly to polite Node 22 fetch.** |
| **SDG&E Total Electric Rates PDFs** | Index: `https://www.sdge.com/total-electric-rates`<br>PDFs: `https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20TOU-DR1%20Total%20Rates%20Table.pdf` | **Good:** Clean single-page/two-page tables via `pdftotext -layout` with full unbundled columns + PCIA vintage table. URLs include effective date so index HTML must be parsed to find latest PDF. | `sdge.com/robots.txt` allows `*` (standard Drupal template). HTTP 200 with browser/standard User-Agent. |
| **SCE Tariff Book PDFs** | Portal: `https://www.sce.com/regulatory/regulatory-information/tariff-books/rates-pricing-choices`<br>HTML summary: `https://www.sce.com/save-money/rates-financing/residential-rate-plans/time-of-use-plans` | **Poor / Blocked for raw PDFs:** `library.sce.com` PDF host timed out (`HTTP 000`) to automated `curl`; `sce.com` HTML pages return HTTP 200 but show only rounded whole-cent bundled rates without unbundled Delivery/Generation/PCIA breakdowns. | `sce.com/robots.txt` allows `*`; `library.sce.com/robots.txt` timed out / unreachable via automated `curl`. |
| **CPUC Rate Comparison & Historical Cost Data** | `https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/electric-rate-comparison`<br>`.../historical-electric-cost-data` | Historical IOU spreadsheets available as `.xlsx`. No bulk CSV/JSON/API export for live CCA or Joint Rate Comparison data. | `cpuc.ca.gov/robots.txt` returns 404/removed. Rate comparison page loads client-side UI. |
| **25 Individual CCA Websites & IOU JRCs** | `https://cal-cca.org/` + 25 separate CCA sites + IOU JRC PDFs | **Fragmented:** 25 separate PDFs/webpages with inconsistent layouts, seasonal definitions, and tier names; no shared machine-readable schema. | `cal-cca.org/robots.txt` allows `*`. Per-CCA `robots.txt` not individually audited (**`UNCONFIRMED`**). |
| **OpenEI URDB API** | `https://api.openei.org/utility_rates?version=7&format=json&...` | Free structured JSON (requires free API key; `DEMO_KEY` rate-limited). Covers PG&E, SCE, SDG&E, and some POUs/CCAs, though updates can lag recent advice-letter / AB 205 changes. | Public government-funded open API (NREL/DOE). |
| **EIA API v2** | `https://api.eia.gov/v2/electricity/retail-sales/data/` | Free JSON API (free API key) for monthly state/utility residential average prices, revenue, sales, and customer counts. | Public federal API. |
| **CEC Energy Data / GIS** | `https://www.energy.ca.gov/` | Utility service territory shapefiles/GeoJSON and POU/CCA directories (no live retail tariff JSON). | Public state agency portal. |

---

## 4. Discounts, Bill Credits & Financial Assistance Programs

California operates the most extensive utility bill-assistance portfolio in the United States. **Crucially, California's core statutory discounts (CARE, FERA, Medical Baseline, AMP, California Climate Credit, LIHEAP, and DAC-GT) ALL apply to CCA customers** — choosing a CCA does **not** forfeit low-income discounts.

### CARE & FERA Income Guidelines (Effective June 1, 2026 – May 31, 2027)
Verified directly from CPUC (<https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program>) and PG&E `ELEC_SCHEDS_E-FERA.pdf` (Advice `7905-E`, eff. June 1, 2026):

| Household Size | CARE Upper Limit (≤200% FPG) | FERA Income Band (200%+$1 to 250% FPG)* |
| :--- | ---: | ---: |
| **1–2 people** | **$43,280** | **$43,281 – $54,100** *(expanded under SB 1130!)* |
| **3 people** | **$54,640** | **$54,641 – $68,300** |
| **4 people** | **$66,000** | **$66,001 – $82,500** |
| **5 people** | **$77,360** | **$77,361 – $96,700** |
| **6 people** | **$88,720** | **$88,721 – $110,900** |
| **7 people** | **$100,080** | **$100,081 – $125,100** |
| **8 people** | **$111,440** | **$111,441 – $139,300** |
| **Each additional person** | **+$11,360** | **+$11,360** *(floor)* / **+$14,200** *(ceiling)* |

*\*Under **SB 1130**, California eliminated FERA's historical 3-person minimum household size requirement, opening FERA to 1–2 person households (verified in both CPUC's 2026–2027 guidelines and PG&E Advice `7905-E`, Sheet 2).*

---

### Complete Program Matrix

| Program | Who Qualifies | How Much It Saves | Combinable with CCA? | How to Apply (Official URL) |
| :--- | :--- | :--- | :--- | :--- |
| **CARE** *(California Alternate Rates for Energy — `Cal. Pub. Util. Code § 739.1`)* | Gross household income **≤200% FPG** (see table above) **OR** categorical participation in Medi-Cal, CalFresh/SNAP, SSI, WIC, LIHEAP, CalWORKs/TANF, Tribal TANF, BIA General Assistance, Head Start Income Eligible, or National School Lunch Program (NSLP). Available on all 6 IOUs (POUs have separate local programs). | **30%–35% off electric bills** (**35%** confirmed on PG&E `D-CARE` & SDG&E `TOU-DR1-CARE`) + exemption from Wildfire Fund, CARE, Wildfire Hardening, and Recovery Bond charges + **Tier 1 Base Services Charge ($6.00/mo vs. $24.15/mo)** + 20% off natural gas. | **YES.** Verified verbatim in PG&E `D-CARE` & SDG&E `TOU-DR1-CARE`: calculated as if bundled and credited directly on the IOU distribution bill. | CPUC: <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program><br>PG&E: <https://www.pge.com/care><br>SCE: <https://www.sce.com/residential/assistance/care-fera><br>SDG&E: <https://www.sdge.com/residential/pay-bill/get-payment-bill-assistance/assistance-programs> |
| **FERA** *(Family Electric Rate Assistance — `Cal. Pub. Util. Code § 739.12`, **SB 1130**)* | Gross household income **200%+$1 to 250% FPG** (all household sizes including **1–2 person households** per SB 1130). Available on Big 3 IOUs (**PG&E, SCE, SDG&E**) only. Cannot be combined concurrently with CARE. | **18% off electric bill** + exemption from Wildfire Hardening & Recovery Bond charges (PG&E) + **Tier 2 Base Services Charge ($12.08/mo vs. $24.15/mo)**. *(Electric only; no gas discount.)* | **YES.** Verified verbatim in PG&E `E-FERA` Sheet 1 & SDG&E `TOU-DR1` Note 3: calculated as if bundled and applied as a distribution reduction. | Same CPUC & IOU CARE/FERA links above. |
| **Medical Baseline Allowance** *(`Cal. Pub. Util. Code § 739`)* | Full-time household resident using qualifying electrically powered life-support/mobility equipment (e.g., CPAP, oxygen concentrator, dialysis, motorized wheelchair) or having a qualifying medical heating/cooling condition, certified by a licensed practitioner. **No income limit.** | Adds **16.5 kWh/day** (~500 kWh/month) to lowest-tier baseline allowance (or ~11% equivalent discount on non-tiered SCE plans) + exempts Wildfire Fund Charge (PG&E `E-TOU-C`) + priority PSPS/outage alerts & shutoff protections. | **YES.** Applied via IOU delivery billing and coordinated with CCA accounts. | PG&E: <https://www.pge.com/medicalbaseline><br>SCE: <https://www.sce.com/residential/assistance/medical-baseline><br>SDG&E: <https://www.sdge.com/residential/pay-bill/get-payment-bill-assistance/medical-baseline-allowance> |
| **Arrearage Management Plan (AMP)** *(CPUC `D.20-06-003`, Res. `E-5114`)* | Active **CARE or FERA** residential customer of PG&E, SCE, SDG&E (or SoCalGas) with **≥$500 past-due** electric/combined balance ($250 gas-only), with debt **≥90 days** past due, ≥6 months utility customer tenure, and at least one on-time payment. | Forgives **up to $8,000** in eligible past-due utility debt (**1/12th forgiven for each consecutive on-time payment** of current monthly bills over 12 months) + disconnection protection while enrolled. | **YES** (with participating CCAs, e.g., CPA, MCE, Ava, SDCP, CleanPowerSF). Enrolled via the IOU; participating CCAs forgive their generation share alongside IOU delivery debt. | PG&E: <https://www.pge.com/amp><br>SCE: <https://www.sce.com/residential/assistance/arrearage-management-plan><br>SDG&E: <https://www.sdge.com/residential/pay-bill/get-payment-bill-assistance/arrearage-management-plan> |
| **California Climate Credit** *(`Cal. Pub. Util. Code § 748.5`, CARB Cap-and-Trade)* | **All residential electric customers** of California's 6 IOUs (automatic; **no income limit**, no application needed). | **2026 Electric Credit** *(shifted in 2026 to summer high-bill months **August & September** for Big 3 IOUs)*:<br>• **PG&E:** **$36.18 × 2 = $72.36/yr**<br>• **SCE:** **$36.00 × 2 = $72.00/yr**<br>• **SDG&E:** **$49.36 × 2 = $98.72/yr**<br>*(Bear Valley, Liberty, PacifiCorp distribute in Apr & Nov 2026; exact Liberty/PacifiCorp 2026 amounts `UNCONFIRMED`, Bear Valley `$17.52` in Apr noted on CPUC page.)* | **YES.** Automatically credited on the IOU delivery bill for all CCA customers. | Automatic (no application). Official info: <https://www.cpuc.ca.gov/climatecredit> |
| **CA LIHEAP** *(Regular HEAP, ECIP Crisis Aid, Weatherization — CA CSD)* | Household income **≤60% State Median Income (SMI)**. Confirmed 2026 monthly limits: 1 person **$3,331.66**; 2: **$4,356.83**; 3: **$5,382.00**; 4: **$6,407.16**; 5: **$7,432.25**; 6: **$8,457.41**; 7: **$8,649.66**; 8: **$8,841.83** (+$192.21/person >10). Priority for seniors, young children, disabilities. | Variable one-time utility bill credit (Regular HEAP or Fast Track/ECIP shutoff crisis aid) + no-cost home weatherization. Exact benefit dollars vary by Local Service Provider matrix, poverty tier, and energy burden (**exact 2026 county dollar schedules `UNCONFIRMED`**). | **YES.** Paid directly to the customer's billing utility account, crediting consolidated IOU+CCA bills. | California Dept. of Community Services & Development (CSD): <https://www.csd.ca.gov/pages/liheapprogram.aspx> |
| **IOU Hardship Funds: PG&E REACH / SCE EAF / SDG&E Neighbor-to-Neighbor** | Low-income or temporary-hardship residential customers facing past-due balances / disconnection notices (eligibility caps vary by IOU; N2N targets customers ineligible for LIHEAP). | • **PG&E REACH** *(Dollar Energy Fund)*: **up to $800** in 2026 (+$100 disaster bonus; PG&E also offered Match My Payment up to $1,000)<br>• **SCE EAF** *(United Way LA)*: **up to $200** (**$300** all-electric)<br>• **SDG&E N2N:** **up to $150** | Applied to the IOU customer account; whether specific IOU shareholder charity grants exclude CCA-only generation arrears is **`UNCONFIRMED`**. | PG&E REACH: <https://www.pge.com/reach><br>SCE EAF: <https://www.sce.com/residential/assistance/energy-assistance-fund><br>SDG&E N2N: <https://www.sdge.com/residential/pay-bill/get-payment-bill-assistance/assistance-programs> |
| **DAC-GT & CSGT** *(Disadvantaged Communities Green Tariff — CPUC `D.18-06-027` & AB 2316)* | **CARE or FERA-eligible** residential customers living inside a top-25% **CalEnviroScreen Disadvantaged Community (DAC)** census tract (subject to IOU/CCA capacity caps). | **Additional 20% total electric bill discount** stacked on top of CARE/FERA + 100% renewable solar power (no rooftop panels required). *(CSGT largely transitioned into DAC-GT & AB 2316 CRE program by 2026.)* | **YES.** Administered by both the Big 3 IOUs and participating CCAs (e.g., MCE, Ava, CPA, CleanPowerSF, SDCP, SJCE, PCE). | CPUC: <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/solar-in-disadvantaged-communities> (and local IOU/CCA enrollment pages). |
| **Energy Savings Assistance (ESA) Program** | Income-qualified residential customers (generally aligned with CARE/FERA income thresholds; exact 2026 ESA 250% FPG cap **`UNCONFIRMED`** directly on CPUC ESA page). | **No-cost** home weatherization, insulation, lighting, and energy-efficient appliance upgrades (reduces kWh usage rather than $/kWh rate). | **YES.** Available to IOU and CCA customers alike. | CPUC: <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/energy-efficiency/energy-savings-assistance-program> |
| **Budget / Level Pay Billing** | Residential customers of PG&E, SCE, or SDG&E in good standing. | **$0 net annual discount** (averages 12 months of electricity costs into predictable monthly payments with periodic true-up). | **Partially / Varies:** Applies to IOU charges; whether every CCA's generation charges are included inside IOU Level Pay averaging is **`UNCONFIRMED`**. | PG&E: <https://www.pge.com/budgetbilling><br>SCE: <https://www.sce.com/residential/billing-payment/level-pay-plan><br>SDG&E: <https://www.sdge.com/residential/pay-bill/payment-options/level-pay-plan> |
| **Senior, Disability, Military/Veteran & Disconnection Protections** *(CPUC `D.20-06-003`)* | **No statewide CPUC rate discount solely for senior, disability, or military/veteran status** (confirmed via CPUC; seniors/veterans qualify for CARE/FERA by income or Medical Baseline by medical need; some POUs like LADWP offer separate senior/lifeline discounts). | **Consumer protections (`D.20-06-003`):** Permanent ban on disconnections during extreme weather (**>100°F or <32°F** within 72-hour look-ahead, with further 2025–2026 extreme-heat refinements), mandatory **12-month payment plans** prior to shutoff, Third-Party Notification, and **Vulnerable Customer** protections for seniors (65+) and Medical Baseline households. | **YES.** Disconnection protections govern the IOU delivery meter for all bundled and CCA customers. | CPUC Disconnections & Assistance: <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/infrastructure/disconnection> |

---

## Sources

1. **California Public Utilities Code § 365.1 (Direct Access):** <https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=365.1>
2. **California Public Utilities Code § 366.2 (Community Choice Aggregation):** <https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=366.2>
3. **California Revenue & Taxation Code § 6353 (Sales Tax Exemption) & § 40016 (Energy Resources Surcharge):** <https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=6353.> / <https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=RTC&sectionNum=40016.>
4. **CDTFA Energy Resources Surcharge Rates (2025–2026: $0.0003/kWh):** <https://www.cdtfa.ca.gov/taxes-and-fees/energy-resources-surcharge.htm>
5. **CPUC Direct Access & CCA Regulatory Information:** <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/direct-access> & <https://www.cpuc.ca.gov/consumer-support/consumer-programs-and-services/electrical-energy-and-energy-efficiency/community-choice-aggregation-and-direct-access-/cca-regulatory-information>
6. **CPUC Electric Rate Comparison & Historical Electric Cost Data:** <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/electric-rate-comparison> & <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/historical-electric-cost-data>
7. **CPUC AB 205 / Decision `D.24-05-028` (Base Services Charge / IGFC):** <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-rates>
8. **CPUC CARE & FERA Program (2026–2027 Income Guidelines & SB 1130):** <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program>
9. **CPUC California Climate Credit (2026 Schedule & Amounts):** <https://www.cpuc.ca.gov/climatecredit>
10. **CPUC Disconnections (`D.20-06-003`) & Solar in Disadvantaged Communities (DAC-GT / AB 2316):** <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/infrastructure/disconnection> & <https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/solar-in-disadvantaged-communities>
11. **PG&E Tariff Book PDFs (Verified Direct `pdftotext` Reads):**
    * `Schedule E-TOU-C` (eff. Mar 1 & Jun 1, 2026): <https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_E-TOU-C.pdf>
    * `Electric Rule 23` (CCA Service, eff. Jul 17, 2024): <https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_RULES_23.pdf>
    * `Schedule E-CCA` (CCA Services & $4.24 Re-Entry Fee): <https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_E-CCA.pdf>
    * `Schedule D-CARE` (35% discount & CCA rules, eff. Mar 1, 2026): <https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_D-CARE.pdf>
    * `Schedule E-FERA` (18% discount, 1–2 person expansion, CCA rules, eff. Jun 1, 2026): <https://www.pge.com/tariffs/assets/pdf/tariffbook/ELEC_SCHEDS_E-FERA.pdf>
12. **SDG&E Total Electric Rates Portal & Verified August 1, 2026 Tariff PDFs:**
    * Portal: <https://www.sdge.com/total-electric-rates>
    * `Schedule TOU-DR1` (eff. Aug 1, 2026): <https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20TOU-DR1%20Total%20Rates%20Table.pdf>
    * `Schedule TOU-DR1-CARE` (eff. Aug 1, 2026): <https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20TOU-DR1-CARE%20Total%20Rates%20Table.pdf>
    * `Schedule DR` (eff. Aug 1, 2026): <https://www.sdge.com/sites/default/files/regulatory/8-1-26%20Schedule%20DR%20Total%20Rates%20Table.pdf>
13. **SCE Residential TOU Rate Plans & Tariff Portal:**
    * TOU Plans: <https://www.sce.com/save-money/rates-financing/residential-rate-plans/time-of-use-plans>
    * Tariff Books Portal: <https://www.sce.com/regulatory/regulatory-information/tariff-books/rates-pricing-choices>
14. **EIA Electric Power Monthly Table 5.6.B (Jan–Oct 2026 YTD & 2025):** <https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b>
15. **EIA Average Monthly Bill — Residential Table 5A (2024 Annual):** <https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf>
16. **California CSD LIHEAP (2026 60% SMI Guidelines):** <https://www.csd.ca.gov/pages/liheapprogram.aspx>
17. **CalCCA (25 Active CCAs & Impact Overview):** <https://cal-cca.org/cca-impact/>
18. **California State Controller's Office (Utility Users Tax Open Data):** <https://bythenumbers.sco.ca.gov/>
19. **OpenEI URDB API & EIA API v2:** <https://api.openei.org/utility_rates> & <https://www.eia.gov/opendata/>

---

## UNCONFIRMED

The following items could not be verified verbatim from a primary source during this research pass and are explicitly marked **`UNCONFIRMED`**:

1. **SCE `Schedule TOU-D` raw tariff PDF breakdown:** SCE's PDF host (`library.sce.com`) timed out (`HTTP 000`) to automated `curl`; therefore, SCE's exact 5-decimal unbundled Delivery vs. Generation rates, itemized non-bypassable riders (PPP, Wildfire Fund, DWR-BC, ND, CTC), exact 5-decimal FERA/CARE Base Services Charge $/day values, exact 2026 advice-letter effective date for `TOU-D`, and 2026 vintaged PCIA table are **`UNCONFIRMED`**.
2. **PG&E 2026 unbundled vintaged PCIA table (`Schedule CCA-CRS`) & IOU Franchise Fee Surcharge (FFS):** Exact 2026 per-kWh CCA PCIA rates by departure vintage for PG&E and SCE, and exact 2026 per-kWh Franchise Fee Surcharges across PG&E, SCE, and SDG&E, were not read from raw `CCA-CRS`/FFS tariff sheets (**`UNCONFIRMED`**).
3. **SCE & SDG&E residential CCA re-entry fees & individual CCA opt-out fees:** PG&E's `$4.24/account` re-entry fee was verified in `Schedule E-CCA`, but exact 2026 residential re-entry fees in SCE Rule 23 / SDG&E Rule 27 (and exact SDG&E TBS tariff schedule code) and per-CCA residential opt-out administrative fees (commonly $0–$5) were not read from raw tariff/CCA PDFs (**`UNCONFIRMED`**).
4. **Statewide official CCA vs. IOU net savings/loss audit:** No statewide CPUC or California Attorney General report aggregating total net residential dollar savings or losses across all 25 CCAs was found (**`UNCONFIRMED`**).
5. **Exact roster of all 25 active CCAs and 4 electric cooperatives:** Active count of 25 CCAs (CalCCA/CPUC) and 47–48 POUs / 4 co-ops (CEC/CMUA) was verified, but the complete, up-to-date 2026 membership roster (e.g., whether Santa Barbara Clean Energy is counted separately among the 25) and the verbatim CEC 4-cooperative list were not checked line-by-line (**`UNCONFIRMED`**).
6. **Exact 2026 count of CA municipalities imposing an electric Utility Users Tax (UUT):** The 0%–11% range and SCO tracking are confirmed, but the exact 2026 tally of electric-taxing cities/counties is **`UNCONFIRMED`**.
7. **2025 full-year EIA Table 5A average monthly usage/bill:** Only 2024 Annual Table 5A (`503 kWh/mo`, `$160.86/mo`) was published on EIA as of December 23, 2026; 2025 full-year Table 5A is **`UNCONFIRMED`**.
8. **Small IOU 2026 Climate Credit exact dollar amounts (Liberty & PacifiCorp):** April & November 2026 schedule and Bear Valley's `$17.52` April credit were confirmed on `cpuc.ca.gov/climatecredit`, but Liberty and PacifiCorp exact 2026 dollar amounts are **`UNCONFIRMED`**.
9. **CA LIHEAP 2026 county-level benefit dollar matrices & ESA 250% FPG cap:** 2026 statewide 60% SMI eligibility limits were confirmed via CSD, but individual Local Service Provider benefit dollar schedules and exact 2026 ESA income thresholds are **`UNCONFIRMED`**.
10. **IOU hardship funds (REACH / EAF / N2N) & Level Pay CCA-generation inclusion nuances:** Exact rules on whether IOU shareholder hardship grants cover CCA generation arrears and which CCAs participate inside IOU Level Pay averaging are **`UNCONFIRMED`**.
11. **Per-CCA `robots.txt` policies:** Only `pge.com`, `sce.com`, `sdge.com`, `cpuc.ca.gov`, and `cal-cca.org` were audited; individual `robots.txt` rules across all 25 CCA websites are **`UNCONFIRMED`**.
