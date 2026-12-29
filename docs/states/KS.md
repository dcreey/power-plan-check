# Kansas (KS) — Electricity Market, Tariffs & Bill-Help Research

**Research Date:** December 24, 2026  
**Prepared for:** Power Plan Check (`https://power-plans.usefulailab.org`)

---

## 1. Retail Electricity Choice Status

* **Choice Status:** **None (Fully Regulated Monopoly / Exclusive Certified Territories).** Residential households in Kansas cannot choose a competitive retail electric supplier.
* **Governing Statutes (Directly Verified on `ksrevisor.gov`):**
  * **Retail Electric Suppliers Act — K.S.A. 66-1,170 through 66-1,176** (enacted L. 1976, ch. 284):
    * **K.S.A. 66-1,170** defines *retail electric supplier*, *electric consuming facility*, and *certified territory*.
    * **K.S.A. 66-1,171** declares state public policy to *"encourage the orderly development of retail electric service"* and *"avoid wasteful duplication of facilities for the distribution of electricity."*
    * **K.S.A. 66-1,172** mandates that the Kansas Corporation Commission (KCC) divide the state into exclusive electric service territories: *"Within each such territory, only one retail electric supplier shall provide retail electric service."*
    * **K.S.A. 66-1,173** grants every retail electric supplier *"the exclusive right and responsibility to furnish retail electric service to all electric consuming facilities located within its certified territory."*
* **Regulator:** **Kansas Corporation Commission (KCC)** regulates investor-owned electric utilities and certain cooperatives (e.g., Midwest Energy, Southern Pioneer Electric Company). Note: `https://kcc.ks.gov` timed out on automated `curl` requests, so a KCC static webpage explicitly summarizing retail electric choice could not be directly fetched (`UNCONFIRMED`); the new KCC docket portal `https://kcc-connect.kcc.ks.gov` returned HTTP 200.
* **Community Choice Aggregation (CCA) Status:** **Not authorized.** Kansas has no enabling legislation permitting local governments to aggregate retail electric loads inside an investor-owned utility (IOU) or cooperative service territory. Cities may operate their own municipally owned electric utilities or form wholesale **Municipal Energy Agencies** under **K.S.A. 12-885 et seq.**, which applies to municipal utilities—not opt-out retail CCA. Separately, the **Kansas Energy Choice Act (K.S.A. 66-1288)** prohibits municipalities from restricting end-use utility fuel types (such as natural gas or propane), rather than creating retail electric supplier choice.

---

## 2. Non-Choice Market & Household Bill-Lowering Options

### Market Overview & Utility Counts

According to **EIA Form 861 / Table 5.A (2024)**, Kansas had **1,317,095** residential electric customers statewide. **EIA Table 6 (2024 Utility Bundled Retail Sales – Residential)** breaks down the largest reporting utilities as follows:

| Utility | Ownership | 2024 KS Residential Customers | 2024 Avg. Price (¢/kWh) | Notes |
|---|---|---:|---:|---|
| **Evergy Kansas Central, Inc.** | Investor-Owned (KCC) | 341,806 | 14.29¢ | Formerly Westar Energy North; unified tariff with Evergy Kansas South (~644,314 combined residential customers) |
| **Evergy Kansas South, Inc.** | Investor-Owned (KCC) | 302,508 | 14.25¢ | Formerly Westar/KGE (Wichita area); unified tariff with Evergy Kansas Central |
| **Evergy Metro** (Evergy Kansas Metro) | Investor-Owned (KCC) | 244,555 | 13.13¢ | Formerly KCP&L (Johnson/Wyandotte/Miami counties, KS side of KC metro) |
| **City of Kansas City (BPU)** | Municipal (Local Board) | 61,475 | 15.36¢ | Largest municipal electric utility in KS (Wyandotte County / Kansas City, KS) |
| **Midwest Energy, Inc.** | Cooperative (KCC) | 29,832 | 11.44¢ | Largest electric co-op in KS (central/western KS); KCC rate-regulated |
| **Wheatland Electric Coop, Inc.** | Cooperative | 20,118 | 13.97¢ | Western/south-central KS |
| **FreeState Electric Coop** | Cooperative | 17,514 | 16.41¢ | Northeast KS |
| **Victory Electric Coop Assn Inc** | Cooperative | 14,243 | 11.86¢ | Southwest KS (Dodge City area) |
| **Prairie Land Electric Coop Inc** | Cooperative | 13,273 | 14.29¢ | Northwest KS |
| **Southern Pioneer Electric Company** | Cooperative (KCC) | 12,602 | 15.86¢ | South-central/southwest KS; KCC rate-regulated (formula-based ratemaking) |
| **City of Garden City** | Municipal | 10,449 | 15.85¢ | Second-largest municipal utility |
| **Empire District Electric Co. (d/b/a Liberty)** | Investor-Owned (KCC) | 8,412 | 13.34¢ | Southeast KS (Cherokee County area) |
| **City of McPherson** | Municipal | 7,432 | 8.99¢ | Low-cost municipal system |
| **City of Winfield** | Municipal | 6,284 | 13.82¢ | Municipal |
| **Remaining smaller co-ops & municipals** | Co-op / Municipal | ~228,192 | — | Includes City of Coffeyville (4,723), City of Chanute (4,556), Western Coop (5,799), Pioneer Electric (5,031), CMS Electric (3,198), Tri-County OK (1,079), Alfalfa (205), plus EIA-861 `Adjustment 2024` (201,994) |

