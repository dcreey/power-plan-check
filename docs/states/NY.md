# New York (NY)

- **Research date:** 2026-12-24
- **Retail electricity choice status:** Full residential retail choice for the 6 PSC-regulated investor-owned utilities (IOUs), subject to strict NY PSC ESCO Reset Order product restrictions (Case 15-M-0127) and a ban on regular ESCO contracts for low-income Energy Affordability Program (EAP) customers. Long Island Power Authority (LIPA / PSEG Long Island) operates a separate retail access program ("Long Island Choice") that is nearly inactive for residential customers (1 active offer statewide on Power to Choose). Excluded: 47 municipal electric utilities and 4 rural electric cooperatives.
- **Primary regulatory commission:** New York State Public Service Commission (NY PSC) / Department of Public Service (DPS) (`https://dps.ny.gov/`) — LIPA/PSEG Long Island rates are governed by the LIPA Board of Trustees with DPS Long Island oversight rather than traditional PSC rate-setting.

---

## 1. Retail Electricity Choice Status

New York restructured its electric industry by administrative order rather than a single deregulation statute:

- **Foundational Order:** **NY PSC Case 94-E-0952, Opinion No. 96-12** (*In the Matter of Competitive Opportunities Regarding Electric Service*, issued May 20, 1996), which unbundled generation from regulated transmission and distribution, directed creation of the NYISO, and opened retail supply competition across the state's investor-owned utilities.
- **Governing Statutes & Rules:**
  - **N.Y. Public Service Law (PSL)** — general commission authority, utility tariffs, and residential consumer protections under **Article 2 (Home Energy Fair Practices Act / HEFPA, PSL §§ 30–53)**, extended to Energy Service Companies (ESCOs) by Chapter 686 of the Laws of 2002.
  - **N.Y. General Business Law (GBL) § 349-d** (*Energy Services Company Consumers Bill of Rights*) — statutory marketing, disclosure, rescission, renewal, and early termination fee caps for ESCOs.
  - **NY PSC Uniform Business Practices (UBP)** (Case 98-M-1343, as amended) — binding operational rules between utilities and ESCOs.
  - **NY PSC ESCO Reset Order (Case 15-M-0127)** (*Order Adopting Changes to the Retail Access Energy Market and Establishing Further Process*, issued December 12, 2019, and subsequent rehearing/compliance orders) — strictly limits the types of products ESCOs may sell to mass-market (residential and small commercial) customers.

### Utilities Covered vs. Excluded

| Segment | Entities | Retail Choice Status |
|---|---|---|
| **6 PSC-Regulated IOUs** | Consolidated Edison (Con Edison), Niagara Mohawk Power Corp. d/b/a National Grid, New York State Electric & Gas (NYSEG), Rochester Gas & Electric (RG&E), Central Hudson Gas & Electric, Orange & Rockland Utilities (O&R) | **Full retail choice** for standard residential customers (subject to Case 15-M-0127 product rules) |
| **Long Island Public Authority** | Long Island Power Authority (LIPA), operated by PSEG Long Island | **Limited / practically dormant** — operates "Long Island Choice" (LI Choice) allowing ESCO supply, but non-bypassable Local Supply Charge still applies to all customers and only **1 active residential electric offer** appeared on NY Power to Choose on 2026-12-24 |
| **Municipal Electric Utilities** | **47 municipal electric utilities** statewide (40 members of the Municipal Electric Utilities Association [MEUA]; 34 members of the New York Municipal Power Agency [NYMPA] formed under Gen. Mun. Law § 119-o) | **Excluded** (no retail choice; publicly owned systems, mostly supplied with low-cost NYPA hydro + NYMPA) |
| **Rural Electric Cooperatives** | **4 rural electric cooperatives** statewide (per NYPA) | **Excluded** (no retail choice) |
| **Low-Income Utility Customers (EAP / APP)** | Residential accounts enrolled in any IOU's Energy Affordability Program (EAP) | **Effectively excluded from ESCOs** — PSC orders (Cases 12-M-0476 / 15-M-0127) prohibit ESCOs from serving low-income assistance customers without an approved Guaranteed Savings Product; NY DPS's live `GetLowIncomeESCOs` API returned **`[]` (zero approved ESCOs statewide)** on 2026-12-24 |

---

## 2. Retail Choice Details

### Official Shopping Site & Data Accessibility

- **Official Portal:** **NYS DPS Power to Choose** — `https://documents.dps.ny.gov/PTC/home`
  - *Note:* The vanity hostname `powertochoose.ny.gov` failed DNS resolution (`Could not resolve host`) when tested on 2026-12-24; the canonical live portal is `https://documents.dps.ny.gov/PTC/home`.
- **Architecture & Free Downloadable API / Bulk Data:**
  - The portal is an Angular Single Page Application (`main.44b57a740cd3ed9d.js`) backed by an **unauthenticated JSON REST API** under `https://documents.dps.ny.gov/PTC/api/Service/`:
    - **Bulk statewide active offers (JSON):** `https://documents.dps.ny.gov/PTC/api/Service/GetActiveOffersRpt` — verified live on 2026-12-24 (~297 KB JSON; **488 total active offers**, of which **438 are residential electric** and 50 are gas).
    - **Active offers by ZIP (JSON):** `https://documents.dps.ny.gov/PTC/api/Service/GetActiveOffersByZip/{zip}` (e.g., `/10001` returned ~38.5 KB JSON).
    - **Utilities by ZIP (JSON):** `https://documents.dps.ny.gov/PTC/api/Service/GetUtilitiesByZip/{zip}`
    - **ZIP/Postal directory:** `https://documents.dps.ny.gov/PTC/api/Service/GetEscoZipAndPostalName/`
    - **Low-income-approved ESCOs:** `https://documents.dps.ny.gov/PTC/api/Service/GetLowIncomeESCOs` (returned `[]` on 2026-12-24) and `/GetLowIncomeEscosByZip/{zip}`
    - **Historical ESCO quarterly pricing bulk dataset (JSON):** `https://documents.dps.ny.gov/PTC/api/Service/GetHistoricPrices/data-set/` (~4.5 MB JSON; quarterly ESCO residential averages by utility zone).
    - **Inactive offers report & ESCO directory:** `/GetInActiveOffersRpt`, `/GetEscos`
- **Live Offer Snapshot (from `GetActiveOffersRpt`, fetched 2026-12-24):**
  - **438 active residential electric offers** statewide: National Grid (123), NYSEG (121), Con Edison (90), O&R (38), RG&E (37), Central Hudson (28), LIPA (1).
  - **Structure:** 333 Fixed, 105 Variable; **339 Renewable (`RENEWABLE_ENERGY_OFFER: Yes`)**, 99 Non-Renewable; **19 Guaranteed Savings**, 419 Non-Guaranteed Savings; 52 with cancellation fees, 386 with no cancellation fee.
  - **Update frequency:** Real-time / daily as ESCOs post or modify offers (latest `CREATED_DATE` / `UPDATED_DATE` timestamps in the feed on 2026-12-24 were `12/23/2026 12:49:47 PM`).
