# Connecticut (CT)

- **Research date:** 2026-12-24
- **Retail choice status:** Full residential retail electricity choice for customers of Connecticut's two investor-owned electric distribution companies (Eversource Energy / CL&P and The United Illuminating Company / UI); excluded in the 7 municipal electric utility territories (no rural electric distribution cooperatives operate in CT). Financial hardship and shutoff-protected customers may enroll with competitive suppliers only at rates at or below Standard Service.
- **Primary regulatory commission:** Connecticut Public Utilities Regulatory Authority (PURA), within the Department of Energy and Environmental Protection (DEEP) — `https://portal.ct.gov/pura`
- **Consumer advocate:** Connecticut Office of Consumer Counsel (OCC) — `https://portal.ct.gov/occ`

---

## 1. Retail Electricity Choice Status

Connecticut is a **full residential retail electricity choice** state for customers served by its two regulated investor-owned electric distribution companies (EDCs), established by Public Act 98-28 and codified in **Connecticut General Statutes (C.G.S.) Title 16, Chapter 283** (principally **C.G.S. §§ 16-244c, 16-245, 16-245c, 16-245d, and 16-245o**):

- **Included utilities (IOUs / EDCs):**
  1. **The Connecticut Light and Power Company d/b/a Eversource Energy** (Eversource CT)
  2. **The United Illuminating Company** (UI; Avangrid subsidiary)
- **Excluded territories — Municipal Electric Utilities (7 total):** Under **C.G.S. § 16-245c** and the definition of "electric supplier" in **C.G.S. § 16-1**, municipal electric utilities established under Chapter 101 and municipal electric energy cooperatives established under Chapter 101a are excluded from retail competition unless a municipal utility voluntarily applies to PURA to become a "participating municipal electric utility" and unbundles its generation assets (**C.G.S. § 16-245c(b)–(d)**). None of Connecticut's municipal utilities have opted into retail choice. The seven municipal electric utilities are:
  - **6 CMEEC member utilities** (wholesale power supplied by the Connecticut Municipal Electric Energy Cooperative, a non-profit joint-action agency formed under Chapter 101a):
    1. Bozrah Light & Power
    2. Groton Utilities
    3. Jewett City Department of Public Utilities
    4. Norwich Public Utilities
    5. South Norwalk Electric and Water (SNEW — Second Taxing District of Norwalk)
    6. Third Taxing District Electric Department (East Norwalk)
  - **1 independent municipal utility (non-CMEEC):**
    7. Wallingford Electric Division
- **Electric cooperatives:** Connecticut has **0 traditional retail rural electric distribution cooperatives** (CMEEC is a municipal wholesale joint-action agency, not a retail distribution cooperative).
- **Hardship / low-income / shutoff-protected customer restrictions:** Under **C.G.S. § 16-245o(m)** (effective January 1, 2024, enacted via Public Act 21-117 and amended by PA 23-102), customers of Eversource or UI who (1) are financial hardship cases under **C.G.S. § 16-262c(b)(3)**, (2) have arrearages deducted under the Matching Payment Program (**§ 16-262c(b)(4)**), (3) receive other financial assistance from an EDC (including the Low-Income Discount Rate), or (4) are otherwise protected by law from shutoff (e.g., medical protection) **may enroll with a competitive electric supplier only if the contract rate is at or below the utility's Standard Service rate for the duration of the contract**.

---

## 2. Retail Choice Details

### Official Shopping Portal & Data Availability

- **Official rate-comparison site:** EnergizeCT Rate Board — `https://www.energizect.com/rate-board/compare-energy-supplier-rates` (mandated by **C.G.S. § 16-244d** and cited on every residential utility bill under **C.G.S. § 16-245d(a)(2)(ix)**).
- **Free downloadable offer data (CSV/JSON/XML/API):** **None publicly published.** Neither EnergizeCT nor PURA provides a public developer API, bulk CSV, JSON, or XML feed of live retail supplier offers. (The OCC monthly *Electric Supplier Market Fact Sheet* PDFs list only the top ~10 supplier offers below Standard Service as a static snapshot.)
- **`robots.txt` (`https://www.energizect.com/robots.txt`, fetched HTTP 200 on 2026-12-24):**
  - Uses standard Drupal 11 directives (`x-generator: Drupal 11`); **does NOT disallow** `/rate-board/compare-energy-supplier-rates` for `User-agent: *` (disallows `/core/`, `/profiles/`, `/admin/`, `/search/`, `/user/*`, `/resources/document-library`, etc.).
  - Explicitly blocks AI/LLM crawlers (`User-agent: GPTBot`, `CCbot`, `anthropic-ai`, `Claude-Web`, `Google-Extended`, `MJ12bot` -> `Disallow: /`).
- **WAF / automated access block:** Live automated `curl` requests to `https://www.energizect.com/rate-board/compare-energy-supplier-rates` return **HTTP 403** behind **Cloudflare Managed Challenge** (`server: cloudflare`, `cf-mitigated: challenge`, body: `"Just a moment... Enable JavaScript and cookies to continue"`). Because of this active Cloudflare WAF challenge, plain Node.js HTTP fetches cannot retrieve live EnergizeCT offers, and any internal JSON/XHR endpoint or site Terms of Use scraping restriction is **`UNCONFIRMED`**.
- **Update frequency:** Offers on the EnergizeCT Rate Board change frequently (updated dynamically by licensed suppliers); OCC advises consumers to check the board directly before enrolling.

### Default / Standard Service Supply Rates ("Standard Offer")

Under **C.G.S. § 16-244c**, Eversource and UI provide **Standard Service** (pass-through generation supply with zero utility profit markup) procured through competitive laddered wholesale auctions supervised by the PURA Procurement Manager with OCC participation. Standard Service rates reset **semi-annually on January 1 and July 1** (6-month effective periods).

| Utility | Rate Class | Jan 1 – Jun 30, 2026 | Jul 1 – Dec 31, 2026 (Current) | Jan 1 – Jun 30, 2027 (Approved / Upcoming) | Semi-Annual Change (Jul 2026 → Jan 2027) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Eversource Energy (CL&P)** | Rate 1 (Residential) | **12.64¢/kWh** | **11.58¢/kWh** | **14.93¢/kWh** | +3.35¢/kWh (+29%; ~+$23/mo at 700 kWh) |
| **United Illuminating (UI)** | Rate R (Residential) | **13.69¢/kWh** *(13.70¢ in Jul advisory)* | **11.95¢/kWh** *(reflects BFMCC refund)* | **15.65¢/kWh** | +3.70¢/kWh (+31%; ~+$26/mo at 700 kWh) |

