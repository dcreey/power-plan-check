# Draft request to the Illinois Commerce Commission (not sent)

For the owner to review and send. Fill in the bracketed parts. Power Plan Check has not contacted the ICC.

**To:** Office of Retail Market Development (ORMD), Illinois Commerce Commission
**Subject:** Request for permission or a data export: Plug In Illinois offers, aggregation list and supplier rate reports

Dear Office of Retail Market Development,

I run Power Plan Check (https://usefulailab.org/projects/power-plan-check), a free, open-source tool from the Useful AI Lab. A household enters its own monthly electricity use, and the tool shows what each plan would cost at that usage compared with the utility's price to compare. It has no ads and no tracking. People's usage stays in their own browser, and the code and data are public at https://github.com/dcreey/power-plan-check.

For Illinois we already use Plug In Illinois's historical prices to compare, and your 2026 annual report as published by the General Assembly. We would also like to show Plug In Illinois's offer list and municipal aggregation list. They are served from icc.illinois.gov, though, whose robots.txt asks all automated tools not to read the site, so we have not collected them. We would like to ask:

1. **Permission, or a data feed (CSV or JSON), for the Plug In Illinois lists** served from `icc.illinois.gov/plugin/`:
   - residential offers by service area (`/plugin/offers`)
   - the municipal aggregation communities list (`/plugin/MunicipalAggrigationList`)
   - the list of suppliers (`/plugin/suppliers`)

   We would read them at most once a week, identify our tool in the User-Agent, cache everything, and credit Plug In Illinois and the ICC as the source on every page that uses them.
2. **The monthly Complaint Scorecards and Complaint Summary** (`icc.illinois.gov/downloads/public/`), on the same terms.
3. **The individual ARES annual rate reports.** Footnote 16 of the 2026 Section 20-110 report says these are available upon request. Per-supplier rate history would let a household see how a supplier's prices have compared with the utility's over time.

If a different route is better, such as a public records request or an existing open-data page we missed, we would be glad to use it.

Thank you,
[Name]
[Role], Useful AI Lab
[Contact address the owner chooses to use]
