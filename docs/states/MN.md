# Minnesota (MN) — Retail Electricity Market, Tariffs & Bill-Lowering Research

*Researched: December 24–28, 2026 | Prepared for Power Plan Check (`https://power-plans.usefulailab.org`)*

---

## 1. Retail Electricity Choice Status

* **Retail Choice Status:** **None (Fully Regulated Monopoly / Exclusive Assigned Service Areas).** Residential households in Minnesota cannot choose an alternative retail electricity supplier or shop for competitive generation supply.
* **Governing Statutes:**
  * **Minn. Stat. § 216B.37** (*Assigned Service Area; Electric Utility; Legislative Policy*): Declares it state policy to divide Minnesota into geographic service areas "within which a specified electric utility shall provide electric service to customers on an exclusive basis" to avoid unnecessary duplication of facilities (`https://www.revisor.mn.gov/statutes/cite/216B.37`).
  * **Minn. Stat. §§ 216B.38–216B.39**: Define "assigned service area" and "electric utility" (explicitly encompassing investor-owned public utilities, municipal utilities, and cooperative electric associations) and require the Minnesota Public Utilities Commission (MN PUC) to establish and maintain assigned service area maps (`https://www.revisor.mn.gov/statutes/cite/216B.38`, `https://www.revisor.mn.gov/statutes/cite/216B.39`).
  * **Minn. Stat. § 216B.40** (*Exclusive Service Right; Service Extension*, as amended through `1Sp2025 c 4 art 7 s 14`): Grants each electric utility "the exclusive right to provide electric service at retail to each and every present and future customer in its assigned service area" and prohibits any other electric utility from rendering or extending retail electric service inside another utility's assigned area without written consent (`https://www.revisor.mn.gov/statutes/cite/216B.40`).
* **Regulatory Agency:** The **Minnesota Public Utilities Commission (MN PUC)** (`https://mn.gov/puc/`) regulates rates, tariffs, and service areas for Minnesota's 3 investor-owned electric utilities (IOUs) and maintains official service territory boundaries; electric cooperatives and municipal utilities are locally governed (rate-regulated by elected boards or city councils/utility commissions, though subject to specific statewide consumer protection statutes such as the Cold Weather Rule and medically necessary equipment rules). *(Note: direct HTTP fetches to `mn.gov/puc/` pages were blocked by Radware Bot Manager CAPTCHA; statutory citations above were directly verified on `revisor.mn.gov`.)*
* **Community Choice Aggregation (CCA) Status:** **Not authorized.** Minnesota has no enabling statute permitting municipalities or counties to aggregate retail electricity load and procure supply from competitive retail suppliers while retaining IOU distribution. Cities wishing to take over local electric supply must pursue full **municipalization** (acquiring/condemning distribution facilities under Minn. Stat. Chapters 412 / 452; joint utility ventures authorized for existing municipal utilities under Minn. Stat. § 452.25).

---

## 2. Non-Choice Market & Household Bill-Lowering Options

### Market Structure & Utility Counts
Minnesota's ~2.64 million residential electric accounts (2026 YTD average via EIA API v2) are served across three utility ownership classes:

| Utility Type | Count | Major Examples | Rate Regulation | Primary Source / Verification |
| :--- | :---: | :--- | :--- | :--- |
| **Investor-Owned Utilities (IOUs)** | **3** | **Xcel Energy** (Northern States Power Co. – Minnesota), **Minnesota Power** (ALLETE, Inc.), **Otter Tail Power Company** | MN PUC (Minn. Stat. Ch. 216B) | Verified via utility rate books (`xcelenergy.com`, `mnpower.com`, `otpco.com`) & MN PUC dockets |
| **Electric Cooperatives** | **50 total** (44 distribution + 6 G&T) — *exact 2026 EIA-861 retail filer count: `UNCONFIRMED`* | Connexus Energy, Dakota Electric Association, Wright-Hennepin Cooperative Electric Association, East Central Energy | Member-elected boards (exempt from PUC rate regulation unless opting in under § 216B.026) | Secondary/search summary citing MREA (`mrea.org` returned HTTP 403 to direct fetch; exact current count marked `UNCONFIRMED` pending direct primary check) |
| **Municipal Utilities** | **~120** (`UNCONFIRMED` directly) | Rochester Public Utilities, Moorhead Public Service, Austin Utilities, Owatonna Public Utilities | City councils / local public utility commissions | Search summary citing MMUA (`mmua.org/about-mmua` returned 404; exact current count marked `UNCONFIRMED` pending direct EIA-861/MMUA verification) |

### Household Bill-Lowering & Rate-Optimization Options (Non-Choice Market)

Because households cannot switch suppliers, bill reduction in Minnesota comes from **optional utility rate schedules, load-control/off-peak programs, community solar subscriptions, budget billing, and income-qualified discounts**:

1. **Optional Time-of-Day (TOD) / Time-of-Use (TOU) Rates:**
   * **Xcel Energy (NSP-MN):** Offers Residential Time of Day Service (Rate Codes A02/A04) with On-Peak / Off-Peak pricing periods; exact 2026 tariff rates & hours are `UNCONFIRMED` due to `xcelnew.my.salesforce.com` `robots.txt` disallow.
   * **Minnesota Power:** **Rider for Residential Time-of-Day Service** (available to Schedules 20 & 22; verified directly in `residential-electric-service.pdf`, eff. March 1, 2025). Applies energy charge adjustments on top of the standard 10.818¢/kWh base rate:
     * **On-Peak** (Mon–Fri 3:00 p.m.–8:00 p.m. CPT, excl. 6 major holidays): **+4.800¢/kWh** (total base 15.618¢/kWh)
     * **Off-Peak** (all other hours): **-0.293¢/kWh** (total base 10.525¢/kWh)
     * **Super Off-Peak** (11:00 p.m.–5:00 a.m. daily): **-3.416¢/kWh** (total base 7.402¢/kWh)
     * *Restriction:* Cannot be combined with Pilot Community Solar Garden Subscription or Parallel Generation riders.
   * **Otter Tail Power:** **Section 9.04 — Residential Time of Day Service – Pilot** (Rate Code M110; verified directly in `mn_0904.pdf`, MPUC Docket E017/M-23-261, approved June 17, 2025, effective **July 1, 2025**). Capped at **300** single-metered residential customers:
     * Customer Charge: **$10.75/mo** + Facilities Charge: **$3.50/mo**
     * Summer (Jun–Sep): On-Peak **10.872¢**, Mid-Peak **6.591¢**, Off-Peak **3.408¢/kWh**
     * Winter (Oct–May): On-Peak **14.465¢**, Mid-Peak **7.093¢**, Off-Peak **4.541¢/kWh** (plus active 19.16% Interim Rate Rider & Section 13 riders).

