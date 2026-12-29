# New Jersey (NJ)

- **Research date:** 2026-12-24
- **Retail choice status:** Full residential retail electricity choice for all four investor-owned electric distribution companies (EDCs: PSE&G, JCP&L, ACE, RECO); excluded for New Jersey's 1 electric cooperative (Sussex Rural Electric Cooperative) and 9 municipal electric utilities.
- **Primary regulatory commission:** New Jersey Board of Public Utilities (NJBPU) — `https://www.nj.gov/bpu/`

---

## 1. Retail Electricity Choice Status

New Jersey has **full residential retail electricity choice** across its four NJBPU-regulated investor-owned Electric Distribution Companies (EDCs), established under the **Electric Discount and Energy Competition Act (EDECA)**, P.L. 1999, c. 23 (**N.J.S.A. 48:3-49 et seq.**), enacted February 9, 1999. Under EDECA, electric supply (generation and transmission) is unbundled from regulated local delivery; residential customers may buy electric supply from a BPU-licensed **Third-Party Supplier (TPS)**, participate in a local **Government Energy Aggregation (GEA)** program, or remain on utility default supply (**Basic Generation Service — Residential Small Commercial Pricing**, or **BGS-RSCP**).

### Included Investor-Owned Utilities (4 EDCs)
1. **Public Service Electric and Gas Company (PSE&G)** — northern/central NJ (largest EDC)
2. **Jersey Central Power & Light Company (JCP&L / FirstEnergy)** — northern, central, and coastal NJ
3. **Atlantic City Electric Company (ACE / Exelon)** — southern NJ
4. **Rockland Electric Company (RECO / Consolidated Edison — Orange & Rockland)** — portions of Bergen, Passaic, and Sussex Counties

### Excluded Utilities (Non-Choice Areas)
- **1 Member-Owned Electric Cooperative:** **Sussex Rural Electric Cooperative (Sussex REC)** — member-governed non-profit serving parts of Sussex County (and a small portion of NY); excluded from NJBPU retail choice, BGS auctions, and Universal Service Fund (USF) surcharges/benefits.
- **9 Municipal Electric Utilities:** Locally governed municipal departments that coordinate wholesale procurement through the New Jersey Public Power Authority (NJPPA) and are excluded from NJBPU retail choice, BGS auctions, and USF:
  1. City of Vineland Municipal Electric Utility
  2. Borough of Butler Electric Department
  3. Borough of Madison Electric Department
  4. Borough of South River Electric Department
  5. Borough of Park Ridge Electric Department
  6. Borough of Seaside Heights Electric Department
  7. Borough of Milltown Electric Department
  8. Borough of Lavallette Electric Department
  9. Borough of Pemberton Electric Department

### Low-Income / Assistance Customer Eligibility for Choice
Low-income and bill-assistance customers (Universal Service Fund [USF], LIHEAP, Lifeline, PAGE) in the 4 EDC territories are **not barred** from enrolling with a Third-Party Supplier or participating in a municipal Government Energy Aggregation (GEA) program. USF and LIHEAP credits are applied directly to the utility bill regardless of whether supply is provided by BGS or a TPS.

---

## 2. Retail Choice Details