- **NY Open Data (`data.ny.gov`) check:** Queried Socrata catalog API (`api.us.socrata.com/api/catalog/v1?domains=data.ny.gov`) on 2026-12-24. **No ESCO offer or ESCO pricing datasets exist on `data.ny.gov`**. Useful DPS datasets on `data.ny.gov` are limited to utility service territories (`awza-4vgu`), historical base delivery rate changes (`ddrw-g9a6`), Utility Energy Registry usage (`g2x3-izm4`), and distributed solar projects (`wgsj-jt5f`).
- **`robots.txt`, WAF & Automated Fetching Observations:**
  - `https://documents.dps.ny.gov/robots.txt` returned **HTTP 404** (no crawl disallow directives on the Power to Choose host).
  - `https://dps.ny.gov/robots.txt` is standard Drupal boilerplate (allows normal page crawling; `dps.ny.gov` returned HTTP 403 to one automated HTTP fetch, indicating bot filtering on the main CMS host).
  - **Important WAF / TLS caveat:** Direct requests from local `curl` and plain Node 22 `fetch()` to `https://documents.dps.ny.gov/PTC/...` resulted in TCP **`ECONNRESET` / `Connection reset by peer`**, whereas proxied HTTP requests returned HTTP 200 cleanly on every endpoint. Power Plan Check should test connectivity from its GitHub Actions / build runner IP and TLS stack before relying on direct scheduled fetches, and inspect site terms of use (not found as a separate static page on `documents.dps.ny.gov/PTC`; `UNCONFIRMED`).

### Default Utility Supply Prices ("Market Supply Charge" / "Electric Supply Charge")