* **Utility Sector Totals:**
  * **Investor-Owned Utilities:** **3** corporate utility families (**4** EIA-861 reporting entities: Evergy Kansas Central, Evergy Kansas South, Evergy Metro, and Empire District / Liberty), serving **897,281** residential customers (~68.1% of the state total).
  * **Electric Cooperatives:** Statewide association Kansas Electric Cooperatives (KEC) represents roughly **27 distribution cooperatives and 3 G&T cooperatives** (30 total members); exact current KEC member count is marked `UNCONFIRMED` via direct HTML scrape because `kec.coop/about-us` renders its roster via JS. EIA Table 6 (2024) reports 12 larger co-ops individually.
  * **Municipal Electric Utilities:** Approximately **117–118** municipal electric systems statewide (Kansas Municipal Utilities, KMU); exact current KMU count is `UNCONFIRMED` via primary fetch because `www.kmunet.org` is blocked by a Cloudflare 403 challenge.

### Household Bill-Lowering Options (Non-Choice Market)

Because households cannot switch suppliers, bill-lowering levers in Kansas are limited to optional utility tariffs, community solar subscriptions, efficiency financing, and bill-help programs:

1. **Optional Time-of-Use (TOU) & EV Charging Rates:**
   * **Evergy Kansas Central:** OpenEI URDB confirms active optional residential schedules referencing Evergy KS Central tariffs: `TOU` (Time of Use), `RTOU-2` (Residential Time of Use Two-Period), `RD` (Residential Demand Service), and `REV` (Separately Metered Residential Electric Vehicle). Search indexing of Evergy pages reports EKC TOU-2 rates of $15.25/mo customer charge, Summer (Jun–Sep) On-Peak 4–8 PM M–F at $0.26625/kWh / Off-Peak $0.06662/kWh, and Non-Summer Off-Peak $0.09205/kWh / Super Off-Peak (12–6 AM) $0.04603/kWh. Because `www.evergy.com` is WAF-blocked for direct PDF fetches, exact post-Oct-2025 Evergy TOU/EV kWh rates are marked `UNCONFIRMED` by direct tariff read.
   * **Evergy Kansas Metro:** Offers optional TOU plans (*Nights & Weekends*, *Nights & Weekends Max*) and *EV Only* (separately metered EV TOU requiring a customer-funded secondary meter socket). Exact 2026 kWh rates are `UNCONFIRMED` due to `evergy.com` WAF.
   * **Kansas City BPU:** The directly verified January 2026 Rate Application Manual lists **Rate Code 100 (General Purpose Residential)** with no optional residential TOU or EV rate schedule in that section (`UNCONFIRMED` whether any off-tariff EV charger rebate exists).
   * **Liberty (Empire District):** Optional KS residential TOU/EV rate availability is `UNCONFIRMED`.
2. **Community Solar & Green Tariffs:**
   * **Evergy Solar Subscription:** Allows participating Evergy customers to subscribe to 1 kW blocks of regional utility-scale solar (e.g., South Hutchinson solar array) with a multi-year price-locked generation component (often waitlisted; generally adds a modest monthly premium rather than immediate savings). Exact 2026 subscription $/kWh rate and current Kansas waitlist status are `UNCONFIRMED` due to `evergy.com` WAF.
   * **BPU Community Solar Farm:** Confirmed active page in BPU sitemap (`https://bpu.com/help-center/programs-resources/community-solar/`), allowing customers to lease solar panels for monthly bill credits. Exact 2026 lease pricing and kWh credit rate are `UNCONFIRMED`.
3. **Budget Billing (Bill Smoothing — No Rate Reduction):**
   * **Evergy Average Payment Plan (APP):** Smooths monthly bills over a rolling 12-month average (`evergy.com` tariff sheet `UNCONFIRMED` due to WAF).
   * **BPU & Liberty Budget Billing:** Exact 2026 terms `UNCONFIRMED`.
4. **On-Bill Efficiency Financing:**
   * **Midwest Energy How$mart®** (verified link on CURB `consumer_assistance.php` -> `https://www.mwenergy.com/environmental/energy-efficiency/howsmart`): Inclusive Utility Investment (on-bill financing) for HVAC, insulation, and air-sealing upgrades where the monthly repayment surcharge is engineered to stay below estimated monthly energy savings; can pair with Kansas WAP grants. Exact 2026 financing terms `UNCONFIRMED`.
