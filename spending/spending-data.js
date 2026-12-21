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
 },
 "hist": {
  "years": [
   "2003-04",
   "2004-05",
   "2005-06",
   "2006-07",
   "2007-08",
   "2008-09",
   "2009-10",
   "2010-11",
   "2011-12",
   "2012-13",
   "2013-14",
   "2014-15",
   "2015-16",
   "2016-17",
   "2017-18",
   "2018-19",
   "2019-20",
   "2020-21",
   "2021-22",
   "2022-23",
   "2023-24",
   "2024-25",
   "2025-26"
  ],
  "bn": {
   "gps": [
    48.7,
    54.0,
    58.0,
    61.6,
    65.6,
    69.4,
    65.2,
    77.9,
    79.3,
    74.8,
    76.9,
    75.7,
    76.4,
    80.2,
    84.4,
    80.9,
    81.4,
    72.0,
    109.2,
    166.2,
    163.8,
    160.2,
    165.5
   ],
   "di": [
    32.7,
    36.4,
    39.0,
    42.6,
    46.4,
    49.0,
    44.3,
    57.3,
    60.1,
    55.9,
    55.9,
    53.7,
    54.9,
    56.9,
    61.6,
    56.3,
    55.2,
    42.3,
    72.7,
    130.4,
    127.3,
    126.5,
    130.3
   ],
   "df": [
    28.8,
    29.8,
    31.0,
    32.2,
    33.7,
    36.8,
    37.7,
    39.3,
    38.7,
    36.3,
    36.4,
    36.7,
    36.6,
    37.1,
    38.7,
    40.2,
    42.2,
    44.6,
    48.7,
    55.5,
    56.8,
    63.7,
    65.4
   ],
   "po": [
    26.4,
    28.5,
    29.3,
    30.4,
    31.7,
    33.7,
    34.1,
    33.1,
    32.1,
    31.3,
    29.6,
    30.2,
    30.2,
    30.1,
    31.5,
    32.4,
    34.5,
    38.9,
    39.8,
    44.2,
    48.7,
    51.8,
    55.7
   ],
   "ec": [
    33.0,
    33.5,
    35.2,
    37.4,
    37.3,
    49.6,
    48.6,
    39.9,
    37.7,
    36.6,
    40.8,
    41.0,
    46.9,
    49.1,
    53.0,
    60.7,
    66.6,
    196.3,
    97.7,
    124.5,
    94.4,
    88.0,
    94.0
   ],
   "en": [
    6.2,
    7.0,
    8.5,
    9.4,
    9.6,
    9.2,
    10.4,
    10.9,
    10.5,
    10.7,
    11.2,
    11.6,
    11.6,
    11.1,
    11.8,
    11.1,
    11.8,
    13.0,
    13.8,
    14.4,
    16.0,
    17.3,
    19.2
   ],
   "hc": [
    6.8,
    8.1,
    10.8,
    11.6,
    13.1,
    15.4,
    16.4,
    13.4,
    10.3,
    10.1,
    10.0,
    10.4,
    9.9,
    10.4,
    11.5,
    12.2,
    14.3,
    13.7,
    15.3,
    17.4,
    20.9,
    21.7,
    22.5
   ],
   "hl": [
    74.9,
    82.9,
    89.8,
    94.7,
    101.1,
    108.7,
    116.9,
    119.9,
    121.3,
    124.3,
    129.4,
    134.1,
    138.5,
    142.6,
    147.3,
    152.9,
    164.1,
    218.6,
    216.2,
    212.7,
    222.0,
    242.4,
    257.5
   ],
   "rc": [
    9.7,
    10.0,
    10.8,
    11.4,
    11.9,
    12.4,
    13.2,
    13.0,
    12.5,
    12.7,
    11.6,
    12.4,
    11.4,
    11.6,
    11.5,
    11.4,
    12.3,
    12.6,
    12.8,
    14.5,
    13.0,
    13.6,
    15.1
   ],
   "ed": [
    61.0,
    65.1,
    69.8,
    73.0,
    78.7,
    83.0,
    88.5,
    91.5,
    86.5,
    84.1,
    84.7,
    85.1,
    84.9,
    84.9,
    86.1,
    88.1,
    90.6,
    95.5,
    100.1,
    107.3,
    114.2,
    123.0,
    125.7
   ],
   "sp": [
    155.6,
    164.1,
    171.0,
    177.0,
    188.6,
    203.4,
    223.0,
    230.4,
    244.8,
    253.4,
    254.2,
    261.1,
    264.9,
    265.4,
    268.7,
    274.8,
    275.8,
    299.3,
    300.3,
    322.2,
    365.2,
    386.3,
    407.3
   ],
   "eu": [
    -2.1,
    -0.9,
    -0.6,
    -1.8,
    -1.5,
    -2.9,
    0.9,
    5.9,
    4.3,
    6.7,
    7.2,
    6.2,
    7.7,
    4.7,
    5.4,
    7.8,
    5.8,
    7.0,
    -1.9,
    -2.1,
    0.0,
    -1.4,
    -0.2
   ],
   "aa": [
    45.4,
    52.8,
    51.5,
    55.5,
    59.4,
    67.1,
    65.5,
    67.8,
    67.5,
    78.1,
    72.6,
    81.6,
    74.7,
    84.3,
    88.9,
    83.5,
    85.5,
    91.5,
    88.9,
    83.7,
    115.8,
    123.6,
    132.5
   ],
   "tme": [
    494.4,
    534.9,
    565.1,
    592.4,
    629.2,
    685.8,
    720.3,
    743.0,
    745.5,
    759.2,
    764.6,
    786.2,
    793.7,
    811.4,
    838.8,
    856.1,
    884.9,
    1102.9,
    1040.9,
    1160.7,
    1230.8,
    1290.0,
    1360.1
   ]
  },
  "breaks": [
   {
    "year": "2010-11",
    "keys": [
     "eu"
    ],
    "note": "VAT-based payments stopped being deducted from EU transactions."
   },
   {
    "year": "2011-12",
    "keys": [
     "ed",
     "ec"
    ],
    "note": "The grant-equivalent element of student loans left the education function, and the local government part of Transport Trading Limited joined transport. PESA states education is not directly comparable across this year."
   },
   {
    "year": "2015-16",
    "keys": [
     "ec"
    ],
    "note": "Network Rail was reclassified to central government and appears in the transport function from this year."
   },
   {
    "year": "2020-21",
    "keys": [],
    "note": "Covid-19 response, and later the cost of living measures, lift several functions and the total."
   }
  ]
 }
};