*Primary sources: CT OCC Electric Supplier Market Fact Sheet (updated Dec 17, 2026), CT OCC Consumer Alert (Nov 18, 2026), and CT OCC Consumer Advisory (May 22, 2026; noting PURA approval on May 20, 2026, Docket No. 26-01-02 for UI BFMCC over-collection refund).*
*Note: OCC publishes Standard Service rates rounded to two decimal places; exact 4th-decimal tariff figures (e.g., 11.577¢ / 14.929¢ for Eversource and 11.9473¢ / 15.654¢ for UI cited in secondary aggregators) could not be directly verified in the utility PDFs due to utility server/robots restrictions (`UNCONFIRMED` beyond two decimals).*

### Switching Rules

- **Rescission period (right to cancel):** Under **C.G.S. § 16-245o(f)**, any customer with a maximum demand of **500 kW or less** (including all residential customers) has the right to cancel a newly entered electric supplier contract **until midnight of the third business day after the *later* of** (a) the day the customer enters into the service agreement, or (b) the day the customer receives the written contract from the electric supplier.
- **Return to Standard Service (72-hour rule & minimum stay):** Under **C.G.S. § 16-244c(i)(6)** (enacted by Public Act 14-75), an EDC **must transfer a residential customer back to the Standard Service rate not later than 72 hours** after receiving the customer's request. **Minimum stay:** The customer **must remain on Standard Service for at least the remainder of that billing cycle** (**C.G.S. § 16-244c(i)(6)**).
- **Switching *to* a competitive supplier:** Under **C.G.S. § 16-244c(i)(6)**, an EDC must transfer a residential customer to a competitive electric supplier **not later than 45 days** after the EDC receives a successful enrollment from the supplier (typically effective on the next or subsequent meter read cycle depending on billing-cycle timing).
- **Moving within Connecticut:** Under **C.G.S. § 16-244c(i)(7)** and **§ 16-245o(h)(7)(A)**, a residential customer who moves to another dwelling within the state may immediately continue receiving service from their existing supplier, and moving does not constitute contract cancellation.
- **Per-cycle switching limits & account blocks / switch-holds:** Beyond the remainder-of-billing-cycle hold upon returning to Standard Service (**§ 16-244c(i)(6)**) and strict affirmative consent / third-party verification (TPV) anti-slamming rules (**§ 16-245o(f)**), any additional PURA EDI per-cycle switching frequency cap or voluntary residential account-block/switch-freeze feature is **`UNCONFIRMED`**.

### Cancellation Fees (ETFs), Variable-Rate Ban, and Contract Caps

Connecticut maintains some of the strictest residential retail electric consumer protections in the United States:

- **Complete ban on residential early termination / cancellation fees (ETFs):** Under **C.G.S. § 16-245o(h)(7)(A)** (as amended by Public Act 21-117), *"No contract for electric generation services by an electric supplier shall require a residential customer to pay any fee for termination or early cancellation of a contract."*
- **Complete ban on residential variable rates:** Under **C.G.S. § 16-245o(g)(4)**, electric suppliers have been prohibited from entering into or auto-renewing residential variable-rate contracts since **October 1, 2015**, and effective **July 1, 2022**, *"no electric supplier shall charge a residential customer a variable rate for electric generation services. On and after July 1, 2022, any contract between an electric supplier and a residential customer that provides for the use of such variable rates shall be deemed null and void."*
- **Minimum fixed-rate term & prohibited fees:** Confirmed in the CT OCC *Electric Supplier Market Fact Sheet* (Dec 17, 2026, p. 4) and CT OCC *Consumer Alert* (Nov 18, 2026, p. 2), residential electric suppliers:
  - Must offer fixed rates for **at least 4 months / 4 billing cycles** in length;
  - **Cannot charge sign-up fees**;
  - **Cannot charge monthly fees** in addition to the contracted supply price;
  - **Cannot advertise a "teaser" rate** followed by an increased rate.
  *(Note: Exact PURA docket citation codifying the 4-billing-cycle minimum and sign-up/monthly fee bans — referenced in secondary sources as PURA Dockets 13-07-18 / 14-07-20 — is `UNCONFIRMED` directly from the underlying PURA decision text, though the rules themselves are directly confirmed in official OCC publications.)*
- **Auto-renewal & rate-change notices:**
  - Suppliers must send written contract-expiration / renewal notice **30 to 60 days** prior to expiration of a fixed-price term (**C.G.S. § 16-245o(g)(1), (h)(8)**), using the customer-selected notification channel (mail, email, text, app, or PURA-approved service), with a PURA-prescribed cover page highlighting changes. No cancellation fee may be charged if the customer declines renewal.
  - Suppliers may not charge a rate **≥25% above** the original contract price without **30 days' advance notice** (**C.G.S. § 16-245o(g)(3)**).
  - Under **C.G.S. § 16-245d(a)(2)**, the **first page** of every residential bill for a supplier customer must display: current supplier rate, term and expiration date, any rate change effective for the next billing cycle ("Next Cycle Rate"), Standard Service rate and expiration date, the dollar amount the customer would have paid on Standard Service, and the EnergizeCT rate board URL.
  - Any violation of **§ 16-245o** is deemed an unfair or deceptive trade practice under CUTPA (**C.G.S. § 42-110b**), rendering non-compliant contracts **void and unenforceable** (**§ 16-245o(j)**).

### Municipal / Community Choice Aggregation (CCA)

- **Statutory authority:** **C.G.S. § 16-245b** authorizes any Connecticut municipality (individually or jointly with other municipalities), regional water authority, or the MIRA Dissolution Authority to act as an electric aggregator for municipal/public facilities and for end-use customers within its boundaries, subject to annual registration with PURA (exempting municipalities from standard § 16-245 licensing).
- **Opt-in only (no opt-out CCA):** Unlike neighboring Massachusetts, New York, or Rhode Island, Connecticut does **not** authorize **opt-out** Community Choice Aggregation. As confirmed by the Connecticut General Assembly Office of Legislative Research (**OLR Report 2013-R-0172**, *Chicago Electric Aggregation Initiative*), *"Connecticut allows municipalities to act as aggregators, but only for customers who opt in to the programs."*
- **Prevalence:** Because of the opt-in requirement, residential municipal aggregation is effectively absent in Connecticut; municipal aggregation under § 16-245b is used primarily for municipal buildings, schools, and street lighting. No official residential CCA portal exists.