5. **Low-Income Rate Discounts:** **None statewide.** Kansas has no mandated utility low-income percentage rate discount or Percentage of Income Payment Plan (PIPP).

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. Residential Bill Structure — Largest Kansas Utilities

#### 1. Evergy Kansas Central (incl. Evergy Kansas South) — *Residential Standard Service (Schedule RS)*
* **Primary Sources Directly Verified:** Kansas Citizens' Utility Ratepayer Board (CURB) [`EKCE_Rates26_07072026.pdf`](https://curb.kansas.gov/curb_news/EKCE_Rates26_07072026.pdf) (annual snapshot as of **July 1, 2026**, reflecting KCC Docket **`25-EKCE-294-RTS`** base rates approved Sept. 25, 2025, effective October 2025) and CURB homepage live **December 2026** Fuel/ECA table (`https://curb.kansas.gov/`).
* **Fixed Monthly Customer Charge:** **$15.25/month** (increased from $14.25 in 2024–2025).
* **Base Energy Charges ($/kWh):**
  * **Winter (Oct–May):** First 900 kWh = **$0.091260/kWh**; 901+ kWh = **$0.074600/kWh**.
  * **Summer (Jun–Sep):** First 900 kWh = **$0.091260/kWh**; 901+ kWh = **$0.100680/kWh**.
* **Major Variable Riders ($/kWh):**
  * **Fuel — Retail Energy Cost Adjustment (RECA / ECA):** **$0.022253/kWh** (live **December 2026** rate on CURB homepage; Jul 2025–Jun 2026 quarterly avg in CURB PDF was **$0.0186993/kWh**).
  * **Transmission Delivery Charge (TDC, per K.S.A. 66-1237):** **$0.028460/kWh** (July 1, 2026 snapshot).
  * **Property Tax Surcharge (PTS):** **$0.000026/kWh** (July 1, 2026 snapshot).
  * **Energy Efficiency Rider (EER):** **$0.000840/kWh** (July 1, 2026 snapshot).
* **CURB Benchmark Total Monthly Bill (900 kWh/mo, July 2026 snapshot, excl. franchise fees & local sales tax):** **$140.61/month** ($15.25 customer + $82.13 base energy + $16.83 fuel + $0.02 PTS + $25.61 TDC + $0.76 EER ≈ **15.62¢/kWh** all-in pre-tax). Using Dec 2026 fuel ($0.022253/kWh), 900 kWh ≈ **$143.81/month** (~15.98¢/kWh pre-tax).