2. **Electric Vehicle (EV) Off-Peak Charging Rates:**
   * **Xcel Energy:** Offers *EV Accelerate At Home* and separately metered EV Time-of-Day options; exact 2026 monthly fees & per-kWh rates are `UNCONFIRMED` (Salesforce `robots.txt` disallow).
   * **Minnesota Power:** **Residential Electric Vehicle Service** (Schedule 28; verified in `residential-electric-service.pdf`, eff. March 1, 2025). Separately metered EV charging: **$6.00/mo** Service Charge; **3.231¢/kWh Off-Peak** (all hours outside Mon–Fri 8:00 a.m.–10:00 p.m. CPT & holidays); **11.540¢/kWh On-Peak** (plus applicable riders).
   * **Otter Tail Power:** **Section 14.12 — Off-Peak Electric Vehicle Rider** (Rate Code M781, self-contained metering; verified in `mn_1412.pdf`): **$9.00/mo** Customer Charge + **$6.00/mo** Facilities Charge; Summer Off-Peak **1.032¢/kWh** (unauthorized/penalty 6.485¢/kWh); winter rate `UNCONFIRMED` (page 1 truncated right before winter column).

3. **Dual-Fuel, Thermal Storage & Load-Control (Interruptible) Rates:**
   * **Xcel Energy:** Offers **Saver's Switch** (central A/C and water-heater cycling bill credits during summer) and electric space-heating / dual-fuel tariffs; exact 2026 credit amounts are `UNCONFIRMED` (Salesforce `robots.txt` disallow).
   * **Minnesota Power** (verified in `residential-electric-service.pdf`, eff. March 1, 2025):
     * **Residential Dual Fuel Interruptible Service** (Schedule 21; requires separately metered electric primary heat + non-electric backup): **$6.00/mo** Small Service Charge (≤75 kW; $16.00 Large); **Dual Fuel Standard** (up to 300 hrs/yr interruption) **7.989¢/kWh**; **Dual Fuel Plus** (up to 1,000 hrs/yr interruption, up to 20 hrs/day) **5.584¢/kWh**. Air-source heat pump customers may elect Jun–Sep exemption at **10.818¢/kWh**.
     * **Residential Fixed Off-Peak Service** (Schedule 24; energized 10:00 p.m.–6:00 a.m. CPT daily for storage loads): **$6.00/mo** Small Service Charge ($16.00 Large); **5.584¢/kWh**.
   * **Otter Tail Power** (verified in `mn_1406.pdf`, Docket E017/GR-20-719, eff. July 1, 2022, plus 19.16% interim rider):
     * **Controlled Service – Deferred Load Rider (Section 14.06)** for electric water heating, thermal storage, heat pumps: **$11.00/mo** fixed/customer charge, **3.468¢/kWh** (short-duration cycling 3.603¢/kWh). Also offers Dual Fuel (Small/Large), Residential Demand Control (Section 9.02), and CoolSavings A/C Control (Section 14.08).

4. **Community Solar Gardens (CSG) & LMI-Accessible CSG (Minn. Stat. § 216B.1641):**
   * **Xcel Energy Territory (Mandatory Statewide Program — "Melissa Hortman Community Solar Garden Program"):** Enacted via Minn. Stat. § 216B.1641 (`https://www.revisor.mn.gov/statutes/cite/216B.1641`, subds. 2–15, applicable to gardens approved beginning Jan 1, 2024; short title added by `2026 c 44 s 1`). Administered by the **MN Dept. of Commerce** for Xcel Energy (the public utility subject to Minn. Stat. § 116C.779).
     * Annual capacity cap: **100 MW/yr** in 2024–2026; **80 MW/yr** in 2027–2030; **60 MW/yr** in 2031+.
     * **Bill Credit Rates (Subd. 8):** **100% of average residential retail rate** for LMI subscribers; **85%** for non-LMI residential subscribers; **80%** for master-metered affordable housing.
     * **Guaranteed Savings & Consumer Protections (Subds. 9–10):** Subscription cost **cannot exceed the bill credit** for any subscriber; for **LMI subscribers (≤150% AMI or low-income under § 216B.2402 subd. 16)**, subscription cost **cannot exceed 90% of the bill credit (guaranteed ≥10% net bill-credit savings)** with **$0 upfront/execution fees**, **no credit checks**, **no exit fees**, portability within Xcel's MN territory, and optional utility **consolidated billing**.
     * **Nonsubscriber Low-Income Protection (Subd. 11):** Utilities must exclude net CSG costs from the Fuel Clause Adjustment charged to non-subscribing customers who receive or are eligible for bill payment assistance.
   * **Minnesota Power:** Offers an optional utility **Pilot Rider for Community Solar Garden Subscription** (Rate Book Section V, Page 97.0; verified in `mp-ratebook.pdf`): Option 1 upfront **$2,132.15/kW** block or Option 2 monthly **$15.62/kW-month** for kWh bill credits offsetting standard usage.

5. **Budget Billing (Statutorily Mandated Statewide):**
   * Under **Minn. Stat. § 216B.098, subd. 2** (`https://www.revisor.mn.gov/statutes/cite/216B.098`), **every** public utility, electric cooperative, and municipal utility with **>3,000 customers** MUST offer residential customers a **budget billing plan** (e.g., Xcel Averaged Monthly Payment, Minnesota Power Budget Billing, Otter Tail Even Monthly Payment [EMP]).

6. **Voluntary Green Tariffs (Usually a Premium, Not a Discount — Flagged for Cost-Conscious Households):**
   * **Xcel Energy:** *Windsource* and *Renewable\*Connect* (exact 2026 ¢/kWh adders `UNCONFIRMED` due to Salesforce `robots.txt` disallow).
   * **Minnesota Power:** **Rider for Voluntary Renewable Energy ("Renewable Source")** (Rate Book Section V, Pages 73.0–73.1, Docket E015/M-26-75, effective **February 25, 2026**; verified in `mp-ratebook.pdf`): **$0.03900/kWh** surcharge on 25%–100% of nominated monthly kWh, offset by a credit for the class-specific monthly Fuel & Purchased Energy Charge.
   * **Otter Tail Power:** **Section 14.09 — TailWinds Program** (verified in `mn_1409.pdf`, eff. July 1, 2022): **$3.39 per 100 kWh contracted block** ($0.0339/kWh) in addition to standard tariff charges.

7. **Low-Income Affordability Discounts:** Xcel **PowerON**, Minnesota Power **CARE** & **On Track**, Otter Tail Power **Uplift Program** — detailed fully in Section 4.

---

## 3. Residential Delivery & Total Bill Structure, EIA Benchmarks & Machine-Readable Sources

### A. Residential Bill Structure by IOU (Verified Tariffs & Effective Dates)

