# Montana (MT) — Retail Electricity Market & Bill-Reduction Research

**Research Date:** December 24–29, 2026  
**Target Site:** Power Plan Check (`https://power-plans.usefulailab.org`)  
**Verification Standard:** All figures, rates, effective dates, statutes, taxes, and eligibility rules below are verified directly in primary sources (Montana Code Annotated, utility tariff PDFs/XLSX/HTML, EIA tables/API, state agency pages). Anything not directly verified in a primary source is explicitly labeled `UNCONFIRMED` and cataloged in Section 6.

---

## 1. Retail Electricity Choice Status

**Status: NONE for Residential & Small Commercial Customers (Re-regulated Monopoly; Choice Restricted to Legacy / Large Loads ≥ 5 MW).**

Montana is a **re-regulated electricity market** where households cannot choose an alternative electricity supplier:

- **1997 Restructuring vs. 2007 Re-regulation:** Montana originally enacted retail electricity restructuring in 1997 (SB 390, Ch. 505, L. 1997), but reversed retail choice for residential and small commercial customers in 2007 via **House Bill 25** (Ch. 491, L. 2007, *Electric Utility Industry Generation Reintegration Act*), codified in **MCA Title 69, Chapter 8**.
- **Statutory Prohibition for Customers < 5 MW (`MCA § 69-8-201`):**
  - Under **MCA § 69-8-201(2)(b)** (2025 MCA), *"A retail customer that has an individual load with an average monthly demand of less than 5,000 kilowatts and that is currently purchasing electricity from a public utility may not choose to purchase electricity from another source after October 1, 2007."*
  - Under **MCA § 69-8-201(2)(a)**, any customer < 5,000 kW who was *already* buying from an alternative supplier on October 1, 2007 may continue doing so, or may return to the public utility (subject to MT PSC rule/order), after which they may not switch back out. In practice, residential retail choice does not exist in Montana.
  - Under **MCA § 69-8-201(1)(a)–(c)**, large customers with an average monthly demand **≥ 5,000 kW (5 MW)** who were not taking utility supply on October 1, 2007 remain on competitive supply and may only take regulated public utility supply if they demonstrate to the Montana Public Service Commission (MT PSC) that doing so *"will not adversely impact the public utility's other customers over the long term."* (This explains why EIA's 2024 Montana Electricity Profile still shows 3,084,916 MWh of "energy-only provider sales" alongside 12,482,097 MWh of full-service utility sales—these are large industrial/commercial loads ≥ 5 MW, not residential accounts.)
- **Exemption for Montana-Dakota Utilities (`MCA § 69-8-201(4)(a)`):** A public utility operating as a single integrated multistate operation with no portion in the Columbia River basin (i.e., **Montana-Dakota Utilities Co. [MDU]** in eastern Montana) is exempt from Chapter 8 restructuring (except Universal System Benefits under § 69-8-402 and specified sections) and never offered retail choice.
- **Electric Cooperatives (`MCA § 69-8-301` — Repealed):** Cooperative customer-choice opt-in authority under **MCA § 69-8-301** was **repealed** by Sec. 21, Ch. 491, L. 2007 (HB 25). Electric cooperatives are member-owned, self-regulated by their boards (not rate-regulated by the MT PSC), and do not offer residential retail choice.
- **Community Choice Aggregation (CCA) / Municipal Aggregation:** **Not authorized.** Montana has no CCA-enabling statute, and because MCA § 69-8-201(2)(b) bars retail customers < 5,000 kW from leaving default utility supply, municipalities have no statutory authority to aggregate residential electricity loads.

---

## 2. Non-Choice Market Structure & Household Bill-Lowering Options

### Utility Landscape (EIA Form 861 / Table 6 [2024] & MECA)

Montana's 557,432 residential electricity customers (EIA 2024 Table 5a) are served by a mix of investor-owned utilities (IOUs), rural electric cooperatives, one federal utility, and one small municipal utility:

| Ownership Type | Count in MT | Major Providers & 2024 EIA Residential Customers / Avg. Rate | Regulatory Oversight |
|---|---|---|---|
| **Investor-Owned Utilities (IOUs)** | **2 major** (+ 2 tiny border-fringe IOUs in EIA Table 6) | • **NorthWestern Energy LLC (MT):** 328,125 res. customers (14.23¢/kWh) — ~58.9% of MT households<br>• **Montana-Dakota Utilities Co. (MDU):** 19,616 res. customers (12.89¢/kWh; ~25,500 total MT electric customers across 30 eastern MT communities)<br>• *Border-fringe IOUs in EIA Table 6:* Black Hills Power (12 res. cust., 6.96¢/kWh), Avista Corp (9 res. cust., 8.50¢/kWh) | **Montana Public Service Commission (MT PSC)** (`psc.mt.gov`) |
| **Electric Cooperatives** | **25** distribution co-ops (per MECA; 9 large co-ops listed individually in EIA Table 6, remainder in EIA-861S adjustment row) | • **Flathead Electric Cooperative:** 63,317 res. customers (9.67¢/kWh; largest co-op in MT)<br>• **Yellowstone Valley Electric Co-op:** 21,182 res. customers (13.35¢/kWh)<br>• **Missoula Electric Co-op:** 14,686 res. customers (10.50¢/kWh)<br>• **Fergus Electric Co-op:** 6,682 (15.52¢/kWh)<br>• **Northern Lights, Inc.:** 3,985 (12.52¢/kWh)<br>• **Lower Yellowstone REA:** 3,499 (8.83¢/kWh)<br>• **Fall River Rural Elec Co-op:** 1,508 (11.39¢/kWh)<br>• Plus smaller MECA co-ops (e.g., Ravalli, Vigilante, Glacier, Sun River, etc.) grouped in EIA Table 6's 78,440-customer 861S adjustment row | Member-elected Boards of Trustees (not MT PSC rate-regulated) |
| **Federal Utility** | **1** | • **USBIA – Mission Valley Power:** 16,292 res. customers (8.91¢/kWh) — serves Flathead Indian Reservation area | U.S. Bureau of Indian Affairs / Confederated Salish & Kootenai Tribes |
| **Municipal Utilities** | **1** | • **City of Troy** (Lincoln County; ~900 residents; purchases wholesale power; reports via EIA-861S; exact 2024 residential customer count `UNCONFIRMED` in Table 6) | City of Troy local government |

*(Sources: EIA 2024 Form 861 Table 6 `table_6.pdf`, EIA 2024 Table 5a, Montana Electric Cooperatives' Association `https://www.mtco-ops.com/`, MDU Rate Cases page.)*

### Household Bill-Lowering Options (Non-Choice Levers)

1. **Optional Time-of-Use (TOU) / Peak Demand Management:**
   - **Montana-Dakota Utilities (MDU) — Optional Time-of-Day Residential Electric Service (`Rate 16`):** Actively available across all MDU Montana communities (`MTElectric16.pdf`, effective April 1, 2026). Higher daily Basic Service Charge ($0.36/day vs. $0.19/day on Rate 10), but lower Off-Peak Energy (**6.514¢/kWh** base vs. 7.264¢ winter / 9.261¢ summer on Rate 10). On-Peak is **Mon–Fri, 12:00 p.m.–8:00 p.m. local time** (7.112¢/kWh Oct–May; 10.481¢/kWh Jun–Sep). Requires a **1-year minimum commitment**. Eligible for the same 20%–30% LIEAP Low-Income Discount as Rate 10.
   - **Flathead Electric Cooperative — Mandatory Peak-Hour Demand Charge (Northwest MT):** All Northwest MT residential accounts have a **$4.93/kW Peak Demand Charge** (effective June 1, 2026) applied to the highest hourly demand during **Mon–Fri 7:00–10:00 a.m. and 5:00–8:00 p.m.** (exempt weekends and 6 major holidays). Shifting heavy loads (EV charging, water heaters, laundry, dishwashers, electric heat) outside those 6 weekday peak hours directly lowers bills. Flathead Electric also offers Demand Reduction Programs (`https://www.flatheadelectric.com/energy-solutions/demand-reduction-programs/` — specific incentive dollar amounts `UNCONFIRMED`).
   - **NorthWestern Energy — No Territory-Wide Residential TOU or EV Rate:** Standard residential service (`REDS-1` + `ESS-1`) is flat volumetric per kWh. The tariff book lists only a legacy 2012 pilot (`11 - Residential Smart Grid Time-of-Use Demo [RSGTOUD-1]`, March 2012); current availability of any territory-wide residential TOU or EV rate is **none** (confirmed via NWE's active Montana Electric Tariffs index; `RSGTOUD-1` PDF readability/closure terms `UNCONFIRMED`).
2. **Low-Income Rate Discounts (USB-Funded):**
   - **MCA § 69-8-402** requires Montana public utilities (IOUs) to dedicate at least **50%** of their Universal System Benefits (USB) funding (originally benchmarked at 2.4% of 1995 Montana retail sales revenue) to low-income energy and weatherization assistance, and cooperatives to dedicate at least **17%**.
   - **MDU Low-Income Discount (`Rate 10` Sheet 3.1 & `Rate 16` Sheet 7.1):** Verified directly in tariff PDFs — **30%** (0–60% FPL), **25%** (61–90% FPL), or **20%** (91% FPL to LIEAP max) off the billed amount for LIEAP recipients.
   - **NorthWestern Energy Low-Income Discount:** Funded through USB (`E-USBC-1`) and tied to LIHEAP qualification. Secondary sources report **25% (Nov–Apr)** and **15% (May–Oct)** on electric bills/delivery charges; however, `REDS-1` is a scanned image-only PDF and NWE's payment assistance webpage omits the percentages, so exact percentages and bill-component scope are marked **`UNCONFIRMED`** pending OCR of `REDS-1`.
3. **Budget / Balanced Billing:**
   - **NorthWestern Energy — Budget Billing:** Equalizes monthly bills year-round based on 12-month usage patterns; reviewed periodically (no more than once per quarter) with advance notice before adjustments (`https://www.northwesternenergy.com/billing-payment/billing-options`).
   - **MDU — Balanced Billing:** Available via MDU Online Account Services (`https://www.montana-dakota.com/customer-service/online-account-services/`).
   - **Flathead Electric Cooperative — Billing Options:** Offers levelized/budget billing options (`https://www.flatheadelectric.com/my-account-bill/billing-options/` — exact averaging mechanics `UNCONFIRMED` from primary page).
4. **Green Tariffs & Community Solar:**
   - **NorthWestern Energy — E+ Green (`Schedule EGPS-1`):** Voluntary Green-e certified renewable energy add-on (wind, solar, biomass, geothermal RECs) at **$1.25 per 100 kWh block per month** (minimum 1 block; cancelable at customer's request; Docket 2020.03.034, Order 7739, approved July 28, 2020). Note: this increases (does not lower) bills.
   - **Flathead Electric Cooperative — Community Solar:** Pioneered Montana community solar (`https://www.flatheadelectric.com/about-my-co-op/how-we-provide-power/community-solar/`); current subscription availability and per-kWh bill credit amounts are `UNCONFIRMED`.
   - **MDU — Net Metering (`Rate 92`) & Net Billing (`Rate 94`):** Available for customer-sited distributed generation; MDU does not list a standalone residential green power tariff on its MT electric tariff index.

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. State & Local Electricity Taxes in Montana

- **State Sales Tax:** **0% (None).** Montana has **no general state sales tax** on electricity or retail goods.
- **Wholesale Energy Transaction (WET) Tax (`MCA § 15-72-104`):** **$0.00015 per kWh** (*"0.015 cent per kilowatt hour"*) imposed on electricity transmitted by a transmission services provider in Montana. For in-state delivery, the taxpayer is the distribution services provider (recovered in utility rates/tax trackers).
- **Electrical Energy Producers' License Tax (`MCA § 15-51-101`):** **$0.0002 per kWh** (*"$.0002 per kilowatt hour"*) imposed quarterly on all electricity generated, manufactured, or produced in Montana, measured at the place of production (embedded in generation/supply costs).
- **Utility Property Taxes & Trackers (`MCA § 15-72-104` & Utility Tax Line Items):** Montana's largest visible tax impact on residential IOU electric bills is **state and local property taxes** passed through via utility tax trackers (shown explicitly on NorthWestern Energy bills as Distribution Tax, Supply Taxes, and Transmission Tax totaling **2.048¢/kWh** as of Dec 1, 2026; and on MDU bills via **Electric Tax Tracking Adjustment Rate 56**, adjusted annually every Jan 1 as a percentage of base margin). Local/municipal franchise fees or tribal taxes may also apply in specific jurisdictions (`UNCONFIRMED` city-by-city).

---

### B. Residential Bill Structure — Top 3 Montana Utilities

#### 1. NorthWestern Energy (Montana) — Standard Residential (`REDS-1` + `ESS-1`)
**Source:** Official machine-readable workbook `rates-at-a-glance.xlsx` (`Rate Summary` & `Current Rate Sheet` tabs)  
**Effective Date:** **December 1, 2026** (Excel serial date `46357`)

| Bill Component | Tariff Schedule | Rate | Monthly Cost at 750 kWh | % of 750 kWh Bill |
|---|---|---:|---:|---:|
| **Monthly Service Charge** | `REDS-1` | **$4.20 / month** | $4.20 | 3.42% |
| **Supply** (PCCAM / Base Supply) | `ESS-1` / `EPCC-1` | $0.062738 / kWh | $47.05 | 38.28% |
| **Deferred Supply** (PCCAM true-up) | `ESS-1` / `EPCC-1` | $0.012176 / kWh | $9.13 | 7.43% |
| **Supply Taxes** | `ESS-1` | $0.005201 / kWh | $3.90 | 3.17% |
| **CTC-QF** (Qualifying Facility transition) | `CTC-QF-1` | $0.003187 / kWh | $2.39 | 1.94% |
| **Transmission – Energy** | `ESS-1` | $0.012690 / kWh | $9.52 | 7.75% |
| **Distribution – Energy** | `REDS-1` | $0.044983 / kWh | $33.74 | 27.45% |
| **Distribution Tax** | `REDS-1` | $0.012217 / kWh | $9.16 | 7.45% |
| **Transmission Tax** | `ESS-1` | $0.003062 / kWh | $2.30 | 1.87% |
| **BPA Residential Exchange Credit** | `REDS-1` | -$0.002133 / kWh | -$1.60 | -1.30% |
| **Wildfire Protection Charge** | `WMBA-1` | $0.002815 / kWh | $2.11 | 1.72% |
| **Universal System Benefits Charge (USBC)** | `E-USBC-1` | $0.001334 / kWh | $1.00 | 0.81% |
| **Total Volumetric Rate (Incl. Tax)** | — | **$0.158270 / kWh** | $118.70 | 96.58% |
| **Total Monthly Bill (750 kWh)** | — | **16.387¢/kWh all-in** | **$122.90** | **100.00%** |

- **Embedded Tax Summary (`Current Rate Sheet`):** Total embedded utility taxes = **$0.020480 / kWh** (2.048¢/kWh, or 12.94% of the volumetric rate).
- **Major Riders:** PCCAM (`EPCC-1` — Power Costs and Credits Adjustment Mechanism, flowing through fuel/purchased power costs & deferred supply), USBC (`E-USBC-1`, $0.001334/kWh), Wildfire Mitigation Balancing Account (`WMBA-1`, $0.002815/kWh, added Jan 2026), CTC-QF (`CTC-QF-1`, $0.003187/kWh), BPA Residential Exchange Credit (-$0.002133/kWh), and property/state tax trackers.

#### 2. Flathead Electric Cooperative — Residential Service (`RES01`)
**Source:** Official Rates & Service Fees HTML (`https://www.flatheadelectric.com/my-account-bill/my-bill/rates-service-fees/`)  
**Effective Date:** **June 1, 2026** (reflecting an overall 5.5% rate increase)

- **Northwest Montana Service Area (Main Territory):**
  - **Basic Charge:** **$26.66 / month** (single-phase) | **$36.28 / month** (three-phase)
  - **Peak Demand Charge:** **$4.93 / kW** during peak hours (**Mon–Fri, 7:00–10:00 a.m. and 5:00–8:00 p.m.**; no demand charges on weekends or New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving Day, Christmas Day, plus following Monday if a holiday falls on Sunday).
  - **Tiered Energy Charge:**
    - First 600 kWh/month: **$0.0547 / kWh**
    - 601–3,500 kWh/month: **$0.0644 / kWh**
    - 3,501+ kWh/month: **$0.1002 / kWh**
  - **Co-op Reported Average Residential Rate:** **9.66¢/kWh** (EIA 2024 average: 9.67¢/kWh).
  - *Illustrative 750 kWh single-phase bill assuming 4 kW peak demand:* $26.66 + (4 × $4.93 = $19.72) + (600 × $0.0547 = $32.82) + (150 × $0.0644 = $9.66) = **$88.86/mo** (11.85¢/kWh all-in).
- **South Central Montana Service Area** (Silver Gate, Cooke City, Silvertip, Elk Basin & WY-MT border):
  - **Basic Charge:** **$26.66 / month** (single-phase) | **$36.28 / month** (three-phase)
  - **Energy Charge:** **$0.14846 / kWh** (flat); **No Demand Charge**.

#### 3. Montana-Dakota Utilities Co. (MDU) — Residential (`Rate 10`) & Optional TOU (`Rate 16`)
**Source:** Official tariff PDFs `MTElectric10.pdf`, `MTElectric16.pdf`, `MT_Electric55.pdf`, `MT_Electric56.pdf`, `MTElectric58.pdf`  
**Effective Date:** **April 1, 2026** (Docket No. 2025.09.072, Order No. 8039G — interim rates; Rates 55/56/58 base sheets effective October 1, 2023 under Docket 2022.11.099, Order 7876f)

- **Standard Residential (`Rate 10`, Sheet No. 3):**
  - **Basic Service Charge:** **$0.19 / day** (~$5.70 per 30-day month)
  - **Base Energy Charge:**
    - October–May (Winter): **7.264¢ / kWh**
    - June–September (Summer): **9.261¢ / kWh**
  - **Base Fuel & Purchased Power:** **2.336¢ / kWh**
  - **Interim Rate Increase:** **+22.008%** applied to Basic Service Charge and Energy Charge (effective April 1, 2026, Docket 2025.09.072, Order 8039G). *(Effective base+interim: ~$0.2318/day fixed + 8.863¢/kWh winter / 11.299¢/kWh summer + 2.336¢/kWh base fuel = **11.199¢/kWh winter** / **13.635¢/kWh summer** before riders.)*
- **Optional Time-of-Day Residential (`Rate 16`, Sheet No. 7):**
  - **Basic Service Charge:** **$0.36 / day** (~$10.80 per 30-day month)
  - **On-Peak Energy (Mon–Fri 12:00 p.m.–8:00 p.m. local):** **7.112¢/kWh** (Oct–May) | **10.481¢/kWh** (Jun–Sep)
  - **Off-Peak Energy (all other hours):** **6.514¢/kWh**
  - **Base Fuel & Purchased Power:** **2.336¢/kWh**
  - **Interim Rate Increase:** **+22.008%** on Basic Service Charge and Energy Charge.
- **Applicable Riders (Both Rate 10 & Rate 16):**
  - **Electric USBC (`Rate 55`):** **0.1566¢ / kWh** ($0.001566/kWh) for residential/all non-large accounts (effective Oct 1, 2023).
  - **Electric Tax Tracking Adjustment (`Rate 56`):** Adjusted annually effective **January 1** as a percentage applied to base margin (Basic Service + Energy Charges), shown as a separate bill line; exact 2026 percentage is **`UNCONFIRMED`** (not posted as a separate PDF on MDU's MT page).
  - **Fuel & Purchased Power Cost Tracking Adjustment (`Rate 58`):** Adjusted **monthly** (1st of each month) for 90% of changes above/below the 2.336¢/kWh secondary base fuel cost, plus annual July 1 Unreflected Fuel Cost Account amortization; exact December 2026 Montana FPPCA ¢/kWh is **`UNCONFIRMED`** (MDU posts monthly FPPCA PDFs for ND and SD on its tariff page, but not MT).

---

### C. EIA Residential Benchmarks for Montana

| Metric | Montana Value | U.S. Benchmark | Period / Source |
|---|---:|---:|---|
| **YTD Avg. Residential Price** | **14.35 ¢/kWh** *(2025 YTD: 13.04¢)* | **18.22 ¢/kWh** *(2025 YTD: 17.21¢)* | **YTD through Oct 2026** — EIA EPM Table 5.6.B |
| **Recent Monthly Residential Prices** | **Oct 2026: 15.12¢** \| **Sep 2026: 15.69¢** \| **Aug 2026: 15.57¢** | — | **EIA API v2** (`electricity/retail-sales`, monthly) |
| **Annual Avg. Monthly Usage** | **852 kWh / month** *(852.16 exact)* | **863 kWh / month** | **2024 Annual** — EIA Table 5a |
| **Annual Avg. Residential Price** | **12.66 ¢/kWh** | **16.48 ¢/kWh** | **2024 Annual** — EIA Table 5a |
| **Annual Avg. Monthly Bill** | **$107.91 / month** | **$142.26 / month** | **2024 Annual** — EIA Table 5a |
| **Total Residential Customers** | **557,432** | 143,144,185 | **2024 Annual** — EIA Table 5a |
| **All-Sector Avg. Retail Price** | **10.83 ¢/kWh** *(rank #37)* | — | **2024** — EIA Montana Electricity Profile |

---

### D. Machine-Readable Data Sources, `robots.txt`, WAF & PDF Quality Audit

| Source | `robots.txt` Policy | HTTP / WAF Status | Machine-Readability & Automated Ingestion Assessment |
|---|---|---|---|
| **NorthWestern Energy** (`www.northwesternenergy.com`) | **404 (No `robots.txt`)** — no disallow rules | **HTTP 200**, no WAF block | **Mixed — Excellent XLSX, Poor PDFs:**<br>• **`rates-at-a-glance.xlsx` (292 KB):** **A+ machine-readable Excel** updated monthly/regularly (current as of **Dec 1, 2026**); clean OpenXML cells with every residential bill line item.<br>• **Tariff PDFs:** **`REDS-1`, `E-USBC-1`, and `WMBA-1` are SCANNED IMAGE-ONLY PDFs** (`pdftotext` yields empty form feeds); `EGPS-1` has noisy OCR text; `ESS-1` (1.1 MB) timed out at 20s. Rely on `rates-at-a-glance.xlsx` for automated rate pulls. |
| **Montana-Dakota Utilities** (`www.montana-dakota.com`) | **HTTP 200** — Only `Disallow: /wp-admin/`; **all tariff PDFs & pages ALLOWED** | **HTTP 200**, no WAF block | **Good PDFs, Missing Monthly MT Rider Values:**<br>• All Montana electric tariff PDFs (`MTElectric10.pdf`, `MTElectric16.pdf`, `MT_Electric55.pdf`, `MT_Electric56.pdf`, `MTElectric58.pdf`) have **clean native text layers** (`pdftotext` extracts cleanly; minor OCG warning on `MTElectric58.pdf` does not affect text).<br>• Gap: Monthly MT FPPCA (Rate 58) and annual Tax Tracking % (Rate 56) are not published as standalone machine-readable files on MDU's site. |
| **Flathead Electric Co-op** (`www.flatheadelectric.com`) | **HTTP 200** — **`Disallow: /wp-content/` and `/wp-content/uploads/`** (PDFs disallowed!); HTML pages ALLOWED | **HTTP 200**, no WAF block | **Clean HTML, PDFs Disallowed by `robots.txt`:**<br>• Do **NOT** scrape PDFs under `/wp-content/uploads/`.<br>• Fortunately, the entire Residential Service Rate schedule (basic charge, peak demand charge, peak hours, tiered kWh rates, effective date) is rendered directly in **clean static HTML** at `/my-account-bill/my-bill/rates-service-fees/`. |
| **MT PSC Website** (`psc.mt.gov`) | **HTTP 200** — Open (`Disallow` only `/*508*`, `/examples-widgets`, `/508pages`) | **HTTP 200**, no WAF block | Static CMS pages; useful for press releases/general info, not structured tariff tables. |
| **MT PSC REDDI Portal** (`reddi.mt.gov`) | **404 (No `robots.txt`)** | **HTTP 302** → `https://reddi.mt.gov/prweb/` (Pega app) | **Poor for automated scraping:** Pega web application requiring interactive Guest session/UI navigation; no open REST/bulk CSV tariff endpoint found. |
| **EIA API v2 & Tables** (`api.eia.gov`, `www.eia.gov`) | **HTTP 200** — `Allow: /` (tables & API allowed) | **HTTP 200** (`DEMO_KEY` verified) | **A+ machine-readable:** JSON API v2 (`electricity/retail-sales`), HTML Table 5.6.B, and XLSX/PDF Form 861 tables (`table_5a.xlsx`, `table_6.pdf`) work cleanly. |
| **OpenEI URDB** (`openei.org`) | **HTTP 200** — **`Disallow: /apps/USURDB/download/usurdb.csv`, `/services/api/`, `/datasets/files/`** | **HTTP 200** (wiki pages allowed) | **Caution:** `robots.txt` disallows automated crawling of `/services/api/` and `/apps/USURDB/download/usurdb.csv`; wiki pages for NWE/Flathead/MDU exist, though MDU entries skew toward ND/SD. Check NREL/OpenEI API key terms before automated ingestion. |
| **Montana Legislature (`archive.legmt.gov` / `legmt.gov`)** | `archive.legmt.gov`: **404** (open); `legmt.gov`: blocks AI crawlers + `Crawl-delay: 10` | **HTTP 200** on `archive.legmt.gov` | Clean static HTML for 2025 MCA statutes on `archive.legmt.gov`. |
| **Montana ARM (`rules.mt.gov`)** | **HTTP 200** — `Disallow:` (open) | **HTTP 200**, JS-rendered shell | Montana SOS `rules.mt.gov` serves a client-side JS shell (`Montana SOS`) on `curl`; requires browser rendering to read verbatim rule text. |

---

## 4. Discounts and Bill Help Programs

*(Note: Because Montana has **no residential retail electric choice**, the "Combinable with Supplier Contract" column is **N/A (no residential choice)** for all programs below.)*

| Program | Eligibility (% FPL / % SMI / Other) | Savings / Benefit Amount | Combinable with Supplier Contract? | Official URL to Apply / Info |
|---|---|---|---|---|
| **Montana LIHEAP** (DPHHS) | **1–9 person HH:** ≤ **60% SMI** (2026–2027: $36,120 for 1; $47,234 for 2; $58,348 for 3; $69,463 for 4; up to $97,942 for 9). **10+ HH:** ≤ **150% FPL** ($100,620 for 10; +$8,520/person). **Resource limits (2026–2027):** $14,717 (1) to $31,524 max (8+). Categorical eligibility if receiving **SNAP, SSI, or TANF** (must still apply). Heating season: **Oct 1–Apr 30**. | Pays a portion of winter heating bills (award matrix varies by fuel, bedrooms, income — exact 2026–2027 dollar matrix `UNCONFIRMED`) + furnace emergency assistance. Also unlocks utility low-income discounts. | N/A (no residential choice) | https://dphhs.mt.gov/hcsd/energyassistance/ and https://apply.mt.gov |
| **Montana Weatherization Assistance Program** (DPHHS) | **≤ 200% FPL** (2026–2027: $31,920 for 1; $43,280 for 2; $54,640 for 3; $66,000 for 4) + same resource limits as LIHEAP; SNAP/SSI/TANF categorical eligibility. Open **year-round**. | Free home heating-efficiency upgrades (insulation, air sealing, furnace work) to permanently lower bills. | N/A | https://dphhs.mt.gov/hcsd/energyassistance/ |
| **MDU Low-Income Electric Discount** (USB-funded; `Rate 10` & `Rate 16`) | MDU Montana residential customers qualifying for and receiving **LIEAP/LIHEAP** via DPHHS (applied automatically via DPHHS data share). | **Tiered % off billed amount:**<br>• **0–60% FPL: 30% discount**<br>• **61–90% FPL: 25% discount**<br>• **91% FPL–LIEAP max: 20% discount** | N/A | Apply via LIHEAP (`https://dphhs.mt.gov/hcsd/energyassistance/`); info: https://www.montana-dakota.com/customer-service/low-income-assistance-programs/ (1-800-638-3278) |
| **NorthWestern Energy Low-Income Electric Discount** (USB-funded; `MCA § 69-8-402`) | NorthWestern Energy MT residential customers approved for **LIHEAP** via DPHHS/HRDC. | **`UNCONFIRMED` in primary text** (`REDS-1` PDF is image-only and NWE's webpage omits numbers; secondary sources report **25% Nov–Apr** and **15% May–Oct** on electric/delivery charges). | N/A | Apply via LIHEAP (`https://dphhs.mt.gov/hcsd/energyassistance/`); utility info: https://www.northwesternenergy.com/billing-payment/payment-assistance |
| **Energy Share of Montana** (Nonprofit, partly USB-funded) | Montanans facing **home energy emergencies, safety, or efficiency needs**; notably helps households slightly above LIHEAP income limits (exact income cap `UNCONFIRMED`). | Emergency bill payment, heating safety/furnace repair; helps ~2,500–3,000 Montana families/year (exact max dollar grant `UNCONFIRMED`; voluntary repayment encouraged). | N/A | Apply through local HRDC: https://www.energysharemt.com/how-to-apply/ |
| **Flathead Electric Co-op Low-Income Assistance** | Flathead Electric members experiencing financial hardship (partners with Community Action Partnership of NW Montana [CAPNM] for LIHEAP & Energy Share). | Connects members to LIHEAP/Energy Share; exact co-op-funded internal bill discount or credit amount is **`UNCONFIRMED`**. | N/A | https://www.flatheadelectric.com/my-account-bill/low-income-assistance/ |
| **Winter Disconnection Moratorium (`ARM 38.5.1410`)** | Regulated IOU customers (NorthWestern, MDU; does **not** apply to co-ops). Period: **November 1 through April 1** (requires MT PSC approval before shutoff; secondary legal-aid sources list protected categories as ≤100% FPL, public assistance recipients, age 62+, or disabled — exact verbatim rule text `UNCONFIRMED` due to `rules.mt.gov` JS shell). | Shutoff protection (does not forgive billed charges). | N/A | Contact utility or MT PSC (1-800-646-6150); https://psc.mt.gov/ |
| **Medical / Life-Support Disconnection Protection (`ARM 38.5.1411`)** | Regulated IOU households where a licensed healthcare professional certifies loss of service would aggravate a medical condition / threaten health (exact certification duration & renewal rules `UNCONFIRMED` due to `rules.mt.gov` JS shell). No standalone medical-equipment rate *discount* confirmed for MT IOUs. | Shutoff hold / protection (no confirmed % bill discount). | N/A | Contact utility customer service or MT PSC (`https://psc.mt.gov/`) |
| **Budget / Balanced Billing** (NWE, MDU, Flathead Electric) | All residential customers in good standing (no income limit). | $0 total annual savings (smooths winter/summer spikes into equalized monthly payments; NWE reviews at most quarterly). | N/A | NWE: https://www.northwesternenergy.com/billing-payment/billing-options<br>MDU: https://www.montana-dakota.com/customer-service/online-account-services/<br>FEC: https://www.flatheadelectric.com/my-account-bill/billing-options/ |
| **Arrearage Forgiveness, Senior / Disability / Military-Veteran Rate Discounts, Low-Income Community Solar, Municipal Aggregation** | None verified in primary MT utility tariffs or state statutes. | **None confirmed** (seniors 62+ and disabled households receive winter shutoff protection under ARM 38.5.1410, not a standalone utility rate discount; see Section 6 `UNCONFIRMED` list). | N/A | N/A |

---

## 5. Primary Source List

1. **MCA § 69-8-201** (Public utility customer electricity supply service options — 5,000 kW threshold, Oct 1, 2007 cutoff, MDU exemption): https://archive.legmt.gov/bills/mca/title_0690/chapter_0080/part_0020/section_0010/0690-0080-0020-0010.html
2. **MCA § 69-8-301** (Cooperative utilities retail choice — Repealed by Sec. 21, Ch. 491, L. 2007): https://archive.legmt.gov/bills/mca/title_0690/chapter_0080/part_0030/section_0010/0690-0080-0030-0010.html
3. **MCA § 69-8-402** (Universal System Benefits programs — 2.4% baseline, 50% IOU / 17% co-op low-income minimum): https://archive.legmt.gov/bills/mca/title_0690/chapter_0080/part_0040/section_0020/0690-0080-0040-0020.html
4. **MCA § 15-72-104** (Wholesale Energy Transaction Tax — 0.015¢/kWh): https://archive.legmt.gov/bills/mca/title_0150/chapter_0720/part_0010/section_0040/0150-0720-0010-0040.html
5. **MCA § 15-51-101** (Electrical Energy Producers' License Tax — $0.0002/kWh): https://archive.legmt.gov/bills/mca/title_0150/chapter_0510/part_0010/section_0010/0150-0510-0010-0010.html
6. **NorthWestern Energy Montana Electric Rates & Tariffs Portal:** https://www.northwesternenergy.com/billing-payment/rates-tariffs/rates-tariffs-montana/electric-rates-tariffs
7. **NorthWestern Energy `rates-at-a-glance.xlsx`** (Effective Dec 1, 2026): https://www.northwesternenergy.com/docs/default-source/default-document-library/billing-and-payment/rates-and-tariffs/montana/rates/rate-summary-(excel)/rates-at-a-glance.xlsx
8. **NorthWestern Energy Schedule `EGPS-1` (E+ Green Power Service PDF):** https://www.northwesternenergy.com/docs/default-source/default-document-library/billing-and-payment/rates-and-tariffs/montana/rates/egps-1.pdf
9. **NorthWestern Energy Billing Options (Budget Billing):** https://www.northwesternenergy.com/billing-payment/billing-options
10. **NorthWestern Energy Payment Assistance:** https://www.northwesternenergy.com/billing-payment/payment-assistance
11. **Montana-Dakota Utilities (MDU) Rates & Tariffs Portal:** https://www.montana-dakota.com/rates-services/rates-tariffs/
12. **MDU Montana Residential Electric Service `Rate 10` PDF** (Eff. Apr 1, 2026, Docket 2025.09.072, Order 8039G): https://www.montana-dakota.com/wp-content/uploads/PDFs/Rates-Tariffs/Montana/Electric/MTElectric10.pdf
13. **MDU Montana Optional Time-of-Day Residential `Rate 16` PDF** (Eff. Apr 1, 2026): https://www.montana-dakota.com/wp-content/uploads/PDFs/Rates-Tariffs/Montana/Electric/MTElectric16.pdf
14. **MDU Montana Electric USBC `Rate 55` PDF** (Eff. Oct 1, 2023): https://www.montana-dakota.com/wp-content/uploads/PDFs/Rates-Tariffs/Montana/Electric/MT_Electric55.pdf
15. **MDU Montana Electric Tax Tracking Adjustment `Rate 56` PDF:** https://www.montana-dakota.com/wp-content/uploads/PDFs/Rates-Tariffs/Montana/Electric/MT_Electric56.pdf
16. **MDU Montana Fuel & Purchased Power Cost Tracking Adjustment `Rate 58` PDF:** https://www.montana-dakota.com/wp-content/uploads/PDFs/Rates-Tariffs/Montana/Electric/MTElectric58.pdf
17. **MDU Low-Income Assistance Programs & Rate Cases:** https://www.montana-dakota.com/customer-service/low-income-assistance-programs/ and https://www.montana-dakota.com/rates-services/rate-cases/
18. **Flathead Electric Cooperative Rates & Service Fees (Eff. June 1, 2026):** https://www.flatheadelectric.com/my-account-bill/my-bill/rates-service-fees/
19. **Montana Electric Cooperatives' Association (MECA — 25 MT cooperatives):** https://www.mtco-ops.com/
20. **EIA Electric Power Monthly Table 5.6.B (YTD through Oct 2026):** https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b
21. **EIA 2024 Average Monthly Bill – Residential (Table 5a):** https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf and https://www.eia.gov/electricity/sales_revenue_price/xls/table_5a.xlsx
22. **EIA 2024 Residential Utility Retail Sales (Table 6):** https://www.eia.gov/electricity/sales_revenue_price/pdf/table_6.pdf
23. **EIA Montana Electricity Profile 2024:** https://www.eia.gov/electricity/state/montana/
24. **EIA API v2 (Retail Sales — Monthly MT Residential):** https://api.eia.gov/v2/electricity/retail-sales/data/
25. **Montana DPHHS LIHEAP & Weatherization (2026–2027 Income & Resource Limits):** https://dphhs.mt.gov/hcsd/energyassistance/
26. **Energy Share of Montana:** https://www.energysharemt.com/ and https://www.energysharemt.com/how-to-apply/
27. **Montana Public Service Commission (MT PSC) & REDDI Portal:** https://psc.mt.gov/ and https://reddi.mt.gov/

---

## 6. UNCONFIRMED List

The following items could **not** be directly verified in a primary source and require follow-up (e.g., OCR, browser rendering, or direct docket/utility lookup) before publishing as definitive facts:

1. **NorthWestern Energy Low-Income Electric Discount exact % and scope:** Secondary sources cite **25% (Nov–Apr)** and **15% (May–Oct)** for LIHEAP recipients (delivery vs. total bill varies by secondary summary), but `REDS-1` (`reds-1933b5c9b14154e8b90ee517d07d1098e.pdf`) is a scanned image-only PDF (`pdftotext` returns blank pages) and NorthWestern's `/billing-payment/payment-assistance` page does not print the percentage. Requires OCR of `REDS-1` or MT PSC order check.
2. **NorthWestern Energy `ESS-1`, `EPCC-1`, `RSGTOUD-1`, and `WMBA-1` full tariff text:** `WMBA-1` and `E-USBC-1` are image-only PDFs; `ESS-1` timed out at 20s; `RSGTOUD-1` closure/active-enrollment terms were not directly extracted. (All current numeric rate values for Dec 1, 2026 *are* verified from `rates-at-a-glance.xlsx`.)
3. **MDU Current Monthly Montana FPPCA (`Rate 58`) ¢/kWh & Annual Tax Tracking Adjustment (`Rate 56`) %:** MDU publishes Rate 58 and Rate 56 calculation methodologies in PDF, but does not post standalone monthly MT FPPCA or annual MT Tax Tracking percentage sheets on its website; whether a final order in Docket No. 2025.09.072 has replaced the April 1, 2026 **22.008%** interim rate increase by late Dec 2026 is also unconfirmed beyond the live `MTElectric10.pdf` still displaying the interim surcharge.
4. **ARM 38.5.1410 (Winter Moratorium) & ARM 38.5.1411 (Medical Exception) verbatim rule text:** `https://rules.mt.gov/gateway/RuleNo.asp?RN=38.5.1410` and `38.5.1411` returned a JavaScript-rendered shell (`Montana SOS`) on `curl`. Specific qualifying details (e.g., age 62+ threshold, 100% FPL threshold, extreme-weather freeze rules, medical hold length/renewal limits) come from secondary legal-aid summaries and need direct verification via browser-rendered `rules.mt.gov`.
5. **Montana LIHEAP 2026–2027 Benefit Award Matrix dollar amounts:** The DPHHS page contains the full 2026–2027 income & resource limit tables (verified), but the benefit award dollar matrix below it was truncated in our fetch.
6. **Energy Share of Montana income guidelines & maximum grant cap:** Not stated on the homepage; requires checking `/get-help/` or `/other-programs/`.
7. **Flathead Electric Cooperative ancillary program details:** Exact rules/credits for Flathead Electric's Low-Income Assistance page, Billing Options page, Demand Reduction Programs page, and Community Solar subscription/credit terms were not fetched (and Flathead Electric's `robots.txt` disallows `/wp-content/uploads/` tariff PDFs).
8. **City of Troy municipal electric utility exact 2024 residential customer count & current residential tariff:** City of Troy reports under EIA-861S (aggregated into the 78,440-customer "Adjustment 2024" row in EIA Table 6).
9. **Local municipal franchise fees / tribal utility taxes:** Whether specific Montana cities or tribal jurisdictions add separate franchise fees or utility taxes on top of utility tariffs.
10. **Standalone arrearage forgiveness, senior, disability, medical-equipment, or military/veteran utility rate *discounts*:** None were found in reviewed NorthWestern or MDU tariffs, but full verification across all 25 electric cooperatives and NWE's scanned `REDS-1` / `Electric Rules` PDFs was not completed.
