# New Hampshire (NH)

- **Research date:** 2026-12-24
- **Choice status summary:** **Full retail electric choice** for all customer classes of New Hampshire's **3 investor-owned utilities** (Eversource NH, Unitil Energy Systems, Liberty Utilities) **and** its **1 rural electric cooperative** (New Hampshire Electric Cooperative / NHEC), collectively serving ~98%+ of retail accounts. **No retail choice** in the **5 municipal electric utilities** (Ashland, Littleton, New Hampton, Wolfeboro, Woodsville). New Hampshire also has a major wave of opt-out **Community Power Aggregations** (RSA 53-E) serving dozens of municipalities.
- **Primary regulatory bodies:**
  - **New Hampshire Public Utilities Commission (NHPUC)** — `https://www.puc.nh.gov` (utility delivery rates, default service procurements, Community Power plan approvals under RSA 53-E, and adjudicative enforcement under Puc 2000 / Puc 2200).
  - **New Hampshire Department of Energy (NHDOE)** — `https://www.energy.nh.gov` (created July 1, 2021 under RSA 12-P; oversees CEPS registration and consumer protection rules under En 2000, utility customer service rules under En 1200, the official "Shop for Electricity" comparison site, Renewable Energy Fund / LMI Community Solar grants, and administration of the Electric Assistance Program transferred from NHPUC effective July 1, 2025 under RSA 374-F:4, VIII(c)).

---

## 1. Retail Electricity Choice Status