**Critical New York structural feature:** Unlike Massachusetts, Connecticut, or Pennsylvania (where utility default supply is fixed for 3–6 months), **New York investor-owned utilities do NOT offer a fixed 6-month Price to Compare**. Instead, NY default utility supply **fluctuates every month** (or daily across each customer's exact meter-read cycle) as a direct no-markup pass-through of NYISO wholesale energy, capacity, ancillary services, utility hedges, Clean Energy Standard Supply (CESS — RECs/ZECs/ORECs), and the Merchant Function Charge (MFC). Because NY default supply is variable monthly, there are **no pre-published fixed January–June 2027 default supply rates** — utilities only publish historical/current monthly rates and 12-month trailing averages (used as the benchmark for the Case 15-M-0127 5% fixed-rate cap).

| Utility | Default Supply Mechanism | Verified 2026 Rates (¢/kWh, excl. GRT & local sales tax) | Reset Frequency & Primary Source |
|---|---|---|---|
| **Con Edison** (SC 1 Rate I) | Market Supply Charge (MSC, incl. Capacity) + MFC + CESS (+ MSC Adjustment) | **Nov 19–Dec 21, 2026 cycle:** MSC **11.726¢** (NYC Zone J; includes 3.481¢ capacity) / **9.843¢** (Westchester Zone I; includes 1.768¢ capacity) + MFC **0.443¢** (eff. 12/1/2026) + CESS **0.504¢** (eff. 4/1/2026) = **~12.67¢/kWh (NYC)** and **~10.79¢/kWh (Westchester)** *(excl. monthly MSC adjustment)*. Jan–Sep 2026 ConEd total supply ranged 11.73¢–17.82¢ (NYC) and 10.72¢–17.36¢ (Westchester). | Monthly / per billing trip; direct CSV `LDS_APPND.CSV` + PSC No. 10 Statements (`msccap-202612.pdf`, `mfc-202612.pdf`, `cess-202604.pdf`) |
| **National Grid (Niagara Mohawk)** (SC-1) | Electricity Supply Cost (ESCost) + Electricity Supply Reconciliation Mechanism (ESRM) + CESS + MFC | **Aug 2026 (Statement No. 181, latest 2026 PDF verified):** ESCost + ESRM by NYISO Load Zone: Zone A West **8.889¢** (7.810¢ + 1.079¢), Zone B Genesee **9.013¢**, Zone C Central **9.550¢**, Zone D North **9.341¢**, Zone E Utica **9.622¢**, Zone F Capital **10.282¢** *(plus MFC: 2.575% of supply + 0.053¢/kWh eff. 4/1/2026, and CESS)*. Jan 2026 base ESCost ranged 13.33¢–16.75¢ across Zones A–F. Exact Nov–Dec 2026 PDF: `UNCONFIRMED`. | Monthly by NYISO Load Zone (A–F); PSC No. 220 Statements (`statsc181-220.pdf`, `statmfc23_220.pdf`) |
| **NYSEG** (SC 1) | NYSEG Supply Service (NSS — daily market-weighted) + MFC | **Trailing 12-month avg (10/1/2025–9/30/2026, official NYSEG filing):** East **11.461¢**, Lower Hudson Valley **11.683¢**, West **10.824¢** *(incl. MFC)*. Exact Dec 2026 single-month rate: `UNCONFIRMED` (nyseg.com returned HTTP/2 `INTERNAL_ERROR` to automated fetches). | Daily market weighted per billing cycle; quarterly 12-month averages published (`nyseg.com`) |
| **RG&E** (SC 1) | RG&E Supply Service (daily market-weighted) + MFC | Exact late-2026 primary-source monthly PDF: `UNCONFIRMED` (secondary sources cite ~8.95¢–9.99¢/kWh trailing average; `rge.com` shares Avangrid platform). | Daily market weighted per billing cycle (`rge.com`) |
| **Central Hudson** (SC 1) | Market Price Charge (MPC, incl. CES) + Market Price Adjustment (MPA) + MFC | **Dec 2026:** **9.859¢/kWh** (standard); **Nov 2026:** **8.086¢/kWh**; **Oct 2026:** **12.078¢/kWh**; **Aug 2026:** **13.778¢/kWh**; **Feb 2026:** **15.195¢/kWh** (per Central Hudson Electric Supply Prices page; 12-mo avg ~12.27¢). | Monthly (`cenhud.com/en/account-resources/rates/electric-supply-prices/`) |
| **Orange & Rockland (O&R)** (SC 1) | Market Supply Charge (MSC, incl. ZEC/REC & adjustment) + MFC | **Nov 2026:** **9.657¢/kWh** (Forecast MSC 8.982¢ + Adjustment 0.304¢ + ZEC/REC 0.371¢; excl. MFC ~0.43¢); **Oct 2026:** ~9.72¢/kWh. Exact Dec 2026 MSC PDF: `UNCONFIRMED`. | Monthly (`oru.com`, PSC No. 3) |
| **LIPA / PSEG Long Island** (Rate 180) | Power Supply Charge (PSC = Local Supply Rate + Market Supply Rate) | **Dec 1, 2026:** **12.4814¢/kWh** (Local Supply **2.1024¢** [non-bypassable] + Market Supply **10.3790¢** [bypassable under LI Choice]); **Nov 2026:** **14.2906¢/kWh** (Local 1.1094¢ + Market 13.1812¢); **Oct 2026:** **13.9200¢/kWh**; **12-mo weighted avg Market Supply Rate (as of Dec 2026):** **12.1076¢/kWh**. | Monthly (`psegliny.com/aboutpseglongisland/ratesandtariffs/rateinformation`) |

### Switching Rules (UBP Section 5 & GBL § 349-d)

- **Initial Rescission Period:** Residential customers have **3 business days** from receipt of the written sales agreement to cancel/rescind without penalty or fee (**GBL § 349-d**; **UBP Section 5**).
  - *Prepayment plans:* Residential customers on a permitted prepayment plan have **90 calendar days** to cancel without penalty, with unused funds refunded within 30 business days (GBL § 349-d).
- **Post-Renewal / Material-Change Rescission:** ESCOs must send written notice **30 to 60 days** before contract renewal or a material change. Under **GBL § 349-d(6)**, residential customers may also cancel an auto-renewed contract without early termination fee **within 3 business days of receiving the first billing statement** under the renewed terms.
- **Switching Timeline (Accelerated Switching):** Under NY PSC's accelerated switching rules in **UBP Section 5**, electric switches are processed via EDI off-cycle in as little as **5 business days** (rather than waiting for a monthly meter read). The 3-business-day rescission period runs concurrently; the utility sends a verification letter within **1 calendar day** of accepting the enrollment, and the customer can cancel up until the day before the switch takes effect.
- **Per-Cycle Frequency Limit:** Utilities accept **only 1 valid enrollment request per commodity per switching cycle**; if multiple requests arrive, the first valid request is honored and subsequent ones are rejected (UBP Section 5).
- **Minimum Stay / Return to Default Service:** **No minimum stay** applies when returning to standard utility default supply (SC 1 flat rate). *(Note: Opting into special utility delivery rates—such as Con Edison SC 1 Rate III Voluntary Time-of-Day or Rate IV Demand-Based—carries tariff-level rate-class lockouts, e.g., 1-year Full Service commitment and 18-month re-enrollment ineligibility upon leaving Rate III/IV, per PSC No. 10 Leaves 389.1–389.2.)*
- **Account Blocks / Switch-Holds:** Utilities enforce automatic **low-income (EAP/APP) ESCO blocks** preventing non-compliant ESCO enrollments on EAP accounts. General customer-initiated ESCO account blocks ("slamming blocks") exist on some utilities; exact uniform statewide block rule text is `UNCONFIRMED`.

### Cancellation-Fee (ETF) Caps & Product Restrictions (GBL § 349-d & Case 15-M-0127)

- **Statutory Early Termination Fee (ETF) Caps (GBL § 349-d(5)):** An ESCO may **not** charge a residential termination fee exceeding:
  1. **$100** if the remaining contract term is **less than 12 months**;
  2. **$200** if the remaining contract term is **12 months or more**; OR
  3. **Twice the estimated average monthly energy bill** (ONLY if the ESCO provided a written estimate of the average monthly bill and maximum fee when the contract was offered).
  - **Zero ETF** applies if the customer cancels due to lack of affirmative consent to a material change or improper renewal notice (GBL § 349-d(6)).
- **NY PSC ESCO Reset Order Product Caps (Case 15-M-0127, December 12, 2019 Order):** Standard variable-rate non-renewable products are **prohibited** for residential customers. Mass-market ESCO electric offers are restricted to three compliant categories:
  1. **Guaranteed Savings Product:** Must mathematically guarantee the customer pays no more than the utility's default commodity rate, reconciled annually (only 19 active electric offers statewide on 2026-12-24).
  2. **Fixed-Rate Price-Capped Product:** Fixed rate capped at **no more than 5% above the trailing 12-month average utility supply rate**.
  3. **Compliant Renewable Electric Product:** Must provide a renewable energy mix **at least 50% greater** than the ESCO's Renewable Energy Standard (RES) obligation, sourced with NY-compliant RECs/Environmental Disclosure Program (EDP) compliance (accounting for **339 of 438** active electric offers on Power to Choose — note that compliant renewable products are **not** subject to the 5% trailing-average price cap, which is why variable renewable offers up to ~20¢–22¢/kWh still appear on Power to Choose!).
- **Auto-Renewal Rule (Case 15-M-0127):** Fixed-rate mass-market contracts with auto-renewal must default to a **variable-rate guaranteed-savings** product unless the customer gives explicit affirmative consent to renew into another compliant product.

### Community Choice Aggregation (CCA) — Major 2026 Regulatory Shift

- **Statutory / Regulatory Authority:** Authorized by **NY PSC Case 14-M-0224** (*Order Authorizing Framework for Community Choice Aggregation Opt-Out Program*, April 21, 2016; standardized rules updated January 2023). Allowed cities, towns, and villages to establish **opt-out** municipal aggregations for residential and small commercial electric/gas supply (historically over 80 municipalities participated through administrators such as Sustainable Westchester, MEGA, Joule Assets, Good Energy, etc.).
- **2026 Status — Proposed Discontinuation:** Following a PSC-ordered evaluation (November 2024), **active municipal CCA participation fell to zero** as existing CCA supply contracts wound down or expired by late 2025. On **August 25, 2026**, **DPS Staff filed a formal proposal in Case 14-M-0224 recommending that the PSC discontinue New York's CCA program framework**, finding that CCA programs had failed to deliver consistent savings over utility default supply or measurable incremental CLCPA climate gains. Public comments ran through late 2026; final PSC order is pending as of 2026-12-24.
- **Official Registry / Filings:** NY DPS DMM Case 14-M-0224 (`https://documents.dps.ny.gov/public/MatterManagement/CaseMaster.aspx?MatterCaseNo=14-M-0224`) and Matter 23-00028 (CCA Issue Resolution); NYSERDA Clean Energy Communities toolkit (`https://www.nyserda.ny.gov/`).

### Official Switcher Savings / Overcharge Reports

- **NY PSC Case 15-M-0127 Evidentiary Record (2014–2016 tracking period):** DPS Staff analyses and joint filings by the NY Attorney General, Utility Intervention Unit (UIU), PULP, and AARP documented that New York mass-market/residential ESCO customers paid nearly **$1.2 billion more** over a 36-month period than they would have paid on default utility supply. This evidentiary finding drove the December 2019 Reset Order.
- **NY Attorney General Enforcement:** The NYS Office of the Attorney General has secured multi-million-dollar restitution settlements against ESCOs (including Major Energy, Family Energy, and Liberty Power) for deceptive savings claims, unauthorized switching ("slamming"), and illegal termination fees.
- **Post-Reset (2023–2026) Statewide Aggregate Dollar Report:** No newer statewide aggregate DPS or NY AG dollar-overcharge total specifically covering 2023–2026 post-Reset ESCO billing was directly verified in primary filings (`UNCONFIRMED`); however, DPS Staff's August 25, 2026 CCA evaluation in Case 14-M-0224 separately confirmed that CCA ESCO supply participants frequently paid more than utility default rates.

---

## 3. Utilities & Bill-Lowering Options (Non-Choice / Limited-Choice Areas & Optional Utility Rates)

### Non-Choice & Limited-Choice Territories

- **47 Municipal Electric Utilities & 4 Rural Electric Cooperatives:** Excluded from retail choice (40 municipal systems belong to MEUA; 34 pool wholesale power through NYMPA). Customers receive bundled utility service, often among the lowest-cost electricity in New York due to NYPA hydropower allocations.
- **LIPA / PSEG Long Island (~1.1M+ customers):** Although Long Island Choice technically permits ESCO supply, only **1 residential electric offer** was active on Power to Choose as of 2026-12-24, and LIPA's non-bypassable Local Supply Rate (2.1024¢/kWh in Dec 2026) remains billed to all customers. For Long Island households, utility optional rates, community solar, and bill assistance are the primary levers.

### Household Bill-Lowering Options (Available Statewide Including Non-Choice / Default Customers)

1. **Optional Time-of-Use (TOU) / Time-of-Day / Demand Rates:**
   - **Con Edison (PSC No. 10, SC 1):**
     - **Rate III (Voluntary Time-of-Day, eff. 01/01/2027, Leaf 389.1):** $22.00/mo Customer Charge; Delivery **29.30¢/kWh** on-peak (Jun–Sep, all days 8 AM–midnight) / **18.00¢/kWh** on-peak (Oct–May) vs. **5.50¢/kWh** off-peak (midnight–8 AM all days). *(1-year Full Service commitment; 18-month lockout if leaving Rate III.)*
     - **Rate IV (Optional Demand-Based, eff. 01/01/2027, Leaf 389.2):** $33.00/mo Customer Charge; Billable Demand **$29.81/kW** summer on-peak (weekdays noon–8 PM) / **$22.93/kW** non-summer on-peak / **$7.73/kW** off-peak.
   - **National Grid Upstate NY (PSC No. 220, SC-1 VTOU):** Voluntary TOU with off-peak delivery & supply from **11 PM–7 AM** (super-peak supply 2 PM–6 PM weekdays in summer); higher fixed customer charge (~$23.42/mo; exact 2026 VTOU per-kWh delivery schedule `UNCONFIRMED` in primary PDF).
   - **NYSEG (PSC No. 120):** **SC-8 Residential Day/Night** ($22.00/mo customer charge; ≥1,000 kWh/mo eligibility; nighttime hours 11:30 PM–7:00 AM EST) and **SC-12 Residential TOU** (≥35,000 kWh/yr eligibility; on-peak/mid-peak/off-peak).
   - **PSEG Long Island (LIPA Tariff):** Actively transitioning residential customers to **Time-of-Day rates** (Rate Codes **190, 191, 192, 194, 195**; flat Rate 180 remains available by opt-out/choice). Under Rate 190/191/192, the Power Supply Charge applies a **60% Super Off-Peak multiplier** (7.4888¢/kWh in Dec 2026 vs. 12.4814¢ off-peak and 22.02¢–26.07¢ peak).
2. **Community Solar (VDER Value Stack):** Any residential customer in an IOU or PSEG Long Island territory can subscribe to a NY-Sun community solar farm and receive monthly VDER Value Stack bill credits on their utility bill—typically **5%–10% savings** for market-rate subscribers and **10%–20% savings** for low-to-moderate income (LMI) subscribers under NYSERDA's Inclusive Community Solar Adder (ICSA), without switching away from utility default supply.
3. **Budget / Levelized Billing:** Offered by all 6 IOUs and PSEG Long Island to smooth seasonal bills into 12 predictable monthly payments (automatically applied with opt-out for EAP customers).
4. **Low-Income Discounts & Assistance:** See Section 5 (EAP, EEAP, HEAP, Statewide Solar for All, HEFPA protections).

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Where Transmission Is Billed in New York
**Transmission is billed in DELIVERY (non-bypassable), NOT in Supply.** Across New York's IOUs (Con Edison, National Grid, NYSEG, RG&E, Central Hudson, O&R) and LIPA/PSEG Long Island, high-voltage transmission and local distribution infrastructure costs are recovered through regulated base delivery charges plus delivery-side transmission riders (such as National Grid's **Transmission Revenue Adjustment [TRA]** under PSC No. 220 Rule 43). Switching to an ESCO only replaces wholesale NYISO energy/capacity/ancillary commodity charges, the Merchant Function Charge (MFC), and Clean Energy Standard Supply (CESS).

