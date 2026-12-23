# Decisions made without asking (to review)

1. **Plain Node, no npm dependencies.** Node's built-in `fetch` and `node:test`, plus `pdftotext` (poppler). Nothing to pin besides the actions. CI installs poppler from Ubuntu's archive with `apt-get`, which can't be pinned like npm packages (lab rule 14). Accepted for the weekly data job only; CI itself doesn't need it.
2. **English plans only.** The 933 Spanish rows are the same plans with Spanish EFLs.
3. **The check is the definition of "parsed".** A plan is priced only if its terms reproduce all three averages its EFL states. The tolerance is half the last digit shown plus 0.011¢, or the same after the 0.1667% PUC assessment some providers include. The parser tries a bounded set of other readings (credit subsets, base-charge choices, shared delivery charges, a credit's "or more" reading) and records which one matched. Plans that match only with delivery charges fitted to the averages (12) are kept but marked "weaker check".
4. **One set of delivery charges per area for pricing.** Every plan is priced with the PUCT's current monthly-report charges (Lubbock: the newest EFLs), not each EFL's own, so a stale EFL doesn't look cheaper. The plan's own EFL charges are kept in `eflTdu` and used only for the check.
5. **Octopus autopay discount.** Octopus's JSON doesn't include the $5 autopay discount its averages do. When the JSON alone doesn't match, a $5 autopay credit is added if that makes it match, and it's noted. (Seen on one rendered page in headless Chrome.)
6. **Conditional credits (autopay, paperless)** are priced in, because the EFL's averages include them, and flagged "Needs autopay for $5 credit".
7. **Time-of-use and free-hours plans** are priced at the share of use the EFL assumes (35% nights for Chariot, 33% day hours for Just Energy), and flagged. Real shares need interval data (Smart Meter Texas), not done yet.
8. **One-time fees the EFL spreads into its averages** (the $49.99 GoodBundle fee) are spread over 12 months the same way, so a year's cost includes the fee once.
9. **Short terms.** Plans under 12 months are hidden by default (a checkbox shows them). When shown, they're priced as if the rate held all year and flagged with the term length. Variable-rate plans are hidden by default the same way.
10. **The 12 months are the next 12 calendar months**, so default-rate periods can be matched. Months without a published rate are shown as unknown and left out of the comparison, never filled in by extending the current price. Pennsylvania's December prices are treated as ending May 31, 2027 (the usual reset), though the release doesn't say.
11. **No ZIP input.** No public ZIP-to-delivery-area table was found, and Power to Choose's own lookup shouldn't be called once per visitor. You pick your delivery company, which is printed on your bill; each option lists the main cities it serves.
12. **Typical-year profiles** (Texas: hot summers; "north": winter and summer peaks) are rounded shapes, not from a cited dataset. They're only for people without their numbers, and labeled as such. Worth replacing with ERCOT's published residential load profiles.
13. **Massachusetts:** one sample ZIP per utility. Supplier offers are the same across a utility's area, but town programs (municipal aggregation) aren't, so those are counted and left out. National Grid's basic service is the fixed option, as energyswitchma.gov lists it.
14. **energyswitchma.gov's `POST /consumers/compare`** is the read-only search the site itself makes. It submits no form with personal data (a sample ZIP and 600 kWh), so it was treated as reading public data. Five requests, 3 seconds apart.
15. **The `NewCustomer` column** in the Power to Choose CSV is TRUE for 811 of 944 plans, and its meaning isn't documented. It's kept as `ptcNewCustomer` and not shown.
16. **Ask-AI buttons:** Claude and ChatGPT only, with the prompt in the link (`claude.ai/new?q=`, `chatgpt.com/?q=`), as in Card Benefits. Prompts over 8,000 characters are copied instead. The prompt includes the top 8 plans for you plus the 3 advertised cheapest.
17. **Links carry usage after `#`** (`#TX/oncor/960,900,...`), which browsers never send to the server, so a household can be shared or bookmarked without a backend. Usage is also kept in `localStorage`.
18. **Content-Security-Policy** in `_headers` is stricter than the lab site's: `script-src 'self'` and `style-src 'self'`, no inline code.
19. **Data is committed** (`data/`, about 850 KB of JSON) so the site and tests work from a clone. Raw downloads (`cache/`) aren't committed.
20. **Repo:** `github.com/dcreey/power-plan-check` (public). The owner decides each push.
21. **Ohio offers come from the plain chart pages,** one per utility (TerritoryId 2, 3, 4, 6, 7, 9, residential), not the site's Excel/CSV/XML export, because those are ASP.NET form posts. Every row and every "details" popup is in the page's HTML.
22. **An Ohio offer is priced only for the months its price is known:** a fixed price for its term (at most 12 months; "0 mo." counts as one month), a variable price for its introductory months or else one month. Months after that aren't guessed. Offers whose price lasts a year are ranked separately from shorter ones, because a one-month teaser can't be ranked against a year-long price.
23. **Ohio's "monthly fee" column is used as listed,** after checking the two odd values: SFE's $45.32 is its $1.49 daily charge; 4 Choice's $31–$124 is a flat monthly charge covering usage up to a limit (250–1,000 kWh), read from the offer details and priced as such. Santanna lists no per-kWh price, only "as low as $84 per month, tiered by usage", so it's left unpriced.
24. **Rewards, rebates and gift cards in Ohio offers aren't subtracted** from the price; they're shown as "Promotion (not counted)", with the text. Their value depends on conditions the chart doesn't give.
25. **Ohio's price to compare:** each chart states the current one in a sentence; it's read and stored with the offers. The site adds it when `default-rates.json` has no entry for that period, so a newly posted rate (January) reaches the site with the weekly refresh; a test fails if the chart and the table disagree for the same period. When no price to compare is posted for a month the offer covers, the comparison uses the latest posted one, per kWh, labeled "latest posted", with no dollar total.
26. **Illinois offers aren't collected** (see 27 for what's shown instead). Plug In Illinois shows them in an iframe from icc.illinois.gov, whose robots.txt disallows all automated agents. The lab's rule is to respect each site's terms (as with Connecticut's EnergizeCT), so there's no fetcher, nothing in the weekly workflow, and no reading it through a browser instead. The site links to Plug In Illinois and keeps the offer calculator. A person could ask the ICC for an export or for permission.
27. **Illinois help without the offer list:**
    - the price to compare for the months ahead
    - what utility customers actually paid over the last 12 months (price plus the monthly adjustment, from Plug In Illinois's history), priced at the household's usage
    - the ICC's statewide figures on supplier customers and aggregation
    - the calculator, which also takes a town's aggregation rate and compares it both ways
    - Attorney General actions
    - links to the state's lists
    - a drafted request to the ICC (`docs/illinois-request.md`, not sent)

    Nothing reads icc.illinois.gov: the municipal aggregation list, supplier list, complaint scorecards and e-Docket are all on it. **So the brief's "aggregation rates" are met with statewide figures and the calculator, not per-town rates.**
28. **The ORMD annual report is read from ilga.gov,** where the ICC files it with the General Assembly and the legislature publishes it. That's a separate public publisher whose robots.txt allows it, not a way around the ICC's rule. Its figures are hand-entered (it's annual) and cited.
29. **The Purchased Electricity Adjustment is shown as history only,** never added to future months, because it's set after the fact. ComEd's averaged +1.03¢ in 2026, so the past-year comparison includes it: that's what utility customers actually paid.
30. **Attorney General actions:**
    - **What's recorded:** only what each release states. Ban end dates are given only where the release names one; for the 12- and 18-month bans the end is shown as "about" a month.
    - **Wording:** lawsuits are worded as allegations and "pending as of" the check date. Settlements are called settlements, not findings.
    - **Name matching:** a name the user types matches on whole words only, with a note to check the release.
    - **Ohio:** these Illinois cases aren't applied to Ohio offers. Companies with similar names there are different legal entities, and matching them needs a person.
31. **CUB's facts are cited, not copied** (its site says "All Rights Reserved"). Suppliers' own sites aren't read. Third-party copies of the ICC's lists aren't used.