#### 1. Minnesota Power (ALLETE, Inc.) — *Verified Directly from Official Rate Book PDF (`mp-ratebook.pdf`, Rev. 10 eff. Jan 1, 2026) & `residential-electric-service.pdf`*
* **Standard Residential Service — Schedules 20 (General) & 22 (Space Heating)** *(MPUC Docket E015/GR-23-155, Order Nov 25, 2024; Effective **March 1, 2025**)*:
  * **Fixed Monthly Service Charge:** **$9.00/month** (Seasonal Schedule 23, occupied ≤182 days/yr: **$15.00/month**).
  * **Volumetric Energy Charge (Flat, Non-Seasonal):** **10.818¢/kWh** for all kWh (Seasonal Schedule 23: **11.324¢/kWh**).
  * **Income-/Usage-Qualified Tier Discount:** **-4.329¢/kWh** on first **0–600 kWh/month** for eligible customers.
* **Major Bill Riders / Adjustments** *(verified in `facts-about-your-electric-bill.pdf` Rev. 07.22.26 & `mp-ratebook.pdf`)*:
  * **Fuel and Purchased Energy Charge** (Section V, Pages 50.0–50.3): Varies monthly; exact Dec 2026 ¢/kWh factor `UNCONFIRMED` (rate sheet sets formula; monthly factor posted separately).
  * **Capacity Revenue and Expense Adjustment** (Section V, Pages 111.0–111.2): Varies monthly based on MISO capacity revenues/expenses; exact Dec 2026 factor `UNCONFIRMED`.
  * **Low-Income Affordability Program Surcharge** (CARE Rider, Section V, Page 92.1): Applied to non-LIHEAP residential & C&I accounts (LIHEAP customers exempt); exact current dollar/kWh amount `UNCONFIRMED`.
  * **Minnesota Policy Adjustment** (combined billing line item combining Conservation Program Adjustment [CPA / ECO, Docket E015/M-25-48, eff. Dec 1, 2025], Transmission, Renewable Resources, and Solar Energy Adjustments): Exact Dec 2026 combined ¢/kWh `UNCONFIRMED`.
  * **Municipal Franchise Fee Riders:** City-specific (e.g., Duluth, Hermantown, Little Falls, Grand Rapids, Park Rapids, etc., listed in Rate Book TOC).
* **Pending Rate Case Alert (2026/2027):** Minnesota Power filed general rate case **MPUC Docket No. E015/GR-26-199** on Nov 2, 2026 (requesting $134.4M / ~17.8%); per secondary news reports, MPUC approved a **15% interim rate increase effective January 2027** (`UNCONFIRMED` in primary PUC order due to `mn.gov` CAPTCHA / `edockets` 403).

#### 2. Otter Tail Power Company — *Verified Directly from Official Individual Tariff PDFs (`otpco.com/media/otpco-pricing/...`)*
* **Standard Residential Service — Section 9.01, Rate Code M101** *(MPUC Docket E017/M-23-125, approved Sept 25, 2023; Effective **October 1, 2023**)*:
  * **Fixed Monthly Customer Charge:** **$10.75/month** (Facilities Charge: **$0.00/mo**; Seasonal residences pay an additional **$43.00/season** one-time fixed charge).
  * **Seasonal Volumetric Energy Charge (Base):**
    * **Summer (June 1 – September 30):** **8.194¢/kWh**
    * **Winter (October 1 – May 31):** **6.111¢/kWh**
* **Active Interim Rate Rider — Section 13.12, Rate Code MINTM** *(MPUC Docket E017/GR-25-359, approved Dec 23, 2025; Effective **January 1, 2026**)*:
  * **+19.16%** applied to the sum of base Customer Charge, Energy Charge, Demand Charge, Fixed Charge, Facilities Charge, and Minimum Charge (subject to refund with interest upon final order expected in 2027).
  * *Effective 2026 Base + Interim Residential Rates:* **$12.81/mo** fixed (`$10.75 × 1.1916`); **9.764¢/kWh Summer** (`8.194 × 1.1916`); **7.282¢/kWh Winter** (`6.111 × 1.1916`).