### Largest Investor-Owned Utilities — Residential Delivery & Bill Structure

#### 1. Consolidated Edison (Con Edison — NYC & Westchester; ~3.5M+ electric customers)
- **Tariff:** Schedule for Electricity Service **P.S.C. No. 10**, **Service Classification No. 1 (SC 1) – Rate I** (Residential and Religious).
- **Rate Plan:** NY PSC Order in **Case 25-E-0072** (issued January 22, 2026; 3-year plan RY1 2026–RY3 2028; ~2.8%/yr average electric delivery increase).
- **Base Delivery Rates (verified directly from official `sc-202602.pdf` and live `electric-tariff.pdf` Leaf 388):**

| Component | Current 2026 (RY1, eff. 02/01/2026) | Upcoming Approved 2027 (RY2, eff. 01/01/2027) |
|---|---|---|
| **Customer Charge (Fixed)** | **$21.00 / month** | **$22.00 / month** |
| **Summer Delivery (Jun–Sep), first 250 kWh** | **$0.16402 / kWh** (16.402¢) | **$0.17246 / kWh** (17.246¢) |
| **Summer Delivery (Jun–Sep), over 250 kWh** | **$0.18858 / kWh** (18.858¢) | **$0.19828 / kWh** (19.828¢) |
| **Non-Summer Delivery (Oct–May), all kWh** | **$0.16402 / kWh** (16.402¢) | **$0.17246 / kWh** (17.246¢) |

- **Major Delivery Riders (SC 1 Rate I, verified from PSC No. 10 official PDF statements):**
  - **System Benefits Charge (SBC):** Eff. 03/01/2026 (Statement No. 18): NYSERDA SBC **$0.0039/kWh** + Company EE/BE **$0.0039/kWh** = **$0.0078/kWh**; **eff. 01/01/2027 (Statement No. 19):** NYSERDA SBC **$0.0033/kWh** + Company EE/BE **$0.0038/kWh** = **$0.0071/kWh**.
  - **Clean Energy Standard Delivery (CESD):** Eff. 02/01/2026 (Statement No. 7): **$0.000201/kWh**; **eff. 01/01/2027 (Statement No. 8):** **$0.001184/kWh**.
  - **Monthly Adjustment Clause (MAC):** Eff. 12/01/2026 (Statement No. 179): **$0.00882/kWh** (changes monthly).
  - **Revenue Decoupling Mechanism (RDM):** Eff. 08/01/2026 (Statement No. 38): **($0.00815)/kWh credit** (resets semi-annually).
  - **Arrears Management Program (AMP) Surcharge:** Eff. 05/01/2026 (Statement No. 3): **$0.0011/kWh**.
  - **Additional variable delivery riders:** VDER Value Stack Cost Recovery (`vder-cr-202612.pdf`), Dynamic Load Management (DLM), EV Make-Ready.
- **Supply-Only Riders (bypassable with ESCO):** Merchant Function Charge (MFC, eff. 12/01/2026, Statement No. 183): **$0.004426/kWh**; Clean Energy Standard Supply (CESS, eff. 04/01/2026, Statement No. 12): **$0.005041/kWh**.
- **Gross Receipts Tax (GRT) Percentage Increase (`grt-202606.pdf`, Statement No. 33, eff. 06/02/2026):**
  - **New York City:** **+4.8562%** on residential delivery; **+2.4066%** on residential supply/other charges.
  - **City of Yonkers:** **+5.5758%** delivery; **+3.0928%** supply.
  - **Mount Vernon, New Rochelle, Peekskill, Rye, White Plains & All Villages:** **+3.3927%** delivery; **+1.0101%** supply.
  - **All Towns:** **+2.3347%** delivery; **0.0000%** supply.

#### 2. National Grid (Niagara Mohawk Power Corp. — Upstate NY; ~1.7M electric customers)
- **Tariff:** **P.S.C. No. 220 – Electricity**, **Service Classification No. 1 (SC-1)** (Standard Residential).
- **Base Delivery Rates (verified from `nationalgridus.com/Upstate-NY-Home/Rates/Service-Rates`):**
  - **Basic Service Charge (Fixed):** **$19.00 / month** (flat across all NYISO Load Zones A–F).
  - **Base Delivery Charge:** **$0.10013 / kWh** (10.013¢/kWh, flat year-round, no seasonal tiers).
