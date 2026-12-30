// Power Plan Check: prices every plan against the household's 12 months of usage, in the browser, and leads with
// the answer: the best option for them, the next few, and whether to switch at all.
// Uses cost.js (PPCCost) and offers.js (PPCOffers) for the math, the same code the data build and tests use, and
// aicopy.js (PPCAiCopy) for the Copy for AI text.
// Choices (state, delivery company, filters, question, an offer typed into the calculator) live in the URL's query;
// usage never does. Usage is kept only in this browser (localStorage).
/* global PPCCost, PPCOffers, PPCAiCopy, PPCVerdict, PPCUrl */
(function () {
  'use strict';
  const C = PPCCost, O = PPCOffers, A = PPCAiCopy, V = PPCVerdict, U = PPCUrl, G = PPCGuide, D = PPCDates;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (x) => (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const money2 = (x) => '$' + x.toFixed(2);
  const ext = (href, text) => `<a href="${esc(href)}" rel="noopener noreferrer" target="_blank">${text}</a>`;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const TX_AREAS = [
    { key: 'oncor', name: 'Oncor', where: 'Dallas–Fort Worth, Waco, Tyler, Killeen, Midland–Odessa and much of north and west Texas' },
    { key: 'centerpoint', name: 'CenterPoint', where: 'Houston and surrounding area' },
    { key: 'aep-central', name: 'AEP Texas Central', where: 'Corpus Christi, Laredo, Victoria, McAllen and the Rio Grande Valley' },
    { key: 'aep-north', name: 'AEP Texas North', where: 'Abilene, San Angelo, Alpine, Vernon' },
    { key: 'tnmp', name: 'Texas-New Mexico Power (TNMP)', where: 'League City, Texas City, Lewisville, Pecos and others' },
    { key: 'lubbock', name: 'Lubbock Power & Light', where: 'Lubbock (open to choice since 2024)' },
  ];
  const NONE = 'none';
  // Who can choose, per state: the option for areas with no choice, what to say there, and the sources (SOURCES.md).
  const CHOICE = {
    TX: {
      none: 'Not listed: a city utility, a co-op, or El Paso Electric, Entergy, SWEPCO or Xcel',
      text: 'You can\'t pick a supplier there. City-owned utilities (such as Austin Energy, and CPS Energy in San Antonio) and most electric co-ops haven\'t opened their areas to competition, and El Paso Electric, Entergy Texas, SWEPCO and Xcel Energy serve areas outside the competitive market. You buy from your utility at its own rates, so the plans here don\'t apply to you.',
      where: 'In Texas, which plans you can buy depends on your delivery company\'s area. The six listed are the areas open to choice (Lubbock since 2024).',
      src: [['PURA §40.051 (city utilities)', 'https://statutes.capitol.texas.gov/Docs/UT/htm/UT.40.htm#40.051'], ['PURA §41.051 (co-ops)', 'https://statutes.capitol.texas.gov/Docs/UT/htm/UT.41.htm#41.051']],
    },
    MA: {
      none: 'Not listed: a town light plant (municipal light plant)',
      text: 'About 40 Massachusetts towns have their own municipal light plant (such as Braintree, Concord, Holyoke, Shrewsbury and Taunton). It buys power for its customers, and competitive suppliers don\'t serve them, so the offers here don\'t apply. Ask your light plant about its own rates and programs.',
      where: 'Offers and the basic service price depend on your utility area. Many towns also buy power for every resident (a town program, or municipal aggregation): check your town\'s on energyswitchma.gov and compare it the same way.',
      src: [['Mass.gov: municipally owned electric companies', 'https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies'], ['220 CMR 11.02 (a light plant isn\'t a competitive supplier)', 'https://www.mass.gov/files/220_cmr_11.00_6_17_16_0.pdf']],
    },
    OH: {
      none: 'Not listed: an electric co-op or a city power system',
      text: 'Customers of electric co-ops and of city power systems can\'t use Ohio\'s choice program (a city system may opt in), and you buy from your co-op or city at its rates. Households on PIPP Plus, Ohio\'s income-based payment plan, can\'t choose a supplier either.',
      where: 'Offers depend on your utility. Many Ohio communities also buy power for residents (government aggregation, which you can opt out of): compare its rate with the price to compare too. If you\'re on PIPP Plus, you can\'t choose a supplier.',
      src: [['Energy Choice Ohio: FAQs', 'https://energychoice.ohio.gov/Pages/FAQs.aspx'], ['Energy Choice Ohio: aggregation', 'https://energychoice.ohio.gov/Pages/What%20is%20Aggregation.aspx']],
    },
    IL: {
      none: 'Not listed: a city utility or an electric co-op',
      text: 'Supplier choice is open to ComEd, Ameren Illinois and MidAmerican customers (MidAmerican isn\'t covered here). If a city-owned utility or an electric co-op serves you, you buy from it at its rates.',
      where: 'Offers depend on your utility. Many Illinois towns buy power for every resident (municipal aggregation); you can opt out. Compare its rate with the calculator.',
      src: [['Illinois Power Agency: customer electric choice', 'https://ipa.illinois.gov/electricity-procurement/customer-electric-choice.html']],
    },
    PA: {
      none: 'Not listed: an electric co-op or a borough or city utility',
      text: 'Supplier choice is for customers of the regulated utilities listed. If an electric co-op or a borough or city utility serves you, you buy from it at its rates.',
      where: 'Supplier offers depend on your utility area.',
      src: [['PA PUC: price to compare by utility', 'https://www.puc.pa.gov/press-release/2026/consumer-reminder-december-1-electric-price-changes-puc-urges-customers-to-review-bills-and-assistance-options']],
    },
    MD: {
      none: 'Another Maryland utility (not covered yet)',
      text: 'Only Potomac Edison is covered here so far. Other Maryland utilities\' customers can also choose a supplier, but their prices aren\'t collected yet; see the Maryland Public Service Commission.',
      where: 'Supplier offers depend on your utility area.',
      src: [['Maryland PSC: electric choice', 'https://www.psc.state.md.us/electricchoice/']],
    },
    DC: {
      none: 'Not listed: I don\'t get my own Pepco bill',
      text: 'Pepco delivers electricity to the whole District, and every customer can choose a supplier or keep Pepco\'s Standard Offer Service. If your electricity comes with the rent and you don\'t get your own Pepco bill, whoever holds the account chooses.',
      where: 'All of the District is Pepco\'s area. Offers are listed on DC Power Connect, the Public Service Commission\'s site.',
      src: [['D.C. Code §34-1502 (customer choice)', 'https://code.dccouncil.gov/us/dc/council/code/sections/34-1502'], ['DC Power Connect', 'https://dcpowerconnect.com/']],
    },
    RI: {
      none: 'Not listed: a town or district utility',
      text: 'Empower RI, the state\'s rate board, lists offers for Rhode Island Energy customers. If a municipal utility district delivers your electricity instead, these offers and Last Resort Service don\'t apply: ask your utility about its rates.',
      where: 'Rhode Island Energy delivers electricity to almost all of the state. A town can also buy power for its residents (municipal aggregation; if it enrolls everyone, you can opt out): compare its price with Last Resort Service the same way.',
      src: [['Empower RI (Division of Public Utilities and Carriers)', 'https://www.ri.gov/app/dpuc/empowerri'], ['R.I. Gen. Laws ch. 39-26.7 (supplier customers\' rights)', 'https://webserver.rilegislature.gov/Statutes/TITLE39/39-26.7/INDEX.htm'], ['§39-3-1.2 (town aggregation)', 'https://webserver.rilegislature.gov/Statutes/TITLE39/39-3/39-3-1.2.htm']],
    },
    CT: {
      none: 'Not listed: a town utility',
      text: 'Customers of Eversource and United Illuminating can buy from a supplier or keep Standard Service, the supply price the utility sets every January and July. Town utilities set their own prices.',
      where: 'Offers are listed on EnergizeCT\'s rate board.',
      src: [['Office of Consumer Counsel: Standard Service rates, November 18, 2026', 'https://portal.ct.gov/-/media/occ/11182026-consumer-alert-standard-service-rate-increase.pdf']],
    },
    NJ: {
      none: 'Not listed: Atlantic City Electric, Rockland Electric or a town utility (not covered yet)',
      text: 'Customers of New Jersey\'s utilities can buy from a third-party supplier or keep Basic Generation Service, the price to compare set by a yearly auction. Only PSE&G and JCP&L are covered here so far.',
      where: 'The Board of Public Utilities lists licensed suppliers by utility.',
      src: [['PSE&G price to compare', 'https://nj.pseg.com/-/media/pseg/public-site/documents/current-electric-tariff/electric-ptc-website--2026-10-01.ashx'], ['JCP&L price to compare', 'https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/New%20Jersey/PriceToCompare.pdf']],
    },
    ME: {
      none: 'Not listed: a co-op, a town utility or an island utility',
      text: 'Customers of Central Maine Power and Versant Power can buy from a competitive supplier or keep the Standard Offer, the supply price the Maine Public Utilities Commission sets each year from bids. Co-ops and town utilities set their own prices.',
      where: 'Offers are on the Office of the Public Advocate\'s electricity supply page.',
      src: [['Maine PUC: Standard Offer rates', 'https://www.maine.gov/mpuc/regulated-utilities/electricity/standard-offer-rates'], ['Maine PUC: delivery rates', 'https://www.maine.gov/mpuc/regulated-utilities/electricity/delivery-rates']],
    },
    MI: {
      none: 'Not listed: another utility, a co-op or a city utility',
      text: 'Michigan lets alternative suppliers serve at most 10% of each utility\'s sales, and that share is full: new sign-ups wait in a queue until space opens. In practice a household buys its electricity from its utility, at the rates the Michigan Public Service Commission approves.',
      where: 'DTE Energy and Consumers Energy serve most Michigan homes. Co-ops, city utilities and the smaller utilities set their own rates.',
      src: [['MCL 460.10a (the 10% cap)', 'https://www.legislature.mi.gov/Laws/MCL?objectName=MCL-460-10A'], ['MPSC: choice program fully subscribed in 2025', 'https://www.michigan.gov/mpsc/commission/news-releases/2026/02/02/states-electric-choice-program-remains-fully-subscribed-in-2025']],
    },
    VA: {
      none: 'Not listed: a co-op or a town utility',
      text: 'Since July 1, 2026 Virginia law says no residential customer of Dominion Energy or Appalachian Power may buy electricity from a licensed supplier. Households buy from their utility, at the rates the State Corporation Commission approves.',
      where: 'Dominion Energy Virginia and Appalachian Power serve most Virginia homes. Co-ops and town utilities set their own rates.',
      src: [['Va. Code §56-577(A)(3)(f)', 'https://law.lis.virginia.gov/vacode/title56/chapter23/section56-577/']],
    },
    DE: {
      none: 'Not listed: Delaware Electric Cooperative or a town utility (DEMEC)',
      text: 'Retail electric supplier choice is open to Delmarva Power electric customers. Delaware Electric Cooperative (self-regulated) and the 9 DEMEC municipal electric utilities set their own bundled rates.',
      where: 'Delmarva Power is Delaware\'s only utility with active residential supplier choice; the PSC publishes a directory of active suppliers without prices.',
      src: [['26 Del. C. §1003', 'https://delcode.delaware.gov/title26/c010/index.html'], ['DE PSC: Customer Electric Choice', 'https://depsc.delaware.gov/customer-electric-choice/']],
    },
    NH: {
      none: 'Not listed: a municipal electric utility (Ashland, Littleton, New Hampton, Wolfeboro, Woodsville)',
      text: 'Customers of Eversource, Liberty Utilities, Unitil and New Hampshire Electric Cooperative can choose a competitive supplier, join a local Community Power aggregation (RSA 53-E), or keep utility default service. The 5 municipal electric utilities set their own rates.',
      where: 'Offers and town Community Power rates are listed on the NH Department of Energy\'s Shop for Electricity portal.',
      src: [['RSA Ch. 374-F (restructuring)', 'https://gc.nh.gov/rsa/html/XXXIV/374-F/374-F-mrg.htm'], ['RSA Ch. 53-E (Community Power)', 'https://gc.nh.gov/rsa/html/III/53-E/53-E-mrg.htm']],
    },
    NY: {
      none: 'Not listed: a municipal electric utility (47) or rural electric co-op (4)',
      text: 'Customers of New York\'s 6 investor-owned utilities can choose an Energy Service Company (ESCO) or keep the utility\'s monthly market supply charge (PSEG Long Island choice is nearly inactive). Low-income Energy Affordability Program (EAP) customers cannot enroll with regular ESCOs (zero low-income ESCOs are approved statewide). The 47 municipal utilities and 4 co-ops are excluded.',
      where: 'Utility supply prices change every month by load zone; ESCO offers are listed on NY DPS Power to Choose.',
      src: [['NY DPS Power to Choose', 'https://documents.dps.ny.gov/PTC/home'], ['NY PSC Case 15-M-0127 (ESCO Reset Order)', 'https://documents.dps.ny.gov/public/MatterManagement/CaseMaster.aspx?MatterCaseNo=15-M-0127']],
    },
    CA: {
      none: 'Not listed: a public utility (LADWP, SMUD, etc.), a small private utility or a co-op',
      text: 'California suspended private residential supplier choice (Direct Access) in 2001. Inside PG&E, SCE and SDG&E areas, 25 local public Community Choice Aggregators (CCAs) offer opt-out generation service alongside the utility; public utilities (LADWP, SMUD and ~45 others) and co-ops set their own rates.',
      where: 'PG&E, SCE and SDG&E serve most California homes. Compare your utility\'s Time-of-Use, tiered and EV plans, check your local CCA\'s Joint Rate Comparison, and check CARE/FERA.',
      src: [['Cal. Pub. Util. Code §365.1 (Direct Access)', 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=365.1'], ['§366.2 (CCAs)', 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=366.2']],
    },
    AL: {
      none: 'Not listed: another municipal utility or electric co-op (60 total)',
      text: 'Alabama assigns exclusive electric service territories by statute (Ala. Code §§37-14-1 to -40). Households buy electricity from their assigned utility, co-op or city system.',
      where: 'Alabama Power serves over half of Alabama homes; 36 municipal utilities and 24 co-ops (including 25 TVA distributors) serve the rest.',
      src: [['Alabama PSC: Electric', 'https://psc.alabama.gov/electric/']],
    },
    AK: {
      none: 'Not listed: another rural utility, co-op or city utility (68 total)',
      text: 'Alaska electric utilities operate as regulated monopolies in isolated Railbelt, Southeast and rural village grids (AS 42.05.221). Households cannot choose a retail supplier.',
      where: 'The five largest Railbelt/Southeast utilities serve over 82% of homes; 81 rural utilities participate in Alaska\'s Power Cost Equalization (PCE) subsidy.',
      src: [['Regulatory Commission of Alaska', 'https://rca.alaska.gov/RCAWeb/Tariff/TariffSearch.aspx'], ['Alaska Energy Authority: PCE', 'https://www.akenergyauthority.org/PCE']],
    },
    AZ: {
      none: 'Not listed: a rural electric co-op or municipal utility',
      text: 'Residential retail electricity competition in Arizona is legally suspended/inactive. Households buy bundled electricity from their assigned utility (APS, SRP, TEP, co-op or city utility).',
      where: 'APS, SRP and TEP serve most Arizona homes. Choosing the right Time-of-Use, Demand or EV rate plan and checking low-income discounts are the main ways to save.',
      src: [['APS Residential Service Plans', 'https://www.aps.com/-/media/APS/APSCOM-PDFs/Utility/Regulatory-and-Legal/Regulatory-Plan-Details-Tariffs/Residential/Service-Plans/FixedEnergyChargePlan-R-1.pdf']],
    },
    AR: {
      none: 'Not listed: an electric co-op (17) or municipal utility (15)',
      text: 'Arkansas repealed retail electricity competition in 2003 (Act 204). Households buy bundled service from their assigned utility, electric co-op or city utility.',
      where: 'Entergy Arkansas, SWEPCO and OG&E are the largest regulated utilities; 17 electric cooperatives and 15 city utilities serve the rest.',
      src: [['Ark. Code §26-52-416 (low-income exemption)', 'https://law.justia.com/codes/arkansas/title-26/subtitle-5/chapter-52/subchapter-4/section-26-52-416/']],
    },
    CO: {
      none: 'Not listed: an electric co-op (22+) or city utility (28)',
      text: 'Colorado regulates electricity as a monopoly under C.R.S. §40-5-101 with no residential supplier choice or CCA. Households buy from their assigned utility, co-op or city system.',
      where: 'Xcel Energy, Black Hills Energy and Colorado Springs Utilities serve a majority of homes; compare default Time-of-Use vs. flat rates, Schedule EAP and Inclusive Community Solar.',
      src: [['Colorado PUC', 'https://puc.colorado.gov'], ['SB 24-207 (Inclusive Community Solar)', 'https://leg.colorado.gov/bills/sb24-207']],
    },
    FL: {
      none: 'Not listed: a municipal utility (35), co-op (18) or FPUC',
      text: 'Florida assigns exclusive electric service territories under Fla. Stat. §366.04 with no residential supplier choice or CCA.',
      where: 'FPL, Duke Energy Florida and Tampa Electric serve about three-quarters of Florida homes; 35 municipal utilities and 18 co-ops serve the rest.',
      src: [['Fla. Stat. §366.04', 'https://www.flsenate.gov/Laws/Statutes/2025/0366.04'], ['Florida PSC Billing Adjustments', 'https://www.floridapsc.com/pscfiles/website-files/PDF/Utilities/Electricgas/BillingAdjustments/ba_total-2026.pdf']],
    },
    GA: {
      none: 'Not listed: an Electric Membership Corporation (41 EMCs) or city utility (52)',
      text: 'Georgia\'s Territorial Electric Service Act (O.C.G.A. §46-3-1 et seq.) allows customer choice only for new large commercial/industrial loads of 900 kW or more. Households buy from their assigned utility.',
      where: 'Georgia Power serves over half of Georgia homes; 41 EMCs and 52 municipal utilities serve the rest.',
      src: [['O.C.G.A. §46-3-8', 'https://law.justia.com/codes/georgia/title-46/chapter-3/article-1/section-46-3-8/'], ['Georgia PSC Electric', 'https://psc.ga.gov/utilities/electric/']],
    },
    HI: {
      none: 'Not listed: another island system',
      text: 'Hawaii has six isolated island electric grids served by regulated utilities (Hawaiian Electric and KIUC) with no residential retail supplier choice.',
      where: 'Hawaiian Electric serves Oʻahu, Maui County and Hawaiʻi Island (~93% of homes); Kauaʻi Island Utility Cooperative serves Kauaʻi.',
      src: [['Hawaii PUC', 'https://puc.hawaii.gov'], ['Hawaiian Electric Rates', 'https://www.hawaiianelectric.com/billing-and-payment/rates-and-regulations/hawaiian-electric-rates']],
    },
    ID: {
      none: 'Not listed: a rural electric co-op (17) or city utility (10+)',
      text: 'Idaho\'s Electric Supplier Stabilization Act establishes exclusive service territories with no retail electricity supplier choice.',
      where: 'Idaho Power, Rocky Mountain Power and Avista serve over 80% of Idaho homes; ~27 co-ops and municipal utilities serve the rest.',
      src: [['Idaho PUC', 'https://puc.idaho.gov/']],
    },
    IN: {
      none: 'Not listed: a rural electric co-op (42 REMCs) or city utility (75)',
      text: 'Indiana assigns exclusive electric service areas under IC 8-1-2.3 with no residential retail supplier choice.',
      where: 'Five regulated utilities (Duke Energy Indiana, AES Indiana, I&M, NIPSCO and CenterPoint Indiana South) serve most homes; 42 co-ops and 75 city systems serve the rest.',
      src: [['Indiana Utility Regulatory Commission', 'https://www.in.gov/iurc/']],
    },
    IA: {
      none: 'Not listed: an electric co-op (44 RECs) or municipal utility (135)',
      text: 'Iowa assigns exclusive electric service territories under Iowa Code §§476.22–476.26 with no residential retail supplier choice.',
      where: 'MidAmerican Energy and Alliant Energy (IPL) serve about 73% of Iowa customers; 44 rural co-ops and 135 municipal utilities serve the rest.',
      src: [['Iowa Code §476.25', 'https://www.legis.iowa.gov/docs/code/476.25.pdf'], ['Iowa Utilities Commission', 'https://iuc.iowa.gov/regulated-industries/electric']],
    },
    KS: {
      none: 'Not listed: Liberty Utilities, a co-op or a city utility (~145 total)',
      text: 'Kansas assigns exclusive electric service territories under the Retail Electric Suppliers Act (K.S.A. 66-1,170 to -1,176) with no retail supplier choice.',
      where: 'Evergy Kansas (Central & Metro) and Kansas City BPU serve nearly three-quarters of Kansas homes; co-ops and municipal utilities serve the rest.',
      src: [['Kansas CURB', 'https://curb.kansas.gov/']],
    },
    KY: {
      none: 'Not listed: an electric co-op (24) or municipal utility (~30)',
      text: 'Kentucky assigns exclusive certified territories under KRS 278.016–278.018 with no retail electricity supplier choice.',
      where: 'KU, LG&E, Kentucky Power and Duke Energy Kentucky are the four investor-owned utilities; co-ops and municipal utilities serve the rest.',
      src: [['Kentucky PSC Electric Tariffs', 'https://psc.ky.gov/tariffs/electric/']],
    },
    LA: {
      none: 'Not listed: an electric co-op (12) or municipal utility (21)',
      text: 'Louisiana regulates electricity as a monopoly (La. Const. Art. IV, §21; La. R.S. 45:123) with no residential retail supplier choice.',
      where: 'Entergy Louisiana, Cleco, SWEPCO and Entergy New Orleans serve most Louisiana homes; 12 co-ops and 21 municipal utilities serve the rest.',
      src: [['Louisiana PSC Consumers', 'https://www.lpsc.louisiana.gov/Consumers']],
    },
    MN: {
      none: 'Not listed: an electric co-op (~50) or municipal utility (~120)',
      text: 'Minnesota assigns exclusive electric service areas under Minn. Stat. §§216B.37–216B.40 with no residential retail supplier choice.',
      where: 'Xcel Energy, Minnesota Power and Otter Tail Power are the three investor-owned utilities; ~50 co-ops and ~120 city utilities serve the rest.',
      src: [['Minn. Stat. §216B.16', 'https://www.revisor.mn.gov/statutes/cite/216B.16'], ['MN Commerce Energy Assistance', 'https://mn.gov/commerce/energy/consumer-assistance/energy-assistance-program/']],
    },
    MS: {
      none: 'Not listed: an electric co-op (25) or municipal utility (23)',
      text: 'Mississippi assigns exclusive certificated electric territories under Miss. Code Ann. §§77-3-11 to -14 with no residential retail supplier choice.',
      where: 'Entergy Mississippi and Mississippi Power are the two investor-owned utilities; 25 electric co-ops (including 14 TVA distributors) and 23 municipal utilities serve the rest.',
      src: [['Mississippi PSC', 'https://www.psc.ms.gov/']],
    },
    MO: {
      none: 'Not listed: an electric co-op (~40) or municipal utility (~72)',
      text: 'Missouri assigns exclusive electric territories under RSMo §§393.106, 394.315 and 91.025 with no residential retail supplier choice.',
      where: 'Ameren Missouri, Evergy Missouri and Liberty Utilities serve most Missouri homes. Picking the right Time-of-Use or Standard Tier plan is the main bill lever.',
      src: [['Missouri PSC', 'https://psc.mo.gov']],
    },
    MT: {
      none: 'Not listed: another rural electric co-op (25) or municipal utility',
      text: 'Montana reversed residential electric deregulation in 2007 (HB 25, MCA §69-8-201); choice is limited to large loads of 5 MW or more.',
      where: 'NorthWestern Energy, Flathead Electric and MDU serve over 70% of Montana homes; 25 co-ops serve most rural areas.',
      src: [['Montana PSC', 'https://psc.mt.gov/']],
    },
    NE: {
      none: 'Not listed: another public power district, co-op or municipal utility (155 total)',
      text: 'Nebraska is the only 100% public-power state in the U.S. (zero investor-owned utilities; exclusive territories under Neb. Rev. Stat. Ch. 70, Art. 10). Households cannot choose a retail supplier.',
      where: 'OPPD, NPPD and Lincoln Electric System are the largest public utilities; ~150 local PPDs, co-ops and city utilities serve the rest.',
      src: [['Neb. Rev. Stat. §70-1001', 'https://nebraskalegislature.gov/laws/statutes.php?statute=70-1001']],
    },
    NV: {
      none: 'Not listed: a rural electric co-op (7), municipal utility (3) or power district (4)',
      text: 'Nevada regulates residential electricity as a monopoly under NRS Ch. 704 (retail exit under Ch. 704B applies only to ≥1 MW non-residential loads). Households buy from their assigned utility.',
      where: 'NV Energy (North and South) serves about 95% of Nevada homes; co-ops and local districts serve the rest.',
      src: [['NRS Chapter 704', 'https://www.leg.state.nv.us/nrs/nrs-704.html']],
    },
    NM: {
      none: 'Not listed: an electric co-op (19) or municipal utility (7)',
      text: 'New Mexico repealed its 1999 electric restructuring law in 2003. Households cannot choose a competitive supplier, though New Mexico\'s 500 MW Community Solar program offers bill-credit discounts (with a 30% low-income carve-out).',
      where: 'PNM, El Paso Electric and Xcel Energy (SPS) serve about 74% of New Mexico homes; 19 co-ops and 7 municipal utilities serve the rest.',
      src: [['New Mexico PRC', 'https://www.prc.nm.gov/']],
    },
    NC: {
      none: 'Not listed: an electric co-op (26) or municipal utility (76)',
      text: 'North Carolina assigns exclusive electric service territories under N.C.G.S. §§62-110 and 62-110.2 with no residential supplier choice or CCA.',
      where: 'Duke Energy Carolinas, Duke Energy Progress (merging Jan 1, 2027) and Dominion Energy NC serve about two-thirds of homes; 26 co-ops and 76 city utilities serve the rest.',
      src: [['NC Utilities Commission: Electric', 'https://www.ncuc.gov/Industries/electric/electric.html'], ['NC Public Staff Electric Rates', 'https://publicstaff.nc.gov/public-staff-divisions/energy-division/electric-section']],
    },
    ND: {
      none: 'Not listed: a rural electric co-op (16+) or municipal utility (6)',
      text: 'North Dakota\'s Territorial Integrity Act (N.D.C.C. ch. 49-03) assigns exclusive electric territories with no residential retail supplier choice.',
      where: 'Xcel Energy, MDU and Otter Tail Power are the three regulated utilities; rural electric cooperatives serve about 44% of North Dakota homes.',
      src: [['N.D.C.C. Ch. 49-03', 'https://ndlegis.gov/cencode/t49c03.pdf']],
    },
    OK: {
      none: 'Not listed: Liberty Utilities, an electric co-op (30) or municipal utility (61)',
      text: 'Oklahoma\'s Certified Territory Act (17 O.S. §158.21) assigns exclusive electric territories, and the state indefinitely postponed retail restructuring in 2001.',
      where: 'OG&E and PSO (AEP) serve about 65% of Oklahoma homes; 30 co-ops and 61 municipal utilities serve the rest.',
      src: [['Oklahoma Corporation Commission: Electric', 'https://oklahoma.gov/occ/divisions/public-utility/energy/electric-utility.html']],
    },
    OR: {
      none: 'Not listed: a PUD (6), electric co-op (19+) or municipal utility (12)',
      text: 'Oregon restricts Direct Access to non-residential customers (ORS 757.600–757.687). Households buy regulated utility power, with deep tiered low-income bill discounts (15%–80% off) and stackable Oregon Community Solar.',
      where: 'Portland General Electric, Pacific Power and Idaho Power are the three regulated utilities; ~38 consumer-owned utilities serve the rest.',
      src: [['Oregon OHCS Energy Assistance', 'https://www.oregon.gov/ohcs/energy-weatherization/Pages/utility-bill-payment-assistance.aspx'], ['Oregon Community Solar Program', 'https://www.oregoncsp.org/li/']],
    },
    SC: {
      none: 'Not listed: an electric co-op (22) or municipal utility (21)',
      text: 'South Carolina assigns exclusive electric service territories under S.C. Code §§58-27-620 and -640 with no residential retail supplier choice.',
      where: 'Dominion Energy SC, Duke Energy and state-owned Santee Cooper serve most South Carolina homes; 22 co-ops and 21 municipal utilities serve the rest.',
      src: [['S.C. Code Title 58 Ch. 27', 'https://www.scstatehouse.gov/code/t58c027.php'], ['SC Office of Regulatory Staff', 'https://ors.sc.gov/regulated-utilities/electric-natural-gas/electric']],
    },
    SD: {
      none: 'Not listed: Otter Tail, MDU, MidAmerican, a co-op (28) or city utility (35)',
      text: 'South Dakota assigns exclusive electric service areas under SDCL §49-34A-42 (limited ≥2 MW exception applies only to new large commercial/industrial loads).',
      where: 'Six regulated utilities serve just over half of South Dakota homes; 28 rural co-ops and 35 municipal utilities serve the rest.',
      src: [['South Dakota PUC Consumer Help', 'https://puc.sd.gov/consumer/help.aspx']],
    },
    TN: {
      none: 'Not listed: another TVA Local Power Company (85 total) or Kingsport Power',
      text: 'Nearly all of Tennessee is served by 85 public-power Local Power Companies (60 city utilities and 25 co-ops) distributing TVA wholesale power under federal law, with no residential retail supplier choice.',
      where: 'NES, MLGW, MTE, KUB and EPB are the five largest Local Power Companies; 80 smaller city and co-op utilities serve the rest.',
      src: [['TVA EnergyRight', 'https://energyright.com/residential/rebates/'], ['THDA LIHEAP', 'https://www.thda.org/help-for-homeowners/liheap']],
    },
    UT: {
      none: 'Not listed: a municipal utility (38) or electric co-op (8)',
      text: 'Utah regulates electric service as a monopoly under Utah Code §54-4-25 with no residential retail supplier choice. Utah Renewable Communities (Schedule 100) is an opt-out utility green tariff, not a competitive supplier.',
      where: 'Rocky Mountain Power serves about 74% of Utah homes; 38 city utilities and 8 electric co-ops serve the rest.',
      src: [['Utah PSC', 'https://psc.utah.gov/']],
    },
    VT: {
      none: 'Not listed: Vermont Electric Cooperative, Washington Electric Co-op or a municipal utility (14)',
      text: 'Vermont is the only New England state without retail electricity supplier choice (30 V.S.A. §§203, 209, 249). Households buy from their assigned utility.',
      where: 'Green Mountain Power and Burlington Electric Department serve about 80% of Vermont homes; 2 co-ops and 13 other municipal utilities serve the rest.',
      src: [['30 V.S.A. §203', 'https://legislature.vermont.gov/statutes/section/30/005/00203'], ['Vermont PUC', 'https://puc.vermont.gov/']],
    },
    WA: {
      none: 'Not listed: Snohomish PUD, another PUD, city utility or co-op (60+ total)',
      text: 'Washington has no residential retail electricity supplier choice (RCW 80.28). Over half of households are served by public utility districts, city utilities or co-ops, and the rest by three UTC-regulated utilities.',
      where: 'PSE, Seattle City Light, Avista and Pacific Power offer deep tiered low-income discounts (up to 45%–95% off) and optional Time-of-Use plans.',
      src: [['RCW 80.28.010', 'https://app.leg.wa.gov/RCW/default.aspx?cite=80.28.010'], ['WA UTC Consumer Energy', 'https://www.utc.wa.gov/consumers/energy']],
    },
    WV: {
      none: 'Not listed: an electric co-op or municipal utility',
      text: 'West Virginia regulates electricity as a monopoly under W. Va. Code §24-2-1 with no residential retail supplier choice.',
      where: 'Appalachian Power / Wheeling Power (AEP) and Mon Power / Potomac Edison (FirstEnergy) serve over 95% of West Virginia homes.',
      src: [['W. Va. Code §24-2-1', 'https://code.wvlegislature.gov/24-2-1/'], ['WV PSC', 'https://www.psc.state.wv.us/']],
    },
    WI: {
      none: 'Not listed: a municipal utility (~81) or electric co-op (~24)',
      text: 'Wisconsin establishes exclusive electric service territories under Wis. Stat. §196.495 with no residential supplier choice or CCA.',
      where: 'We Energies, Alliant Energy, WPS, Xcel Energy and MGE serve about 80% of Wisconsin homes; ~105 municipal utilities and co-ops serve the rest.',
      src: [['Wis. Stat. §196.495', 'https://docs.legis.wisconsin.gov/statutes/statutes/196/495'], ['Wisconsin PSC', 'https://psc.wi.gov/']],
    },
    WY: {
      none: 'Not listed: Black Hills Power, another electric co-op or a municipal utility',
      text: 'Wyoming assigns exclusive certificated electric territories under Wyo. Stat. §§37-2-112 and 37-2-205 with no residential retail supplier choice.',
      where: 'Rocky Mountain Power, Black Hills Energy (CLFP), MDU and Lower Valley Energy serve about two-thirds of Wyoming homes; co-ops and city utilities serve the rest.',
      src: [['Wyoming PSC: Electric', 'https://psc.wyo.gov/electric']],
    },
  };
  // How often a household can switch, and what can stop it, per state (docs/switching-limits.md; each rule read December 23, 2026; DECISIONS 39).
  // short goes in the "Should I switch?" card, text in the FAQ.
  const OFTEN = {
    TX: {
      short: 'No rule limits how often you can switch, and you have 3 federal business days to cancel a new plan.',
      text: 'No rule limits how often you can switch. You can ask for a specific switch date, and you can cancel a new plan without a fee within 3 federal business days of getting its terms (not when you move in). A provider can block switching (a switch-hold) while you\'re on a deferred payment plan, until the deferred balance is paid, or on a level or average payment plan set up while you were behind.',
      src: [['16 TAC §25.474', 'https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-474'], ['16 TAC §25.480', 'https://www.law.cornell.edu/regulations/texas/16-Tex-Admin-Code-SS-25-480']],
    },
    MA: {
      short: 'No rule limits how often you can switch; you have 3 days to cancel a new contract.',
      text: 'No rule limits how often you can switch. You can cancel a new supplier contract without charge until midnight on the third day after its written confirmation arrives.',
      src: [['M.G.L. c. 164 §1F(8)', 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXXII/Chapter164/Section1F']],
    },
    OH: {
      short: 'No rule limits how often you can switch, but each switch waits for a meter reading.',
      text: 'No rule limits how often you can switch, and there\'s no penalty for going back to the standard price when a contract ends. A switch starts at a meter reading: at Ohio Edison, for example, the request must reach the delivery company at least 12 calendar days before it. You have 7 days from the postmark on the delivery company\'s letter to cancel a switch.',
      src: [['Ohio Adm. Code 4901:1-10-29', 'https://codes.ohio.gov/ohio-administrative-code/rule-4901:1-10-29'], ['Ohio Edison supplier tariff', 'https://www.firstenergycorp.com/content/dam/customer/Customer%20Choice/Files/Ohio/tariffs/OE-Supplier-Tariff-Master-FINAL.pdf']],
    },
    IL: {
      short: 'Suppliers can\'t charge a cancellation fee.',
      ameren: 'If you go back to Ameren Illinois\'s standard price, pick a supplier (or its hourly-price plan) within about two months or you stay on it for a year.',
      text: 'You can leave a supplier at any time without a fee, and you have 10 calendar days from the date of the delivery company\'s letter to cancel a new switch. <b>Ameren Illinois:</b> if you go back to its standard price and don\'t choose a supplier or its hourly-price plan (Rider RTP) by the meter reading at the end of the second full billing month, you must stay on it for 12 months in a row (and you can go back to the same supplier only if leaving it was a mistake); and if you leave its hourly-price plan, you can\'t rejoin it for 12 months. A supplier can\'t sign up a household that got LIHEAP help in the last 12 months or is on PIPP, except through a town program or a savings-guarantee plan the ICC approved.',
      src: [['83 Ill. Adm. Code 412.210', 'https://www.ilga.gov/commission/jcar/admincode/083/083004120C02100R.html'], ['412.220', 'https://www.ilga.gov/commission/jcar/admincode/083/083004120C02200R.html'], ['Ameren Rider BGS', 'https://www.ameren.com/-/media/rates/files/illinois/aiel22rdbgs.pdf'], ['Rider RTP', 'https://www.ameren.com/-/media/rates/files/illinois/aiel27rdrtp.pdf'], ['220 ILCS 5/16-115E', 'https://www.ilga.gov/Documents/legislation/ilcs/documents/022000050K16-115E.htm']],
    },
    PA: {
      short: 'No rule limits how often you can switch; a switch takes up to 3 business days.',
      text: 'No rule limits how often you can switch. The delivery company makes the change within 3 business days of getting the supplier\'s request.',
      src: [['52 Pa. Code §57.174', 'https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/052/chapter57/s57.174.html&d=reduce']],
    },
    MD: {
      short: 'A switch takes up to 3 business days, and except for green power a supplier can\'t charge more than the standard price when you sign (up to 110% on longer contracts).',
      text: 'A switch takes effect within 3 business days, but the delivery company needn\'t handle more than 2 sign-ups and 2 cancellations per billing cycle. Except for green power, a supplier\'s price can\'t be above the utility\'s standard price on the day you sign: 100% for contracts up to 23 months, 105% for 24 to 35 months, 110% for 36 months, the longest allowed. A contract renews automatically only with notice 90 and 30 days before; green power can\'t renew automatically. Variable prices are allowed only for time of use, seasonal changes (at most twice a year), or if they never go above the standard price. A cancellation fee isn\'t banned: check the contract.',
      src: [['COMAR 20.53.04.02', 'https://www.law.cornell.edu/regulations/maryland/COMAR-20-53-04-02'], ['Md. Code, Pub. Util. §7-510(d)', 'https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gpu&section=7-510&enactments=false']],
    },
    DC: {
      short: 'You can go back to Pepco\'s standard price at any time without restrictions; a switch takes up to 3 business days, and you have 3 business days to cancel a new contract.',
      text: 'Every customer can switch to a supplier and go back to Standard Offer Service without restrictions. Pepco makes a switch, either way, within 3 business days of the request. You can cancel a new supplier contract within 3 business days (from signing, the recorded verification, the online acceptance, or receiving the written contract). No rule caps a supplier\'s cancellation fee: the contract must state it.',
      src: [['15 DCMR §4105.5 and Chapter 41', 'https://dcpsc.org/getattachment/Orders-and-Regulations/Orders-Rules-and-Regulations/District-of-Columbia-Municipal-Regulations-Title-1/15-41-Compiled-(1).pdf.aspx?lang=en-US'], ['15 DCMR §§327.15, 327.35 (Chapter 3)', 'https://dcpsc.org/getattachment/Orders-and-Regulations/Orders-Rules-and-Regulations/District-of-Columbia-Municipal-Regulations-Title-1/15-3-Compiled-(3).pdf.aspx?lang=en-US']],
    },
    RI: {
      short: 'A switch, either way, happens by the next billing cycle; a cancellation fee can\'t be more than $50 (or twice an average month\'s bill, if less), and contracts can\'t renew automatically.',
      text: 'Rhode Island Energy must move you to a supplier, or back to Last Resort Service, by the next billing cycle after the request. A supplier can\'t charge a household more than $50 to leave early, or twice the estimated average monthly bill if that\'s less (moving within the state isn\'t leaving), and since August 2019 a supplier can\'t renew a household\'s contract automatically.',
      src: [['R.I. Gen. Laws §39-26.7-5', 'https://webserver.rilegislature.gov/Statutes/TITLE39/39-26.7/39-26.7-5.htm'], ['§39-26.7-6', 'https://webserver.rilegislature.gov/Statutes/TITLE39/39-26.7/39-26.7-6.htm']],
    },
    CT: {
      short: 'Suppliers can\'t charge households a cancellation fee or a variable price, and you can cancel a new contract within 3 business days.',
      text: 'A supplier can\'t charge a household any fee for ending a contract early (moving within the state doesn\'t count as ending it), and since July 2022 can\'t charge a household a variable price. You can cancel a new contract until midnight of the third business day after signing or receiving the written contract, whichever is later. The supplier must write 30 to 60 days before a fixed price ends.',
      src: [['C.G.S. §16-245o', 'https://www.cga.ct.gov/current/pub/chap_283.htm']],
    },
    ME: {
      short: 'A switch takes effect at your next meter reading; suppliers can\'t charge households a cancellation fee, and you can cancel within 5 days of the first bill.',
      text: 'A switch, either way, takes effect at the next scheduled meter reading if the utility gets it 2 business days before. Since 2023 a supplier can\'t sign or renew a household contract with an early termination fee, can\'t renew it for a different term without your express consent (without it you go back to the Standard Offer), and must let you cancel within 5 days of its first bill.',
      src: [['35-A M.R.S. §3203(4) and (4-B)', 'https://legislature.maine.gov/statutes/35-A/title35-Asec3203.html']],
    },
    DE: {
      short: 'A switch takes up to 3 business days; you have 3 business days to cancel a new contract, and variable-rate contracts can\'t charge a cancellation fee.',
      text: 'Delmarva Power switches you within 3 business days (up to 2 enrollments and 2 drops per billing cycle) with no minimum stay on Standard Offer Service. You have 3 business days to cancel a new contract without fee; variable-rate contracts and out-of-territory moves carry no cancellation fee, while fixed contracts may charge one.',
      src: [['26 Del. Admin. Code §3001', 'https://www.law.cornell.edu/regulations/delaware/title-26/3000/3001']],
    },
    NH: {
      short: 'A switch happens at the next meter reading; you have 5–6 business days to cancel (10–11 door-to-door), and variable contracts can\'t charge a cancellation fee.',
      text: 'Switches take effect on your next regular meter read with at least 2 business days\' notice. Under N.H. Code Admin. R. En 2000 (effective May 15, 2026), you have 5 business days (electronic) or 6 business days (mail) to rescind—10 to 11 business days for door-to-door sales. Variable contracts cannot charge a cancellation fee or bind you past one billing cycle; Community Power aggregations carry $0 exit fees.',
      src: [['N.H. Code Admin. R. En 2000', 'https://gc.nh.gov/rules/state_agencies/en2000.html'], ['RSA Ch. 53-E', 'https://gc.nh.gov/rsa/html/III/53-E/53-E-mrg.htm']],
    },
    NY: {
      short: 'A switch takes as little as 5 business days; cancellation fees are capped at $100 (<12 mo.) or $200 (12+ mo.), and EAP low-income households can\'t use standard ESCOs.',
      text: 'Electric switches process in as few as 5 business days (1 valid enrollment per switching cycle) with no minimum stay on standard utility supply. You have 3 business days to cancel a new contract (and 3 business days after the first bill on an auto-renewal). Cancellation fees are capped by statute at $100 if under 12 months remain, or $200 if 12+ months remain. Under Case 15-M-0127, ESCOs may sell only guaranteed-savings, 5%-capped fixed, or compliant renewable offers—and zero ESCOs are approved to serve low-income EAP customers.',
      src: [['N.Y. GBL §349-d', 'https://www.nysenate.gov/legislation/laws/GBS/349-D'], ['NY PSC Case 15-M-0127', 'https://documents.dps.ny.gov/public/MatterManagement/CaseMaster.aspx?MatterCaseNo=15-M-0127']],
    },
  };
  const oftenHtml = (st) => OFTEN[st] ? `${OFTEN[st].text} <span class="note">Sources: ${OFTEN[st].src.map(([t, h]) => ext(h, esc(t))).join(' · ')}</span>` : '';
  // On average, switchers pay more (the states that measure it).
  const LOSSES = {
    MA: 'Massachusetts households on suppliers lost a net $87.4 million from July 2024 to June 2025 compared with basic service, the Attorney General found.',
    IL: 'Illinois households on suppliers paid about $206 million more than the utilities\' price in a year (June 2025 to May 2026), the ICC found.',
  };
  // What households paid per kWh, all in (supply, delivery, fees and the utility's taxes; suppliers' customers included),
  // EIA Electric Power Monthly Table 5.6.B (DECISIONS 40). The rough split of a bill subtracts a supply price from it.
  // data/state-averages.json, loaded by render(). Each state: { cents, checked }.
  let ALL_IN = null;
  const TX_TAX = 'https://texas.public.law/statutes/tex._tax_code_section_151.317';
  const STATE_NAMES = { TX: 'Texas', MA: 'Massachusetts', OH: 'Ohio', IL: 'Illinois', PA: 'Pennsylvania', MD: 'Maryland', DC: 'the District of Columbia', RI: 'Rhode Island', CT: 'Connecticut', NJ: 'New Jersey', ME: 'Maine', MI: 'Michigan', VA: 'Virginia', DE: 'Delaware', NH: 'New Hampshire', NY: 'New York', CA: 'California', AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CO: 'Colorado', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NM: 'New Mexico', NC: 'North Carolina', ND: 'North Dakota', OK: 'Oklahoma', OR: 'Oregon', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', UT: 'Utah', VT: 'Vermont', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };
  // Outside Texas: the whole bill, roughly, at a supply price (cents per kWh) and a year's kWh.
  function billHtml(st, supplyCents, kwh) {
    const head = 'Your bill is more than this: <b>delivery, taxes and fees are on top, and they\'re the same whoever you buy from.</b>';
    const a = ALL_IN.states[st].cents, x = C.billSplit(a, supplyCents, kwh);
    if (!x) return head;
    return `${head} Roughly (this company's delivery charges aren't collected yet): ${STATE_NAMES[st]} households paid ${a.toFixed(2)}¢ per kWh all in (${ALL_IN.period}, ${ext(ALL_IN.src, 'EIA')}), so a month at your usage is about ${money((x.supply + x.other) / 12)}: ${money(x.supply / 12)} supply + about ${money(x.other / 12)} delivery, taxes and fees (${Math.round(x.share * 100)}% of the bill).${asof(`State average: ${D.line(ALL_IN.states[st])}`)}`;
  }
  // Outside Texas, where data/delivery-rates.json has the delivery company: the whole bill at the person's usage, an
  // average month over their 12 (supply at supplyCents + a monthly fee, delivery, statewide taxes). DECISIONS 43.
  // calMonths: each month's calendar month (1-12); default the next 12 months, or this month for one.
  function fullBill(dr, st, key, supplyCents, months, fee, calMonths) {
    const co = dr && dr.companies[key];
    if (!co || !(supplyCents > 0)) return null;
    const taxes = dr.states[st] ? dr.states[st].taxes : [];
    const cm = calMonths || (months.length === 12 ? order.map((m) => m + 1) : [new Date().getMonth() + 1]);
    const t = months.reduce((a, k, i) => { const b = C.monthBill(co, k, taxes, { month: cm[i], supply: (k * supplyCents) / 100 + (fee || 0) }); return { d: a.d + b.delivery, x: a.x + b.taxes }; }, { d: 0, x: 0 });
    const supply = months.reduce((a, k) => a + (k * supplyCents) / 100 + (fee || 0), 0);
    const n = months.length || 1;
    return { co, supply: supply / n, delivery: t.d / n, taxes: t.x / n, total: (supply + t.d + t.x) / n };
  }
  function fullBillText(b, st, name, dr) {
    const s = dr.states[st] || {};
    const parts = `${money(b.supply)} supply + ${money(b.delivery)} delivery${b.taxes ? ` + ${money(b.taxes)} state tax` : ''}`;
    const gap = b.co.status === 'partial' ? ` Not included: ${b.co.missing}.` : '';
    return { parts, gap, local: [s.taxNote, s.local].filter(Boolean).join(' ') };
  }
  const day = (x) => D.fmt(x) || x; // a source's own date, in words when it is a full one
  const deliveryDate = (co) => `Delivery charges: ${D.line(co)} · in effect from ${D.fmt(co.effective)}, next change due ${D.fmt(co.nextChange)}`;
  function fullBillHtml(b, st, name, dr) {
    const x = fullBillText(b, st, name, dr);
    return `<b>Your whole bill, a month on average: about ${money(b.total)}</b> = ${x.parts}. Delivery: ${esc(name)}, ${esc(b.co.schedule)} (${ext(b.co.sources[0], 'official price sheet')}), <b>the same whoever you buy from</b>.${esc(x.gap)} ${esc(x.local)}${asof(deliveryDate(b.co))}`;
  }
  const QUESTIONS = {
    best: 'Which option is best for my usage? Explain the trade-offs, and anything in the terms I should watch out for.',
    switch: 'Should I switch at all, or stay where I am? Use the price to compare where there is one, and consider how long offers last and what they renew at.',
    discounts: 'Which discounts, bill-help programs, or shutoff protections could my household qualify for based on the income limits and details below? Tell me what to apply for first and watch out for any supplier-choice restrictions.',
    traps: 'Explain, for my month-by-month usage, how bill credits, minimum-usage fees, short terms, monthly fees and variable or introductory prices in these options change what I would actually pay.',
    contract: 'I may already be on a contract with a cancellation fee. Help me work out when and whether to switch to one of these. Ask me for my current plan\'s terms and end date first.',
  };
  const DEFAULT_OPTS = { short: false, variable: false, prepaid: true, tou: true };
  const OPT_KEYS = Object.keys(DEFAULT_OPTS);
  const STORE = 'ppc:v1', HELP = 'ppc:help';
  const data = {};
  const store = load();
  const view = { st: 'TX', area: null, opts: { ...DEFAULT_OPTS }, all: false, q: 'best', offerC: '', offerF: '', offerS: '', pick: '' };
  let last = null; // the current view's makeModel(), for Copy for AI

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; }
  }
  // Only this browser keeps usage. Choices are kept too, for a returning visitor without a link.
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify({ st: view.st, area: view.area, opts: view.opts, months: readMonths(), annual: $('#annual').value, kind: store.kind || 'typical' })); } catch { /* private mode */ }
  }
  async function getJson(name) {
    if (!data[name]) data[name] = fetch('data/' + name).then((r) => { if (!r.ok) throw new Error(name + ': ' + r.status); return r.json(); });
    return data[name];
  }

  // ---------- the address (lab rule 21: choices in the query, never usage) ----------
  const URL_CFG = () => ({ states: CHOICE, questions: QUESTIONS, defaults: DEFAULT_OPTS, none: NONE });
  function applyParams(q) { U.decode(q, view, URL_CFG()); }
  function query() { return U.encode(view, URL_CFG()); }
  function syncUrl(push) {
    const u = location.pathname + query();
    if (u === location.pathname + location.search && !location.hash) return;
    history[push ? 'pushState' : 'replaceState'](null, '', u);
  }
  // The page's own address for the copied text: built from the query, never location.href.
  const pageUrl = () => location.origin + location.pathname + query();

  // ---------- usage ----------
  // The 12 months shown are the next 12 calendar months, so they can be matched with known rate periods.
  const start = new Date();
  start.setDate(1);
  start.setMonth(start.getMonth() + 1);
  const monthDates = Array.from({ length: 12 }, (_, i) => new Date(start.getFullYear(), start.getMonth() + i, 15));
  const order = monthDates.map((d) => d.getMonth());
  const monthName = (i) => `${MONTHS[monthDates[i].getMonth()]} ${monthDates[i].getFullYear()}`;

  function buildMonths() {
    $('#months').innerHTML = monthDates.map((d, i) => `<label>${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}<input type="number" min="0" max="20000" step="1" inputmode="numeric" data-i="${i}" aria-label="kWh in ${MONTHS[d.getMonth()]} ${d.getFullYear()}"></label>`).join('');
  }
  // Inputs are in next-12-months order; stored by calendar month (Jan..Dec) so a saved year still fits next year.
  function readMonths() {
    const byCal = Array(12).fill(0);
    document.querySelectorAll('#months input').forEach((el) => { byCal[order[+el.dataset.i]] = Math.max(0, Math.round(+el.value || 0)); });
    return byCal;
  }
  function writeMonths(byCal) {
    document.querySelectorAll('#months input').forEach((el) => { el.value = byCal[order[+el.dataset.i]] || ''; });
  }
  function usage() {
    const byCal = readMonths();
    const months = order.map((m) => byCal[m]);
    const kwh = months.reduce((a, b) => a + b, 0);
    const kind = store.kind === 'mine' || store.kind === 'bill' ? store.kind : 'typical';
    const line = `My electricity use (kWh), ${kind === 'mine' ? 'from my bills' : `a typical ${view.st === 'TX' ? 'Texas' : 'northern'} home's shape at ${kind === 'bill' ? 'a yearly total estimated from a bill in dollars, so approximate' : 'the yearly total I entered'}`}: ${months.map((k, i) => `${monthName(i)} ${k}`).join(', ')} (${kwh.toLocaleString('en-US')} kWh a year).`;
    return { byCal, months, kwh, kind, line };
  }
  function fillTypical() {
    const profile = view.st === 'TX' ? 'texas' : 'north';
    const raw = +$('#annual').value;
    const total = raw > 0 ? Math.max(120, Math.min(60000, raw)) : 12000;
    writeMonths(C.profileMonths(total, profile));
    store.kind = 'typical';
  }
  // The typical shape again (a new state, or a saved visit), still marked as an estimate if a bill gave the total.
  function reshape() {
    const kind = store.kind;
    fillTypical();
    if (kind === 'bill') store.kind = 'bill';
  }
  // A bill in dollars, turned into a year's kWh. The dollars stay in the box: never saved, copied or put in the address.
  const BILL_NOTE = $('#billNote').textContent;
  async function fromBill() {
    const dollars = +$('#bill').value;
    const box = $('#billNote');
    if (!(dollars > 0)) { box.textContent = BILL_NOTE; return; }
    const seq = ++billSeq;
    const st = view.st, avg = await getJson('state-averages.json');
    if (seq !== billSeq || st !== view.st) return;
    const a = avg.states[st], m = $('#billMonth').value;
    const y = a && C.yearFromBill(dollars, a.cents, m === '' ? null : +m, st === 'TX' ? 'texas' : 'north');
    if (!y) { box.textContent = "We don't have an average price for your state, so type your kWh instead."; return; }
    const year = Math.max(120, Math.min(60000, y.year));
    $('#annual').value = year;
    fillTypical();
    store.kind = 'bill';
    const months = m === '' ? 'a usual month' : MONTHS[+m];
    box.innerHTML = `<b>Estimate:</b> $${dollars.toLocaleString('en-US')} in ${months} is about ${y.monthKwh.toLocaleString('en-US')} kWh, or about ${year.toLocaleString('en-US')} kWh a year. It uses ${esc($('#state').selectedOptions[0].textContent)}'s average price, ${a.cents}¢ per kWh with delivery and taxes (${ext(avg.src, 'EIA')}). Your price may be different. Your bill shows the real kWh: type it above to correct this.${asof(D.line(a))}`;
  }
  let billSeq = 0;
  function scaleAnnual() {
    const raw = +$('#annual').value;
    if (!(raw > 0)) return;
    const total = Math.max(120, Math.min(60000, raw));
    if (store.kind === 'mine') {
      const cur = readMonths();
      const sum = cur.reduce((a, b) => a + b, 0);
      if (sum > 0) {
        writeMonths(cur.map((k) => Math.max(0, Math.round((k * total) / sum))));
        return;
      }
    }
    fillTypical();
  }
  function usageSummary(u) {
    $('#usageSummary').textContent = u.kind === 'mine' ? `Your 12 months (${u.kwh.toLocaleString('en-US')} kWh): edit` : u.kind === 'bill' ? 'Estimated from your bill: enter your 12 months instead' : 'Typical home: enter your 12 months instead';
  }

  // ---------- delivery company ----------
  async function setupArea() {
    const st = view.st;
    const sel = $('#area');
    let opts;
    if (st === 'TX') opts = TX_AREAS.map((a) => [a.key, a.name]);
    else {
      const d = await getJson('default-rates.json');
      opts = d.states.find((x) => x.state === st).utilities.map((u) => [u.key, u.name]);
    }
    opts.push([NONE, CHOICE[st].none]);
    sel.innerHTML = opts.map(([k, n]) => `<option value="${esc(k)}">${esc(n)}</option>`).join('');
    if (view.area && opts.some(([k]) => k === view.area)) sel.value = view.area;
    view.area = sel.value;
    const a = TX_AREAS.find((x) => x.key === view.area);
    $('#areaNote').textContent = st === 'TX' && a ? `Serves ${a.where}.` : '';
    $('#faqChoice').innerHTML = `${esc(CHOICE[st].where)} ${esc(CHOICE[st].text)} <span class="note">Sources: ${CHOICE[st].src.map(([t, h]) => ext(h, esc(t))).join(' · ')}</span>`;
  }

  // ---------- shared pieces ----------
  const flagHtml = (fs) => fs.map(([cls, text, title]) => `<span class="flag ${cls}"${title ? ` title="${esc(title)}"` : ''}>${esc(text)}</span>`).join(' ');
  const flagText = (fs) => fs.map((f) => f[1]).join('; ');
  // The date line every entry carries (lab rule 38; lib/dates.js).
  const asof = (t) => `<span class="asof">${esc(t)}</span>`;
  const ageHtml = (age, of) => `<p id="listDate"${age.old ? ' class="unk"' : ' class="note"'}>${of || ''}${esc(age.text)}${age.old ? ` <b>${esc(age.warning)}</b>` : ''}</p>`;
  const ageText = (age) => `${age.text}${age.old ? ' ' + age.warning : ''}`;
  const kicker = (t) => `<p class="kicker">${t}</p>`;
  function switchText(st, extra) {
    if (st === 'TX') return 'In most of Texas you must pick a supplier (a retail electric provider); there\'s no utility price to fall back on. So the question is which plan, and when. On a fixed contract, leaving early usually costs its cancellation fee: check your end date (on your bill) and switch near it. If you do nothing when it ends, you move to a month-to-month price that\'s usually higher. ' + OFTEN.TX.short;
    const agg = { MA: ' Your town may also run a town program (municipal aggregation); compare its price the same way.', OH: ' Your community may run a government aggregation program; compare its price the same way.', IL: ' Your town may run a municipal aggregation program; compare its rate with the calculator.', RI: ' Your town may run a municipal aggregation program; compare its price the same way.' }[st] || '';
    return `You can keep the utility's standard price or buy from a supplier, and on average people who switch pay more. Switching makes sense only when a <b>fixed</b> price is below the price to compare for the <b>whole term</b>, with no or a low cancellation fee, and you check again before it ends: many offers then renew at a higher variable price.${agg}${OFTEN[st] ? ' ' + OFTEN[st].short : ''}${view.area === 'ameren-il' ? ' ' + OFTEN.IL.ameren : ''} <span class="note">${LOSSES[st] || 'Massachusetts and Illinois, which measure it, find switchers pay more on average.'}${extra ? ' ' + extra : ''}</span>`;
  }
  const plain = (h) => String(h).replace(/<[^>]+>/g, '');
  // Selecting an offer (lab rule: in the address as &pick=, a new history entry).
  const pickBtn = (id, on) => `<button type="button" class="pick${on ? ' on' : ''}" data-pick="${esc(id)}" aria-pressed="${on ? 'true' : 'false'}">${on ? 'Selected' : 'Select'}</button>`;
  // The "Should I switch?" box: the verdict for the selected offer first, the general advice behind an expander.
  function verdictHtml(v, st, extra) {
    return `<div class="card switch">${kicker('Should I switch?')}<div id="verdictBody">${verdictBody(v)}</div><details class="why-more"><summary>Why most people who switch pay more</summary><p>${switchText(st, extra)}</p></details></div>`;
  }
  const verdictBody = (v) => `<p class="verdict ${esc(v.kind)}"><b>${esc(v.headline)}.</b></p><ul class="why">${v.reasons.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
  const verdictLines = (v) => [{ mine: true, text: `Verdict: ${v.headline}.` }, ...v.reasons.map((r) => ({ mine: true, text: r }))];
  // How often the standard price changes, from the length of its latest posted period.
  function resetText(util, term) {
    const p = [...(util.periods || [])].filter((x) => x.from && x.to).sort((a, b) => b.from.localeCompare(a.from))[0];
    if (!p) return util.note ? util.note.replace(/^The utility's current SOS price; /, 'The ' + term + ': ') : '';
    const n = Math.round((new Date(p.to) - new Date(p.from)) / (30.44 * 864e5));
    const every = n <= 1 ? 'every month' : n <= 3 ? 'about every 3 months' : n <= 8 ? `about every ${n} months` : 'about once a year';
    return `${util.name}'s ${term} changes ${every} (the latest runs ${D.range(p.from, p.to)}), so a fixed offer that saves now may not later.`;
  }

  // ---------- What can I change? (lib/guide.js, DECISIONS 45) ----------
  // The answers and household size are personal: kept in memory only, never in the address, storage or a link.
  const answers = { contract: null, fixed: null, help: null };
  const household = { people: null, children: 0, young: false };
  let guide = null; // the current view's guide context
  const SHOP = {
    PA: { name: 'PAPowerSwitch', url: 'https://www.papowerswitch.com/' },
    MD: { name: 'the Maryland PSC\'s supplier list', linkText: 'Maryland PSC: electric choice', url: 'https://www.psc.state.md.us/electricchoice/' },
    CT: { name: 'EnergizeCT\'s rate board', linkText: 'EnergizeCT (rate board)', url: 'https://www.energizect.com/' },
    NJ: { name: 'the Board of Public Utilities\' supplier lists', linkText: 'NJ BPU: shopping for energy', url: 'https://www.nj.gov/bpu/commercial/shopping.html' },
    ME: { name: 'the Public Advocate\'s electricity supply page', linkText: 'Maine OPA: electricity supply', url: 'https://www.maine.gov/meopa/electricity/electricity-supply' },
    IL: { name: 'Plug In Illinois', url: 'https://plugin.illinois.gov/your-available-choices/offers-begin.html' },
    DE: { name: 'the Delaware PSC\'s supplier list', linkText: 'DE PSC: Customer Electric Choice', url: 'https://depsc.delaware.gov/customer-electric-choice/' },
    NH: { name: 'NH DOE\'s Shop for Electricity', linkText: 'NH DOE: Shop for Electricity', url: 'https://www.energy.nh.gov/engyapps/ceps/shop.aspx' },
    NY: { name: 'NY DPS Power to Choose', linkText: 'NY Power to Choose', url: 'https://documents.dps.ny.gov/PTC/home' },
  };
  const EXCEPT = {
    TX: 'City-owned utilities and most co-ops have no choice of supplier.',
    MA: 'Towns with their own light plant have no choice of supplier.',
    OH: 'Co-ops and city power systems have no choice, nor do households on PIPP Plus.',
    IL: 'City utilities and co-ops have no choice of supplier; individual suppliers can\'t enroll LIHEAP (past 12 months), PIPP or Ameren ESD households (town aggregation can).',
    PA: 'Co-ops and borough or city utilities have no choice of supplier, nor do CAP customers at PECO, PPL, Duquesne Light or FirstEnergy PA.',
    MD: 'Households on OHEP energy assistance (EUSP/MEAP/RCAP) can\'t use an unapproved supplier, and zero suppliers are approved statewide under Pub. Util. §4-308.',
    DC: '',
    RI: 'A town or district utility other than RI Energy has no choice of supplier.',
    CT: 'Town utilities have no choice of supplier.',
    NJ: 'Town utilities and co-ops have no choice of supplier.',
    ME: 'Co-ops, town utilities and island utilities have no choice of supplier.',
    DE: 'Delaware Electric Cooperative and the 9 municipal utilities have no supplier choice.',
    NH: 'The 5 municipal utilities have no choice; NHEC co-op and EAP customers DO have choice.',
    NY: 'The 47 municipal utilities, 4 co-ops, and low-income EAP households cannot use standard ESCOs.',
  };
  const QS = (st) => (NOCHOICE.has(st) ? (x) => x.filter((q) => q[0] === 'help') : (x) => x)([
    ['contract', st === 'TX' ? 'Are you on a fixed-price contract now?' : 'Are you on a supplier contract now?', [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']], st === 'TX' ? 'Your bill shows the plan and when it ends.' : 'Check the supply section of your bill: another company\'s name there means you are.'],
    ['fixed', 'Do you want a price that can\'t change?', [['yes', 'Yes'], ['no', 'Doesn\'t matter']], ''],
    ['help', 'Is your household income low enough that you might get help with the bill?', [['yes', 'Maybe yes'], ['no', 'No'], ['unsure', 'Not sure']], 'We don\'t ask your income. The programs and their limits are linked below.'],
  ]);
  const SHORT = { MA: 'basic service', PA: 'price to compare', OH: 'standard service offer', IL: 'price to compare', MD: 'standard offer service', DC: 'Standard Offer Service', RI: 'Last Resort Service', ME: 'Standard Offer', CT: 'Standard Service', NJ: 'price to compare', DE: 'Standard Offer Service', NH: 'Default Service', NY: 'monthly utility supply' };
  // States whose offer list is collected in the ma-offers.json shape ({ utilities: [{ utility, offers: [...] }] }).
  const OFFER_SRC = {
    MA: { file: 'ma-offers.json', site: 'energyswitchma.gov', url: 'https://www.energyswitchma.gov/', by: 'Massachusetts DOER', reset: 'Basic service changes every February and August.', listNote: 'Town programs (municipal aggregation) vary by town and aren\'t shown; check your town\'s.', caveats: ['Town programs (municipal aggregation) vary by town and aren\'t included.'] },
    DC: { file: 'dc-offers.json', site: 'DC Power Connect', url: 'https://search.dcpowerconnect.com/search-offers', by: 'DC Public Service Commission', reset: 'Pepco\'s Standard Offer Service price resets every June 1 (summer and winter prices).', listNote: 'Cancellation fees are as each offer lists them on DC Power Connect; read the contract before signing.', caveats: ['Pepco\'s Procurement Cost Adjustment, a small true-up on Standard Offer Service bills, isn\'t included in its price (see the note).'] },
    RI: { file: 'ri-offers.json', site: 'Empower RI', url: 'https://www.ri.gov/app/dpuc/empowerri/rate_card', by: 'Rhode Island Division of Public Utilities and Carriers', reset: 'Last Resort Service resets every April 1 and October 1.', listNote: 'Empower RI lists fixed offers of 3 months or longer. A cancellation fee is shown only where the supplier\'s note states it; Rhode Island caps it at $50.', caveats: ['Town community electricity programs (aggregation) vary by town and aren\'t included.'] },
  };
  // States where offers aren't collected: the standard price, and an offer typed into "Check an offer".
  const CALC = new Set(['PA', 'MD', 'ME', 'CT', 'NJ', 'DE', 'NH', 'NY']);
  // Calculator states whose official offer list can't be read politely (blocked or no feed): link out instead (DECISIONS 46).
  const NOLIST = new Set(['ME', 'CT', 'NJ', 'DE', 'NH', 'NY']);
  // States where households can't choose a supplier: the utility's own price, its optional plans and help (DECISIONS 46).
  const NOCHOICE = new Set(['MI', 'VA', 'CA', 'AL', 'AK', 'AZ', 'AR', 'CO', 'FL', 'GA', 'HI', 'ID', 'IN', 'IA', 'KS', 'KY', 'LA', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NM', 'NC', 'ND', 'OK', 'OR', 'SC', 'SD', 'TN', 'UT', 'VT', 'WA', 'WV', 'WI', 'WY']);
  // An offer's cancellation fee (MA, DC, RI), and as a short phrase.
  const maFee = (x) => O.parseFee(x.earlyTermination, +String(x.term || '').replace(/\D+/g, '') || 0);
  const cancelText = (x) => O.feeText(maFee(x), 'terms');
  const amountHtml = (x, unit) => (x == null ? '' : `: <b class="${x >= 0 ? 'save' : 'cost'}">${x >= 0 ? 'saves about' : 'costs about'} ${money(Math.abs(x))} ${unit || 'a year'}</b>`);
  const amountText = (x, unit) => (x == null ? '' : ` (${x >= 0 ? 'saves about' : 'costs about'} ${A.dollars(Math.abs(x))} ${unit || 'a year'})`);
  function discTag(e) {
    const tags = [];
    if (e.kind === 'note') tags.push('<span class="flag info">Protection / rule</span>');
    else {
      const solar = /solar/i.test(e.name || '') || /solar/i.test(e.id || '');
      tags.push(solar ? '<span class="flag good">Community solar</span>' : '<span class="flag good">Bill help</span>');
      if (e.blocksChoice) tags.push('<span class="flag bad">Can\'t use supplier</span>');
    }
    const cm = G.childMatch(e, household.children, household.young);
    if (cm) tags.push(`<span class="flag child">${esc(cm.label)}</span>`);
    return tags.join(' ');
  }
  function cardLimitsHtml(st, e) {
    const lim = G.cardLimits(st, `${e.name || ''} ${e.text || ''}`, household.people);
    if (!lim) return '';
    return `<p class="disc-income"><b>In dollars (${esc(lim.who)}):</b> ${esc(lim.items.join(' · '))}</p>`;
  }
  function householdRefHtml(st) {
    const bm = G.incomeBenchmarks(st, household.people);
    const notes = [];
    if (household.people && household.children >= household.people) {
      notes.push('Count children in total people in your home (for example, 1 adult + 2 children = 3 people).');
    }
    if (household.children > 0 || household.young) {
      notes.push('Programs with child/family badges below offer priority enrollment, extra shutoff protection, or categorical eligibility (WIC, TANF, school lunch).');
    }
    return `<p class="hh-ref note"><b>${esc(bm.text)}</b>${notes.length ? ' ' + esc(notes.join(' ')) : ''}</p>`;
  }
  const wordsHtml = (...es) => {
    const w = G.words(es.map((e) => `${e.name} ${e.text}`).join(' '));
    return w.length ? `<p class="note words">${w.map((x) => `<b>${esc(x.term)}:</b> ${esc(x.means)}.`).join(' ')}</p>` : '';
  };
  function discountsHtml(g) {
    const helps = g.helpEntries || [];
    const notes = g.noteEntries || [];
    const items = [...helps, ...notes];
    if (!items.length) return '';
    const blocks = helps.find((e) => e.blocksChoice);
    const openAllHelp = answers.help === 'yes' || answers.help === 'unsure';
    const collapseAll = answers.help === 'no';
    const countParts = [];
    if (helps.length) countParts.push(`${helps.length} ${helps.length === 1 ? 'program' : 'programs'}`);
    if (notes.length) countParts.push(`${notes.length} ${notes.length === 1 ? 'protection' : 'protections'}`);
    const peopleOpts = [['', '1–2 people (default)'], ...Array.from({ length: 10 }, (_, k) => [String(k + 1), `${k + 1} ${k === 0 ? 'person' : 'people'}`])]
      .map(([v, t]) => `<option value="${v}"${String(household.people || '') === v ? ' selected' : ''}>${t}</option>`).join('');
    const childOpts = [['0', '0 (none)'], ['1', '1 child'], ['2', '2 children'], ['3', '3 children'], ['4', '4+ children']]
      .map(([v, t]) => `<option value="${v}"${String(household.children) === v ? ' selected' : ''}>${t}</option>`).join('');
    const cards = items.map((e, i) => {
      const open = openAllHelp ? e.kind === 'help' : collapseAll ? false : i === 0 && e.kind === 'help';
      const primaryLabel = e.kind === 'note' ? 'Official rule / source' : 'Apply / program info';
      const srcLink = e.source && e.source !== e.url ? ` · ${ext(e.source, 'Official source')}` : '';
      return `<details class="disc-item" data-idx="${i}" data-kind="${esc(e.kind)}"${open ? ' open' : ''}>
        <summary><span class="disc-tags">${discTag(e)}</span> <b>${esc(e.name)}</b>${asof(D.line(e))}</summary>
        <div class="disc-body"><div class="disc-lim">${cardLimitsHtml(g.st, e)}</div><p>${esc(e.text)}</p>${wordsHtml(e)}<p class="disc-links">${ext(e.url, esc(primaryLabel))}${srcLink}</p></div>
      </details>`;
    }).join('');
    const allOpen = items.every((e, i) => (openAllHelp ? e.kind === 'help' : collapseAll ? false : i === 0 && e.kind === 'help'));
    return `<section class="discounts${openAllHelp ? ' focus' : ''}" id="discountsBox" aria-labelledby="discTitle">
      <div class="disc-head"><h3 id="discTitle">Discounts, bill help &amp; shutoff protections</h3><span class="note">${esc(countParts.join(' · '))}</span><button type="button" class="ghost small" id="toggleDiscounts">${allOpen ? 'Collapse all' : 'Expand all'}</button></div>
      <div class="hh-bar" aria-label="Household size for income limits">
        <label>People in home (total)<select id="hhPeople">${peopleOpts}</select></label>
        <label>Children (under 18)<select id="hhChildren">${childOpts}</select></label>
        <label class="inline hh-young"><input type="checkbox" id="hhYoung"${household.young ? ' checked' : ''}> Any child under age 6</label>
        <span class="note hh-priv">Stays on this page only—never saved or put in the address.</span>
      </div>
      <div id="hhRefBox" aria-live="polite">${householdRefHtml(g.st)}</div>
      ${blocks ? `<p class="callout disc-bar"><b>Supplier restriction:</b> On ${esc(blocks.short || blocks.name)}, you can't choose a competitive supplier—apply before signing a supplier contract.</p>` : ''}
      <div class="disc-list">${cards}</div>
    </section>`;
  }
  // "I'm facing a shutoff": from entries we hold, each with its own date.
  function shutoffHtml(opts, st, area) {
    const name = $('#state').selectedOptions[0].textContent;
    const util = area && area !== NONE ? $('#area').selectedOptions[0].textContent : '';
    const h = G.shutoffHelp(opts, st, area);
    const tel = (n) => `<a href="tel:${n.replace(/-/g, '')}">${esc(n)}</a>`;
    const unchecked = [...h.rules, ...h.help].some((e) => D.line(e) === D.NONE);
    const who = st === 'TX' && util ? "the company that bills you (your electricity provider, not the delivery company)" : util ? `the company on the notice (${util}, if it bills you)` : 'the company on the notice';
    return `<ol>
      <li><b>Call ${esc(who)} today.</b> Its number is on the notice. Ask for a payment plan, and for the date the power would go off. Say so if someone at home is ill, uses medical equipment, is a baby or is older. Write down who you spoke to and what they agreed.</li>
      <li><b>Ask what help you can get now.</b> An aid agency that promises to pay can sometimes stop a shutoff.${h.phones.length ? ` Numbers from the entries below:<ul>${h.phones.map((p) => `<li>${tel(p.number)} <span class="note">from "${esc(p.e.short || p.e.name)}"</span>${asof(D.line(p.e))}</li>`).join('')}</ul>` : ''}</li></ol>
      ${unchecked ? `<p class="callout">"${D.NONE}" means nobody has confirmed that entry with its official source. Open its link or call before you rely on it.</p>` : ''}
      <h3>What protects you in ${esc(name)}</h3>
      ${util ? '' : '<p class="note">These rules may not cover a co-op or city utility. Ask yours what it follows.</p>'}
      ${h.rules.length ? `<ul class="plain">${h.rules.map((e) => `<li><b>${esc(e.name)}</b>${asof(D.line(e))}${esc(e.text)} ${e.checked ? ext(e.source || e.url, 'The official rule') : ext(e.url, 'Official site')}</li>`).join('')}</ul>` : `<p>We don't have ${esc(name)}'s shutoff rules yet. That doesn't mean there are none: ask the company, or your state's utility commission.</p>`}
      <h3>Help paying in ${esc(name)}</h3>
      ${h.help.length ? `<ul class="plain">${h.help.map((e) => `<li><b>${esc(e.name)}</b>${asof(D.line(e))}${esc(e.text)} ${ext(e.url, 'How to apply')}</li>`).join('')}</ul>` : '<p>We have no program listed for urgent bills here.</p>'}
      ${wordsHtml(...h.rules, ...h.help)}
      ${h.more > 0 && util ? `<p class="note">${h.more} more ${h.more === 1 ? 'program is' : 'programs are'} under "Discounts, bill help &amp; shutoff protections" below.</p>` : ''}`;
  }
  function updateDiscounts() {
    if (!guide) return;
    const items = [...(guide.helpEntries || []), ...(guide.noteEntries || [])];
    const refBox = $('#hhRefBox');
    if (refBox) refBox.innerHTML = householdRefHtml(guide.st);
    document.querySelectorAll('#discountsBox details.disc-item').forEach((el) => {
      const e = items[+el.dataset.idx];
      if (!e) return;
      const tagsEl = el.querySelector('.disc-tags');
      if (tagsEl) tagsEl.innerHTML = discTag(e);
      const limEl = el.querySelector('.disc-lim');
      if (limEl) limEl.innerHTML = cardLimitsHtml(guide.st, e);
    });
  }
  function nextStepInner(step) {
    const helpSummary = answers.help === 'no' && guide && guide.noChoice ? ' (Bill-help programs remain collapsed below if you want to check them later.)' : '';
    return `<p class="kicker">Your best next step</p><p><b>${esc(step.text)}</b>${step.url ? ` ${ext(step.url, esc(step.linkText || 'Go'))}` : ''}${helpSummary ? ` <span class="note">${esc(helpSummary)}</span>` : ''}</p>`;
  }
  function optionsListInner(opts) {
    return opts.map((o) => `<li><b>${esc(o.title)}</b>${amountHtml(o.amount, o.unit)}${o.amountNote ? ` <span class="note">${esc(o.amountNote)}</span>` : ''}<br>${esc(o.text)}${o.url ? ` ${ext(o.url, esc(o.linkText || 'More'))}` : ''}${o.asOf ? asof(o.asOf) : ''}</li>`).join('');
  }
  function syncToggleLabel() {
    const btn = $('#toggleDiscounts');
    if (!btn) return;
    const items = [...document.querySelectorAll('#discountsBox details.disc-item')];
    btn.textContent = items.length && items.every((d) => d.open) ? 'Collapse all' : 'Expand all';
  }
  function guideHtml(g) {
    if (g.statewideOnly) {
      return `<h2 id="guideTitle">Statewide bill help &amp; protections</h2>
        <p class="note">${esc(g.statewideIntro)}</p>
        ${discountsHtml(g)}`;
    }
    const step = G.nextStep(g.step());
    const opts = g.options();
    const qs = QS(g.st).map(([k, q, choices, hint]) => `<fieldset><legend>${esc(q)}</legend>${choices.map(([v, t]) => `<label class="inline"><input type="radio" name="g-${k}" value="${v}"${answers[k] === v ? ' checked' : ''}> ${esc(t)}</label>`).join(' ')}${hint ? `<span class="note">${esc(hint)}</span>` : ''}</fieldset>`).join('');
    return `<h2 id="guideTitle">What can I change?</h2>
      <div class="two"><p><b>${g.noChoice ? 'Your utility' : 'The delivery company'}: ${esc(g.utilName)}.</b> ${g.noChoice ? 'It delivers the electricity and, here, sells it too.' : 'It owns the wires and meter and sends the delivery charges.'} You can't change it: it comes with your address (move, and it's whoever serves the new one). ${g.shareHtml}</p>
      <p><b>The supplier</b> sells the electricity itself. ${g.supplierHtml} ${esc(EXCEPT[g.st] || '')}</p></div>
      <form class="qs" id="guideQs">${qs}<p class="note">Your answers stay on this page: they aren't saved or put in the address.</p></form>
      <div class="card next" id="guideNext" aria-live="polite">${nextStepInner(step)}</div>
      <h3>Your options</h3><ul class="options" id="guideOptions">${optionsListInner(opts)}</ul>
      ${discountsHtml(g)}
      ${g.jumpsHtml ? `<details class="why-more"><summary>${g.st === 'TX' ? 'Why do month-to-month prices change?' : 'Why does the standard price jump?'}</summary>${g.jumpsHtml}</details>` : ''}`;
  }
  function guideRender() {
    const box = $('#guide');
    if (!guide) { box.innerHTML = ''; box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = guideHtml(guide);
  }
  // In-place update for radio answers or calculator keystrokes: keeps open <details> and focus intact.
  function guideUpdate(syncDiscounts) {
    if (!guide || guide.statewideOnly) return;
    const nextEl = $('#guideNext');
    if (nextEl) nextEl.innerHTML = nextStepInner(G.nextStep(guide.step()));
    const optsEl = $('#guideOptions');
    if (optsEl) optsEl.innerHTML = optionsListInner(guide.options());
    if (syncDiscounts) {
      const dbox = $('#discountsBox');
      if (dbox) {
        const wantHelp = answers.help === 'yes' || answers.help === 'unsure';
        dbox.classList.toggle('focus', wantHelp);
        if (wantHelp) {
          dbox.querySelectorAll('details.disc-item[data-kind="help"]').forEach((d) => { d.open = true; });
        } else if (answers.help === 'no') {
          dbox.querySelectorAll('details.disc-item[data-kind="help"]').forEach((d) => { d.open = false; });
        }
        syncToggleLabel();
      }
    }
  }
  // Dedicated Copy for AI block for discounts, bill help & shutoff protections (with dollar income limits).
  function hasPersonalHousehold() { return household.people != null || household.children > 0 || household.young; }
  function discountBlock(g) {
    if (!g) return null;
    const items = [...(g.helpEntries || []), ...(g.noteEntries || [])];
    if (!items.length) return null;
    const personal = hasPersonalHousehold();
    const hhDesc = [];
    if (household.people) hhDesc.push(`${household.people} ${household.people === 1 ? 'person' : 'people'} in household`);
    if (household.children) hhDesc.push(`${household.children}${household.children >= 4 ? '+' : ''} ${household.children === 1 ? 'child' : 'children'} under 18${household.young ? ' (including under age 6)' : ''}`);
    const bm = G.incomeBenchmarks(g.st, household.people);
    const lines = [
      personal ? { mine: true, text: `My household: ${hhDesc.join(', ')}.` } : '',
      personal ? { mine: true, text: bm.text } : bm.text,
    ];
    for (const e of items) {
      const lim = G.cardLimits(g.st, `${e.name || ''} ${e.text || ''}`, household.people);
      const cm = G.childMatch(e, household.children, household.young);
      const prefix = e.kind === 'note' ? 'Protection / rule' : 'Bill help';
      const restrict = e.blocksChoice ? ' [Can\'t use competitive supplier while enrolled]' : '';
      const base = `- ${prefix}: ${e.name}${restrict} [${D.line(e)}]: ${e.text}${e.url ? ' ' + e.url : ''}`;
      if (personal) {
        lines.push(base);
        const extra = [lim ? lim.text : '', cm ? `Relevant to children: ${cm.label}.` : ''].filter(Boolean).join(' ');
        if (extra) lines.push({ mine: true, text: `  ${extra}` });
      } else {
        lines.push(lim ? `${base} (${lim.text})` : base);
      }
    }
    return { heading: 'Discounts, bill help & shutoff protections', lines };
  }
  // For Copy for AI: everything worked out from usage or the answers is marked mine.
  function guideLines(g) {
    if (g.statewideOnly) return [];
    const step = G.nextStep(g.step());
    const said = Object.entries(answers).filter(([k, v]) => v && QS(g.st).some((q) => q[0] === k)).map(([k, v]) => `${QS(g.st).find((q) => q[0] === k)[1]} ${QS(g.st).find((q) => q[0] === k)[2].find((c) => c[0] === v)[1]}`);
    return [
      { mine: true, text: plain(`${g.noChoice ? 'Utility' : 'Delivery company'}: ${g.utilName} (can't be changed). ${g.shareHtml}`) },
      plain(`Supplier: ${g.supplierHtml}`),
      said.length ? { mine: true, text: `My answers: ${said.join(' ')}` } : '',
      ...g.options().map((o) => (o.amount != null || o.mine ? { mine: true, text: `- ${o.title}${amountText(o.amount, o.unit)}${o.asOf ? ` [${o.asOf}]` : ''}: ${o.text}${o.url ? ' ' + o.url : ''}` } : `- ${o.title}${o.asOf ? ` [${o.asOf}]` : ''}: ${o.text}${o.url ? ' ' + o.url : ''}`)),
      { mine: true, text: `Best next step: ${step.text}${step.url ? ' ' + step.url : ''}` },
      ...g.jumps.map((j) => `Why the standard price changes: ${j.text} (${j.by}, ${j.source})`),
      g.rangeText ? { mine: false, text: g.rangeText } : '',
    ];
  }
  const jumpsHtml = (js, range) => (js.length || range ? `<ul class="plain">${js.map((j) => `<li>${esc(j.text)} <span class="note">${ext(j.source, esc(j.by))}</span></li>`).join('')}</ul>${range ? `<p class="note">${esc(range)}</p>` : ''}` : '');
  const helpSummaryOption = (helps) => (helps.length ? [{ title: `Discounts & bill help (${helps.length} ${helps.length === 1 ? 'program' : 'programs'})`, text: `Includes ${helps.slice(0, 2).map((e) => e.short || e.name).join(' and ')}${helps.length > 2 ? `, plus ${helps.length - 2} more` : ''}. See the full details and official links below.` }] : []);
  const fmtDate = (iso) => { const d = new Date(iso + 'T12:00:00'); return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`; };

  // ---------- Texas ----------
  const tduSource = (t) => t.source.replace('PUCT', 'Public Utility Commission of Texas').replace('newest EFLs', 'the newest plan labels');
  function txPriced(d, area, months) {
    const tdu = d.tdu[area];
    return d.plans.filter((p) => p.tdu === area && p.terms).map((p) => {
      const y = C.yearCost(p.terms, months, tdu);
      const missed = [];
      for (const cr of p.terms.credits || []) {
        if (!cr.min) continue;
        const n = months.filter((k) => k < cr.min || (cr.max != null && k > cr.max)).length;
        if (n) missed.push({ amount: cr.amount, min: cr.min, max: cr.max, months: n });
      }
      const feeMonths = (p.terms.fees || []).map((f) => ({ ...f, months: months.filter((k) => k < f.below).length })).filter((f) => f.months);
      const kwh = months.reduce((a, b) => a + b, 0);
      return { p, total: y.total, per: y.months, avg: (y.total * 100) / kwh, missed, feeMonths };
    });
  }
  // [class, text, title]
  function txFlags(x) {
    const p = x.p, out = [];
    for (const m of x.missed) out.push(['bad', `Misses its $${m.amount} credit in ${m.months} of 12 months`, `This plan's price depends on a $${m.amount} bill credit at ${m.min.toLocaleString()}${m.max ? '–' + m.max.toLocaleString() : '+'} kWh. Your usage misses it in ${m.months} month(s).`]);
    if (!x.missed.length && (p.terms.credits || []).some((c) => c.min)) out.push(['warn', 'Depends on a bill credit', 'You get the bill credit every month at your usage, but a lower-usage month would lose it.']);
    for (const f of x.feeMonths) out.push(['bad', `$${f.amount} minimum-usage fee in ${f.months} month(s)`]);
    if (p.termMonths && p.termMonths < 12) out.push(['warn', `Only ${p.termMonths}-month term`, `Priced as if this rate held all year. After ${p.termMonths} months the rate is unknown.`]);
    if (p.rateType === 'Variable') out.push(['warn', 'Variable rate', 'The price can change any month.']);
    if (p.terms.tou) out.push(['warn', 'Time-of-use plan: the price depends on the hour', 'Priced at the share of use in each time period that the facts label assumes. Your own share may differ.']);
    if (p.prepaid) out.push(['info', 'Prepaid']);
    if (p.check && p.check.weak) out.push(['info', 'Weaker check', 'This label prints no delivery charges; its terms were checked with fitted ones, a weaker check.']);
    for (const c of p.terms.credits || []) if (!c.min && c.condition) out.push(['info', `Needs ${c.condition} for $${c.amount} credit`, `The price includes a $${c.amount} monthly credit that you get only with ${c.condition}.`]);
    return out;
  }
  function termsText(t) {
    const parts = [];
    if (t.base) parts.push(`base ${money2(t.base)}/month`);
    if (t.tou) parts.push('energy ' + t.tou.shares.map((s) => `${s.cents}¢ for ${Math.round(s.share * 100)}% of use`).join(', '));
    else if ((t.energy || []).length === 1) parts.push(`energy ${t.energy[0].cents}¢/kWh`);
    else parts.push('energy ' + t.energy.map((e) => `${e.cents}¢ for ${e.from}–${e.to == null ? '' : e.to} kWh`).join(', '));
    for (const c of t.credits || []) parts.push(c.min ? `$${c.amount} credit at ${c.min}${c.max ? '–' + c.max : '+'} kWh` : `$${c.amount} monthly credit${c.condition ? ' (' + c.condition + ')' : ''}`);
    for (const f of t.fees || []) parts.push(`$${f.amount} fee under ${f.below} kWh`);
    for (const c of t.perKwhCredits || []) parts.push(`${c.cents}¢/kWh credit at ${c.min}+ kWh`);
    return parts.join('; ');
  }
  const txTerm = (p) => (p.termMonths ? p.termMonths + ' months' : 'month to month');
  const txFee = O.texasFee;
  const txCancel = (p) => O.feeText(txFee(p));
  const txTou = (p) => (p.terms.tou ? ', time-of-use plan (the price depends on the hour)' : '');
  const txTraits = (x) => ({ noFee: txFee(x.p).kind === 'none', term: x.p.termMonths || 0, renew: x.p.renewablePct || 0, credit: (x.p.terms.credits || []).some((c) => c.min) });

  async function renderTexas(u) {
    const d = await getJson('texas-plans.json');
    const area = view.area, o = view.opts, months = u.months;
    const areaName = TX_AREAS.find((a) => a.key === area).name;
    const priced = txPriced(d, area, months);
    const shown = priced.filter((x) => (o.short || !(x.p.termMonths && x.p.termMonths < 12)) && (o.variable || x.p.rateType !== 'Variable') && (o.prepaid || !x.p.prepaid) && (o.tou || !x.p.terms.tou));
    shown.sort((a, b) => a.total - b.total);
    const ad = [...shown].sort((a, b) => a.p.csvCents[1] - b.p.csvCents[1]);
    const adRank = new Map(ad.map((x, i) => [x.p.id, i + 1]));
    const unpriced = d.plans.filter((p) => p.tdu === area && !p.terms);
    const tdu = d.tdu[area];
    const filterText = [o.short ? null : 'terms under 12 months hidden', o.variable ? null : 'variable rates hidden', o.prepaid ? null : 'prepaid hidden', o.tou ? null : 'time-of-use hidden'].filter(Boolean).join(', ') || 'none';
    // The answer
    let ans = '';
    const best = shown[0], adBest = ad[0];
    const age = O.listAge(d.updated, new Date());
    const pd = (p) => D.line(p, d); // a plan's date: the list is one download
    // The selected plan (default: the best for this usage), and the fallback with no contract: the cheapest month-to-month plan.
    const sel = best ? (view.pick && priced.find((x) => x.p.id === view.pick)) || best : null;
    const fallback = priced.filter((x) => !(x.p.termMonths > 1) && !x.p.prepaid && x.p.rateType !== 'Prepaid').sort((a, b) => a.total - b.total)[0] || null;
    const txName = (x) => `${x.p.rep} · ${x.p.product}`;
    let v = null;
    if (sel) {
      const catches = [];
      for (const c of sel.p.terms.credits || []) if (c.min && !sel.missed.length) catches.push(`your use stays at ${c.min.toLocaleString()}${c.max ? '–' + c.max.toLocaleString() : '+'} kWh every month: a month outside that loses its $${c.amount} bill credit`);
      if (sel.p.termMonths && sel.p.termMonths < 12) catches.push(`you shop again after ${sel.p.termMonths} months: the price after that is unknown`);
      v = V.texas({ sel: { name: txName(sel), total: sel.total, ...O.feeForVerdict(txFee(sel.p)), termMonths: sel.p.termMonths, catches }, best: { name: txName(best), total: best.total }, fallback: fallback && { name: txName(fallback), total: fallback.total }, start: monthDates[0] });
      for (const m of sel.missed) v.reasons.push(`At your usage it misses its $${m.amount} bill credit in ${m.months} of 12 months; that's counted in its cost.`);
      for (const f of sel.feeMonths) v.reasons.push(`Its $${f.amount} minimum-usage fee applies in ${f.months} month(s) at your usage; that's counted.`);
      v.reasons.push(OFTEN.TX.short);
    }
    if (sel) {
      const p = sel.p, f = txFlags(sel), isBest = sel === best;
      const dlv = p.terms.tduIncluded ? null : C.deliveryCost(tdu, months);
      const txSplit = dlv ? `<b>A month on average: about ${money(sel.total / 12)}</b> = ${money((sel.total - dlv) / 12)} the plan's own price + ${money(dlv / 12)} ${esc(areaName)}'s delivery charges, <b>the same whichever plan you pick</b>.${isBest ? '' : ` The best plan for you: about ${money(best.total / 12)} a month.`}${fallback && fallback !== sel ? ` The cheapest month-to-month plan: about ${money(fallback.total / 12)}.` : ''} No state sales tax on a home's electricity (${ext(TX_TAX, 'Tax Code §151.317')}); city taxes and fees vary and aren't included.` : '';
      ans += `<div class="side"><div class="card best">${kicker(isBest ? `Best for you in the ${esc(areaName)} area` : 'Your selection')}<p class="big"><b>${esc(p.rep)}</b> · ${esc(p.product)}</p>
        <p><b class="price">${money(sel.total)}</b> a year · ${sel.avg.toFixed(1)}¢ per kWh all in · ${txTerm(p)} · ${txCancel(p)}${p.renewablePct ? ` · ${p.renewablePct}% renewable` : ''}</p>
        ${ageHtml(age)}
        ${f.length ? `<p>${flagHtml(f)}</p>` : ''}${isBest ? '' : `<p class="note">Best for you: ${esc(best.p.rep)} · ${esc(best.p.product)}, ${money(best.total)} a year. ${pickBtn(best.p.id, false)}${asof(pd(best.p))}</p>`}<p class="note">${ext(p.efl, 'Facts label')}${p.enroll ? ' · ' + ext(p.enroll, 'Sign up with ' + esc(p.rep)) : ''} · delivery and its charges included, taxes not</p>${txSplit ? `<p class="note">${txSplit}</p>` : ''}</div>${verdictHtml(v, 'TX')}</div>`;
      const alts = O.pickAlts(shown, txTraits);
      ans += `<div class="side"><div class="card">${kicker('Other good options')}<ul class="alts">${alts.map((a) => `<li><b>${esc(a.why)}:</b> ${esc(a.x.p.rep)} · ${esc(a.x.p.product)}, ${money(a.x.total)} a year <span class="note">(+${money(a.x.total - best.total)}; ${txTerm(a.x.p)}, ${txCancel(a.x.p)}${txTou(a.x.p)})</span> ${pickBtn(a.x.p.id, a.x === sel)}${asof(pd(a.x.p))}</li>`).join('')}</ul>
        ${adBest && adBest.p.id !== best.p.id ? `<p class="note"><b>Careful:</b> the plan that looks cheapest on Power to Choose, ${esc(adBest.p.rep)} · ${esc(adBest.p.product)} (${adBest.p.csvCents[1]}¢ at exactly 1,000 kWh), would cost you ${money(adBest.total)} a year: <b>${money(adBest.total - best.total)} more</b>. ${pickBtn(adBest.p.id, adBest === sel)}${asof(pd(adBest.p))}</p>` : ''}</div></div>`;
    } else ans += `<div class="card">${kicker('No plans')}<p>No plans match these filters. Open the list below and include more kinds of plan.</p></div>`;
    // The list
    let html = `<p class="note">${shown.length} plans priced at ${u.kwh.toLocaleString()} kWh a year. Delivery for everyone: ${money2(tdu.monthly)} a month + ${tdu.perKwh}¢ per kWh (${esc(tduSource(tdu))}${tdu.asOf ? ', ' + esc(day(tdu.asOf)) : ''}). Taxes not included.${asof(`Delivery charges: ${D.line(tdu)}`)}${asof(`Plan list, from Power to Choose: ${D.line(d)}`)}</p>`;
    html += `<div class="filters">${[['short', 'Include terms under 12 months'], ['variable', 'Include variable rates'], ['prepaid', 'Include prepaid'], ['tou', 'Include time-of-use']].map(([k, t]) => `<label><input type="checkbox" data-o="${k}" ${o[k] ? 'checked' : ''}> ${t}</label>`).join('')}</div>`;
    const list = view.all ? shown : shown.slice(0, 25);
    html += '<div class="scroll-x"><table class="plans"><thead><tr><th>#</th><th>Plan</th><th class="n">Your year</th><th class="n">For you</th><th class="n">Advertised<br>at 1,000 kWh</th><th>Watch out</th></tr></thead><tbody>';
    list.forEach((x, i) => {
      const p = x.p;
      html += `<tr${x === sel ? ' class="sel"' : ''}><td class="n">${i + 1}<br>${pickBtn(p.id, x === sel)}</td><td><details><summary><b>${esc(p.rep)}</b> · ${esc(p.product)}<br><span class="note">${txTerm(p)} · ${esc(txCancel(p))}${p.renewablePct ? ' · ' + p.renewablePct + '% renewable' : ''}</span>${asof(pd(p))}</summary>
        <p class="note">${esc(termsText(p.terms))}. ${ext(p.efl, 'Facts label')}${p.enroll ? ' · ' + ext(p.enroll, 'Provider\'s sign-up page') : ''}</p>
        <div class="scroll-x"><table class="mini"><tr>${months.map((_, j) => `<th>${MONTHS[monthDates[j].getMonth()]}</th>`).join('')}</tr><tr>${months.map((k) => `<td>${k}</td>`).join('')}</tr><tr>${x.per.map((c) => `<td>${money(c)}</td>`).join('')}</tr></table></div>
        <p class="note">Our math: these terms give ${p.check.recomputed.join('¢, ')}¢ at 500, 1,000 and 2,000 kWh; the label says ${p.eflCents.join('¢, ')}¢.${p.csvMatchesEfl ? '' : ' The label differs from the price listed on Power to Choose, so one of them may be out of date.'}${p.tduGap1000 >= 0.05 ? ` This label uses older delivery charges than today's, so its advertised prices are about ${p.tduGap1000.toFixed(2)}¢ per kWh too low; it's priced here with today's.` : ''}${p.eflDate ? ` Label dated ${esc(day(p.eflDate))}.` : ''}</p></details></td>
        <td class="n">${money(x.total)}</td><td class="n">${x.avg.toFixed(1)}¢</td><td class="n">${p.csvCents[1]}¢ <span class="note">(#${adRank.get(p.id)})</span></td><td>${flagHtml(txFlags(x))}</td></tr>`;
    });
    html += '</tbody></table></div>';
    if (!view.all && shown.length > 25) html += `<button type="button" class="ghost" id="showAll">Show all ${shown.length}</button>`;
    const lure = ad.slice(0, 5);
    html += `<h3>The plans that look cheapest on Power to Choose</h3><p class="note">Power to Choose sorts by the price at exactly 1,000 kWh. Here's what those plans would cost you.</p><div class="scroll-x"><table class="plans"><thead><tr><th>Plan</th><th class="n">Advertised</th><th class="n">Your year</th><th class="n">Rank for you</th><th>Why</th></tr></thead><tbody>${lure.map((x) => `<tr><td><b>${esc(x.p.rep)}</b> · ${esc(x.p.product)}${asof(pd(x.p))}</td><td class="n">${x.p.csvCents[1]}¢</td><td class="n">${money(x.total)}</td><td class="n">#${shown.indexOf(x) + 1}</td><td>${flagHtml(txFlags(x)) || '<span class="note">Simple pricing</span>'}</td></tr>`).join('')}</tbody></table></div>`;
    if (unpriced.length) {
      const dips = unpriced.filter((p) => p.csvDip >= 2);
      html += `<details class="unpriced"><summary>${unpriced.length} plans in this area couldn't be priced${dips.length ? `, ${dips.length} of them with signs of a bill credit at 1,000 kWh` : ''}</summary><p class="note">Their facts label couldn't be downloaded or read, or the terms read from it didn't reproduce its own prices. They're left out rather than guessed.</p><ul>${unpriced.map((p) => `<li>${esc(p.rep)} · ${esc(p.product)}: advertised ${p.csvCents.join('¢ / ')}¢ at 500 / 1,000 / 2,000 kWh${p.csvDip >= 2 ? ' <span class="flag bad">1,000 kWh price far below the others: likely a bill credit</span>' : ''} · ${ext(p.efl, 'facts label')} <span class="note">(${esc(p.parseError)})</span>${asof(pd(p))}</li>`).join('')}</ul></details>`;
    }
    const top = shown.slice(0, 25);
    // What can I change? (DECISIONS 45)
    const gopts = await getJson('options.json');
    let g = null;
    if (best) {
      const dlvB = best.p.terms.tduIncluded ? null : C.deliveryCost(tdu, months);
      const cheapest = (f) => shown.filter(f).sort((a, b) => a.total - b.total)[0] || priced.filter(f).sort((a, b) => a.total - b.total)[0];
      const green = cheapest((x) => x.p.renewablePct >= 100);
      const tou = shown.filter((x) => x.p.terms.tou && x !== best).sort((a, b) => a.total - b.total)[0];
      const vsBest = (x) => best.total - x.total;
      const txHelps = G.entries(gopts, 'TX', area, 'help');
      const txNotes = G.entries(gopts, 'TX', area, 'note');
      g = {
        st: 'TX', utilName: areaName, jumps: [], rangeText: '', jumpsHtml: '',
        helpEntries: txHelps, noteEntries: txNotes,
        shareHtml: dlvB ? `At your usage its charges are about ${Math.round((dlvB / best.total) * 100)}% of your bill with the best plan: ${money(dlvB / 12)} of ${money(best.total / 12)} a month.` : '',
        supplierHtml: 'In Texas you must pick one (a retail electric provider): there\'s no utility price to fall back on.',
        options: () => {
          const out = [{ title: `The best plan for your usage: ${txName(best)}`, amount: null, mine: true, text: `About ${money(best.total)} a year, delivery included; ${txTerm(best.p)}, ${txCancel(best.p)}${txTou(best.p)}.`, asOf: pd(best.p) }];
          if (fallback && fallback !== best) out.push({ title: `No contract: ${txName(fallback)} (month to month)`, amount: vsBest(fallback), unit: 'a year vs the best plan', text: 'Its price can change any month. When a fixed contract ends and you do nothing, you roll to a month-to-month price, usually higher.', asOf: pd(fallback.p) });
          if (green && green !== best) out.push({ title: `Green: ${txName(green)} (100% renewable)`, amount: vsBest(green), unit: 'a year vs the best plan', text: `${txTerm(green.p)}, ${txCancel(green.p)}${txTou(green.p)}.`, asOf: pd(green.p) });
          if (tou) out.push({ title: `Time of use: ${txName(tou)}`, amount: vsBest(tou), unit: 'a year vs the best plan', amountNote: '(at the share of use its label assumes)', text: 'Cheaper at some hours, dearer at others: it pays only if you can move your use to the cheap hours.', asOf: pd(tou.p) });
          out.push(...helpSummaryOption(txHelps));
          const less = C.yearCost(best.p.terms, months, tdu).total - C.yearCost(best.p.terms, months.map((k) => k * 0.9), tdu).total;
          const dl = (u.kwh * 0.1 * tdu.perKwh) / 100;
          out.push({ title: 'Use less', amount: less, text: less > 0 ? `Using 10% less would save about ${money(less)} a year on the best plan, about ${money(dl)} of it in per-kWh delivery charges, which go down with use too.` : 'On the best plan, using 10% less would cost more: it would miss a bill credit. Pick a plan without one if you plan to cut back.' });
          return out;
        },
        step: () => ({ st: 'TX', answers, help: txHelps, tx: { best: { name: txName(best), total: best.total }, fallback: fallback && fallback !== best ? { name: txName(fallback), total: fallback.total } : null } }),
      };
    }
    const makeModel = () => ({
      intro: `Texas electricity plans for the ${areaName} delivery area, ranked by what a year would cost at my usage, from Power Plan Check (each plan's terms read from its Electricity Facts Label and checked against the label's own average prices).`,
      mine: [u.line],
      withheld: 'My usage, and the costs worked out from it, are left out; the plans are still in the order of what they would cost me.',
      blocks: [
        { heading: 'Summary', lines: [
          `Plan list: ${ageText(age)}`,
          `${shown.length} plans priced (filters: ${filterText}); ${unpriced.length} more in this area couldn't be priced and are left out.`,
          'Texas has no utility price to compare: in areas open to choice everyone picks a supplier (retail electric provider). The delivery company stays the same either way.',
          `Delivery charges, the same for every plan and included in the costs: ${money2(tdu.monthly)} a month + ${tdu.perKwh}¢ per kWh (${tduSource(tdu)}${tdu.asOf ? ', ' + day(tdu.asOf) : ''}; ${D.line(tdu)}).`,
          best && !best.p.terms.tduIncluded ? { mine: true, text: `At my usage delivery is ${A.dollars(C.deliveryCost(tdu, months))} of the best plan's ${A.dollars(best.total)} a year: a month on average about ${A.dollars(best.total / 12)} = ${A.dollars((best.total - C.deliveryCost(tdu, months)) / 12)} the plan's own price + ${A.dollars(C.deliveryCost(tdu, months) / 12)} delivery. No state sales tax on a home's electricity (Texas Tax Code §151.317); city taxes and fees vary and aren't included.` } : '',
          adBest && best && adBest.p.id !== best.p.id ? `The plan that looks cheapest on Power to Choose (sorted at exactly 1,000 kWh): ${adBest.p.rep} "${adBest.p.product}", advertised ${adBest.p.csvCents[1]}¢; it ranks #${shown.indexOf(adBest) + 1} of ${shown.length} for my usage.` : '',
          adBest && best && adBest.p.id !== best.p.id ? { mine: true, text: `At my usage it would cost ${A.dollars(adBest.total)} a year, ${A.dollars(adBest.total - best.total)} more than the best plan.` } : '',
        ] },
        ...(sel ? [{ heading: 'Selected plan and verdict (Should I switch?)', lines: [`Selected: ${sel.p.rep} "${sel.p.product}"${sel === best ? ' (the cheapest for my usage)' : ''}: ${txTerm(sel.p)}, ${txCancel(sel.p)}${txTou(sel.p)}; ${termsText(sel.p.terms)}. ${pd(sel.p)}.`, { mine: true, text: `At my usage about ${A.dollars(sel.total)} a year (${A.cents(sel.avg, 1)} per kWh all in), delivery included, taxes not.` }, fallback ? { mine: true, text: `Cheapest month-to-month plan, for comparison: ${fallback.p.rep} "${fallback.p.product}", ${A.dollars(fallback.total)} a year.` } : '', ...verdictLines(v)] }] : []),
        { heading: 'Plans, cheapest for my usage first', table: {
          cols: [{ h: '#' }, { h: 'Supplier' }, { h: 'Plan' }, { h: 'My year (taxes not incl.)', mine: true }, { h: '¢/kWh all in for me', mine: true }, { h: 'Advertised ¢ at 500/1,000/2,000 kWh' }, { h: 'Term' }, { h: 'Cancel fee' }, { h: 'Terms' }, { h: 'Watch out (at my usage)', mine: true }, { h: 'Date' }, { h: 'Facts label' }],
          rows: top.map((x, i) => [i + 1, x.p.rep, x.p.product, A.dollars(x.total), A.cents(x.avg, 1), x.p.csvCents.join('/'), txTerm(x.p), O.feeCell(txFee(x.p)), termsText(x.p.terms) + (x.p.rateType === 'Variable' ? '; variable rate' : '') + (x.p.renewablePct ? `; ${x.p.renewablePct}% renewable` : ''), flagText(txFlags(x)) || 'none', pd(x.p), x.p.efl]),
          total: shown.length, noun: 'plans' } },
        ...(g ? [{ heading: 'What can I change? (the page\'s guide)', lines: guideLines(g) }] : []),
        ...(g && discountBlock(g) ? [discountBlock(g)] : []),
      ],
      sources: [`Power to Choose plan list (Public Utility Commission of Texas), ${D.line(d)}, https://www.powertochoose.org/`, `delivery charges: ${tduSource(tdu)}${tdu.asOf ? ', ' + day(tdu.asOf) : ''}`, 'each plan\'s Electricity Facts Label (linked per plan)'],
      caveats: ['Costs exclude taxes and one-time fees.', 'Plans shorter than 12 months are priced as if the rate held all year; time-of-use plans at the share of use their label assumes.', 'Terms change: check the facts label before signing up.'],
      question: QUESTIONS[view.q],
    });
    return { answer: ans, list: html, listSummary: `All ${shown.length} plans, ranked for you, with their traps`, makeModel, guide: g };
  }

  // ---------- Other states ----------
  function rateFor(util, date) {
    const iso = date.toISOString().slice(0, 10);
    return (util.periods || []).find((p) => (!p.from || p.from <= iso) && (!p.to || p.to >= iso)) || null;
  }
  const rateText = (r) => (r.tiers ? r.tiers.map((t) => `${t.cents}¢ (${t.to == null ? t.from + '+' : t.from + '–' + t.to} kWh)`).join(', ') : r.cents + '¢');
  const periodText = (p) => D.range(p.from, p.to);
  // "Jan 2027–May 2027: 10.103¢; Jun 2027–Dec 2027: not posted yet"
  function ratesByRun(rates) {
    const out = [];
    rates.forEach((r, i) => {
      const t = r ? rateText(r) : 'not posted yet';
      if (out.length && out[out.length - 1].t === t) out[out.length - 1].to = i;
      else out.push({ t, from: i, to: i });
    });
    return out.map((x) => `${monthName(x.from)}${x.to > x.from ? '–' + monthName(x.to) : ''}: ${x.t}`).join('; ');
  }
  // Ohio: [class, text, title]; the usage-dependent comparison is apart from the offer's own terms.
  function ohNotes(x, c) {
    const f = [];
    if (x.rateType === 'variable' && x.introMonths) f.push(['bad', `Introductory: becomes a variable price after ${x.introMonths} month${x.introMonths > 1 ? 's' : ''}`]);
    else if (x.rateType === 'variable') f.push(['warn', 'Variable: can change every month']);
    else if (c && c.changesAfter) f.push(['warn', `Fixed for only ${c.changesAfter} month${c.changesAfter > 1 ? 's' : ''}`]);
    if (x.monthlyFee) f.push(['warn', `$${x.monthlyFee}/month fee`]);
    if (x.flat) f.push(['warn', `$${x.flat.amount} a month covers up to ${x.flat.upTo} kWh`]);
    const fee = O.ohioFee(x);
    if (fee.kind !== 'none') f.push(['warn', O.feeText(fee, 'terms')]);
    if (x.gasBundle) f.push(['warn', 'Only if you also buy gas from them']);
    if (x.newCustomerOnly) f.push(['info', 'New customers only']);
    if (x.promo) f.push(['info', 'Promotion (not counted)']);
    return f;
  }
  const ohAbove = (c) => (c.above ? [['bad', `More than the price to compare${c.diff != null ? ` (+${money2(c.diff)} over ${c.months} mo.)` : ''}`]] : []);
  const ohLasts = (x) => (x.rateType === 'variable' ? (x.introMonths ? `${x.introMonths} mo., then variable` : 'variable') : x.termMonths >= 1 ? `${x.termMonths} mo. fixed` : 'month to month');
  function offerTable(list, sel, od) {
    let h = '<div class="scroll-x"><table class="plans"><thead><tr><th>#</th><th>Supplier</th><th class="n">Listed</th><th class="n">For you</th><th class="n">Price to compare</th><th>Price lasts</th><th>Watch out</th></tr></thead><tbody>';
    list.forEach((r, i) => {
      const x = r.x, c = r.c;
      const notes = [x.details, x.introDetails && `Introductory price: ${x.introDetails}`, x.cancelDetails && `Cancelling: ${x.cancelDetails}`, x.promo && `Promotion: ${x.promo}`].filter(Boolean);
      h += `<tr${r === sel ? ' class="sel"' : ''}><td class="n">${i + 1}<br>${pickBtn(r.id, r === sel)}</td><td><details><summary><b>${esc(x.supplier)}</b>${x.renewablePct ? ` <span class="note">${x.renewablePct}% renewable</span>` : ''}${asof(od(x))}</summary>${notes.map((t) => `<p class="note">${esc(t)}</p>`).join('')}${x.terms ? `<p class="note">${ext(x.terms, 'Supplier\'s terms of service')}</p>` : ''}</details></td>
        <td class="n">${x.cents}¢</td><td class="n">${c.cents.toFixed(2)}¢</td><td class="n">${c.ptcCents == null ? '?' : c.ptcCents.toFixed(2) + '¢'}${c.allPosted ? '' : '<br><span class="note">latest posted</span>'}</td><td>${ohLasts(x)}</td><td>${flagHtml([...ohAbove(c), ...ohNotes(x, c)])}</td></tr>`;
    });
    return h + '</tbody></table></div>';
  }
  const ohRow = (r, i) => [i + 1, r.x.supplier, A.cents(r.x.cents, 2), A.cents(r.c.cents), r.c.ptcCents == null ? '?' : A.cents(r.c.ptcCents) + (r.c.allPosted ? '' : ' (latest posted)'), ohLasts(r.x), r.x.monthlyFee ? '$' + r.x.monthlyFee : 'none', O.feeCell(O.ohioFee(r.x)), flagText(ohNotes(r.x, r.c)) || 'none', r.c.above ? 'more' + (r.c.diff != null ? ` (+${A.dollars(r.c.diff)})` : '') : 'less', r.x.terms || ''];
  const OH_COLS = [{ h: '#' }, { h: 'Supplier' }, { h: 'Listed ¢/kWh' }, { h: '¢/kWh for me, fees incl.', mine: true }, { h: 'Price to compare ¢', mine: true }, { h: 'Price lasts' }, { h: 'Monthly fee' }, { h: 'Cancel fee' }, { h: 'Notes' }, { h: 'vs price to compare for me', mine: true }, { h: 'Terms of service' }, { h: 'Date' }];

  // Illinois: the past 12 months of the price to compare with each month's adjustment (what utility customers
  // actually paid), statewide figures, and the Attorney General's actions. Plug In Illinois's offer and
  // aggregation lists are served from icc.illinois.gov, which asks automated tools not to read it.
  const fmtMonth = (m) => `${MONTHS[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`;
  async function illinoisContext(util, s, byCal) {
    const [hist, enf] = await Promise.all([getJson(s.historyFile), getJson(s.enforcementFile)]);
    const rows = O.monthsSoFar(hist[util.key === 'comed' ? 'comed' : 'ameren'], new Date());
    const past = O.pastCompare(rows, byCal, { cents: 0 }, 12);
    const lastRows = rows.slice(-12);
    const pastCents = past.kwh ? (past.utility * 100) / past.kwh : 0;
    let h = `<h3>What ${esc(util.name)}'s customers actually paid, ${fmtMonth(past.from)} to ${fmtMonth(past.to)}</h3>
      <p class="note">The price to compare plus each month's Purchased Electricity Adjustment, which the utility sets after the fact (a charge when positive, a credit when negative). From Plug In Illinois's ${ext(hist.source, 'historical prices to compare')}, through ${esc(fmtMonth(past.to))}.${asof(D.line(hist))}</p>
      <div class="scroll-x"><table class="mini"><tr><th></th>${lastRows.map((r) => `<th>${MONTHS[+r.month.slice(5, 7) - 1]}</th>`).join('')}</tr>
      <tr><td>Price</td>${lastRows.map((r) => `<td>${r.cents}${r.above800 != null ? `/${r.above800}` : ''}</td>`).join('')}</tr>
      <tr><td>Adj.</td>${lastRows.map((r) => `<td>${r.pea > 0 ? '+' : ''}${r.pea}</td>`).join('')}</tr></table></div>`;
    if (s.aggregation) h += `<h3>Town programs (municipal aggregation)</h3><p>${esc(s.aggregation.text)} ${s.aggregation.sources.map((x) => ext(x.url, esc(x.by))).join(' · ')}</p><p class="note">Your town's current rate is on ${ext(s.aggregation.list, 'Plug In Illinois\'s list of aggregation communities')}; enter it in the calculator to compare.${asof(D.line(s.aggregation))}</p>`;
    h += `<h3>Supplier offers</h3><p class="note">Suppliers post offers on ${ext('https://plugin.illinois.gov/your-available-choices/offers-begin.html', 'Plug In Illinois')} and must honor those prices. They aren't collected here: the server that provides them (icc.illinois.gov) asks automated tools not to read it. Enter one in the calculator.</p>`;
    const banText = (a) => (a.banUntil === 'permanent' ? 'Permanent ban on marketing in Illinois.' : a.banUntil ? `${a.ban} (to ${day(a.banUntil)}).` : a.ban ? `${a.ban}${a.banEndedAbout ? `, which ended about ${day(a.banEndedAbout)}` : ''}.` : '');
    const actionText = (a) => `${a.name}${a.dba ? ` (${a.dba})` : ''}, ${a.role}: ${a.type === 'lawsuit' ? `sued ${day(a.date)}, pending when checked` : `${a.type} ${day(a.date)}${a.amount ? `, $${(a.amount / 1e6).toLocaleString('en-US')} million` : ''}`}.`;
    h += `<details class="unpriced"><summary><b>Illinois Attorney General actions against suppliers</b> (${enf.actions.length})</summary><p class="note">${esc(enf.about)}</p><ul>${enf.actions.map((a) => `<li><b>${esc(a.name)}</b>${a.dba ? ` (${esc(a.dba)})` : ''}, ${esc(a.role)}: ${a.type === 'lawsuit' ? `sued ${esc(day(a.date))}, pending when checked` : `${esc(a.type)} ${esc(day(a.date))}${a.amount ? `, $${(a.amount / 1e6).toLocaleString('en-US')} million` : ''}`}. ${esc(a.summary)} ${esc(banText(a))} ${ext(a.source, 'Release')}${asof(D.line(a))}</li>`).join('')}</ul><p class="note">${esc(enf.earlierSettled.text)} ${enf.earlierSettled.names.map(esc).join(', ')}.${asof(D.line(enf.earlierSettled))}</p><p class="note">${esc(enf.total.text)}${asof(D.line(enf.total))}</p></details>`;
    return { html: h, rows, lastRows, past, pastCents, enf, util, hist, actionText };
  }

  async function renderOther(u, st) {
    const d = await getJson('default-rates.json');
    const dr = await getJson('delivery-rates.json');
    const s = d.states.find((x) => x.state === st);
    const util = s.utilities.find((x) => x.key === view.area);
    const months = u.months;
    const term = s.term.toLowerCase();
    // Ohio: the chart pages state the current price to compare; add it when the hand-entered table lacks that period.
    let oh = null, ohd = null;
    if (st === 'OH') {
      ohd = await getJson('oh-offers.json');
      oh = ohd.utilities.find((x) => x.utility === util.key) || null;
      const p = oh && oh.priceToCompare;
      if (p && !(util.periods || []).some((q) => q.from === p.from && q.to === p.to)) util.periods = [...(util.periods || []), { from: p.from, to: p.to, cents: p.cents, updated: ohd.updated }];
    }
    const rates = monthDates.map((dt) => rateFor(util, dt));
    const known = rates.map((r) => !!r);
    const ptcCost = months.map((k, i) => (rates[i] ? C.supplyCost(rates[i], k) : null));
    const knownN = known.filter(Boolean).length;
    const knownKwh = months.reduce((a, k, i) => a + (known[i] ? k : 0), 0);
    const ptcTotal = ptcCost.reduce((a, b) => a + (b || 0), 0);
    // When none of the next 12 months has a posted rate, compare with the latest posted price per kWh instead.
    const latest = [...(util.periods || [])].sort((a, b) => String(b.to || '9999').localeCompare(String(a.to || '9999')))[0];
    const avgKwh = u.kwh / 12;
    const latestCents = latest ? (C.supplyCost(latest, avgKwh) * 100) / avgKwh : null;
    const ptcCentsKnown = knownKwh ? (ptcTotal * 100) / knownKwh : null;
    const ptcSummary = knownN
      ? `${esc(util.name)}'s ${esc(term)}: ${esc(ratesByRun(rates))}. At your usage, about <b>${money(ptcTotal)}</b> for supply over the ${knownN === 12 ? '12 months ahead' : `${knownN} months with a posted price`}${ptcCentsKnown ? ` (${ptcCentsKnown.toFixed(2)}¢ per kWh)` : ''}.`
      : latest ? `${esc(util.name)}'s latest posted ${esc(term)} is <b>${esc(rateText(latest))}</b>, for ${esc(periodText(latest))}. The price for the months ahead isn't posted yet.` : 'No price to compare collected.';
    // The standard price's date and its own validity period: the period in force now, else the next or latest posted one.
    const shownRate = rates.find(Boolean) || latest || null; // the price the card shows: the months ahead, else the latest
    const rateDate = [D.line(shownRate && (shownRate.updated || shownRate.checked) ? shownRate : util), D.validity(shownRate)].filter(Boolean).join(' · ');
    let list = '';
    if (s.losses) list += `<p class="callout">${esc(s.losses.text)} ${ext(s.losses.source, esc(s.losses.by))}</p>`;
    list += `<h3>${esc(util.name)}: ${esc(term)}</h3><div class="scroll-x"><table class="mini"><tr>${months.map((_, j) => `<th>${MONTHS[monthDates[j].getMonth()]}</th>`).join('')}</tr><tr>${rates.map((r) => `<td>${r ? (r.tiers ? r.tiers.map((t) => t.cents + '¢').join('/') : r.cents + '¢') : '<span class="unk">?</span>'}</td>`).join('')}</tr><tr>${ptcCost.map((c) => `<td>${c == null ? '' : money(c)}</td>`).join('')}</tr></table></div>`;
    list += `<p class="note">Supply only, from ${ext(util.source || s.source, 'the official source')}. ${esc(util.note || '')} ${esc(s.note || '')} ${knownN < 12 && knownN > 0 ? `<b>${12 - knownN} month(s) have no published rate yet</b>, so comparisons cover only the ${knownN} known month(s).` : ''}${asof(rateDate)}</p>`;
    let best = '', side = '', model = null, extraSwitch = '';
    const modelBlocks = [];
    // The selected offer and its verdict (DECISIONS 44). sel: { name, cents, fee } for the bill breakdown.
    const resets = st === 'IL' && latest ? `${util.name}'s price to compare is posted for ${D.range(latest.from, latest.to)}, and a monthly adjustment is added after the fact.` : resetText(util, term);
    const aggNote = { MA: 'Your town may run a town program (municipal aggregation); compare its price the same way.', OH: 'Your community may run a government aggregation program; compare its price the same way.', IL: 'Your town may run a municipal aggregation program; compare its rate with the calculator.', RI: 'Your town may run a municipal aggregation program; compare its price the same way.' }[st] || '';
    const stayName = `${util.name}'s ${term}`;
    let v = null, sel = null, selLine = '';
    let stepBest = null, greenOpt = null, fixedTop = null; // for the guide: the selected offer's verdict, the cheapest 100% renewable offer
    modelBlocks.push({ heading: `${util.name}'s ${term} (supply only)`, lines: [knownN ? `By month: ${ratesByRun(rates)}.` : latest ? `Latest posted: ${rateText(latest)}, for ${periodText(latest)}; the price for the months ahead isn't posted yet.` : 'Not collected.', knownN ? { mine: true, text: `At my usage: about ${A.dollars(ptcTotal)} for supply over the ${knownN} months with a posted price.` } : '', util.note || '', `${rateDate}.`] });
    const sources = [`${util.name}'s ${term}: ${util.source || s.source}`];

    if (OFFER_SRC[st]) {
      const os = OFFER_SRC[st], bs = SHORT[st];
      const ma = await getJson(os.file);
      const mu = ma.utilities.find((x) => x.utility === util.key);
      const age = O.listAge(ma.updated, new Date(), st);
      const od = (z) => [D.line(z, ma), z.validTo ? `listed until ${D.fmt(z.validTo)}` : ''].filter(Boolean).join(' · ');
      const offers = (mu ? mu.offers : []).filter((x) => x.cents).map((x) => {
        const cost = months.reduce((a, k, i) => a + (known[i] ? (k * x.cents) / 100 + (x.monthlyFee || 0) : 0), 0);
        const rc = (r) => (r.tiers ? r.tiers[r.tiers.length - 1].cents : r.cents); // a tiered price: its top block
        const aboveAll = rates.filter(Boolean).every((r) => x.cents > rc(r));
        const aboveNow = rates[0] && x.cents > rc(rates[0]);
        const fixed = /fixed/i.test(x.structure || '');
        return { x, cost, diff: cost - ptcTotal, aboveAll, aboveNow, fixed, id: V.offerId(x.supplier, x.cents, x.term) };
      }).sort((a, b) => a.cost - b.cost);
      const maFlags = (o) => {
        const f = [];
        if (o.aboveAll) f.push(['bad', 'Above the standard price in every known month']);
        else if (o.aboveNow) f.push(['warn', 'Above the current standard price']);
        if (!o.fixed) f.push(['warn', o.x.structure || 'Not fixed']);
        if (o.x.autoRenew) f.push(['warn', 'Renews automatically', 'Renews automatically, often at a higher variable price.']);
        if (o.x.monthlyFee) f.push(['warn', `$${o.x.monthlyFee}/month fee`]);
        if (o.x.newCustomerOnly) f.push(['info', 'New customers only']);
        return f;
      };
      const maTerm = (x) => +String(x.term || '').replace(/\D+/g, '') || 0;
      const fixed = offers.filter((o) => o.fixed);
      const top = fixed[0];
      const beats = top && top.diff < -1;
      const picked = view.pick ? offers.find((o) => o.id === view.pick) : null;
      const selO = picked || top;
      const maName = (o) => `${o.x.supplier}, ${o.x.cents}¢ ${o.fixed ? 'fixed' : `(${(o.x.structure || 'not fixed').toLowerCase()})`} for ${o.x.term}`;
      v = selO ? V.verdict({ offer: maName(selO), stay: stayName, offerCost: selO.cost, stayCost: ptcTotal, months: knownN, ...O.feeForVerdict(maFee(selO.x)), termMonths: maTerm(selO.x), variable: !selO.fixed, rollsTo: selO.x.autoRenew ? 'renews automatically, often at a higher variable price' : '', start: monthDates[0], resets, aggregation: aggNote })
        : V.verdict({ offer: null, stay: stayName, noOffer: 'No supplier offer is listed for this utility.', resets, aggregation: aggNote });
      const showO = picked || (v.kind !== 'stay' ? top : null);
      if (selO) stepBest = { asOf: od(selO.x), name: maName(selO), save: ptcTotal - selO.cost, months: knownN, kind: v.kind, headline: v.headline };
      if (top) fixedTop = { name: maName(top), save: ptcTotal - top.cost, months: knownN };
      const gO = fixed.find((o) => o.x.renewablePct >= 100);
      if (gO) greenOpt = { asOf: od(gO.x), name: maName(gO), save: ptcTotal - gO.cost, months: knownN };
      if (selO) { sel = { name: selO.x.supplier, cents: selO.x.cents, fee: selO.x.monthlyFee || 0 }; selLine = `Selected offer${picked ? '' : ' (the cheapest fixed one)'}: ${maName(selO)}; cancel fee ${O.feeCell(maFee(selO.x))}; monthly fee ${selO.x.monthlyFee ? '$' + selO.x.monthlyFee : 'none'}; renews automatically: ${selO.x.autoRenew ? 'yes' : 'no'}.`; }
      best = `<div class="card best">${kicker(picked ? 'Your selection' : showO ? (v.kind === 'switch' ? 'Best for you' : 'Best for you, with a catch') : `Best for you: stay on ${bs}`)}${ageHtml(age, 'Supplier offers: ')}`;
      if (showO) best += `<p class="big"><b>${esc(showO.x.supplier)}</b> · ${showO.x.cents}¢ ${showO.fixed ? 'fixed' : esc(showO.x.structure || '')}, ${esc(showO.x.term)}</p><p>About <b class="price">${money(Math.abs(showO.diff))} ${showO.diff > 0 ? 'more' : 'less'}</b> than ${bs} over the ${knownN} months with a posted price (${money(showO.cost)} vs ${money(ptcTotal)})${maFee(showO.x).kind !== 'none' ? ` · ${esc(cancelText(showO.x))}` : ''}${showO.x.renewablePct ? ` · ${showO.x.renewablePct}% renewable` : ''}${od(showO.x) === D.line(ma) ? '' : asof(od(showO.x))}</p><p>${flagHtml(maFlags(showO))}</p>${picked && top && picked !== top ? `<p class="note">Cheapest fixed offer: ${esc(top.x.supplier)}, ${top.x.cents}¢. ${pickBtn(top.id, false)}${asof(od(top.x))}</p>` : ''}`;
      else best += `<p class="big"><b>${esc(util.name)} ${esc(bs)}</b></p><p>No fixed supplier offer listed for ${esc(util.name)} saves enough at your usage over the ${knownN} months with a posted price${top ? ` (the cheapest fixed one, ${esc(top.x.supplier)} at ${top.x.cents}¢, would cost ${money(Math.abs(top.diff))} ${top.diff > 0 ? 'more' : 'less'})` : ''}.</p>`;
      best += `<p class="note">${ptcSummary}${asof(rateDate)}</p></div>`;
      const alts = beats ? O.pickAlts(fixed, (o) => ({ noFee: maFee(o.x).kind === 'none', fee: o.x.monthlyFee || 0, term: maTerm(o.x), renew: o.x.renewablePct || 0 })) : fixed.slice(0, 3).map((o) => ({ x: o, why: 'Fixed offer' }));
      side = `<div class="card">${kicker(beats ? 'Other good options' : 'Cheapest fixed offers')}<ul class="alts">${alts.map((a) => `<li><b>${esc(a.why)}:</b> ${esc(a.x.x.supplier)}, ${a.x.x.cents}¢, ${esc(a.x.x.term)} <span class="note">(${a.x.diff > 0 ? '+' : '−'}${money(Math.abs(a.x.diff))} vs ${esc(bs)})</span> ${pickBtn(a.x.id, a.x === selO)}${asof(od(a.x.x))}</li>`).join('')}</ul><p class="note">${offers.length} offers listed on ${ext(os.url, esc(os.site))}. ${esc(os.reset)}</p></div>`;
      list += `<p class="note">${offers.length} supplier offers listed on ${ext(os.url, esc(os.site))} for this utility. ${esc(os.listNote || '')}${asof(D.line(ma))}</p>`;
      list += '<div class="scroll-x"><table class="plans"><thead><tr><th>Supplier</th><th class="n">Price</th><th>Term</th><th class="n">Known months</th><th class="n">vs standard price</th><th>Watch out</th></tr></thead><tbody>';
      for (const o of offers) list += `<tr${o === selO ? ' class="sel"' : ''}><td>${pickBtn(o.id, o === selO)} ${esc(o.x.supplier)}${o.x.renewablePct ? ` <span class="note">${o.x.renewablePct}% renewable</span>` : ''}</td><td class="n">${o.x.cents}¢</td><td>${esc(o.x.term)}${maFee(o.x).kind !== 'none' ? `<br><span class="note">${esc(cancelText(o.x))}</span>` : ''}${asof(od(o.x))}</td><td class="n">${money(o.cost)}</td><td class="n ${o.diff > 0 ? 'unk' : ''}">${o.diff > 0 ? '+' : ''}${money(o.diff)}</td><td>${flagHtml(maFlags(o))}</td></tr>`;
      list += '</tbody></table></div>';
      modelBlocks.push({ heading: `Supplier offers for ${util.name}, cheapest for my usage first`, lines: [`Offer list: ${ageText(age)}`, `${offers.length} offers listed; ${fixed.length} fixed.`, { mine: true, text: beats ? `The cheapest fixed offer is below ${bs} at my usage.` : `No fixed offer is below ${bs} at my usage over the months with a posted price.` }], table: {
        cols: [{ h: '#' }, { h: 'Supplier' }, { h: '¢/kWh' }, { h: 'Price type' }, { h: 'Term' }, { h: 'Cancel fee' }, { h: 'Monthly fee' }, { h: 'Renews automatically' }, { h: 'New customers only' }, { h: 'Renewable %' }, { h: 'Cost over the posted months for me', mine: true }, { h: `vs ${bs} for me`, mine: true }, { h: 'Date' }],
        rows: offers.slice(0, 25).map((o, i) => [i + 1, o.x.supplier, o.x.cents, o.x.structure, o.x.term, O.feeCell(maFee(o.x)), o.x.monthlyFee ? '$' + o.x.monthlyFee : 'none', o.x.autoRenew ? 'yes' : 'no', o.x.newCustomerOnly ? 'yes' : 'no', o.x.renewablePct || 0, A.dollars(o.cost), (o.diff > 0 ? '+' : '') + A.dollars(o.diff), od(o.x)]),
        total: offers.length, noun: 'offers' } });
      sources.push(`supplier offers: ${os.site} (${os.by}), ${D.line(ma)}, ${os.url}`);
      model = { intro: `Electricity supply options in ${s.name} for ${util.name} customers: supplier offers compared with the utility's ${bs} at my usage, from Power Plan Check.`, caveats: ['Supply only: delivery, taxes and fees are on top and the same whoever you buy from.', `${os.reset} Months without a posted price are left out of the comparison.`, ...(os.caveats || [])] };
    } else if (st === 'OH' && oh) {
      const rows = oh.offers.map((x) => ({ x, c: O.compare(x, months, rates, latest), id: V.offerId(x.supplier, x.cents, x.termMonths != null ? x.termMonths : x.rateType) }));
      const priced = rows.filter((r) => r.c).sort((a, b) => a.c.cents - b.c.cents);
      const unpriced = rows.filter((r) => !r.c);
      const age = O.listAge(ohd.updated, new Date(), 'OH'), od = (z) => D.line(z, ohd);
      const above = priced.filter((r) => r.c.above).length;
      const yearLong = priced.filter((r) => !r.c.changesAfter);
      const short = priced.filter((r) => r.c.changesAfter);
      const pickable = yearLong.filter((r) => !r.x.gasBundle);
      const top = pickable[0];
      const beats = top && !top.c.above;
      // Dollars: exact when every month has a posted price to compare; otherwise an estimate at the latest one.
      const dollarDiff = (r) => (r.c.diff != null ? r.c.diff : r.c.ptcCents == null ? null : ((r.c.cents - r.c.ptcCents) * r.c.kwh) / 100);
      const ddText = (r) => { const x = dollarDiff(r); return x == null ? '' : `about ${money(Math.abs(x))} a year ${x > 0 ? 'more' : 'less'}${r.c.allPosted ? '' : ' if the latest price to compare held'}`; };
      extraSwitch = `In Ohio today, ${above} of ${priced.length} listed offers cost more than the price to compare at your usage.`;
      const picked = view.pick ? priced.find((r) => r.id === view.pick) : null;
      const selR = picked || top;
      const ohName = (r) => `${r.x.supplier}, ${r.x.cents}¢ ${ohLasts(r.x)}`;
      if (selR) {
        const x = selR.x, c = selR.c, catches = [];
        if (x.gasBundle) catches.push('you also buy gas from them');
        if (x.rateType === 'variable' && x.introMonths) catches.push(`you switch again after ${x.introMonths} month${x.introMonths > 1 ? 's' : ''}, before it becomes a variable price`);
        const stayCost = c.diff != null ? c.cost - c.diff : (c.ptcCents * c.kwh) / 100;
        v = V.verdict({ offer: ohName(selR), stay: stayName, offerCost: c.cost, stayCost, months: c.months, ...O.feeForVerdict(O.ohioFee(x)), termMonths: x.rateType === 'fixed' ? x.termMonths : x.introMonths, variable: x.rateType === 'variable' && !x.introMonths, start: monthDates[0], catches, fee: x.monthlyFee || 0, offerCents: x.cents, ptcCents: c.ptcCents, resets, aggregation: aggNote });
        if (!c.allPosted) v.reasons.unshift('The standard price isn\'t posted yet for some of these months; they\'re compared with the latest one.');
        sel = { name: x.supplier, cents: c.cents, fee: 0 };
        selLine = `Selected offer${picked ? '' : ' (the cheapest fixed for a year)'}: ${ohName(selR)}; monthly fee ${x.monthlyFee ? '$' + x.monthlyFee : 'none'}; cancel fee ${O.feeCell(O.ohioFee(x))}; ${c.cents.toFixed(2)}¢ per kWh for me, fees included, vs ${c.ptcCents == null ? '?' : c.ptcCents.toFixed(2)}¢ price to compare.`;
      } else v = V.verdict({ offer: null, stay: stayName, noOffer: 'No offer fixed for a year is listed.', resets, aggregation: aggNote });
      const showR = picked || (v.kind !== 'stay' ? top : null);
      const rSave = (r) => (r.c.diff != null ? -r.c.diff : r.c.ptcCents == null ? 0 : ((r.c.ptcCents - r.c.cents) * r.c.kwh) / 100);
      if (selR) stepBest = { asOf: od(selR.x), name: ohName(selR), save: rSave(selR), months: selR.c.months, kind: v.kind, headline: v.headline };
      if (top) fixedTop = { name: ohName(top), save: rSave(top), months: top.c.months };
      const gR = pickable.find((r) => r.x.renewablePct >= 100);
      if (gR) greenOpt = { asOf: od(gR.x), name: ohName(gR), save: rSave(gR), months: gR.c.months };
      best = `<div class="card best">${kicker(picked ? 'Your selection' : showR ? (v.kind === 'switch' ? 'Best for you' : 'Best for you, with a catch') : 'Best for you: stay on the standard price')}${ageHtml(age, 'Supplier offers: ')}`;
      if (showR) best += `<p class="big"><b>${esc(showR.x.supplier)}</b> · ${showR.x.cents}¢, ${ohLasts(showR.x)}</p><p><b class="price">${showR.c.cents.toFixed(2)}¢</b> per kWh for you vs ${showR.c.ptcCents == null ? '?' : showR.c.ptcCents.toFixed(2) + '¢'} ${showR.c.allPosted ? '' : '(latest posted) '}price to compare: ${ddText(showR)}.</p><p>${flagHtml(ohNotes(showR.x, showR.c))}</p>${showR.x.terms ? `<p class="note">${ext(showR.x.terms, 'Supplier\'s terms of service')}</p>` : ''}${picked && top && picked !== top ? `<p class="note">Cheapest offer fixed for a year: ${esc(top.x.supplier)}, ${top.x.cents}¢. ${pickBtn(top.id, false)}${asof(od(top.x))}</p>` : ''}`;
      else best += `<p class="big"><b>${esc(util.name)}'s standard price</b></p><p>No offer fixed for a year saves enough at your usage${top ? ` (the cheapest, ${esc(top.x.supplier)} at ${top.c.cents.toFixed(2)}¢, is ${ddText(top)})` : ''}.</p>`;
      best += `<p class="note">${ptcSummary}${!knownN ? ' Offers are compared with it per kWh until the next one is posted.' : ''}${asof(rateDate)}</p></div>`;
      const alts = beats ? O.pickAlts(pickable, (r) => ({ noFee: O.ohioFee(r.x).kind === 'none', fee: r.x.monthlyFee || 0, term: r.x.termMonths || 0, renew: r.x.renewablePct || 0 })) : pickable.slice(1, 4).map((r) => ({ x: r, why: 'Next cheapest' }));
      side = `<div class="card">${kicker(beats ? 'Other good options' : 'Cheapest offers fixed for a year')}<ul class="alts">${alts.map((a) => `<li><b>${esc(a.why)}:</b> ${esc(a.x.x.supplier)}, ${a.x.x.cents}¢, ${ohLasts(a.x.x)} <span class="note">(${a.x.c.cents.toFixed(2)}¢ for you${a.x.c.above ? ', above the price to compare' : ''})</span> ${pickBtn(a.x.id, a.x === selR)}${asof(od(a.x.x))}</li>`).join('')}</ul><p class="note">Offers that need you to buy gas too aren't picked here. ${short.length} prices that last under a year are in the list, compared only over their months.</p></div>`;
      list += `<h3>${priced.length} supplier offers</h3><p class="note">From PUCO's ${ext(oh.source, 'Apples to Apples chart')}. Each offer is priced at your usage for the months its price is known, with its monthly fee. Rewards and rebates aren't counted.${asof(D.line(ohd))}</p>`;
      list += `<h4>Fixed for a year or more (${yearLong.length})</h4>` + offerTable(yearLong, selR, od);
      list += `<details class="unpriced"><summary><b>Prices that last less than a year (${short.length})</b>: compared only over the months they last</summary>${offerTable(short, selR, od)}</details>`;
      if (unpriced.length) list += `<details class="unpriced"><summary>${unpriced.length} offer(s) couldn't be priced</summary><ul>${unpriced.map((r) => `<li>${esc(r.x.supplier)}: ${esc(r.x.unpriced || 'no price listed')}${r.x.details ? ` <span class="note">(${esc(r.x.details)})</span>` : ''}${asof(od(r.x))}</li>`).join('')}</ul></details>`;
      modelBlocks.push({ heading: 'Offers whose price lasts a year or more, cheapest for my usage first', lines: [`Offer list: ${ageText(age)}`, `${priced.length} offers priced, ${unpriced.length} couldn't be priced.`, { mine: true, text: `${above} of ${priced.length} cost more than the price to compare at my usage.` }, !knownN ? 'No price to compare is posted for the months ahead, so offers are compared with the latest posted one per kWh.' : ''], table: { cols: OH_COLS, rows: yearLong.slice(0, 25).map((r, i) => [...ohRow(r, i), od(r.x)]), total: yearLong.length, noun: 'year-long offers' } });
      modelBlocks.push({ heading: 'Prices that last less than a year (short terms, introductory or variable), compared only over the months they last', table: { cols: OH_COLS, rows: short.slice(0, 10).map((r, i) => [...ohRow(r, i), od(r.x)]), total: short.length, noun: 'short offers' } });
      sources.push(`supplier offers: PUCO Apples to Apples chart, ${D.line(ohd)}, ${oh.source}`);
      model = { intro: `Electricity supply options in Ohio for ${util.name} customers: every residential supplier offer on PUCO's Apples to Apples chart, compared with the utility's price to compare at my usage, from Power Plan Check.`, caveats: ['Supply only: delivery, taxes and fees are on top and the same whoever you buy from.', 'An offer is priced only for the months its price is known; offers that change within a year aren\'t ranked against year-long ones.', 'Rewards and rebates aren\'t subtracted. Households on PIPP Plus can\'t choose a supplier.'] };
    }

    let il = null;
    if (st === 'IL') {
      il = await illinoisContext(util, s, u.byCal);
      list += il.html;
      best = `<div class="card best">${kicker('Best for you: the utility\'s price, unless an offer beats it')}<p>${ptcSummary}${asof(rateDate)}</p><p>Over the last 12 months, ${esc(util.name)}'s customers actually paid <b>${il.pastCents.toFixed(2)}¢</b> per kWh with the monthly adjustment: about <b class="price">${money(il.past.utility)}</b> at your usage.</p><p class="note">Illinois's offer list can't be read automatically. Check offers on ${ext('https://plugin.illinois.gov/your-available-choices/offers-begin.html', 'Plug In Illinois')} and enter one in the calculator.</p></div>`;
      modelBlocks.push({ heading: `What ${util.name}'s customers actually paid, ${fmtMonth(il.past.from)} to ${fmtMonth(il.past.to)} (price to compare + monthly adjustment, ¢/kWh; ${D.line(il.hist)})`, lines: [{ mine: true, text: `At my usage that's about ${A.dollars(il.past.utility)} (${A.cents(il.pastCents)} per kWh) over the 12 months.` }], table: { cols: [{ h: 'Month' }, { h: 'Price to compare' }, { h: 'Adjustment' }], rows: il.lastRows.map((r) => [fmtMonth(r.month), r.cents + (r.above800 != null ? ` (${r.above800} above 800 kWh)` : ''), (r.pea > 0 ? '+' : '') + r.pea]), noun: 'months' } });
      if (s.aggregation) modelBlocks.push({ heading: 'Town programs (municipal aggregation)', lines: [`${s.aggregation.text} [${D.line(s.aggregation)}]`, `Each town's rate: ${s.aggregation.list}`] });
      modelBlocks.push({ heading: `Illinois Attorney General actions against suppliers`, lines: il.enf.actions.map((a) => `- ${il.actionText(a)} [${D.line(a)}] ${a.source}`).concat([`${il.enf.earlierSettled.text} ${il.enf.earlierSettled.names.join(', ')}. [${D.line(il.enf.earlierSettled)}]`]) });
      sources.push(`price history: Plug In Illinois, ${il.hist.source}`, 'Attorney General actions: each release, linked');
      model = { intro: `Electricity supply in Illinois for ${util.name} customers: the utility's price to compare, what its customers actually paid over the last year, and a check of an offer, from Power Plan Check. Supplier offers aren't included: icc.illinois.gov, which serves them, asks automated tools not to read it.`, caveats: ['Supply only: delivery, taxes and fees are on top and the same whoever you buy from.', 'The monthly adjustment is set after the fact, so it isn\'t added to future months.', 'Lawsuits are allegations, pending as of the check date.', LOSSES.IL] };
    }
    if (CALC.has(st)) {
      best = `<div class="card best">${kicker('Best for you: the utility\'s price, unless an offer beats it')}<p>${ptcSummary}${asof(rateDate)}</p><p class="note">${NOLIST.has(st) ? `Supplier offers aren't collected for ${esc(s.name)}: compare them on ${ext(SHOP[st].url, esc(SHOP[st].linkText || SHOP[st].name))}, then enter one in the calculator.` : `Supplier offers aren't collected for ${esc(s.name)} yet. Got one? Enter it in the calculator.`}</p></div>`;
      model = { intro: `Electricity supply in ${s.name} for ${util.name} customers: the utility's ${term}, and a check of an offer, from Power Plan Check. Supplier offers aren't collected for this state.`, caveats: ['Supply only: delivery, taxes and fees are on top and the same whoever you buy from.', 'Months without a posted price are left out of the comparison.'] };
    }
    if (!model) model = { intro: `Electricity supply in ${s.name} for ${util.name} customers, from Power Plan Check.`, caveats: [] };
    // The calculator: in the answer for states without an offer list, in the list for Ohio.
    let calc = '';
    if (!OFFER_SRC[st]) {
      calc = `<div class="card offer">${kicker(st === 'IL' ? 'Check an offer or your town\'s rate' : 'Check an offer')}<div class="row">
        <label>Price (¢ per kWh) <input id="offerC" type="number" step="0.001" min="0" max="100" value="${esc(view.offerC)}"></label>
        <label>Monthly fee ($) <input id="offerF" type="number" step="0.01" min="0" max="100" value="${esc(view.offerF)}"></label>
        ${st === 'IL' ? `<label>Supplier (optional) <input id="offerS" type="text" maxlength="80" autocomplete="off" value="${esc(view.offerS)}"></label>` : ''}</div>
        <p id="offerOut"></p><p id="offerPast"></p><p id="offerWarn"></p></div>`;
    }
    const calcResult = () => {
      const c = +view.offerC, f = +view.offerF || 0;
      const r = { lines: [], warnHtml: '' };
      if (!c) return r;
      if (!knownN) {
        if (latestCents != null) {
          const eff = c + (f * 100) / Math.max(1, avgKwh);
          r.out = `At your average ${Math.round(avgKwh)} kWh a month, the offer works out to ${eff.toFixed(2)}¢ per kWh, ${eff > latestCents ? 'above' : 'below'} the latest posted price to compare (${latestCents.toFixed(2)}¢, ${periodText(latest)}). The next price to compare isn't posted yet, so this can change.`;
        } else {
          const yr = (u.kwh * c) / 100 + 12 * f;
          const eff = c + (f * 100) / Math.max(1, avgKwh);
          r.out = `At your usage, this offer costs about ${money(yr)} a year for supply (${eff.toFixed(2)}¢ per kWh effective). ${util.name}'s default supply rate changes every month, so compare ${eff.toFixed(2)}¢ against your recent bills' supply rate.`;
        }
      } else {
        const cost = months.reduce((a, k, i) => a + (known[i] ? (k * c) / 100 + f : 0), 0);
        const diff = cost - ptcTotal;
        r.out = `Over the ${knownN} known month(s): ${money(cost)} with the offer vs ${money(ptcTotal)} on the standard price: the offer would cost ${money(Math.abs(diff))} ${diff > 0 ? 'more' : 'less'}.${diff > 0 ? '' : ' Check how long the price lasts and what it changes to afterward; many offers renew at a higher variable price.'}`;
      }
      if (il) {
        const p = O.pastCompare(il.rows, u.byCal, { cents: c, monthlyFee: f }, 12);
        r.past = `Over the last 12 months (${fmtMonth(p.from)} to ${fmtMonth(p.to)}), at your usage, this price would have cost ${money(p.offer)} vs ${money(p.utility)} on ${util.name}'s price with its adjustments: ${money(Math.abs(p.diff))} ${p.diff > 0 ? 'more' : 'less'}. The past doesn't set future prices.`;
      }
      if (il && view.offerS) {
        const hits = O.matchActions(view.offerS, il.enf);
        r.hits = hits.map((x) => (x.kind === 'action' ? `Illinois Attorney General: ${x.a.type === 'lawsuit' ? 'lawsuit (allegations, pending) against' : x.a.type + ' with'} ${x.a.name}, ${day(x.a.date)} (${x.a.source})` : `The Illinois Attorney General lists ${x.name} among suppliers it settled with earlier (${il.enf.earlierSettled.source})`));
        r.warnHtml = hits.length ? hits.map((x) => (x.kind === 'action'
          ? `<span class="flag bad">Illinois Attorney General: ${x.a.type === 'lawsuit' ? 'lawsuit (allegations, pending) against' : esc(x.a.type) + ' with'} ${esc(x.a.name)}, ${esc(day(x.a.date))}</span> ${ext(x.a.source, 'read it')}`
          : `<span class="flag warn">Illinois Attorney General lists ${esc(x.name)} among suppliers it settled with earlier</span> ${ext(il.enf.earlierSettled.source, 'source')}`)).join('<br>') + `<br><span class="note">${esc(il.enf.matchNote)}</span>` : '';
      }
      // This month (the calendar month now, from the usage entered), a year, the break-even, and the whole bill.
      const ptcAt = (rt, k) => (rt ? (O.rateCost(rt, k) * 100) / Math.max(1, k) : latestCents);
      const nowR = rateFor(util, new Date()) || latest, mNow = new Date().getMonth(), kNow = u.byCal[mNow];
      if (nowR && r.out) {
        const pNow = ptcAt(nowR, kNow), sNow = V.monthSaving(kNow, c, f, pNow);
        const year = months.reduce((a, k, i) => a + V.monthSaving(k, c, f, ptcAt(rates[i] || latest, k)), 0);
        const be = V.breakEven(f, c, pNow);
        r.out += ` This month (${MONTHS[mNow]}, ${kNow.toLocaleString('en-US')} kWh): about ${money(Math.abs(sNow))} ${sNow >= 0 ? 'less' : 'more'} than the ${pNow.toFixed(2)}¢ price to compare. Over a year at your usage: about ${money(Math.abs(year))} ${year >= 0 ? 'less' : 'more'}${knownN < 12 ? ' if the latest price to compare held' : ''}.`;
        if (be) r.out += ` Because of the $${f.toFixed(2)} monthly fee, it saves only in months above about ${Math.round(be / 10) * 10} kWh.`;
        r.out += ' Already on this contract? Check its end date: many fixed contracts, 36-month ones included, roll to a variable price when they end.';
      }
      const obNow = fullBill(dr, st, util.key, c, [kNow], f);
      if (obNow && r.out) r.out += ` Your whole bill this month with this offer: about ${money(obNow.total)} (${fullBillText(obNow, st, util.name, dr).parts}).`;
      r.lines = [`An offer I'm checking: ${c}¢ per kWh${f ? ` + $${f} a month` : ''}${il && view.offerS ? `, from "${view.offerS}"` : ''}.`, r.out ? { mine: true, text: r.out } : '', r.past ? { mine: true, text: r.past } : '', ...(r.hits || [])];
      return r;
    };
    if (st === 'OH') list += calc;
    else if (calc) side = calc + side;
    // PA, MD, IL: the selected offer is the one typed into the offer check.
    const calcVerdict = () => {
      const c = +view.offerC, f = +view.offerF || 0;
      if (!c) return V.verdict({ offer: null, stay: stayName, noOffer: `No offer entered. ${st === 'IL' ? 'Illinois\'s offer list can\'t be read automatically' : NOLIST.has(st) ? `Offers aren't collected for ${s.name} (see ${SHOP[st].linkText || SHOP[st].name})` : `Supplier offers aren't collected for ${s.name} yet`}: enter one in "Check an offer" for a verdict.`, resets, aggregation: aggNote });
      let offerCost, stayCost, n;
      if (knownN) { offerCost = months.reduce((a, k, i) => a + (known[i] ? (k * c) / 100 + f : 0), 0); stayCost = ptcTotal; n = knownN; }
      else if (latestCents != null) { offerCost = (u.kwh * c) / 100 + 12 * f; stayCost = (u.kwh * latestCents) / 100; n = 12; }
      else return V.verdict({ offer: null, stay: stayName, noOffer: `${util.name}'s default supply rate changes every month rather than sitting at one posted price. Compare your ${c}¢ offer against the supply rates on your past 12 bills.`, resets, aggregation: aggNote });
      let history = null;
      if (il && il.lastRows.length) {
        const cs = il.lastRows.map((r) => r.cents + (r.pea || 0));
        history = { low: Math.min(...cs), high: Math.max(...cs), period: `${fmtMonth(il.lastRows[0].month)} to ${fmtMonth(il.lastRows[il.lastRows.length - 1].month)} (price plus the monthly adjustment)`, offerCents: c + (f * 100) / Math.max(1, avgKwh) };
      }
      const vv = V.verdict({ offer: `the offer at ${c}¢${f ? ` + $${f} a month` : ''}${il && view.offerS ? ` from ${view.offerS}` : ''}`, stay: stayName, offerCost, stayCost, months: n, cancelFee: 0, history, fee: f, offerCents: c, ptcCents: supplyC, onContract: true, resets, aggregation: aggNote });
      if (!knownN) vv.reasons.unshift('No standard price is posted for the months ahead; this uses the latest one.');
      return vv;
    };
    const supplyC = ptcCentsKnown || latestCents;
    const usesCalc = CALC.has(st) || st === 'IL';
    if (usesCalc) v = calcVerdict();
    const calcSel = () => (+view.offerC ? { name: `the offer at ${+view.offerC}¢${+view.offerF ? ` + $${+view.offerF} a month` : ''}`, cents: +view.offerC, fee: +view.offerF || 0 } : null);
    if (usesCalc) sel = calcSel();
    // The whole bill: the selected offer's, with the standard price's next to it.
    const stayFb = fullBill(dr, st, util.key, supplyC, months);
    const billBox = (sl) => {
      const sb = sl ? fullBill(dr, st, util.key, sl.cents, months, sl.fee) : null;
      if (stayFb && sb) {
        const xs = fullBillText(sb, st, util.name, dr), x0 = fullBillText(stayFb, st, util.name, dr);
        return `<b>Your whole bill with ${esc(sl.name)}, a month on average: about ${money(sb.total)}</b> = ${xs.parts}. On the ${esc(term)}: about ${money(stayFb.total)} = ${x0.parts}. Delivery: ${esc(util.name)}, ${esc(sb.co.schedule)} (${ext(sb.co.sources[0], 'official price sheet')}), <b>the same whoever you buy from</b>.${esc(xs.gap)} ${esc(xs.local)}${asof(deliveryDate(sb.co))}`;
      }
      if (stayFb) return fullBillHtml(stayFb, st, util.name, dr);
      return billHtml(st, sl ? sl.cents : supplyC, u.kwh);
    };
    const billLines = (sl) => {
      const sb = sl ? fullBill(dr, st, util.key, sl.cents, months, sl.fee) : null;
      if (!stayFb) return [{ mine: true, text: plain(billHtml(st, sl ? sl.cents : supplyC, u.kwh)) }];
      const x0 = fullBillText(stayFb, st, util.name, dr);
      return [sb ? { mine: true, text: `With ${sl.name}, a month on average at my usage: about ${A.dollars(sb.total)} = ${fullBillText(sb, st, util.name, dr).parts}.` } : '', { mine: true, text: `On the ${term}: about ${A.dollars(stayFb.total)} = ${x0.parts}.` }];
    };
    if (best) best = best.replace(/<\/div>$/, `<p class="note" id="billBox">${billBox(sel)}</p></div>`);
    if (stayFb) {
      const co = stayFb.co, x = fullBillText(stayFb, st, util.name, dr), items = [...co.fixed.map((i) => `${i.name}: $${+i.dollars.toFixed(3)} a month`), ...co.perKwh.map((i) => `${i.name}: ${i.tiers ? i.tiers.filter((t) => t.cents).map((t, j, a) => `${+t.cents.toFixed(5)}¢ per kWh`).join(', ') : `${+i.cents.toFixed(5)}¢ per kWh`}`), ...(co.pct || []).map((i) => `${i.name}: ${i.pct}% of ${i.of === 'base' ? 'the base distribution charges' : 'delivery'}`)];
      modelBlocks.push({ heading: `My whole bill: supply + ${util.name}'s delivery + statewide taxes`, lines: [() => billLines(usesCalc ? calcSel() : sel), `${util.name}'s delivery charges (${co.schedule}, effective ${D.fmt(co.effective)}, next change due ${day(co.nextChange)}; ${D.line(co)}), the same whoever supplies: ${items.join('; ')}.`, x.gap.trim(), x.local] });
      sources.push(`${util.name} delivery charges: ${co.sources.join(' , ')}`);
      if (dr.states[st] && dr.states[st].taxSrc) sources.push(`statewide tax: ${dr.states[st].taxSrc}`);
    } else {
      modelBlocks.push({ heading: 'My whole bill (rough: no delivery charges collected for this company yet)', lines: [`${s.name} households paid ${ALL_IN.states[st].cents.toFixed(2)}¢ per kWh all in, ${ALL_IN.period} (EIA; ${D.line(ALL_IN.states[st])}); the supply price is only part of that.`, () => billLines(usesCalc ? calcSel() : sel), 'A supplier sets only the supply price; delivery, taxes and fees are the same whoever supplies.'] });
      sources.push(`average all-in price: EIA Electric Power Monthly Table 5.6.B, ${ALL_IN.period}, ${ALL_IN.src}`);
    }
    // What can I change? (DECISIONS 45)
    const gopts = await getJson('options.json');
    const ptcAtG = (i, k) => { const rt = rates[i] || latest; return rt ? (O.rateCost(rt, k) * 100) / Math.max(1, k) : latestCents; };
    const ptcYear = months.reduce((a, k, i) => a + (ptcAtG(i, k) * k) / 100, 0);
    const curR = rateFor(util, new Date()) || latest;
    const ptcEnds = curR && curR.to ? fmtDate(curR.to) : '';
    const hasAgg = G.entries(gopts, st, util.key, 'aggregation').length > 0;
    const shareHtml = (() => {
      if (stayFb) { const sh = G.deliveryShare(stayFb); return `At your usage it's about ${Math.round(sh.share * 100)}% of your bill on the standard price: ${money(sh.delivery)} of ${money(sh.total)} a month${stayFb.taxes ? ', state tax included' : ''}.`; }
      const x = C.billSplit(ALL_IN.states[st].cents, supplyC, u.kwh);
      return x ? `Roughly ${Math.round(x.share * 100)}% of the bill (from ${esc(STATE_NAMES[st])}'s average price; this company's charges aren't collected yet).` : '';
    })();
    const rangeText = (() => {
      if (il && il.lastRows.length) { const cs = il.lastRows.map((r) => +(r.cents + (r.pea || 0)).toFixed(3)); return `${util.name}'s price with its monthly adjustment, ${fmtMonth(il.lastRows[0].month)} to ${fmtMonth(il.lastRows[il.lastRows.length - 1].month)}: low ${Math.min(...cs).toFixed(2)}¢, high ${Math.max(...cs).toFixed(2)}¢ per kWh.`; }
      const ps = [...(util.periods || [])].filter((p) => p.cents).sort((a, b) => String(a.from || '').localeCompare(String(b.from || '')));
      if (!ps.length) return '';
      const lo = Math.min(...ps.map((p) => p.cents)), hi = Math.max(...ps.map((p) => p.cents));
      const when = (p) => (p.from && p.to ? D.range(p.from, p.to) : p.to ? `until ${fmtDate(p.to)}` : `from ${fmtDate(p.from)}`);
      return `${util.name}'s ${term} collected here: ${ps.map((p) => `${rateText(p)} (${when(p)})`).join('; ')}${ps.length > 1 ? `: low ${lo}¢, high ${hi}¢` : ''}. Earlier prices weren't collected, so there's no past-year range to show.`;
    })();
    const offerCheckG = () => {
      const c = +view.offerC, f = +view.offerF || 0;
      if (!(c > 0)) return null;
      if (supplyC == null) return { cents: c, fee: f, year: null };
      return { cents: c, fee: f, year: G.offerYear(months, c, f, ptcAtG) };
    };
    const enteredBest = () => {
      if (!usesCalc || !(+view.offerC) || (!knownN && latestCents == null)) return null;
      const vv = calcVerdict(), c = +view.offerC, f = +view.offerF || 0;
      const offerCost = knownN ? months.reduce((a, k, i) => a + (known[i] ? (k * c) / 100 + f : 0), 0) : (u.kwh * c) / 100 + 12 * f;
      const stayCost = knownN ? ptcTotal : (u.kwh * latestCents) / 100;
      return { name: `the offer you entered (${c}¢${f ? ` + $${f} a month` : ''})`, save: stayCost - offerCost, months: knownN || 12, kind: vv.kind, headline: vv.headline, entered: true };
    };
    const soEntry = G.entries(gopts, st, util.key, 'rate').find((e) => e.saveFromPtcPct);
    const otherHelps = G.entries(gopts, st, util.key, 'help');
    const otherNotes = G.entries(gopts, st, util.key, 'note');
    const g = {
      st, utilName: util.name, rangeText, jumps: G.jumps(gopts, st, util.key),
      helpEntries: otherHelps, noteEntries: otherNotes,
      shareHtml,
      supplierHtml: `You can change it: keep ${esc(util.name)}'s standard price (${SHORT[st]}), or pick a supplier${hasAgg ? ' or your town\'s program' : ''}. Delivery stays the same either way.`,
      options: () => {
        const out = [{ title: `Stay on ${util.name}'s standard price (${SHORT[st]})`, amount: null, mine: supplyC != null, text: supplyC != null ? `About ${money(ptcYear)} a year for supply at your usage${knownN < 12 ? ' (where the next price isn\'t posted, at the latest one)' : ''}.${ptcEnds ? (st === 'IL' ? ` It's set until ${ptcEnds}, plus a monthly adjustment.` : ` It holds until ${ptcEnds}, then changes.`) : ''} No contract.` : `${util.name}'s supply price changes every month based on wholesale market costs. No contract.`, asOf: rateDate }];
        const eb = enteredBest();
        if (stepBest) out.push({ title: `A supplier contract: ${stepBest.name}`, amount: stepBest.save, unit: `over ${stepBest.months} months`, text: `${view.pick ? 'Your selection' : 'The cheapest fixed offer for your usage'}. Every offer, with its traps, is in the list below.`, asOf: stepBest.asOf });
        else if (usesCalc) out.push({ title: 'A supplier contract', amount: eb ? eb.save : null, unit: eb ? `over ${eb.months} months, the offer you entered` : '', text: `Offers aren't collected here: compare them on ${SHOP[st].name} and check one in "Check an offer" above. Look at how long the price lasts and what it changes to.`, url: SHOP[st].url, linkText: SHOP[st].name });
        for (const e of G.entries(gopts, st, util.key, 'aggregation')) out.push({ title: e.name, text: e.text, url: e.url, linkText: 'More', asOf: D.line(e) });
        if (greenOpt) out.push({ title: `Green: ${greenOpt.name} (100% renewable)`, amount: greenOpt.save, unit: `over ${greenOpt.months} months`, text: 'The cheapest 100% renewable fixed offer listed.', asOf: greenOpt.asOf });
        else if (SHOP[st]) out.push({ title: 'Green power', text: `Renewable offers are listed on ${SHOP[st].name}; check one the same way.`, url: SHOP[st].url, linkText: SHOP[st].name });
        for (const e of G.entries(gopts, st, util.key, 'rate')) out.push({ title: e.name, amount: e.saveFromPtcPct && supplyC != null ? (ptcYear * e.saveFromPtcPct) / 100 : null, text: e.text, url: e.url, linkText: 'More', asOf: D.line(e) });
        out.push(...helpSummaryOption(otherHelps));
        const co = stayFb && stayFb.co, taxes = dr.states[st] ? dr.states[st].taxes : [];
        const less = supplyC != null ? G.usingLess(months, supplyC, co ? (k, i) => { const b = C.monthBill(co, k, taxes, { month: order[i] + 1, supply: (k * supplyC) / 100 }); return b.delivery + b.taxes; } : null) : { total: (u.kwh * (ALL_IN.states[st].cents || 0) * 0.1) / 100, supply: null, delivery: null };
        out.push({ title: 'Use less', amount: less.total, text: less.supply != null ? `Using 10% less would save about ${money(less.total)} a year: ${money(less.supply)} on supply${less.delivery != null ? ` and ${money(less.delivery)} on per-kWh delivery charges${taxes.length ? ' and tax' : ''}, which go down with use too` : '; per-kWh delivery charges go down too (not collected for this company)'}.` : `Using 10% less would save roughly ${money(less.total)} a year at ${s.name}'s average price.` });
        return out;
      },
      step: () => ({ st, util: util.key, utilName: util.name, answers, help: otherHelps, ptcCents: supplyC, ptcEnds, offerCheck: offerCheckG(), best: stepBest || enteredBest(), standardOffer: soEntry ? { save: (ptcYear * soEntry.saveFromPtcPct) / 100, url: soEntry.url } : null, stayCost: ptcYear, offersListed: !usesCalc, shopAt: SHOP[st], fixedAlt: fixedTop, calcWhere: st === 'OH' ? 'at the end of the list below' : 'above', ptcAdjusts: st === 'IL', ptcAbout: !!(curR && curR.tiers) }),
    };
    g.jumpsHtml = jumpsHtml(g.jumps, rangeText);
    modelBlocks.push({ heading: 'What can I change? (the page\'s guide)', lines: [() => guideLines(g)] });
    const answer = `<div class="side">${best}${verdictHtml(v, st, extraSwitch)}</div><div class="side">${side}</div>`;
    const makeModel = () => {
      const cr = calcResult();
      const vNow = usesCalc ? calcVerdict() : v;
      const blocks = modelBlocks.map((b) => ({ ...b, lines: b.lines ? b.lines.flatMap((l) => (typeof l === 'function' ? l() : [l])) : b.lines }));
      const db = discountBlock(g);
      if (db) blocks.push(db);
      if (cr.lines.length) blocks.push({ heading: 'Offer check', lines: cr.lines });
      blocks.push({ heading: 'Selected offer and verdict (Should I switch?)', lines: [selLine || (usesCalc && calcSel() ? `Selected: ${calcSel().name} (entered in the offer check).` : 'No offer selected.'), ...verdictLines(vNow)] });
      blocks.push({ heading: 'Why most people who switch pay more (what this site says)', lines: [plain(switchText(st, extraSwitch))] });
      return { ...model, url: '', mine: [u.line], withheld: 'My usage, and the costs worked out from it, are left out.', blocks, sources, question: QUESTIONS[view.q] };
    };
    const listSummary = OFFER_SRC[st] ? 'Every offer, with the standard price by month' : st === 'OH' ? `Every offer (${oh ? oh.offers.length : 0}), the standard price by month, and an offer check` : st === 'IL' ? 'The price history, town programs and Attorney General actions' : 'The standard price by month';
    return { answer, list, listSummary, makeModel, guide: g, afterRender: () => wireCalc(calcResult, usesCalc ? () => { $('#verdictBody').innerHTML = verdictBody(calcVerdict()); $('#billBox') && ($('#billBox').innerHTML = billBox(calcSel())); } : null) };
  }
  function wireCalc(calcResult, onChange) {
    if (!$('#offerC')) return;
    const upd = (typing) => {
      view.offerC = $('#offerC').value; view.offerF = $('#offerF').value;
      if ($('#offerS')) view.offerS = $('#offerS').value.slice(0, 80);
      const r = calcResult();
      $('#offerOut').textContent = r.out || '';
      $('#offerPast').textContent = r.past || '';
      $('#offerWarn').innerHTML = r.warnHtml || '';
      if (onChange) onChange();
      guideUpdate(false);
      if (typing) { syncUrl(false); refreshAsk(); }
    };
    for (const id of ['#offerC', '#offerF', '#offerS']) if ($(id)) $(id).addEventListener('input', () => upd(true));
    upd(false);
  }

  // Households can't choose a supplier (MI, VA): the utility's price at their usage, roughly, and what they can change.
  async function renderNoChoice(u, st) {
    const d = await getJson('default-rates.json');
    const s = d.states.find((x) => x.state === st);
    const util = s.utilities.find((x) => x.key === view.area);
    const c = CHOICE[st];
    const a = ALL_IN.states[st].cents, year = (u.kwh * a) / 100;
    const gopts = await getJson('options.json');
    const rates = G.entries(gopts, st, util.key, 'rate');
    const less = (year * 0.1);
    const roughLine = `${s.name} households paid ${a.toFixed(2)}¢ per kWh all in (${ALL_IN.period}, EIA), so at your usage a bill is roughly ${money(year / 12)} a month, ${money(year)} a year. It's a state average, not ${util.name}'s own rates. ${D.line(ALL_IN.states[st])}.`;
    const best = `<div class="card best none">${kicker('You can\'t choose a supplier here')}<p class="big"><b>${esc(util.name)}</b> delivers your electricity and sells it.</p><p>${esc(c.text)}</p><p class="note">${esc(s.name)} households paid ${a.toFixed(2)}¢ per kWh all in (${ALL_IN.period}, ${ext(ALL_IN.src, 'EIA')}), so at your usage a bill is roughly <b>${money(year / 12)} a month</b>, ${money(year)} a year. It's a state average, not ${esc(util.name)}'s own rates.${asof(`State average: ${D.line(ALL_IN.states[st])}`)}</p><p class="note">Sources: ${c.src.map(([t, h]) => ext(h, esc(t))).join(' · ')}</p></div>`;
    const v = { kind: 'stay', headline: `You can't switch suppliers: you buy from ${util.name}`, reasons: [s.noChoiceWhy || c.text, 'What you can change: your rate plan (when you use power), bill help if your income qualifies, and how much you use. See "What can I change?" below.'] };
    const ncHelps = G.entries(gopts, st, util.key, 'help');
    const ncNotes = G.entries(gopts, st, util.key, 'note');
    const g = {
      st, noChoice: true, utilName: util.name, rangeText: '', jumps: [], jumpsHtml: '',
      helpEntries: ncHelps, noteEntries: ncNotes,
      shareHtml: '',
      supplierHtml: `Here you can't pick who sells it: ${esc(util.name)} does. What you can change is how you're billed and how much you use.`,
      options: () => [
        ...G.entries(gopts, st, util.key, 'aggregation').map((e) => ({ title: e.name, amount: null, text: e.text, url: e.url, linkText: 'More', asOf: D.line(e) })),
        ...rates.map((e) => ({ title: e.name, amount: null, text: e.text, url: e.url, linkText: 'More', asOf: D.line(e) })),
        ...helpSummaryOption(ncHelps),
        { title: 'Use less', amount: less, text: `Using 10% less would save roughly ${money(less)} a year at ${s.name}'s average price.` },
      ],
      step: () => ({ st, noChoice: true, util: util.key, utilName: util.name, answers, help: ncHelps, plans: rates, useLess: less }),
    };
    const modelBlocks = [
      { heading: `Can I choose? ${s.name}, ${util.name}`, lines: [c.text, c.where] },
      { heading: 'My bill, roughly', lines: [{ mine: true, text: roughLine }] },
      { heading: 'What can I change? (the page\'s guide)', lines: [() => guideLines(g)] },
    ];
    const makeModel = () => {
      const blocks = modelBlocks.map((b) => ({ ...b, lines: b.lines.flatMap((l) => (typeof l === 'function' ? l() : [l])) }));
      const db = discountBlock(g);
      if (db) blocks.push(db);
      const q = view.q === 'discounts' ? QUESTIONS.discounts : 'I can\'t choose a supplier. Which of these plans or programs could lower my bill, given my usage? Ask me what I need to know.';
      return { intro: `Electricity in ${s.name} for ${util.name} customers, who can't choose a supplier: the bill roughly, optional plans and help, from Power Plan Check.`, url: '', mine: [u.line], withheld: 'My usage, and the costs worked out from it, are left out.', blocks, sources: [...c.src.map(([t, h]) => `${t}: ${h}`), `average all-in price: EIA Electric Power Monthly Table 5.6.B, ${ALL_IN.period}, ${ALL_IN.src}`], caveats: ['The bill is a state average price times my usage, not the utility\'s own rates.'], question: q };
    };
    return { answer: `<div class="side">${best}<div class="card switch">${kicker('Should I switch?')}<div id="verdictBody">${verdictBody(v)}</div></div></div>`, list: '', listSummary: '', makeModel, guide: g };
  }

  async function renderNone(st) {
    const c = CHOICE[st];
    const gopts = await getJson('options.json');
    const helps = G.entries(gopts, st, null, 'help');
    const notes = G.entries(gopts, st, null, 'note');
    const g = (helps.length || notes.length) ? {
      st, statewideOnly: true,
      statewideIntro: 'Even if your co-op or city utility sets its own rates, statewide assistance and weatherization programs below may still apply—check with your utility for local discounts too.',
      helpEntries: helps, noteEntries: notes,
    } : null;
    return {
      answer: `<div class="card best none">${kicker('No choice of supplier here')}<p>${esc(c.text)}</p><p class="note">Sources: ${c.src.map(([t, h]) => ext(h, esc(t))).join(' · ')}</p></div>`,
      list: '', listSummary: '', guide: g,
      makeModel: () => {
        const db = discountBlock(g);
        const q = view.q === 'discounts' ? QUESTIONS.discounts : 'Can I choose who sells me electricity where I live, and if not, how can I lower my bill?';
        return { intro: `Can I choose an electricity supplier? ${$('#state').selectedOptions[0].textContent}, served by: ${c.none.replace(/^Not listed: /, '')}. From Power Plan Check.`, url: '', blocks: [{ lines: [c.text, c.where] }, ...(db ? [db] : [])], sources: c.src.map(([t, h]) => `${t}: ${h}`), question: q };
      },
    };
  }

  let renderSeq = 0;
  async function render() {
    const seq = ++renderSeq;
    const u = usage();
    usageSummary(u);
    const st = view.st;
    let r;
    try {
      ALL_IN = await getJson('state-averages.json');
      if (view.area === NONE) r = await renderNone(st);
      else if (u.kwh <= 0) r = { answer: '<p class="muted">Enter your monthly use, or a yearly total for a typical home.</p>', list: '', listSummary: '', makeModel: null };
      else if (st === 'TX') r = await renderTexas(u);
      else if (NOCHOICE.has(st)) r = await renderNoChoice(u, st);
      else r = await renderOther(u, st);
    } catch (e) {
      r = { answer: `<p class="unk">Couldn't load the plan data (${esc(e.message)}).</p>`, list: '', listSummary: '', makeModel: null };
    }
    const shut = await getJson('options.json').then((o) => shutoffHtml(o, st, view.area)).catch(() => "<p>Couldn't load this. Call the company on the notice.</p>");
    if (seq !== renderSeq) return;
    $('#shutoffHelp').innerHTML = shut;
    $('#answer').innerHTML = `<div class="answer">${r.answer}</div>`;
    guide = r.guide || null;
    guideRender();
    $('#results').innerHTML = r.list;
    $('#listSummary').textContent = r.listSummary;
    $('#listBox').hidden = !r.list;
    $('#faqSwitch').innerHTML = switchText(st);
    $('#faqOften').innerHTML = oftenHtml(st);
    if (r.afterRender) r.afterRender();
    last = r.makeModel;
    refreshAsk();
  }

  // ---------- Take it to your AI ----------
  function currentText() {
    if (!last) return '';
    const m = last();
    m.url = pageUrl();
    return A.build(m, { includeMine: $('#includeMine').checked });
  }
  function refreshAsk() {
    const text = currentText();
    $('#copyText').textContent = text;
    $('#askBox').hidden = !text;
    const mine = $('#includeMine').checked && (view.area !== NONE || hasPersonalHousehold());
    document.querySelectorAll('#askBox a[data-ai]').forEach((a) => {
      const l = A.askLink(a.dataset.ai, text, { includesMine: mine, url: pageUrl(), question: QUESTIONS[view.q] });
      a.href = l.href;
      a.dataset.copy = l.copyFirst ? '1' : '';
    });
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
  let statusTimer = 0;
  function status(t) {
    $('#copyStatus').textContent = t;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { $('#copyStatus').textContent = ''; }, 2000);
  }
  $('#copyAi').addEventListener('click', async () => {
    const ok = await copy(currentText());
    status(ok ? 'Copied' : 'Couldn\'t copy: select the text under "See what\'s copied".');
    $('#copyAi').textContent = ok ? 'Copied' : 'Copy for AI';
    setTimeout(() => { $('#copyAi').textContent = 'Copy for AI'; }, 2000);
  });
  $('#askBox').addEventListener('click', (e) => {
    const a = e.target.closest('a[data-ai]');
    if (!a || !a.dataset.copy) return;
    // The link opens in a new tab with a short note; the data goes to the clipboard first, to paste there.
    copy(currentText()).then((ok) => status(ok ? `Copied. Paste it into ${A.AI[a.dataset.ai].name}.` : 'Couldn\'t copy: select the text under "See what\'s copied".'));
  });
  $('#includeMine').addEventListener('change', refreshAsk);
  // The guide's questions: answers stay in memory (no syncUrl, no save); update in place without rebuilding DOM.
  $('#guide').addEventListener('submit', (e) => { e.preventDefault(); });
  $('#guide').addEventListener('change', (e) => {
    const id = e.target.id;
    if (id === 'hhPeople' || id === 'hhChildren' || id === 'hhYoung') {
      if (id === 'hhPeople') household.people = e.target.value ? +e.target.value : null;
      if (id === 'hhChildren') {
        household.children = +e.target.value || 0;
        if (!household.children) { household.young = false; if ($('#hhYoung')) $('#hhYoung').checked = false; }
      }
      if (id === 'hhYoung') {
        household.young = !!e.target.checked;
        if (household.young && !household.children) { household.children = 1; if ($('#hhChildren')) $('#hhChildren').value = '1'; }
      }
      updateDiscounts();
      refreshAsk();
      return;
    }
    const m = /^g-(contract|fixed|help)$/.exec(e.target.name || '');
    if (!m) return;
    answers[m[1]] = e.target.value;
    guideUpdate(m[1] === 'help');
    refreshAsk();
  });
  $('#guide').addEventListener('click', (e) => {
    if (e.target.id === 'toggleDiscounts') {
      const items = [...document.querySelectorAll('#discountsBox details.disc-item')];
      const openAll = !items.every((d) => d.open);
      items.forEach((d) => { d.open = openAll; });
      syncToggleLabel();
    }
  });
  $('#guide').addEventListener('toggle', (e) => {
    if (e.target.classList && e.target.classList.contains('disc-item')) syncToggleLabel();
  }, true);
  $('#question').addEventListener('change', () => { view.q = $('#question').value; syncUrl(false); refreshAsk(); });

  // ---------- wiring ----------
  buildMonths();
  $('#billMonth').innerHTML = '<option value="">a usual month</option>' + MONTHS.map((m, i) => `<option value="${i}">${m}</option>`).join('');
  const debounce = (() => { let t = 0; return (f) => { clearTimeout(t); t = setTimeout(f, 250); }; })();
  $('#results').addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.o;
    if (!k) return;
    view.opts[k] = e.target.checked;
    syncUrl(true); save(); render();
  });
  $('#results').addEventListener('click', (e) => { if (e.target.id === 'showAll') { view.all = true; syncUrl(true); render(); } });
  // Selecting an offer: a new history entry, so back returns to the previous selection.
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    e.preventDefault();
    view.pick = b.dataset.pick;
    syncUrl(true);
    await render();
    $('#answer').scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
  $('#state').addEventListener('change', async () => {
    view.st = $('#state').value; view.area = null; view.offerC = view.offerF = view.offerS = view.pick = '';
    if (store.kind === 'bill' && +$('#bill').value > 0) await fromBill();
    else if (store.kind !== 'mine') reshape();
    await setupArea(); syncUrl(true); save(); render();
  });
  $('#area').addEventListener('change', async () => { view.area = $('#area').value; view.pick = ''; await setupArea(); syncUrl(true); save(); render(); });
  $('#months').addEventListener('input', () => { clearBill(); store.kind = 'mine'; $('#annual').value = readMonths().reduce((a, b) => a + b, 0); save(); debounce(render); });
  const clearBill = () => { billSeq++; $('#bill').value = ''; $('#billNote').textContent = BILL_NOTE; };
  const onBill = async () => { await fromBill(); save(); debounce(render); };
  $('#bill').addEventListener('input', onBill);
  $('#billMonth').addEventListener('change', onBill);
  $('#annual').addEventListener('input', () => { scaleAnnual(); clearBill(); save(); debounce(render); });
  $('#fillTypical').addEventListener('click', () => { clearBill(); fillTypical(); save(); render(); });
  // "How to use this site" is open on a first visit and closed after. Only that fact is stored.
  const howto = $('#howto');
  try { howto.open = !localStorage.getItem(HELP); localStorage.setItem(HELP, '1'); } catch { howto.open = true; }

  function syncControls() {
    $('#state').value = view.st;
    $('#question').value = view.q;
  }
  // Old links carried usage after "#" (#TX/oncor/960,900,...). Read them once into this browser, then drop the
  // hash (syncUrl replaces the address), so usage never stays in the address.
  function fromHash() {
    const m = decodeURIComponent(location.hash.slice(1)).split('/');
    if (m.length < 3 || !CHOICE[m[0]]) return false;
    const months = m[2].split(',').map((x) => Math.max(0, Math.round(+x || 0)));
    if (months.length !== 12) return false;
    view.st = m[0]; view.area = m[1];
    store.months = months; store.kind = 'mine';
    return true;
  }
  window.addEventListener('popstate', async () => {
    applyParams(new URLSearchParams(location.search));
    syncControls();
    await setupArea();
    render();
  });
  (async () => {
    if (store.st && CHOICE[store.st]) view.st = store.st;
    if (store.area) view.area = store.area;
    if (store.opts) for (const k of OPT_KEYS) if (typeof store.opts[k] === 'boolean') view.opts[k] = store.opts[k];
    fromHash();
    const q = new URLSearchParams(location.search);
    if (q.has('st')) applyParams(q);
    syncControls();
    await setupArea();
    if (store.annual) $('#annual').value = store.annual;
    if (store.kind === 'mine' && store.months && store.months.some((x) => x > 0)) { writeMonths(store.months); $('#annual').value = store.months.reduce((a, b) => a + b, 0); }
    else reshape();
    syncUrl(false);
    save();
    render();
  })();
})();