### Official Figures on Whether Switchers Pay More or Less

Connecticut tracks actual residential supplier billing data monthly via PURA **Docket No. 06-10-22** compliance filings (now incorporating actual kWh usage rather than assumed usage). The **CT Office of Consumer Counsel (OCC)** publishes monthly *Electric Supplier Market Fact Sheets*.

From the **OCC Electric Supplier Market Fact Sheet (November 2025 – October 2026, updated December 17, 2026)**:
- **Cumulative overpayment since January 2015:** Residential customers enrolled with third-party electric suppliers paid **$228,270,956 more** in total than they would have paid on utility Standard Service.
- **Rolling 12-month overpayment (Nov 2025 – Oct 2026):** Residential supplier customers paid **$7,759,226 more** in aggregate than Standard Service.
- **October 2026 single-month snapshot:**
  - **Eversource territory:** 13.2% of residential customers were with a competitive supplier; they paid **$1,071,289 more** in aggregate than Standard Service (**69.78% paid above** Standard Offer; **30.22% paid below**).
  - **UI territory:** 14.2% of residential customers were with a competitive supplier; they paid **$182,248 more** in aggregate than Standard Service (**70.74% paid above** Standard Offer; **29.26% paid below**).
  - Across both utilities, roughly **7 in 10** residential supplier customers paid more than Standard Service in October 2026, while **3 in 10** paid less.