- **Major Delivery Riders (SC-1, verified from official 2026 PSC No. 220 PDF statements):**
  - **System Benefits Charge (SBC):** Eff. 01/01/2026 (Statement No. 29): **$0.002981/kWh** (CEF $0.002386 + EE/BE + NYSERDA I&R + IEDR).
  - **Transmission Revenue Adjustment (TRA):** Eff. 07/31/2026 / 08/01/2026 (Statement No. 216): **$0.00228/kWh** (varies monthly).
  - **Clean Energy Standard Delivery (CESD):** Eff. 01/01/2026 (Statement No. 6): **$0.00019/kWh** ($0.00009 CESD + $0.00010 IEDR Phase 2).
  - **Revenue Decoupling Mechanism (RDM):** Eff. 07/31/2026 / 08/01/2026 (Statement No. 50): **($0.00224)/kWh credit**.
  - **Electric Vehicle Make-Ready (EVMR):** Eff. 01/30/2026 / 02/01/2026 (Statement No. 7): **$0.00147/kWh**.
  - **Arrears Management Program (AMP):** Eff. 08/01/2026 (Statement No. 7): **$0.00076/kWh** (Phase 2; Phase 1 $0.00000).
  - **Other riders:** Legacy Transition Charge (LTC), VDER Cost Recovery, Earnings Adjustment Mechanism (EAM), Rate Adjustment Mechanism (RAM), Energy Storage Surcharge (ESS), Dynamic Load Management (DLM) — all published as PDF statements on `nationalgridus.com/Upstate-NY-Home/Rates/Rate-Statements`.
- **Supply-Only Riders (bypassable with ESCO):** Merchant Function Charge (MFC, eff. 04/01/2026, Statement No. 23): **2.29%** uncollectible factor (applied to ESCost + ESRM + CESS) + **0.285%** working capital factor (applied to ESCost + ESRM) + **$0.00053/kWh** ($0.00012 procurement + $0.00041 credit/collection); plus Clean Energy Standard Supply (CESS).

#### 3. New York State Electric & Gas (NYSEG — Upstate/Southern Tier/Hudson Valley; ~900K+ electric customers)
- **Tariff:** **P.S.C. No. 120 – Electricity**, **Service Classification No. 1 (SC1)** (Standard Residential).
- **Base Delivery Rates (Temporary rates eff. June 1, 2026 under NY PSC Case 25-E-0375, Order dated May 14, 2026):**
  - **Customer Charge (Fixed):** **$19.00 / month**.
  - **Energy Delivery Charge:** **$0.09138 / kWh** (9.138¢/kWh).
  - **Bill Issuance Charge:** ~$0.89/bill (applies to certain non-consolidated billing; exact 2026 rider cents/kWh values for SBC/RDM/Transition/RAM/EVMR are `UNCONFIRMED` because `nyseg.com` returned HTTP/2 `INTERNAL_ERROR` on direct PDF fetches).

#### 4. LIPA / PSEG Long Island (Nassau, Suffolk & Rockaway Peninsula; ~1.1M+ electric customers)
- **Tariff:** LIPA Tariff for Electric Service, **Service Classification No. 1 — Rate Code 180** (Standard Flat Residential, eff. January 1, 2026):
  - **Service Charge (Fixed):** **$0.5600 / day** (~$16.80 for a 30-day month).
  - **Summer Delivery (Jun–Sep):** First 250 kWh **$0.1064/kWh**; over 250 kWh **$0.1348/kWh**.
  - **Non-Summer Delivery (Oct–May):** All kWh **$0.1064/kWh**.
  - **Riders:** Delivery Service Adjustment (DSA), Shoreham Property Tax Settlement Rider, Distributed Energy Resources Charge, Revenue Decoupling, etc. (exact late-2026 rider values `UNCONFIRMED`).

### State & Local Taxes and Statutory Surcharges

