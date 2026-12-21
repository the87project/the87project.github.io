/* Generated from the sources listed on the page. Do not hand-edit:
   regenerate so the arithmetic stays consistent. */
const SPENDING = {
 "year": "2025-26",
 "tme": 1360.1,
 "psnb": 134.3,
 "pop": 69487000,
 "borrowedP": 9.87,
 "interestP": 9.58,
 "receiptsP": 90.13,
 "seatPeople": 798701,
 "frm": [
  {
   "n": "Income tax",
   "p": 24.04,
   "bn": 326.9,
   "src": "S3",
   "note": null,
   "borrowed": false
  },
  {
   "n": "National Insurance",
   "p": 14.77,
   "bn": 200.8,
   "src": "S3",
   "note": null,
   "borrowed": false
  },
  {
   "n": "VAT",
   "p": 13.22,
   "bn": 179.9,
   "src": "S3",
   "note": null,
   "borrowed": false
  },
  {
   "n": "Corporation tax",
   "p": 6.99,
   "bn": 95.1,
   "src": "S3",
   "note": null,
   "borrowed": false
  },
  {
   "n": "Every other HMRC tax",
   "p": 9.93,
   "bn": 135.0,
   "src": "S3",
   "note": "Fuel, capital gains, stamp duty, inheritance, alcohol, tobacco, air passenger duty and about twenty more. None of them reaches £1 of the £100 on its own except fuel duty and capital gains tax.",
   "borrowed": false
  },
  {
   "n": "Council tax, business rates and other income",
   "p": 21.17,
   "bn": 288.0,
   "src": "derived",
   "note": "Not published as a single figure here. It is what is left once HMRC receipts are taken off total receipts, and total receipts are themselves derived as spending minus borrowing. Treat it as a residual, not a measurement.",
   "borrowed": false
  },
  {
   "n": "Borrowed",
   "p": 9.87,
   "bn": 134.3,
   "src": "S5",
   "note": "The public sector borrowed £134.3bn in the year to March 2026, 4.4% of GDP.",
   "borrowed": true
  }
 ],
 "to": [
  {
   "k": "sp",
   "n": "Social protection",
   "p": 29.95,
   "bn": 407.3,
   "why": null
  },
  {
   "k": "hl",
   "n": "Health",
   "p": 18.93,
   "bn": 257.5,
   "why": "The NHS publishes a great deal about who it treats, but nothing that answers how many of 87 this reaches without inventing a definition of being reached. Almost everyone is registered with a GP; far fewer were treated last year."
  },
  {
   "k": "gps",
   "n": "General public services",
   "p": 12.17,
   "bn": 165.5,
   "why": null
  },
  {
   "k": "aa",
   "n": "Accounting adjustments",
   "p": 9.74,
   "bn": 132.5,
   "why": "Not a service and not a department: the bridge between what departments spend and what the National Accounts measure. It is here because leaving it out would stop the £100 adding up."
  },
  {
   "k": "ed",
   "n": "Education",
   "p": 9.24,
   "bn": 125.7,
   "why": "Pupils, students and children in early years are all counted, by DfE and HESA. Those figures are not gathered here yet, which makes this the biggest gap on the page."
  },
  {
   "k": "ec",
   "n": "Economic affairs",
   "p": 6.91,
   "bn": 94.0,
   "why": null
  },
  {
   "k": "df",
   "n": "Defence",
   "p": 4.81,
   "bn": 65.4,
   "why": "A public good in the strict sense: it cannot be supplied to one person and withheld from the next. There is no count to draw, rather than a count nobody has published."
  },
  {
   "k": "po",
   "n": "Public order and safety",
   "p": 4.1,
   "bn": 55.7,
   "why": "Police, courts, prisons and fire. Same problem as defence for most of it, though prisons and victims of recorded crime are countable."
  },
  {
   "k": "hc",
   "n": "Housing and community",
   "p": 1.65,
   "bn": 22.5,
   "why": "Social and affordable housing, homelessness services, local amenities. MHCLG publishes counts for most of it; they are not gathered here yet."
  },
  {
   "k": "en",
   "n": "Environment protection",
   "p": 1.41,
   "bn": 19.2,
   "why": "Waste, water, pollution control. Universal in the same way defence is."
  },
  {
   "k": "rc",
   "n": "Recreation, culture and religion",
   "p": 1.11,
   "bn": 15.1,
   "why": "Libraries, museums, parks, sport, broadcasting."
  },
  {
   "k": "eu",
   "n": "EU transactions",
   "p": -0.01,
   "bn": -0.2,
   "why": "A small negative balance."
  }
 ],
 "kids": {
  "sp": [
   {
    "n": "State Pension",
    "bn": 146.2,
    "p": 10.75,
    "seats": 16.56,
    "caseload": 13226,
    "unit": "person",
    "per": 11051
   },
   {
    "n": "Universal Credit",
    "bn": 80.4,
    "p": 5.91,
    "seats": 8.07,
    "caseload": 6448,
    "unit": "family",
    "unitNote": "Counted by family or household, not by person, so no per-person figure is shown.",
    "takeup": {
     "rate": null,
     "label": "72% of entitled families claimed Universal Credit or its equivalents",
     "note": "DWP puts take-up at 72% of entitled families in the year to March 2025, but states in the same release that its take-up caseload is not comparable with the caseload in the benefit expenditure tables used on this page. The two numbers cannot be divided into one another, so no entitled bus is drawn."
    }
   },
   {
    "n": "Personal Independence Payment",
    "bn": 28.5,
    "p": 2.1,
    "seats": 4.86,
    "caseload": 3880,
    "unit": "person",
    "per": 7344
   },
   {
    "n": "Housing benefit",
    "bn": 13.1,
    "p": 0.96,
    "seats": 1.97,
    "caseload": 1574,
    "unit": "family",
    "unitNote": "Counted by family or household, not by person, so no per-person figure is shown.",
    "takeup": {
     "rate": 83,
     "pens": true,
     "label": "83% of entitled pensioner families received Housing Benefit",
     "note": "DWP publishes take-up for Housing Benefit for pensioners only, at 83% in the year to March 2025. There is no published take-up figure for working-age Housing Benefit, so this cannot be applied to the whole caseload and no entitled bus is drawn."
    }
   },
   {
    "n": "Attendance Allowance",
    "bn": 8.5,
    "p": 0.62,
    "seats": 2.2,
    "caseload": 1755,
    "unit": "person",
    "per": 4836
   },
   {
    "n": "Disability Living Allowance",
    "bn": 8.3,
    "p": 0.61,
    "seats": 1.72,
    "caseload": 1374,
    "unit": "person",
    "per": 6018
   },
   {
    "n": "Employment and Support Allowance",
    "bn": 7.1,
    "p": 0.52,
    "seats": 1.21,
    "caseload": 964,
    "unit": "person",
    "per": 7367
   },
   {
    "n": "Pension Credit",
    "bn": 6.3,
    "p": 0.47,
    "seats": 1.74,
    "caseload": 1388,
    "unit": "person",
    "per": 4567,
    "takeup": {
     "rate": 62,
     "label": "62% of those entitled to Pension Credit received it",
     "note": "DWP estimates 62% of those entitled claimed it in the year to March 2025, unchanged on the year before. The entitled bus applies that rate to the 2025-26 caseload, so it mixes two years and is an estimate rather than a count."
    }
   },
   {
    "n": "Carer's Allowance",
    "bn": 4.6,
    "p": 0.34,
    "seats": 1.73,
    "caseload": 1383,
    "unit": "person",
    "per": 3321
   },
   {
    "n": "Statutory Maternity Pay",
    "bn": 3.2,
    "p": 0.24,
    "seats": 0.32,
    "caseload": 259,
    "unit": "person",
    "per": 12375
   },
   {
    "n": "Winter Fuel Payments",
    "bn": 1.9,
    "p": 0.14,
    "seats": 13.67,
    "caseload": 10916,
    "unit": "person",
    "per": 175
   },
   {
    "n": "Industrial injuries benefits",
    "bn": 0.7,
    "p": 0.05,
    "seats": 0.25,
    "caseload": 199,
    "unit": "person",
    "per": 3711
   },
   {
    "n": "Maternity Allowance",
    "bn": 0.4,
    "p": 0.03,
    "seats": 0.05,
    "caseload": 41,
    "unit": "person",
    "per": 9280
   },
   {
    "n": "Bereavement related benefits",
    "bn": 0.3,
    "p": 0.02,
    "seats": 0.09,
    "caseload": 70,
    "unit": "person",
    "per": 4294
   },
   {
    "n": "Access to Work Grants",
    "bn": 0.3,
    "p": 0.02,
    "seats": 0.05,
    "caseload": 42,
    "unit": "person",
    "per": 7081
   },
   {
    "n": "Jobseeker's Allowance",
    "bn": 0.3,
    "p": 0.02,
    "seats": 0.07,
    "caseload": 56,
    "unit": "person",
    "per": 4886
   },
   {
    "n": "Christmas Bonus",
    "bn": 0.2,
    "p": 0.01,
    "seats": 23.4,
    "caseload": 18691,
    "unit": "person",
    "per": 10
   },
   {
    "n": "Financial Assistance Scheme",
    "bn": 0.1,
    "p": 0.01
   },
   {
    "n": "Social care and other provision outside DWP",
    "bn": 97.0,
    "p": 7.13,
    "gap": true,
    "note": "Social protection as the Treasury counts it is wider than the benefits DWP pays. The difference is mostly adult and children’s social care run by local authorities. It has no caseload in this dataset, and the two classifications do not line up neatly, so the remainder is shown rather than hidden."
   }
  ],
  "gps": [
   {
    "n": "Interest on government debt",
    "bn": 130.3,
    "p": 9.58,
    "nocount": "Who receives this is not published in any form you could count. It is paid to holders of government debt — UK pension funds and insurers, the Bank of England, and investors overseas — so a good deal of it does come back to people in Britain, by a route nobody publishes a headcount for."
   },
   {
    "n": "Public and common services",
    "bn": 24.9,
    "p": 1.83
   },
   {
    "n": "International services",
    "bn": 10.3,
    "p": 0.76
   }
  ],
  "ec": [
   {
    "n": "Transport",
    "bn": 48.9,
    "p": 3.6
   },
   {
    "n": "Enterprise and economic development",
    "bn": 23.5,
    "p": 1.73
   },
   {
    "n": "Science and technology",
    "bn": 11.3,
    "p": 0.83
   },
   {
    "n": "Agriculture, fisheries and forestry",
    "bn": 6.6,
    "p": 0.49
   },
   {
    "n": "Employment policies",
    "bn": 3.7,
    "p": 0.27
   }
  ]
 }
};
