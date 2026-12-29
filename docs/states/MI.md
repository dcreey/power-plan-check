# Michigan (MI)

- **Research date:** 2026-12-24
- **Retail choice status:** **Limited retail choice (10% statutory load cap; effectively closed to residential customers).** Under MCL 460.10a, no more than 10% of each regulated utility's weather-adjusted retail sales may be served by Alternative Electric Suppliers (AESs). That 10% cap is fully subscribed by commercial and industrial (C&I) customers at Michigan's major utilities (with ~5,101 accounts in queues statewide as of December 2025), and **zero licensed AESs currently market or enroll residential customers** in Michigan.
- **Primary regulatory commission:** Michigan Public Service Commission (MPSC), within the Department of Licensing and Regulatory Affairs (LARA) — [michigan.gov/mpsc](https://www.michigan.gov/mpsc)

---

## 1. Retail Electricity Choice Status

Michigan enacted retail electric restructuring through the **Customer Choice and Electricity Reliability Act (Public Act 141 of 2000)**, with Retail Open Access (ROA / "Electric Customer Choice") opening on January 1, 2002. However, Michigan sharply restricted choice under **Public Act 286 of 2008**, later amended by **Public Act 341 of 2016** (effective April 20, 2017):

- **Statutory 10% Load Cap — MCL 460.10a(1)(a):** Directs that *"no more than 10% of an electric utility's average weather-adjusted retail sales for the preceding calendar year may take service from an alternative electric supplier at any time."* The MPSC administers cap allocation and online utility cap-tracking queues under **Case No. U-15801** (procedures updated April 28, 2017, and April 28, 2018).
- **Upper Peninsula Iron Ore Carve-Out — MCL 460.10a(1)(f) (formerly 10a(1)(d)):** Exempts Upper Peninsula iron ore mining or processing facilities from the 10% cap, allowing Upper Michigan Energy Resources Corporation (UMERC) choice load to sit above 10% (11.6% in 2025).
- **State Reliability Mechanism (SRM) / Capacity Demonstration — MCL 460.6w (PA 341 of 2016):** Every Michigan-licensed AES must demonstrate four years forward to the MPSC that it has sufficient generating capacity to serve its customers; otherwise, the AES's load is subject to a utility-billed SRM capacity charge set by the MPSC.
- **Residential Availability in Practice:** Although residential customers of investor-owned utilities (IOUs) are statutorily eligible for ROA, the MPSC's Electric Customer Choice portal and *2025 Status of Electric Competition in Michigan* report (filed February 2026) explicitly confirm:
  - *"Due to the limit on participation, no licensed AESs are currently marketing or enrolling residential customers."*
  - *"The number of residential choice customers participating in the electric choice program is negligible."*
- **Statutory Exclusions & Special Rules for Co-ops and Municipals:**
  - **Rural Electric Cooperatives (MCL 460.10x):** Only cooperative retail customers with a peak load of **1 MW or above** may select an AES. Residential cooperative members are statutorily excluded from electric choice. Since **PA 167 of 2008**, all **9 Michigan electric distribution cooperatives** are member-regulated for retail rates (the MPSC retains oversight over safety, service territories, interconnections, codes of conduct, and choice).
  - **Municipal Electric Utilities (MCL 460.10y):** The governing body of each municipally owned electric utility decides whether to permit retail electric choice in its territory. Municipal utilities are exempt from MPSC rate regulation (except renewable/clean energy plan filings). Michigan has approximately **40–41 municipal electric utilities** (MPSC / Michigan Municipal Electric Association [MMEA]; exact 2026 count varies slightly with municipal developments such as Ann Arbor's Sustainable Energy Utility).
  - **Low-Income / Assistance Carve-Outs:** Because residential choice is dormant in Michigan, residential low-income programs (LSP, CARE, RIA, LIA/LIAC) operate overwhelmingly on regulated utility service; however, DTE Electric's and Consumers Energy's tariffed **RIA** and **Senior Citizen Credit** riders explicitly state they apply to both Full Service and Retail Open Access delivery customers (see Section 5).

---

## 2. Retail Choice Details

### 2.1 Official Portal, Data Availability, and Scraping / `robots.txt` / WAF Assessment

- **Official MPSC Electric Choice Hub:** [https://www.michigan.gov/mpsc/consumer/electricity/choice](https://www.michigan.gov/mpsc/consumer/electricity/choice)
- **Residential Shopping Comparison Site / Downloadable Offer Data:** **None exists.** Because no AES markets residential offers in Michigan, the MPSC does **not** operate a "Power to Choose" / residential rate comparison portal and does **not** publish CSV, JSON, XML, or API offer feeds for residential suppliers.
- **What MPSC *Does* Publish:**
  - Annual *Status of Electric Competition in Michigan* report (mandated by MCL 460.10u, filed by February 1 each year): [2025 Status of Electric Competition PDF](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/elec-comp/2025-Electric-Competition-Status.pdf) (published Feb 2026).
  - Territory-specific lists of licensed AESs (20 licensed statewide as of Dec 2025; only 7 actively serving customers — all C&I).
  - Monthly program-activity PDF charts (e.g., `CEChoiceGraph.pdf`, `DEChoiceGraph.pdf`, `IMChoiceGraph.pdf`, `UPPCOChoiceGraph.pdf`, `UMERCChoiceGraph.pdf`, `CloverlandChoiceGraph.pdf`) and links to each utility's online Cap Tracking System.
- **Cap & Queue Snapshot (MPSC *2025 Status of Electric Competition in Michigan*, year-end Dec 2025):**

| Utility | Weather-Adjusted Retail Sales (MWh) | Choice Participation (MWh) | Participation % | Active Choice Customers (Dec 2025) | Choice Demand (MW) | Customers in Queue | Load in Queue (MWh) | Hypothetical % Without Cap |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **DTE Electric** | 44,732,199 | 4,357,885 | 9.74%* | 4,390 | 1,310 MW | 2,030 | 1,583,781 | 13.28% |
| **Consumers Energy** | 36,515,417 | 3,645,499 | 10.00% | 957 | 708 MW | 3,009 | 5,206,828 | 24.24% |
| **Indiana Michigan Power (I&M)** | 2,957,236 | 318,289 | 10.76% | 48 | 50.94 MW | 31 | 92,108 | 13.88% |
| **UMERC** | 2,053,842 | 237,562 | 11.60%† | 57 | 80.2 MW | 2 | 78,220 | 15.40% |
| **UPPCO** | 676,524 | 84,430 | 12.50% | 64 | 14.058 MW | 29 | 23,112 | 15.90% |
| **Cloverland Electric Co-op** | 792,985 | 71,511 | 9.00% | 1 | 9.07 MW | 0 | 0 | 9.00% |
| **Statewide Total** | — | — | ~10% | **5,517** | **2,172 MW** | **5,101** | — | — |

*\*DTE sits at 9.74% solely due to a "stopper account" — the next account at the front of the queue is too large to fit under the remaining 10% cap headroom.*
*†UMERC exceeds 10% due to the Upper Peninsula iron ore mining/processing statutory exemption under MCL 460.10a(1)(f).*

- **`robots.txt`, WAF, and Automated Fetch Observations (verified 2026-12-24):**
  - `https://www.michigan.gov/robots.txt`: Allows crawling of `/mpsc/` (disallows only `/rss/`, `/podcast/`, `/emichigan/`, `/minewswire/`). Standard HTTP requests with a modern browser `User-Agent` header succeed (HTTP 200) for MPSC pages and direct PDF links (`rates1.pdf`, `rates2.pdf`, `pscr.pdf`, annual reports); bare/bot user-agents or legacy URL paths may trigger HTTP 403/404.
  - `https://www.dteenergy.com/robots.txt`: Explicitly `Allow: /us/` (disallows `/global`, `/us/en/pagesunderdevelopment`). Direct PDF fetch of `DTEElectricRateBook.pdf` returns HTTP 200 cleanly.
  - `https://www.consumersenergy.com/robots.txt`: Protected by an F5 BIG-IP ASM WAF that returns an HTML `"Request Rejected"` page to bare `Mozilla/5.0` user-agents, but returns the valid `robots.txt` (allowing `/-/media/CE/Documents/rates/electric-rate-book.pdf`) and HTTP 200 for PDFs when sent a standard browser `User-Agent` string.
  - `https://www.indianamichiganpower.com/robots.txt`: Returns a 404 HTML page (no `robots.txt` directives); direct PDF fetch of `IM_MI_TB_Bk_19_2026_09_18.pdf` returns HTTP 200 cleanly.

### 2.2 Regulated Utility Default Supply ("Power Supply") Rates for All 7 Michigan IOUs

Michigan does **not** publish a single residential "Price to Compare" sheet because residential customers are virtually 100% on regulated bundled service. Instead, Michigan IOU residential bills separate **Power Supply** (generation capacity + non-capacity + transmission + monthly **PSCR** factor) from **Delivery/Distribution**. Base power supply rates reset via MPSC general rate cases (historically roughly annually for DTE and Consumers Energy), while **PSCR (Power Supply Cost Recovery)** factors under **1982 PA 304 (MCL 460.6j)** can adjust **monthly** up to an annual MPSC-approved ceiling (published monthly by MPSC in `pscr.pdf`).

| Investor-Owned Utility | Standard Residential Tariff | Base Power Supply Rate (Capacity + Non-Capacity) | PSCR Factor Billed (Nov 2026, MPSC `pscr.pdf`) | Effective Date & MPSC Rate Order | All-In Residential Avg. at 500 / 1,000 kWh (MPSC `rates1.pdf`, Nov 1, 2026) |
|---|---|---|---|---|---|
| **DTE Electric Company** | **Rate D1.11** (Standard TOU, M–F 3–7 PM) | **Oct–May:** On-Peak **10.319 ¢/kWh** (3.839¢ Cap + 6.480¢ Non-Cap); Off-Peak **8.709 ¢/kWh** (3.240¢ Cap + 5.469¢ Non-Cap)<br>**Jun–Sep:** On-Peak **14.407 ¢/kWh** (5.360¢ + 9.047¢); Off-Peak **8.709 ¢/kWh** (3.240¢ + 5.469¢) | **+1.877 ¢/kWh** (18.77 mills/kWh, Case U-21875; same for Dec 2026; plus 0.2513¢/kWh power supply securitization) | Base rates eff. **Mar 5, 2026** (Order Feb 19, 2026, **Case No. U-21860**) | **23.75 ¢/kWh** (500 kWh: $118.74)<br>**22.75 ¢/kWh** (1,000 kWh: $227.48) |
| **Consumers Energy** | **Rate RSP** (Summer On-Peak Basic, Jun–Sep M–F 2–7 PM) | **Oct–May (flat):** **8.2996 ¢/kWh** (2.9234¢ Cap + 5.3762¢ Non-Cap)<br>**Jun–Sep:** On-Peak **15.1904 ¢/kWh** (5.3506¢ + 9.8398¢); Off-Peak **10.3970 ¢/kWh** (3.6622¢ + 6.7348¢) | **+1.456 ¢/kWh** (14.56 mills/kWh, Nov–Dec 2026, Case U-21873). **Jan 2027 actual billed: +1.473 ¢/kWh** (max allowable +2.055 ¢/kWh, Sheet D-6.00) | Base rates eff. **May 1, 2026** (Order Mar 27, 2026, **Case No. U-21870**) | **22.41 ¢/kWh** (500 kWh: $112.05)<br>**21.46 ¢/kWh** (1,000 kWh: $214.60) |
| **Indiana Michigan Power (I&M / AEP)** | **Tariff RS** (Residential Electric Service) | **Year-round flat:** **11.831 ¢/kWh** (3.156¢ Cap + 8.675¢ Non-Cap) | **-1.258 ¢/kWh** (-12.58 mills/kWh credit, Case U-21877; max allowable +0.193¢) | Base rates eff. **Jul 15, 2024** (Order Jul 2, 2024, **Case No. U-21461**) | **17.86 ¢/kWh** (500 kWh: $89.28)<br>**16.95 ¢/kWh** (1,000 kWh: $169.49) |
| **Upper Peninsula Power Co. (UPPCO)** | Standard Residential (MPSC Rate Book) | UNCONFIRMED itemized split (PSCR base: 45.57 mills/kWh) | **+2.342 ¢/kWh** (23.42 mills/kWh, Case U-21883) | Nov 1, 2026 (MPSC `rates1.pdf` / `pscr.pdf`) | **29.04 ¢/kWh** (500 kWh: $145.20)<br>**27.39 ¢/kWh** (1,000 kWh: $273.89) |
| **UMERC** (formerly WEPCO / WPSC zones) | Standard Residential (WEPCO & WPSC zones) | UNCONFIRMED itemized split (PSCR base: 57.10 mills/kWh) | **-0.138 ¢/kWh** (-1.38 mills/kWh credit, Case U-21881) | Nov 1, 2026 (MPSC `rates1.pdf` / `pscr.pdf`) | WEPCO: **19.02 ¢/kWh** (500) / **17.93 ¢/kWh** (1,000)<br>WPSC: **18.64 ¢/kWh** (500) / **17.31 ¢/kWh** (1,000) |
| **Alpena Power Company** | Standard Residential (MPSC No. 9) | UNCONFIRMED itemized split (PSCR base: 83.11 mills/kWh) | **+1.000 ¢/kWh** (10.00 mills/kWh, Case U-21871) | Nov 1, 2026 (MPSC `rates1.pdf` / `pscr.pdf`) | **19.36 ¢/kWh** (500 kWh: $96.79)<br>**18.68 ¢/kWh** (1,000 kWh: $186.83) |
| **Northern States Power – WI (Xcel Energy)** | Standard Residential (MI territory) | UNCONFIRMED itemized split (PSCR base: 54.53 mills/kWh) | **-2.500 ¢/kWh** (-25.00 mills/kWh credit, Case U-21879) | Nov 1, 2026 (MPSC `rates1.pdf` / `pscr.pdf`) | **15.71 ¢/kWh** (500 kWh: $78.53)<br>**14.66 ¢/kWh** (1,000 kWh: $146.55) |

*Note: Jan 2027 PSCR for DTE Electric is not yet posted on Sheet C-62.00 (which runs through Dec 2026 at 1.877 ¢/kWh); Consumers Energy Sheet D-6.00 (updated Dec 18, 2026) explicitly publishes the January 2027 actual PSCR factor of **1.473 ¢/kWh** ($0.01473/kWh).*

### 2.3 Switching, Rescission, Minimum Stay, and Return-to-Full-Service Rules

Governed by each utility's MPSC-approved **Retail Access Service Tariff (Section E)** and MPSC anti-slamming orders under PA 141 of 2000 (confirmed directly in **DTE Electric M.P.S.C. No. 1, Section E [Sheets E-9.00–E-12.00]** and **Consumers Energy M.P.S.C. No. 14, Section E [Rule E2.5 / E3.1, Sheets E-8.00–E-16.00]**):

- **Rescission / Anti-Slamming Window:** Utilities provide residential ROA customers a **14-calendar-day notice and cancellation window** (triggered when the utility receives an AES enrollment) during which the customer may challenge/cancel an unauthorized or unwanted switch before it executes. If slammed, the utility waives minimum-term and notice penalties and restores the customer to full service.
- **Switching Timeline (On-Cycle):** Switches take effect on the **next billing cycle start date** (provided an Energy Allotment under the 10% cap is awarded and the enrollment/termination request is received at least **3 days** prior to the next billing cycle start date at DTE; otherwise, the following billing cycle). If the 10% cap is full, the customer is placed in the utility's **Enrollment Queue** indefinitely until cap headroom opens.
- **Residential Minimum Stay on ROA & Return to Full Service:**
  - A residential ROA customer must remain on ROA service for a **minimum of one (1) full billing cycle**.
  - Upon written notice to the utility, a residential ROA customer may return to utility Full Service at the start of their **next billing cycle** (once written notice is given to Consumers Energy, it cannot be rescinded).
  - **12-Month Minimum Stay on Utility Full Service:** Both DTE Electric (Sheet E-11.00) and Consumers Energy (Rule E2.5.D, Sheet E-12.00) require a residential ROA customer who returns to Company Full Service to **remain on Company Full Service for a minimum of one year (12 months)** from the date of return.
  - *(For comparison, non-residential ROA customers face much stricter rules: a 2-year minimum ROA term, 60 days' written notice plus a December 1 deadline for summer return, and either a 12-month full-service commitment or Market Priced Power plus a 10% penalty adder.)*
- **Frequency Limits & Switch Fees:** DTE restricts return-and-switch-back cycles (no more than once in any month under Section E4.3). Consumers Energy's ROA tariff includes a $5 switch fee.
- **Account Blocks / Switch-Holds:** No statewide residential retail switch-hold mechanism applies in practice because residential choice is inactive; unauthorized switching is addressed via the 14-day rescission/anti-slamming process.

### 2.4 Cancellation Fees (ETFs) and Contract Caps

- **Unregulated AES Pricing & Terms:** Under MCL 460.10a and MPSC licensing orders (**Case No. U-11915**), the MPSC **does not regulate AES prices, contract lengths, variable-rate structures, auto-renewal provisions, or early termination fees (ETFs)** for electric supply. Unlike Michigan's natural gas customer choice rules (which cap residential Alternative Gas Supplier ETFs), Michigan has **no statutory dollar cap on electric AES ETFs and no ban on variable-rate electric AES contracts**.
- **AES Licensing & Bonding:** AESs must obtain an MPSC license (Case No. U-11915, revised April 18, 2018), maintain a **$100,000 bond or letter of credit**, comply with the MPSC Code of Conduct (**MCL 460.10ee**, Case No. U-18361), file annual renewable energy plans and fuel-mix disclosures (Case No. U-12487), and meet 4-year-forward capacity demonstrations (MCL 460.6w). The MPSC does **not** license electric brokers or aggregators, holding licensed AESs responsible for third-party marketing.

### 2.5 Municipal / Community Choice Aggregation (CCA)

- **No Statutory CCA Authority:** Michigan has **no enabling legislation** authorizing cities, townships, or counties to operate opt-out or opt-in Community Choice Aggregation (CCA) programs within investor-owned utility territories. Even if attempted, the statutory 10% ROA cap under MCL 460.10a (already full) prevents municipal aggregation of IOU residential load.
- Michigan's ~40–41 **municipal electric utilities** (e.g., Lansing Board of Water & Light, Holland Board of Public Works, Traverse City Light & Power, Wyandotte) are traditional locally owned distribution utilities, not CCAs.

### 2.6 Official Data on Whether Switchers Pay More or Less

- **No Residential Switcher Study Exists:** Neither the MPSC, the Michigan Attorney General, nor the Citizens Utility Board (CUB) of Michigan publishes a study comparing residential AES bills to utility default bills because **virtually zero residential households participate in electric choice**.
- **Statewide Price Context (MPSC *2024* & *2025 Status of Electric Competition* Reports):**
  - MPSC's *2024 Status of Electric Competition* report (citing EIA-861M Jan–Sep 2024) noted that Michigan's average residential retail price ($0.1931/kWh) ranked **highest among six Midwest states** and **12th highest among the 20 restructured jurisdictions** — though Michigan's average combined annual electric + gas bill ($1,363.34 in 2023) was below the U.S. average ($1,586.06) due to lower per-household electricity consumption.
  - MPSC's *2025 Status of Electric Competition* report (citing EIA-861M Jan–Sep 2025) shifted its benchmarking focus to industrial rates (where choice participation sits), noting Michigan's industrial average ($0.0858/kWh) ranked 2nd lowest among six Midwest states.
  - Persistent C&I demand for choice (5,101 customers waiting in queue statewide, representing 24.24% hypothetical choice share at Consumers Energy and 13.28% at DTE Electric) indicates that commercial/industrial customers perceive meaningful savings from AES supply vs. regulated utility tariffs, though exact AES vs. utility C&I dollar savings are not published by MPSC.

---

## 3. Utilities & Bill-Lowering Options (Non-Choice / Limited-Choice Areas)

Because residential retail electric choice is effectively closed statewide, **Michigan households lower their electric bills primarily through utility rate-plan optimization (especially Time-of-Use shifting), optional EV/interruptible riders, demand-response credits, utility/state low-income credits, and energy efficiency.**

### 3.1 Utility Landscape in Michigan

- **7 MPSC-Regulated Investor-Owned Utilities (IOUs):**
  1. **DTE Electric Company** (Southeast MI / Metro Detroit & Thumb — largest MI electric utility)
  2. **Consumers Energy Company** (Most of western, central, and northern Lower Peninsula — 2nd largest)
  3. **Indiana Michigan Power Company (I&M / AEP)** (Southwest MI — Berrien, Cass, Kalamazoo, St. Joseph, Van Buren counties)
  4. **Upper Peninsula Power Company (UPPCO)** (Upper Peninsula)
  5. **Upper Michigan Energy Resources Corporation (UMERC)** (Upper Peninsula; formed Jan 1, 2017 from former WEPCO & WPSC MI territories)
  6. **Alpena Power Company** (Alpena area, northeast Lower Peninsula)
  7. **Northern States Power Company – Wisconsin (Xcel Energy)** (Western tip of Upper Peninsula)
- **9 Member-Regulated Electric Distribution Cooperatives** (per MPSC Electric Rate Books & `pscr.pdf`, member-regulated under PA 167 of 2008): Alger Delta Cooperative Electric Association, Cherryland Electric Cooperative, Cloverland Electric Cooperative, Great Lakes Energy Cooperative, Midwest Energy & Communications (Midwest Energy Cooperative), Ontonagon County Rural Electrification Association, Presque Isle Electric & Gas Co-op, Thumb Electric Cooperative, and HomeWorks Tri-County Electric Cooperative. *(Plus Wolverine Power Cooperative as generation & transmission [G&T] co-op, and small cross-border Bayfield Electric Cooperative serving a few western UP customers.)*
- **~40–41 Municipal Electric Utilities** (e.g., Lansing BWL, Holland BPW, Marquette BLP, Grand Haven BLP, Traverse City Light & Power, Wyandotte Municipal Services, Coldwater, Sturgis) — locally governed, exempt from MPSC rate regulation.

### 3.2 Household Bill-Lowering Options (Verified from 2026 Official Tariffs)

#### A. Default & Optional Time-of-Use (TOU), EV, and Off-Peak Rate Plans

Both **DTE Electric** and **Consumers Energy** transitioned standard residential smart-meter customers onto **default Time-of-Use (TOU) rates**, meaning every household can immediately cut bills by shifting laundry, dishwashers, A/C pre-cooling, and EV charging outside weekday afternoon peak hours — or by switching to an even steeper off-peak/EV tariff:

1. **DTE Electric Company (M.P.S.C. No. 1, effective March 5, 2026, Case No. U-21860):**
   - **Rate D1.11 — Standard TOU (Default for smart-meter homes):** Weekday peak **3:00 PM–7:00 PM** Mon–Fri. Base power supply: **14.407 ¢/kWh** summer on-peak (Jun–Sep) vs. **8.709 ¢/kWh** off-peak (a **5.70 ¢/kWh** summer spread); **10.319 ¢/kWh** non-summer on-peak (Oct–May) vs. **8.709 ¢/kWh** off-peak. Flat distribution: **9.726 ¢/kWh**.
   - **Rate D1.13 — Overnight Savers (Optional; capped at 10,000 customers; 12-month minimum term):** Ideal for EV owners and night-shift/battery households! Features **time-differentiated distribution AND power supply**:
     - **Super Off-Peak (1:00 AM–7:00 AM daily):** Total base supply + distribution = **11.744 ¢/kWh** year-round (2.549¢ Cap + 4.303¢ Non-Cap + **4.892¢ Distribution**!) — compared to **18.435 ¢/kWh** off-peak on D1.11 (**6.69 ¢/kWh cheaper** before surcharges!).
     - **Off-Peak (all other non-peak hours):** Summer **25.460 ¢/kWh** base; Oct–May **15.552 ¢/kWh** base.
     - **On-Peak (M–F 3:00 PM–7:00 PM):** Summer **35.559 ¢/kWh** base; Oct–May **19.058 ¢/kWh** base.
   - **Rate D1.2 — Enhanced TOU (Optional whole-home TOU):** Longer peak window (**11:00 AM–7:00 PM** Mon–Fri), deeper off-peak discount: Off-Peak base power supply is **5.456 ¢/kWh** (Jun–Oct) / **5.241 ¢/kWh** (Nov–May) — ~3.25–3.47 ¢/kWh below D1.11 off-peak — while On-Peak is **16.203 ¢/kWh** (Jun–Oct) / **13.687 ¢/kWh** (Nov–May), plus flat 9.726 ¢/kWh distribution.
   - **Rate D1.9 — Electric Vehicle Rate (Separately metered EV charging; capped at 5,000 customers — DTE rate card notes new enrollment closed / fully subscribed):** $1.95/mo service charge; Off-Peak (11 PM–9 AM M–F & all weekends) base power supply **4.340 ¢/kWh** + 9.726¢ distribution; On-Peak (9 AM–11 PM M–F) **17.359 ¢/kWh** + 9.726¢ distribution.
   - **Rate D1.8 — Dynamic Peak Pricing:** **Closed to new enrollments effective January 1, 2026** (Sheet D-14.00, Case U-21919; available only to dwellings served on D1.8 prior to Jan 1, 2026).
   - **Rate D1.1 (Interruptible Space Conditioning / CoolCurrents) & Rate D1.7 (Geothermal TOU) & Rate D5 (Water Heating):** Optional separately metered/controlled load rates for central A/C, geothermal heat pumps, and electric water heaters.
   - **Rate D1 (Non-Transmitting Meter):** Only for opt-out/non-AMI meters; two-tier capacity block (first 17 kWh/day: 8.782 ¢/kWh base supply; >17 kWh/day: 10.081 ¢/kWh base supply).

2. **Consumers Energy (M.P.S.C. No. 14, effective May 1, 2026, Case No. U-21870):**
   - **Rate RSP — Summer On-Peak Basic (Default since Jan 1, 2020):** Flat **8.2996 ¢/kWh** base power supply Oct–May; Jun–Sep weekday peak **2:00 PM–7:00 PM** at **15.1904 ¢/kWh** vs. **10.3970 ¢/kWh** off-peak (**4.79 ¢/kWh** spread). Flat distribution: **9.3333 ¢/kWh**.
   - **Rate RSH — Smart Hours (Optional year-round TOU, M–F 2–7 PM):** Same summer rates as RSP (15.1904¢ peak / 10.3970¢ off-peak), plus winter (Oct–May) TOU: **8.0437 ¢/kWh** off-peak vs. **9.6396 ¢/kWh** on-peak.
   - **Rate RPM — Nighttime Savers (Optional 3-tier TOU, ideal for EVs/overnight loads):**
     - **Super Off-Peak (11:00 PM–6:00 AM M–F & all day Sat–Sun):** Summer **9.3996 ¢/kWh** base supply; Winter **7.2645 ¢/kWh** base supply (1.035 ¢/kWh below RSP winter and 1.00 ¢/kWh below RSP summer off-peak!).
     - **Off-Peak (6 AM–2 PM & 7 PM–11 PM M–F):** Summer **11.6161 ¢/kWh**; Winter **9.0423 ¢/kWh**.
     - **On-Peak (2 PM–7 PM M–F):** Summer **15.1904 ¢/kWh**; Winter **9.6396 ¢/kWh**.
   - **PowerMIDrive™ EV Incentives:** **$500 instant rebate** (up to **$1,000** for income-qualified customers) on an approved Wi-Fi Level 2 home charger, PLUS **$10/month bill credit** (up to $120/year) for off-peak overnight smart charging (11 PM–6 AM) paired with Nighttime Savers (Rate RPM).
   - **Peak Power Savers / Device Cycling (Sheet D-16.00):** **$5.00/month bill credit** during June–August for voluntary A/C cycling, or optional Critical Peak Price ($1.00/kWh during up to 14 summer events with a **-0.6373 ¢/kWh** summer off-peak discount).

3. **Indiana Michigan Power (I&M / AEP, M.P.S.C. No. 19, Case No. U-21461):**
   - **Tariff RS-TOD (Optional Whole-Home TOU) & Tariff RS-PEV (EV Options 1–3):** Weekday on-peak **7:00 AM–9:00 PM** Mon–Fri at **22.106 ¢/kWh** base supply (+ 4.581¢ delivery = **26.687 ¢/kWh**); Off-Peak (9 PM–7 AM M–F & all weekends) at just **3.215 ¢/kWh** base supply (+ 4.581¢ delivery = **7.796 ¢/kWh** — an **8.62 ¢/kWh** discount vs. standard Tariff RS 16.424 ¢/kWh base!). Option 2 allows a separate PEV meter so only EV charging is on TOU while the house stays on flat Tariff RS.

#### B. Budget / Levelized Billing
- **DTE Energy BudgetWise Billing®:** Averages 12 months of bills into a steady monthly payment (note: **ineligible** if enrolled in Electric Choice, Net Metering/DG, SolarCurrents, or Rate D1.8 Dynamic Peak Pricing).
- **Consumers Energy Budget Plan:** Averages 12 months of costs into a predictable monthly payment, reviewed every 4 months and adjusted as needed; free to enroll.

#### C. Community Solar & Green Tariffs
- **No Statewide Third-Party Community Solar Law (as of Dec 2026):** Michigan has **not** enacted statewide enabling legislation for third-party community solar. Bills introduced during the 2025–2026 legislative session — **HB 6041** ("ACCESS to Solar Act," introduced June 2026), **SB 518 & SB 519** (introduced Sept 2025), and **HB 4590** (introduced June 2025) — remain un-enacted proposals as of late 2026.
- **Utility-Run Voluntary Green & Community Solar Programs (Note: Voluntary green tariffs generally add a small premium rather than guaranteeing net savings, except sponsored low-income blocks):**
  - **DTE Electric — MIGreenPower (Standard Contract Rider No. 17, Sheet D-109.00):** Full-service customers may attribute 5%–100% of usage (in 5% increments) to DTE Michigan wind/solar projects (or choose a fixed monthly dollar option) and pay a subscription charge minus a market-valued energy/capacity credit.
  - **Consumers Energy — Solar Gardens & Residential Renewable Energy Program (Rules C10.2 / C10.8):** Utility-run community solar ("SolarBlocks" / "MicroBlocks" starting around $2.40/month with monthly solar bill credits, no long-term contract or cancellation fee) plus Green-e certified Renewable Energy Program (1%–100% match). **Solar Gardens Sunrise** allows nonprofits to sponsor 3-year solar bill-credit blocks for income-qualified households at no cost to the household (see Section 5).

#### D. Low-Income Discounts & Bill Assistance
- See **Section 5** for full details on MEAP, SER/LIHEAP, Home Heating Credit, DTE LSP/RIA/LIA/SCC, Consumers Energy CARE/RIA/LIAC/SCC, I&M Low Income & Senior Citizen tariffs, and shutoff protections.

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### 4.1 Critical Structural Feature: Where Transmission Is Billed in Michigan

- **Transmission is billed in POWER SUPPLY (NOT Delivery).** Michigan's two largest IOUs divested their high-voltage transmission assets to FERC-regulated independent transmission companies — **ITCTransmission** (serving DTE Electric's footprint) and **Michigan Electric Transmission Company (METC)** (serving Consumers Energy's footprint), both operating inside **MISO**.
- Primary-source confirmation (**Consumers Energy, *Explanation of Unbundled Electricity Charges – Residential Customers*, revised for January 2027 Billing Month**):
  - *"Power Supply Charges apply only to Consumers Energy's full-service electric customers... These MPSC-authorized charges recover electric supply costs, including generation and **transmission-related costs**."*
  - *"Power Supply costs are reconciled every year [via PSCR] to recover the cost of fuel... the cost of purchased capacity, and **the cost of transmission service**."*
  - *"Delivery service includes the customer-related and **distribution** services provided by the Company."*
- Consequently, ROA / Choice customers pay transmission through their AES (or MISO NITS), whereas bundled customers pay transmission inside Power Supply + PSCR.

### 4.2 Detailed Residential Bill Breakdown — Top 3 Michigan IOUs

#### 1. DTE Electric Company — Rate Schedule D1.11 (Residential Standard TOU)
*Source: DTE Electric M.P.S.C. No. 1 Rate Book (`DTEElectricRateBook.pdf`), Sheets C-62.00, C-65.00, C-68.00–C-70.00, D-14.05–D-14.07. Base rates effective **March 5, 2026** (Case No. U-21860); LIEAF effective **Sept 1, 2026** (Case No. U-17377); EWR effective **Feb 1, 2026** (Case No. U-21681).*

| Bill Section | Charge Component | Rate (Dec 2026) | Notes / Effective Date |
|---|---|---:|---|
| **Power Supply (incl. Transmission)** | Capacity Energy — Summer On-Peak (Jun–Sep, M–F 3–7 PM) | 5.360 ¢/kWh | Eff. Mar 5, 2026 (U-21860) |
| | Non-Capacity Energy — Summer On-Peak (Jun–Sep, M–F 3–7 PM) | 9.047 ¢/kWh | Total Summer On-Peak Base = **14.407 ¢/kWh** |
| | Capacity Energy — Non-Summer On-Peak (Oct–May, M–F 3–7 PM) | 3.839 ¢/kWh | Eff. Mar 5, 2026 (U-21860) |
| | Non-Capacity Energy — Non-Summer On-Peak (Oct–May, M–F 3–7 PM) | 6.480 ¢/kWh | Total Non-Summer On-Peak Base = **10.319 ¢/kWh** |
| | Capacity Energy — Off-Peak (all other hours, year-round) | 3.240 ¢/kWh | Eff. Mar 5, 2026 (U-21860) |
| | Non-Capacity Energy — Off-Peak (all other hours, year-round) | 5.469 ¢/kWh | Total Off-Peak Base = **8.709 ¢/kWh** |
| | Power Supply Cost Recovery (PSCR) Factor | **+1.877 ¢/kWh** | Mar–Dec 2026 actual billed (U-21875; base 31.26 mills) |
| | Securitization Charge — River Rouge | +0.0221 ¢/kWh | Sheet C-65.00 (U-21015) |
| | Securitization Charge — TCSC | +0.2292 ¢/kWh | Sheet C-65.00; Total Power Supply Surcharges = **2.1283 ¢/kWh** |
| **Delivery / Distribution** | Fixed Monthly Service Charge | **$8.50 / month** | Waived for RIA customers (-$8.50/mo) |
| | Fixed LIEAF Surcharge (Low-Income Energy Assistance Fund) | **$1.50 / month** | Eff. Sep 1, 2026 (U-17377; 1 meter/site) |
| | Base Distribution Charge | **9.726 ¢/kWh** | Flat all kWh (U-21860) |
| | Nuclear Surcharge (NS) | +0.0890 ¢/kWh | Sheet C-70.00 (U-21860) |
| | Energy Waste Reduction Surcharge (EWRS) | +0.4488 ¢/kWh | Eff. Feb 1, 2026 (U-21681) |
| | Base Securitization (Tree Trim Surge) | +0.1617 ¢/kWh | Sheet C-70.00 (U-21015) |
| | Investment Recovery Mechanism (IRM) | +0.2762 ¢/kWh | Sheet C-70.00 (U-21860); Total Delivery Surcharges = **0.9757 ¢/kWh** |
| **All-In Volumetric (Pre-Tax)** | Oct–May Off-Peak / On-Peak | **21.539 / 23.149 ¢/kWh** | Plus **$10.00/mo** fixed ($8.50 + $1.50 LIEAF) |
| | Jun–Sep Off-Peak / On-Peak | **21.539 / 27.237 ¢/kWh** | MPSC Nov 2026 benchmark: **$118.74** (500 kWh) / **$227.48** (1,000 kWh) |

#### 2. Consumers Energy — Rate Schedule RSP (Residential Summer On-Peak Basic)
*Source: Consumers Energy M.P.S.C. No. 14 Rate Book (`electric-rate-book.pdf`, updated Dec 18, 2026), Sheets D-2.10–D-7.10, D-14.00–D-16.00. Base rates effective **May 1, 2026** (Case No. U-21870).*

| Bill Section | Charge Component | Rate (Dec 2026 / Jan 2027) | Notes / Effective Date |
|---|---|---:|---|
| **Power Supply (incl. Transmission)** | Winter Energy (Oct 1–May 31, all hours) | **8.2996 ¢/kWh** | 2.9234¢ Cap + 5.3762¢ Non-Cap (U-21870) |
| | Summer Off-Peak (Jun 1–Sep 30, non-peak hours) | **10.3970 ¢/kWh** | 3.6622¢ Cap + 6.7348¢ Non-Cap (U-21870) |
| | Summer On-Peak (Jun 1–Sep 30, M–F 2–7 PM) | **15.1904 ¢/kWh** | 5.3506¢ Cap + 9.8398¢ Non-Cap (U-21870) |
| | Power Supply Cost Recovery (PSCR) Factor | **+1.456 ¢/kWh** (Dec 2026)<br>**+1.473 ¢/kWh** (Jan 2027) | Sheet D-6.00 (2026 U-21873; Jan 2027 self-implemented, max allowable 2.055¢) |
| **Delivery / Distribution & Riders** | Fixed System Access Charge | **$8.00 / month** | Waived for RIA customers (-$8.00/mo) |
| | Fixed LIEAF Surcharge | **$1.50 / month** | Eff. Sep 2026–Aug 2027 (U-17377, Sheet D-3.00) |
| | Base Distribution Charge | **9.3333 ¢/kWh** | Flat all kWh (U-21870) |
| | Energy Efficiency (EWR) Program Surcharge | +0.4617 ¢/kWh | Eff. Mar 2026 (U-21680, Sheet D-2.10) |
| | Demand Response (DR) Surcharge | +0.2224 ¢/kWh | Eff. May 1, 2026 (U-21870, Sheet D-2.20) |
| | Investment Recovery Mechanism (IRM) | +0.0699 ¢/kWh | May 1, 2026–Apr 30, 2027 (U-21870, Sheet D-2.40) |
| | Financial Compensation Mechanism (FCM) | +0.0243 ¢/kWh (2026)<br>**+0.0064 ¢/kWh** (Jan 1, 2027) | 2026: U-21258; Jan–Dec 2027: U-21424 (Sheet D-4.00) |
| | Electric Rate Case Deferral Surcharge | +0.1221 ¢/kWh | May 1, 2026–Apr 30, 2027 (U-21870, Sheet D-5.00) |
| | Power Plant Securitization Charge | +0.1156 ¢/kWh | Eff. Aug 2026 (U-17473, Sheet D-7.00) |
| | Karn 1 & 2 Securitization Charge | +0.4237 ¢/kWh | Oct 2026–Sep 2027 (U-20889, Sheet D-7.10) |
| **All-In Volumetric (Pre-Tax)** | Winter (Dec 2026 / Jan 2027) | **20.5286 / 20.5277 ¢/kWh** | Plus **$9.50/mo** fixed ($8.00 + $1.50 LIEAF) |
| | Summer Off-Peak / On-Peak (2026 rates) | **22.6260 / 27.4194 ¢/kWh** | MPSC Nov 2026 benchmark: **$112.05** (500 kWh) / **$214.60** (1,000 kWh) |

#### 3. Indiana Michigan Power (I&M / AEP) — Tariff RS (Residential Electric Service)
*Source: I&M Michigan Tariff Book M.P.S.C. No. 19 (`IM_MI_TB_Bk_19_2026_09_18.pdf`), Sheets D-2.00–D-3.00, D-114.00–D-121.00; MPSC `pscr.pdf` & `rates2.pdf` (Nov 2026).*

| Bill Section | Charge Component | Rate (Nov 2026) | Notes / Effective Date |
|---|---|---:|---|
| **Power Supply** | Base Energy Charge (Capacity + Non-Capacity) | **11.831 ¢/kWh** | 3.156¢ Cap + 8.675¢ Non-Cap (eff. Jul 15, 2024, U-21461) |
| | PSCR Factor Billed | **-1.258 ¢/kWh** | -12.58 mills/kWh credit (Nov 2026, U-21877; base 48.16 mills) |
| | Rate Realignment Surcharge | +0.0388 ¢/kWh | Year 3, eff. Aug 2026 (U-21461, Sheet D-117.00) |
| **Delivery** | Fixed Monthly Service Charge | **$7.58 / month** | Waived for Low-Income provision (-$7.58/mo) |
| | LIEAF Surcharge | **$0.00 / month** | I&M opts out of LIEAF (triggers Nov 1–Apr 15 shutoff ban) |
| | Base Delivery Energy Charge | **4.593 ¢/kWh** | Flat all kWh (U-21461) |
| | Energy Waste Reduction (EWR) Rider | +0.836 ¢/kWh | Eff. Mar 2026 (U-21682, Sheet D-118.00) |
| | Nuclear Decommissioning / Renewable / NLRT | 0.000 ¢/kWh | Sheets D-119.00–D-121.00 (Tax Rider D-123.00: UNCONFIRMED exact factor) |
| **MPSC Nov 2026 Benchmark** | Total Residential Bill (Pre-Tax) | **$89.28** (500 kWh)<br>**$169.49** (1,000 kWh) | 17.86 ¢/kWh at 500 kWh; 16.95 ¢/kWh at 1,000 kWh (`rates1.pdf`/`rates2.pdf`) |

### 4.3 State & Local Taxes and Statutory Surcharges

- **Michigan Residential Sales Tax — 4% (MCL 205.54n):** While Michigan's general retail sales tax is 6%, **MCL 205.54n** explicitly exempts sales of electricity, natural gas, and home heating fuels for residential use from the additional 2% tax enacted under Proposal A (1994), setting the state sales tax on residential electricity at **4%**.
- **Local Utility Taxes:** Michigan does **not** impose general local-option municipal sales taxes on electricity (City of Detroit imposes a 5% Utility Users Tax under the City Utility Users Tax Act, MCL 141.1151 et seq., applicable within Detroit city limits — exact current residential application/exemptions should be verified for Detroit ZIP codes; marked `UNCONFIRMED` below for full municipal list).
- **Statutory LIEAF Surcharge (MCL 460.9t):** **$1.50/meter/month** effective September 2026–August 2027 (MPSC Order April 17, 2026, Case No. U-17377) for participating utilities (including DTE Electric, Consumers Energy, and Alpena Power). Under **Public Acts 168–170 & 198 of 2024**, the statutory LIEAF cap was raised from $1.00/mo ($50M statewide) to step up by $0.25/year ($1.25 in 2025–2026, $1.50 in 2026–2027) up to a **$2.00/meter/month** cap (indexed to inflation thereafter).

### 4.4 EIA Residential Benchmarks for Michigan

- **Average Residential Retail Electricity Price (EIA *Electric Power Monthly*, Table 5.6.B, YTD through October 2026):**
  - **Michigan YTD Oct 2026:** **21.95 ¢/kWh** (up from **20.09 ¢/kWh** YTD Oct 2025).
  - **Michigan 2024 Annual (EIA Form 861 / Table 5.a):** **19.30 ¢/kWh** (vs. U.S. Total 16.48 ¢/kWh; East North Central 16.48 ¢/kWh).
- **Average Monthly Residential Usage & Bill (EIA Form 861 / Table 5.a, 2024 Annual — latest published):**
  - **Michigan:** **618 kWh/month**, **4,516,367** residential customers, average monthly bill **$119.31** (vs. U.S. Total: **863 kWh/month**, **$142.26/month**; East North Central: **738 kWh/month**, **$121.66/month**).

### 4.5 Free Machine-Readable Sources to Keep Rates Current

1. **MPSC Monthly Rate & PSCR Comparison PDFs** (updated monthly by MPSC Regulated Energy Division; cover all 7 IOUs, clean fixed-column text via `pdftotext -layout`):
   - Average rates (¢/kWh): `https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates1.pdf`
   - Residential monthly bills ($): `https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates2.pdf`
   - Monthly PSCR factors (mills/kWh): `https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/pscr.pdf`
2. **Direct Utility Electric Rate Book PDFs** (stable direct URLs; parseable with `pdftotext`):
   - DTE Electric: `https://www.dteenergy.com/content/dam/dteenergy/deg/website/common/service-and-price/rate-cards/DTEElectricRateBook.pdf`
   - Consumers Energy (requires standard browser `User-Agent`): `https://www.consumersenergy.com/-/media/CE/Documents/rates/electric-rate-book.pdf`
   - Indiana Michigan Power: linked from `https://www.indianamichiganpower.com/company/about/rates/mi` (currently `IM_MI_TB_Bk_19_2026_09_18.pdf`).
3. **MPSC E-Dockets & Rate Books Directory:** `https://www.michigan.gov/mpsc/consumer/electricity/data-price/electric-rate-books` and `https://mi-psc.my.site.com/s/`.
4. **OpenEI Utility Rate Database (URDB) API (free):** `https://api.openei.org/utility_rates` (JSON tariff structures for Michigan IOUs, co-ops, and munis — note URDB often lags recent 2026 rate orders like U-21860/U-21870, so MPSC/utility PDFs are primary).
5. **EIA API v2 (free key):** `https://api.eia.gov/v2/electricity/retail-sales/` (monthly MI residential sales, revenue, customer count, and average price).

---

## 5. Discounts and Bill Assistance Programs

*Note on combining with competitive AES contracts: Because no AES currently enrolls residential customers in Michigan, nearly all programs operate on utility bundled service. Where a tariff explicitly permits or restricts Retail Open Access (ROA) eligibility, it is stated below.*

### 5.1 Statewide Energy Assistance & Tax Credits

| Program | (a) Eligibility | (b) Savings / Benefit | (c) Combinable with AES / ROA? | (d) How to Apply |
|---|---|---|---|---|
| **Michigan Energy Assistance Program (MEAP)** *(PA 615 of 2012, MCL 400.1231–1236; expanded by PA 168–170 & 198 of 2024; funded by $1.50/mo LIEAF, ~$93M FY2027)* | Expanded under 2024 laws up to **60% of State Median Income (SMI)** (prioritizing vulnerable & high energy-burden households; crisis intake via SER uses ≤150% FPL). Primary residence. | Direct bill payment grants + enrollment in affordable payment plans (**DTE LSP**, **Consumers CARE**) + self-sufficiency/case management. | Utility-delivered affordable payment plans (LSP/CARE) require regulated utility billing; direct MEAP crisis grants pay electric/fuel bills (ROA applicability moot since no residential AESs exist). | Call **2-1-1** / [mi211.org](https://www.mi211.org) for local MEAP grantees (THAW, Salvation Army, United Way, St. Vincent de Paul, CAAs), or see [michigan.gov/mpsc/consumer/energy-assistance](https://www.michigan.gov/mpsc/consumer/energy-assistance). |
| **State Emergency Relief (SER) — Energy Services (LIHEAP)** *(MDHHS)* | Household income **≤150% FPL** (FY2026/27 MDHHS monthly gross limits: 1-person **$1,995**, 2-person **$2,705**, 3-person **$3,415**, 4-person **$4,125**, +$710/additional person); countable cash assets **≤$15,000**; active past-due/shutoff notice or fuel crisis. | Up to **one heat assist** and **one non-heat electric assist** per fiscal year, subject to MDHHS annual payment caps (typically **$600–$900** depending on fuel/service type; exact FY2027 dollar cap per service marked `UNCONFIRMED` pending MDHHS ERM manual check). | Applies to residential electric/heating utility accounts (no residential AES market in MI). | Online via **MI Bridges** ([michigan.gov/mibridges](https://newmibridges.michigan.gov)) or local MDHHS office. |
| **Michigan Home Heating Credit (Form MI-1040CR-7)** *(MI Dept. of Treasury; federally funded via LIHEAP)* | Michigan homestead owner/renter (not full-time student dependent or year-round nursing/dorm resident). Income within Table A/B ceilings (e.g., 2025 tax year Table B max income: 0–1 exemption **$18,592**, 2: **$25,018**, 3: **$31,449**, 4+: **$34,227**; Table A 4 exemptions ceiling **$35,385**). File by **September 30** each year. | Refundable credit / energy draft sent directly to heating provider (or refund if heat in rent, reduced 50%). Standard allowance examples (2025): 0–1 exemption **$604**, 4 exemptions **$1,239**, 5: **$1,451**, 6: **$1,662** (+$212/exemption), prorated by federal funding factor. Also serves as **automatic categorical proof** for utility RIA/LIA credits! | Applies to primary heating fuel/electric provider (no residential AES market). | File **Form MI-1040CR-7** via [michigan.gov/taxes](https://www.michigan.gov/taxes/questions/iit/accordion/heating/home-heating-credit-information-1) (no MI income tax return required to claim). |

### 5.2 Utility Low-Income Affordable Payment Plans, Monthly Bill Credits & Senior Discounts

| Utility & Program | (a) Eligibility | (b) Savings / Benefit | (c) Combinable with AES / ROA? | (d) How to Apply |
|---|---|---|---|---|
| **DTE Electric — Low-Income Self-Sufficiency Plan (LSP)** *(MEAP-funded)* | Income-qualified DTE residential customers (historically ≤150% FPL with SER approval; aligning with MEAP up to 60% SMI; primary residence). | **24-month** fixed affordable monthly payment based on income & usage; freezes past-due balance with **monthly arrearage forgiveness (up to $3,000)**; shutoff protection & late-fee waiver. | **No** (full-service utility payment plan). | Apply for SER on MI Bridges, then enroll via MEAP agency (call **2-1-1**) or [dteenergy.com/lsp](https://www.dteenergy.com) / **800-477-4747**. |
| **DTE Electric — Residential Income Assistance (RIA)** *(Sheet D-14.02 / D-14.06, U-21860)* | Principal residence; income **≤150% FPL** OR receives **HHC**, **SER**, **SNAP**, or **Medicaid** (or self-verification form). | **-$8.50/month** year-round (**100% waiver** of the $8.50 fixed Service Charge; **$102/year**). Cannot combine with LIA or Senior Citizen Credit. | **Yes** — tariff explicitly states applicable to **both Full Service and Retail Open Access** customers. | Call DTE at **800-477-4747** (often auto-applied upon HHC draft receipt). |
| **DTE Electric — Low-Income Assistance Credit Pilot (LIA)** *(Sheet D-14.02, U-21860)* | Same ≤150% FPL / HHC / SER / SNAP / Medicaid criteria, OR enrolled in MEAP affordable payment plan (LSP) or received MEAP in past 12 months. Capped at **32,000** annual average customers. | **-$50.00/month** (**$600/year**); credit balances roll forward. Cannot combine with RIA or Senior Citizen Credit. | **UNCONFIRMED** (tariff sheet omits explicit ROA language present in RIA/Senior provisions; effectively full-service only). | Call DTE at **800-477-4747** or enroll via MEAP/LSP intake. |
| **DTE Electric — Senior Citizen Credit (SCC)** *(Sheet D-14.02, U-21860)* | Principal residence; age **65 or older** and head of household (no income or kWh cap). | **-$4.25/month** (**$51/year**; 50% of Service Charge) + statutory exemption from 2% late-payment fees (R 460.125). Cannot combine with RIA or LIA. | **Yes** — tariff explicitly states applicable to **both Full Service and Retail Open Access** customers. | Call DTE at **800-477-4747** to register birthdate/head-of-household status. |
| **Consumers Energy — CARE (Consumers Affordable Resource for Energy)** *(MEAP-funded)* | Income-qualified Consumers residential customers (anchored at ≤150% FPL / SNAP / SSI / Medicaid / SER; aligning with MEAP up to 60% SMI). | **24-month** lower fixed monthly bill + monthly bill credits + gradual **past-due balance forgiveness** + shutoff protection & late-fee waiver. | **No** (full-service utility payment plan). | Apply for SER via MI Bridges, then call **2-1-1** or visit [consumersenergy.com/assistance](https://www.consumersenergy.com/Assistance) / **800-477-5050**. |
| **Consumers Energy — Residential Income Assistance (RIA)** *(Sheet D-44.20 / RSP, U-21870)* | Principal residence; income **≤150% FPL** OR received **HHC**, **SER**, **MEAP**, or **Medicaid** in past 12 months (or verification form). | **-$8.00/month** year-round (**100% waiver** of the $8.00 System Access Charge; **$96/year**). Cannot combine with LIAC or Senior Citizen Credit. | **Yes** — tariff explicitly states applicable to **both Full Service and Retail Open Access** customers. | Submit self-attestation / call Consumers Energy at **800-477-5050** or [consumersenergy.com/assistance](https://www.consumersenergy.com/Assistance). |
| **Consumers Energy — Low Income Assistance Credit (LIAC)** *(Sheet D-15.00 / D-44.20, U-21870)* | Company-selected highest-need residential customers with income **≤150% FPL** (verified via income, MEAP, HHC, SER, Medicaid, or SNAP ≤150% FPL). Up to 12 consecutive months (annual recertification). | **-$42.00/meter/month** (**$504/year**); excess credits roll forward. Cannot combine with RIA. | **UNCONFIRMED** (tariff does not list ROA under LIAC; effectively full-service). | Automatic selection from verified low-income/MEAP accounts or call **800-477-5050**. |
| **Consumers Energy — Senior Citizen Credit (RSC)** *(Sheet D-15.00, U-21870)* | Principal residence; age **65 or older** and head of household (1 account per customer). | **-$4.00/month** (**$48/year**; 50% of System Access Charge) + exemption from 2% late-payment fees (R 460.125). Cannot combine with RIA. | **Yes** — tariff explicitly states applicable to **both Full Service and Retail Open Access** customers. | Register birthdate on account at [consumersenergy.com/assistance](https://www.consumersenergy.com/Assistance) or **800-477-5050**. |
| **Indiana Michigan Power (I&M) — Low Income Service Charge Provision** *(Sheet D-2.00–D-3.00, U-21461)* | Principal residence; income **≤150% FPL** OR received **HHC**, **SER**, **MEAP**, **Medicaid**, or **SNAP** in past 12 months. | **-$7.58/month** (**100% waiver** of Service Charge; **$90.96/year**). | **No** — tariff states *"applicable to Full Service Customers."* | Call I&M at **800-311-6424** or visit [indianamichiganpower.com/account/bills/pay/assistance/Michigan](https://www.indianamichiganpower.com/account/bills/pay/assistance/Michigan). |
| **Indiana Michigan Power (I&M) — Optional Senior Citizen Rate (Tariff RS-SC)** *(Sheet D-15.00, U-21461)* | Principal residence; age **65 or older** and head of household; 12-month minimum term. | **50% Service Charge discount** ($3.79/mo vs. $7.58/mo) + **heavily discounted first 300 kWh/mo** (**8.175 ¢/kWh** base vs. 16.424 ¢/kWh standard RS; next 600 kWh at 16.185¢; **warning:** usage >900 kWh/mo jumps to **46.394 ¢/kWh**!). | **No** — *"Standard Service from the Company."* | Enroll via [indianamichiganpower.com/account/bills/pay/assistance/senior-discount-mi](https://www.indianamichiganpower.com/account/bills/pay/assistance/senior-discount-mi) or **800-311-6424**. |

### 5.3 Shutoff Protections, Medical/Military Protections, and Low-Income Community Solar

- **Winter Protection Plan (WPP) — MPSC Rules (R 460.131 / R 460.132):** Protects **seniors (65+)** and **low-income households (≤150% FPL, or receiving MDHHS cash assistance, SNAP, SSI, or Medicaid)** from utility shutoffs from **November 1 through March 31**. Low-income enrollees pay at least 7% of estimated annual bills monthly during WPP plus spread arrears after March 31; seniors (65+) are protected from shutoff with no required monthly minimum during Nov 1–Mar 31 and are exempt from late-payment charges year-round (R 460.125). Apply directly with your regulated utility.
- **LIEAF Opt-Out Utility Winter Shutoff Ban — MCL 460.9t(11):** Any electric utility, co-op, or municipal utility that elects **not** to collect the $1.50/mo LIEAF surcharge (such as **Indiana Michigan Power**) is **statutorily prohibited from shutting off service to ANY residential customer for nonpayment from November 1 through April 15**.
- **Utility Shutoff Protection Plans (SPP):** Both DTE Electric (eligibility: ≤200% FPL or seniors 65+; requires initial down payment and spreads arrears over 12 months alongside average monthly usage) and Consumers Energy offer year-round Shutoff Protection Plans to prevent disconnection and spread past-due balances.
- **Medical Emergency Protection — Mich. Admin. Code R 460.130:** 3-business-day grace period to submit an MPSC-approved physician/public-health Medical Certification Form; postpones or restores service for **up to 21 days** (extendable up to **63 days per household member / 126 days total per household** in a 12-month period); no after-hours reconnect fee or deposit required.
- **Critical Care / Life-Support Customer Protection — Mich. Admin. Code R 460.130a:** For customers requiring home medical equipment or life-support where outage is immediately life-threatening; requires annual MPSC medical certification; utilities flag the account, prohibit remote shutoff without person-to-person contact, and maintain continuity while engaged in payment/assistance plans.
- **Active Military Customer Protection — Mich. Admin. Code R 460.133:** Protects eligible customers (or spouses) called to full-time active military duty during a national or state emergency from shutoff for **90 days**, extendable for an additional **90 days**.
- **Low-Income Community Solar & Energy Efficiency:**
  - **Consumers Energy — Solar Gardens Sunrise:** Nonprofit-sponsored program providing 3-year blocks of Solar Gardens monthly bill credits to income-qualified Consumers Energy residential customers at no cost to the participant.
  - **Consumers Energy — Helping Neighbors & DTE Energy Efficiency Assistance (EEA):** Free home energy audits, LEDs, smart thermostats, and weatherization/appliance upgrades for income-qualified households (Consumers Helping Neighbors: ≤250% FPL).
  - **Municipal / Community Aggregation Low-Income Provisions:** Not applicable for CCAs (no CCA statute in Michigan); individual municipal utilities and co-ops administer local assistance/MEAP partnerships independently.

---

## Sources

1. Michigan Legislature — **MCL 460.10a** (Customer Choice and Electricity Reliability Act, PA 141 of 2000, amended by PA 286 of 2008 & PA 341 of 2016): [https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-10A](https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-10A)
2. Michigan Legislature — **MCL 460.9t** (Low-Income Energy Assistance Fund / LIEAF, PA 95 of 2013, amended by PA 168–170 & 198 of 2024): [https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-9T](https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-9T)
3. Michigan Legislature — **PA 615 of 2012** (Michigan Energy Assistance Act, MCL 400.1231–400.1236): [https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-ACT-615-OF-2012](https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-ACT-615-OF-2012)
4. Michigan Legislature — **MCL 205.54n** (Residential Utility 4% Sales Tax Exemption from Additional 2% Rate): [https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-205-54N](https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-205-54N)
5. Michigan Public Service Commission (MPSC) — **Electric Customer Choice Portal**: [https://www.michigan.gov/mpsc/consumer/electricity/choice](https://www.michigan.gov/mpsc/consumer/electricity/choice)
6. MPSC — **2025 Status of Electric Competition in Michigan** (published February 2026): [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/elec-comp/2025-Electric-Competition-Status.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/elec-comp/2025-Electric-Competition-Status.pdf)
7. MPSC — **2024 Status of Electric Competition in Michigan** (published February 2025): [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/elec-comp/2024_Electric_Competition_Status.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/elec-comp/2024_Electric_Competition_Status.pdf)
8. MPSC — **Comparison of Average Electric Rates (`rates1.pdf`, November 1, 2026)**: [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates1.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates1.pdf)
9. MPSC — **Comparison of Monthly Residential Electric Bills (`rates2.pdf`, November 1, 2026)**: [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates2.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/rates2.pdf)
10. MPSC — **Power Supply Cost Recovery (PSCR) Factors (`pscr.pdf`, November 2026)**: [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/pscr.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/consumer/electric/pscr.pdf)
11. MPSC — **Electric Rate Books Directory**: [https://www.michigan.gov/mpsc/consumer/electricity/data-price/electric-rate-books](https://www.michigan.gov/mpsc/consumer/electricity/data-price/electric-rate-books)
12. MPSC — **Michigan Energy Assistance Program (MEAP) & LIEAF Order (Case No. U-17377, April 17, 2026)**: [https://www.michigan.gov/mpsc/consumer/energy-assistance](https://www.michigan.gov/mpsc/consumer/energy-assistance)
13. MPSC — **2025 MEAP Report to the Legislature**: [https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/MEAP-Reports/2025-MEAP-Report-to-the-Legislature.pdf](https://www.michigan.gov/mpsc/-/media/Project/Websites/mpsc/regulatory/reports/MEAP-Reports/2025-MEAP-Report-to-the-Legislature.pdf)
14. DTE Electric Company — **Rate Book for Electric Service (M.P.S.C. No. 1 - Electric)** (reflecting Final Order Case No. U-21860, eff. March 5, 2026 & LIEAF eff. Sept 1, 2026): [https://www.dteenergy.com/content/dam/dteenergy/deg/website/common/service-and-price/rate-cards/DTEElectricRateBook.pdf](https://www.dteenergy.com/content/dam/dteenergy/deg/website/common/service-and-price/rate-cards/DTEElectricRateBook.pdf)
15. DTE Electric Company — **Residential Electric Rate Card**: [https://www.dteenergy.com/content/dam/dteenergy/deg/website/residential/Service-Request/pricing/residential-pricing-options/ResidentialElectricRateCard.pdf](https://www.dteenergy.com/content/dam/dteenergy/deg/website/residential/Service-Request/pricing/residential-pricing-options/ResidentialElectricRateCard.pdf)
16. Consumers Energy Company — **Rate Book for Electric Service (M.P.S.C. No. 14 - Electric)** (updated Dec 18, 2026; reflecting Final Order Case No. U-21870, eff. May 1, 2026 & Jan 2027 PSCR/FCM): [https://www.consumersenergy.com/-/media/CE/Documents/rates/electric-rate-book.pdf](https://www.consumersenergy.com/-/media/CE/Documents/rates/electric-rate-book.pdf)
17. Consumers Energy Company — **Explanation of Unbundled Electricity Charges – Residential Customers (Revised for January 2027 Billing Month)**: [https://www.consumersenergy.com/-/media/CE/Documents/rates/explanation-of-residential-electric-charges.pdf](https://www.consumersenergy.com/-/media/CE/Documents/rates/explanation-of-residential-electric-charges.pdf)
18. Indiana Michigan Power Company (AEP) — **Michigan Electric Tariff Book (M.P.S.C. No. 19, updated Sept 18, 2026)**: [https://www.indianamichiganpower.com/lib/docs/ratesandtariffs/Michigan/IM_MI_TB_Bk_19_2026_09_18.pdf](https://www.indianamichiganpower.com/lib/docs/ratesandtariffs/Michigan/IM_MI_TB_Bk_19_2026_09_18.pdf)
19. U.S. Energy Information Administration (EIA) — **Electric Power Monthly, Table 5.6.B (Average Price of Electricity to Ultimate Customers by State, YTD October 2026)**: [https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_b](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_5_06_b)
20. U.S. EIA — **Table 5.a: 2024 Average Monthly Bill – Residential (Form EIA-861)**: [https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf)
21. Michigan Department of Treasury — **Home Heating Credit Information (Form MI-1040CR-7)**: [https://www.michigan.gov/taxes/questions/iit/accordion/heating/home-heating-credit-information-1](https://www.michigan.gov/taxes/questions/iit/accordion/heating/home-heating-credit-information-1)
22. Michigan Department of Health and Human Services (MDHHS) — **State Emergency Relief (SER) / MI Bridges**: [https://www.michigan.gov/mdhhs/assistance-programs](https://www.michigan.gov/mdhhs/assistance-programs)
23. Michigan Administrative Code — **Consumer Standards and Billing Practices for Electric and Natural Gas Service** (R 460.125, R 460.130, R 460.130a, R 460.131–R 460.133).

---

## UNCONFIRMED

- **Exact 2027 PSCR factor for DTE Electric Company:** DTE's Sheet C-62.00 in `DTEElectricRateBook.pdf` (issued Sept 21, 2026) lists 2026 monthly PSCR factors through December 2026 (1.877 ¢/kWh); the January 2027 actual billed PSCR factor was not yet published in the rate book or MPSC `pscr.pdf` (Nov 2026) as of December 24, 2026.
- **Itemized Power Supply vs. Delivery splits for Michigan's 4 smaller IOUs (UPPCO, UMERC, Alpena Power, Northern States Power–WI):** All-in residential bills, fixed customer charges, and November 2026 PSCR factors were verified in MPSC `rates1.pdf`, `rates2.pdf`, and `pscr.pdf`, but individual tariff sheets for those four smaller utilities were not pulled line-by-line.
- **Indiana Michigan Power (I&M) Tax Rider (Sheet D-123.00) exact current ¢/kWh factor:** Listed on Sheet D-114.00 as an applicable delivery rider; exact cent value on Sheet D-123.00 was not extracted (accounts for ~0.15 ¢/kWh difference between summed Tariff RS components and MPSC's $169.49 1,000-kWh benchmark).
- **ROA / Electric Choice combinability of DTE LIA ($50/mo) and Consumers Energy LIAC ($42/mo):** Unlike RIA and Senior Citizen Credits (whose tariff sheets explicitly state *"applicable to Full Service and Retail Open Access customers"*), the LIA and LIAC tariff sections do not explicitly specify ROA applicability (effectively moot since zero AESs serve residential customers).
- **Exact FY2027 MDHHS SER dollar payment caps per fuel/service type and exact DTE LSP / Consumers CARE percentage-of-income payment formulas:** Income limits (150% FPL for SER; expanded to 60% SMI for MEAP under PA 168–170 of 2024) and program structures (24-month fixed payment + arrears forgiveness up to $3,000 for DTE LSP) were confirmed, but the exact FY2027 MDHHS ERM dollar cap table and exact % of income tier formulas used inside LSP/CARE were not retrieved from a primary policy manual PDF.
- **Exact count of active Michigan municipal electric utilities in late 2026:** MPSC and MMEA sources cite ~40–41 municipal utilities; exact current count (including whether Ann Arbor's Sustainable Energy Utility is counted separately) was not audited utility-by-utility.
- **City of Detroit 5% Utility Users Tax (MCL 141.1151 et seq.) and any other local municipal franchise/utility taxes:** State 4% residential sales tax (MCL 205.54n) is verified; local municipal utility tax applicability/exemptions across individual Michigan municipalities were not audited.
- **DTE MIGreenPower exact 2026 net ¢/kWh subscription fee minus market credit:** Rider 17 tariff structure and 5%–100% volumetric/fixed options were verified in `DTEElectricRateBook.pdf`, but the current calendar-year 2026 exact net ¢/kWh figure (updated annually outside the base Rider 17 text) was not confirmed in a primary PDF.
