# Mississippi (MS) — Residential Electricity Market & Bill-Savings Research

*Prepared for Power Plan Check (`https://power-plans.usefulailab.org`) | Research Date: December 24–29, 2026*

---

## 1. Retail Electricity Choice Status

- **Status:** **None (Fully Regulated Monopoly Market).** Residential households in Mississippi **cannot** choose a competitive retail electricity supplier. Every retail customer is served exclusively by the certificated investor-owned utility (IOU), rural electric cooperative (Electric Power Association / EPA), or municipal electric system assigned to their geographic location.
- **Governing Statutes (Mississippi Code Annotated, Title 77, Chapter 3):**
  - **Miss. Code Ann. § 77-3-11:** Requires any electric public utility to obtain a Certificate of Public Convenience and Necessity (CPCN) from the Mississippi Public Service Commission (MPSC) before constructing, extending, or operating electric generation, transmission, or distribution facilities to serve the public. *(Exact statutory text behind Cloudflare WAF on `law.justia.com`; verified via MPSC/legal citations — see Section 6.)*
  - **Miss. Code Ann. § 77-3-12:** Establishes that a CPCN grants an **exclusive right** to provide electric service within the certificated geographic area, prohibiting head-to-head retail competition across utility boundaries. *(Statutory text verification noted in Section 6.)*
  - **Miss. Code Ann. § 77-3-14:** Governs CPCN requirements, need determinations, and long-range planning for major electric generation and transmission facilities.
  - **Miss. Code Ann. § 77-3-35(1):** Referenced directly in Entergy Mississippi's MPSC-filed tariff schedules (`eml_record_frp.pdf`, `eml_record_gmr.pdf`, etc.) as the authority for special contracts (used for large commercial/industrial economic development loads, not residential choice).
- **Regulator:** **Mississippi Public Service Commission (MPSC)** (`https://www.psc.ms.gov/`) and the independent **Mississippi Public Utilities Staff (MPUS)** (`https://www.mpus.ms.gov/`).
  - MPSC regulates the retail rates and service rules of the state's two IOUs (Entergy Mississippi and Mississippi Power). Rural electric cooperatives and municipal utilities set their own retail rates via member-elected boards or local governing bodies (and TVA wholesale distributors follow TVA rate-approval oversight).
  - *Access note:* Both `www.psc.ms.gov` and `www.mpus.ms.gov` return HTTP `403` via Cloudflare WAF to automated HTTP clients (even though their Drupal `robots.txt` files return `200`).
- **Community Choice Aggregation (CCA):** **Not authorized / None.** Mississippi has no CCA enabling legislation and no active CCAs.

---

## 2. Non-Choice Market Structure & Residential Bill-Lowering Options

### Market Structure & Utility Counts
Mississippi's retail electricity market consists of **50 retail distribution utilities** serving **1,340,459 residential customers** (EIA Form 861 / Table 5a, 2024):

1. **Investor-Owned Utilities (2 IOUs — MPSC rate-regulated):**
   - **Entergy Mississippi, LLC** (EIA ID `12685`): Serves approximately **459,000 electric customers** across **45 of Mississippi's 82 counties** in western and central Mississippi as of December 31, 2025 (`https://www.entergymississippi.com/about`). Operates within the **MISO** wholesale market.
   - **Mississippi Power Company** (Southern Company subsidiary; EIA ID `12686`): Serves southeastern Mississippi across 23 counties (`https://www.mississippipower.com/company.html`; exact 2025/2026 customer headcount not printed on the fetched corporate pages — marked `UNCONFIRMED`).