### Official Shopping Portal & Machine-Readable Data Status
- **Official portal:** **NJ Power Switch** — `https://www.nj.gov/njpowerswitch/` (also linked from NJBPU's shopping guide at `https://www.nj.gov/bpu/commercial/shopping.html`).
  - *Domain note:* The legacy commercial domain `www.njpowerswitch.com` does **not** resolve (DNS failure verified 2026-12-24); all official shopping content is hosted under `nj.gov/njpowerswitch/`.
- **Live offer comparison & downloadable data:** **None.** Unlike PA Power Switch or Power to Choose (TX), New Jersey does **not** operate a live rate-comparison marketplace and does **not** publish downloadable CSV, JSON, XML, or API feeds of competitive supplier offers.
  - `https://www.nj.gov/njpowerswitch/suppliers/electric/` is a **static HTML directory** listing BPU-licensed electric suppliers, contact phone numbers, addresses, customer classes (`R`, `C`, `I`), EDC territories served (`ACE`, `JCPL`, `PSEG`, `RECO`), and external "Pricing Info" links pointing to each supplier's own website.
  - The same page links directly to each of the 4 EDCs' official **Price to Compare (PTC)** pages/PDFs.
- **Update frequency:** Static directory updated periodically by NJBPU (homepage meta `revised` header dates to 2020; supplier table updated intermittently without a published cadence).
- **robots.txt, WAF, and terms observations:**
  - `https://www.nj.gov/robots.txt` (checked 2026-12-24) does **not** disallow `/njpowerswitch/` or `/bpu/` (disallows only `/cgi-bin/...`, `/Support/`, `/treasury/treasdocuments/`, `/highereducation/higheddocs/`, and `/oag/secure-pdf/`).
  - `nj.gov` sits behind **Imperva/Incapsula** CDN (`x-cdn: Imperva`), and NJ Power Switch HTML pages carry `<meta name="ROBOTS" content="NOARCHIVE">`. Standard HTTP GET requests to `nj.gov/njpowerswitch/` and `nj.gov/bpu/` returned `HTTP 200`, while NJBPU's docket document server (`publicaccess.bpu.state.nj.us`) and `njcleanenergy.com` triggered Incapsula bot challenges on automated requests.

### Default Supply Price: Basic Generation Service (BGS-RSCP)

Default supply for residential customers is **BGS-RSCP** (Basic Generation Service — Residential Small Commercial Pricing), procured annually through a statewide descending-clock wholesale auction conducted by NERA Economic Consulting and certified by the NJBPU every February (`https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html`).

- **Laddered 3-year procurement:** Each February BGS-RSCP auction secures **one-third** of each EDC's residential/small-commercial load for a 3-year term starting **June 1** (so Energy Year June 1, 2026 – May 31, 2027 blends tranches from the 2024, 2025, and 2026 auctions). EDCs earn **zero profit** on BGS and pass wholesale costs directly through.
- **PJM capacity market context (2025 spike vs. 2026 moderation):**
  - The 24th annual BGS auction (certified **February 12, 2025**, effective June 1, 2025; `https://www.nj.gov/bpu/newsroom/2024/approved/20250212.html`) produced average residential total-bill increases of **17.23% to 20.20%** across the 4 EDCs, driven primarily by the July 2024 PJM Base Residual Auction capacity spike.
  - The 25th annual BGS auction (certified **February 12, 2026**, effective **June 1, 2026 – May 31, 2027**; `https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html`) kept residential bills relatively flat (**-1.8% to +1.6%** before credits), aided by the FERC-approved PJM capacity price collar (**$175/MW-day floor, $325/MW-day cap**).
- **2026 BGS-RSCP 3-Year Auction Closing Tranche Prices (certified Feb 12, 2026):**
  - **PSE&G:** `10.938 ¢/kWh` (28 tranches) — avg. 650 kWh bill impact: `-$3.23/mo` (`-1.8%`, $183.46 → $180.23)
  - **JCP&L:** `11.327 ¢/kWh` (15 tranches) — avg. 650 kWh bill impact: `+$2.23/mo` (`+1.6%`, $135.24 → $137.47)
  - **ACE:** `11.275 ¢/kWh` (8 tranches) — avg. 650 kWh bill impact: `+$0.22/mo` (`+0.11%`, $201.54 → $201.76)
  - **RECO:** `12.057 ¢/kWh` (2 tranches) — avg. 650 kWh bill impact: `-$1.17/mo` (`-0.7%`, $170.10 → $168.93)
- **Critical NJ structural note — Transmission is inside Supply (PTC):** In New Jersey, PJM Network Integration Transmission Service (NITS) and Transmission Enhancement Charges (TECs) are billed inside **BGS-RSCP / Price to Compare**, NOT inside regulated distribution delivery. Customers who switch to a TPS stop paying BOTH the utility's BGS Energy/Capacity charge AND the utility's Transmission charge (the TPS procures both generation and transmission from PJM).
- **Reset cadence:** Base BGS-RSCP energy/capacity rates reset **annually on June 1** (with seasonal Summer [June–September] and Winter [October–May] blocks); Transmission charges reset upon FERC PJM NITS/TEC changes; BGS Reconciliation Charges reset **quarterly** for PSE&G (as of June 1, 2021) and **semiannually** (June 1 and October 1) for ACE.

#### Current Residential Price to Compare (PTC) — Effective Late 2026 (Through May 31, 2027)

*All rates include NJ 6.625% Sales and Use Tax (SUT) unless otherwise noted. Summer = June–September; Winter = October–May.*

| Utility (Rate Class) | Effective Date | Summer PTC (incl. SUT) | Winter PTC (incl. SUT) | Transmission Included in PTC? | BGS Reconciliation Charge | Primary Source |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PSE&G** (Rate RS) | Oct 1, 2026 (Reconcil. thru Feb 2027) | **0–600 kWh:** `$0.195549/kWh` (`$0.126743` energy + `$0.068806` trans.)<br>**>600 kWh:** `$0.205045/kWh` (`$0.136239` energy + `$0.068806` trans.) | **All kWh:** `$0.197926/kWh` (`$0.129120` energy + `$0.068806` trans.) | **Yes** (`$0.068806/kWh` incl. SUT; `$0.064531` excl. SUT) | `$0.000000/kWh` (Mar 2026–Feb 2027) | PSE&G Electric PTC PDF (`electric-ptc-website--2026-10-01.ashx`), Tariff No. 17 Sheets 75–76 & Dec 2026 Reconciliation PDF |
| **JCP&L** (Rate RS) | Dec 1, 2026 | **1–600 kWh:** `$0.150118/kWh` (`$0.128815` energy + `$0.021303` trans.)<br>**>600 kWh:** `$0.159343/kWh` (`$0.138040` energy + `$0.021303` trans.) | **All kWh:** `$0.162488/kWh` (`$0.141185` energy + `$0.021303` trans.) | **Yes** (`$0.021303/kWh` incl. SUT = `$0.017244` base + TECs eff. Oct 1, 2026) | `$0.000000/kWh` | JCP&L Price to Compare PDF (`PriceToCompare.pdf`, updated Dec 7, 2026) & Tariff BPU No. 14 Part III |
| **RECO** (SC No. 1 — Bergen County) | Jun 1, 2026 – May 31, 2027 | **0–600 kWh:** `$0.12455/kWh`<br>**>600 kWh:** `$0.21934/kWh` | **All kWh:** `$0.18425/kWh` | **Yes** (embedded in SC No. 1 PTC; excl. BGS Reconcil.) | Excluded from PTC table (`UNCONFIRMED` exact Dec 2026 value) | RECO NJ Price to Compare PDF (`price-to-compare-nj.pdf`) |
| **RECO** (SC No. 1 — Passaic & Sussex Counties) | Jun 1, 2026 – May 31, 2027 | **0–600 kWh:** `$0.10646/kWh`<br>**>600 kWh:** `$0.20125/kWh` | **All kWh:** `$0.16616/kWh` | **Yes** (embedded in SC No. 1 PTC; excl. BGS Reconcil.) | Excluded from PTC table (`UNCONFIRMED` exact Dec 2026 value) | RECO NJ Price to Compare PDF (`price-to-compare-nj.pdf`) |
| **ACE** (Rate RS) | Jun 1, 2026 – May 31, 2027 *(partial — see UNCONFIRMED)* | **BGS Energy only:** `$0.140672/kWh` *(total PTC incl. 2026 Trans./TEC/Reconcil. `UNCONFIRMED`; see note)* | **BGS Energy only:** `$0.130325/kWh` (≤750 kWh) / `$0.140300/kWh` (>750 kWh) *(total PTC `UNCONFIRMED`)* | **Yes** (ACE Sheet No. 6 confirms TPS customers are not billed BGS or Transmission; 2024/2025 base Transmission was `$0.041092/kWh` + TECs) | Jun 1, 2025 Sheet 60a was `$0.004652/kWh` *(late-2026 update `UNCONFIRMED`)* | ACE Tariff BPU NJ No. 11 Section IV (Jul 1, 2025) & NJBPU Docket `document_id=1424694` (blocked by WAF on direct fetch) |

*Upcoming 2027 reset:* Next BGS-RSCP rates will be set in the February 2027 BGS auction and take effect **June 1, 2027** (no January 2027 base BGS reset occurs in NJ, though PSE&G's BGS Reconciliation Charge is already posted at `$0.000000/kWh` through February 2027).

### Switching Rules
Governed by **N.J.S.A. 48:3-85**, **N.J.A.C. 14:4-2** (Energy Anti-Slamming), and **N.J.A.C. 14:4-7** (Retail Choice Consumer Protection):
- **Enrollment verification (`N.J.A.C. 14:4-2.3`):** Change orders must be sent via EDI and verified by wet ink signature, electronic signature/internet enrollment, independent/TPS audio recording of the full call, or valid opt-out GEA documentation.
- **LDC confirmation & rescission window (`N.J.A.C. 14:4-2.6` & `14:4-7.6(b)4`):**
  - The LDC must send a written confirmation notice **within 1 business day** of receiving a TPS change order (`N.J.A.C. 14:4-2.6(b)`).
  - Residential customers have a minimum of **7 calendar days from the date of the LDC confirmation notice** to contact their LDC and rescind the switch (`N.J.A.C. 14:4-2.6(c)`).
  - Under **`N.J.A.C. 14:4-7.6(b)4`**, a residential TPS contract is **not legally binding** until the 7-day confirmation period expires without rescission.
- **Switch timing & per-cycle limits:** Switches occur **on-cycle only** on the customer's scheduled meter-read date. Per EDC tariffs (e.g., PSE&G Tariff No. 17, Sheet No. 96, Special Provision `(c-2)`), the TPS must submit the change order **at least 13 days before the customer's scheduled meter-read date** to take effect on that read date; otherwise it takes effect on the following month's meter-read date. Customers are limited to **1 TPS per account per billing cycle**, and the selection remains in effect for the entire billing month.
- **Switching fees & minimum stay on BGS:** **No utility fee** to start, stop, or switch supply (`N.J.A.C. 14:4-7.6(e)`). **No minimum stay** or hold period applies to residential customers returning to utility BGS-RSCP default service (unlike large commercial BGS-CIEP elections, which have an annual January election window for June 1).
- **Slamming protections (`N.J.A.C. 14:4-2.7` & `14:4-2.8`):** Disputed TPS charges are frozen upon complaint to NJBPU; TPS must produce authorization records within 10 business days; slammed customers owe no more than they would have paid without the unauthorized switch.
- **Account blocks / switch-holds:** Whether NJ EDCs offer a voluntary customer-initiated "supplier switch block/freeze" mechanism is `UNCONFIRMED` in NJBPU rules (NJ relies on `N.J.A.C. 14:4-2.3` verification and the 7-day rescission notice).

### Early Termination Fees (ETFs) & Contract Protections
- **Early termination fees (`N.J.A.C. 14:4-7.6(b)3` & `(e)`):** NJ has **no statutory dollar cap** on residential ETFs, but any ETF and the exact conditions under which it applies must be clearly and conspicuously disclosed in the contract and the 1-page TPS Contract Summary.
- **Mandatory penalty-free termination exceptions (`N.J.A.C. 14:4-7.6(f)`):** Every residential TPS contract must explicitly allow the customer to terminate **without penalty on 48 hours' notice** upon:
  1. **Relocation** (within or outside the LDC's franchise territory);
  2. **Disability** rendering the customer of record unable to pay; or
  3. **Death** of the customer of record.
- **Standardized TPS Contract Summary (`N.J.A.C. 14:4-7.6A`):** Suppliers serving residential (or ≤50 kW commercial) customers must provide a single-page (8.5"×11", ≥12-pt font) plain-language **TPS Contract Summary** at enrollment and renewal, stating in **12-point boldface** whether the rate is fixed or variable, explaining how weather affects variable rates, and offering a Spanish version on request.
- **Variable rates & term caps:** NJ does **not** ban residential variable-rate contracts or cap contract term length. However, variable-rate contracts must state a "clear and unambiguous statement of the precise mechanism or formula by which the price will be determined" (`N.J.A.C. 14:4-7.6(b)2`), and a TPS must give at least **30 days' written notice** before terminating service to a residential customer (`N.J.A.C. 14:4-7.6(b)5, (i)`).
- **Anti-auto-renewal-spike rule (`N.J.A.C. 14:4-7.6(j)–(l)`):**
  - TPS must notify the customer **at least 30 days prior** to contract end (`(k)`).
  - If the TPS does **not** obtain affirmative written signature or `N.J.A.C. 14:4-2.3(c)` verification for renewal, the contract continues **month-to-month under the current terms, conditions, and pricing** (`(j)`).
  - Unilateral **"material change notices"** altering price, contract length, or deliverability without affirmative customer authorization are **prohibited**, except changes required by operation of law such as SUT updates (`(l)`).

### Government Energy Aggregation (GEA)
- **Statutory & regulatory authority:** **N.J.S.A. 48:3-93.1 et seq.** and **N.J.A.C. 14:4-6**.
- **Structure:** **Opt-out** for residential customers (who are on utility BGS default service; customers already on an individual TPS contract are excluded unless they opt in) and **opt-in** for non-residential customers.
- **Opt-out & exit rights (`nj.gov/njpowerswitch/gea/` & `N.J.A.C. 14:4-6`):**
  - Residents have **30 calendar days** from the postmark date of the municipal opt-out notice to opt out before enrollment.
  - Once enrolled, residential customers may **leave the GEA program at any time without penalty** (effective in 1–2 billing cycles depending on meter-read date).
  - LDC confirmation notices under `N.J.A.C. 14:4-2.6(d)` must explicitly state that the switch is being made via a municipal/county GEA program.
- **Strict price cap vs. BGS & renewable exception (`N.J.A.C. 14:4-6.9(b), (e), (g)`):**
  - A GEA contract for residential customers **cannot exceed the LDC's BGS benchmark price** at contract award, **EXCEPT** under `N.J.A.C. 14:4-6.9(g)` if **both** conditions are met:
    1. The electricity contains a higher percentage of **Class I and Class II renewable energy** than NJ's mandatory Renewable Portfolio Standards (`N.J.A.C. 14:8-2`); **and**
    2. The municipality explicitly discloses in its residential opt-out notice letter that a rate higher than the BGS benchmark is under consideration.
- **Prevalence & official list:** Over 130 NJ municipalities have historically enacted GEA ordinances, though active participation fluctuates with wholesale/BGS spreads. NJBPU provides GEA guidance and sample notices at `https://www.nj.gov/njpowerswitch/gea/`, but does **not** publish a live, centralized machine-readable list or feed of active GEA rates.

### Official Switcher Savings / Overpayment Findings
- **No statewide annual aggregate overpayment report:** Unlike Massachusetts (AG), Connecticut (OCC), or Maine (OPA), neither NJBPU nor the NJ Division of Rate Counsel publishes an annual statewide dollar total comparing aggregate residential TPS payments to BGS (`UNCONFIRMED` — no official statewide aggregate figure published).
- **Official regulatory warnings & enforcement:**
  - **NJ Division of Rate Counsel:** Director Stefanie A. Brand's May 8, 2014 testimony before the Assembly Telecommunications and Utilities Committee (`https://www.nj.gov/rpa/docs/Remarks_of_Rate_Counsel_Director_Stefanie_Brand-Third-Party_Energy_Suppliers_Rising_Costs_of_Utility_Bills.pdf`) documented widespread complaints of residential customers on third-party variable-rate contracts experiencing sudden, severe bill spikes far above utility BGS rates (which are shielded by 3-year laddered contracts).
  - **NJ Attorney General / Division of Consumer Affairs:** Enforced NJ's Consumer Fraud Act and EDECA against deceptive TPS marketing, including a **$5.28 million** settlement with **Palmco Power NJ, LLC / Palmco Energy NJ, LLC** resolving allegations of deceptive sales practices and charging variable rates far above promised savings (`https://www.njoag.gov/third-party-energy-suppliers-palmco-power-nj-llc-and-palmco-energy-nj-llc-enter-into-5-28-million-settlement-with-the-state-to-resolve-allegations-that-they-engaged-in-deceptive-sale-practices/`).
  - **NJBPU Consumer Protection Rulemaking:** NJBPU continues active oversight of retail choice rules (e.g., Docket No. EX25040201 noted in Rate Counsel filings).

---

## 3. Utilities & Bill-Lowering Options (Non-Choice Areas & IOU Optional Rates)

### Non-Choice Utilities (1 Co-op + 9 Municipal Utilities)
Customers of **Sussex Rural Electric Cooperative** and the **9 municipal electric utilities** (Vineland, Butler, Madison, South River, Park Ridge, Seaside Heights, Milltown, Lavallette, Pemberton) cannot shop for third-party electric suppliers and do not participate in NJBPU BGS auctions or USF. Their rates are set locally by co-op boards or municipal councils (many coordinate wholesale supply via the NJ Public Power Authority).
- **Sussex Rural Electric Cooperative (`sussexrec.com`):** Reported residential rate structure consists of a high fixed System Connection Fee (`$46.92/month`) plus a flat energy charge (`$0.1508948/kWh`) and variable Power Cost Adjustment (`$0.0000/kWh`), without a standard residential TOU schedule *(exact 2026 effective date and full tariff PDF `UNCONFIRMED` — direct URL did not resolve cleanly)*.
- **Municipal utility bill assistance:** While municipal electric customers are excluded from USF, they remain eligible for federal **LIHEAP**, **Lifeline** ($225/yr), **NJ SHARES** municipal utility grants (for partnering municipalities), and local payment plans.

### IOU Optional Rate Plans & Bill-Lowering Options (4 Regulated EDCs)
Households served by the 4 IOUs can lower bills without (or alongside) switching suppliers through optional utility rate schedules, budget billing, and community solar:
- **PSE&G Optional Residential Schedules (Tariff B.P.U.N.J. No. 17, eff. Oct 1, 2026):**
  - **Rate Schedule RS-TOU 3P (Three-Period Time-of-Use):** Same `$6.00/mo` Service Charge (incl. SUT). On-Peak = **4 PM – 9 PM weekdays** (excl. PJM holidays); Off-Peak = **Midnight – 6 AM**; Mid-Peak = all other hours.
    - *Delivery Distribution (incl. SUT):* Off-Peak `$0.021629/kWh` year-round; Mid-Peak `$0.043258/kWh` year-round; On-Peak `$0.213502/kWh` summer / `$0.156754/kWh` winter.
    - *BGS-RSCP Supply + Transmission (incl. SUT):* Off-Peak `$0.066905/kWh` summer / `$0.073783/kWh` winter (`$0.000000` transmission!); Mid-Peak `$0.216347/kWh` summer / `$0.210191/kWh` winter; On-Peak `$0.383764/kWh` summer / `$0.219383/kWh` winter. Massive overnight discount (`~8.9–9.5 ¢/kWh` combined distribution+supply off-peak) ideal for EV charging!
  - **Rate Schedule RHS (Residential Heating Service):** Lower winter >600 kWh distribution (`$0.028938/kWh` incl. SUT) and lower BGS transmission (`$0.035413/kWh` incl. SUT).
  - **Rate Schedule RLM (Residential Load Management TOU):** On-Peak 7 AM–9 PM weekdays; Off-Peak all other hours (`$0.000000` off-peak BGS transmission).
  - **Equal Payment Plan (Budget Billing)** & **Multifamily/Residential EV Charging** provisions.
- **JCP&L Optional Residential Schedules (Tariff BPU No. 14 Part III, eff. Oct 1 / Dec 1, 2026):**
  - **Service Classification RT (Residential Time-of-Day, Sheet No. 6, eff. Oct 1, 2026):** Customer Charge `$8.07/mo` (incl. SUT); Distribution On-Peak `$0.060029/kWh` summer / `$0.044094/kWh` winter, Off-Peak `$0.028041/kWh` year-round; BGS PTC (eff. Dec 1, 2026, incl. SUT & `$0.021303` transmission): On-Peak `$0.200434/kWh` summer / `$0.196821/kWh` winter, Off-Peak `$0.114423/kWh` summer / `$0.122493/kWh` winter.
  - **Service Classification RGT (Residential Geothermal & Heat Pump)** and **Off-Peak / Controlled Water Heating** special provisions (Sheet No. 3–5).
  - **Rider EV ("EV Driven", Sheet No. 68–71):** Smart Level 2 charger & utility make-ready incentives (up to `$5,500` utility make-ready for residential customers; `www.jcp-l.com/evdriven`).
- **Atlantic City Electric (ACE):**
  - **Electric Vehicle BGS Off-Peak Credit (Section IV, Sheet No. 6):** BGS residential customers may enroll for a net off-peak BGS energy credit exclusively for EV charging, issued twice yearly by check. (Note: legacy `RS-TOU-D` was eliminated in 2003.)
- **Rockland Electric Company (RECO):**
  - **SC No. 1 Residential TOD** and **SC No. 3 Residential TOD:** Verified June 1, 2026 – May 31, 2027 off-peak PTC as low as `$0.10875–$0.12619/kWh` (Bergen) and `$0.09066–$0.10810/kWh` (Passaic/Sussex), vs. peak `$0.24059–$0.36342/kWh`.
- **Community Solar (all 4 IOUs):** Guaranteed ≥15% bill credit discount on utility-consolidated bill (see Section 5).
- **Equal Payment Plan / Budget Billing:** Available from all 4 IOUs to smooth seasonal summer/winter spikes.

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Critical Structural Rules for New Jersey Bills
1. **Transmission is in Supply (PTC), NOT Delivery:** Across all four NJ EDCs (verified directly in PSE&G Sheet 76/95, JCP&L Sheet 3/42, ACE Sheet 6, and RECO PTC), PJM transmission charges (NITS + FERC Transmission Enhancement Charges) are bundled into BGS / Price to Compare. Delivery charges consist of the fixed monthly Customer/Service Charge, seasonal/tiered Distribution kWh rates, and non-bypassable public policy/infrastructure riders.
2. **NJ 6.625% Sales and Use Tax (SUT) APPLIES to Residential Electricity:** Under **N.J.S.A. 54:32B-3** and the energy tax reform statutes (**P.L. 1997, c. 162**, as amended by **P.L. 2016, c. 57**), residential electricity sales (both delivery and supply) are subject to New Jersey's **6.625% SUT** (unlike residential heating oil/propane). By law, utilities embed the `1.06625` multiplier directly into all published tariff rates rather than printing a separate sales tax line item (verified in JCP&L Rider SUT Sheet 61, PSE&G Tariff No. 17, and ACE Sheet 6).
3. **Corporation Business Tax (CBT):** Embedded in base delivery rates under P.L. 1997, c. 162.
4. **Zero Emission Certificate (ZEC) Charge (`L. 2018, c. 16`):** Statutory `$0.004000/kWh` nuclear support charge; as of late 2026, both PSE&G and JCP&L tariffs show a **negative credit of `($0.004265)/kWh` incl. SUT** (`($0.004000)` excl. SUT) to return excess ZEC collections to ratepayers!

### Largest 3 Investor-Owned Utilities: Residential Delivery Tariffs

#### 1. PSE&G — Rate Schedule RS (Residential Service)
- **Primary source:** B.P.U.N.J. No. 17 Electric, effective **October 1, 2026** (`https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/electric-tariff-17-cefev-iap-nits-usf-effective-20261001.ashx`).
- **Fixed monthly Service Charge (Sheet 93):** `$5.63/month` excl. SUT / **`$6.00/month` incl. SUT**
- **Base Distribution + Infrastructure Improvement Program (IIP) Charges (Sheet 93 & Sheet 70, eff. Oct 1, 2026):**
  - **Winter (Oct–May), all kWh:** `$0.045680/kWh` excl. SUT / **`$0.048706/kWh` incl. SUT** (includes `$0.000317` CEF-EV + `$0.000616` IAP)
  - **Summer (Jun–Sep), first 600 kWh:** `$0.078649/kWh` excl. SUT / **`$0.083859/kWh` incl. SUT** (includes `$0.000554` CEF-EV + `$0.001080` IAP)
  - **Summer (Jun–Sep), >600 kWh:** `$0.082470/kWh` excl. SUT / **`$0.087934/kWh` incl. SUT**
- **Delivery Riders (combined on bill per Sheet 94):**
  - **Societal Benefits Charge (SBC, Sheet 57, eff. Oct 1, 2026):** `$0.009794/kWh` excl. SUT / **`$0.010443/kWh` incl. SUT** (Social Programs, EE/RE, MGP w/ 5.8327% losses + `$0.002692` USF + `$0.000671` Lifeline)
  - **Non-Utility Generation Charge (NGC, Sheet 60, eff. Jun 1, 2026):** `($0.000061)/kWh` excl. SUT / **`($0.000065)/kWh` incl. SUT** (St. Lawrence NYPA credit)
  - **Zero Emission Certificate Recovery Charge (ZEC, Sheet 61, eff. Jun 1, 2026):** `($0.004000)/kWh` excl. SUT / **`($0.004265)/kWh` incl. SUT** (return of excess collections)
  - **Solar Pilot Recovery Charge (SPRC, Sheet 64, eff. Apr 1, 2026):** **`$0.000000/kWh`**
  - **Green Programs Recovery Charge (GPRC, Sheet 65, eff. Jun 1, 2025):** `$0.007549/kWh` excl. SUT / **`$0.008049/kWh` incl. SUT** (TREC, CEF-EE, SuSI, CSEP, Solar Loan/Investment)
  - **Conservation Incentive Program (CIP, Sheet 66, eff. Feb 1, 2026):** `($0.000215)/kWh` excl. SUT / **`($0.000229)/kWh` incl. SUT**
  - **COVID-19 Cost Recovery Charge (Sheet 67, eff. Jun 1, 2026):** `$0.000402/kWh` excl. SUT / **`$0.000429/kWh` incl. SUT**
  - **Tax Adjustment Credit (TAC, Sheet 69, eff. Oct 15, 2024):** `($0.007281)/kWh` excl. SUT / **`($0.007763)/kWh` incl. SUT**
  - *Net sum of PSE&G RS delivery riders (incl. SUT):* **`+$0.006599/kWh`**
- **Total PSE&G RS Non-Supply Volumetric Delivery (incl. SUT):**
  - **Winter:** **`$0.055305/kWh`** (`5.53 ¢/kWh`) + `$6.00/mo`
  - **Summer ≤600 kWh:** **`$0.090458/kWh`** (`9.05 ¢/kWh`) + `$6.00/mo`
  - **Summer >600 kWh:** **`$0.094533/kWh`** (`9.45 ¢/kWh`) + `$6.00/mo`
- **All-in PSE&G RS Full-Service Total (Delivery + BGS-RSCP Supply/Trans., incl. SUT, eff. Oct 1, 2026):**
  - **Winter:** **`$0.253231/kWh`** (`25.32 ¢/kWh`) + `$6.00/mo`
  - **Summer ≤600 kWh:** **`$0.286007/kWh`** (`28.60 ¢/kWh`) + `$6.00/mo`
  - **Summer >600 kWh:** **`$0.299578/kWh`** (`29.96 ¢/kWh`) + `$6.00/mo`
- **Transmission location:** **In Supply / BGS-RSCP** (`$0.068806/kWh` incl. SUT).

#### 2. JCP&L (FirstEnergy) — Service Classification RS (Residential Service)
- **Primary source:** BPU No. 14 Electric — Part III, effective **December 1, 2026** (`https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/New%20Jersey/tariffs/BPU%2014%20Part%20III%20-%20%20Eff%2012-1-2026%201.pdf`).
- **Fixed monthly Customer Charge (Sheet 3, eff. Jul 15, 2026):** **`$4.27/month` incl. SUT & CBT**
- **Base Distribution Charges (Sheet 3, eff. Jul 15, 2026, incl. SUT & CBT):**
  - **Winter (Oct–May), all kWh:** **`$0.033061/kWh`**
  - **Summer (Jun–Sep), first 600 kWh:** **`$0.020182/kWh`**
  - **Summer (Jun–Sep), >600 kWh:** **`$0.079810/kWh`**
- **Delivery Riders (incl. SUT):**
  - **Rider SBC (Sheet 50, eff. Oct 1, 2026):** `$0.007951` excl. SUT / **`$0.008476/kWh` incl. SUT** (DSF `$0.003528` + RAC `$0.000859` + UNC `$0.000504` + USF `$0.003585`)
  - **Rider NGC (Sheet 47, eff. Oct 1, 2026):** `$0.000293` excl. SUT / **`$0.000312/kWh` incl. SUT**
  - **Rider RRC (RGGI Recovery Charge, Sheet 62, eff. Jan 1, 2025):** `$0.004435` excl. SUT / **`$0.004729/kWh` incl. SUT** (SREC, TREC, SuSI, EE&C, EE&C2)
  - **Rider ENJ (EnergizeNJ IIP, Sheet 66, eff. Oct 1, 2026):** **`$0.000135/kWh` incl. SUT**
  - **Rider LRAM (Lost Revenue Adjustment, Sheet 67, eff. Feb 1, 2026):** **`$0.000971/kWh` incl. SUT**
  - **Rider CRC (COVID-19 Recovery, Sheet 72, eff. Oct 1, 2026):** `$0.000336` excl. SUT / **`$0.000358/kWh` incl. SUT**
  - **Rider ZEC (Sheet 64):** `($0.004000)` excl. SUT / **`($0.004265)/kWh` incl. SUT** (credit)
  - *Net sum of JCP&L RS delivery riders (incl. SUT):* **`+$0.010716/kWh`**
- **Total JCP&L RS Non-Supply Volumetric Delivery (incl. SUT):**
  - **Winter:** **`$0.043777/kWh`** (`4.38 ¢/kWh`) + `$4.27/mo`
  - **Summer ≤600 kWh:** **`$0.030898/kWh`** (`3.09 ¢/kWh`) + `$4.27/mo`
  - **Summer >600 kWh:** **`$0.090526/kWh`** (`9.05 ¢/kWh`) + `$4.27/mo`
- **All-in JCP&L RS Full-Service Total (Delivery + BGS-RSCP Supply/Trans., incl. SUT, eff. Dec 1, 2026):**
  - **Winter:** **`$0.206265/kWh`** (`20.63 ¢/kWh`) + `$4.27/mo`
  - **Summer ≤600 kWh:** **`$0.181016/kWh`** (`18.10 ¢/kWh`) + `$4.27/mo`
  - **Summer >600 kWh:** **`$0.249869/kWh`** (`24.99 ¢/kWh`) + `$4.27/mo`
- **Transmission location:** **In Supply / BGS-RSCP** (`$0.021303/kWh` incl. SUT = `$0.017244` base + TEC surcharges).

#### 3. Atlantic City Electric (ACE / Exelon) — Rate Schedule RS (Residential Service)
- **Primary source:** BPU NJ No. 11 Electric Service — Section IV, effective **July 1, 2025** (`https://www.atlanticcityelectric.com/cdn/assets/v3/assets/blt407b5f1850a51a1b/blt433389f747df102f/6865b21243e27fd3754fa950/NJ_Tariff_Section_IV_EFF_7.1.25_Elec_Rate_Mit.pdf?branch=prod_alias`). *(Note: ACE's current tariff webpage is a JS-rendered SPA; any 2026 rider revisions after July 1, 2025 are marked `UNCONFIRMED`.)*
- **Fixed monthly Customer Charge (Sheet 5, eff. Sep 1, 2024):** **`$6.75/month` incl. SUT & CBT**
- **Base Distribution Rates (Sheet 5, eff. Sep 1, 2024, incl. SUT & CBT):**
  - **Winter (Oct–May), all kWh:** **`$0.074735/kWh`** (first block ≤500 kWh and excess both `$0.074735`)
  - **Summer (Jun–Sep), ≤750 kWh:** **`$0.082119/kWh`**
  - **Summer (Jun–Sep), >750 kWh:** **`$0.096411/kWh`**
- **Delivery Riders (incl. SUT, per July 1, 2025 Section IV filing):**
  - **Rider SBC (Sheet 58, eff. Jun 1, 2025):** **`$0.009300/kWh`** (Clean Energy `$0.003269` + Uncollectible `$0.003062` + USF `$0.002212` + Lifeline `$0.000757`)
  - **Rider RGGI (Sheet 64, eff. Jun 1, 2025):** **`$0.007121/kWh`** (TREC `$0.002325` + EE `$0.003598` + SuSI `$0.001155` + CSEP `$0.000043`)
  - **Rider IIP (Sheet 68):** **`$0.001711/kWh`**
  - **Rider CIP (Sheet 69):** **`$0.008859/kWh`**
  - **Rider ZEC (Sheet 67):** **`$0.000000/kWh`** *(2026 excess ZEC credit if any: `UNCONFIRMED`)*
  - **Rider SEC (TBC & MTC-Tax, Sheet 56):** **`$0.000000/kWh`**; **Rider EDIT (Sheet 66):** **`$0.000000/kWh`**; **Rider NGC:** `UNCONFIRMED` exact late-2026 value.
- **Transmission location:** **In Supply / BGS-RSCP** (Sheet 6 explicitly states: *"A customer who receives electric supply from a third party supplier will not be billed the Basic Generation Service Charges or the Transmission Service Charges."* Base Transmission Rate on Sheet 5 was `$0.041092/kWh` + Rider BGS TEC surcharges).

### EIA Benchmarks for New Jersey
- **Average Residential Retail Electricity Price:**
  - **2026 Year-to-Date (through October 2026):** **`24.09 ¢/kWh`** (vs. `22.42 ¢/kWh` YTD Oct 2025) — *EIA Electric Power Monthly, Table 5.6.B* (October 2026 single-month average: **`23.36 ¢/kWh`** vs. `22.49 ¢/kWh` in Oct 2025, *Table 5.6.A*).
  - **2025 Annual Average:** **`22.48 ¢/kWh`** (reflecting the June 2025 PJM capacity-driven BGS jump).
  - **2024 Annual Average:** **`19.34 ¢/kWh`** (*EIA Form 861*: 3,735,638 residential customers; 29,692,962 MWh sales; $5,743,701 thousand revenue).
- **Average Monthly Residential Usage:**
  - **2024 Annual (EIA Table 5.a / Form 861):** **`~662 kWh/month`** (29,692,962 MWh ÷ 3,735,638 customers ÷ 12 = `662.4 kWh/mo`; average monthly bill `$128.13/month`).
  - **2025 Estimate:** `~670 kWh/month` (~`$150.59/month` average bill; exact final 2025 EIA Table 5.a PDF `UNCONFIRMED` due to EIA HTTP 403 block on direct download).

### Free Machine-Readable Sources for Ongoing Updates
1. **Utility Tariff & PTC PDFs (direct automated fetch works for 3 of 4 EDCs):**
   - **PSE&G:** `https://nj.pseg.com/aboutpseg/regulatorypage/electrictariffs` and `https://nj.pseg.com/aboutpseg/regulatorypage/pricetocompare` (direct PDF downloads via `/-/media/pseg/...ashx`, no WAF block).
   - **JCP&L:** `https://www.firstenergycorp.com/customer_choice/new_jersey/price_to_compare.html` (`PriceToCompare.pdf`) and `https://www.firstenergycorp.com/content/customer/regulatory/nj-tariffs.html` (direct PDF downloads, no WAF block).
   - **RECO:** `https://www.oru.com/-/media/files/oru/documents/saveenergyandmoney/shop-for-energy-money/how-to-choose-your-energy-service-company-esco/price-to-compare-nj.pdf` (direct PDF download).
   - **ACE:** `https://www.atlanticcityelectric.com/my-account/my-service/rates-and-tariffs/new-jersey-tariffs` (JS-rendered SPA; direct PDF asset URLs change hash tokens on each update).
2. **NJBPU BGS Auction Results & Board Orders:** `https://www.nj.gov/bpu/newsroom/` and `https://www.nj.gov/bpu/pdf/boardorders/` (February annual BGS certification press releases & June/August bill credit orders).
3. **EIA API v2:** `https://api.eia.gov/v2/electricity/retail-sales/` (free API key from `eia.gov/opendata/`; provides monthly and annual NJ residential price, sales, customers, and revenue in JSON).
4. **OpenEI Utility Rate Database (URDB):** `https://api.openei.org/utility_rates` (free API key from NREL; community-maintained JSON tariff structures for PSE&G, JCP&L, ACE, RECO — always cross-verify against utility PDFs for rider changes).

---

## 5. Discounts and Bill Assistance Programs

### Income Guidelines Reference (FY2027, Effective Oct 1, 2026)
Verified from NJ Department of Community Affairs (`https://www.nj.gov/dca/dhcr/offices/USFHEA_factsheet.shtml`) and NJBPU (`https://www.nj.gov/bpu/assistance/programs/`):
- **USF & LIHEAP (60% of State Median Income [SMI]):**
  - 1 person: `$4,273/mo` (`$51,273/yr`) | 2 persons: `$5,587/mo` (`$67,049/yr`) | 3 persons: `$6,902/mo` (`$82,825/yr`) | 4 persons: `$8,217/mo` (`$98,602/yr`) | 5 persons: `$9,532/mo` (`$114,378/yr`) | 6 persons: `$10,846/mo` (`$130,154/yr`). Add `$246/mo` (`$2,952/yr`) per person above 12.
- **PAGE (Moderate-Income Tier):**
  - 1 person: `$7,121/mo` (`$85,455/yr`) | 2 persons: `$9,312/mo` (`$111,749/yr`) | 3 persons: `$11,504/mo` (`$138,043/yr`) | 4 persons: `$13,695/mo` (`$164,337/yr`) | 5 persons: `$15,886/mo` (`$190,631/yr`) | 6 persons: `$18,077/mo` (`$216,925/yr`).
- **Lifeline (PAAD Limits):** Single `< $54,943/yr`; Married `< $62,390/yr` (or SSI recipient).

### Program-by-Program Breakdown

1. **Universal Service Fund (USF)** — *NJ DCA & NJBPU* (`https://www.nj.gov/dca/dhcr/offices/usf.shtml`, `https://www.nj.gov/dca/dhcr/faq/index.shtml`)
   - **(a) Who qualifies:** Residential customers of the 7 NJBPU-regulated gas/electric utilities (PSE&G, JCP&L, ACE, RECO, NJNG, ETG, SJG; **municipal utilities excluded**) with gross income **≤ 60% SMI** who spend **>2% of income on electricity**, **>2% on natural gas**, or **>4% on all-electric heat**. No SSN required. Households applying for SNAP, PAAD, or Lifeline are automatically screened.
   - **(b) Savings:** Monthly utility bill credit designed to cap energy burden at **2% electric / 2% gas / 4% all-electric** (after accounting for LIHEAP/Lifeline). Benefits range from a **minimum of $20/month** (even if below the 2%/4% burden threshold) to a **maximum of $200/month ($240–$2,400/year)** combined for gas and electric.
   - **(c) Combinable with TPS?** **Yes.** Credit is applied directly to the regulated utility bill regardless of supplier choice.
   - **(d) How to apply:** Year-round online at `https://dcaid.dca.nj.gov/en-US/` (shares application with LIHEAP), via local application agency, or call **1-800-510-3102** / **1-866-240-1347** / email `utilityhelp@nj211.org`.

2. **USF-Fresh Start (Arrearage Forgiveness)** — *Utilities & NJBPU* (`https://www.nj.gov/dca/dhcr/faq/index.shtml`)
   - **(a) Who qualifies:** Newly enrolled USF customers with an overdue balance of **$60 or more** at enrollment. Effective October 1, 2024, eligible **once every 5 years**.
   - **(b) Savings:** **100% forgiveness** of pre-USF overdue balance earned at **1/12 per month** over 12 months when the customer pays current monthly charges on time and in full. The Fresh Start arrearage is set aside and cannot trigger shutoff during participation.
   - **(c) Combinable with TPS?** **Yes** (administered by the EDC on the customer's utility bill).
   - **(d) How to apply:** **Automatic enrollment** by the utility upon USF approval; no separate application.

3. **LIHEAP / HEAP (Low-Income Home Energy Assistance Program)** — *NJ DCA* (`https://www.nj.gov/bpu/assistance/programs/`)
   - **(a) Who qualifies:** Households at **≤ 60% SMI** (including renters with heat in rent) for heating, medically necessary cooling, or emergency crisis aid. Requires at least one household member with an SSN.
   - **(b) Savings:** Varies by household size, income, fuel type, and region (heating, cooling, and March 16 – June 30 LIHEAP Emergency shutoff grants; exact FY2027 dollar benefit matrix image `/dca/dhcr/offices/docs/FY2027 Benefit Matrix.png` not OCR'd — exact FY2027 dollar cells `UNCONFIRMED`).
   - **(c) Combinable with TPS?** **Yes** (credited to utility account).
   - **(d) How to apply:** October 1 – June 30 (while funds last) via `https://dcaid.dca.nj.gov/en-US/` or **1-800-510-3102**.

4. **Lifeline Utility Assistance Program (Seniors & Disabled)** — *NJ Dept. of Human Services (DHS)* (`https://www.nj.gov/bpu/assistance/programs/`)
   - **(a) Who qualifies:** NJ seniors (65+) or disabled individuals (18+ receiving SSDI) with income **< $54,943 (single)** or **< $62,390 (married)** (PAAD limits), or SSI recipients. Covers both homeowners and tenants (tenants with utilities in rent receive a check).
   - **(b) Savings:** **$225/year** electric and/or natural gas benefit.
   - **(c) Combinable with TPS?** **Yes.**
   - **(d) How to apply:** NJSAVE application at `https://www.aging.nj.gov` or call **1-800-792-9745**.

5. **PAGE (Payment Assistance for Gas and Electric)** — *NJ Dept. of the Treasury / SHARES Nation, Inc.* (`https://www.nj.gov/bpu/assistance/programs/`)
   - **(a) Who qualifies:** Low- to moderate-income NJ households up to the PAGE income limits (`$85,455` 1-person / `$164,337` 4-person) facing past-due gas/electric bills. USF-eligible households must apply for USF first. No SSN required.
   - **(b) Savings:** Grant relief toward gas and electric bills (subject to fund availability; exact FY2027 PAGE maximum dollar cap `UNCONFIRMED`).
   - **(c) Combinable with TPS?** **Yes** (credited to utility account).
   - **(d) How to apply:** `https://www.sharesnation.org` or **1-866-657-4273**.

6. **NJ SHARES Energy Assistance** — *SHARES Nation, Inc.* (`https://www.sharesnation.org/programs`)
   - **(a) Who qualifies:** Income-eligible NJ households experiencing temporary financial crisis who are not eligible for or have exhausted other aid; also offers **municipal utility grants** for customers of partnering NJ municipalities.
   - **(b) Savings:** Up to **$700** for electric service (and up to `$700` for natural gas heating).
   - **(c) Combinable with TPS?** **Yes.**
   - **(d) How to apply:** `https://www.sharesnation.org/programs` or **1-866-657-4273**.

7. **NJ Comfort Partners (Free Weatherization & Efficiency)** — *NJBPU & Utilities*
   - **(a) Who qualifies:** Households at **≤ 250% FPL** or categorically eligible via USF, LIHEAP, SNAP, SSI, Lifeline, PAAD, TANF, or General Assistance.
   - **(b) Savings:** Free home energy audit and **no-cost** efficiency upgrades (insulation, air sealing, lighting, appliance/heating upgrades).
   - **(c) Combinable with TPS?** **Yes** (utility-delivered program).
   - **(d) How to apply:** Call **1-866-378-4345** or **1-800-915-8309**.

8. **Winter Termination Program (WTP) & Residential Reconnection** — *NJBPU* (`N.J.A.C. 14:3-3A.5`)
   - **(a) Who qualifies:** Residential electric, gas, water, and wastewater customers receiving USF, LIHEAP, Lifeline, PAAD, SSI, TANF, or General Assistance, **OR** customers **self-certifying** inability to pay due to circumstances beyond their control (unemployment, illness, medical expenses, recent death in family).
   - **(b) Protection:** Prohibits service disconnection from **November 15 through March 15** (bills still accrue and remain owed). Separately, customers disconnected for nonpayment may request **reconnection once per year per utility** with proof of application to USF/LIHEAP/PAGE/assistance and a down payment of **up to 25%** of the overdue balance.
   - **(c) Combinable with TPS?** **Yes** (applies to utility delivery disconnection).
   - **(d) How to apply:** Call your utility directly to request WTP protection; disputes/help via NJBPU at **1-800-624-0241** (`https://www.nj.gov/bpu/assistance/complaints/`).

9. **Statewide Electric Bill Credits (2025–2026 RUBC & REAP)** — *NJBPU Orders*
   - **2026 Residential Universal Bill Credit (RUBC)** (NJBPU Order dated **June 30, 2026**, Docket No. `QO26030089`, implementing Governor Mikie Sherrill's Executive Order No. 1 of January 20, 2026): Allocated `$170,800,978` (`$75.8M` SACP + `$95.0M` FY27 NJCEP Budget) to provide an automatic **one-time $25 flat credit** in **August 2026** to all residential electric accounts across PSE&G, JCP&L, ACE, and RECO. No application required; applies regardless of TPS or BGS status.
   - **2025 Precedents:** 2025 RUBC (Docket `QO25070389`, Aug 13, 2025) provided **$100** (`$50 × 2` in Sep–Oct 2025) to >3.6M IOU residential accounts; 2025 **REAP** (Docket `QO24020120`, Jun 18, 2025) provided **$25/month × 7 months ($175)** (Aug 2025 – Feb 2026) to categorically eligible WTP/low-income residential customers; 2025 summer deferral provided `$30 × 2` credits in Jul–Aug 2025 recovered at `$10/mo` Sep 2025–Feb 2026.

10. **Medical / Life-Support, Military/Veteran Discounts, & Budget Billing**
    - **Medical / Life-Support:** NJ provides medical-emergency shutoff protection rules under NJBPU regulations (`N.J.A.C. 14:3-3A.2`), not a permanent rate discount *(exact NJ medical-certificate hold duration/renewal limit `UNCONFIRMED`)*.
    - **Military / Veteran Discount:** No statewide NJBPU-mandated residential electric rate discount for military/veterans was identified (`UNCONFIRMED`).
    - **Budget Billing / Equal Payment Plan:** Offered by all 4 IOUs to levelize monthly payments across 12 months with annual true-up; TPS contracts must disclose whether budget billing is offered (`N.J.A.C. 14:4-7.6(b)7`).

11. **Community Solar Energy Program (CSEP) — Low-Income & General Savings** — *NJBPU* (`https://www.nj.gov/bpu/newsroom/2022/approved/20230816.html`, `https://cleanenergy.nj.gov/programs/solar/community-solar-for-subscribers`)
    - **(a) Who qualifies:** Open to **both renters and homeowners** in all 4 IOU territories (PSE&G, JCP&L, ACE, RECO). Under NJBPU's permanent CSEP Order (August 16, 2023), every project must reserve **at least 51% of capacity for Low- and Moderate-Income (LMI)** subscribers (**≤ 80% HUD Area Median Income [AMI]**, verified via income docs, categorical enrollment in assistance programs like USF/LIHEAP/SNAP/Medicaid, or self-attestation).
    - **(b) Savings:** **Guaranteed minimum 15% bill credit discount** for the duration of the subscription (many projects offer **20%–25%+**, especially for LMI subscribers, as higher discounts receive registration priority). Typically covers ~90%+ of a household's electricity bill.
    - **(c) Combinable with TPS & Assistance?** **Yes.** CSEP uses **utility-consolidated billing** (single monthly EDC bill showing solar credits and subscription fee) and stacks with USF/LIHEAP and competitive supply.
    - **(d) How to apply:** NJBPU Community Solar Project Finder at `https://cleanenergy.nj.gov/programs/solar/community-solar-for-subscribers` or call **866-NJSMART (866-657-6278)**.

12. **Municipal Aggregation (GEA) Low-Income Provisions**
    - Under `N.J.A.C. 14:4-6`, USF/LIHEAP customers on utility BGS are included in opt-out municipal GEA programs (which generally must beat the BGS benchmark price unless offering above-RPS renewables) and retain the right to opt out within 30 days or leave at any time without penalty.

---

## Sources

1. **Electric Discount and Energy Competition Act (EDECA):** N.J.S.A. 48:3-49 et seq. (P.L. 1999, c. 23); Consumer Protection: N.J.S.A. 48:3-85; Government Energy Aggregation: N.J.S.A. 48:3-93.1 et seq.
2. **New Jersey Administrative Code (NJBPU Retail Choice & Consumer Rules):**
   - `N.J.A.C. 14:4-2.3` (Change Orders): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-2-3`
   - `N.J.A.C. 14:4-2.5` (Record Retention): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-2-5`
   - `N.J.A.C. 14:4-2.6` (LDC Confirmation & 7-Day Rescission): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-2-6`
   - `N.J.A.C. 14:4-2.7` & `14:4-2.8` (Slamming & Enforcement): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-2-7`, `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-2-8`
   - `N.J.A.C. 14:4-6.9` (GEA Pricing & Renewable Exception): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-6-9`
   - `N.J.A.C. 14:4-7.6` & `14:4-7.6A` (TPS Contracts, ETFs, Renewals, Contract Summary): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-7-6`, `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-4-7-6A`
   - `N.J.A.C. 14:3-3A.5` (Winter Termination Program): `https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-14-3-3A-5`
3. **NJ Power Switch & NJBPU Shopping Portal:**
   - `https://www.nj.gov/njpowerswitch/`
   - `https://www.nj.gov/njpowerswitch/suppliers/electric/`
   - `https://www.nj.gov/njpowerswitch/gea/`
   - `https://www.nj.gov/njpowerswitch/shop/`
   - `https://www.nj.gov/bpu/commercial/shopping.html`
   - `https://www.nj.gov/robots.txt`
4. **NJBPU BGS Auctions & Bill Credit Orders:**
   - 25th Annual BGS Auction Results (Feb 12, 2026): `https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html`
   - 24th Annual BGS Auction Results (Feb 12, 2025): `https://www.nj.gov/bpu/newsroom/2024/approved/20250212.html`
   - 2026 Residential Universal Bill Credit Board Order (June 30, 2026, Docket No. QO26030089): `https://www.nj.gov/bpu/pdf/boardorders/2026/20260630/8O%20ORDER%202026%20Residential%20Universal%20Bill%20Credit.pdf`
   - 2025 Residential Universal Bill Credit Press Release (Aug 14, 2025): `https://nj.gov/bpu/newsroom/2025/approved/20250814.html`
5. **Utility Tariffs & Price to Compare Documents:**
   - **PSE&G** Electric Tariffs Portal: `https://nj.pseg.com/aboutpseg/regulatorypage/electrictariffs`
   - **PSE&G** Current Electric Tariff B.P.U.N.J. No. 17 (eff. Oct 1, 2026): `https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/electric-tariff-17-cefev-iap-nits-usf-effective-20261001.ashx`
   - **PSE&G** Electric Price to Compare PDF (eff. Oct 1, 2026): `https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/electric-ptc-website--2026-10-01.ashx`
   - **PSE&G** 2025–2026 Reconciliation Charge Summary (eff. Dec 1, 2026): `https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/2026-12-01-electric-reconciliation-charge.ashx`
   - **JCP&L** NJ Price to Compare Portal & PDF (eff. Dec 1, 2026): `https://www.firstenergycorp.com/customer_choice/new_jersey/price_to_compare.html` and `https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/New%20Jersey/PriceToCompare.pdf`
   - **JCP&L** Electric Tariff BPU No. 14 Part III (eff. Dec 1, 2026): `https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/New%20Jersey/tariffs/BPU%2014%20Part%20III%20-%20%20Eff%2012-1-2026%201.pdf`
   - **ACE** Electric Tariff BPU NJ No. 11 Section IV (eff. Jul 1, 2025): `https://www.atlanticcityelectric.com/cdn/assets/v3/assets/blt407b5f1850a51a1b/blt433389f747df102f/6865b21243e27fd3754fa950/NJ_Tariff_Section_IV_EFF_7.1.25_Elec_Rate_Mit.pdf?branch=prod_alias`
   - **ACE** Tariffs & Customer Choice Portal: `https://www.atlanticcityelectric.com/my-account/my-service/rates-and-tariffs/new-jersey-tariffs`
   - **RECO** NJ Price to Compare PDF (eff. Jun 1, 2026 – May 31, 2027): `https://www.oru.com/-/media/files/oru/documents/saveenergyandmoney/shop-for-energy-money/how-to-choose-your-energy-service-company-esco/price-to-compare-nj.pdf`
6. **NJ Rate Counsel & Attorney General Reports / Actions:**
   - NJ Division of Rate Counsel Director Stefanie A. Brand Testimony (May 8, 2014): `https://www.nj.gov/rpa/docs/Remarks_of_Rate_Counsel_Director_Stefanie_Brand-Third-Party_Energy_Suppliers_Rising_Costs_of_Utility_Bills.pdf`
   - NJ Office of the Attorney General — $5.28M Palmco Settlement: `https://www.njoag.gov/third-party-energy-suppliers-palmco-power-nj-llc-and-palmco-energy-nj-llc-enter-into-5-28-million-settlement-with-the-state-to-resolve-allegations-that-they-engaged-in-deceptive-sale-practices/`
7. **Sales Tax Authority:** N.J.S.A. 54:32B-3; P.L. 1997, c. 162; P.L. 2016, c. 57 (confirmed via JCP&L Rider SUT Sheet 61 & ACE Sheet 6).
8. **EIA Benchmarks:**
   - EIA *Electric Power Monthly* Table 5.6.A & Table 5.6.B: `https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_b`
   - EIA Form 861 / Table 5.a: `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`
9. **Assistance & Community Solar Primary Pages:**
   - NJBPU Utility Assistance Programs (rev. Nov 19, 2026): `https://www.nj.gov/bpu/assistance/programs/`
   - NJ DCA Universal Service Fund (rev. Sep 21, 2026): `https://www.nj.gov/dca/dhcr/offices/usf.shtml`
   - NJ DCA FY2027 LIHEAP/USF Fact Sheet & Income Limits: `https://www.nj.gov/dca/dhcr/offices/USFHEA_factsheet.shtml`
   - NJ DCA USF & Fresh Start FAQ: `https://www.nj.gov/dca/dhcr/faq/index.shtml`
   - NJBPU Permanent Community Solar Energy Program Press Release (Aug 16, 2023): `https://www.nj.gov/bpu/newsroom/2022/approved/20230816.html`
   - NJ Clean Energy Community Solar for Subscribers: `https://cleanenergy.nj.gov/programs/solar/community-solar-for-subscribers`
   - SHARES Nation / NJ SHARES & PAGE: `https://www.sharesnation.org/programs`

---

## UNCONFIRMED

- **ACE late-2026 complete Rate Schedule RS riders & total Price to Compare:** Atlantic City Electric's tariff portal (`atlanticcityelectric.com`) uses a JS-rendered SPA without static 2026 PDF links in raw HTML, and NJBPU's docket filing `https://publicaccess.bpu.state.nj.us/DocumentHandler.ashx?document_id=1424694` returned a bot-block HTML page on automated fetch. Consequently, ACE delivery riders are verified from the **July 1, 2025** Section IV tariff PDF, while 2026 ACE Rider NGC, updated 2026 Rider ZEC/SBC/RGGI/CIP/BGS Reconciliation values, and the all-in 2026 ACE PTC (energy + 2026 Transmission/TEC + Reconciliation) remain `UNCONFIRMED`.
- **RECO exact late-2026 BGS Reconciliation Charge & full SC No. 1 delivery tariff:** RECO's June 1, 2026 – May 31, 2027 Price to Compare PDF explicitly excludes the BGS Reconciliation Charge, and RECO's full NJ B.P.U. No. 3 delivery tariff sheets were not directly fetched from `oru.com`.
- **Statewide aggregate residential TPS overpayment study:** No official NJBPU or Division of Rate Counsel report quantifying total statewide residential dollar overpayments/savings on TPS vs. BGS was located; only testimony and individual enforcement settlements were confirmed.
- **Voluntary utility "switch block / account freeze" availability:** Whether any of NJ's 4 EDCs offer a formal customer-requested supplier-switch freeze (beyond `N.J.A.C. 14:4-2.3` verification and the 7-day rescission notice) is `UNCONFIRMED`.
- **Sussex Rural Electric Cooperative exact 2026 tariff sheet & effective date:** Reported residential charges (`$46.92/mo` System Connection Fee + `$0.1508948/kWh`) appeared in search summaries from `sussexrec.com`, but the underlying PDF/tariff page did not resolve on direct fetch.
- **EIA 2025 final Table 5.a average monthly consumption PDF:** `eia.gov` returned HTTP 403 to direct automated `curl` downloads and `epm_table_grapher.php` renders tables client-side; 2026 YTD (`24.09 ¢/kWh`) and 2024 Form 861 (`19.34 ¢/kWh`, `662 kWh/mo`) figures were confirmed via EIA search-indexed primary records, while final 2025 Table 5.a average kWh/month (`~670 kWh/mo`) could not be read directly from the PDF.
- **FY2027 LIHEAP exact dollar benefit matrix & PAGE maximum grant cap:** NJ DCA's FY2027 Benefit Matrix is published as an image (`/dca/dhcr/offices/docs/FY2027 Benefit Matrix.png`), and the exact FY2027 PAGE maximum dollar grant cap was not stated on `nj.gov/bpu/assistance/programs/`.
- **NJ medical-equipment shutoff hold renewal details & military/veteran utility discounts:** Exact renewal limits under `N.J.A.C. 14:3-3A.2` and whether any NJ EDC offers a dedicated military/veteran residential electric rate discount remain `UNCONFIRMED`.