- **Statutory authority:** **RSA Chapter 374-F** (*Electric Utility Restructuring*, enacted 1996, ch. 129:2, eff. May 21, 1996; amended through 2026) — [gc.nh.gov RSA 374-F](https://gc.nh.gov/rsa/html/XXXIV/374-F/374-F-mrg.htm).
  - **RSA 374-F:3, II–III** and **RSA 374-F:4, I** mandate unbundling of generation, transmission, and distribution services and authorize full retail choice of competitive electricity suppliers for all customer classes of jurisdictional electric distribution utilities.
- **Who has full retail choice (~98%+ of NH households):**
  1. **Public Service Company of New Hampshire d/b/a Eversource Energy** (IOU; ~71% of state customers, >500,000 accounts).
  2. **New Hampshire Electric Cooperative, Inc. (NHEC)** (member-owned rural electric cooperative; ~11–12% of state customers, ~88,000 members). Although NHEC operates under a certificate of deregulation (member-regulated for general rates), **RSA 374-F:4, XII** explicitly subjects deregulated rural electric cooperatives to restructuring requirements for **"stranded cost recovery, customer choice, open access tariffs, default service, energy efficiency, and low income programs to the same extent as other public utilities."**
  3. **Unitil Energy Systems, Inc. (UES)** (IOU; ~10–11% of state customers, ~81,000 accounts, Capital/Concord and Seacoast areas).
  4. **Liberty Utilities (Granite State Electric) Corp. d/b/a Liberty** (IOU; ~6% of state customers, ~46,000 accounts, Salem/southern and western NH).
- **Who is excluded (No retail choice):**
  - **5 municipal electric utilities** organized under **RSA Chapter 38** (*Municipal Electric, Gas, or Water Systems*):
    1. Ashland Electric Department
    2. Littleton Electric Light & Water Department
    3. New Hampton Village Precinct
    4. Wolfeboro Municipal Electric Department
    5. Woodsville Water & Light Department (Haverhill)
  - These municipal systems are locally governed and exempt from NHPUC retail rate regulation and competitive retail choice.
- **Low-income (EAP) customers are NOT excluded:** Unlike states that restrict low-income bill-discount recipients to utility default supply (e.g., Ohio PIPP), New Hampshire **Electric Assistance Program (EAP)** participants **may choose a competitive electric supplier or participate in Community Power and retain their EAP discount on both delivery and supply** (NHPUC Docket No. DE 18-057; N.H. Code Admin. R. En 2004.09(f)(4); RSA 53-E:6, III(g); confirmed on [Eversource NH EAP page](https://www.eversource.com/residential/account-billing/payment-assistance/electric-assistance)).

---

## 2. Retail Choice Details

### Official Shopping Portal & Data Access

- **Official portal URL:** **NH Department of Energy — Shop for Electricity** (`https://www.energy.nh.gov/engyapps/ceps/shop.aspx`; consumer hub: `https://www.energy.nh.gov/consumers/choosing-energy-supplier`).
- **Statutory/regulatory update mandate:** Under **RSA 374-F:4-b, II** and **N.H. Code Admin. R. En 2004.03(a)** (eff. May 15, 2026), every registered Competitive Electric Power Supplier (CEPS) must input its standard fixed and variable pricing policies, charges, and key terms for residential and small commercial customers into the NHDOE shopping comparison website prior to offering service, and **update them whenever they change, but no less frequently than once per month**. Under **N.H. Code Admin. R. Puc 2204.05(a)–(b)**, opt-out Community Power Aggregations (CPAs) must also post their rates on the same NHDOE comparison portal.
- **Downloadable data (CSV/JSON/XML/API):** **None.** `shop.aspx` is an interactive ASP.NET WebForms interface filtered by customer class and town/utility; it does not expose a free public CSV/Excel download, JSON feed, or public API.
- **robots.txt & WAF observations (tested 2026-12-24):**
  - Both `https://www.energy.nh.gov/robots.txt` and `https://www.energy.nh.gov/engyapps/ceps/shop.aspx` returned **HTTP 403 Forbidden** (`Access Denied`, Akamai EdgeSuite WAF: `errors.edgesuite.net`) to automated HTTP requests (`curl`).
  - `https://www.puc.nh.gov/robots.txt` and `https://www.puc.nh.gov/energy-rates/electric-rates` also returned **HTTP 403 Forbidden** via Akamai WAF.
  - Because `robots.txt` itself is blocked behind Akamai WAF, exact `robots.txt` allow/disallow rules for `energy.nh.gov` and `puc.nh.gov` are **`UNCONFIRMED`**, and Power Plan Check cannot fetch offer data directly from `shop.aspx` via plain Node `fetch`.
  - By contrast, **`https://www.communitypowernh.gov/robots.txt`** (CPCNH) returned HTTP 200 with `User-agent: * / Allow: /`, and statutory/administrative code host **`https://gc.nh.gov/`** returned HTTP 200 cleanly.

### Utility Default / Standard Supply Prices ("Default Service" / "Energy Service" / "Co-op Power")

All three IOUs reset residential Default / Energy Service **twice per year** on **February 1** (Feb 1 – Jul 31) and **August 1** (Aug 1 – Jan 31) via NHPUC-approved competitive wholesale RFPs (plus partial self-supply/proxy pricing; in October 2026 consolidated dockets **DE 26-017, DE 26-023, and DE 26-024**, parties submitted a settlement modifying self-supply proxy pricing and annual reconciliation frequencies starting Feb 1, 2027). NHEC sets **Co-op Power** via board-approved portfolio procurement, also typically updating on Feb 1 and Aug 1.

| Utility | Supply Program Name | Current Rate (Aug 1, 2026 – Jan 31, 2027) | Prior Rate (Feb 1 – Jul 31, 2026) | Upcoming Rate (Feb 1 – Jul 31, 2027) | Docket / Primary Source |
|---|---|---:|---:|---|---|
| **Eversource NH (PSNH)** | Energy Service (Default Service, Rate R) | **14.009 ¢/kWh** | 11.303 ¢/kWh | Proposed **~12.3 ¢/kWh** (~12.4% drop; exact 3-decimal approved rate `UNCONFIRMED` pending final NHPUC order) | NHPUC Docket No. **DE 26-017**; NHPUC Electric Rates summary |
| **Liberty Utilities (Granite State Electric)** | Energy Service (Default Service, Rate D) | **15.835 ¢/kWh** | `UNCONFIRMED` | `UNCONFIRMED` | NHPUC Docket No. **DE 26-023**, Order No. 28,231 (June 18, 2026); [Liberty Summary of Rates PDF, 7th Rev. p. 121](https://new-hampshire.libertyutilities.com/uploads/2026-09%20Summary%20of%20Rates%20for%20Electricity%20Delivery%20Service.pdf) |
| **Unitil Energy Systems (UES)** | Default Service — Non-G1 Fixed (Schedule D / Rate R) | **14.348 ¢/kWh** *(effective Aug 1, 2026, Non-G1 shifted exclusively to fixed-term 6-mo rate)* | `UNCONFIRMED` | `UNCONFIRMED` | NHPUC Docket No. **DE 26-024** |
| **New Hampshire Electric Cooperative (NHEC)** | Co-op Power Charge (Rate B residential) | **13.968 ¢/kWh** *(optional 50% renewable BR1: 15.221¢; 100% renewable BR2: 17.184¢; TOU/EV off-peak: 12.141¢ / on-peak: 15.903¢)* | ~11.1 ¢/kWh | `UNCONFIRMED` | [NHEC Schedule of Rates eff. Aug 1, 2026 (Approved June 24, 2026)](https://www.nhec.com/wp-content/uploads/2026/06/Schedule_of_Rates_202608.pdf) |

*(Note: All rates above are **energy supply only** — regional transmission is billed separately inside non-bypassable Delivery Service for all four utilities.)*

### Switching Rules

Governed by **N.H. Code Admin. R. Chapter En 2000** (*Competitive Electric Power Supplier and Aggregator Rules*, Document #14583, **effective May 15, 2026**, expires May 15, 2036 — verified directly at [gc.nh.gov En 2000](https://gc.nh.gov/rules/state_agencies/en2000.html)) and **Puc 2000** (NHPUC adjudicative enforcement/sanctions).

- **Terms of Service & Disclosure Summary (`En 2004.02(a), (f), (g)`):** CEPS must send written Terms of Service (plain language, ≥12-point font) plus the standardized **"Disclosure Summary Template Form" (dated 5/2026)** within **3 business days** of entering an agreement, via the customer's chosen communication method (email or U.S. mail; text allowed post-enrollment if offered).
- **Rescission ("Cooling-Off") Period (`En 2004.02(d)(13)` & `(i)`):** No contract is effective, and the CEPS **cannot submit an enrollment EDI to the utility**, until the applicable rescission window expires:
  - **5 business days** from the date the customer **electronically receives** the terms of service (standard enrollment);
  - **6 business days** from the **postmarked date** if terms are sent by **first-class U.S. mail** (standard enrollment);
  - **10 business days** from **electronic receipt** if a residential customer was enrolled via **in-person solicitation at the customer's residence** (door-to-door);
  - **11 business days** from the **postmarked date** if mailed by first-class mail after **in-person residential solicitation**.
  - Within **5 business days** after the rescission period lapses without cancellation, the CEPS must send a welcome letter confirming price, term, and customer service contact (`En 2004.10(b)`).
- **Switch Timing — On-Cycle vs. Off-Cycle (`En 2004.10(a)`, `En 2004.12`):**
  - Enrollments and drops take effect on the customer's **next scheduled regular meter read date**, provided the CEPS submits an accepted EDI transaction to the utility **no less than 2 business days prior** to that scheduled meter read date; otherwise the switch rolls to the following billing cycle.
  - Residential switching is **on-cycle**. Off-cycle meter readings under `En 2004.12` are specifically provided for non-payment by customers in the largest C&I class (≥3 business days' prior notice, tariff fee applies). Under **RSA 53-E:7, VIII** and **Puc 2204.05**, a CPA customer requesting an off-cycle transfer may be charged an off-cycle meter reading/billing fee if offered by the utility.
- **Right to Switch / Termination / Frequency Limits / Minimum Stay:**
  - Under **`En 2004.02(d)(7)`** and **`En 2004.03(k)`**, residential and small commercial customers have the right to terminate a CEPS contract **at any time without advance notice** by contracting with another CEPS, selecting utility default service, or contacting the CEPS by phone, email, U.S. mail, or online (subject only to disclosed ETFs on fixed contracts).
  - **Variable-rate contracts (`En 2004.03(j)`):** Cannot bind a residential or small commercial customer for **more than a one-month billing cycle**.
  - **Per-cycle switching limits & utility Default Service minimum-stay rules:** En 2000 imposes no explicit cap on annual switches (practical limit is one switch per monthly meter-read cycle). Utility-specific tariff clauses regarding minimum stay on returning to utility Default Service or minimum 1-billing-cycle stay with a CEPS were not directly inspected in full utility Terms & Conditions PDFs and are marked **`UNCONFIRMED`**.
- **Anti-Slamming & Account Blocks / Switch-Holds:** Verified customer authorization is mandatory under **`En 2004.08`** (written signature, email reply, secure online checkbox, or recorded telephone Third-Party Verification [TPV], retained ≥2 years). New Hampshire En 2000 rules do not establish a Texas-style utility "switch-hold" for unpaid balances or a formal customer-initiated utility account freeze; consumer protection against unauthorized switches relies on `En 2004.08` verification and NHDOE/NHPUC enforcement under `RSA 374-F:7, III` (fines, contract rescission, restitution, registration revocation).

### Cancellation Fees (ETFs) & Contract Protections

- **Variable-rate contracts — ETF BAN (`En 2004.03(j)`):** A variable-price contract **cannot impose any termination/cancellation fee** on a residential or small commercial customer (nor bind them longer than 1 billing cycle), with only two narrow exceptions: (1) recouping the cost of a device/equipment provided free as an enrollment incentive, or (2) a power purchase agreement for output from a specific generator.
- **Fixed-rate contracts — No statutory dollar cap:** ETFs are permitted on fixed-price contracts if clearly disclosed in the Terms of Service and Disclosure Summary (`En 2004.02(d)(8)`, `En 2004.03(g)(6)`). Neither RSA 374-F nor En 2000 caps the dollar amount of fixed-rate ETFs. However, if a CEPS transfers or sells customer accounts to another supplier, residential and small commercial customers **must be allowed to cancel with zero ETF** (`En 2004.13(a)(8) & (b)`).
- **Fixed-price total-cost transparency (`En 2004.03(g)(2)`):** If a fixed-price residential offer includes monthly or fixed charges beyond the ¢/kWh rate, the CEPS must disclose the resulting **average price per kWh at 500 kWh, 1,000 kWh, and 1,500 kWh/month**.
- **Auto-renewal & Variable-rate transition notices (`RSA 374-F:4-b, IV`; `En 2004.04`):**
  - **45 to 60 days prior** to the end of a fixed-price contract, the CEPS must send written notice of the end date and renewal options.
  - A CEPS **cannot automatically renew** a fixed-price contract without disclosing the new fixed price, new term, and opt-out deadline in that 45–60 day notice (`En 2004.04(b)`).
  - A CEPS **cannot roll an expiring fixed contract onto a variable rate** (or charge a variable rate under a non-month-to-month contract) without providing **45–60 days' prior written notice** (`RSA 374-F:4-b, IV`; `En 2004.04(c)`), including historical 12-month min/max prices, current variable rate, and a deadline ≥3 business days before meter read to switch away.
- **Ongoing variable-rate protections (`En 2004.03(b)–(f)`):**
  - **Public rate posting:** CEPS must publish the applicable variable ¢/kWh on a public website **at least 5 calendar days** before its effective date (`En 2004.03(c)`).
  - **Large price-spike notice:** **At least 30 days' prior written notice** is required before any variable-rate increase projected to be **≥25% per kWh** (`En 2004.03(d)`).
  - **Structural change notice:** **45–60 days' prior written notice** before changing variable-rate terms or pricing structure (`En 2004.03(f)`).
  - **12-month min/max history:** Variable offers must disclose the highest and lowest monthly prices paid by similarly situated NH customers over the prior 12 months, plus any price cap or floor (`En 2004.03(b)(6)–(8)`).

### Municipal / Community Power Aggregation (RSA 53-E)

- **Statutory & regulatory authority:** **RSA Chapter 53-E** (*Aggregation of Electric Customers by Municipalities and Counties*, originally 1996, extensively modernized in 2019 [ch. 316], 2021 [ch. 229], and 2022–2025 — [gc.nh.gov RSA 53-E](https://gc.nh.gov/rsa/html/III/53-E/53-E-mrg.htm)) and **N.H. Code Admin. R. Chapter Puc 2200** (eff. Oct 12, 2022 — [gc.nh.gov Puc 2200](https://gc.nh.gov/rules/state_agencies/puc2200.html)).
- **Opt-out structure & customer safeguards:**
  - Municipalities and counties may adopt **opt-out** alternative default supply programs after local legislative vote and NHPUC conformance review (deemed approved if not disapproved within 60 days; `RSA 53-E:7, I–II`).
  - Before enrolling customers on utility default service, the aggregator must mail written notice showing fixed rates/charges **at least 30 days in advance**, give customers **at least 30 days from mailing to opt out** (via postcard, website, or phone), and hold a public info meeting within 15 days (`RSA 53-E:7, III–V`).
  - Customers **already served by a competitive supplier are NOT auto-enrolled** unless they affirmatively opt in (`RSA 53-E:7, V`).
  - **Zero exit fees:** Participants may leave Community Power for utility default service or a competitive supplier on the next regular meter read **with no exit fee** (`RSA 53-E:7, VIII`; `Puc 2204.05`).
  - **EAP preservation:** Every aggregation plan must detail how **Electric Assistance Program** participants continue receiving their discount (`RSA 53-E:6, III(g)`).
- **Prevalence & Major Aggregators (2026):**
  - **Community Power Coalition of New Hampshire (CPCNH)** ([communitypowernh.gov](https://www.communitypowernh.gov)): Nonprofit joint powers agency (RSA 53-A) operating as an ISO-NE Load Serving Entity (`RSA 53-E:4, I`). As of mid-2026, CPCNH comprises **69 members** (**65 municipalities + 4 counties**) with **50 active launched programs** serving >125,000–190,000 customer accounts across Eversource, Unitil, Liberty, and NHEC territories.
  - **Private-broker / independent municipal aggregations:** Additional NH cities and towns (e.g., Concord, Keene, Nashua, Manchester, and others working with brokers such as Standard Power, Colonial Power Group, or Freedom Energy Logistics) operate RSA 53-E programs outside CPCNH (exact statewide count of non-CPCNH active programs `UNCONFIRMED` due to `energy.nh.gov` WAF).
- **CPCNH Rates vs. Utility Default Service (Aug 1, 2026 – Jan 31, 2027):**
  - Verified directly from [CPCNH August 2026 Rate Announcement](https://www.communitypowernh.gov/post/community-power-rates-august-2026) (approved June 26, 2026):
  - **Granite Basic** (default product, 25.2% renewable / NH RPS-compliant, includes ~0.668 ¢/kWh reserve-rebuilding adder): ranges from **14.7 to 15.3 ¢/kWh** by utility territory (including **14.949 ¢/kWh** in Eversource territory and **15.344 ¢/kWh** in Unitil territory; exact Aug 2026 Granite Basic decimals for Liberty and NHEC territories embedded in Infogram widget and marked `UNCONFIRMED`).
  - **Comparison to utility default rates:** For Aug 2026 – Jan 2027, CPCNH Granite Basic is **~7.5% lower than Liberty's 15.835 ¢/kWh** default rate (~$8/mo savings at 650 kWh) and **within ~7% (slightly above) Eversource (14.009¢), Unitil (14.348¢), and NHEC (13.968¢)** (up to ~$6/mo higher at 650 kWh). CPCNH notes that utility default rates were temporarily depressed relative to actual wholesale cost by regulatory proxy-pricing formulas and ~$50M in prior-period utility under-collections.
  - **Optional cleaner tiers:** Granite Plus (33% renewable), Clean 50 (50%), and Clean 100 (100%).

### Official Switcher Savings / Overcharge Reports

- **No recurring statewide official "overcharge" report:** Unlike Massachusetts (MA AG annual reports) or Maine (OPA/Synapse reports), neither the **NH Office of the Consumer Advocate (`oca.nh.gov`)** nor the **NH Department of Energy** publishes a recurring annual statewide dollar tally comparing total residential CEPS payments against utility Default Service. Exact statewide net savings or losses for NH residential switchers are therefore **`UNCONFIRMED`**.
- **Official regulatory commentary:** NH OCA and NHDOE consumer guidance warn that while fixed-rate competitive offers or Community Power can beat utility default service during high-rate periods, customers on expiring fixed contracts or variable CEPS rates frequently pay more than utility default service or Community Power. In 2026 dockets **DE 26-017 / DE 26-023 / DE 26-024**, parties also highlighted that utility default-service reconciliation lags and proxy pricing distorted point-in-time price comparisons between utility default service and competitive/Community Power rates.

---

## 3. Utilities & Bill-Lowering Options (Non-Choice Areas, NHEC Co-op & Utility Optional Rates)

- **Non-choice municipal utilities (5 total, RSA 38):** Ashland Electric Department, Littleton Electric Light & Water Department, New Hampton Village Precinct, Wolfeboro Municipal Electric Department, and Woodsville Water & Light Department. Together they serve <2% of NH retail accounts; individual municipal tariff schedules and optional rate plans were not retrieved (`UNCONFIRMED`).
- **Electric cooperative (1 total — FULL CHOICE):** **New Hampshire Electric Cooperative (NHEC)** (~88,000 members) offers both retail supplier choice and rich utility optional rates (all verified in [NHEC Schedule of Rates eff. Aug 1, 2026](https://www.nhec.com/wp-content/uploads/2026/06/Schedule_of_Rates_202608.pdf)):
  - **Time-of-Day (`TDF` / `TDN`):** $29.00/mo Member Service Charge; Off-Peak all-in **$0.18064/kWh** (Distribution $0.05868, Regional Access -$0.00723, SBC $0.00778, Co-op Power $0.12141) vs. On-Peak **$0.29736/kWh** (Distribution $0.05868, Regional Access $0.07187, SBC $0.00778, Co-op Power $0.15903).
  - **EV Second Meter (`EVF` / `EVN`):** Dedicated meter charge **$3.41/mo**; same TOU energy/delivery rates (**$0.18064/kWh off-peak** vs. **$0.29736/kWh on-peak**).
  - **Voluntary Renewable (`BR1` / `BR2`):** 50% renewable (+1.253¢/kWh over standard Co-op Power) and 100% renewable (+3.216¢/kWh).
- **IOU Optional Bill-Lowering Rate Plans & Programs:**
  - **Eversource NH:** Optional Residential Time-of-Day (**Rate R-OTOD / R-OTOD-2**, on-peak weekdays 1:00 PM – 7:00 PM; off-peak all other hours, weekends, and holidays; exact Aug 2026 R-OTOD-2 ¢/kWh rates `UNCONFIRMED` without direct tariff PDF); **Budget Billing** ([eversource.com/residential/account-billing/manage-bill/budget-billing](https://www.eversource.com/residential/account-billing/manage-bill/budget-billing)).
  - **Liberty Utilities (Granite State Electric):** Verified directly in [Liberty Summary of Rates PDF eff. Aug 1, 2026](https://new-hampshire.libertyutilities.com/uploads/2026-09%20Summary%20of%20Rates%20for%20Electricity%20Delivery%20Service.pdf):
    - **Rate D-10 (Domestic Optional Peak Load / TOU):** $14.74/mo Customer Charge; **Off-Peak Delivery $0.04288/kWh** (total **$0.20123/kWh** with default supply) vs. **On-Peak Delivery $0.18156/kWh** (total **$0.33991/kWh** with default supply) — a 13.868¢/kWh delivery spread!
    - **Off-Peak Water Heating (Rate D subsets):** 16-Hour Control ($0.12001/kWh delivery) and 6-Hour Control ($0.12107/kWh delivery).
    - **Farm Rate (Rate D subset):** $0.12534/kWh delivery.
    - **Budget Billing** available.
  - **Unitil Energy Systems (UES):** Optional **Whole-House Time-of-Use (Schedule TOU-D)** (weekday peak 3:00 PM – 8:00 PM) and dedicated-meter **EV Time-of-Use** plan (reported $5.26/mo second-meter charge; exact Aug 2026 TOU-D/EV ¢/kWh rates `UNCONFIRMED` without direct tariff PDF); **Budget Billing** available.
  - **NHSaves Energy Efficiency (`https://nhsaves.com`):** Statewide rebates, home energy audits, weatherization, and heat-pump/appliance incentives jointly funded by Eversource, Liberty, Unitil, and NHEC through the System Benefits Charge (`RSA 374-F:3, VI-a`).
  - **Community Solar:** Low-Moderate Income (LMI) Community Solar and Group Net Metering (`RSA 362-F:10, X` and `RSA 362-A:9`; see Section 5).

---

## 4. Residential Delivery & Total Bill Structure, EIA Benchmarks, and Data Sources

### Critical Bill-Structure Rules for New Hampshire

1. **Transmission is billed in DELIVERY (NOT Supply):** Across **all** New Hampshire utilities (Eversource, Liberty, Unitil, and NHEC), regional ISO-NE transmission costs are recovered as a **non-bypassable per-kWh Delivery charge** (Transmission Charge for Eversource/Liberty; External Delivery Charge [EDC] for Unitil; Regional Access Charge for NHEC). Confirmed directly in **`En 2004.02(d)(4)`** (*"the CEPS's price does not include, and the customer will be billed by the distribution company for, charges related to the delivery of electricity, including... transmission and distribution, the system benefits charge, stranded cost recovery charge, and taxes"*), Liberty's tariff PDF, and NHEC's tariff PDF.
2. **State & Local Taxes = 0%:**
   - New Hampshire has **no general state sales tax (0%)** and **no local sales tax (0%)**.
   - The former **New Hampshire Electricity Consumption Tax (`RSA Chapter 83-E`) was REPEALED in its entirety effective January 1, 2019** (2017, ch. 156:224 — verified directly at [gc.nh.gov RSA 83-E](https://gc.nh.gov/rsa/html/V/83-E/83-E-mrg.htm)).
3. **System Benefits Charge (SBC):** Statutory non-bypassable delivery charge (`RSA 374-F:3, VI-a` & `RSA 374-F:4, VIII(c)`) funding statewide Energy Efficiency (adjusted annually Jan 1 by 3-year CPI-W average) plus **1.5 mills/kWh ($0.00150/kWh)** for the Electric Assistance Program (EAP). Confirmed at **$0.00778/kWh** (0.778¢/kWh) effective Aug 1, 2026 in both Liberty and NHEC tariff PDFs.
4. **No tiered volumetric blocks or seasonal delivery blocks** on standard residential flat schedules (Rate R / Rate D / Schedule D / Rate B): all kWh are billed at flat per-kWh delivery rates plus a fixed monthly customer charge.

### Residential Delivery & Total Bill Schedules (3 Largest IOUs + NHEC)

#### A. Liberty Utilities (Granite State Electric) — **Rate D (Domestic)** *(100% primary PDF confirmed)*
- **Tariff / Source:** `NHPUC No. 23 – Electricity Delivery`, Seventh Revised Page 121 (*Summary of Rates*, Issued July 7, 2026, **Effective August 1, 2026**, authorized by NHPUC Order No. 28,231 in Docket DE 26-023) — [Direct PDF](https://new-hampshire.libertyutilities.com/uploads/2026-09%20Summary%20of%20Rates%20for%20Electricity%20Delivery%20Service.pdf).
- **Fixed Monthly Customer Charge:** **$14.74 / month**
- **Volumetric Delivery Charges (all kWh):**
  - Distribution Charge: **$0.06611 / kWh**
  - Electric Reconciliation Adjustment Mechanism (ERAM): **$0.00316 / kWh**
  - Transmission Charge *(in Delivery)*: **$0.05548 / kWh**
  - Stranded Cost Charge: **-$0.00722 / kWh** *(credit)*
  - Storm Recovery Adjustment Factor (SRAF): **$0.00374 / kWh**
  - System Benefits Charge (SBC): **$0.00778 / kWh**
  - **Total Volumetric Delivery:** **$0.12905 / kWh**
- **Default Energy Service (Supply, Aug 1, 2026 – Jan 31, 2027):** **$0.15835 / kWh**
- **Total All-In Volumetric Rate (Default Service):** **$0.28740 / kWh** (+ $14.74/mo; at 640 kWh/mo ≈ **$198.68/mo**, or 31.04¢/kWh effective). *(Note: Liberty filed a base distribution rate case in Oct 2026, Docket No. DE 26-045, pending review.)*

#### B. New Hampshire Electric Cooperative (NHEC) — **Rate Code B (Residential Basic Single Phase ≤400A)** *(100% primary PDF confirmed)*
- **Tariff / Source:** *Schedule of Rates*, Approved June 24, 2026, **Effective August 1, 2026** — [Direct PDF](https://www.nhec.com/wp-content/uploads/2026/06/Schedule_of_Rates_202608.pdf).
- **Fixed Monthly Member Service Charge:** **$29.00 / month**
- **Volumetric Delivery Charges (all kWh):**
  - Distribution Delivery Charge: **$0.05868 / kWh**
  - Regional Access Charge *(Transmission, in Delivery)*: **$0.04099 / kWh**
  - System Benefits Charge (SBC): **$0.00778 / kWh**
  - **Total Volumetric Delivery:** **$0.10745 / kWh**
- **Co-op Power Charge (Default Supply, eff. Aug 1, 2026):** **$0.13968 / kWh**
- **Total All-In Volumetric Rate:** **$0.24713 / kWh** (+ $29.00/mo; NHEC PDF cites typical 500 kWh bill = **$152.57/mo**; at 640 kWh/mo = **$187.16/mo**, or 29.24¢/kWh effective).

#### C. Eversource NH (Public Service Company of New Hampshire) — **Rate R (Residential Delivery Service)** *(via NHPUC summary; direct tariff PDF blocked by WAF)*
- **Tariff / Source:** `NHPUC No. 10 – Electricity Delivery`; rate figures cited from NHPUC Electric Rates summary (`https://www.puc.nh.gov/energy-rates/electric-rates`, blocked HTTP 403 to direct automated fetch). Exact effective date of each delivery rider and itemized breakdown of the "Other Delivery/Regulatory" line item (e.g., PPAM, RRA, SRAF) are **`UNCONFIRMED`** directly from the tariff PDF.
- **Fixed Monthly Customer Charge:** **$19.81 / month**
- **Volumetric Delivery Charges (all kWh, per NHPUC summary):**
  - Distribution Charge: **$0.06727 / kWh**
  - Transmission Charge *(in Delivery)*: **$0.04265 / kWh**
  - Stranded Cost Recovery Charge (SCRC): **-$0.00148 / kWh** *(credit)*
  - System Benefits Charge (SBC): **$0.00618 / kWh** *(note: differs from Liberty/NHEC Aug 2026 $0.00778/kWh; direct Eversource tariff sheet verification recommended)*
  - Other Delivery / Regulatory Charges: **$0.00291 / kWh**
  - **Total Volumetric Delivery:** **~$0.11753 / kWh**
- **Default Energy Service (Supply, Aug 1, 2026 – Jan 31, 2027):** **$0.14009 / kWh**
- **Total All-In Volumetric Rate (Default Service):** **~$0.25762 / kWh** (+ $19.81/mo; at 640 kWh/mo ≈ **$184.69/mo**, or 28.86¢/kWh effective).

#### D. Unitil Energy Systems (UES) — **Schedule D / Rate R (Domestic/Residential Delivery Service)** *(partial — individual delivery sub-riders `UNCONFIRMED`)*
- **Tariff / Source:** `NHPUC No. 3 – Electricity Delivery` (Dockets DE 25-025 [base rate case, updated class naming from Domestic to Residential], DE 26-024 [Default Service], DE 26-033 [External Delivery Charge eff. Aug 1, 2026]). Direct `NHPUC No. 3` Summary of Delivery Service Rates PDF was not retrievable (behind `puc.nh.gov` WAF).
- **Fixed Monthly Customer Charge:** **$16.22 / month**
- **Volumetric Delivery Charges (all kWh):** Reported combined variable delivery **~$0.1215 / kWh** (includes Base Distribution, **External Delivery Charge [EDC — split into transmission-only and non-transmission components]**, Stranded Cost Charge, Storm Recovery Adjustment Factor, and System Benefits Charge). Individual per-kWh sub-component rates are **`UNCONFIRMED`** in a primary tariff PDF.
- **Default Energy Service (Supply, Aug 1, 2026 – Jan 31, 2027):** **$0.14348 / kWh**
- **Total All-In Volumetric Rate (Default Service):** **~$0.2650 / kWh** (+ $16.22/mo; at 640 kWh/mo ≈ **$185.82/mo**, or 29.03¢/kWh effective).

### EIA Benchmarks for New Hampshire (Residential)

Directly verified via **EIA API v2** (`https://api.eia.gov/v2/electricity/retail-sales/data/`, queried 2026-12-24) and **EIA Form 861 Table 5.a PDF** ([table_5a.pdf](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf)):

| Period | EIA Source | Avg. Residential Price | Avg. Monthly Usage | Avg. Monthly Bill | Avg. Residential Customers |
|---|---|---:|---:|---:|---:|
| **2026 YTD (Jan–Oct 2026)** | EIA API v2 / Electric Power Monthly Table 5.6.B | **27.28 ¢/kWh** *(Oct 2026: 29.24¢)* | **640 kWh/mo** (639.5) | **$174.49** | 663,467 |
| **2025 YTD (Jan–Oct 2025)** | EIA API v2 / Electric Power Monthly Table 5.6.B | **24.06 ¢/kWh** | **635 kWh/mo** (634.8) | **$152.75** | 657,576 |
| **2025 Full Year** | EIA API v2 (Annual) | **24.53 ¢/kWh** | **640 kWh/mo** (639.9) | **$156.94** | 658,104 |
| **2024 Full Year** | EIA Table 5.a (Form EIA-861) | **23.40 ¢/kWh** | **619 kWh/mo** | **$144.87** | 652,608 |
| *U.S. Average (2024)* | *EIA Table 5.a (Form EIA-861)* | *16.48 ¢/kWh* | *863 kWh/mo* | *$142.26* | *143,144,185* |

### Free Machine-Readable Data Sources to Keep Rates Current

- **EIA API v2 (FREE, reliable):** `https://api.eia.gov/v2/electricity/retail-sales/data/` (`facets[stateid][]=NH&facets[sectorid][]=RES`) — returns live monthly/annual prices, sales, revenue, and customer counts in clean JSON (tested live 2026-12-24).
- **Liberty Utilities & NHEC Tariff PDFs (FREE, direct HTTP 200):**
  - Liberty: `https://new-hampshire.libertyutilities.com/uploads/` (Summary of Rates PDFs, updated each Feb/Jun/Aug).
  - NHEC: `https://www.nhec.com/wp-content/uploads/` (`Schedule_of_Rates_YYYYMM.pdf`).
- **CPCNH Community Power Rates (FREE, HTTP 200, `robots.txt` allows crawling):** `https://www.communitypowernh.gov/customers/residential-rates` (though detailed territory rate tables are rendered via Infogram embeds rather than raw CSV/JSON).
- **NHDOE Shopping Portal & NHPUC Dockets (BLOCKED):** `energy.nh.gov/engyapps/ceps/shop.aspx` and `puc.nh.gov` are behind Akamai EdgeSuite WAF (**HTTP 403** to automated requests) and provide no CSV/JSON/XML export.
- **OpenEI URDB (`https://api.openei.org/utility_rates`) — NOT RELIABLE FOR NH:** Tested live on 2026-12-24 for ZIPs `03101` (Eversource), `03301` (Unitil), `03079` (Liberty), and `03264` (NHEC). Records are severely outdated: Eversource standard residential entries ended Jan 31, 2026, Unitil Schedule D dates to 2015, Liberty Rate D to 2014, and NHEC to 2013.

---

## 5. Discounts and Bill Assistance Programs

### 1. New Hampshire Electric Assistance Program (EAP)
- **Authority & funding:** **RSA 374-F:4, VIII(c)** (funded via 1.5 mills/kWh [$0.00150/kWh] in the System Benefits Charge; administrative authority transferred from NHPUC to NHDOE effective July 1, 2025 under 2025, ch. 133:3) and **NHPUC Order No. 26,870** (Docket No. DE 22-043, August 9, 2023, approving the current 5-tier discount percentages effective Oct 1, 2023).
- **Who qualifies:** Residential electric customers (homeowners, renters, and subsidized renters) of **Eversource, Liberty Utilities, Unitil, or NHEC** (municipal utility customers are not eligible) with gross household income at or below **60% of New Hampshire State Median Income (SMI)** (updated May 28, 2026 for **PY 2026–2027**, verified across Eversource, CAPHR, and CAPBM):
  - 1 person: **$48,713/yr** ($4,059/mo) | 2 persons: **$63,702/yr** ($5,309/mo) | 3 persons: **$78,691/yr** ($6,558/mo) | 4 persons: **$93,680/yr** ($7,807/mo) | 5 persons: **$108,668/yr** ($9,056/mo) | 6 persons: **$123,657/yr** ($10,305/mo) | 7 persons: **$126,468/yr** | 8 persons: **$129,278/yr** | 9 persons: **$132,088/yr** | 10 persons: **$134,899/yr**.
  - Annual recertification required; households using >1,000 kWh/mo or >9,000 kWh/yr are referred to low-income weatherization (Order No. 26,870, Rec. 2).
- **How much it saves:** Monthly percentage bill discount ranging from **5% to 86%**, applied to the **first 750 kWh/month** (usage above 750 kWh/mo is billed at full rate):
  - **Tier 6:** **86% discount** (≤75% FPG)
  - **Tier 5:** **54% discount** (76%–100% FPG)
  - **Tier 4:** **36% discount** (101%–125% FPG)
  - **Tier 3:** **19% discount** (126%–150% FPG)
  - **Tier 2:** **5% discount** (>150% FPG up to 60% SMI / program cap)
  - *(Discount percentages verified directly in NHPUC Order No. 26,870, p. 3; current PY 2026–2027 exact dollar breakpoints between Tiers 2–6 `UNCONFIRMED` in DOE manual due to `energy.nh.gov` WAF.)*
- **Combinable with competitive supplier / Community Power:** **YES.** Applies to **both delivery and supply** when taking competitive supply (`NHPUC DE 18-057`; `En 2004.09(f)(4)`; Eversource EAP page) and when enrolled in an RSA 53-E Community Power aggregation (`RSA 53-E:6, III(g)`).
- **How to apply:** Apply year-round through the regional **Community Action Agency (CAA)** serving your county (single appointment can cover both EAP and Fuel Assistance):
  - Belknap & Merrimack: **CAPBM** (`https://capbm.org/Electric-Assistance-Program`, 603-223-0043 / 800-856-5525)
  - Hillsborough & Rockingham: **CAPHR / Southern NH Services** (`https://www.caphr.org/services/electric-energy-assistance`, 800-322-1073)
  - Cheshire & Sullivan: **Southwestern Community Services** (`https://www.scshelps.org`, 800-529-0005)
  - Strafford: **CAP of Strafford County** (`https://straffordcap.org/fuel-and-electric-assistance-program/`, 603-435-2500)
  - Coos, Carroll & Grafton: **Tri-County CAP** (`https://www.tccap.org`, 603-752-3248 / 603-323-7400 / 603-968-3560)

### 2. Fuel Assistance Program (FAP / Federal LIHEAP)
- **Who qualifies:** NH homeowners and renters (including unsubsidized heat-included renters; subsidized heat-included renters are ineligible for FAP but may qualify for EAP) with gross income ≤ **60% NH SMI** (same PY 2026–2027 income table as EAP). Priority pre-applications open July 1 for elderly, disabled, and families with children under 6; general applications open September 1; **PY 2026–2027 deadline: April 30, 2027** (verified at [CAPHR Fuel Assistance](https://www.caphr.org/services/fuel-assistance)).
- **How much it saves:** Non-repayable winter heating grants of **$188 to $2,500** per heating season (covers electric/natural gas bills from November 1 or deliverable fuel deliveries Oct 1 – Apr 30).
- **Combinable with competitive supplier:** **YES** (grant is credited to utility/fuel account regardless of electricity supplier).
- **How to apply:** Through the 5 regional CAAs listed above.

### 3. Arrearage Forgiveness — Eversource "New Start" Program (AMP)
- **Who qualifies:** Income-eligible Eversource NH residential customers with past-due balances (referenced in NHPUC Order No. 26,870, Rec. 5, and `https://www.eversource.com/residential/account-billing/payment-assistance/new-start`). Exact minimum past-due balance and income cutoffs are **`UNCONFIRMED`** (JS-rendered town-gated page). Whether Liberty, Unitil, or NHEC have launched statewide AMPs following DE 22-043 Recommendation 5 is **`UNCONFIRMED`**.
- **How much it saves:** Sets a manageable monthly payment plan; each on-time monthly payment forgives a portion of past-due arrears, enabling elimination of historical arrears in as little as **12 months**.
- **Combinable with competitive supplier:** `UNCONFIRMED`.
- **How to apply:** Eversource Customer Service / `https://www.eversource.com/residential/account-billing/payment-assistance/new-start`.

### 4. Neighbor Helping Neighbor Fund (Emergency Crisis Aid)
- **Who qualifies:** NH residents facing utility disconnection or heating emergency who do not qualify for LIHEAP/FAP or have exhausted federal aid ([nhnfund.org](https://www.nhnfund.org/)).
- **How much it saves:** One-time emergency charitable grant paid toward utility/heating bills (exact current dollar maximum per household `UNCONFIRMED`).
- **Combinable with competitive supplier:** **YES** (administered via utility/CAA billing credit).
- **How to apply:** Local Community Action Agency (see CAA list above) or utility customer care (Eversource, Liberty, Unitil, NHEC).

### 5. Medical Emergency & Winter Disconnection Protections (Shutoff Rules — Not a Bill Discount)
- **Authority:** **N.H. Code Admin. R. En 1204 & En 1205** (Doc. #13986, eff. May 30, 2024 — verified directly at [gc.nh.gov En 1200](https://gc.nh.gov/rules/state_agencies/en1200.html)). Applies to regulated IOUs (Eversource, Liberty, Unitil); deregulated co-ops (NHEC) are exempt from En 1204/1205 under `En 1201.01` and set member-regulated policies.
- **Winter Period (`En 1202.20`, `En 1204.03–1204.05`):** **November 15 through March 31**. A utility cannot send a primary-residence disconnection notice unless arrearages exceed **$225** (electric non-heating) or **$450** (electric heating). Utilities must give an adult in-person or telephone notice 2–8 business days before shutoff or obtain NHDOE approval; NHDOE **must deny shutoff** if the customer demonstrates financial hardship and good-faith payment effort.
- **Medical Emergency (`En 1205.01–1205.03`):** Certification by a licensed physician, APRN, PA, or mental health practitioner (valid 90 days to 1 year, unlimited renewals; oral customer notice protects for 15 calendar days pending written certification) paired with a flexible payment arrangement (`En 1203.07(b)`) prohibits disconnection.
- **Combinable with competitive supplier:** **YES** (delivery utility controls physical disconnection; CEPS cannot physically disconnect service, only drop a customer back to utility default service with ≥10 business days' notice under `En 2004.18`).

### 6. Senior, Disability & Military/Veteran Discounts
- **Senior:** No statewide senior electricity discount exists. **Eversource NH** maintains a grandfathered **10% legacy Elderly Customer Discount** on delivery charges that is **closed to new applicants**. Seniors (65+) receive priority FAP pre-application access (July 1) and are specifically reviewed in NHDOE winter/medical shutoff protections (`En 1204.05(c)(3)`).
- **Disability:** No standalone rate discount; persons with disabilities qualify for priority FAP pre-application (July 1) and Medical Emergency shutoff protections (`En 1205`).
- **Military / Veteran:** No statewide statutory electric utility discount confirmed (`UNCONFIRMED` whether any individual municipal utility offers one).

### 7. Budget / Levelized Billing & Weatherization / NHSaves
- **Budget Billing:** Offered by Eversource, Liberty, Unitil, and NHEC to average annual electric bills into 12 equalized monthly payments (no total-cost discount; periodic true-up). Combinable with competitive suppliers using utility consolidated billing (noted in `En 2004.02(d)(14)`).
- **Weatherization Assistance Program (WAP) & NHSaves Home Energy Assistance:** Under **RSA 374-F:3, VI-a(c)**, at least **20%** of SBC energy efficiency funds must be spent on low-income energy efficiency programs, delivering no-cost weatherization, insulation, and efficient appliances via CAAs and NHSaves (`https://nhsaves.com`) to households up to 60% SMI (combinable with any electricity supplier).

### 8. Community Power Low-Income Provisions & LMI Community Solar
- **Community Power (`RSA 53-E:6, III(g)`):** All municipal/county aggregation plans must preserve EAP discounts for enrolled low-income residents.
- **Low-Moderate Income (LMI) Community Solar (`RSA 362-F:10, X` & `RSA 362-F:2, X-a`):**
  - Verified directly at [gc.nh.gov RSA 362-F:10](https://gc.nh.gov/rsa/html/XXXIV/362-F/362-F-10.htm) and [RSA 362-F:2](https://gc.nh.gov/rsa/html/XXXIV/362-F/362-F-2.htm): NHDOE must allocate **at least 15% of the Renewable Energy Fund annually** to programs benefiting LMI residential customers, including grants/financing for **LMI community solar projects** (arrays benefiting ≥5 residential customers where a majority are **≤300% FPG**, or public/qualifying housing projects where a majority of residents are **≤80% HUD AMI**).
  - Qualifying LMI group net metering projects also receive a state net-export bill credit adder (reported at 2.5¢/kWh; exact current subscriber bill-credit discount % varies by project and is **`UNCONFIRMED`**). Combinable with utility delivery billing; RSA 53-E:6, III(f) requires Community Power plans to specify how group net metering is compensated/accounted for. Apply/inquire via local housing authorities, Resident-Owned Communities (ROCs), or NHDOE Renewable Energy Fund LMI announcements (`https://www.energy.nh.gov`).

---

## Sources

1. **NH General Court — RSA Chapter 374-F (Electric Utility Restructuring):** https://gc.nh.gov/rsa/html/XXXIV/374-F/374-F-mrg.htm
2. **NH General Court — RSA Chapter 53-E (Aggregation of Electric Customers by Municipalities and Counties):** https://gc.nh.gov/rsa/html/III/53-E/53-E-mrg.htm
3. **NH General Court — RSA Chapter 83-E (Electricity Consumption Tax — Repealed eff. Jan. 1, 2019):** https://gc.nh.gov/rsa/html/V/83-E/83-E-mrg.htm
4. **NH General Court — RSA 362-F:2 & RSA 362-F:10 (Renewable Energy Fund / LMI Community Solar):** https://gc.nh.gov/rsa/html/XXXIV/362-F/362-F-2.htm and https://gc.nh.gov/rsa/html/XXXIV/362-F/362-F-10.htm
5. **NH Office of Legislative Services — N.H. Code Admin. R. Chapter En 2000 (CEPS & Aggregator Rules, Doc. #14583, eff. May 15, 2026):** https://gc.nh.gov/rules/state_agencies/en2000.html
6. **NH Office of Legislative Services — N.H. Code Admin. R. Chapter Puc 2200 (Municipal & County Aggregation Rules, Doc. #13457, eff. Oct. 12, 2022):** https://gc.nh.gov/rules/state_agencies/puc2200.html
7. **NH Office of Legislative Services — N.H. Code Admin. R. Chapter En 1200 (Uniform Administration of Utility Customer Relations, Doc. #13986, eff. May 30, 2024):** https://gc.nh.gov/rules/state_agencies/en1200.html
8. **NH Department of Energy — Shop for Electricity Portal:** https://www.energy.nh.gov/engyapps/ceps/shop.aspx (HTTP 403 Akamai WAF tested 2026-12-24)
9. **NH Public Utilities Commission — Electric Rates & Virtual File Room (Dockets DE 26-017, DE 26-023, DE 26-024, DE 26-033, DE 26-045, DE 25-025):** https://www.puc.nh.gov/energy-rates/electric-rates and https://www.puc.nh.gov/virtualfileroom/Docket.aspx?DocketNumber=DE%2026-017 (HTTP 403 Akamai WAF tested 2026-12-24)
10. **NHPUC Order No. 26,870 (Docket No. DE 22-043, Aug. 9, 2023 — Statewide Low-Income EAP Tier Discounts 5%–86% & 750 kWh Cap):** https://new-hampshire.libertyutilities.com/uploads/22-043_2023-08-09_nhpuc_order-26870.pdf
11. **Liberty Utilities (Granite State Electric) — NHPUC No. 23, Seventh Revised Page 121, Summary of Rates Effective August 1, 2026:** https://new-hampshire.libertyutilities.com/uploads/2026-09%20Summary%20of%20Rates%20for%20Electricity%20Delivery%20Service.pdf
12. **New Hampshire Electric Cooperative (NHEC) — Schedule of Rates Effective August 1, 2026 (Approved June 24, 2026):** https://www.nhec.com/wp-content/uploads/2026/06/Schedule_of_Rates_202608.pdf
13. **Community Power Coalition of New Hampshire (CPCNH) — August 2026 Community Power Rates & Residential Rates Portal:** https://www.communitypowernh.gov/post/community-power-rates-august-2026, https://www.communitypowernh.gov/customers/residential-rates, and https://www.communitypowernh.gov/robots.txt
14. **Eversource NH — Electric Assistance Program (PY 2026–2027 60% SMI Guidelines & Supplier Compatibility), EAP Brochure, New Start & Budget Billing:** https://www.eversource.com/residential/account-billing/payment-assistance/electric-assistance, https://www.eversource.com/docs/default-source/nh---pdfs/eap-brochure.pdf, https://www.eversource.com/residential/account-billing/payment-assistance/new-start, https://www.eversource.com/residential/account-billing/manage-bill/budget-billing
15. **Community Action Partnership Hillsborough & Rockingham Counties (CAPHR) — EAP & PY 2026–2027 Fuel Assistance (LIHEAP):** https://www.caphr.org/services/electric-energy-assistance and https://www.caphr.org/services/fuel-assistance
16. **Community Action Program Belknap-Merrimack Counties (CAPBM) — Electric Assistance Program:** https://capbm.org/Electric-Assistance-Program
17. **Neighbor Helping Neighbor Fund:** https://www.nhnfund.org/
18. **U.S. Energy Information Administration (EIA) — API v2 Retail Sales (`electricity/retail-sales`, 2023–Oct 2026) & 2024 Average Monthly Bill Table 5.a (Form EIA-861):** https://api.eia.gov/v2/electricity/retail-sales/data/ and https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5a.pdf
19. **OpenEI Utility Rate Database (URDB) API:** https://api.openei.org/utility_rates (tested live 2026-12-24 for NH ZIPs 03101, 03301, 03079, 03264)

---

## UNCONFIRMED

- **`energy.nh.gov/robots.txt` and `puc.nh.gov/robots.txt` exact directives:** Both domains returned HTTP 403 Forbidden (Akamai EdgeSuite WAF) to direct automated HTTP requests on 2026-12-24.
- **Upcoming Feb 1 – Jul 31, 2027 Default Service rates:** Exact 3-decimal NHPUC-approved Feb 2027 default rates for Eversource (proposed ~12.3¢/kWh), Liberty, Unitil, NHEC, and CPCNH Granite Basic were not yet finalized/retrievable in accessible primary tariff PDFs as of 2026-12-24.
- **Prior Feb 1 – Jul 31, 2026 Default Service rates for Liberty and Unitil:** Not directly verified in primary PDFs (Liberty's Feb 2026 PDF was superseded by the Aug 2026 PDF inspected; Unitil PDF behind WAF).
- **Eversource NHPUC No. 10 (Rate R) direct tariff PDF & itemized "Other Delivery" riders / R-OTOD-2 rates:** Figures ($19.81 customer charge, 6.727¢ distribution, 4.265¢ transmission, -0.148¢ SCRC, 0.618¢ SBC, 0.291¢ other) came from search indexing of `puc.nh.gov/energy-rates/electric-rates`, which is behind Akamai WAF (HTTP 403); direct Eversource NH tariff PDF and exact SBC/rider reconciliation effective date could not be directly inspected.
- **Unitil NHPUC No. 3 (Schedule D / Rate R & TOU-D / EV TOU) line-item delivery rates:** Combined variable delivery (~12.15¢/kWh) and $16.22/mo customer charge were indexed from PUC/secondary summaries, but individual per-kWh sub-components (base distribution, EDC transmission vs. non-transmission, SCC, SRAF, SBC) and TOU/EV tariff rates could not be directly verified in a primary Unitil PDF (behind `puc.nh.gov` WAF / Unitil website 404).
- **Utility tariff minimum-stay rules on returning to Default Service / minimum 1-billing-cycle stay with a CEPS:** Not explicitly codified in En 2000 (which only caps variable contracts at 1 billing cycle); individual IOU Terms & Conditions tariff pages were not directly retrieved.
- **Exact statewide count of non-CPCNH Community Power Aggregations & exact Aug 2026 CPCNH Granite Basic decimals for Liberty and NHEC territories:** Non-CPCNH municipal registry on `energy.nh.gov` is behind WAF; CPCNH's per-utility full table is embedded in an Infogram widget (narrative confirmed 14.7–15.3¢/kWh range, ~7.5% below Liberty, within 7% of Eversource/Unitil/NHEC).
- **Official statewide switcher overpayment/savings dollar total:** Neither NH OCA nor NHDOE publishes an annual statewide competitive-supplier vs. default-service dollar comparison report.
- **5 municipal utilities' residential rates & optional plans:** Ashland, Littleton, New Hampton, Wolfeboro, and Woodsville tariffs were not retrieved.
- **Exact PY 2026–2027 EAP per-tier dollar/FPG tables, Eversource New Start exact eligibility/supplier compatibility, whether Liberty/Unitil/NHEC have statewide AMPs, Neighbor Helping Neighbor current max grant cap, and LMI Community Solar subscriber bill-credit % savings:** Not directly verifiable in accessible primary documents (`energy.nh.gov` WAF, town-gated Eversource JS page, and project-specific community solar terms).