- **Seasonal caveat:** In months immediately preceding winter Standard Service resets (e.g., May 2026 or ahead of the Jan 1, 2027 jump to 14.93¢ / 15.65¢), fixed third-party offers on EnergizeCT can temporarily undercut Standard Service (OCC's Dec 17, 2026 Fact Sheet noted top offers starting at **12.89¢–12.99¢/kWh** for 10–11 billing cycles, below the Jan 2027 Standard Service rates), but OCC cautions that customers who do not monitor contract expirations and semi-annual resets drive the long-term net overpayment.
- **Attorney General enforcement:** In **July 2022**, CT Attorney General William Tong, OCC, and PURA's Office of Education, Outreach and Enforcement announced a **$3 million settlement** permanently barring third-party supplier **Public Power** (and affiliates Viridian, CT Gas & Electric, and Energy Rewards) from the Connecticut market for failing to publish required "Next Cycle Rate" disclosures, with settlement funds directed to pay down hardship customers' electric arrearages.

---

## 3. Utilities & Bill-Lowering Options (Non-Choice / Limited-Choice Areas)

Connecticut is a full retail choice state for IOU customers (~95%+ of households; see Sections 2 and 5). The only non-choice areas are the **7 municipal electric utilities** listed in Section 1 (6 CMEEC members: Bozrah Light & Power, Groton Utilities, Jewett City DPU, Norwich Public Utilities, South Norwalk Electric & Water, and East Norwalk Third Taxing District; plus independent Wallingford Electric Division). These municipal utilities are governed locally rather than rate-regulated by PURA and generally offer lower bundled rates than the IOUs.

For **Eversource CT** and **United Illuminating (UI)** households seeking to lower bills beyond (or alongside) supplier shopping, primary utility-administered options include:
- **Optional Residential Time-of-Use (TOU) Rates:**
  - **Eversource CT — Rate 7 (Residential Time-of-Day Electric Service):** Optional TOU tariff with **On-Peak hours Monday–Friday, 12:00 PM – 8:00 PM** and Off-Peak all other weekday hours plus all weekend hours; requires a TOU meter and a 1-year commitment. Useful for EV charging or load-shifting households. *(Exact current 2026 per-kWh Rate 7 delivery/supply rates are `UNCONFIRMED` directly from Eversource's tariff PDF due to `eversource.com/robots.txt` `/docs/` disallow.)*
  - **United Illuminating — Rate RT (Residential Time-of-Day Service):** Optional TOU tariff. *(Exact current 2026 Rate RT delivery rates are `UNCONFIRMED` directly from `uinet.com` due to HTTP/2 stream errors on automated retrieval.)*
- **Budget Billing:** Both Eversource and UI offer levelized 12-month Budget Billing to smooth summer cooling and winter heating spikes (reconciled periodically/annually; available to accounts in good standing).
- **Home Energy Solutions (HES) & HES–Income Eligible (HES-IE):** Administered via EnergizeCT (`https://www.energizect.com`), providing subsidized or free (income-eligible) in-home energy audits, air sealing, LED/appliance measures, and heat-pump/weatherization rebates (referenced in OCC Nov 18, 2026 Alert & April 2026 RAM FAQ).
- **Community Solar (Shared Clean Energy Facilities — SCEF):** Utility-administered on-bill credits for eligible customers (especially low- and moderate-income households and renters); see Section 5.
- **Low-Income Discounts & Bill Assistance:** See Section 5 for LIDR, CEAP, MPP, Winter/Medical Protection, and SCEF.

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Statutory 4-Category Bill Structure & Transmission Placement

Under **C.G.S. § 16-245d(a)(3)** (enacted by Public Act 23-102, effective July 1, 2023), Eversource and UI must organize every residential electric bill into **four standardized categories**:
1. **Supply (Generation — Bypassable):** Generation Services Charge (GSC) + Bypassable Federally Mandated Congestion Charge (BFMCC). *This is the only category affected when a household switches to a competitive supplier.*
2. **Transmission (Non-Bypassable):** **Billed in Delivery (as its own separate Transmission Adjustment Clause [TAC] category), NOT in Supply/Standard Service.** Switching suppliers does **not** change or avoid Transmission charges.
3. **Local Delivery (Distribution — Non-Bypassable):** Fixed monthly Customer Service Charge plus volumetric Distribution, ESI (Eversource only), RDM, and CTA (Eversource only).
4. **Public Benefits (Non-Bypassable):** Combined Public Benefits (CPB: Systems Benefits Charge [SBC] + Renewable Energy Investment Charge + Conservation Adjustment Mechanism [CAM]) plus Non-Bypassable Federally Mandated Congestion Charge (NBFMCC / FMCC-Delivery).

### Major IOU Residential Rate Schedules (Effective May 1, 2026 – April 30, 2027)

Rates below reflect PURA's **April 22, 2026 Interim Rate Adjustment Mechanism (RAM) Decisions** in **Docket No. 26-01-03 (Eversource)** and **Docket No. 26-01-04 (UI)** (effective **May 1, 2026 – April 30, 2027**), combined with Standard Service Supply rates (Jul–Dec 2026 and Jan–Jun 2027), verified directly via the **CT OCC *Understand your electric bill* page** and **CT OCC April 2026 RAM FAQ**:

#### 1. Eversource Energy (CL&P) — Rate 1 (Residential Electric Service)

| Bill Category | Line Item / Rider | Current Rate (May 1, 2026 – Apr 30, 2027) | Bypassable? | Notes / Authority |
| :--- | :--- | :---: | :---: | :--- |
| **Supply** | Standard Service (GSC + BFMCC) | **11.58¢/kWh** *(Jul–Dec 2026)*<br>**14.93¢/kWh** *(Jan–Jun 2027)* | **Yes** | Resets Jan 1 & Jul 1 (C.G.S. § 16-244c) |
| **Transmission** | Transmission Adjustment Clause (TAC) | **5.050¢/kWh** | No | FERC-approved regional/local transmission; billed in Delivery, NOT Supply |
| **Local Delivery** | Fixed Monthly Charge (Customer Service Charge) | **$9.62/month** | No | Flat monthly fee independent of usage |
| **Local Delivery** | Distribution Charge ("Local Delivery") | **5.844¢/kWh** | No | Base distribution (new rate case pending in Docket No. 26-05-10) |
| **Local Delivery** | Electric System Improvements (ESI) | **2.031¢/kWh** | No | Grid resiliency / modernization tracker |
| **Local Delivery** | Revenue Decoupling Mechanism (RDM) | **0.011¢/kWh** | No | Annual revenue reconciliation (Docket 26-01-03) |
| **Local Delivery** | Competitive Transition Assessment (CTA) | **0.496¢/kWh** | No | Includes $100M one-time Storm Fund reserve (~$3.50/mo) offsetting Docket 25-12-13 |
| **Public Benefits** | Systems Benefits Charge (SBC) | **−0.103¢/kWh** *(credit)* | No | Hardship, LIDR, MPP ($20.9M credit for May 2026–Apr 2027; PA 25-173 bond offset) |
| **Public Benefits** | Renewable Energy Investment Charge | **+0.100¢/kWh** | No | Statutory 0.1¢/kWh for CT Clean Energy Fund / Green Bank (C.G.S. § 16-245n) |
| **Public Benefits** | Conservation Adjustment Mechanism (CAM / C&LM) | **+0.600¢/kWh** *(0.3¢ C&LM + up to 0.3¢ CAM)* | No | Funds EnergizeCT efficiency programs (C.G.S. § 16-245m) |
| **Public Benefits** | Non-Bypassable FMCC (NBFMCC / FMCC-Delivery) | **−2.061¢/kWh** *(credit)* | No | Driven by $160M net benefit from Millstone/Seabrook nuclear contracts |
| **Non-Bypassable Delivery Total** | **Fixed + Volumetric (Transmission + Local Delivery + Public Benefits)** | **$9.62/mo + ~11.968¢/kWh** | No | *Volumetric: 5.050 + 8.382 − 1.464 = 11.968¢/kWh (Public Benefits net ≈ −1.464¢/kWh, matching OCC's "~−1.5¢/kWh credit")* |

- **Seasonality / tiering:** Rate 1 is a **flat (non-tiered, non-seasonal)** volumetric rate structure (supply resets semi-annually; RAM resets annually May 1 with potential Sept 1 prudence adjustment).
- **Illustrative Eversource Rate 1 total bill (700 kWh/month on Standard Service):**
  - Jul–Dec 2026 (`11.58¢` supply): `$9.62 + 700 × (11.968¢ + 11.58¢) ≈ $174.46/month` (~24.92¢/kWh all-in)
  - Jan–Jun 2027 (`14.93¢` supply): `$9.62 + 700 × (11.968¢ + 14.93¢) ≈ $197.91/month` (~28.27¢/kWh all-in; +$23.45/mo)

#### 2. The United Illuminating Company (UI) — Rate R (Residential Service)

| Bill Category | Line Item / Rider | Current Rate (May 1, 2026 – Apr 30, 2027) | Bypassable? | Notes / Authority |
| :--- | :--- | :---: | :---: | :--- |
| **Supply** | Standard Service (GSC + BFMCC) | **11.95¢/kWh** *(Jul–Dec 2026)*<br>**15.65¢/kWh** *(Jan–Jun 2027)* | **Yes** | Resets Jan 1 & Jul 1 (C.G.S. § 16-244c; Jul 2026 includes BFMCC refund, Docket 26-01-02) |
| **Transmission** | Transmission Adjustment Clause (TAC) | **4.8722¢/kWh** | No | FERC-approved regional/local transmission; billed in Delivery, NOT Supply |
| **Local Delivery** | Fixed Monthly Charge (Basic Service Charge) | **$13.02/month** | No | Flat monthly fee independent of usage |
| **Local Delivery** | Distribution Charge ("Distribution per kWh") | **11.3469¢/kWh** | No | Base local distribution |
| **Local Delivery** | Electric System Improvements (ESI) | **None ($0.00)** | No | UI does not have an approved ESI mechanism |
| **Local Delivery** | Revenue Decoupling Mechanism (RDM) | **−0.3178¢/kWh** *(credit)* | No | Returns distribution revenue surplus to customers (Docket 26-01-04) |
| **Local Delivery** | Competitive Transition Assessment (CTA) | **0.0000¢/kWh** | No | UI's CTA is completed; no rate in effect |
| **Public Benefits** | Systems Benefits Charge (SBC) | **−1.3147¢/kWh** *(credit)* | No | $39.8M credit (Docket 26-01-04; PA 25-173 bond offset) |
| **Public Benefits** | Renewable Energy Investment Charge | **+0.1000¢/kWh** | No | Statutory 0.1¢/kWh for CT Clean Energy Fund (C.G.S. § 16-245n) |
| **Public Benefits** | Conservation Adjustment Mechanism (CAM / C&LM) | **+0.6000¢/kWh** *(0.3¢ C&LM + up to 0.3¢ CAM)* | No | Funds EnergizeCT efficiency programs (C.G.S. § 16-245m) |
| **Public Benefits** | Non-Bypassable FMCC (NBFMCC) | **−2.8278¢/kWh** *(credit)* | No | Driven by $43M credit from Millstone/Seabrook nuclear contracts |

- **Public Benefits net reconciliation note for UI Rate R:** Summing the individual Public Benefits subcomponents reported on OCC's *Understand your electric bill* page yields `−1.3147 + 0.1000 + 0.6000 − 2.8278 = −3.4425¢/kWh` (which would put UI's total non-bypassable volumetric delivery at `4.8722 + 11.0291 − 3.4425 = 12.4588¢/kWh`), whereas OCC's *April 2026 RAM FAQ* states UI's combined Public Benefits changed *"to a credit of about 1.3 cent per kilowatt hour"* (which would put non-bypassable volumetric delivery near `~14.60¢/kWh`). Direct UI Rate R post-May/September 2026 tariff PDF could not be retrieved from `uinet.com` due to HTTP/2 stream errors; therefore the exact UI combined Public Benefits net total is flagged in `## UNCONFIRMED`.
- **Why Public Benefits turned negative in May 2026:** Two major factors drove the May 1, 2026 drop (~4.3¢–4.4¢/kWh or ~$31/mo for Eversource; ~4.88¢–4.9¢/kWh or ~$34.15/mo for UI): (1) profitable fixed-price Millstone and Seabrook nuclear contracts returning $160M to Eversource customers and $43M to UI customers, and (2) **Public Act 25-173** state bond funding removing >$155M in 2025–2026 and $145M in 2026–2027 of EV-charging and arrearage-forgiveness costs from electric bills (~$10/mo average savings).

### State & Local Taxes and Statutory Surcharges

- **Residential electricity sales tax exemption:** Under **C.G.S. § 12-412(3)(A)(i)**, *"The sale, furnishing or service of gas, including bottled gas, and electricity when delivered to consumers through mains, lines, pipes or bottles for use (i) in any residential dwelling"* is **100% exempt from Connecticut's 6.35% state sales and use tax**.
- **Local sales/utility taxes:** Connecticut has **no municipal/county local sales tax**.
- **Statutory surcharges:** Already itemized inside the Public Benefits category above (0.1¢/kWh Renewable Energy Investment Fund under C.G.S. § 16-245n; 0.3¢/kWh Conservation & Load Management plus up to 0.3¢/kWh CAM under C.G.S. § 16-245m; SBC under C.G.S. § 16-245l; NBFMCC under C.G.S. § 16-1(35)). No separate state gross-receipts line-item tax is added on residential electric bills (Connecticut's utility gross earnings tax under C.G.S. § 12-264 is embedded in base utility rates rather than billed as a separate customer surcharge).

### EIA Benchmarks (Connecticut Residential Sector)

Queried directly from the **U.S. Energy Information Administration (EIA) API v2** (`https://api.eia.gov/v2/electricity/retail-sales/data/`, Forms EIA-861 / EIA-861M) and EIA *Electric Sales, Revenue, and Average Price* Table 5.a:

| Period | EIA Source | Average Residential Retail Price (¢/kWh) | Average Monthly Residential Usage (kWh/month) | Residential Customers | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **2026 YTD (Jan–Oct 2026, 10 mos)** | EIA API v2 (`retail-sales`, monthly) | **27.27¢/kWh** *(weighted)* | **699.7 kWh/mo** | ~1,606,830 | Monthly prices dropped sharply after May 1 RAM: Apr 2026 = 32.24¢, Jun 2026 = 24.32¢, Jul 2026 = 24.16¢, Sep 2026 = 27.09¢, Oct 2026 = 25.26¢ |
| **2025 Annual (Full Year)** | EIA API v2 (`retail-sales`, annual) | **29.31¢/kWh** | **704.3 kWh/mo** | 1,581,525 | 13,367.238 million kWh total residential sales |
| **2024 Annual (Full Year)** | EIA API v2 & EIA Table 5.a | **28.75¢/kWh** | **695 kWh/mo** *(694.6 exact)* | 1,552,746 | Avg monthly bill = **$199.66** (EIA Table 5.a); 12,941.903M kWh sales |

### Free Machine-Readable Sources for Power Plan Check

1. **CT Office of Consumer Counsel (`portal.ct.gov/occ`):** Open HTTP 200 HTML pages and static PDFs with zero WAF blocking:
   - `https://portal.ct.gov/occ/knowledge-base/articles/electricity/understand-your-electric-bill` (complete Rate 1 & Rate R delivery/transmission/public benefits line items)
   - `https://portal.ct.gov/occ/knowledge-base/articles/electricity/electric-bill-changes` (index of Standard Service and RAM FAQ PDFs)
   - Monthly *Electric Supplier Market Fact Sheet* PDFs (e.g., `https://portal.ct.gov/-/media/occ/fact-sheet-electric-supplier-market-october-2026.pdf`) — contain official Standard Service rates, upcoming rates, switcher overpayment statistics, and top ~10 EnergizeCT offers.
2. **EIA API v2 (`https://api.eia.gov/v2/electricity/retail-sales/data/`):** Free JSON API (works with free EIA API key or `DEMO_KEY`), providing monthly and annual CT residential prices, sales, revenues, and customer counts.
3. **OpenEI US Utility Rate Database (URDB) (`https://api.openei.org/utility_rates`):** Free JSON/CSV API covering `Connecticut Light & Power Co` (Eversource) and `United Illuminating Co`, useful as a secondary structural reference (subject to update lag after May 1 RAM / Jan & Jul Standard Service resets).
4. **Access caveats for direct utility / shopping feeds:**
   - `www.energizect.com/rate-board/compare-energy-supplier-rates`: **Blocked by Cloudflare Managed Challenge (HTTP 403)**; no public CSV/JSON/API export.
   - `www.eversource.com/robots.txt`: Explicitly sets **`Disallow: /docs/`**, prohibiting automated crawling of Eversource tariff PDFs under `/docs/`.
   - `www.uinet.com`: Direct automated HTTP/2 fetches fail with peer `INTERNAL_ERROR` / empty responses.

---

## 5. Discounts and Bill Assistance Programs

### 1. Low-Income Discount Rate (LIDR) — Electric (PURA Docket No. 17-12-03RE11)
- **(a) Who qualifies:** Residential electric customers of Eversource or UI who carry a **financial hardship designation** (household income **≤60% of State Median Income [SMI]**, or participation in qualifying public assistance programs such as CEAP, SNAP, TANF/TFA, SSI/SSDI, HUSKY/Medicaid, Medicare Savings Program, WIC, or qualifying VA benefits).
- **(b) How much it saves:** PURA originally launched electric LIDR in late 2023 as a 2-tier discount (10% and 50%) and expanded it in 2024 into a **five-tier progressive discount structure** (**5%, 15%, 20%, 40%, and 50%** off monthly electric bills, designed to target an energy burden ≤6% of household income).
  - Eversource transitioned to the 5-tier model (5%–50%), confirmed on `portal.ct.gov/heatinghelp/utility-assistance-information`.
  - PURA's November 4, 2026 press release (Docket No. 26-02-06) explicitly confirms *"the existing five-tier electric LIDR program PURA established in 2024 for customers of Eversource and United Illuminating."* *(Note: CT's Heating Help page still had older text describing UI as 2-tier 10%/50%, while secondary utility/news sources report UI implemented the 5-tier 5%/15%/20%/40%/50% schedule on August 3, 2026, with FPG brackets from ≤100% FPG for 50% up to 212%–275% FPG capped at 60% SMI for 5%, and monthly usage caps of 800 kWh standard / 1,200 kWh electric heat; exact UI cutover date and tariff bracket table could not be directly verified from `uinet.com` PDFs and are listed in `## UNCONFIRMED`.)*
  - *(Related gas program: On Nov 4, 2026 in Docket No. 26-02-06, PURA also established a 5-tier gas heating LIDR [4%, 10%, 29%, 37%, 71% up to 105 CCF/mo] for SCG, CNG, and Yankee Gas, launching by March 2027.)*
- **(c) Combinable with a competitive supplier?** **Conditionally yes — strictly price-capped.** Because LIDR requires a financial hardship designation, **C.G.S. § 16-245o(m)** applies: the household may enroll with a third-party supplier **only if the contract rate is at or below the utility's Standard Service rate for the entire duration of the contract**.
- **(d) How to apply:** Auto-enrollment occurs for certain DSS benefit recipients; customers can verify hardship status or adjust tier placement directly with **Eversource (1-800-286-2828)** or **UI (1-800-722-5584)**, or via `https://portal.ct.gov/pura/consumer-services/payment-assistance-programs`.

### 2. Connecticut Energy Assistance Program (CEAP / LIHEAP) — 2026–2027 Season
- **(a) Who qualifies:** Connecticut households with annual gross income at or below **60% of State Median Income (SMI)**, or receiving SNAP, TANF/TFA, SSI, qualifying means-tested Veterans' benefits, or other qualifying DSS benefits. **2026–2027 annual income limits (60% SMI):**
  - 1 person: **$48,714** | 2 people: **$63,703** | 3 people: **$78,692** | 4 people: **$93,681**
  - 5 people: **$108,669** | 6 people: **$123,658** | 7 people: **$126,469** | 8 people: **$129,279**
- **(b) How much it saves:** Basic benefits of **$355 to $705** for the 2026–2027 season (paid directly to the utility or fuel vendor), based on household size, income, and primary heating source. Deliverable-fuel households (oil, propane, kerosene) may qualify for additional crisis deliveries; CEAP also unlocks Matching Payment Program matching and Winter Protection. Application window: **September 1, 2026 – May 31, 2027**.
- **(c) Combinable with a competitive supplier?** **Conditionally yes** — CEAP recipients are financial hardship cases under **C.G.S. § 16-262c**, so any competitive supplier contract must be **at or below Standard Service** (**C.G.S. § 16-245o(m)**).
- **(d) How to apply:** Online at `https://portal.ct.gov/heatinghelp/connecticut-energy-assistance-program-ceap`, through a local **Community Action Agency (CAA)**, or by dialing **2-1-1**.

### 3. Matching Payment Program (MPP) — Arrearage Forgiveness
- **(a) Who qualifies:** Residential electric (and gas) customers of Eversource or UI with a **financial hardship designation** and a **past-due balance of $100 or more for over 60 days** (**C.G.S. § 16-262c(b)(4)**; CT Heating Help & PURA Payment Assistance page). *Important update:* Eversource's legacy **New Start** program and UI's legacy **Balance Forgiveness Program (BFP)** both **ended new enrollments on October 31, 2024**; effective **November 1, 2024**, the **Matching Payment Program (MPP)** is the sole arrearage forgiveness program for new enrollments.
- **(b) How much it saves:** Utilities **match dollar-for-dollar** every dollar the customer pays under their 12-month affordable amortization agreement (Nov 1 – Oct 31) **plus every dollar received from CEAP or other energy assistance**, reducing past-due arrearages down to $0 (no credit balance created). Provides **year-round shutoff protection** while compliant.
- **(c) Combinable with a competitive supplier?** **Conditionally yes — strictly price-capped** under **C.G.S. § 16-245o(m)(2)** (supplier rate must be at or below Standard Service for the entire contract).
- **(d) How to apply:** Call **Eversource (1-800-286-2828)** or **UI (1-800-722-5584)**.

### 4. Winter Protection Program & Medical / Life-Threatening Protection
- **(a) Who qualifies:**
  - **Winter Protection (C.G.S. § 16-262c(b)(1), (3)):** Financial hardship cases (receiving public assistance; sole income from Social Security, VA, or unemployment; unemployed head of household <300% FPL; income <125% FPL or ≤60% SMI per PURA policy; serious illness; or threat of deprivation of food/necessities) or certified medical protection. Requires annual renewal (typically October).
  - **Medical Protection (C.G.S. § 16-262c(b)(3)(B)(iv) & PURA rules):** Physician-certified serious illness (winter shutoff protection) or life-threatening medical condition (**year-round** shutoff protection).
- **(b) How much it saves:** Prevents disconnection (and avoids reconnection fees) from **November 1 through May 1** (Winter Protection) or **year-round** (life-threatening medical protection); does not itself reduce kWh rates unless paired with LIDR/MPP/CEAP.
- **(c) Combinable with a competitive supplier?** **Conditionally yes — strictly price-capped** under **C.G.S. § 16-245o(m)(1), (4)** (supplier rate must be at or below Standard Service for the entire contract).
- **(d) How to apply:** Contact **Eversource (1-800-286-2828)** or **UI (1-800-722-5584)** with income/benefit documentation or physician certification; see `https://portal.ct.gov/pura/consumer-services/payment-assistance-programs`.

### 5. Senior, Disability, and Military/Veteran Discounts
- **(a) Who qualifies:** Connecticut IOUs do **not** offer standalone age-based, disability-only, or military/veteran percentage rate discounts separate from LIDR. However, **C.G.S. § 16-262c(b)(3)(B)(ii)** explicitly designates as a **financial hardship case** any customer *"whose sole source of financial support is Social Security, United States Department of Veterans Affairs or unemployment compensation benefits,"* and recipients of SSI, SSDI, Medicare Savings Programs, or qualifying means-tested VA benefits qualify categorically for **CEAP** and **LIDR**.
- **(b) How much it saves:** Qualifying seniors, disabled individuals, and veterans receive full **LIDR (5%–50%)**, **CEAP ($355–$705)**, **MPP**, and **Winter Protection** benefits.
- **(c) Combinable with a competitive supplier?** Subject to the **C.G.S. § 16-245o(m)** Standard Service price cap when hardship-coded.
- **(d) How to apply:** Via Eversource (`1-800-286-2828`), UI (`1-800-722-5584`), local CAA, or **2-1-1** (which also connects households to private nonprofit aid such as Operation Fuel).

### 6. Flexible Payment Arrangements & Budget Billing
- **(a) Who qualifies:**
  - **Flexible Payment Arrangement:** All non-hardship residential customers with a past-due balance (up to **18 months** to pay off arrears; shutoff-protected while making on-time payments).
  - **Budget Billing:** Residential customers in good standing.
- **(b) How much it saves:** Zero direct rate reduction; eliminates seasonal bill spikes and avoids late/disconnection costs.
- **(c) Combinable with a competitive supplier?** **Yes** (for non-hardship customers; hardship customers remain subject to § 16-245o(m)).
- **(d) How to apply:** Eversource (`1-800-286-2828` / online account) or UI (`1-800-722-5584` / online account).

### 7. Shared Clean Energy Facilities (SCEF) — Low-Income Community Solar
- **(a) Who qualifies:** Residential electric customers of Eversource or UI who cannot install rooftop solar, with statutory priority and dedicated capacity for **Low- and Moderate-Income (LMI)** residential customers (including financial hardship / LIDR-eligible households), affordable housing properties, and low-income service organizations (authorized under C.G.S. § 16-244z, extended to 8 years at 50 MW/year by **PA 24-31**, with zero-pollutant mandate after Jan 1, 2026 under **PA 25-173**; Year 7 RFP approved Dec 17, 2025 in **PURA Docket No. 25-08-04**).
- **(b) How much it saves:** Enrolled subscribers receive a **fixed monthly on-bill credit** applied directly by Eversource or UI. *(Program manuals from prior years set the Subscriber Savings Rate at **$0.025/kWh [2.5¢/kWh]** on average monthly usage, ~$17.50/month at 700 kWh; exact Year 7 [2026] residential subscriber savings rate in the Eversource/UI Year 7 Program Manual could not be directly fetched due to utility PDF blocks and is noted in `## UNCONFIRMED`.)*
- **(c) Combinable with a competitive supplier?** SCEF is administered as a utility on-bill credit by the EDC; however, hardship-coded SCEF subscribers remain subject to **C.G.S. § 16-245o(m)** (competitive supplier rate must be ≤ Standard Service), and any additional Year 7 Subscriber Terms restriction is `UNCONFIRMED`.
- **(d) How to apply:** Utility auto-enrolls many income-eligible hardship customers or accepts subscriber interest forms via DEEP's SCEF portal (`https://portal.ct.gov/deep/energy/shared-clean-energy-facilities/shared-clean-energy-facilities`) linking to Eversource and UI subscriber pages.

### 8. Municipal Aggregation Low-Income Provisions
- **Not applicable** — Connecticut does not authorize opt-out municipal / community choice aggregation (see Section 2).

---

## Sources

1. **Connecticut General Statutes, Chapter 283** (§§ 16-244c, 16-245b, 16-245c, 16-245d, 16-245o, 16-262c) — Connecticut General Assembly: `https://www.cga.ct.gov/current/pub/chap_283.htm`
2. **Connecticut General Statutes, Chapter 219** (§ 12-412(3), residential electricity sales tax exemption) — Connecticut General Assembly: `https://www.cga.ct.gov/current/pub/chap_219.htm`
3. **CT Office of Consumer Counsel (OCC)** — *Electric Supplier Market Fact Sheet: November 2025 through October 2026* (Updated December 17, 2026; PURA Docket No. 06-10-22): `https://portal.ct.gov/-/media/occ/fact-sheet-electric-supplier-market-october-2026.pdf`
4. **CT Office of Consumer Counsel (OCC)** — *Consumer Alert: Standard Service Rate Increase (Effective January 1, 2027)* (November 18, 2026): `https://portal.ct.gov/-/media/occ/11182026-consumer-alert-standard-service-rate-increase.pdf`
5. **CT Office of Consumer Counsel (OCC)** — *Consumer Alert: United Illuminating and Eversource Standard Service Customers Will See Decreases in Supply Rates Effective July 2026* (May 22, 2026): `https://portal.ct.gov/occ/-/media/occ/july-2026-ss-rates-consumer-advisory.pdf`
6. **CT Office of Consumer Counsel (OCC)** — *Understand your electric bill* (Eversource Rate 1 & UI Rate R May 1, 2026 – April 30, 2027 line-by-line rates): `https://portal.ct.gov/occ/knowledge-base/articles/electricity/understand-your-electric-bill`
7. **CT Office of Consumer Counsel (OCC)** — *OCC FAQ on 2026 Rate Adjustment Mechanism "RAM" Decision Setting May 1 Rates* (May 1, 2026; Dockets 26-01-03 & 26-01-04): `https://portal.ct.gov/occ/-/media/occ/april-2026-occ-ram-faq.pdf`
8. **CT Office of Consumer Counsel (OCC)** — *Electric bill changes* (rate alert index): `https://portal.ct.gov/occ/knowledge-base/articles/electricity/electric-bill-changes`
9. **CT PURA Press Release** — *PURA Announces Electric Rate Adjustments to Take Effect May 1* (April 22, 2026; Dockets 26-01-03 & 26-01-04): `https://portal.ct.gov/pura/press-releases/2026/pura-announces-electric-rate-adjustments-to-take-effect-may-1`
10. **CT PURA Press Release** — *PURA Establishes Five-Tier Low-Income Discount Rate for Gas Heating Customers* (November 4, 2026; Docket No. 26-02-06; confirms 5-tier electric LIDR for Eversource & UI): `https://portal.ct.gov/pura/press-releases/2026/pura-establishes-five-tier-low-income-discount-rate-for-gas-heating-customers`
11. **CT PURA** — *Payment Assistance Programs* (LIDR, MPP, New Start & BFP closure Oct 31, 2024, Winter/Medical Protection, Flexible Payment): `https://portal.ct.gov/pura/consumer-services/payment-assistance-programs`
12. **CT PURA** — *Supplier Handbook* (statutory/regulatory definitions & licensing): `https://portal.ct.gov/pura/electric/supplier-handbook`
13. **CT DSS / Heating Help** — *Connecticut Energy Assistance Program (CEAP)* (2026–2027 income limits & benefit amounts): `https://portal.ct.gov/heatinghelp/connecticut-energy-assistance-program-ceap`
14. **CT DSS / Heating Help** — *Utility Assistance Information*: `https://portal.ct.gov/heatinghelp/utility-assistance-information`
15. **CT DEEP** — *Shared Clean Energy Facilities (SCEF)* (PA 22-14, PA 24-31, PA 25-173, Docket No. 25-08-04 Year 7): `https://portal.ct.gov/deep/energy/shared-clean-energy-facilities/shared-clean-energy-facilities`
16. **CT General Assembly Office of Legislative Research (OLR)** — *Report 2013-R-0172: Chicago Electric Aggregation Initiative* (confirms CT municipal aggregation under § 16-245b is opt-in only): `https://www.cga.ct.gov/2013/rpt/pdf/2013-R-0172.PDF`
17. **CT Office of the Attorney General** — *AG Tong Announces Settlement With Public Power* (July 2022, $3M settlement & permanent market ban): `https://portal.ct.gov/ag/press-releases/2022-press-releases/ag-tong-announces-settlement-with-public-power`
18. **EnergizeCT Rate Board & `robots.txt`** — `https://www.energizect.com/rate-board/compare-energy-supplier-rates` and `https://www.energizect.com/robots.txt`
19. **Eversource `robots.txt`** — `https://www.eversource.com/robots.txt`
20. **U.S. Energy Information Administration (EIA) API v2** — `https://api.eia.gov/v2/electricity/retail-sales/data/` (2024–2026 CT residential monthly & annual retail sales, price, revenue, customers) and EIA Table 5.a (`https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`)
21. **OpenEI US Utility Rate Database (URDB)** — `https://api.openei.org/utility_rates`

---

## UNCONFIRMED

- **EnergizeCT Rate Board internal API / Terms of Use:** `https://www.energizect.com/rate-board/compare-energy-supplier-rates` returned **HTTP 403** behind Cloudflare Managed Challenge (`cf-mitigated: challenge`), preventing automated inspection of the rendered page, any underlying XHR/JSON endpoints, or Terms of Use clauses on automated data collection.
- **Exact 3rd/4th-decimal Standard Service supply rates & utility tariff PDFs:** CT OCC primary alerts publish Standard Service rates rounded to two decimals (Eversource 11.58¢ / 14.93¢; UI 11.95¢ / 15.65¢). Direct utility tariff summary PDFs could not be fetched automatically because `www.eversource.com/robots.txt` sets `Disallow: /docs/` and `www.uinet.com` returned HTTP/2 `INTERNAL_ERROR` / empty responses.
- **UI Rate R combined Public Benefits reconciliation & post-September 1, 2026 prudence adjustment:** CT OCC's *Understand your electric bill* page reports UI Rate R subcomponents summing to ~−3.44¢/kWh (SBC −1.3147¢, NBFMCC −2.8278¢, Renewable +0.10¢, CAM +0.60¢), whereas OCC's *April 2026 RAM FAQ* states UI's combined Public Benefits became a ~−1.3¢/kWh credit. Whether a September 1, 2026 prudence decision in Docket 26-01-04 or a different sub-rider grouping accounts for the difference could not be confirmed without UI's direct tariff sheet.
- **Exact Eversource Rate 7 and UI Rate RT (Time-of-Use) 2026 delivery/supply tariffs:** Could not be retrieved from primary utility PDFs due to `eversource.com/robots.txt` `/docs/` disallow and `uinet.com` HTTP/2 errors.
- **Exact PURA 5-tier electric LIDR income-bracket table, usage caps (800 / 1,200 kWh), and UI's exact 5-tier launch date:** While PURA's Nov 4, 2026 press release confirms the 5-tier electric LIDR covers both Eversource and UI and CT Heating Help confirms Eversource's 5%–50% range, the exact FPG/SMI bracket cutoffs, monthly kWh caps, and UI's reported August 3, 2026 transition date could not be verified directly in the underlying PURA Docket 17-12-03RE11 tariff sheets (`eversource.com/docs/` disallowed; `uinet.com` blocked).
- **Exact PURA docket citation for the 4-billing-cycle minimum fixed term and sign-up/monthly fee prohibitions:** The rules themselves are directly confirmed in CT OCC's Dec 17, 2026 Fact Sheet and Nov 18, 2026 Alert, but the underlying PURA decision docket number(s) were not directly retrieved.
- **Per-cycle switching frequency limits and voluntary residential account blocks / switch-holds:** Beyond the statutory remainder-of-billing-cycle stay upon returning to Standard Service (**C.G.S. § 16-244c(i)(6)**) and TPV/consent rules (**§ 16-245o(f)**), any additional PURA EDI switch-frequency limits or voluntary account-block features were not found in primary sources.
- **SCEF Year 7 (2026) exact Subscriber Savings Rate & competitive-supplier interaction:** Prior SCEF manuals set the credit at $0.025/kWh (2.5¢/kWh); whether Year 7 (Docket 25-08-04) maintained $0.025/kWh verbatim and whether Year 7 Subscriber Terms impose any restriction on non-hardship competitive supplier accounts could not be confirmed because Eversource and UI SCEF program manual PDFs were inaccessible.