* **Major Mandatory Riders (All Directly Verified from Dec 2026 Tariff PDFs & HTML):**
  * **Energy Adjustment Factor (EAF)** *(Docket E017/AA-26-65 / AA-24-65 / AA-25-65; verified on `energy-adjustment-and-riders-mn/`)*: Varies monthly — **December 1, 2026: $0.03553/kWh** (Nov 2026: $0.02948/kWh; Oct 2026: $0.02275/kWh; Sept 2026: $0.02855/kWh).
  * **Resource Adjustment Line Item (Bundle of Section 13 Riders for Residential M101):**
    * **Energy Conservation & Optimization (ECO/CIP) Rider (13.02, MCPRS)** *(Docket E017/M-25-49, approved Nov 20, 2025)*: **$0.00578/kWh**
    * **Renewable Resource Cost Recovery (13.04, MRRA)**: **($0.00022)/kWh** *(credit)*
    * **Transmission Cost Recovery (13.05, MTCRO)**: **$0.00152/kWh**
    * **Uplift Program Rider Surcharge (13.07, MUPRS)** *(Docket E017/M-25-434, eff. Sept 1, 2026)*: **$0.55/month** *(LIHEAP customers exempt)*
    * **Environmental Cost Recovery (13.08, MECR)**: **0.0%**
    * **EITE Surcharge (13.09)** *(Docket E017/M-25-201, eff. Dec 1, 2025)*: **$0.00038/kWh**
    * **Revenue Decoupling Mechanism (13.10, Basket #1)** *(Docket E017/M-25-55, eff. Oct 1, 2025)*: **$0.00158/kWh**
    * **Electric Utility Infrastructure Cost (EUIC) Rider (13.11, MEURS)** *(Docket E017/M-25-199, eff. Feb 1, 2026)*: **$1.03/month**
  * *Implied Dec 2026 Total Pre-Tax Variable Rate (Winter M101 + Interim + EAF + Resource Adj):* `7.282¢ + 3.553¢ + 0.578¢ - 0.022¢ + 0.152¢ + 0.038¢ + 0.158¢` ≈ **11.739¢/kWh**, plus **$14.39/month** fixed (`$12.81 + $1.03 + $0.55`).

#### 3. Xcel Energy (Northern States Power Co. – Minnesota) — *Primary Tariff PDFs Disallowed by Salesforce `robots.txt`*
* **Tariff Index Observed (`www.xcelenergy.com/company/rates_and_regulations/rates/rate_books`, HTTP 200):** Confirms Xcel publishes a full *Minnesota Electric Rate Book (MPUC No. 2)* (Sections 1–11, with Section 5 Rate Schedules in Parts 1–4) plus monthly *Summary of Electric Rates* PDFs updated as recently as **`Summary of Electric Rates as of 10-19-26 (PDF)`**.
* **Access Restriction:** All current MN Electric Rate Book and Summary PDFs redirect to **`xcelnew.my.salesforce.com/sfc/p/...`**, whose `robots.txt` explicitly specifies `User-agent: * / Disallow: /`. Per research rules, these files were NOT fetched.
* **Verified/Unconfirmed Rate Components:**
  * Rate structure is Standard Residential Service (**Rate Code A01**) with a fixed monthly Basic Service Charge, seasonal volumetric Energy Charges (Summer June–Sept vs. Winter Oct–May), Fuel Clause Adjustment (FCA), Conservation Improvement Program (CIP/ECO), Transmission Cost Recovery (TCR), Renewable Energy Standard (RES) / Renewable Development Fund (RDF), and city franchise fees — **exact 2026 dollar and ¢/kWh figures are `UNCONFIRMED`** from a directly fetched primary tariff PDF.
  * **Active Rate Case Context:** **MPUC Docket No. E002/GR-24-320** (filed late 2024; interim rates effective Jan 1, 2025; Xcel filed a *Customer Rate Stability Plan* in Oct 2026 seeking flat base rates through 2028) — exact interim/final percentage figures marked `UNCONFIRMED` pending primary PUC order access.

---

### B. State & Local Taxes and Franchise Fees (Verified Directly in Statutes & Rules)

* **State Sales Tax Rate:** **6.875%** combined state sales tax on retail electricity sales — **6.5%** general sales tax (**Minn. Stat. § 297A.62, subd. 1**) plus **0.375%** constitutionally dedicated Legacy Amendment sales tax (**Minn. Stat. § 297A.62, subd. 1a**, expiring July 1, 2034) (`https://www.revisor.mn.gov/statutes/cite/297A.62`). Electricity is defined as a taxable sale under Minn. Stat. § 297A.61, subd. 3(e) and **Minn. R. 8130.1100, subp. 1** (`https://www.revisor.mn.gov/rules/8130.1100/`).
* **Local Sales & Transit Taxes:** Applicable city/county local sales taxes and Metro Area transit/housing sales taxes apply in addition to the 6.875% state rate whenever residential electricity is taxable (exact municipal rate table varies by city/county).
* **November–April Residential Primary Heating Exemption (CRITICAL MN BILL RULE):**
  * Under **Minn. Stat. § 297A.67, subd. 15(3)** (`https://www.revisor.mn.gov/statutes/cite/297A.67`) and **Minn. R. 8130.1100, subp. 2**: Electricity sold for residential use to metered residential customers who use **electricity as their primary source of residential heat** (the source heating the largest square footage of floor space) is **100% EXEMPT from state and local sales tax** during the six-month heating season: **billing months of November, December, January, February, March, and April**.
  * Customers using natural gas as primary heat receive the same Nov–Apr exemption on their natural gas bill, **not** on their electricity bill (meaning gas-heated homes pay 6.875%+ sales tax on electricity year-round!).
* **Municipal Franchise Fees & Taxable Base:**
  * Minnesota cities negotiate local franchise agreements with utilities and impose municipal franchise fees (flat monthly amounts or % of gross revenue) passed through as a line item on utility bills (e.g., documented across city-specific Franchise Fee Riders in Minnesota Power's Rate Book TOC).
  * Under **Minn. R. 8130.1100, subp. 4** (`https://www.revisor.mn.gov/rules/8130.1100/`), the taxable sales price of electricity explicitly **includes**: (A) demand charge, (B) fixed or basic monthly charge, **(C) franchise fee**, (D) fuel clause adjustment, (E) minimum charge, (F) reconnection fee, (G) service charge, (H) service connection charge, (I) standby fee, and (J) surcharge. Thus, **municipal franchise fees are themselves subject to sales tax** whenever the electric bill is taxable (and exempt during Nov–Apr if the electric meter qualifies for the primary-heat exemption).

---

### C. EIA Residential Benchmarks (Verified Primary EIA Data)

| Metric | Period | Minnesota (MN) | U.S. Avg / Context | Primary Source |
| :--- | :--- | :---: | :---: | :--- |
| **Average Residential Price (YTD)** | **2026 YTD (Jan–Oct 2026)** | **16.48¢/kWh** | 18.22¢/kWh U.S. avg (MN 2025 YTD: 15.94¢/kWh) | EIA EPM Table 5.6.B (`eia.gov`) & EIA API v2 (`api.eia.gov/v2`) |
| **Average Monthly Usage (YTD)** | **2026 YTD (Jan–Oct 2026)** | **743.6 kWh/mo** | Avg monthly bill: **$122.53/mo** (2,640,217 avg cust.) | EIA API v2 (`electricity/retail-sales`, verified directly) |
| **Latest Single-Month Price** | **October 2026** | **15.80¢/kWh** | Sept 2026: 17.37¢/kWh; July 2026 peak: 17.45¢/kWh | EIA API v2 (`electricity/retail-sales`, verified directly) |
| **Annual Residential (2025)** | **2025 Full Year** | **15.83¢/kWh** | **743.5 kWh/mo** \| **$117.67/mo** \| 2,605,558 cust. | EIA API v2 (`electricity/retail-sales`, verified directly) |
| **Annual Residential (2024)** | **2024 Full Year** | **15.45¢/kWh** | **712.30 kWh/mo** \| **$110.06/mo** \| 2,581,180 cust. | EIA Table 5a (`table_5a.xlsx`) & EIA API v2 |

---

### D. Machine-Readable Sources, `robots.txt` & PDF Quality Audit

| Source / Domain | `robots.txt` Status | HTTP / WAF Status | Machine-Readability & Automation Viability |
| :--- | :--- | :--- | :--- |
| **EIA API v2** (`api.eia.gov/v2/electricity/retail-sales/data/`) | Official open API | **HTTP 200** (works with free API key / `DEMO_KEY`) | **EXCELLENT** — Clean JSON monthly & annual MN price, sales, revenue, customers through Oct 2026. Note: `www.eia.gov/robots.txt` returns **HTTP 403** (Akamai Edgesuite WAF) to curl; always use `api.eia.gov/v2` instead. |
| **Otter Tail Power** (`www.otpco.com`) | **HTTP 200**, no `Disallow` (includes `sitemap.xml`) | **HTTP 200** direct PDFs & HTML tables | **EXCELLENT** — Individual tariff PDFs (`mn_0901.pdf`, `mn_1302.pdf`–`mn_1312.pdf`, etc.) extract cleanly via `pdftotext - -`; monthly Energy Adjustment Factors are clean server-rendered HTML. |
| **Minnesota Power** (`www.mnpower.com` + `minnesotapower.blob.core.windows.net`) | **HTTP 200**, tariff & rate paths allowed (`blob.core.windows.net/robots.txt` returns HTTP 400 Azure default) | **HTTP 200** (302 redirect from `/CustomerService/RateBook` → `mp-ratebook.pdf`, 2.72 MB) | **EXCELLENT** — Both the complete 482K-char Rate Book (`mp-ratebook.pdf`) and residential rate summary (`residential-electric-service.pdf`) extract cleanly via `pdftotext - -`. |
| **Xcel Energy** (`www.xcelenergy.com`, `mn.my.xcelenergy.com`, `xcelnew.my.salesforce.com`) | `www.xcelenergy.com/robots.txt` HTTP 404; `mn.my.xcelenergy.com/robots.txt` HTTP 200 (allows `/customersupport/s`); **`xcelnew.my.salesforce.com/robots.txt` HTTP 200 → `User-agent: * / Disallow: /`!** | Rate book index page is HTTP 200, **but all current MN tariff PDFs are hosted on `xcelnew.my.salesforce.com`**; consumer rate pages on `www.xcelenergy.com` / `mn.my.xcelenergy.com` are Salesforce Experience Cloud SPAs (empty JS shell) | **BLOCKED / HARD** — Largest MN utility (~50%+ of state load) disallows non-Googlebot crawling of its Salesforce-hosted tariff PDFs and serves JS-only consumer rate pages. Requires manual periodic review or OpenEI URDB / regulatory docket fallback. |
| **MN Revisor of Statutes** (`www.revisor.mn.gov`) | **HTTP 200**, statutes & rules allowed | **HTTP 200** clean HTML | **EXCELLENT** — Direct, fast, authoritative statutory and administrative rule text. |
| **MN Dept. of Revenue** (`www.revenue.state.mn.us`) | **HTTP 200**, content allowed | **HTTP 200** HTML (`sitemap.xml` available) | **GOOD** — Open HTML tax guidance (combine with `revisor.mn.gov/rules/8130.1100/`). |
| **MN PUC & Dept. of Commerce** (`mn.gov/puc`, `mn.gov/commerce`) | **HTTP 200** (legacy `Visit-time: 0000-1200`, `Request-rate: 10`) | **Radware Bot Manager CAPTCHA** on automated HTTP fetches | **BLOCKED** — Automated scraping triggers CAPTCHA; do not bypass. |
| **MN PUC eDockets** (`www.edockets.state.mn.us`) | **HTTP 403 Forbidden** | **HTTP 403 Forbidden** (WAF) | **BLOCKED** — Cannot automate directly; manual browser lookup only. |
| **OpenEI URDB** (`api.openei.org/utility_rates`, `apps.openei.org`) | `apps.openei.org/robots.txt` HTTP 200 (disallows bulk `usurdb.csv`, allows API/web) | `DEMO_KEY` returned **HTTP 429 (`OVER_RATE_LIMIT`)** during test | **GOOD (with free registered NREL API key)** — Viable structured fallback for Xcel Energy & large MN co-ops/municipals, though tariff lag must be checked against effective dates. |

---

## 4. Discounts and Bill Help Programs

*(Note on Supplier Contract Combinability: Because Minnesota has **no retail electric choice**, "combinable with a competitive supplier contract" is **N/A** across all programs below; where utility-level program stacking rules exist, they are explicitly noted.)*

### 1. Xcel Energy — PowerON (Low-Income Affordability & Senior/Disabled Discount)
* **Statutory Basis:** **Minn. Stat. § 216B.16, subd. 14** (`https://www.revisor.mn.gov/statutes/cite/216B.16`) mandates that any public utility with >200,000 residential electric customers (Xcel Energy) fund an affordability program at a base annual level of **$8,000,000** (escalated by each subsequent approved residential rate increase percentage) AND provide a **$15/billing-period discount** for low-income customers who are **age 62+ or disabled**.
* **Eligibility:** Xcel Energy MN residential electric customers qualified for MN EAP / LIHEAP (≤50% State Median Income [SMI]); automatic/streamlined enrollment pathways evaluated/approved by MN PUC (exact 2026 enrollment rules `UNCONFIRMED` in primary Xcel tariff PDF due to Salesforce disallow).
* **Savings / Cap / Arrearage Forgiveness:** Statutory **$15/month minimum discount** for eligible low-income seniors (62+) and disabled customers (`verified` in § 216B.16, subd. 14). Income-based electric bill cap (historically ~3% of household income) and monthly arrearage forgiveness credits exist under PowerON — **exact 2026 % bill cap, maximum annual credit, and arrearage forgiveness match formula are `UNCONFIRMED`** (Xcel tariff PDF disallowed by `robots.txt`).
* **Combinable with Supplier Contract:** N/A (no retail choice). Combinable with EAP/LIHEAP grants and LMI Community Solar.
* **Official URL to Apply:** `https://mn.my.xcelenergy.com/s/billing-payment/energy-assistance` (or Energy CENTS Coalition / local EAP provider; call Xcel at 1-800-895-4999).

### 2. Minnesota Power — CARE (Customer Affordability of Residential Electricity) & On Track Arrearage Forgiveness
* **Primary Source:** Directly verified in `mp-ratebook.pdf` (Section V, Pages 92.0–92.3, Rev. 13, Docket E015/M-11-409 & E,G-999/CI-25-281, eff. **Aug 1, 2025 & Oct 1, 2026**; Pages 115.0–115.2, Original, eff. **July 1, 2026**) and `residential-electric-service.pdf` (eff. March 1, 2025).
* **Eligibility:**
  * **CARE:** Rate Code 20 (General) or 22 (Space Heating) residential customers determined income-eligible for **LIHEAP (≤50% SMI)** by a designated local agency (Oct 1–Sept 30 program year; actual receipt of LIHEAP funds is NOT required). An initial 1-year **low-income self-declaration** exception is available.
  * **On Track Arrearage Forgiveness (new eff. July 1, 2026):** Rate Code 20 or 22 customers with a past-due balance (program year July 1–June 30; rolling auto-enrollment may apply for arrears ≤$400 subject to funding). Cannot participate while on a Cold Weather Rule payment plan.
* **Savings Amount / Bill Cap:**
  * **CARE Flat Discount:** **$20/month** flat bill discount for eligible **Seniors (62+), Disabled, and/or Legacy CARE** customers (plus LIHEAP-qualified customers are exempt from the CARE surcharge).
  * **CARE Affordability Discount:** For eligible customers spending **>3% of annual household income** on electricity (including under-62 non-disabled and medically certified customers), a monthly percentage bill discount designed to keep annual electric energy burden within **~3% of household income** on average.
  * **Usage-Qualified Tariff Tier Discount** (Schedules 20/22): **4.329¢/kWh discount on first 0–600 kWh/month** (up to **$25.97/month**) for eligible income- and usage-qualified customers.
  * **On Track Program:** **$20/month flat discount** (where current bill ≥$20; **not stackable** with CARE's $20 flat discount, though CARE recipients may enroll in On Track's arrearage forgiveness portion) + past-due balance forgiveness (`exact % or $/mo forgiveness schedule on Page 115.2 UNCONFIRMED`).
* **Combinable with Supplier Contract:** N/A (no retail choice).
* **Official URL to Apply:** `https://www.mnpower.com/ProgramsRebates/RateDiscountForm` (or call 1-800-228-4966).

### 3. Otter Tail Power — Uplift Program (Section 13.07)
* **Primary Source:** Directly verified in `mn_1307.pdf` (MPUC Docket E017/GR-25-359, eff. **January 1, 2026**; surcharge Rev. 6 Docket E017/M-25-434, eff. **September 1, 2026**).
* **Eligibility:** Minnesota residential primary-residence customers approved for **LIHEAP (≤50% SMI)** for the current federal fiscal year. Annual retention review every September (auto-reenrolled if LIHEAP-approved; funding-limited, first-come first-served; removed after 2 consecutive missed payments). LIHEAP customers are also **exempt from the $0.55/mo Uplift surcharge**.
* **Savings Amount (Fixed Monthly Bill Credits — capped at current monthly bill):**
  * **Tier 1 (≥12,000 kWh/yr):** **$60.00/mo** (Jan 1 – Apr 30, 2026) → **$40.00/mo** (May 1, 2026 and thereafter)
  * **Tier 2 (>7,500 and <12,000 kWh/yr; also default for <12 mo history):** **$37.50/mo** (Jan 1 – Apr 30, 2026) → **$25.00/mo** (May 1, 2026 and thereafter)
  * **Tier 3 (≤7,500 kWh/yr):** **$22.50/mo** (Jan 1 – Apr 30, 2026) → **$15.00/mo** (May 1, 2026 and thereafter)
* **Combinable with Supplier Contract:** N/A (no retail choice). Combinable with EAP/LIHEAP.
* **Official URL to Apply:** `https://www.otpco.com/billing-and-payment/payment-assistance/` (online form: `https://app.smartsheet.com/b/form/eed59f866fa745508959e705c0150eff`; PDF application: `https://www.otpco.com/media/otpco-pdfs/payment-assistance/uplift-application.pdf`).

### 4. LIHEAP — Minnesota Energy Assistance Program (EAP) & Weatherization Assistance Program (WAP)
* **Administering Agency:** Minnesota Department of Commerce (via local Community Action Agencies).
* **Eligibility:** **≤50% of Minnesota State Median Income (SMI)** (for very large households of 19–20 members, reverts to 110% FPL). *(FFY27 [Oct 1, 2026 – Sept 30, 2027] income thresholds from search summary of MN Commerce: 1-person $38,464/yr, 2-person $50,299/yr, 3-person $62,134/yr, 4-person $73,969/yr — marked `UNCONFIRMED` directly due to Radware CAPTCHA on `mn.gov/commerce`.)*
* **Savings Amount:** Primary heating grants (historically $200–$1,400/yr; exact FFY27 min/max grant & crisis maximums `UNCONFIRMED` due to `mn.gov` CAPTCHA) + Crisis Assistance for shutoff prevention + Furnace Repair/Replacement + joint application for free **Weatherization Assistance Program (WAP)** home upgrades.
* **Combinable with Supplier Contract:** N/A (no retail choice). **Directly unlocks** Xcel PowerON, Minnesota Power CARE, Otter Tail Uplift, and Cold Weather Rule income verification!
* **Official URL to Apply:** `https://mn.gov/commerce/energy/consumer-assistance/energy-assistance-program/` (or call 1-800-657-3710).

### 5. LMI-Accessible Community Solar Gardens ("Melissa Hortman Community Solar Garden Program")
* **Primary Source:** Directly verified in **Minn. Stat. § 216B.1641, subds. 2–15** (`https://www.revisor.mn.gov/statutes/cite/216B.1641`).
* **Eligibility:** Xcel Energy Minnesota retail residential customers who are **LMI subscribers** — defined as low-income households under Minn. Stat. § 216B.2402, subd. 16 OR households earning **≤150% of Area Median Income (AMI)**. (At least 30% of each new garden's capacity must be reserved for LMI subscribers, and ≥55% for LMI + public interest + affordable housing.)
* **Savings Amount:** Bill credit equals **100% of average residential retail rate**; subscription fee **cannot exceed 90% of the bill credit**, guaranteeing **at least 10% net savings** on subscribed electricity with **$0 upfront/execution fees**, no credit check, and no exit fee.
* **Combinable with Supplier Contract:** N/A (no retail choice). Combinable with EAP/LIHEAP and utility low-income discounts (and non-subscribing assistance customers are protected from CSG costs in the fuel adjustment clause under Subd. 11).
* **Official URL to Apply / Find Subscriptions:** `https://mn.gov/commerce/energy/solar-wind/community-solar-gardens/` (Commerce program directory; subscribers enroll via approved Subscriber Organizations).

### 6. Cold Weather Rule (Winter Shutoff Protection — Oct 1 to Apr 30)
* **Primary Source:** Directly verified in **Minn. Stat. § 216B.096** (IOUs & electing co-ops) and **Minn. Stat. § 216B.097** (municipal utilities & electric cooperatives) (`https://www.revisor.mn.gov/statutes/cite/216B.096`, `https://www.revisor.mn.gov/statutes/cite/216B.097`).
* **Eligibility:** Residential customers whose disconnection affects their **primary heat source** (explicitly including **electricity needed to run a gas furnace** under § 216B.096, subd. 2(k)) during **October 1 – April 30**, with household income **≤50% SMI** (automatically met if receiving EAP/LIHEAP or qualifying public assistance), who enter into and maintain a payment agreement.
* **Protection / Cap:** Utility **must not disconnect and must reconnect** heating service (including prohibiting service/load limiters). For **IOUs (§ 216B.096, subd. 5)**, the utility **may not require a customer at or below 50% SMI to pay more than 10% of household income** toward current and past utility heating bills. Municipal utilities and co-ops (§ 216B.097) must offer a reasonable payment agreement considering household financial resources (no fixed 10% statutory cap for munis/co-ops). Note: This is a **payment plan / shutoff protection**, not bill forgiveness.
* **Combinable with Supplier Contract:** N/A (no retail choice).
* **Official URL / Contact:** Contact your utility directly, or MN PUC Consumer Affairs Office at `https://mn.gov/puc/consumers/shut-off-protection/` (1-800-657-3782).

### 7. Medically Necessary Equipment / Life-Support Protection
* **Primary Source:** Directly verified in **Minn. Stat. § 216B.098, subd. 5** (`https://www.revisor.mn.gov/statutes/cite/216B.098`).
* **Eligibility:** **All** Minnesota residential electric customers (IOUs, cooperatives, and municipal utilities) where a **medical emergency exists** or **electricity-powered life-sustaining medical equipment** is in use. No income limit. Requires certification from a licensed MD, PA, APRN, or RN (verifying MD diagnosis/prescription) — initial notice may be by phone with written certification within **5 business days**.
* **Protection / Savings:** Utility **must reconnect or continue service** for up to **6 months** (extendable up to **12 months** at utility discretion, and renewable). Customer in arrears must enter a payment agreement considering financial circumstances (utilities may optionally forgive arrears). *(Note: Minnesota Power's CARE tariff explicitly extends eligibility for its ~3% income-burden Affordability Discount to LIHEAP-eligible customers with certified medical circumstances.)*
* **Combinable with Supplier Contract:** N/A (no retail choice).
* **Official URL / Contact:** Request medical certification form from your utility (or MN PUC Consumer Affairs: `https://mn.gov/puc/consumers/shut-off-protection/`).

### 8. Military Service Personnel Disconnection Protection & Payment Cap
* **Primary Source:** Directly verified in **Minn. Stat. § 325E.028** (`https://www.revisor.mn.gov/statutes/cite/325E.028`).
* **Eligibility:** Residential customers of **any** MN public utility, electric cooperative, or municipal utility where a household member has been issued orders into **active duty, deployment, or permanent change of duty station (PCS)**. Applies during the period of active duty/deployment/PCS.
* **Protection / Cap:** Utility **must not disconnect** (including service/load limiters) if:
  * Household income (measured *after* the date of orders) is **below 100% SMI** or customer receives energy assistance → payment agreement capped at **10% of gross monthly household income**; OR
  * Household income is **above 100% SMI** → reasonable payment schedule considering household financial resources.
* **Combinable with Supplier Contract:** N/A (no retail choice).
* **Official URL / Contact:** Request the utility's military protection form directly from your utility (annual notice mandated by § 325E.028, subd. 2).

### 9. Senior (62+) & Disability Discounts
* **Verified Statutory & Tariff Discounts:**
  * **Xcel Energy:** Mandatory minimum **$15/billing-period discount** for low-income customers **age 62+ or disabled** under **Minn. Stat. § 216B.16, subd. 14** (within PowerON).
  * **Minnesota Power:** **$20/month flat discount** under **CARE** for LIHEAP-eligible (or self-declared) customers **age 62+ or disabled** (verified in `mp-ratebook.pdf`, Page 92.0).
  * **Otter Tail Power:** No separate senior/disabled add-on beyond LIHEAP-based **Uplift** ($15–$60/mo tiered credits).
  * *(No universal non-income-tested statewide senior/disabled electric discount exists in MN.)*

### 10. Statewide Budget Billing & Residential Heating Tax Exemption
* **Budget Billing:** Mandatory for all IOUs, co-ops, and munis >3,000 customers (**Minn. Stat. § 216B.098, subd. 2**); smooths seasonal winter/summer bill spikes (no net annual discount).
* **Nov–Apr Sales Tax Exemption for Electric-Heat Homes:** Saves **6.875% + local sales taxes** automatically on all electricity metered through the primary electric heating meter from **November through April** (**Minn. Stat. § 297A.67, subd. 15(3)**) — households switching to cold-climate heat pumps as primary heat should confirm their utility account is flagged as electric primary heat!

---

## 5. Primary Source List (Verified URLs)

### Minnesota Statutes & Administrative Rules (`revisor.mn.gov` — HTTP 200)
* Exclusive Assigned Service Areas: `https://www.revisor.mn.gov/statutes/cite/216B.37`
* Service Area Definitions & Maps: `https://www.revisor.mn.gov/statutes/cite/216B.38`, `https://www.revisor.mn.gov/statutes/cite/216B.39`
* Exclusive Service Right: `https://www.revisor.mn.gov/statutes/cite/216B.40`
* Low-Income Electric Rate Discount & Affordability Programs: `https://www.revisor.mn.gov/statutes/cite/216B.16` (Subds. 14–15)
* Community Solar Gardens (Melissa Hortman CSG Program): `https://www.revisor.mn.gov/statutes/cite/216B.1641`
* Cold Weather Rule (Public Utilities): `https://www.revisor.mn.gov/statutes/cite/216B.096`
* Cold Weather Rule (Municipal & Cooperative Utilities): `https://www.revisor.mn.gov/statutes/cite/216B.097`
* Residential Customer Protections (Budget Billing, Payment Agreements, Medically Necessary Equipment): `https://www.revisor.mn.gov/statutes/cite/216B.098`
* Military Service Personnel Utility Protections: `https://www.revisor.mn.gov/statutes/cite/325E.028`
* State Sales Tax Rate (6.5% + 0.375% = 6.875%): `https://www.revisor.mn.gov/statutes/cite/297A.62`
* Residential Heating Fuels Exemption (Nov–Apr): `https://www.revisor.mn.gov/statutes/cite/297A.67` (Subd. 15)
* Sales Tax on Utilities & Franchise Fees: `https://www.revisor.mn.gov/rules/8130.1100/`

### U.S. Energy Information Administration (EIA)
* EIA API v2 Retail Sales (`MN`, `RES`, 2024–2026): `https://api.eia.gov/v2/electricity/retail-sales/data/`
* EIA EPM Table 5.6.B (YTD through Oct 2026): `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
* EIA Table 5a (2024 Annual Residential): `https://www.eia.gov/electricity/sales_revenue_price/xls/table_5a.xlsx`

### Minnesota Power (ALLETE) — Directly Verified PDFs & Pages (`mnpower.com` — HTTP 200)
* Complete Official Electric Rate Book (Vol. I, 2.72 MB PDF): `https://www.mnpower.com/CustomerService/RateBook` → `https://minnesotapower.blob.core.windows.net/content/Content/Documents/CustomerService/mp-ratebook.pdf`
* Residential Electric Service Rates Booklet (eff. March 1, 2025): `https://minnesotapower.blob.core.windows.net/content/Content/Documents/CustomerService/residential-electric-service.pdf`
* Bill Structure Guide (`Rev. 07.22.26`): `https://minnesotapower.blob.core.windows.net/content/Content/Documents/CustomerService/facts-about-your-electric-bill.pdf`
* Residential Rates & CARE Portal: `https://www.mnpower.com/ResidentialRates`, `https://www.mnpower.com/ProgramsRebates/RateDiscountForm`

### Otter Tail Power Company — Directly Verified Tariff PDFs & Pages (`otpco.com` — HTTP 200)
* MN Rates, Rules & Regulations Index: `https://www.otpco.com/pricing/minnesota-pricing/rates-rules-and-regulations-mn/`
* MN Energy Adjustment & Riders (2026 Monthly EAF): `https://www.otpco.com/pricing/minnesota-pricing/energy-adjustment-and-riders-mn/`
* Section 9.01 Residential Service (M101): `https://www.otpco.com/media/otpco-pricing/00d20c94-7565-4536-8d30-bcae4e518352/mn_0901.pdf`
* Section 9.04 Residential TOD Pilot (M110): `https://www.otpco.com/media/otpco-pricing/f214c801-29b7-48a3-b5b1-1f2512816ff4/mn_0904.pdf`
* Section 13.02 ECO (CIP) Rider: `https://www.otpco.com/media/otpco-pricing/49488e34-62f9-4e51-b4a8-f11c559c5fcc/mn_1302.pdf`
* Section 13.04 Renewable Resource Cost Recovery: `https://www.otpco.com/media/otpco-pricing/eeec3923-34d7-4c9e-936f-4cefccc73001/mn_1304.pdf`
* Section 13.05 Transmission Cost Recovery: `https://www.otpco.com/media/otpco-pricing/8d367ab8-a80f-4875-bb49-d5f1f28ee672/mn_1305.pdf`
* Section 13.07 Uplift Program Rider (eff. Jan 1 & Sept 1, 2026): `https://www.otpco.com/media/otpco-pricing/eb95a45b-cba3-408e-b40f-6dc78b0a2fe6/mn_1307.pdf`
* Section 13.08 Environmental Cost Recovery: `https://www.otpco.com/media/otpco-pricing/71a58863-22ae-4495-ab23-cd9a963db40f/mn_1308.pdf`
* Section 13.09 EITE Surcharge: `https://www.otpco.com/media/otpco-pricing/8856216a-139e-4f72-8027-9bd3f245b17f/mn_1309.pdf`
* Section 13.10 Revenue Decoupling Mechanism: `https://www.otpco.com/media/qxch3awv/mn_1310.pdf`
* Section 13.11 EUIC Rider (eff. Feb 1, 2026): `https://www.otpco.com/media/otpco-pricing/f07b1a81-c22f-4c89-b731-8b2c0bc97327/mn_1311.pdf`
* Section 13.12 Interim Rate Rider (+19.16%, eff. Jan 1, 2026): `https://www.otpco.com/media/otpco-pricing/2e54ae69-ca1f-439a-a990-8f5c5b808d14/mn_1312.pdf`
* Section 14.06 Controlled Service Deferred Load: `https://www.otpco.com/media/otpco-pricing/cfb3020b-cdf4-4eee-ba1c-35bb59e76355/mn_1406.pdf`
* Section 14.09 TailWinds Green Tariff: `https://www.otpco.com/media/otpco-pricing/4f72b2e0-5d59-40f6-8481-6cf4d12e575e/mn_1409.pdf`
* Section 14.12 Off-Peak EV Rider: `https://www.otpco.com/media/otpco-rebates/12c6978b-dfe8-49e4-a362-9bdd2e1ca5ba/mn_1412.pdf`
* Payment Assistance & Uplift Application: `https://www.otpco.com/billing-and-payment/payment-assistance/`, `https://www.otpco.com/media/otpco-pdfs/payment-assistance/uplift-application.pdf`

### Xcel Energy & State Agency Portals (Indexed / Official Application URLs; Content Restricted by `robots.txt` / WAF)
* Xcel Energy Rate Books Index (HTTP 200; PDF links point to disallowed `xcelnew.my.salesforce.com`): `https://www.xcelenergy.com/company/rates_and_regulations/rates/rate_books`
* Xcel Energy MN Energy Assistance Portal (SPA): `https://mn.my.xcelenergy.com/s/billing-payment/energy-assistance`
* MN Dept. of Commerce Energy Assistance Program (CAPTCHA on curl): `https://mn.gov/commerce/energy/consumer-assistance/energy-assistance-program/`
* MN Dept. of Commerce Community Solar Gardens (CAPTCHA on curl): `https://mn.gov/commerce/energy/solar-wind/community-solar-gardens/`
* MN PUC Shut-Off Protection / Consumer Affairs (CAPTCHA on curl): `https://mn.gov/puc/consumers/shut-off-protection/`
* MN Dept. of Revenue Utilities Exemption Guide: `https://www.revenue.state.mn.us/guide/utilities-exemption`

---

## 6. UNCONFIRMED List

Every item below could **not** be directly verified from a permitted primary source due to `robots.txt` disallowances (`xcelnew.my.salesforce.com`), WAF/CAPTCHA blocks (`mn.gov/puc`, `mn.gov/commerce`, `www.edockets.state.mn.us`, `mrea.org`), JS-only Salesforce Experience Cloud SPAs (`mn.my.xcelenergy.com`), or OpenEI `DEMO_KEY` rate limits:

1. **Xcel Energy (NSP-MN) Exact 2026 Residential Tariff Rates & Riders:** Exact current Basic Service Charge ($/mo), Summer & Winter Energy Charges (¢/kWh) for Rate Code A01, Time-of-Day (A02/A04) pricing/hours, EV Accelerate At Home fees/rates, Saver's Switch summer bill credit, Windsource & Renewable\*Connect ¢/kWh premiums, current FCA/CIP/TCR/RES/RDF riders, and exact interim/final rate % under Docket E002/GR-24-320. *(Blocked by `xcelnew.my.salesforce.com/robots.txt` `Disallow: /` and `edockets.state.mn.us` HTTP 403.)*
2. **Xcel Energy PowerON Exact 2026 Parameters:** Exact current income-burden cap % (historically ~3%), annual maximum affordability credit, monthly arrearage forgiveness credit/match structure, and automatic enrollment rules beyond the statutory $15/mo senior/disabled discount in Minn. Stat. § 216B.16, subd. 14. *(Blocked by Salesforce `robots.txt` & SPA.)*
3. **Minnesota Power Monthly Variable Rider Factors & Pending 2027 Interim Rate:** Exact Dec 2026 ¢/kWh factors for the Fuel & Purchased Energy Charge, Capacity Revenue & Expense Adjustment, Minnesota Policy Adjustment (CPA/Transmission/Renewable/Solar combined), CARE non-LIHEAP surcharge amount, On Track Page 115.2 exact arrearage forgiveness match/schedule, and primary PUC order confirmation of the 15% interim rate increase in Docket E015/GR-26-199 effective Jan 2027.
4. **Otter Tail Power Off-Peak EV Winter Rate:** Exact Winter Off-Peak & Penalty ¢/kWh on Page 1 of `mn_1412.pdf` (truncated just after Summer 1.032¢/kWh column).
5. **MN Energy Assistance Program (EAP / LIHEAP) FFY27 Exact Grant Amounts & Income Table:** Official FFY27 (Oct 1, 2026 – Sept 30, 2027) 50% SMI dollar table (1-person $38,464 / 4-person $73,969 reported via search) and exact FFY27 regular/crisis grant min/max amounts. *(Blocked by Radware Bot Manager CAPTCHA on `mn.gov/commerce`.)*
6. **Exact 2026 EIA-861 Counts of MN Cooperatives & Municipal Utilities:** Search results report 50 MREA cooperatives (44 distribution + 6 G&T) and 120 MMUA municipal utilities, but `mrea.org/about-mrea/` returned HTTP 403 and `mmua.org/about-mmua` returned HTTP 404.
7. **OpenEI URDB Coverage & Freshness for Xcel Energy MN / MN Co-ops:** `api.openei.org/utility_rates` returned HTTP 429 (`OVER_RATE_LIMIT`) on `DEMO_KEY`; requires a registered free NREL API key to verify exact current MN records.