2. **Electric Cooperatives / Electric Power Associations (25 distribution EPAs + 1 G&T = 26 member cooperatives):**
   - Directly verified from **Electric Cooperatives of Mississippi (ECM)** (`https://www.ecm.coop/member-co-ops/`): **26 member cooperatives** total, serving **849,739 meters** across **98,329 miles of distribution line** and **85% of Mississippi's land mass**.
   - **Wholesale split (25 distribution EPAs):**
     - **11 Cooperative Energy Member Systems:** Buy wholesale power from **Cooperative Energy** (the 1 G&T co-op, formerly South Mississippi Electric Power Association), serving ~445,000 members across southern and western MS (`https://www.cooperativeenergy.com/the-power-of-12/`). Major systems include **Coast Electric Power Association** and **Singing River Electric**.
     - **14 TVA Distributor EPAs:** Receive wholesale power from the Tennessee Valley Authority (TVA) in northern, central, and eastern Mississippi (confirmed as the remaining 14 of ECM's 25 distribution EPAs).
3. **Municipal Electric Utilities (23 public power utilities):**
   - **23 municipal electric systems** (APPA / MEAM count; includes Tupelo, Starkville, Oxford, Columbus, Canton, Greenwood, Clarksdale, Holly Springs, New Albany, Philadelphia, Yazoo City, etc. — many are TVA distributors or members of the Municipal Energy Agency of Mississippi). *(EIA-861 per-utility customer breakdown not directly downloaded due to `www.eia.gov` Akamai 403 WAF; see Section 6.)*

### Household Bill-Lowering Options (Non-Choice Levers)
Because households cannot switch suppliers, savings in Mississippi come from **optional rates (mostly at co-ops), demand-response/smart-thermostat credits, low-income base-charge waivers, efficiency rebates, and billing-smoothing tools**:

| Option | Entergy Mississippi | Mississippi Power | Major Co-ops (Coast Electric / Singing River) |
| :--- | :--- | :--- | :--- |
| **Optional Time-of-Use (TOU) Rate** | **None** in MPSC residential tariff index (`/tariffs`) | **None** in MPSC `Index.pdf` (eff. June 18, 2026) | **Coast Electric:** Optional **Residential TOU** (Summer Apr–Oct on-peak M–F 3–6 pm; Winter Nov–Mar on-peak M–F 6–8 am) with a **6-month bill-protection guarantee** (`coastelectric.coop/my-home/time-of-use-rates/`). Singing River: standard `RS-24` only on rate calculator page. |
| **Residential EV Rate / Charger Rebate** | **No dedicated residential EV tariff** on `/tariffs` | **No EV tariff** ("We offer the standard residential rate options for customers with plug-in electric vehicles"); **EV & charger rebates** offered (`electric-vehicles.html`, `rebates---incentives.html`) | Coast Electric promotes TOU for off-peak EV charging; no separate residential EV tariff verified. |
| **Flat Bill / Prepay** | **Prepay Electric Service (`PES-1`)** available with AMI meter (not a discount; excludes medical-emergency customers & >$200 arrears; `eml_prepay.pdf`). No fixed-price FlatBill tariff. | **None** (no FlatBill or Prepay in `Index.pdf`). | Standard monthly / prepay options vary by co-op (`UNCONFIRMED` for Singing River/Coast Electric prepay details). |
| **Smart Thermostat / Demand Response** | **Entergy Solutions Smart Thermostat Program:** Free Sensi Classic Wi-Fi thermostat professionally installed ($285 value) OR BYOT enrollment, plus **$25/year bill credit per device** for allowing brief peak-demand adjustments (`entergymississippi.com/energyefficiency/residential/smart-thermostat`). | **$100 instant/mail-in rebate** on qualifying Wi-Fi smart thermostat (plus HVAC up to $200/ton, $350 heat pump water heater, $350 heat pump washer/dryer combo, $250 pool pump, $50 window A/C, insulation & duct sealing rebates) (`rebates---incentives.html`). No recurring annual DR credit verified. | Cooperative Energy Comfort Advantage / local co-op rebates (`UNCONFIRMED` exact dollar amounts). |
| **Budget / Levelized Billing** | **Level Billing / Budget Billing Rider (`BB-2`)**: Rolling 12-month average (`eml_bb-2.pdf`, `billtoolkit.entergy.com/mississippi/help-managing/`). Also **Pick-A-Date** due-date selection. | **Budget Billing / Levelized Monthly Billing** (in `R-62` p. 2 & `budget-billing.html`): Rolling 12-month average + 1/12th deferred variance, no fee. Also **Bill Extender** (moves due date to 5th of month). | **Singing River:** Budget Billing available (`singingriver.com/my-home/budget-billing/`). |
| **Low-Income Rate Discount** | **None** in MPSC tariffs (rely on LIHEAP & Power to Care). | **YES — Rider `SSI-7` (eff. June 18, 2025):** **$1.14/day (~$34.20/mo, ~$416/yr)** off the $1.60/day base charge for MDHS-certified SSI or TANF recipients! (`3.4_Sch_37_SSI-7.pdf`) | None found in Coast Electric `1Q` or Singing River `RS-24` tariffs. |
| **Rooftop Solar Net Metering / Community Solar / Green Tariffs** | **Net Energy Metering (`NEM-2`, eff. Mar 16, 2023):** Up to 20 kW DC / 110% prior-year usage (`eml_nem.pdf`, `net-metering`). One-time $95–$135 interconnection fee. **No residential community solar or green-power tariff** verified (Sunflower Solar *RenewABLE* tariff is commercial/industrial/gov). | **Renewable Energy Net Metering (`RENM-3`, eff. May 27, 2025):** Up to lesser of 20 kW DC or 110% prior-year peak demand; exports paid at avoided energy cost (Option A seasonal or Option B time-of-day), subject to 3% cap (`RENM-3 w_Bulletin.pdf`). Commercial Solar Subscription exists; **no residential community solar** tariff in `Index.pdf`. | Coast Electric offers Solar Flat & Solar TOU calculators (`coastelectric.coop`); Singing River has `solar-energy/` & `solar-calculator/`. **No third-party community solar market** in MS. |

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. Entergy Mississippi, LLC — Residential Rate Schedule `RS-40C` (Verified December 2026)
- **Primary Sources:** `eml_rs-c.pdf` (eff. July 1, 2024; Docket 2023-UN-142), `ms-bill.pdf` (Official **December 2026** 1,000 kWh Sample Bill), and individual `eml_record_*.pdf` sheets.
- **Base Monthly Charges (`RS-40C`, eff. July 1, 2024):**
  - **Customer Charge:** **`$31.82/month`** (single-phase overhead)
    - Three-phase adder: `+$16.69/month`
    - Underground distribution adder (facilities installed after June 7, 1966): `+$7.59/month`
  - **Base Energy Charge (declining block, non-seasonal):**
    - First 500 kWh: **`$0.061830/kWh`**
    - Over 500 kWh: **`$0.055648/kWh`**
- **Active Riders & Exact Bill Stacking Order (Verified from Dec 2026 `ms-bill.pdf` & `eml_record_*.pdf`):**
  1. **Per-kWh Riders added to Base Charges to form the Percentage-Rider Subtotal:**
     - **Formula Rate Plan (`FRP-7`, 3rd Rev.):** **`+$0.041640/kWh`** (eff. July 2026; `eml_record_frp.pdf`)
     - **Storm Damage Mitigation & Restoration (`SDMRR-1`):** **`+$0.005220/kWh`** (eff. July 1, 2024; suspended only when combined Storm + Vegetation reserve exceeds $70M; `eml_record_sdmrr-1.pdf`)
  2. **Percentage Riders applied to `(Customer Charge + Base Energy + FRP-7 + SDMRR-1)`:**
     - **Middle South Energy (`MSE-3` / `MSE-4`):** **`+20.31900%`** (`60.84916% - 40.53016%`, eff. Oct 2026 – Sep 2027; `eml_record_mse.pdf`)
     - **Power Management Rider (`PMR-14`):** **`+3.61158%`** (eff. Feb 2026 – Jan 2027; `eml_record_pmr.pdf`)
     - **Unit Power Cost Recovery (`UPC-4`):** **`0.00000%`** (eff. Oct 2026; `eml_record_upc.pdf`)
     - **Ad Valorem Tax Adjustment (`ATA-3`):** **`+4.66500%`** (eff. Oct 2026; `eml_record_ata.pdf`)
     - **MISO Cost & Revenue (`MISO-2`):** **`-2.39099%`** (eff. Feb 2026 – Jan 2027; `eml_record_miso.pdf`)
     - **Grid Modernization Rider (`GMR-1`):** **`+2.15030%`** (eff. Feb 2026; `eml_record_gmr.pdf`)
     - **Restructuring Credit (`RC-1`):** **`0.00000%`** (eff. Feb 2025; `eml_record_rc.pdf`)
     - **System Restoration Charge (`SRC-1`):** **`0.00000%`** (eff. Dec 2018; `eml_record_src.pdf`)
     - **Income & Regulatory Tax Adjustments:** **`0.00%`** (`eml_record_tax.pdf`)
     - *Net active percentage multiplier (Dec 2026):* **`+28.35489%`**
  3. **Energy Cost Recovery / Fuel Adjustment (`ECR-4`):** **`-$0.011978/kWh`** (eff. Feb 2026 – Jan 2027; negative credit because base fuel costs are embedded in `RS-40C`; `eml_record_ecr.pdf` & `fa-emi.pdf`).
- **Official December 2026 1,000 kWh Sample Bill (`ms-bill.pdf`, pre-municipal franchise fee):**
  - Base (`$31.82 + $58.74`) = `$90.56` + FRP (`$41.64`) + SDMRR (`$5.22`) = `$137.42`
  - Plus net % riders (`+$27.92 + $4.96 + $6.41 - $3.29 + $2.95 = +$38.95`) + ECR (`-$11.98`) = **`$164.39` (`16.44¢/kWh`)**.

### B. Mississippi Power Company — Residential Rate Schedule `R-62` (Verified December 2026)
- **Primary Sources:** `1_Sch 1 R-62_ESB.pdf` (eff. **June 18, 2026**, superseding Dec 17, 2025), `3.4_Sch_37_SSI-7.pdf`, `PEP-7 Rate Schedule.pdf`, `ECM-2A`, and the six 2026 MPSC Adjustment Factor Bulletins (image-only PDFs read via in-memory OCR).
- **Base Charges (`R-62`, eff. June 18, 2026 — Performance Evaluation Plan `PEP-7` folded into base rates):**
  - **Base Charge:** **`$1.60/day`** single-phase (`$48.00` per 30-day cycle) | **`$2.20/day`** three-phase (`$66.00` per 30-day cycle).
    - *With Low-Income Rider `SSI-7` (eff. June 18, 2025):* **`-$1.14/day`** (`$0.46/day` net = `$13.80`/30-day cycle).
  - **Base Energy Charges (seasonal & inclining block):**
    - **First 650 kWh:** **`$0.04996/kWh`** (all seasons)
    - **Next 350 kWh (651–1,000 kWh):** **`$0.07073/kWh`** Summer (Jun–Sep) | **`$0.06593/kWh`** Shoulder (Apr, May, Oct, Nov) | **`$0.06956/kWh`** Winter (Dec–Mar)
    - **Over 1,000 kWh:** **`$0.08436/kWh`** Summer | **`$0.06593/kWh`** Shoulder | **`$0.06956/kWh`** Winter
- **Active 2026 Riders (Verified from 2026 MPSC Adjustment Factor Bulletins):**
  - **Fuel Cost Recovery (`FCR-2`) + Energy Cost Management (`ECM-2A`):** **`+$0.036423/kWh`** (Residential = "ALL OTHER"; MPSC Order Jan 13, 2026, Docket 2025-UN-114, eff. Feb 2026)
  - **Environmental Compliance Overview (`ECO-3`):** **`+$0.008837/kWh`** (MPSC Order Apr 14, 2026, Docket 1992-UN-059, eff. May 2026)
  - **System Restoration Rider (`SRR-2`):** **`+$0.000962/kWh`** (MPSC Order Jun 18, 2026, Docket 2006-UN-0511, eff. Jul 2026)
  - **Ad Valorem Tax Adjustment (`ATA-2`):** **`+$0.009927/kWh`** (MPSC Order Aug 4, 2026, Docket 2025-UN-062 / 2026-UN-38, eff. Sep 2026)
  - *Total per-kWh riders:* **`+$0.056149/kWh`**
  - **Regulatory Tax Recovery (`RTR-2`):** **`+$0.30/month`** (Residential "R"; MPSC Order Oct 6, 2026, Docket 2026-UN-61, eff. Nov 2026)
  - **Excess ADIT Retail Tax Credit (TCJA Credit):** **`-$3.00/month`** (Residential "R"; MPSC Order Jun 18, 2026, Docket 2025-UA-104, eff. Jul 2026 – Dec 2027)
  - *Net fixed monthly riders:* **`-$2.70/month`**
  - *(Note: Revenue Neutral Adjustment `RNA-1` is listed as Suspended in `Index.pdf`.)*
- **Illustrative 1,000 kWh / 30-Day Bill (Dec 2026 Winter, pre-franchise fee):**
  - `$48.00` base + `$56.82` energy (`650 × 4.996¢ + 350 × 6.956¢`) + `$56.15` per-kWh riders - `$2.70` net fixed riders = **`$158.27` (`15.83¢/kWh`)** — or **`$124.07` (`12.41¢/kWh`)** with Rider `SSI-7`.
  - *(Summer 1,000 kWh / 30-day bill = **`$158.68`** / `15.87¢/kWh`; marginal rate over 1,000 kWh in Summer = `14.05¢/kWh`.)*
- **AMI Opt-Out Fee (`NSM`, eff. Oct 26, 2018):** `$286.00` one-time enrollment + `$44.00/month` (`Non-Standard-Meter-(NSM).pdf`).

### C. Largest Electric Cooperatives (2026 Primary Tariffs)
Both major Gulf Coast Cooperative Energy members use **three-part residential rates (fixed + energy + residential peak demand charge)**:
- **Coast Electric Power Association — Schedule `1Q` (eff. Jan 1, 2024; 2026 calculator & PDF `Rate-1Q.pdf`):**
  - Daily Service Charge: **`$1.55/day`** (`$46.50`/30 days)
  - Energy Charge: **`$0.08700/kWh`**
  - **Residential Demand Charge:** **`$0.75/kW`** (15-min peak)
  - Power Cost Adjustment (`Rate 13`): **`+$0.014475/kWh`** | Tax Expense Adjustment (`Rate 18`): **`+$0.00496/kWh`**
  - *Illustrative 1,000 kWh / 30-day bill at 5 kW peak:* **`$156.69` (`15.67¢/kWh`)**.
- **Singing River Electric — Schedule `RS-24` (eff. Oct 7, 2026; `RS-24-October-7-2026.pdf` & rate calculator):**
  - Customer Charge: **`$35.00/month`**
  - Energy Charge: **`$0.0948/kWh`**
  - **Residential Demand Charge:** **`$1.50/kW`** (1-hour peak)
  - Power Cost Adjustment: **`+$0.00976/kWh`** | Environmental Adjustment: **`+$0.00279/kWh`** | Regulatory Adjustment: **`+$0.001534/kWh`**
  - *Illustrative 1,000 kWh bill at 5 kW peak:* **`$151.38` (`15.14¢/kWh`)**.

### D. State & Local Taxes and Municipal Franchise Fees
- **State Sales Tax on Residential Electricity: `0%` (EXEMPT).**
  - Although **Miss. Code Ann. § 27-65-19(1)(a)(i)** levies a 7% utility sales tax on commercial electricity, it expressly **excludes** gross income from sales of electricity, gas, and other fuel for *"residential heating, lighting or other residential noncommercial or nonagricultural use"* from taxable gross income (administered alongside utility exemptions under **Miss. Code Ann. § 27-65-107** by MDOR). Mixed-use or common-area meters are taxable at 7%. *(Direct statutory text & MDOR pages blocked by Cloudflare WAF 403; see Section 6.)*
- **Municipal Franchise Fee: `2%` (for customers inside incorporated municipalities).**
  - Under **Miss. Code Ann. § 77-3-17**, public utilities and electric cooperatives operating within a municipality pay quarterly compensation of **2% of gross revenues** from residential and commercial sales inside the municipality (commonly passed through on customer bills as a municipal franchise fee; Entergy MS explicitly lists "Franchise Fees" on `/price`, and Singing River recovers franchise fees in its Regulatory Adjustment Clause). Rural/unincorporated customers do not pay municipal franchise fees.

### E. EIA Benchmarks (Verified Primary EIA Data)
- **EIA Electric Power Monthly — Table 5.6.B (YTD through October 2026):**
  - **Mississippi Residential Average Price:** **`15.01¢/kWh`** (up from `13.93¢/kWh` in 2025 YTD; below the U.S. average of `18.22¢/kWh`).
  - Source: `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
- **EIA Form 861 / Electric Sales, Revenue, and Average Price — Table 5a (2024 Annual Residential):**
  - **Residential Customers:** **`1,340,459`**
  - **Average Monthly Consumption:** **`1,155.90 kWh/month`** (high cooling + electric-heating demand)
  - **Average Retail Price:** **`13.39¢/kWh`**
  - **Average Monthly Bill:** **`$154.83/month`**
  - Source: `https://www.eia.gov/electricity/sales_revenue_price/xls/table_5a.xlsx`

### F. Machine-Readable Sources, `robots.txt`, WAF & PDF Quality Audit
| Source | `robots.txt` Policy | HTTP Status (curl) | Format & Machine-Readability Quality |
| :--- | :--- | :--- | :--- |
| **Entergy Mississippi** (`entergymississippi.com`) | Open (`Disallow: /wp-admin/`); has `wp-sitemap.xml` | `200 OK` | **EXCELLENT.** Direct static PDF URLs (`/wp-content/uploads/eml_*.pdf` & `ms-bill.pdf`), updated monthly/annually through Dec 2026. All tested PDFs extract cleanly via `pdftotext -layout` with zero OCR needed! |
| **Mississippi Power** (`mississippipower.com`) | Open (`Disallow: /miscellaneous-pages/...`, `/test-pages`); has `sitemap.xml` | `200 OK` | **MIXED / OCR REQUIRED.** Base schedules (`R-62`, `SSI-7`, `Index.pdf`, `PEP-7`) extract cleanly via `pdftotext`, **BUT all six 2026 Rate Adjustment Factor Bulletins (`FCR`, `ECO`, `SRR`, `ATA`, `RTR`, `TCJA`) are scanned image-only PDFs** (`pdftotext` returns blank `\f`), and `RNA-1` has garbled font encoding! Requires OCR pipeline to auto-update riders. |
| **Coast Electric** (`coastelectric.coop`) | Open (`Disallow:`), **`Crawl-delay: 10`** | `200 OK` | **GOOD.** Clean text PDFs (`Rate-1Q.pdf`) + live HTML rate calculators with exact 2026 PCA/tax factors. |
| **Singing River Electric** (`singingriver.com`) | Open (`Disallow:`), **`Crawl-delay: 10`** | `200 OK` | **GOOD.** Clean text PDF (`RS-24-October-7-2026.pdf`) + live HTML calculator with exact 2026 adjustment factors. |
| **MS PSC / MPUS / MDOR** (`psc.ms.gov`, `mpus.ms.gov`, `dor.ms.gov`) | Standard Drupal `robots.txt` (`200 OK`) | **`403 Forbidden`** (Cloudflare WAF) | **BLOCKED.** Automated scraping of MS PSC dockets/tariffs, MPUS, and MDOR is blocked by state Cloudflare WAF (`__cf_bm`). Do not bypass. |
| **MDHS** (`mdhs.ms.gov`) | Open (`Disallow:`); XML sitemaps | `200 OK` | **MIXED.** HTML pages & text chapters of the 2026 LIHEAP Policy Manual PDF extract cleanly via `pdftotext`, but Appendix tables (FPL/SMI chart & Benefit Matrix on pp. 62–64) are embedded images requiring OCR. |
| **ECM** (`ecm.coop`) | **`Disallow: /wp-content/`** (HTML pages allowed) | `200 OK` | **HTML ONLY** (must respect `Disallow: /wp-content/`). |
| **EIA Web & API v2** (`eia.gov`, `api.eia.gov`) | `www.eia.gov/robots.txt` returns `403` (Akamai WAF); `api.eia.gov` requires free API key (`403 API_KEY_MISSING`) | Web `403`; API `200` with key | **GOOD via API v2** (free key registration at `eia.gov/opendata/register.php`); avoid scraping `www.eia.gov` HTML/XLS directly if Akamai blocks client IP. |
| **OpenEI URDB** (`apps.openei.org`, `api.openei.org`) | Open (`Allow: /`, except bulk `usurdb.csv` disallowed); API requires free key | `200 OK` (web) | **STALE / INCOMPLETE.** Contains Entergy MS (`12685`), MS Power (`12686`), Singing River (`17252`), etc., with some 2024–2026 entries, but Mississippi Power residential schedule shown in search was outdated (`R-54` vs live `R-62`) and utility riders lag real-time bulletins. Use direct utility PDFs for IOUs. |

---

## 4. Discounts and Bill Help Programs

*(Note: Because Mississippi has **no retail electric choice**, "combinable with a supplier contract" is **N/A** for all programs below.)*

| Program | Admin / Utility | Eligibility | Savings / Benefit Amount | Combinable w/ Supplier? | Official URL / Application |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Residential Base Charge Waiver (`Rider SSI-7`)** *(Standout Program!)* | Mississippi Power | MDHS-certified current recipient of **SSI** (low-income aged 65+, blind, or disabled) or **TANF**; account in recipient's name; consecutive MS Power residential customer for ≥3 months; account current; 1 account per recipient (`3.4_Sch_37_SSI-7.pdf`). | **`$1.14/day` credit** off the `$1.60/day` base charge (**`~$34.20/month`**, **`~$416.10/year`** — a 71% base-charge reduction!). Effective June 18, 2025. | N/A | Call MS Power Customer Care: `1-800-532-1502`; info at `https://www.mississippipower.com/residential/manage-your-account/payment-assistance.html` |
| **LIHEAP (Regular Heating/Cooling & ECIP Crisis)** | MDHS Division of Community Services via local CAAs (all 82 counties) | Gross household income **≤ 60% of State Median Income (SMI)** (FY 2026: `$26,740` for 1 person, `$34,968` for 2, `$43,196` for 3, `$51,424` for 4, `$59,651` for 5, `$67,879` for 6); U.S. citizen or legal permanent resident. Priority for elderly (60+), disabled, or children ≤5 (appointment within 30 business days vs 45 days; 18 hrs for Life-Threatening Crisis / 48 hrs Non-LTE). | **Up to `$1,500/program year`** cap (2026 Benefit Matrix: **`$1,000–$1,500/yr`** for all-electric homes, or **`$450–$700/yr`** electric + heating fuel benefit; covers bills, past-due amounts, late/reconnect fees & deposits; HVAC/equipment repair doesn't count against cap). Available year-round pending funds. | N/A | Pre-apply online at `https://www.access.ms.gov/consumer/home` (select "Community Services") or `https://www.mdhs.ms.gov/community/liheap/` |
| **LIHEAP Weatherization Assistance (WX)** | MDHS / local CAAs | Household income **≤ 200% FPL** (FY 2026: `$31,300` for 1, `$42,300` for 2, `$53,300` for 3, `$64,300` for 4). Priority for elderly (60+), disabled, and households with children ≤5. | Free home energy audit & weatherization/efficiency upgrades (insulation, air sealing, HVAC repairs/replacements); up to 12% of state LIHEAP allocation (`2026_LIHEAP_Policy_Manual`). | N/A | `https://www.access.ms.gov/consumer/home` and `https://www.mdhs.ms.gov/community/liheap/` |
| **The Power to Care** | Entergy Mississippi (via local nonprofits / Salvation Army / CAAs) | Entergy MS customers **aged 60+ or with disabilities** facing financial hardship/crisis (entergy.com / billtoolkit; local agency guidelines generally ≤150% FPL — `UNCONFIRMED` exact uniform statewide income cutoff). | Emergency bill payment assistance (**no fixed published dollar cap**; varies by local agency & funding availability). | N/A | `https://billtoolkit.entergy.com/mississippi/help-paying/` or call `1-800-368-3749` |
| **Project SHARE** | Mississippi Power (administered by Catholic Charities) | Mississippi Power residential customers with demonstrated financial need. | **Up to `$500/year`** toward electric bill (`payment-assistance.html`). | N/A | Call Catholic Charities at `228-701-0555`; info at `https://www.mississippipower.com/residential/manage-your-account/payment-assistance.html` |
| **Neighbors Helping Neighbors (NHNEA)** | Singing River Electric (via Catholic Charities of South MS) | Singing River Electric members demonstrating financial need (funded by Operation Round Up). | **Up to `$250` once per year**, subject to funding (`neighbors-helping-neighbors-energy-assistance/`). | N/A | Call Catholic Charities of South MS at `1-855-847-0555`; `https://singingriver.com/my-home/neighbors-helping-neighbors-energy-assistance/` |
| **Share Your Blessings** | Coast Electric (via Catholic Charities, Operation Round Up) | Coast Electric members in financial need. | Emergency electric bill assistance (**dollar cap `UNCONFIRMED`**). | N/A | Call Catholic Charities at `855-847-0555`; `https://coastelectric.coop/my-home/bill-assistance/` |
| **Extreme-Weather & Mid-Winter Disconnect Protections** | MPSC Service Rules (IOUs: Entergy MS & MS Power; co-ops/munis set own board rules) | **Weather Moratorium (Rule 8.125(3)):** Automatic for all MPSC-regulated residential electric customers when NWS issues a **Freeze Warning** or **Excessive Heat Warning** for the county by 8:00 a.m. **Mid-Winter Rule (Rule 8.120):** Dec 1 – Apr 1 (or Mar 31) for customers certifying extreme financial difficulty who enroll in an extended payment plan. *(Rule text blocked by PSC Cloudflare 403 — see Section 6.)* | Prevents disconnection (not a bill reduction); also requires ≥5 days' written disconnect notice and prohibits weekend/holiday shutoffs. | N/A | MPSC Consumer Protections (`https://www.psc.ms.gov/`); contact utility directly. |
| **Medical Emergency / Life-Support Protection** | MPSC Rule 8.125(1) / Entergy MS & MS Power | Written physician certification that disconnection creates a **life-threatening situation**. Entergy MS specifies qualifying life-sustaining equipment (e.g., **continuous-use ventilators, hospice care**; explicitly excludes CPAP, BiPAP, nebulizers, home oxygen, dialysis — `billtoolkit/something-else/`). Also qualifies for **18-hour ECIP LIHEAP crisis priority** (`2026_LIHEAP_Policy_Manual` Rule 7.10). | **60-day disconnection delay/continuation** (does not forgive balance or guarantee outage immunity). | N/A | Entergy MS: `1-800-368-3749` (`https://billtoolkit.entergy.com/mississippi/something-else/`); MS Power: `1-800-532-1502` |
| **Payment Extensions, Deferred Payment, Level/Budget Billing & Fixed-Income Due Dates** | Entergy MS, MS Power, Co-ops | **Entergy MS:** Deferred payment plans (up to 4 months), payment extensions, **Level Billing (`BB-2`)**, **Pick-A-Date** due date. **MS Power:** **Budget Billing**, **Bill Extender** (moves due date to 5th of month for fixed-income/1st-or-3rd-of-month recipients). **Both IOUs** partner with **Single Stop** (free benefits screener) & MS Power offers **Operation HOPE** coaching. | Cash-flow smoothing / disconnect avoidance (no direct rate discount; `$0` fee). | N/A | Entergy: `https://billtoolkit.entergy.com/mississippi/` \| MS Power: `https://www.mississippipower.com/residential/manage-your-account/payment-assistance.html` |
| **Military / Veteran Discounts** | None verified | No statewide or IOU residential electric rate discount for active-duty military or veterans found in Entergy MS or MS Power tariffs (`UNCONFIRMED` for individual co-ops/munis). | N/A | N/A | — |
| **Municipal Aggregation / Low-Income Community Solar** | None | Not authorized in Mississippi; no residential community solar discount program active. | N/A | N/A | — |

---

## 5. Primary Source List (Verified URLs)

- **Entergy Mississippi Tariffs & Sample Bill (All `200 OK`, clean `pdftotext`):**
  - Residential Tariff Index: `https://www.entergymississippi.com/tariffs`
  - Residential Rate Schedule `RS-40C`: `https://www.entergymississippi.com/wp-content/uploads/eml_rs-c.pdf`
  - Official December 2026 1,000 kWh Sample Bill: `https://www.entergymississippi.com/wp-content/uploads/ms-bill.pdf`
  - Rider Records: `eml_record_frp.pdf`, `eml_record_ecr.pdf`, `eml_record_mse.pdf`, `eml_record_pmr.pdf`, `eml_record_ata.pdf`, `eml_record_miso.pdf`, `eml_record_gmr.pdf`, `eml_record_upc.pdf`, `eml_record_sdmrr-1.pdf`, `eml_record_rc.pdf`, `eml_record_src.pdf`, `eml_record_tax.pdf` (all under `https://www.entergymississippi.com/wp-content/uploads/`)
  - Optional Riders: `eml_bb-2.pdf` (Budget Billing), `eml_prepay.pdf` (`PES-1`), `eml_nem.pdf` (`NEM-2`), `eml_ecr.pdf` (`ECR-4`), `fa-emi.pdf`
  - Customer Count & Service Area: `https://www.entergymississippi.com/about`
  - Smart Thermostat Program: `https://www.entergymississippi.com/energyefficiency/residential/smart-thermostat`
  - Net Metering: `https://www.entergymississippi.com/net-metering`
  - Bill Help / Power to Care / Medical Emergency: `https://billtoolkit.entergy.com/mississippi/`, `/help-paying/`, `/help-managing/`, `/something-else/`
- **Mississippi Power Tariffs, Bulletins & Assistance (All `200 OK`):**
  - Residential Pricing & Rates Index: `https://www.mississippipower.com/residential/pricing---rates.html`
  - Master Tariff Index (eff. June 18, 2026): `https://www.mississippipower.com/content/dam/mississippi-power/business/pricing-and-rates/2026/index/Index.pdf`
  - Residential Schedule `R-62` (eff. June 18, 2026): `https://www.mississippipower.com/content/dam/mississippi-power/business/pricing-and-rates/2026/residential/1_Sch%201%20R-62_ESB.pdf`
  - Low-Income Base Charge Waiver `SSI-7` (eff. June 18, 2025): `https://www.mississippipower.com/content/dam/mississippi-power/business/pricing-and-rates/2025/residential-rates/3.4_Sch_37_SSI-7.pdf`
  - 2026 Adjustment Factor Bulletins (scanned image-only PDFs, OCR-verified):
    - `2026.01.13-FCR-Bulletin.pdf`, `2026.04.14%20ECO%20Bulletin.pdf`, `2026.06.18%20SRR%20Bulletin.pdf`, `2026.08.05_ATA_Bulletin.pdf`, `2026.10.6%20RTR%20Bulletin.pdf`, `Excess%20ADIT%20Retail%20Tax%20Credit%20Bulletin%20(TCJA%20Credit).pdf` (under `https://www.mississippipower.com/content/dam/mississippi-power/business/pricing-and-rates/2026/rate-adjustment-factors/`)
  - Adjustment Clauses & Special Schedules: `PEP-7%20Rate%20Schedule.pdf`, `Energy-Cost-Management-Clause-(ECM-2A).pdf`, `Non-Standard-Meter-(NSM).pdf`, `RENM-3%20w_Bulletin.pdf`
  - Payment Assistance, Budget Billing, EVs, Rebates: `https://www.mississippipower.com/residential/manage-your-account/payment-assistance.html`, `budget-billing.html`, `electric-vehicles.html`, `rebates---incentives.html`
- **Cooperatives (All `200 OK`):**
  - Electric Cooperatives of Mississippi (26 co-ops, 849,739 meters): `https://www.ecm.coop/member-co-ops/`
  - Cooperative Energy (11 member distribution EPAs): `https://www.cooperativeenergy.com/the-power-of-12/`
  - Coast Electric (`Rate-1Q.pdf`, residential calculator, TOU, Share Your Blessings): `https://coastelectric.coop/wp-content/uploads/2026/05/Rate-1Q.pdf`, `https://coastelectric.coop/my-home/residential-rate-calculator/`, `https://coastelectric.coop/my-home/time-of-use-rates/`, `https://coastelectric.coop/my-home/bill-assistance/`
  - Singing River Electric (`RS-24` eff. Oct 7, 2026, calculator, NHNEA): `https://singingriver.com/wp-content/uploads/2026/10/RS-24-October-7-2026.pdf`, `https://singingriver.com/my-home/residential-rate-calculator/`, `https://singingriver.com/my-home/neighbors-helping-neighbors-energy-assistance/`
- **MDHS LIHEAP (All `200 OK`):**
  - MDHS LIHEAP Program Page: `https://www.mdhs.ms.gov/community/liheap/`
  - MDHS 2026 LIHEAP Policy Manual PDF (Rev. Jan 2026, Benefit Matrix & 60% SMI / 200% FPL tables): `https://www.mdhs.ms.gov/wp-content/uploads/2026/03/2026_LIHEAP_Policy_Manual_(Final)_-_Mark_up.pdf`
  - Online Pre-Application Portal: `https://www.access.ms.gov/consumer/home`
- **EIA Primary Data:**
  - EPM Table 5.6.B (Oct 2026 YTD): `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
  - EIA-861 Table 5a (2024 Annual): `https://www.eia.gov/electricity/sales_revenue_price/xls/table_5a.xlsx`

---

## 6. UNCONFIRMED List

Items that could not be directly verified from a primary source during this run (due to WAF blocks, unpublished caps, or absence of statewide aggregation):

1. **Exact verbatim statutory text of Miss. Code Ann. §§ 77-3-11, 77-3-12, 77-3-14, 77-3-17, 27-65-19, and 27-65-107** — `law.justia.com`, `www.psc.ms.gov`, `www.mpus.ms.gov`, and `www.dor.ms.gov` all returned HTTP `403` (Cloudflare WAF) to automated requests; statutory citations and rules were corroborated via search snippets rather than direct raw-text fetch.
2. **Exact verbatim text & current subsection numbering of MPSC Service Rules 8.100, 8.120 (Mid-Winter Rule end date: March 31 vs April 1), and 8.125 (Extreme Weather & 60-day Medical Emergency)** — `www.psc.ms.gov` blocked by Cloudflare `403`.
3. **Mississippi Power exact 2025/2026 customer headcount** — not stated on the fetched `mississippipower.com/company.html` or `about-us.html` pages.
4. **Exact EIA-861 per-utility customer counts for Mississippi's 23 municipal utilities and 25 individual cooperatives** — `www.eia.gov` returned Akamai `403` and `api.eia.gov` requires an API key; municipal count of 23 was verified via APPA/MEAM search summary rather than direct EIA-861 table download.
5. **Entergy Mississippi *The Power to Care* exact income cutoff (% FPL) and per-household dollar grant cap** — Entergy's `billtoolkit.entergy.com/mississippi/help-paying/` states age 60+ or disabled experiencing hardship, but does not publish a fixed statewide dollar cap or income threshold (administered locally by CAAs/Salvation Army).
6. **Coast Electric *Share Your Blessings* per-household dollar cap and income eligibility** — not published on `coastelectric.coop/my-home/bill-assistance/`.
7. **Individual municipal utility and smaller cooperative optional tariffs (TOU, EV, prepay, low-income, or military/veteran discounts)** — not audited across all 23 municipals and 23 other co-ops; no military/veteran residential electric discount was found at either IOU.
8. **Current 2026 Mississippi Power `RNA-1` tariff text** — PDF (`Revenue-Neutral-Adjustment-Clause-(RNA-1).pdf`) has garbled font encoding in `pdftotext` (though `Index.pdf` confirms `RNA-1` is **Suspended**).