- **New York State Sales Tax (EXEMPT — 0%):** Under **N.Y. Tax Law § 1105-A**, residential electricity, natural gas, steam, fuel oil, coal, and qualifying propane/wood are **completely exempt from the 4% NY State sales tax** and from the **⅜% (0.375%) Metropolitan Commuter Transportation District (MCTD) sales tax**.
- **Local City, County & School District Sales Taxes (VARIES BY JURISDICTION):** Localities may still impose local sales tax on residential energy per **NYS Department of Taxation and Finance Publication 718-R** (*Local Sales and Use Tax Rates on Residential Energy Sources and Services*). Crucially, **New York City imposes a 4.5% (4½%) local sales tax** on residential electricity (both delivery and supply), whereas many upstate counties exempt residential energy (0%) or tax at reduced rates (1%–4%) and some city school districts levy an additional 3% utility tax.
- **State & Municipal Gross Receipts Tax (GRT):** Under **N.Y. Tax Law § 186-a(1)(b)**, utilities pay a **2.0%** state gross receipts tax on electric transmission/distribution receipts (passed through to residential customers via tariff GRT statements), stacked with municipal utility gross receipts taxes authorized under General City Law § 20-b / Village Law § 5-530 (up to 1%–3% additional; see Con Edison's `grt-202606.pdf` table above showing 2.33%–5.58% combined delivery pass-through).

### EIA Residential Benchmarks for New York

Directly queried from **EIA API v2 (`api.eia.gov/v2/electricity/retail-sales/`)** and **EIA Form 861 Table 5.a (`table_5A.pdf`)**:

| Period | Source | NY Avg Residential Price | NY Avg Monthly Usage | NY Avg Monthly Bill | U.S. Benchmark |
|---|---|---|---|---|---|
| **2026 YTD (Jan–Oct 2026)** | EIA API v2 (Electric Power Monthly, released Dec 22, 2026) | **29.12 ¢/kWh** *(Oct 2026: 28.59 ¢/kWh; monthly range 28.37¢–29.93¢)* | **597.9 kWh/month** *(~7.54M customers)* | ~$174.11/mo *(implied)* | 18.22 ¢/kWh \| 905.3 kWh/mo |
| **2025 Full Year (Jan–Dec 2025)** | EIA API v2 (Electric Power Monthly) | **26.39 ¢/kWh** *(monthly range 25.39¢–27.43¢)* | **586.3 kWh/month** *(~7.46M customers)* | ~$154.72/mo *(implied)* | 17.24 ¢/kWh \| 874.3 kWh/mo |
| **2024 Annual (Final Form 861)** | EIA Table 5.a (`table_5A.pdf`, released Oct 7, 2025) | **24.43 ¢/kWh** | **571 kWh/month** *(7,420,214 customers)* | **$139.53/month** | 16.48 ¢/kWh \| 863 kWh/mo \| $142.26/mo |

### Free Machine-Readable Sources to Keep Rates Current

1. **NY Power to Choose REST API (Offers & Historical ESCO Prices):** `https://documents.dps.ny.gov/PTC/api/Service/GetActiveOffersRpt` (complete statewide active offers JSON, updated daily) and `/GetHistoricPrices/data-set/`. *(Caveat: test for TCP `ECONNRESET` / WAF filtering from automated build environments.)*
2. **Con Edison Direct MSC Historical CSV & Predictable PDF URLs:**
   - Direct CSV (101,000+ rows, updated through Dec 21, 2026): linked from `https://www.coned.com/en/accounts-billing/your-bill/rate-calculators/market-supply-charge` (`LDS_APPND.CSV`).
   - Predictable monthly PDF statement paths on `coned.com` under `/-/media/files/coned/documents/rates/electric/psc-10/` (`mac-YYYYMM.pdf`, `mfc-YYYYMM.pdf`, `msccap-YYYYMM.pdf`, `sbc-YYYYMM.pdf`, `cesd-YYYYMM.pdf`, `rdm-YYYYMM.pdf`, `grt-YYYYMM.pdf`, `lic-YYYYMM.pdf`).
3. **National Grid Upstate NY Rate Statements Index:** `https://www.nationalgridus.com/Upstate-NY-Home/Rates/Rate-Statements` (all PSC No. 220 PDF statements hosted under `/media/pdfs/billing-payments/electric-rates/upstate-ny/YYYY/`).
4. **EIA API v2:** `https://api.eia.gov/v2/electricity/retail-sales/data/?frequency=monthly&facets[stateid][]=NY&facets[sectorid][]=RES` (free API key from `eia.gov/opendata/`, or `DEMO_KEY` for light testing).
5. **NY Open Data Socrata API (`data.ny.gov`):** Electric Utility Service Territories (`awza-4vgu`) and Utility Base Rate Changes (`ddrw-g9a6`), downloadable as CSV/JSON without authentication.
6. **OpenEI URDB (`https://api.openei.org/utility_rates`):** **Stale / Not Recommended for live NY rates** — queried live on 2026-12-24 for ZIP `10001` (Con Edison) and returned only archived 2013–2016 tariff entries.

---

## 5. Discounts and Bill Assistance Programs

### 1. Energy Affordability Program (EAP) — Statewide IOU Low-Income Bill Credits
- **Target & Authority:** NY PSC Case 14-M-0565 & Case 20-M-0266 — provides recurring monthly electric (and gas) delivery bill credits designed to limit household energy burden to **≤6% of household income** across all 6 PSC-regulated IOUs.
- **Who Qualifies:** Automatic enrollment upon receiving a **HEAP** grant applied to the utility account; or self-enrollment by submitting proof of participation in **SNAP, Medicaid, SSI, TANF/Temporary Assistance, Safety Net Assistance, Federal Public Housing Assistance, Lifeline Telephone Service, Veterans Disability or Survivors Pension, BIA General Assistance, or Tribal TANF**.
- **Monthly Electric Bill Discounts (Primary-Source Verified Late 2026):**
  - **Con Edison (PSC No. 10 Statement `lic-202612-2.pdf`, effective December 18, 2026):**
    - **Tier 1** (Regular HEAP <$435 or other qualifying program): **$39.69/mo** (Electric Non-Heat & Electric Heat)
    - **Tier 2** (Regular HEAP ≥$435 & <$496 — i.e., +1 add-on): **$57.83/mo** (Non-Heat) | **$92.50/mo** (Electric Heat)
    - **Tier 3** (HEAP ≥$496 — i.e., +2 add-ons): **$81.30/mo** (Non-Heat) | **$139.45/mo** (Electric Heat)
    - **Tier 4** (Direct Vendor / Utility Guarantee public assistance): **$79.78/mo** (Non-Heat) | **$136.40/mo** (Electric Heat)
  - **National Grid Upstate NY (effective December 1, 2026; Electric Heat & Non-Heat identical):**
    - **Tier 1:** **$36.99/mo** | **Tier 2:** **$55.13/mo** | **Tier 3:** **$78.60/mo** | **Tier 4:** **$77.08/mo** (continues 18 months per enrollment).
  - **NYSEG (2026 EEAP/EAP published schedule):** Tier 1 **$37.80/mo**; Tier 2 **$14.83/mo** (60%–80% SMI EEAP); Tier 3 **$0.80/mo** (80%–100% SMI EEAP) *(traditional HEAP Tier 2/3/4 amounts for NYSEG `UNCONFIRMED` due to `nyseg.com` HTTP/2 error)*.
  - **PSEG Long Island — Household Assistance Program (HAP):** Separate LIPA program for HEAP/SNAP/Medicaid/SSI/Lifeline customers providing approximately **$45–$46+/month** off electric bills (`https://www.psegliny.com/myaccount/customersupport/financialassistance/householdassistanceprogram`; exact 2026 daily credit rate `UNCONFIRMED`).
- **Can It Be Combined with a Competitive ESCO?** **NO for standard ESCO contracts.** Under NY PSC Cases 12-M-0476 and 15-M-0127, EAP customers are barred from enrolling with regular ESCOs and may only be served by an ESCO holding specific PSC approval for a Guaranteed Savings Product. As of 2026-12-24, **zero ESCOs** hold that approval (`GetLowIncomeESCOs` = `[]`). EAP customers must stay on utility default supply (and are automatically enrolled in **Budget Billing** with opt-out rights).
- **How to Apply:** Con Edison (`https://www.coned.com/en/accounts-billing/payment-plans-assistance/energy-affordability-program`, 1-800-752-6633); National Grid (`https://www.nationalgridus.com/Upstate-NY-Home/Bill-Help/Energy-Affordability-Program`, 1-866-305-1915); or via respective utility portals.

### 2. Enhanced Energy Affordability Program (EEAP) — 2026 Moderate-Income Expansion
- **Who Qualifies:** Launched/expanded in 2026 across all 6 electric IOUs (Central Hudson, Con Edison, National Grid, NYSEG, O&R, RG&E) plus National Fuel. Covers active residential households **not already enrolled in EAP** whose gross monthly income is below **100% of State Median Income (SMI)** (or Area Median Income [AMI] for Con Edison / National Grid NYC/LI), requiring 1 month of household income documentation.
- **Savings:** Tiered monthly utility delivery credits targeting ≤6% energy burden (e.g., NYSEG EEAP tiers up to 60%, 60%–80%, and 80%–100% SMI; exact Con Edison / National Grid EEAP dollar tables `UNCONFIRMED`).
- **Combinable with ESCO / EAP?** Cannot be combined with EAP; ESCO compatibility under EEAP `UNCONFIRMED`.
- **How to Apply:** Statewide portal `https://nyeeap.com/` or phone **1-877-400-2501**.

### 3. Home Energy Assistance Program (HEAP) — 2026–2027 Season (NYS OTDA)
- **Who Qualifies (2026–2027 Gross Monthly Income Guidelines):** Categorically eligible with SNAP, federally funded Temporary Assistance, or Code A SSI; otherwise gross monthly income at or below:
  - **1-person household:** Tier I $0–$1,729 | Tier II max **$3,563/mo**
  - **2-person household:** Tier I $0–$2,344 | Tier II max **$4,659/mo**
  - **3-person household:** Tier I $0–$2,959 | Tier II max **$5,756/mo**
  - **4-person household:** Tier I $0–$3,575 | Tier II max **$6,852/mo**
  - *(Tier I aligns with ≤130% FPL; Tier II aligns with 60% SMI; scales up to 13+ person households.)*
- **Benefit Amounts (2026–2027):**
  - **Regular HEAP (Electric or Natural Gas Heat):** **$400** base + **+$61** Tier I income add-on + **+$35** vulnerable household member add-on (age <6, ≥60, or permanently disabled) = up to **$496** (Oil/Kerosene/Propane base: $990; Wood/Pellets/Coal: $700; Heat included in rent: $45–$50 non-subsidized / $21 subsidized).
  - **Emergency HEAP (Shutoff Notice / Crisis):** **$585** for electric heat (or combined gas & domestic electric); **$185** for heat-related domestic electric; $400 gas heat only; $990 oil/propane.
  - **Cooling Assistance:** Up to **$800** for a window/portable AC or fan (up to **$1,000** for a wall-sleeve unit) for income-eligible households with a documented medical condition exacerbated by heat or a vulnerable member (under 6 or ≥60).
  - **HERR & Clean and Tune:** Heating equipment repair up to **$4,000**, replacement up to **$8,000**; Clean & Tune up to **$500**.
- **Combinable with ESCO?** HEAP payments can apply to utility accounts, but receiving HEAP triggers automatic **EAP enrollment**, which restricts the account to utility default supply (no regular ESCO contracts).
- **How to Apply:** `https://otda.ny.gov/programs/heap/`, `https://mybenefits.ny.gov/`, local Department of Social Services (DSS), or NYC ACCESS HRA.

### 4. Statewide Solar for All (S-SFA) & Inclusive Community Solar Adder (ICSA)
- **Statewide Solar for All (S-SFA, Cases 21-E-0629 et al.):**
  - **Who Qualifies:** Automatically enrolls IOU **EAP participants** (with prioritization/eligibility tied to Disadvantaged Communities as defined by the Climate Justice Working Group). Zero cost, zero fees, no separate contract.
  - **Savings:** Utilities pool **5% to 23%** of the VDER Value Stack credits generated by enrolled solar/storage host projects (after project host compensation of 76%–94% and a 1% utility admin fee, per Con Edison `ssfa-202612.pdf`, Program Year running Dec 1, 2026–Nov 30, 2027) and distribute them evenly as monthly electric bill credits (labeled S-SFA or S-SFA/REACH). Exact dollar amount fluctuates monthly with solar output and pool size.
  - **Stackable:** **Yes** — stacks on top of EAP, HEAP, and even a separate individual community solar subscription. Requires EAP status (hence utility default supply).
- **Inclusive Community Solar Adder (ICSA — NYSERDA NY-Sun):**
  - **Who Qualifies:** LMI households and Disadvantaged Community residents subscribing to participating community solar projects.
  - **Savings:** Minimum **10% guaranteed bill credit savings** on monthly electric bills, rising to **15%–20% guaranteed savings** for projects qualifying under enhanced Community Benefit tiers.
  - **Combinable with ESCO?** Community solar VDER credits generally apply to utility bills regardless of supplier, though EAP households cannot hold regular ESCO contracts.
  - **How to Apply:** S-SFA is automatic via utility EAP enrollment (`https://www.nyserda.ny.gov/`); ICSA projects are listed via NYSERDA's NY-Sun Community Solar directory.

### 5. Bill Relief / Arrears Forgiveness & Deferred Payment Agreements (DPAs)
- **COVID-Era Electric & Gas Bill Relief Programs (Historical):** Phase 1 (June–Dec 2022, EAP accounts) and Phase 2 (approved Jan 19, 2023 in Case 14-M-0565, non-EAP residential & small business accounts) provided automatic one-time forgiveness of arrears accrued through May 1, 2022. Both phases are closed to new relief; costs are recovered via the AMP delivery surcharge.
- **Ongoing Deferred Payment Agreements (HEFPA, PSL § 37):** Every residential customer experiencing financial hardship has a statutory right to a reasonable, written **Deferred Payment Agreement (DPA)** (including down-payment waivers or minimal monthly installments of $10/month for households demonstrating inability to pay).

### 6. Senior, Blind, Disabled, Medical & Life-Support Protections (HEFPA — PSL Art. 2 §§ 30–53 & 16 NYCRR § 11.5)
- **No standalone universal age-based percentage rate discount** exists statewide; instead, NY provides strong statutory shutoff protections (applicable to both utility and ESCO supply):
  - **Cold Weather Period (Nov 1 – Apr 15):** Heightened outreach (phone/in-person attempts 3 days prior and day of shutoff) plus a mandatory **15-business-day hold** and local DSS referral if loss of heat-related service threatens health or safety.
  - **Medical Emergency (PSL § 32):** Certified by a physician or local board of health; bars termination/refusal to restore for at least **30 days** initially with **no initial income/financial documentation required** (renewable).
  - **Life-Support Equipment (LSE):** Continuous shutoff protection, advance notice of planned outages, and priority restoration.
  - **Elderly, Blind & Disabled (EBD, PSL § 32):** Households where all residents are **age 62+, legally blind, or disabled** receive mandatory enhanced notice, third-party notification options, and DSS coordination prior to any disconnection.
- **Emergency Help:** NYS DPS Consumer Helpline **1-800-342-3355** (Mon–Fri, 7:30 AM–7:30 PM).

### 7. Military & Veteran Assistance
- **EAP Categorical Qualification:** Veterans receiving a **Veterans Disability or Survivors Pension** categorically qualify for full monthly **EAP** bill discounts across NY IOUs (apply directly with utility using VA award letter).
- **Utility Charitable Hardship Funds:** Utilities waive standard income/HEAP rules for veterans and active-duty military in emergency grant programs (e.g., **NYSEG / RG&E Project SHARE**; **Central Hudson Good Neighbor / Veterans Grant**, ~$200 credits; NYC Department of Veterans' Services / VetConnectNYC).
- **Standalone Flat Military Discount:** No enacted statewide statutory flat percentage discount for veterans/active-duty military (proposed bills such as PSL § 66-x for a 10% low-income veteran discount have not been confirmed enacted).

### 8. CCA Low-Income Provisions
- Under Case 14-M-0224 and Case 12-M-0476, EAP/APP low-income customers could not be opted into standard CCA ESCO contracts unless the CCA guaranteed savings or met strict PSC waiver conditions. With active NY CCA participation at zero in 2026 and DPS Staff's August 25, 2026 proposal to discontinue the CCA program, CCA low-income provisions are moot for new enrollments.

---

## Sources

1. **NY PSC Case 94-E-0952, Opinion No. 96-12** (May 20, 1996) — Retail electric competition framework (`https://dps.ny.gov/`)
2. **NY General Business Law § 349-d** — ESCO Consumers Bill of Rights (rescission, renewal notices, ETF caps) (`https://www.nysenate.gov/legislation/laws/GBS/349-D`)
3. **NY Public Service Law Article 2 (HEFPA, §§ 30–53) & 16 NYCRR § 11.5** — Residential consumer, winter, medical, LSE, and EBD protections (`https://dps.ny.gov/`)
4. **NY PSC Case 15-M-0127** — *Order Adopting Changes to the Retail Access Energy Market and Establishing Further Process* (Dec 12, 2019) & DMM Case Master (`https://documents.dps.ny.gov/public/MatterManagement/CaseMaster.aspx?MatterCaseNo=15-M-0127`)
5. **NY PSC Uniform Business Practices (UBP, Case 98-M-1343)** — Section 5 switching, EDI, rescission, and enrollment rules (`https://dps.ny.gov/`)
6. **NY DPS Power to Choose Portal & Live JSON API** — `https://documents.dps.ny.gov/PTC/home`, `https://documents.dps.ny.gov/PTC/api/Service/GetActiveOffersRpt`, `https://documents.dps.ny.gov/PTC/api/Service/GetLowIncomeESCOs`, `https://documents.dps.ny.gov/PTC/api/Service/GetHistoricPrices/data-set/`
7. **NY PSC Case 14-M-0224** — Community Choice Aggregation Orders & Aug 25, 2026 DPS Staff Discontinuance Proposal (`https://documents.dps.ny.gov/public/MatterManagement/CaseMaster.aspx?MatterCaseNo=14-M-0224`)
8. **Con Edison Electric Tariff P.S.C. No. 10 & Statements** (Case 25-E-0072 Order dated Jan 22, 2026):
   - Portal: `https://www.coned.com/en/rates-tariffs/rates/electric-rates-schedule/electric-psc-10`
   - Current/2027 Tariff PDF (Leaf 388–389.2): `https://edge-e-dcxprod-web-bechbkdqagefb9ge.a03.azurefd.net/-/media/files/coned/documents/rates/electric/psc-10/electric-tariff.pdf?rev=92ddf077de344f3abf5fe955c57f5f41&hash=CD72F5339AFF001F2B7A09976D2A47DC`
   - 2026 RY1 SC1 Tariff (`sc-202602.pdf`): `https://www.coned.com/-/media/files/coned/documents/rates/electric/historical/psc-10/tariff/sc-202602.pdf`
   - Rider & EAP Statements: `sbc-202603.pdf`, `sbc-202701.pdf`, `cesd-202602.pdf`, `cesd-202701.pdf`, `rdm-202608.pdf`, `mac-202612.pdf`, `amp-202605.pdf`, `grt-202606.pdf`, `mfc-202612.pdf`, `cess-202604.pdf`, `msccap-202612.pdf`, `ssfa-202612.pdf`, `lic-202612-2.pdf`
   - Market Supply Charge Calculator & CSV (`LDS_APPND.CSV`): `https://www.coned.com/en/accounts-billing/your-bill/rate-calculators/market-supply-charge`
   - Con Edison EAP Page: `https://www.coned.com/en/accounts-billing/payment-plans-assistance/energy-affordability-program`
9. **National Grid (Niagara Mohawk) Upstate NY P.S.C. No. 220 Rates & Statements:**
   - Service Rates: `https://www.nationalgridus.com/Upstate-NY-Home/Rates/Service-Rates`
   - Rate Statements: `https://www.nationalgridus.com/Upstate-NY-Home/Rates/Rate-Statements` (`stat_sbc_29-220.pdf`, `stat_cesd_6-220.pdf`, `stat50rdm.pdf`, `stat_tra_216.pdf`, `statmfc23_220.pdf`, `statamp-7_220-(effective-august-1-2026).pdf`, `stat_nmpc_evmr_surcharge_7_psc220_effective_january_30_2026.pdf`, `statsc181-220.pdf`)
   - EAP Page: `https://www.nationalgridus.com/Upstate-NY-Home/Bill-Help/Energy-Affordability-Program`
10. **NYSEG P.S.C. No. 120 Rates & Case 25-E-0375** (Temp rates eff. June 1, 2026) — `https://www.nyseg.com/`
11. **Central Hudson Electric Supply Prices** — `https://www.cenhud.com/en/account-resources/rates/electric-supply-prices/`
12. **Orange & Rockland PSC No. 3 Market Supply Charge** — `https://www.oru.com/`
13. **LIPA / PSEG Long Island Tariff & Power Supply Charges** — `https://www.psegliny.com/aboutpseglongisland/ratesandtariffs/rateinformation`, `https://www.psegliny.com/myaccount/customersupport/financialassistance/householdassistanceprogram`, `https://www.lipower.org/`
14. **NYPA / MEUA / NYMPA Municipal & Cooperative Counts** — `https://www.nypa.gov/`, `https://www.meua.org/`
15. **NYS Tax Law § 1105-A, § 186-a & Publication 718-R** — NYS Department of Taxation and Finance (`https://www.tax.ny.gov/`)
16. **U.S. Energy Information Administration (EIA):**
    - EIA API v2 Retail Sales (`https://api.eia.gov/v2/electricity/retail-sales/`)
    - EIA Electric Power Monthly (`https://www.eia.gov/electricity/monthly/`, Dec 22, 2026 release)
    - EIA Form 861 Table 5.a (`https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf`, Oct 7, 2025 release)
17. **NY Open Data Socrata Catalog** — `https://data.ny.gov/` (`awza-4vgu`, `ddrw-g9a6`, `g2x3-izm4`, `wgsj-jt5f`)
18. **NYS OTDA HEAP (2026–2027 Guidelines)** — `https://otda.ny.gov/programs/heap/`
19. **NY Enhanced Energy Affordability Program (EEAP)** — `https://nyeeap.com/`
20. **NYSERDA Statewide Solar for All (S-SFA) & Inclusive Community Solar Adder (ICSA)** — `https://www.nyserda.ny.gov/`

---

## UNCONFIRMED

- **Exact December 2026 single-month default supply PDFs for National Grid, NYSEG, RG&E, and O&R:** Primary PDFs/pages were verified for Con Edison (Nov–Dec 2026 CSV + Dec 2026 statements), Central Hudson (Dec 2026), PSEG Long Island (Dec 2026), National Grid (Aug 2026 Statement No. 181), O&R (Nov 2026), and NYSEG (Oct 2025–Sep 2026 trailing 12-month averages); `nyseg.com` returned HTTP/2 `INTERNAL_ERROR` to direct automated PDF fetches, and Dec 2026 National Grid/O&R/RG&E statements were not directly retrieved.
- **Exact late-2026 delivery rider cents/kWh for NYSEG and PSEG Long Island:** Base delivery rates were verified, but individual late-2026 rider statements (SBC, RDM, DSA, Shoreham, transition charges) for NYSEG and LIPA/PSEG LI were not directly opened as primary PDFs.
- **Exact terms-of-use restrictions on `documents.dps.ny.gov/PTC` API:** No `robots.txt` exists (HTTP 404), and no explicit API Terms of Use page was located inside the Angular bundle; also direct Node 22 `fetch()` / `curl` experienced TCP `ECONNRESET` from local testing IP (needs build-runner verification).
- **Post-2023 statewide aggregate ESCO overcharge dollar figure:** The Case 15-M-0127 ~$1.2B (36-month) figure is confirmed, as are individual NY AG settlements and the Aug 2026 DPS Staff CCA finding, but no single official 2023–2026 statewide post-Reset ESCO dollar total was confirmed in a primary report.
- **Complete EEAP monthly dollar discount tables for Con Edison and National Grid & EEAP-ESCO compatibility:** Portal eligibility (`nyeeap.com`, <100% SMI/AMI) and NYSEG EEAP tiers were verified, but Con Edison and National Grid's exact EEAP dollar tables and whether EEAP participants face the same ESCO prohibition as EAP participants were not directly verified in primary orders.
- **Exact PSEG Long Island HAP daily/monthly tariff credit & NYSEG traditional HEAP EAP Tier 2–4 amounts:** PSEG LI HAP (~$45–$46+/mo) was confirmed via search summaries rather than the raw LIPA tariff leaf; NYSEG's non-EEAP HEAP Tiers 2–4 were blocked behind `nyseg.com` HTTP/2 errors.
- **National Grid SC-1 VTOU exact 2026 delivery cents/kWh & uniform statewide customer-initiated non-EAP ESCO switch-block rules:** Verified VTOU hours (11 PM–7 AM off-peak) and EAP ESCO blocks, but exact 2026 VTOU per-kWh tariff leaf and non-EAP customer-initiated switch-block rules across all 6 IOUs were not directly verified.
