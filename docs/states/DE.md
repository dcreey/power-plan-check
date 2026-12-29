# Delaware (DE)

- **Research date:** 2026-12-24
- **Choice status summary:** Full retail electric choice for Delmarva Power & Light Company (Delaware's sole investor-owned electric utility); no effective retail choice for Delaware Electric Cooperative (self-regulated under statutory exemption; PSC confirms choice is currently available to Delmarva Power electric customers only) or Delaware's 9 municipal electric utilities (DEMEC members). No retail choice for residential natural gas.
- **Primary regulatory commission:** Delaware Public Service Commission (DE PSC) — `https://depsc.delaware.gov/` | Consumer Advocate: Delaware Division of the Public Advocate (DPA) — `https://publicadvocate.delaware.gov/`

---

## 1. Retail Electricity Choice Status

- **Statutory Authority:** Delaware enacted electric retail competition through the **Electric Utility Restructuring Act of 1999** (`26 Del. C. Ch. 10, §§ 1001–1022`; `72 Del. Laws, c. 10`), later amended by the **Electric Utility Retail Customer Supply Act of 2006** (`75 Del. Laws, c. 242`) and subsequent acts through 2026 (`85 Del. Laws, c. 448`). Under `26 Del. C. § 1003`, customers of Commission-regulated electric distribution companies have the opportunity—but not the obligation—to purchase electric supply from certified competitive electric suppliers, while generation and supply used to serve Standard Offer Service (SOS) remain regulated public utility functions. Transition periods ran October 1, 1999 – September 30, 2003 for Delmarva Power residential customers (`26 Del. C. § 1004(a)`).
- **Full Choice Territory (Delmarva Power & Light Company):** Full retail electric choice is available to all residential, commercial, and industrial electric customers of **Delmarva Power & Light Company (DP&L)**, an Exelon subsidiary and Delaware's only investor-owned electric utility. Per Delmarva Power's Delaware Electric Tariff (`P.S.C. Del. No. 8 - Electric`, First Revised Leaf No. 3), DP&L serves all of New Castle County except the municipal territories of Newark, New Castle, and Middletown, plus portions of Kent County (Camden, Cheswold, Farmington, Felton, Frederica, Harrington, Hartly, Houston, Kenton, Magnolia, Viola, Woodside, Wyoming) and Sussex County (Bethany Beach, Bethel, Bridgeville, Cannon, Clarksville, Dagsboro, Delmar, Fenwick Island, Frankford, Georgetown, Greenwood, Harbeson, Laurel, Millsboro, Milton, Nassau, Ocean View, Rehoboth Beach, Selbyville).
- **Excluded / Non-Choice Territories:**
  1. **Delaware Electric Cooperative (DEC — 1 electric cooperative):** Serves rural Kent and Sussex counties. Under `26 Del. C. §§ 202(g), 223, and 1018` (`73 Del. Laws, c. 157`), an electric cooperative whose members vote to exempt it from PSC regulation is exempt from PSC rate oversight and Chapter 10 except for narrow retained obligations in `26 Del. C. § 224` (including `§ 117` termination protections, `§ 1012` supplier certification if open to competition, reciprocity in `§ 224(8)`, and net metering under `§ 1014(d)`). DEC exercised this exemption and is self-regulated by its member-elected Board of Directors. Although DEC maintains a legacy "Member Choice" page stating members have the option to select an alternative supplier (`https://www.delaware.coop/about/member-choice`), the **DE PSC Customer Electric Choice page explicitly states: *"This option is currently available to Delmarva Power customers for electric only."*** (`https://depsc.delaware.gov/customer-electric-choice/`), and all 14 active residential electric suppliers are registered with Delmarva Power, not DEC.
  2. **Municipal Electric Utilities (9 municipal utilities):** All 9 Delaware municipal electric utilities are members of the **Delaware Municipal Electric Corporation (DEMEC)**: City of Newark, Municipal Services Commission (MSC) of the City of New Castle, Town of Middletown, Town of Clayton, Town of Smyrna, City of Dover, City of Milford, Lewes Board of Public Works (BPW), and City of Seaford (`https://www.demecinc.net/about-demec/members/`). Municipal utilities are exempt from PSC jurisdiction and retail choice mandates (`26 Del. C. §§ 202(a), 1009`) and provide bundled electric service with no retail supply choice.
  3. **Low-Income / Assistance Carve-Outs:** Delaware has **no** statutory bar prohibiting LIHEAP or low-income households from enrolling with a competitive electric supplier (unlike states with mandatory utility-default PIPPs). However, Delmarva's Arrearage Management Plan (Rider `R-AMP`, Leaf 125) applies strictly to Delmarva delivery and SOS charges, not third-party supplier charges.

---

## 2. Retail Choice Details

### Official Shopping Site & Data Availability

- **Official Portal URL:** `https://depsc.delaware.gov/customer-electric-choice/` (last modified September 21, 2026).
- **Does Delaware publish competitive offer prices or a shopping comparison engine?** **No.** Delaware does **not** operate a Power-to-Choose / PAPowerSwitch-style rate comparison website, and publishes **no** offer-level CSV, JSON, XML, or API feed.
- **What the DE PSC publishes:**
  1. **Static HTML list of "Active Electric Suppliers in Delaware" (Residential and Small Commercial Only):** Pursuant to PSC Order No. 8947, lists suppliers certified by the PSC and registered with Delmarva Power that either serve ≥10 residential/small-commercial customers or have verified readiness to accept customers. As of the September 21, 2026 page update, **14 active residential suppliers** are listed (CleanChoice Energy, CleanSky Energy, Clearview Energy, Constellation NewEnergy, Direct Energy, Just Energy, NextEra Energy Services Delaware, NRG Home, PALMco Power DE dba Indra Energy, Residents Energy, SmartEnergy, Stream Energy Delaware, Spark Energy, WGL Energy Services, and XOOM Energy Delaware — note 15 rows total on the page) with outbound links to each supplier's external website and phone number, **without any prices or plan terms**.
  2. **Certified Electric Suppliers Directory (`.xlsx`):** `https://depsc.delaware.gov/wp-content/uploads/sites/54/2026/07/Copy-of-ElectricSupplierInfo-7-17-2026-CM.xlsx` (100+ certified suppliers and brokers; updated "as often as information becomes available"; contact info only, no rates).
  3. **Monthly Choice Enrollment & Fuel Mix Reports (`.xlsx`):** Monthly spreadsheets tracking switching counts/load by customer class, posted with a ~2-month lag (2026 files posted through July 2026, e.g., `https://depsc.delaware.gov/wp-content/uploads/sites/54/2026/09/Copy-of-2026-07-DPSC-Choice-REPORT-Fuel-Mix_Difference.xlsx`).
- **`robots.txt`, WAF, and Automation Observations:**
  - `https://depsc.delaware.gov/robots.txt` is permissive (`User-agent: *` / `Disallow: /wp-admin`).
  - **WAF block observed on uploads:** Direct automated `curl` requests to `/wp-content/uploads/sites/54/...` `.xlsx` and `.pdf` assets on `depsc.delaware.gov` were blocked by an F5 BIG-IP ASM Web Application Firewall returning HTTP 200 with HTML body `"The requested URL was rejected. Please consult with your administrator."` (browser-like TLS/header fetches succeeded).
  - Because no official price comparison feed exists, Power Plan Check **cannot** pull Delaware supplier offers from a state portal; it can only show Delmarva Power's official Price to Compare (PTC) + full delivery bill calculator, direct users to the 14 active suppliers, or let users enter a supplier's quoted ¢/kWh manually to compare against Delmarva SOS.

### Default / Standard Offer Service (SOS) Supply Rates & Price to Compare (PTC)

Delmarva Power & Light Company is the sole IOU with retail choice. Under `26 Del. C. §§ 1006–1007` and PSC Orders No. 6746, 7053, 7284, 7461, and 7846, Delmarva procures **Fixed Price Standard Offer Service (SOS)** for Residential and Small Commercial & Industrial (RSCI) load via competitive, PSC-monitored reverse auctions (Enel X platform) in two tranches (November and January/February) for staggered **2-year delivery periods** (`06/01/2026 – 05/31/2028` for the 2026 RFP; monitored by The Liberty Consulting Group, Final Report dated February 18, 2026). In the 2026 RFP, weighted average RSCI wholesale winning bids rose **+18.6%**, from `$87.79/MWh` (2025) to **`$104.12/MWh`** (2026), driven by higher PJM energy and capacity prices (2-year average PJM capacity clearing price rose from `$299.93/MW-day` to `$331.44/MW-day`).

- **Reset Schedule:** SOS generation rates and the Procurement Cost Adjustment (PCA) reset **annually on June 1** (with seasonal **Summer** rates June 1 – September 30 and **Winter** rates October 1 – May 31). Transmission rates under Rider SOS update annually following FERC/PJM NITS formula rate adjustments (most recently effective **September 1, 2026** per Order No. 11075 in Docket No. 26-0682). **No January 1, 2027 SOS rate change is scheduled**; the current Winter 2026–2027 SOS rate remains in effect through **May 31, 2027**.
- **Critical Supply/Transmission Structure:** In Delaware, **Transmission is billed inside Supply Service Charges (Rider SOS)** — NOT Delivery. When a household switches to a third-party electric supplier, the supplier must supply both generation and transmission (`P.S.C. Del. No. 8 - Electric`, Leaves 39–42 and 111). Delmarva's tariffed SOS transmission charge is **`$5.952635 per kW-month`** multiplied by the customer's Peak Load Contribution (PLC) (`Twenty-seventh Revised Leaf No. 111`, effective Sept 1, 2026), which Delmarva converts to a rate-class average ¢/kWh estimate on its official Price to Compare chart (`DPL_PTC_2026.png`, effective Sept 1, 2026).

#### Delmarva Power Delaware Residential SOS & Price to Compare (Current 2026–2027 Supply Year)

*Primary sources: Delmarva Power `P.S.C. Del. No. 8 - Electric` (filed Dec 14, 2026), Leaves 39–42 (eff. Dec 9, 2026), Leaf 111 (eff. Sept 1, 2026, Order No. 11075, Docket No. 26-0682), Leaf 112 (eff. June 1, 2026, Order No. 10999, Docket No. 26-0389); and Delmarva Power Official Residential Price to Compare Chart (`DPL_PTC_2026.png`, eff. Sept 1, 2026).*

| Service Classification | Tariff SOS Supply incl. PCA (`$0.004997/kWh`) — Summer (Jun–Sep 2026) | Tariff SOS Supply incl. PCA (`$0.004997/kWh`) — Winter (Oct 2026–May 2027) | Official PTC Avg Transmission Estimate (eff. 9/1/2026) | **Official Total PTC — Summer (Jun–Sep 2026)** | **Official Total PTC — Winter (Oct 2026–May 2027)** | **Official Annualized PTC (4 mo Sum / 8 mo Win)** |
|---|---|---|---|---|---|---|
| **Residential (`R` / RS)** *(Leaf 39)* | `$0.111063/kWh` (`10.61¢` base + `0.50¢` PCA) | **`$0.114049/kWh`** (`10.91¢` base + `0.50¢` PCA) | `2.30¢/kWh` | **`13.41¢/kWh`** | **`13.71¢/kWh`** | **`13.59¢/kWh`** |
| **Residential Space Heating (`R-SH`)** *(Leaf 40)* | `$0.111059/kWh` *(note: PTC chart displays `10.52¢` + `0.50¢`)* | **`$0.100515/kWh`** (`9.55¢` base + `0.50¢` PCA) | `2.14¢/kWh` | **`13.16¢/kWh`** *(per PTC chart)* | **`12.19¢/kWh`** | **`12.48¢/kWh`** |
| **Residential TOU Non-Demand (`R-TOU-ND`) — On-Peak** *(Leaf 41)* | `$0.183499/kWh` (`17.85¢` + `0.50¢`) | **`$0.178247/kWh`** (`17.33¢` + `0.50¢`) | `2.18¢/kWh` | **`20.53¢/kWh`** | **`20.01¢/kWh`** | `13.05¢/kWh` *(combined class avg)* |
| **Residential TOU Non-Demand (`R-TOU-ND`) — Off-Peak** *(Leaf 41)* | `$0.065535/kWh` (`6.05¢` + `0.50¢`) | **`$0.073877/kWh`** (`6.89¢` + `0.50¢`) | `2.18¢/kWh` | **`8.73¢/kWh`** | **`9.57¢/kWh`** | *(incl. in `13.05¢` above)* |
| **Plug-In Vehicle (`PIV`) — On-Peak / Off-Peak** *(Leaf 42)* | On-Peak `$0.193163/kWh` / Off-Peak `$0.048165/kWh` | On-Peak **`$0.220802/kWh`** / Off-Peak **`$0.062051/kWh`** | `$5.952635/kW-mo × PLC` *(per-kWh est. not on PTC chart)* | Not published on PTC chart | Not published on PTC chart | Not published on PTC chart |

*Note:* All residential tariff leaves (39–42) explicitly state: *"Total Supply Service price is the sum of Standard Offer Service, Transmission and Procurement Cost Adjustment."* Per Leaf 112 (`Order No. 10999`), the current `$0.004997/kWh` PCA is already rolled into the tariff leaf SOS numbers shown in columns 2 and 3.

### Switching Rules (`26 Del. Admin. Code § 3001`, updated `27 DE Reg. 983`, effective June 1, 2024; Delmarva Tariff Leaf 53)

- **Rescission Period (`26 Del. Admin. Code §§ 3001-4.1, 3001-6.2.2.7`):** Residential and small commercial customers have **3 business days** to rescind a contract without penalty or fee. The 3-business-day clock starts when: (a) the customer signs the contract, (b) the customer transmits electronic acceptance, or (c) the customer receives the contract and contract summary by mail (rebuttable presumption of receipt **3 days** after proper first-class mailing). An electric supplier **may not** send an electronic enrollment transaction to Delmarva until the rescission period has expired (`§ 3001-4.1`).
- **Switch Timing — Accelerated Off-Cycle Switching (`§ 3001-4.2, 4.3`):** Delmarva must process an electronic enrollment or drop to take effect **within 3 business days** after receipt of the electronic transaction (off-cycle switching—does not wait for the next meter read). Delmarva must also send written notice to the customer by the **end of the next business day** stating the service start date.
- **Per-Cycle Frequency Limit (`§ 3001-4.5`):** An EDC is not required to process more than **two (2) enrollments and two (2) drops per customer per billing cycle**.
- **Advance Notice & Customer-Initiated Drops (`§ 3001-4.6, 4.7`):** A supplier **cannot** require advance notice before a customer switches to another supplier or returns to SOS. Customers seeking to cancel must first contact their supplier; if the EDC has not received a drop transaction and **more than 3 business days** have elapsed since the customer cancelled with the supplier, the EDC must process the cancellation directly (after warning that contractual ETFs may still apply). Suppliers cannot waive this rule by contract.
- **Minimum Stay / Hold Period on SOS (`Delmarva Leaf 53 § D`):**
  - New or successive residential accounts remain on Delmarva SOS for **at least the first 3 business days**, after which they may switch to a competitive supplier within 3 business days.
  - **Returning residential customers have NO minimum stay or hold period on SOS** (Leaf 53 § D: *"will remain with the Company's Standard Offer Service until its next enrollment with an Electric Supplier"*). By statute (`26 Del. C. §§ 1001(22), 1006(a)(1), 1007(a)`), the 12-consecutive-month Returning Customer Service minimum stay applies **only** to large non-residential accounts with peak monthly load ≥ 1,000 kW.
- **Account Blocks / Switch-Holds:** Neither `26 Del. Admin. Code § 3001` nor Delmarva's Delaware Electric Tariff codifies a customer-initiated supplier switch-block or utility switch-hold mechanism (`UNCONFIRMED` whether Delmarva offers an informal operational account freeze).

### Cancellation-Fee (ETF) and Contract Rules (`26 Del. Admin. Code §§ 3001-6.0 through 11.0`)

- **Variable-Rate ETF Ban (`§ 3001-6.2.2.12.4`):** An electric supplier **shall not charge an early cancellation fee for the commodity portion of a variable-price contract**.
- **Fixed-Rate ETFs (`§ 3001-6.2.2.4, 6.2.2.12.4`):** Early termination fees on fixed-price contracts are **permitted** if clearly disclosed in the contract and Contract Summary; Delaware imposes **no statutory dollar cap** on fixed-price ETFs.
- **Relocation ETF Waiver (`§ 3001-6.2.2.10`):** A residential or small commercial customer relocating outside their current EDC's service territory may terminate a supply contract with **no termination fee**.
- **Price / Term / Variable-Rate Caps:** Delaware does **not** ban residential variable-rate contracts, does **not** cap competitive supplier prices, and does **not** impose a statutory maximum contract term. The DE PSC explicitly warns consumers: *"The PSC does not have jurisdiction over the rates and charges of third party suppliers."*
- **Variable-Rate Advance Disclosure (`§ 3001-7.1, 7.2` & `§ 3001-6.2.2.3.2`):** Suppliers must make the next billing period's variable price (or an estimated price that acts as a **binding billing ceiling**—the supplier cannot bill higher than the estimate) available **at least 12 days prior to the close of the customer's billing period**. Contracts/summaries must state whether any variability cap exists (or conspicuously state there is **no limit** on price changes) and provide a phone number/URL for the prior **24 months' average monthly billed prices** (with a disclaimer that historical prices do not indicate future prices).
- **Auto-Renewal & Material Change Notices (`§ 3001-8.0, 9.0`):**
  - **Pending renewal:** Written notice required **45 days** before contract end (`§ 3001-8.1`), including a copy of the contract/summary, disclosure of any material term changes, instructions to cancel without penalty, and notice that failing to respond causes automatic renewal (`§ 3001-8.2`).
  - **Fixed-to-variable renewal ≥30% jump:** If a fixed contract renews to a variable price that will increase by **≥30%** over the fixed price, written notice of the new variable price is required **at least 12 days** before the close of the billing period (`§ 3001-8.2.6`).
  - **Fixed-price or material term changes:** Written notice **30–60 days** before the effective date, giving customers **at least 30 days** to respond (`§ 3001-9.1`).
  - **Expiration/non-renewal:** Written notice **at least 30 days** before expiration/cancellation (`§ 3001-9.2`).
- **Standardized Price Marketing Tables (`§ 3001-11.5.1`):** Residential marketing offers must factor in all monthly fees and display effective ¢/kWh at **500, 1,000, and 2,000 kWh** with an effective date.

### Municipal / Community Choice Aggregation (CCA)

- **Not Authorized in Delaware.** Delaware has **no** statutory authority permitting municipalities or counties to form opt-out or opt-in municipal/community choice electric aggregations. Under `26 Del. C. § 1001(1)`, the term "aggregator" is narrowly defined solely for entities aggregating battery storage for grid-integrated electric vehicles. Local governments in Delaware cannot enroll residents in bulk retail supply contracts (the 9 municipalities that supply power do so as municipally owned electric utilities through DEMEC).

### Official Reports on Whether Switchers Pay More or Less

- **No official DE PSC or DE DPA aggregate savings/overpayment report located (`UNCONFIRMED`).** Neither the Delaware PSC nor the Delaware Division of the Public Advocate publishes a recurring statutory report quantifying total residential dollars overpaid or saved by third-party electric supplier customers compared to Delmarva SOS (unlike MD OPC, MA AGO, or IL ICC).
- Both the DE PSC (`depsc.delaware.gov/customer-electric-choice/`) and DPA (`publicadvocate.delaware.gov`) publish consumer advisories cautioning customers to compare supplier offers directly against Delmarva's Price to Compare and warning about expiring introductory rates, uncapped variable-rate plans, and deceptive door-to-door or spoofed-caller-ID marketing. Monthly switching counts and supplier load shares are posted by the DE PSC in Excel workbooks through July 2026, though those files were blocked to automated `curl` by the state WAF (`UNCONFIRMED` exact July 2026 residential switching percentage).

---

## 3. Utilities & Bill-Lowering Options (Non-Choice Areas & Utility Optional Rates)

Delaware's retail electric landscape consists of **1 investor-owned utility** (Delmarva Power & Light), **1 rural electric cooperative** (Delaware Electric Cooperative), and **9 municipal electric utilities** (all members of DEMEC).

### A. Delmarva Power & Light Company — Optional Residential Rate Plans (Full-Choice Territory)

Even without switching to a competitive supplier, Delmarva Power residential customers can lower bills through tariffed optional schedules (`P.S.C. Del. No. 8 - Electric`, filed Dec 14, 2026, effective Dec 9, 2026):

1. **Residential Space Heating (`Service Classification "R-SH"`, Leaves 40 & 54):**
   - **Who qualifies:** Homes with permanently installed electric resistance or electric heat-pump primary space heating in areas with ≥ 5 kW calculated heat loss (`Leaf 54 § F`).
   - **Savings:** Slightly lower distribution (`$0.052658/kWh` vs. `$0.052774/kWh`) and significantly lower **Winter SOS supply** (`$0.100515/kWh` vs. `$0.114049/kWh` — **1.35¢/kWh lower** across all kWh Oct–May; Winter PTC `12.19¢/kWh` vs. `13.71¢/kWh`). Same `$15.34/month` Customer Charge.
2. **Optional Residential Time-of-Use Non-Demand (`Service Classification "R-TOU-ND"`, Leaves 41 & 57):**
   - **Who qualifies:** Capped at the **first 5,000 residential customers** requesting service; requires a written contract with a **1-year minimum term** (`Leaf 57 § A–B`).
   - **Rates:** Higher fixed Customer Charge (`$19.86/month` vs. `$15.34/month`), but sharp off-peak discounts:
     - **On-Peak** (Mon–Fri incl. weekday holidays, 9:00 AM–8:00 PM EST / 10:00 AM–9:00 PM EDT): Distribution `$0.099691/kWh` + SOS Supply `$0.183499/kWh` (Summer) / `$0.178247/kWh` (Winter).
     - **Off-Peak** (all other hours, nights & weekends): Distribution **`$0.011591/kWh`** + SOS Supply **`$0.065535/kWh`** (Summer) / **`$0.073877/kWh`** (Winter) — total Off-Peak PTC `8.73¢/kWh` Summer / `9.57¢/kWh` Winter.
3. **Plug-In Vehicle Charging (`Service Classification "PIV"`, Leaves 42, 59, 59a & Rider `PIV-Green`, Leaf 129):**
   - **Who qualifies:** Non-multi-dwelling residential accounts with a **separately metered** EV charging circuit (customer pays all costs of purchasing/installing the second meter; eligible to combine with Net Energy Metering; month-to-month term).
   - **Rates:** **`$0.00/month` Customer Charge**, flat Distribution `$0.052774/kWh`, and TOU SOS Supply (On-Peak Mon–Fri 12:00 PM–8:00 PM: `$0.193163/kWh` Summer / `$0.220802/kWh` Winter; Off-Peak all other hours: **`$0.048165/kWh`** Summer / **`$0.062051/kWh`** Winter).
   - **Voluntary 100% Renewable EV Option (`Rider "PIV-Green"`, Leaf 129):** Opt-in 100% renewable energy adder of **`$0.019000/kWh`** on Schedule `PIV`.
4. **Net Energy Metering (`26 Del. C. § 1014(d)–(e)` & Rider `NEM`):** Residential systems up to **25 kW** (up to 150 kW for residential-tariffed farms), sized ≤110% of 2-year average usage. Since January 1, 2024, excess kWh credits carry forward indefinitely and are valued at volumetric supply + distribution rates excluding societal benefits program charges (`26 Del. C. § 1014(e)(1)b`).
5. **Community Solar (`26 Del. C. §§ 1014(f), 1022`):** Open to all Delmarva customers (homeowners & renters) for 10%+ (standard) or 20%+ (LMI) guaranteed bill-credit savings on newly certified projects — see Section 5.
6. **Budget Billing & Energy Efficiency:** 12-month levelized Budget Billing (`https://www.delmarva.com/my-account/customer-support/assistance-programs-de/budget-billing`), plus Energize Delaware (Sustainable Energy Utility) rebates/assessments (`https://www.energizedelaware.org/`).

### B. Delaware Electric Cooperative (DEC) — Non-Choice Cooperative Territory

- **Service Area & Governance:** Member-owned, not-for-profit electric cooperative serving rural Kent and Sussex counties (`https://www.delaware.coop/`), self-regulated by its elected Board of Directors under `26 Del. C. §§ 223–224`.
- **Bill-Lowering Options:**
  - **Beat the Peak Voluntary Demand-Response Program:** Alerts members via mobile app, text, email, or call during high-wholesale-cost peak windows (e.g., hot summer afternoons / cold winter mornings) plus a smart thermostat program (`https://www.delaware.coop/beat-peak-app`). DEC reports Beat the Peak saved members millions in 2025 and over $50 million cumulatively, keeping cooperative rates lower for all members.
  - **Optional TOU & Load-Management Schedules:** DEC offers Schedule `R-TOU` (Time-of-Use), Schedule `R-BTP` (Beat the Peak TOU), Schedule `R-SH-TOU` (Space Heating TOU), and Schedule `R-LM` (Load Management) alongside standard Schedule `R` (with monthly Power Cost Adjustment [PCA]). Exact 2026 DEC tariff rates are marked `UNCONFIRMED` (DEC's tariff subpages returned HTTP 403 to automated fetches).
  - **Budget Billing & Auto-Pay:** Available to accounts in good standing via SmartHub (`https://www.delaware.coop/member-services/billing`).
  - **Co-op Community Solar, Green Energy Blocks, & Net Metering:** DEC offers Co-op Community Solar (`delaware.coop/energy-savings-programs/co-op-community-solar`, returned HTTP 403 during fetch), voluntary green energy blocks, and residential net metering up to 25 kW (`26 Del. C. § 1014(d)`).
  - **LIHEAP & Assistance:** DEC members qualify for statewide DEAP/LIHEAP and `26 Del. C. § 117` statutory shutoff protections (`26 Del. C. § 224(5)`).

### C. DEMEC Municipal Electric Utilities (9 Non-Choice Municipal Utilities)

- **Members (`https://www.demecinc.net/about-demec/members/`):** City of Newark, MSC of the City of New Castle, Town of Middletown, Town of Clayton, Town of Smyrna, City of Dover, City of Milford, Lewes BPW, and City of Seaford.
- **Bill-Lowering Options:**
  - **Municipal Green Energy Grant Program (`https://www.demecinc.net/member-energy-grants/`):** Rebates/grants for residential solar PV, geothermal, solar water heating, and wind installations in participating DEMEC municipalities (e.g., City of Newark).
  - **Net Energy Metering (`26 Del. C. § 1014(d)`):** Residential systems up to 25 kW (150 kW for farms).
  - **Local Energy Efficiency / Budget Billing / Assistance:** DEMEC administers Power Savers energy efficiency programs; individual municipal TOU/EV tariffs, budget billing, and local bill-assistance programs vary by municipality (`UNCONFIRMED` per-municipality schedules). Municipal customers are eligible for statewide DEAP/LIHEAP.

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Delmarva Power & Light Company — Complete Residential Bill Breakdown

*Primary sources: Delmarva Power Delaware Electric Tariff `P.S.C. Del. No. 8 - Electric`, filed December 14, 2026 (`https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/blt62f3e22e86bbad0a/6b24121cb909af7a7c14d947/2026.12.14_filing_DPL_DE_Electric_Primary_tar_(C.pdf?branch=prod_alias`) and Delmarva Power June–December 2026 RPCR Table (`https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/blt1075ed3a862f315b/6a0f4a312b4519b154cb738a/RPCR_Table_I-net_posting_eff_June_to_December_.pdf?branch=prod_alias`).*

> **Active Base Rate Case Alert (Docket No. 25-1555):** On December 9, 2025, Delmarva Power filed for an electric distribution base rate increase (initially `$67.78M` / `+21.7%`, later updated to `$75.8M`). Pursuant to `26 Del. C. § 306(b)` and PSC Order No. 11037, interim base rates took effect July 9, 2026 and stepped up again **effective with usage on and after December 9, 2026** (subject to refund and proration). On December 17, 2026 (announced December 23, 2026), the Delaware DPA filed testimony recommending the PSC reject ~96% of Delmarva's request (approving only `$3M` vs. `$75.8M`, which would reduce current interim rates by `$48M/year` and reject the proposed Customer Charge increase). Final permanent rates are pending in 2027.

#### Table 4.1: Delmarva Power Delaware — Schedule "R" (Standard Residential) & "R-SH" (Space Heating)

| Bill Section & Charge Component | Schedule `R` (Leaf 39) | Schedule `R-SH` (Leaf 40) | Effective Date & Authority | Bypassable when Switching? |
|---|---|---|---|---|
| **DELIVERY SERVICE CHARGES** | | | | |
| Customer Charge (Fixed Monthly) | **`$15.34/month`** | **`$15.34/month`** | Dec 9, 2026 (Order No. 11037, Docket 25-1555 — interim) | No |
| Base Distribution Charge *(flat; 1st 500 kWh & Excess identical)* | **`$0.052774/kWh`** | **`$0.052658/kWh`** | Dec 9, 2026 (Order No. 11037, Docket 25-1555 — interim) | No |
| Green Energy Fund (`26 Del. C. § 1014(a)`) | `$0.000356/kWh` | `$0.000356/kWh` | Statutory (`26 Del. C. § 1014(a)`) | No |
| Low-Income Program Fund (`26 Del. C. § 1014(b)`) | `$0.000095/kWh` | `$0.000095/kWh` | Statutory (`26 Del. C. § 1014(b)`) | No |
| Renewable Portfolio Standard (RPS) Charge *(RPCR part 1)* | `$0.005172/kWh` | `$0.005172/kWh` | June 1, 2026 (Order No. 11000, Docket 26-0391) | No |
| Qualified Fuel Cell Provider (`QFCP-RC` / Bloom Energy) *(RPCR part 2)* | `$0.004042/kWh` | `$0.004042/kWh` | June–Dec 2026 (Order No. 10884, Docket 25-1195; monthly true-up, semi-annual RPCR update) | No |
| Energy Efficiency Surcharge (`Rider "EE"`, Leaf 127) | `$0.000880/kWh` | `$0.000880/kWh` | **Jan 1, 2027** (Filed Nov 30, 2026; Order No. 11143, Docket 26-1097) | No |
| Distribution System Improvement Charge (`Rider "DSIC"`, Leaf 124) | `0.00%` | `0.00%` | July 9, 2026 (Order No. 11037; reset to 0% upon interim base rates; capped at 7.5% between cases / 5% per 12 mos) | No |
| Utility Facility Relocation Charge (`Rider "UFRC"`, Leaf 120) | `0.00%` | `0.00%` | Sept 17, 2021 (Order No. 9770) | No |
| Excess Deferred Income Tax Credit (`Rider "EDIT"`, Leaf 121) | `$0.000000/kWh` | `$0.000000/kWh` | June 1, 2026 (Order No. 11019, Docket 17-0977) | No |
| Significant Storm Expense Rate (`Rider "SSER"`, Leaf 139) | `$0.000000/kWh` | `$0.000000/kWh` | Jan 1, 2025 (Order No. 10609, Docket 24-1197) | No |
| **Subtotal Non-Bypassable Volumetric Delivery** *(excl. Jan 2027 EE / incl. Jan 2027 EE)* | **`$0.062439/kWh`** (`$0.063319/kWh` eff. 1/1/2027) | **`$0.062323/kWh`** (`$0.063203/kWh` eff. 1/1/2027) | Dec 9, 2026 / Jan 1, 2027 | No |
| **SUPPLY SERVICE CHARGES (SOS Default)** | | | | |
| Standard Offer Service — Supply Capacity, Energy & Ancillary *(includes `$0.004997/kWh` PCA per Leaf 112)* | Summer: `$0.111063/kWh`<br>**Winter: `$0.114049/kWh`** | Summer: `$0.111059/kWh`<br>**Winter: `$0.100515/kWh`** | June 1, 2026 (Summer Jun–Sep; Winter Oct–May; Order No. 10999, Docket 26-0389) | **Yes** |
| **Transmission Service Charge (`Rider "SOS"`, Leaf 111)** — ***BILLED IN SUPPLY, NOT DELIVERY*** | **`$5.952635/kW-mo × PLC`** *(PTC est.: **`$0.0230/kWh`**)* | **`$5.952635/kW-mo × PLC`** *(PTC est.: **`$0.0214/kWh`**)* | Sept 1, 2026 (Order No. 11075, Docket 26-0682) | **Yes** *(competitive supplier must include transmission)* |
| **Total Default Supply (Official Winter PTC)** | **`$0.1371/kWh`** *(Summer `$0.1341`)* | **`$0.1219/kWh`** *(Summer `$0.1316`)* | Effective Sept 1, 2026 (Winter Oct 2026–May 2027) | **Yes** |
| **TAXES** | | | | |
| Delaware State Retail Sales Tax | **0%** | **0%** | Delaware levies no state/local sales tax | — |
| Delaware Public Utility Tax (`30 Del. C. §§ 5502, 5506(e)`) | **0% (EXEMPT)** | **0% (EXEMPT)** | `30 Del. C. § 5506(e)` exempts all residential electricity from the 4.25% Public Utility Tax and prohibits passing it on | — |
| **City of Wilmington Local Franchise Tax** *(Wilmington addresses only)* | **`2.00%`** on all Delivery & Supply | **`2.00%`** on all Delivery & Supply | Leaves 39–42 (`P.S.C. Del. No. 8`) | Applies to both |

- **Illustrative Total Monthly Bill (Delmarva Schedule `R`, Winter Dec 2026 / Jan 2027, 911 kWh/month, outside Wilmington):**
  - Fixed Customer Charge: `$15.34`
  - Volumetric Delivery (`911 kWh × $0.063319/kWh` incl. Jan 2027 EE): `$57.68`
  - Default Supply + Transmission (`911 kWh × $0.1371/kWh` Winter PTC): `$124.90`
  - **Estimated Total Monthly Bill:** **`~$197.92/month`** (`~21.73¢/kWh` all-in at 911 kWh; or `~$201.88/month` inside the City of Wilmington with the 2% local franchise tax). *(Note: Before Docket 25-1555 interim delivery hikes, Liberty Consulting's Feb 2026 SOS Report estimated an 811 kWh residential bill rising from `$156.75` to `$167.64` on June 1, 2026.)*

### EIA Residential Benchmarks for Delaware

| Metric | Period | Delaware Figure | Primary EIA Source |
|---|---|---|---|
| **Average Residential Retail Price** | **2025 Full-Year Annual** | **`17.15¢/kWh`** | EIA API v2 (`api.eia.gov/v2/electricity/retail-sales/`, Forms EIA-826 / 861 / 861M) |
| **Average Residential Monthly Usage** | **2025 Full-Year Annual** *(derived from `5,320.06901M kWh / 481,801 cust / 12`)* | **`~920 kWh/month`** *(avg bill `~$157.80/mo`)* | EIA API v2 (`api.eia.gov/v2/electricity/retail-sales/`) |
| **Average Residential Retail Price** | **2024 Full-Year Annual** | **`16.57¢/kWh`** | EIA Table 5.A (*2024 Average Monthly Bill – Residential*, Form EIA-861, released Oct 7, 2025) |
| **Average Residential Monthly Usage** | **2024 Full-Year Annual** | **`911 kWh/month`** *(avg bill **`$150.87/mo`**, `473,508` customers)* | EIA Table 5.A (`https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`) |
| **Average Residential Retail Price** | **2023 Full-Year Annual** | **`15.73¢/kWh`** (`468,358` customers) | EIA API v2 (`api.eia.gov/v2/electricity/retail-sales/`) |
| **2026 YTD Average Residential Price** | **2026 YTD** | `UNCONFIRMED` *(search summary cited Sept 2026 YTD `18.08¢/kWh`, not directly verified due to EIA Akamai WAF on `curl` and `DEMO_KEY` rate limit)* | EIA *Electric Power Monthly* Table 5.6.B (`https://www.eia.gov/electricity/monthly/xls/table_5_06_b.xlsx`) |

### Free Machine-Readable Sources to Keep Rates Current

1. **Delmarva Power Headless Content API (FREE, no key, JSON — Best Primary Source!):**
   - Current Tariffs page JSON (exposes exact live Contentstack PDF URLs for the full Delaware Electric Tariff and RPCR Table):
     `https://eudapi.delmarva.com/content-api/api/content/products/other/pages?url=/my-account/my-dashboard/rates-tariffs/delaware-electric/current-tariffs&environment=live`
   - Residential Price to Compare page JSON (exposes the current `DPL_PTC_*.png` URL and effective date caption):
     `https://eudapi.delmarva.com/content-api/api/content/products/other/pages?url=/my-account/my-service/customer-choice-de/price-to-compare-residential&environment=live`
   - Both endpoints return clean JSON over plain HTTP `fetch` without WAF blocks, and the linked tariff PDFs (`2026.12.14_filing_DPL_DE_Electric_Primary_tar_(C.pdf`) contain machine-extractable text for Leaves 39–42, 111–112, 121, 124, 127, and 139. *(Note: Page 2 of the RPCR PDF and the PTC chart are raster images, so parsing the main tariff PDF gives exact RPS/SOS/PCA/Transmission/Delivery rates while QFCP-RC from the RPCR table requires OCR or reading Order No. 10884/successor filings on DelaFile.)*
2. **EIA API v2 (FREE with registration key):**
   - `https://api.eia.gov/v2/electricity/retail-sales/data/?api_key=<KEY>&frequency=monthly&data[0]=price&data[1]=sales&data[2]=customers&facets[stateid][]=DE&facets[sectorid][]=RES`
3. **OpenEI Utility Rate Database (URDB) (`https://api.openei.org/utility_rates`):**
   - Free with NREL/OpenEI key. Querying `ratesforutility=Delmarva%20Power&sector=Residential` returns **6 active** Delaware residential entries (`startdate` May 1, 2025 / Sept 8, 2025), but **lags** Delmarva's June 2026 SOS, Sept 2026 Transmission, and Dec 9, 2026 interim base rate changes. Use only as a fallback/cross-check, not primary truth.
4. **DE PSC DelaFile E-Filing Portal:** `https://delafile.delaware.gov/` (public docket search for Docket Nos. `25-1555`, `26-0389`, `26-0391`, `26-0682`, `26-1097`, `26-1158`).

---

## 5. Discounts and Bill Assistance Programs

> **No Ongoing Low-Income Discount Rate / PIPP Currently in Effect:** As of December 24, 2026, Delaware does **not** have an active statewide percentage-of-income payment plan (PIPP) or ongoing percentage low-income electric discount tariff. However, Delmarva Power proposed a new low-income rate in pending **Docket No. 25-1555**, which the DPA is currently evaluating (DPA Dec 23, 2026 press release).

### 1. Delaware Energy Assistance Program (DEAP / LIHEAP) — Heating, Crisis, Cooling & Weatherization
- **Who Qualifies:** Delaware homeowners and renters (ineligible if heat is included in rent) with gross household income at or below **60% of Delaware State Median Income (SMI)**. Official **Program Year 2027 (2026–2027)** maximum gross annual income limits (`LIHEAP_DEAP-PY-2027_INCOME-GUIDELINES.pdf`):
  - 1 person: **`$40,380`** | 2 people: **`$52,804`** | 3 people: **`$65,229`** | 4 people: **`$77,654`** | 5 people: **`$90,078`** | 6 people: **`$102,503`** | 7 people: `$104,832` | 8 people: `$107,162` | up to 12 people: `$116,481`.
- **How Much It Saves:**
  - **Winter Heating Assistance** (operates Oct 1 – Mar 31; applications open July/Aug): One-time direct vendor grant of **`$170` minimum to `$1,346` maximum** for electric heat (varies by household size, income, and fuel type; flat **`$177`** benefit for subsidized-housing residents whose rent is ≤ `$685/month` and heat is not included).
  - **Crisis Assistance:** Year-round emergency aid for shutoff notices or energy crises (`dhss.delaware.gov/dssc/liheap/`).
  - **Summer Cooling Assistance (SCAP):** Seasonal electric bill credit (and window A/C units where funded) for eligible households, prioritizing seniors (60+), disabled individuals, and young children (`dhss.delaware.gov/dssc/liheap/`).
  - **Weatherization Assistance Program (WAP):** Free home weatherization/insulation coordinated through DHSS/DNREC.
- **Combinable with Competitive Electric Supplier?** Paid directly to the electric utility or fuel vendor. Delaware law does not prohibit LIHEAP recipients from using a third-party electric supplier billed via Delmarva consolidated billing (`UNCONFIRMED` whether Catholic Charities/DHSS pays dual-billed standalone third-party supplier accounts directly).
- **How to Apply:** Administered by DHSS Division of State Service Centers (`https://dhss.delaware.gov/dssc/liheap/`) statewide through **Catholic Charities** (`https://www.ccwilm.org/basic-needs/energy-assistance/`):
  - New Castle County: `302-654-9295` (`nccdeap@ccwilm.org`)
  - Kent County: `302-674-1782` (`kentdeap@ccwilm.org`)
  - Sussex County: `302-856-6310` (`sussexdeap@ccwilm.org`)
  - Online portal: Delaware ASSIST (`https://assist.dhss.delaware.gov/`)

### 2. Statutory Low-Income Program Fund (`26 Del. C. § 1014(b)`)
- **Who Qualifies & How Much It Saves:** Funded by a mandatory `$0.000095/kWh` non-bypassable surcharge on Delmarva Power electric bills; administered by DHSS Division of State Service Centers to supplement low-income fuel assistance and weatherization within Delmarva Power's service territory.
- **Combinable with Competitive Supplier?** Yes (collected from all Delmarva distribution customers regardless of supplier; distributed through DHSS energy/weatherization channels).
- **How to Apply:** Through DHSS State Service Centers / Catholic Charities (same contacts as LIHEAP above).

### 3. Delmarva Power Excess AMP Funds Arrearage Forgiveness (`Rider "R-AMP"`, Leaf 126a)
- **Authority & Status:** Filed December 14, 2026, **effective December 2, 2026** (Order No. 11157 in Docket No. 26-1158). Replaces the concluded original AMP Pilot by distributing unspent Exelon-committed AMP funds via direct arrearage forgiveness.
- **Who Qualifies:** Delmarva Power Delaware electric residential customers (including residential leaseholders under written or unwritten leases, and **including customers with active medical certifications**) whose gross income is **≤ 60% of Delaware SMI** (verified by state/non-profit assistance agencies), not disconnected for >90 days for non-payment, and with no account fraud. Prior AMP Pilot enrollment is **not** required.
- **How Much It Saves:** Direct arrearage forgiveness up to a **`$6,000` cap**, applied to the customer's oldest Delmarva balances.
- **Combinable with Competitive Supplier?** Per Leaf 125 § B, Rider `R-AMP` applies strictly to **Delmarva delivery/distribution and SOS charges** (does not forgive third-party supplier arrears).
- **How to Apply:** Income verification via state/non-profit assistance agencies (DHSS / Catholic Charities) and Delmarva Power Customer Care (`1-800-375-7117`; `https://www.delmarva.com/my-account/customer-support/assistance-programs-de`).

### 4. Delmarva Power Customer Relief Fund / Delaware Energy Fund (Energize Delaware)
- **Status as of December 24, 2026:** **CLOSED / FUNDS EXHAUSTED** for Delmarva Power Customer Relief Fund applications. Confirmed directly via Delmarva Power's live Content API (`/customer-relief-fund`): *"Applications for the Delmarva Power Delaware Customer Relief Fund administered by Energize Delaware and United Way of Delaware are now closed."* Established in 2025 under House Substitute 1 for House Bill 50 with a one-time `$4.5M` Exelon contribution to the Delaware Energy Fund; previously provided one-time bill-credit grants (`$300–$500` historical) to limited-to-moderate-income Delmarva customers.
- **Related Resource:** Delaware Energy Fund / Energize Delaware general hotline `888-735-1510` (`https://www.energizedelaware.org/delaware-energy-fund/`).

### 5. Good Neighbor Energy Fund (Delmarva Power & Salvation Army)
- **Who Qualifies:** Delmarva Power Delaware electric customers facing financial hardship (`https://www.delmarva.com/my-account/customer-support/assistance-programs-de/bill-payment-assistance`). Exact income cap and grant maximum are set by the Salvation Army (`UNCONFIRMED`).
- **How Much It Saves:** Hardship bill grant; Delmarva matches customer donations `$1` for every `$3` collected up to `$70,000`.
- **Combinable with Competitive Supplier?** `UNCONFIRMED` (paid toward Delmarva electric account).
- **How to Apply:** Contact local Delaware Salvation Army or Delmarva Assistance Finder (`https://secure.delmarva.com/assistance/landing`).

### 6. Budget Billing, Extended Due Date, & Payment Arrangements
- **Budget Billing:** 12-month levelized monthly billing available to residential Delmarva Power customers (`1-800-375-7117`, `https://www.delmarva.com/my-account/customer-support/assistance-programs-de/budget-billing`) and DEC members in good standing (`https://www.delaware.coop/member-services/billing`). Combinable with competitive suppliers on Delmarva consolidated billing (`UNCONFIRMED` whether budget billing levelizes third-party supplier charges or only Delmarva charges).
- **Extended Due Date / One-Time Payment Delay / Installment Agreements:** Delmarva offers a 14-calendar-day due-date extension and one-time payment delay (`delmarva.com/my-account/customer-support/assistance-programs-de`). Under `26 Del. C. § 117(f)(2)c` and `26 Del. Admin. Code § 3002-3.2.3`, regulated utilities must offer an initial installment agreement spreading undisputed arrearages over at least the period during which the unpaid bills accrued.

### 7. Statutory Disconnection, Extreme Weather, Medical, Senior, Disability & Military Protections
- **Statutory Weather & Holiday Moratoria (`26 Del. C. § 117`, as amended by `85 Del. Laws, c. 253`, applying to BOTH Delmarva Power and DEC per `26 Del. C. § 224(5)`):**
  - **Cold Weather Ban (`§ 117(e)(1)`):** No shutoff for nonpayment on any day when the 8:00 AM NWS temperature at an airport in the same county is **35°F or below** *(tightened by statute from the older 32°F threshold in `26 Del. Admin. Code § 3002-6.1.1`)*.
  - **Hot Weather Ban (`§ 117(e)(2)`):** No electric shutoff on any day when the 8:00 AM NWS forecast predicts a **Heat Index of 95°F or above** at an airport in the same county *(tightened by statute from the older 105°F threshold in `§ 3002-6.1.2`)*.
  - **Winter Holiday Moratorium (`§ 117(c)(2)`):** No non-emergency shutoffs from **December 21 through January 1**.
  - **Hours & Notice (`§ 117(c)(1), (f)(1)`):** Shutoffs restricted to 8:00 AM–4:00 PM Mon–Thu (Wed if Thu/Fri is a holiday); **14 calendar days** advance written notice during heating (Nov 1–Mar 31) and cooling (Jun 1–Sep 30) seasons, plus ≥2 phone/text/email attempts (one after 5:00 PM) in heating season and ≥1 in cooling season.
- **Medical / Life-Support Protections (`26 Del. C. § 117(d)`):**
  - **Shutoff Prohibition:** A signed medical certification from a licensed physician, physician associate (PA), or advanced nurse practitioner (APRN) stating termination would adversely affect an occupant's health or recovery **bars disconnection for 120 days** (renewable with good-faith payment efforts).
  - **Delmarva Emergency Medical Equipment Notification Program:** Provides advance notice of scheduled outages and severe storm alerts with physician certification (`https://www.delmarva.com/my-account/customer-support/assistance-programs-de/emergency-medical-equipment`). Note: Notification enrollment alone does **not** exempt an account from nonpayment shutoff without a `§ 117(d)` medical certificate.
- **Voluntary Third-Party Notification (`26 Del. C. § 117(b)(2)`):** Every gas and electric utility must allow customers to designate a third party (such as a family member or caregiver) to receive copies of termination notices.
- **Senior / Disability / Military / Veteran Discounts:** Delaware has **no** statutory or Delmarva tariffed rate discount solely for seniors, people with disabilities, or military/veterans. Seniors (60+) and disabled households receive priority in LIHEAP/SCAP cooling assistance and access to third-party/medical protections. Veterans experiencing utility hardship may seek non-utility emergency aid via Delaware Supportive Services for Veteran Families (SSVF).

### 8. Delaware Community Solar Program (Community Energy Facilities — `26 Del. C. §§ 1014(f), 1022`; `85 Del. Laws, c. 448`; `26 Del. Admin. Code § 3013`)
- **Who Qualifies:** **All Delmarva Power Delaware electric customers** (homeowners and renters; up to 4 subscriptions totaling ≤110% of 2-year average annual usage; projects ≤4 MW). Not available to DEC or municipal utility customers under the PSC program (DEC runs a separate Co-op Community Solar program).
  - **Low-Income Carve-Out & Income Limits:**
    - *Legacy projects (Final Certificate to Operate [FCTO] issued on or before Sept 2, 2026):* Must include **≥15% low-income subscribers** at or below **200% FPL or 60% SMI**, whichever is greater (`26 Del. C. § 1014(f)(16)e`). Categorical proof accepted under `26 Del. Admin. Code § 3013-7.1` includes **Medicaid, SSI, TANF, GA, WIC, LIHEAP, SNAP**, residing in a qualifying census block or low-income master-metered building, or written self-attestation.
    - *New projects (FCTO issued on or after Sept 3, 2026, under `85 Del. Laws, c. 448`):* Must allocate **≥15% of kWh output** to **low- to moderate-income (LMI)** customers at or below **350% FPL or 80% SMI**, whichever is greater (`26 Del. C. § 1014(f)(16)f`).
- **How Much It Saves:**
  - *Projects certified on or after Sept 3, 2026:* Statutory minimum guaranteed bill-credit savings of **≥20%** for income-qualified LMI subscribers and **≥10%** for standard residential subscribers, net of all fees (`26 Del. C. § 1022(c)(2)`). No credit checks, no upfront enrollment fees, and no early termination fees permitted (`§ 1022(b)(4), (c)(1)`).
  - *Legacy projects (FCTO on or before Sept 2, 2026):* Must provide a positive net discount after subscription fees (`§ 1022(c)(3)`); 3-day rescission right and no ETF upon moving outside Delmarva territory (`depsc.delaware.gov/consumer-information/`).
  - *Billing:* Consolidated utility billing ("net crediting" on the single Delmarva bill) is default for projects certified on/after Sept 3, 2026 and must be available to all CEFs by **October 1, 2027** (`26 Del. C. § 1022(b)(2), (e)(3)`).
- **Combinable with Competitive Electric Supplier?** **Yes — explicitly confirmed.** Under `26 Del. Admin. Code § 3013-12.1` and Delmarva Tariff Rider `CEF-S` (`Original Leaf No. 137 § A.2 & B.3`), eligible subscribers *"may take Supply service from the Company via SOS/HPS or be served by a Third Party Supplier."* For customers with a third-party supplier, the monthly community solar bill credit is valued at the sum of volumetric distribution charges (plus EDIT/DSIC) and **Delmarva's SOS rate** for the customer's rate class.
- **How to Apply:** Review PSC-certified projects at `https://depsc.delaware.gov/consumer-information/` (list of FCTO-approved projects: `https://depsc.delaware.gov/wp-content/uploads/sites/54/2026/05/Copy-of-FCTO-WEBLIST-050626.xlsx`) and Delmarva Community Solar info at `https://www.delmarva.com/smart-energy/my-green-power-connection/community-solar`.

### 9. Municipal / CCA Low-Income Provisions
- Not applicable — Delaware has no municipal or community choice aggregation (CCA) statute.

---

## Sources

1. **Delaware Code Title 26, Chapter 10 (Electric Utility Restructuring, §§ 1001–1022, incl. 85 Del. Laws, c. 448):** `https://delcode.delaware.gov/title26/c010/index.html`
2. **Delaware Code Title 26, Chapter 1, Subchapter I (§ 117 — Termination of Service, 85 Del. Laws, c. 253):** `https://delcode.delaware.gov/title26/c001/sc01/index.html`
3. **Delaware Code Title 26, Chapter 1, Subchapter II (§§ 202, 223, 224 — Electric Cooperative Exemption & Retained Regulations):** `https://delcode.delaware.gov/title26/c001/sc02/index.html`
4. **Delaware Code Title 30, Chapter 55 (§§ 5501–5506 — Public Utilities Taxes & Residential Exemption § 5506(e)):** `https://delcode.delaware.gov/title30/c055/index.html`
5. **26 Del. Admin. Code § 3001 (Rules for Certification and Regulation of Electric Suppliers, 27 DE Reg. 983, eff. June 1, 2024):** `https://www.law.cornell.edu/regulations/delaware/title-26/3000/3001` (sections 1.0, 4.0, 6.0, 7.0, 8.0, 9.0, 10.0, 11.0)
6. **26 Del. Admin. Code § 3002 (Regulations Governing Termination of Residential Electric or Natural Gas Service):** `https://www.law.cornell.edu/regulations/delaware/26-Del-Admin-Code-SS-3002-3.0` and `SS-3002-6.0`
7. **26 Del. Admin. Code § 3013 (Rules for and Regulation of Community Energy Facilities, 27 DE Reg. 987):** `https://www.law.cornell.edu/regulations/delaware/title-26/3000/3013` (sections 7.0, 9.0, 12.0)
8. **Delaware PSC — Customer Electric Choice Portal & `robots.txt`:** `https://depsc.delaware.gov/customer-electric-choice/` and `https://depsc.delaware.gov/robots.txt`
9. **Delaware PSC — Standard Offer Service & Liberty Consulting Final Report (Feb 18, 2026):** `https://depsc.delaware.gov/standard-offer-service/` and `https://depsc.delaware.gov/wp-content/uploads/sites/54/2026/02/Liberty-DE-PSC-2026-DE-SOS-Technical-Consultant-Final-Report-02-18-2026.pdf`
10. **Delaware PSC — Docket No. 25-1555 Opening Order Public Notice (Delmarva Electric Base Rate Case):** `https://depsc.delaware.gov/wp-content/uploads/sites/54/2026/03/25-1555-Delmarva-Electric-Rate-Case-Opening-Order-Public-Notice.pdf`
11. **Delaware Division of the Public Advocate — Dec 23, 2026 Press Release (Docket No. 25-1555 Testimony):** `https://news.delaware.gov/2026/12/23/delaware-public-advocate-recommends-rejecting-96-of-delmarva-powers-proposed-electric-rate-increase/`
12. **Delaware PSC — Community Solar (Community Energy Facilities) & Consumer Information:** `https://depsc.delaware.gov/community-energy-facilities/` and `https://depsc.delaware.gov/consumer-information/`
13. **Delmarva Power & Light Company — Delaware Electric Tariff `P.S.C. Del. No. 8 - Electric` (Filed Dec 14, 2026):** `https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/blt62f3e22e86bbad0a/6b24121cb909af7a7c14d947/2026.12.14_filing_DPL_DE_Electric_Primary_tar_(C.pdf?branch=prod_alias` (discovered via Delmarva Content API: `https://eudapi.delmarva.com/content-api/api/content/products/other/pages?url=/my-account/my-dashboard/rates-tariffs/delaware-electric/current-tariffs&environment=live`)
14. **Delmarva Power — Delaware Renewable Portfolio Compliance Rate (RPCR) Table (June–Dec 2026):** `https://www.delmarva.com/cdn/assets/v3/assets/blt47b6e332b18fb457/blt1075ed3a862f315b/6a0f4a312b4519b154cb738a/RPCR_Table_I-net_posting_eff_June_to_December_.pdf?branch=prod_alias`
15. **Delmarva Power — Delaware Residential Price to Compare Chart (Effective Sept 1, 2026):** `https://www.delmarva.com/cdn/images/v3/assets/blt47b6e332b18fb457/blte8d7e1b1b2f12aea/6a985997992a390d76f5b8b9/DPL_PTC_2026.png?branch=prod_alias` (via `/my-account/my-service/customer-choice-de/price-to-compare-residential`)
16. **Delmarva Power — Delaware Assistance Programs, Customer Relief Fund, Emergency Medical Equipment, & EV Charging Rates:** `https://www.delmarva.com/my-account/customer-support/assistance-programs-de` and `https://www.delmarva.com/smart-energy/innovation-technology/electric-vehicles-de` (queried via `https://eudapi.delmarva.com/content-api/...`)
17. **Catholic Charities of the Diocese of Wilmington — PY 2027 Delaware LIHEAP Income and Benefit Guidelines PDF & Program Page:** `https://cdn.diocesanweb.org/beacon/ccwilm/wp-content/uploads/2026/07/LIHEAP_DEAP-PY-2027_INCOME-GUIDELINES.pdf` and `https://www.ccwilm.org/basic-needs/energy-assistance/`
18. **Delaware DHSS — Energy Assistance Program (LIHEAP):** `https://dhss.delaware.gov/dssc/liheap/`
19. **Energize Delaware — Delaware Energy Fund:** `https://www.energizedelaware.org/delaware-energy-fund/`
20. **Delaware Electric Cooperative (DEC) — Member Choice, Billing, & Beat the Peak:** `https://www.delaware.coop/about/member-choice`, `https://www.delaware.coop/member-services/billing`, `https://www.delaware.coop/press-room/beat-peak-saved-delaware-electric-co-op-members-millions-2025`
21. **Delaware Municipal Electric Corporation (DEMEC) — Members & Member Energy Grants:** `https://www.demecinc.net/about-demec/members/` and `https://www.demecinc.net/member-energy-grants/`
22. **U.S. EIA — Table 5.A (2024 Average Monthly Bill – Residential, Form EIA-861, Oct 7, 2025):** `https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`
23. **U.S. EIA — API v2 Retail Electricity Sales (2023–2025 Annual Delaware Residential):** `https://api.eia.gov/v2/electricity/retail-sales/data/`
24. **OpenEI Utility Rate Database (URDB) API:** `https://api.openei.org/utility_rates`

---

## UNCONFIRMED

- **Official Switcher Savings / Overpayment Report:** No primary DE PSC or DE DPA report quantifying aggregate dollars or ¢/kWh overpaid/saved by Delaware residential customers switching to third-party electric suppliers was found; Delaware does not appear to publish an annual retail choice price-comparison audit.
- **Exact July 2026 Residential Switching Participation Percentage:** The DE PSC's monthly `.xlsx` enrollment workbooks (`Copy-of-2026-07-DPSC-Choice-REPORT-Fuel-Mix_Difference.xlsx`) were rejected by the DE PSC F5 BIG-IP ASM WAF on automated `curl` and corrupted as UTF-8 text when fetched via `read_url_content`, so exact 2026 residential switcher counts/share were not verified directly.
- **EIA 2026 YTD Average Residential Retail Price:** EIA's `epm_table_grapher.php` returned HTTP 403 (Akamai WAF) to bare `curl`, the `.xlsx` download was UTF-8-mangled, and `api.eia.gov` `DEMO_KEY` hit its rate limit on the monthly 2026 query; the 2025 (`17.15¢/kWh`) and 2024 (`16.57¢/kWh`, `911 kWh/mo`) annual benchmarks were directly confirmed, while 2026 YTD (cited as `18.08¢/kWh` through Sept 2026 in search summaries) remains unconfirmed in a primary EIA table.
- **Delaware Electric Cooperative (DEC) Exact 2026 Tariff Rates:** DEC's `/member-services/rates-and-fees` and `/energy-savings-programs/co-op-community-solar` pages returned HTTP 403, so DEC's exact 2026 Schedule `R` Service Charge, per-kWh distribution/energy rates, and monthly PCA were not verified from a primary DEC tariff PDF.
- **Individual DEMEC Municipal Utility 2026 Residential Rate Schedules:** Exact residential rate tables, TOU/EV options, and local assistance rules for each of the 9 DEMEC member utilities (Newark, New Castle, Middletown, Clayton, Smyrna, Dover, Milford, Lewes, Seaford) were not individually pulled.
- **Delmarva Power 2026 Rider `EE` Rate (Prior to Jan 1, 2027):** The Dec 14, 2026 tariff PDF includes Eleventh Revised Leaf No. 127 showing Rider `EE` at `$0.000880/kWh` effective January 1, 2027 (Order No. 11143); the immediately preceding 2026 Rider `EE` rate was superseded on Leaf 127 and was not separately retrieved.
- **Account Blocks / Switch-Holds & Budget Billing / LIHEAP / Good Neighbor Supplier Combinability Edge Cases:** Neither `26 Del. Admin. Code § 3001` nor Delmarva's tariff specifies a voluntary residential supplier switch-block; Good Neighbor Energy Fund income/grant caps and whether Delmarva Budget Billing or Catholic Charities LIHEAP payments cover dual-billed (non-consolidated) third-party supplier invoices could not be confirmed from primary documentation.
- **Minor Discrepancy on Summer `R-SH` SOS Rate:** Delmarva Tariff Leaf 40 lists Summer `R-SH` SOS Supply (incl. PCA) as `$0.111059/kWh` (`10.61¢ + 0.50¢`), whereas Delmarva's `DPL_PTC_2026.png` chart prints `10.52¢ + 0.50¢ + 2.14¢ = 13.16¢/kWh` (a `0.09¢/kWh` difference); the underlying reconciliation is unconfirmed.