#### 2. Evergy Kansas Metro — *Residential General Use – One Meter (Schedule R)*
* **Primary Sources Directly Verified:** Kansas CURB [`EKME_Rates26_07072026.pdf`](https://curb.kansas.gov/curb_news/EKME_Rates26_07072026.pdf) (snapshot as of **July 1, 2026**; base rates unchanged since KCC Docket **`23-EKCE-775-RTS`** effective late 2023/2024) and CURB homepage live **December 2026** Fuel/ECA table (`https://curb.kansas.gov/`).
* **Fixed Monthly Customer Charge:** **$14.25/month** (unchanged 2019–2026).
* **Base Energy Charges ($/kWh — Flat Seasonal):**
  * **Winter:** **$0.077350/kWh**.
  * **Summer:** **$0.100210/kWh**.
* **Major Variable Riders ($/kWh):**
  * **Fuel — Energy Cost Adjustment (ECA):** **$0.01663/kWh** (live **December 2026** rate on CURB homepage; Jul 2025–Jun 2026 monthly avg in CURB PDF was **$0.021143/kWh**).
  * **Transmission Delivery Charge (TDC):** **$0.010040/kWh** (July 1, 2026 snapshot).
  * **Property Tax Surcharge (PTS):** **$0.001030/kWh** (July 1, 2026 snapshot).
  * **Energy Efficiency Rider (EER):** **$0.000780/kWh** (July 1, 2026 snapshot).
* **CURB Benchmark Total Monthly Bill (1,000 kWh/mo, average of summer/winter base rates, July 2026 snapshot, excl. franchise fees & local sales tax):** **$136.02/month** ($14.25 customer + $88.78 energy + $21.14 fuel + $1.03 PTS + $10.04 TDC + $0.78 EER ≈ **13.60¢/kWh** pre-tax).

#### 3. Kansas City Board of Public Utilities (BPU) — *Rate Code 100: General Purpose Residential*
* **Primary Sources Directly Verified:** BPU [`JAN_2026_RATE_APPLICATION_MANUAL_Including_UG_Jan_1_2026_RATES.pdf`](https://bpu.com/wp-content/uploads/2026/08/JAN_2026_RATE_APPLICATION_MANUAL_Including_UG_Jan_1_2026_RATES.pdf) (Rate Code 100 effective **July 1, 2024**) and [`ERC_History_for_Website.pdf`](https://bpu.com/wp-content/uploads/2026/10/ERC_History_for_Website.pdf).
* **Fixed Monthly Customer Charge:** **$26.00/billing cycle**.
* **Base Energy Charges ($/kWh):**
  * **Summer:** **$0.06923/kWh** (all kWh).
  * **Winter:** First 1,000 kWh = **$0.06850/kWh**; All Additional kWh = **$0.03800/kWh**.
* **Major Variable Riders & Local Transfers:**
  * **Rider E1 — Energy Rate Component (ERC)** (quarterly fuel & power supply pass-through, prior to voltage differential): **$0.041170/kWh** for **Q4 2026 (Oct–Dec 2026)** (2026 prior quarters: Q1 $0.036670, Q2 $0.039460, Q3 $0.035750).
  * **Rider E2 — Payment-In-Lieu-Of-Tax (PILOT):** **11.9%** of bill (effective **January 1, 2023**, remitted to the Unified Government of Wyandotte County/Kansas City, KS).
  * **Rider E16 — Electric Rate Stabilization Rider** & **Rider E17 — Environmental Surcharge Rider (ESC):** Applicable per manual (exact 2026 ESC $/kWh from `ESC-History-Website.pdf` marked `UNCONFIRMED` as not directly read).
* **Illustrative 900 kWh Winter Bill (Q4 2026, excl. ESC/E16/local sales tax):** $26.00 customer + $61.65 energy + $37.05 ERC = $124.70 subtotal; plus 11.9% PILOT ($14.84) = **$139.54/month** (~15.50¢/kWh before ESC & local sales tax).

#### 4. The Empire District Electric Company d/b/a Liberty (Southeast Kansas)
* **Primary Sources Verified:** CURB homepage **December 2026** ECA = **$0.02644/kWh**; CURB `cases_electric.php` confirms KCC Docket **`26-EPDE-0180-RTS`** (Liberty's 2026 base rate case, its first since 2012, with settlement testimony filed in 2026).
* **Base Rates (Effective Aug. 1, 2026, Year 1 Phase-In — `UNCONFIRMED` by direct tariff PDF fetch):** Search snippets of Liberty KS tariff filings report **$18.00/mo** customer charge, **Schedule RG** (Residential General) energy at **$0.08360/kWh** (first 600 kWh) / **$0.07513/kWh** (additional), and **Schedule RH** (Total Electric) at **$0.07048/kWh**; these remain `UNCONFIRMED` until read directly from KCC-Connect or a direct Liberty tariff PDF.

---

### B. Kansas State & Local Taxes and Franchise Fees (Directly Verified in Statutes & KDOR Pub KS-1510)

* **State Sales Tax on Residential Electricity: 0% (Exempt).**
  * **Exact Statutory Mechanism (Important Nuance):** Under **K.S.A. 79-3603**, Kansas levies a **6.5%** general state retailers' sales tax. Historically, residential electricity was exempted under **K.S.A. 79-3606(w)(1)** (and propane/coal/wood heating fuels under **K.S.A. 79-3606(x)**), **both of which explicitly expired on December 31, 2005**. Effective **January 1, 2006**, the exemption was recodified directly into **K.S.A. 79-3603(c)**, which sets the **state sales tax rate at 0%** for *"sales of gas, electricity and heat delivered through mains, lines or pipes to residential premises for noncommercial use by the occupant of such premises."*
  * Confirmed verbatim in Kansas Department of Revenue **Publication KS-1510** (`https://www.ksrevenue.gov/pdf/pub1510.pdf`): *"Residential and agricultural use of the utilities (except water) are subject only to local tax – the state sales tax of 6.50% does not apply to utilities used for a residential or agricultural purpose."*
* **Local (City & County) Sales Tax: TAXABLE.**
  * Under **K.S.A. 12-189a(a)**, sales of electricity to residential premises *"shall be subject to the taxes levied and collected by all cities and counties under the provisions of K.S.A. 12-187 et seq."* Local combined sales taxes vary by city and county across Kansas (exact municipal rate table published by KDOR; residential water is exempt from both state and local tax).
* **Municipal Franchise Fees / PILOT:**
  * Under **K.S.A. 12-2001**, Kansas cities may grant utility franchises and assess municipal franchise fees (commonly passed through as a separate percentage line item on IOU bills; city-specific percentages `UNCONFIRMED`). Municipal systems such as BPU instead collect a **Payment-In-Lieu-Of-Tax (PILOT)** (e.g., **11.9%** in Kansas City, KS under Rider E2).

---

### C. EIA Benchmarks (Directly Verified from `eia.gov`)

* **EIA Electric Power Monthly — Table 5.6.B (Year-to-Date through October 2026 vs. October 2025):**
  * **Kansas Residential:** **15.34¢/kWh** (Oct 2026 YTD) vs. **14.41¢/kWh** (Oct 2025 YTD, **+6.45% YoY**).
  * **West North Central Division Residential:** **14.81¢/kWh** (Oct 2026 YTD) vs. **13.96¢/kWh** (Oct 2025 YTD).
  * **U.S. Total Residential:** **18.22¢/kWh** (Oct 2026 YTD) vs. **17.21¢/kWh** (Oct 2025 YTD).
  * **Kansas Other Sectors (Oct 2026 YTD):** Commercial **11.77¢/kWh** | Industrial **8.35¢/kWh** | All Sectors **12.08¢/kWh**.
  * **Single-Month Latest (EIA API v2, October 2026):** **15.45¢/kWh** residential.
* **EIA Table 5.A — 2024 Annual Average Monthly Bill (Residential):**
  * **Kansas Residential Customers:** **1,317,095**
  * **Average Monthly Consumption:** **875.66 kWh/month** (rounded to **876 kWh/month** in Table 5.A PDF)
  * **Average Retail Price:** **14.15¢/kWh**
  * **Average Monthly Bill:** **$123.90/month** (vs. U.S. average: 863 kWh/mo, 16.48¢/kWh, $142.26/mo).

---

### D. Machine-Readable Sources, `robots.txt`, WAF & PDF Quality Audit

| Source / Domain | `robots.txt` Status | HTTP / WAF Behavior | PDF / Data Quality (`pdftotext` / API) | Automation Suitability |
|---|---|---|---|---|
| **Kansas CURB** (`curb.kansas.gov`) | **HTTP 200** — `User-agent: *`, only `Disallow: /cgi-bin/` | Clean HTTP 200, no WAF | **Excellent.** Static HTML live monthly ECA table (EKC, EKM, Empire/Liberty, Midwest Energy) + crisp `pdftotext -layout` annual rate-history PDFs (`EKCE_Rates26_07072026.pdf`, `EKME_Rates26_07072026.pdf`) | **Best primary source** for Evergy KS base rates + all KS IOU monthly fuel riders |
| **Kansas City BPU** (`bpu.com`) | **HTTP 200** — `User-agent: *`, `Disallow:`, **`Crawl-delay: 10`** | Clean HTTP 200, WordPress XML sitemap | **Excellent.** Full 115K-char Rate Application Manual PDF & quarterly `ERC_History_for_Website.pdf` extract cleanly via `pdftotext -layout` | **High** (respect 10s crawl delay) |
| **Evergy** (`www.evergy.com`) | **WAF-Blocked** (HTTP 200 F5 Shape/Bot Defense `TSPD_101` JS challenge on `/robots.txt`) | Automated non-browser fetches blocked; do NOT bypass | Inaccessible directly via `curl` | **Blocked** — use CURB + KCC-Connect instead |
| **KCC Main & Legacy eSTAR** (`kcc.ks.gov`, `estar.kcc.ks.gov`) | **Timeout** (`HTTP 000`, 10s timeout) | Unreachable via automated `curl` | N/A | **Unreliable** for direct automation |
| **KCC-Connect** (`kcc-connect.kcc.ks.gov`) | **HTTP 200** — `User-agent: *`, `Allow: /` | Salesforce Experience Cloud (JS SPA) | Docket filings & PDFs exist behind Salesforce LWC UI | **Medium-Hard** (JS-rendered portal; CURB links directly to key docket filings) |
| **Liberty Utilities** (`central.libertyutilities.com`) | Serves 404 HTML page with HTTP 200 (no disallow rules) | Static HTML on `/all/residential/rates.html` hides PDF links behind JS | KS tariff PDFs not directly discoverable in static HTML | **Low-Medium** (use CURB ECA + KCC-Connect) |
| **EIA Website & API v2** (`www.eia.gov`, `api.eia.gov`) | `www.eia.gov`: HTTP 200 (`Allow: /`); `api.eia.gov/robots.txt`: HTTP 403 (normal for API host) | **HTTP 200** clean HTML/PDF/XLSX & JSON API (`DEMO_KEY` / free key) | **Excellent** (live monthly KS residential price through Oct 2026 + annual Table 5.A / Table 6) | **Excellent** |
| **OpenEI URDB** (`api.openei.org`, `openei.org`) | `openei.org` disallows `/services/api/` & CSV bulk; `api.openei.org` returns HTTP 200 JSON | Works with free NREL API key | **Stale for KS.** Still lists `Westar Energy Inc` (EIA 22500) referencing Dec 2023 Evergy PDFs — misses Oct 2025 EKC (`25-EKCE-294-RTS`) & Aug 2026 Liberty (`26-EPDE-0180-RTS`) rate increases | **Do NOT rely on URDB alone** for KS |
| **KS Revisor / KDOR** (`ksrevisor.gov`, `ksrevenue.gov`) | **HTTP 200** (allows statutes & tax PDFs) | Clean HTTP 200 | **Excellent** static HTML statutes & `pdftotext` KDOR `pub1510.pdf` | **Excellent** |
| **KMU** (`www.kmunet.org`) | **WAF-Blocked** (Cloudflare HTTP 403 challenge) | Do NOT bypass | Inaccessible | **Blocked** |

---

## 4. Discounts and Bill Help Programs

*(Note: Because Kansas has **no retail electric choice**, supplier-contract combinability is **N/A** for all programs below.)*

| Program & Administrator | Type | Eligibility (% FPL / Criteria) | Savings / Protection | Combinable w/ Supplier? | Official URL / Contact |
|---|---|---|---|---|---|
| **Kansas LIEAP** (Low Income Energy Assistance Program — Kansas DCF) | Federal/State annual bill grant (LIHEAP) | **≤ 150% FPL** (1 person: $1,995/mo; 2: $2,705; 3: $3,415; 4: $4,125; 5: $4,835; 6: $5,545; 7: $6,255; 8: $6,965; +$710 each add'l); responsible for home heating costs; active Food Assistance/TANF may be deemed income-eligible | One-time annual benefit credited directly to heating energy account; 2027 season open **Nov 30, 2026 (8 AM) – Mar 31, 2027 (5 PM)** *(exact 2027 $ benefit range `UNCONFIRMED`)* | N/A (no choice) | [`dcf.ks.gov/.../EnergyAssistance.aspx`](https://www.dcf.ks.gov/services/ees/Pages/EnergyAssistance.aspx) / [`dcfapp.kees.ks.gov`](https://dcfapp.kees.ks.gov) / 1-888-369-4777 |
| **Kansas Cold Weather Rule (CWR)** (KCC) | Winter shutoff protection & payment plan | Residential customers of KCC-regulated utilities (no FPL income cap; must contact utility to arrange plan; many munis/co-ops follow voluntary parallel rules) | **Nov 1 – Mar 31:** No shutoff when NWS forecasts **< 35°F within next 48 hours**. Right to keep/restore service by paying **1/12th of arrears + 1/12th of current bill** (+ fees/deposits) and spreading remaining arrears over **11 equal monthly payments** | N/A (no choice) | [`curb.kansas.gov/consumer_assistance.php`](https://curb.kansas.gov/consumer_assistance.php) / KCC Consumer Protection: 1-800-662-0027 |
| **Weatherization Assistance Program (WAP)** (KHRC) | Free home energy upgrades | **≤ 200% FPL**, or categorical eligibility via SSI, TANF/TAF, or LIEAP within past 12 months; homeowners & renters (w/ landlord consent); home not weatherized in past 15 yrs | Free insulation, air sealing, and HVAC efficiency upgrades *(avg. $ annual savings `UNCONFIRMED`)* | N/A (no choice) | [`kshousingcorp.org/weatherization-assistance/`](https://kshousingcorp.org/weatherization-assistance/) |
| **Low-Income Rate Discount / PIPP** | Ongoing % discount or income-capped bill | **None statewide.** Kansas does not operate a statewide electric PIPP or utility low-income % tariff discount | $0 / None | N/A | N/A |
| **Dollar-Aide** (Evergy / MAAC & partner agencies) | Charitable utility bill grant | Active Evergy customers facing financial hardship; income guidelines apply *(exact 2026 FPL cap `UNCONFIRMED` due to Evergy WAF)* | Direct bill credit grant *(exact 2026 max $ cap `UNCONFIRMED`)* | N/A (no choice) | Via **2-1-1 Kansas**: [`211kansas.myresourcedirectory.com`](https://211kansas.myresourcedirectory.com/index.php) or dial 211 |
| **Project DESERVE** (Evergy / local agencies e.g., Center of Hope) | Crisis grant (seniors, disabled, hardship) | Active Evergy account holder who is **65+**, has a **certified permanent disability (SSI/SSD)**, or documented crisis hardship *(exact 2026 FPL cap `UNCONFIRMED`)* | One-time electric bill credit per rolling 12-month period *(exact 2026 max $ grant `UNCONFIRMED`)* | N/A (no choice) | Via **2-1-1 Kansas** / Evergy Customer Service: 1-888-471-5275 |
| **BPU Utility Assistance & Hardship Assistance** (Kansas City BPU / local agencies) | Municipal utility bill grant | BPU residential customers; Utility Assistance reported at **≤ 200% FPL**; Hardship requires 6 consecutive months active BPU service *(exact 2026 terms `UNCONFIRMED` by direct fetch)* | Reported up to **$500** once per 12 months *(exact 2026 cap `UNCONFIRMED`)* | N/A (no choice) | [`bpu.com/billing-rates/payment-assistance/`](https://bpu.com/billing-rates/payment-assistance/) or dial 211 |
| **Liberty Project Help** (Empire District / Liberty) | Emergency heating/cooling bill grant | Liberty KS customers primarily **55+** with no other available resources *(exact 2026 FPL cap `UNCONFIRMED`)* | Emergency energy bill credit *(exact 2026 max $ cap `UNCONFIRMED`)* | N/A (no choice) | Liberty Customer Service: 1-800-206-2300 |
| **Salvation Army & Local Crisis Agencies** (e.g., Let's Help in Shawnee County) | Crisis utility assistance | Generally **≤ 200% FPL** with shutoff notice or documented emergency *(varies by county/agency; exact caps `UNCONFIRMED`)* | One-time emergency arrearage grant *(varies by funding)* | N/A (no choice) | [`211kansas.myresourcedirectory.com`](https://211kansas.myresourcedirectory.com/index.php) / [`curb.kansas.gov/letshelp.php`](https://curb.kansas.gov/letshelp.php) |
| **Medical / Life-Support Registries & Extensions** (Evergy, BPU, KCC) | Outage restoration tracking / temporary shutoff delay (no rate discount) | Physician-certified home life-support equipment (Evergy Medical Customer Program; BPU Life Support Program); Evergy also reports a **21-day Medical Extension** once/year for acute medical emergencies *(exact tariff rules & KCC medical K.A.R. citation `UNCONFIRMED`)* | **No rate discount.** Priority outage communication/tracking (does **not** prevent non-payment disconnection); 21-day disconnect delay at Evergy (`UNCONFIRMED`) | N/A (no choice) | [`bpu.com/help-center/programs-resources/life-support/`](https://bpu.com/help-center/programs-resources/life-support/) / Evergy: 1-888-471-5275 |
| **Senior / Disability / Military-Veteran Discounts** | Utility account accommodations | No mandatory statewide senior, disability, or military/veteran electric rate discount. Evergy offers **Special Friend** third-party overdue alert (60+ or disabled) & **Adjustable Due Dates** for Social Security/SSI *(exact terms `UNCONFIRMED` due to WAF)*; military discounts `UNCONFIRMED` | Account/billing protections only (no % rate reduction); see Project DESERVE (65+/disabled) & Liberty Project Help (55+) above | N/A (no choice) | Evergy: 1-888-471-5275 |
| **Budget Billing (Evergy APP)** | Equalized monthly payments | Residential accounts in good standing *(exact tariff terms `UNCONFIRMED`)* | $0 net rate savings; levels seasonal winter/summer bill spikes | N/A (no choice) | Evergy Account Portal / 1-888-471-5275 |
| **State Bill Credits / Municipal Aggregation / Low-Income Community Solar** | N/A | **None.** No recurring state electric bill credit, no CCA/municipal aggregation, and no verified low-income community solar discount (`UNCONFIRMED` whether any co-op/muni pilot exists) | $0 / None | N/A | N/A |

---

## 5. Primary Source List (Directly Verified)

1. **Kansas Office of Revisor of Statutes — Retail Electric Suppliers Act:**
   * K.S.A. 66-1,170: `https://www.ksrevisor.gov/statutes/chapters/ch66/066_001_0170.html`
   * K.S.A. 66-1,171: `https://www.ksrevisor.gov/statutes/chapters/ch66/066_001_0171.html`
   * K.S.A. 66-1,172: `https://www.ksrevisor.gov/statutes/chapters/ch66/066_001_0172.html`
   * K.S.A. 66-1,173: `https://www.ksrevisor.gov/statutes/chapters/ch66/066_001_0173.html`
2. **Kansas Office of Revisor of Statutes — Utility Taxation, Franchise Fees & Energy Statutes:**
   * K.S.A. 79-3603 (6.5% general state sales tax; 0% state rate on residential electricity under subsection (c) on/after Jan 1, 2006): `https://www.ksrevisor.gov/statutes/chapters/ch79/079_036_0003.html`
   * K.S.A. 79-3606 (historical (w)(1)/(x) residential utility exemptions expired Dec 31, 2005): `https://www.ksrevisor.gov/statutes/chapters/ch79/079_036_0006.html`
   * K.S.A. 12-189a (local city/county sales tax explicitly applies to residential electricity): `https://www.ksrevisor.gov/statutes/chapters/ch12/012_001_0089a.html`
   * K.S.A. 12-2001 (municipal utility franchise fees): `https://www.ksrevisor.gov/statutes/chapters/ch12/012_020_0001.html`
   * K.S.A. 66-1237 (Transmission Delivery Charge): `https://www.ksrevisor.gov/statutes/chapters/ch66/066_012_0037.html`
   * K.S.A. 66-1288 (Kansas Energy Choice Act): `https://www.ksrevisor.gov/statutes/chapters/ch66/066_012_0088.html`
3. **Kansas Department of Revenue:**
   * Publication KS-1510 (Kansas Sales Tax and Compensating Use Tax): `https://www.ksrevenue.gov/pdf/pub1510.pdf`
4. **Kansas Citizens' Utility Ratepayer Board (CURB):**
   * Homepage & December 2026 Live Electric ECA/Fuel Table: `https://curb.kansas.gov/`
   * Evergy Kansas Central Residential Rate Component & Average Bill History (July 1, 2026): `https://curb.kansas.gov/curb_news/EKCE_Rates26_07072026.pdf`
   * Evergy Kansas Metro Residential Rate Component & Average Bill History (July 1, 2026): `https://curb.kansas.gov/curb_news/EKME_Rates26_07072026.pdf`
   * Active Electric Rate Cases (incl. Dockets `25-EKCE-294-RTS` & `26-EPDE-0180-RTS`): `https://curb.kansas.gov/cases_electric.php`
   * CURB News Q3 2026: `https://curb.kansas.gov/curb_news/CURB_News_26Q3.pdf`
   * Consumer Assistance Directory: `https://curb.kansas.gov/consumer_assistance.php`
5. **Kansas Corporation Commission (KCC-Connect Portal):**
   * Portal & `robots.txt`: `https://kcc-connect.kcc.ks.gov/robots.txt` and `https://kcc-connect.kcc.ks.gov/s/custom-search`
6. **Kansas City Board of Public Utilities (BPU):**
   * Rates Portal: `https://bpu.com/billing-rates/rates/`
   * January 2026 Rate Application Manual (Rate Code 100, Riders E1, E2, E16, E17): `https://bpu.com/wp-content/uploads/2026/08/JAN_2026_RATE_APPLICATION_MANUAL_Including_UG_Jan_1_2026_RATES.pdf`
   * Energy Rate Component (ERC) Quarterly History (through Q4 2026): `https://bpu.com/wp-content/uploads/2026/10/ERC_History_for_Website.pdf`
   * XML Sitemap (confirming Payment Assistance, Life Support & Community Solar URLs): `https://bpu.com/page-sitemap.xml`
7. **U.S. Energy Information Administration (EIA):**
   * Electric Power Monthly Table 5.6.B (YTD through Oct 2026): `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
   * 2024 Average Monthly Bill – Residential (Table 5.A PDF & XLSX): `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf` & `https://www.eia.gov/electricity/sales_revenue_price/xls/table_5a.xlsx`
   * 2024 Utility Bundled Retail Sales – Residential (Table 6 PDF): `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_6.pdf`
   * EIA API v2 (`retail-sales`): `https://api.eia.gov/v2/electricity/retail-sales/data/`
8. **OpenEI URDB API (tested & audited for staleness):**
   * `https://api.openei.org/utility_rates`
9. **State Assistance Agencies:**
   * Kansas DCF — Low Income Energy Assistance Program (LIEAP): `https://www.dcf.ks.gov/services/ees/Pages/EnergyAssistance.aspx`
   * Kansas Housing Resources Corporation — Weatherization Assistance Program (WAP): `https://kshousingcorp.org/weatherization-assistance/`

---

## 6. UNCONFIRMED List

Every item below could **not** be directly verified from a fetched primary source (due to WAF blocks on `evergy.com` and `kmunet.org`, timeouts on `kcc.ks.gov`, JS-only rendering on `libertyutilities.com` / `kec.coop`, or omission from the fetched landing pages):

1. **Exact post-Oct-2025 Evergy Kansas Central & Evergy Kansas Metro optional TOU / EV / Demand / Solar Subscription tariff rates** (`www.evergy.com` WAF-blocks automated fetches with F5 Shape `TSPD_101` JS challenge; OpenEI URDB still points to Dec 2023 Evergy tariffs).
2. **Evergy Average Payment Plan (APP), Medical Customer Program, 21-day Medical Extension, Special Friend, and Adjustable Due Dates exact tariff text** (`www.evergy.com` WAF-blocked).
3. **Liberty Utilities (Empire District Electric) Kansas Schedule RG & RH base rates and Year-2 phase-in amounts under Docket `26-EPDE-0180-RTS`** (Year-1 $18.00 customer charge & $0.08360/$0.07513/$0.07048 per kWh appeared in search snippets, but `central.libertyutilities.com` did not expose direct PDF links in static HTML).
4. **BPU Environmental Surcharge Rider (ESC, Rider E17) exact 2026 $/kWh figure** (`ESC-History-Website.pdf` URL verified on BPU site, not fetched), **BPU Community Solar lease pricing/credits**, **BPU Utility/Hardship Assistance exact 2026 $500 cap & eligibility text**, **BPU Life Support Program exact disconnection policy**, and **BPU/Liberty budget billing & EV rebate availability**.
5. **KCC static Cold Weather Rule webpage & exact K.A.R. medical-postponement regulation citation/duration** (`kcc.ks.gov` timed out on direct fetch; Cold Weather Rule terms verified via secondary/search summaries and CURB references, not direct KCC HTML).
6. **Exact current counts of Kansas electric cooperatives (reported 27 distribution + 3 G&T via KEC) and municipal electric utilities (reported 117–118 via KMU)** (`kec.coop/about-us` renders roster via JS; `kmunet.org` is Cloudflare 403 WAF-blocked).
7. **Exact 2027 Kansas LIEAP benefit dollar range** (min/max grant amounts not stated on the main DCF `EnergyAssistance.aspx` landing page).
8. **Exact 2026 FPL thresholds and maximum dollar grant caps for Dollar-Aide, Project DESERVE, Liberty Project Help, and local Salvation Army/community action crisis funds**, plus **Midwest Energy How$mart®** current financing terms and **KHRC WAP** average annual dollar savings.
9. **City-by-city municipal franchise fee percentages** (under K.S.A. 12-2001) and **whether any individual Kansas co-op or municipal utility offers a military/veteran discount or low-income community solar discount**.
