// ============================================================
// DATA MODULE
// Static reference data sourced directly from the Wina Bwangu
// case study (Table 1: booths/locations, Table 2: services/limits,
// Appendix 1: the 308 recorded transactions for Feb 2021).
// In Exercise 3 this same data is served by the backend API instead
// of being hard-coded here — the client then fetches it with Ajax.
// ============================================================

const BOOTHS = [
  {
    "booth": "Wina1",
    "location": "Lusaka CPD"
  },
  {
    "booth": "Wina2",
    "location": "Libala"
  },
  {
    "booth": "Wina3",
    "location": "Kabwata"
  },
  {
    "booth": "Wina4",
    "location": "Mandevu"
  },
  {
    "booth": "Wina5",
    "location": "Woodlands"
  },
  {
    "booth": "Wina6",
    "location": "Matero East"
  }
];

const SERVICES = [
  {
    "service": "Airtel Money",
    "monthLimit": 350000.0,
    "revenuePerKwacha": 0.05
  },
  {
    "service": "MTN Money",
    "monthLimit": 160000.0,
    "revenuePerKwacha": 0.06
  },
  {
    "service": "Zamtel Money",
    "monthLimit": 70000.0,
    "revenuePerKwacha": 0.045
  },
  {
    "service": "Zanaco",
    "monthLimit": 80000.0,
    "revenuePerKwacha": 0.035
  },
  {
    "service": "FNB",
    "monthLimit": 80000.0,
    "revenuePerKwacha": 0.04
  }
];

const BOOTH_SERVICES = {
  "Wina1": [
    "Airtel Money",
    "MTN Money",
    "Zamtel Money",
    "Zanaco",
    "FNB"
  ],
  "Wina2": [
    "Airtel Money",
    "MTN Money",
    "Zamtel Money",
    "FNB"
  ],
  "Wina3": [
    "Airtel Money",
    "MTN Money",
    "Zamtel Money",
    "Zanaco",
    "FNB"
  ],
  "Wina4": [
    "Airtel Money",
    "MTN Money",
    "Zamtel Money"
  ],
  "Wina5": [
    "Airtel Money",
    "MTN Money",
    "Zanaco",
    "FNB"
  ],
  "Wina6": [
    "Airtel Money",
    "MTN Money",
    "Zamtel Money"
  ]
};

const TRANSACTIONS = [
  {
    "id": "WB0000001",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 964.0
  },
  {
    "id": "WB0000002",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 220.0
  },
  {
    "id": "WB0000003",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 582.0
  },
  {
    "id": "WB0000004",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 349.0
  },
  {
    "id": "WB0000005",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 328.0
  },
  {
    "id": "WB0000006",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 192.0
  },
  {
    "id": "WB0000007",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1519.0
  },
  {
    "id": "WB0000008",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1113.0
  },
  {
    "id": "WB0000009",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1999.0
  },
  {
    "id": "WB0000010",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3810.0
  },
  {
    "id": "WB0000011",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 3270.0
  },
  {
    "id": "WB0000012",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1092.0
  },
  {
    "id": "WB0000013",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1056.0
  },
  {
    "id": "WB0000014",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 509.0
  },
  {
    "id": "WB0000015",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 34.0
  },
  {
    "id": "WB0000016",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1658.0
  },
  {
    "id": "WB0000017",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2167.0
  },
  {
    "id": "WB0000018",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2594.0
  },
  {
    "id": "WB0000019",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3656.0
  },
  {
    "id": "WB0000020",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4030.0
  },
  {
    "id": "WB0000021",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 989.0
  },
  {
    "id": "WB0000022",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4081.0
  },
  {
    "id": "WB0000023",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 925.0
  },
  {
    "id": "WB0000024",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2312.0
  },
  {
    "id": "WB0000025",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 3280.0
  },
  {
    "id": "WB0000026",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 90.0
  },
  {
    "id": "WB0000027",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2556.0
  },
  {
    "id": "WB0000028",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 673.0
  },
  {
    "id": "WB0000029",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4185.0
  },
  {
    "id": "WB0000030",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 412.0
  },
  {
    "id": "WB0000031",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 310.0
  },
  {
    "id": "WB0000032",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4248.0
  },
  {
    "id": "WB0000033",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4105.0
  },
  {
    "id": "WB0000034",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1147.0
  },
  {
    "id": "WB0000035",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1815.0
  },
  {
    "id": "WB0000036",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1653.0
  },
  {
    "id": "WB0000037",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1045.0
  },
  {
    "id": "WB0000038",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 4364.0
  },
  {
    "id": "WB0000039",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2822.0
  },
  {
    "id": "WB0000040",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2046.0
  },
  {
    "id": "WB0000041",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1985.0
  },
  {
    "id": "WB0000042",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3023.0
  },
  {
    "id": "WB0000043",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3728.0
  },
  {
    "id": "WB0000044",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 58.0
  },
  {
    "id": "WB0000045",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2744.0
  },
  {
    "id": "WB0000046",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1654.0
  },
  {
    "id": "WB0000047",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1331.0
  },
  {
    "id": "WB0000048",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 801.0
  },
  {
    "id": "WB0000049",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 967.0
  },
  {
    "id": "WB0000050",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1988.0
  },
  {
    "id": "WB0000051",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3646.0
  },
  {
    "id": "WB0000052",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 54.0
  },
  {
    "id": "WB0000053",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2121.0
  },
  {
    "id": "WB0000054",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 564.0
  },
  {
    "id": "WB0000055",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1011.0
  },
  {
    "id": "WB0000056",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2950.0
  },
  {
    "id": "WB0000057",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 57.0
  },
  {
    "id": "WB0000058",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2382.0
  },
  {
    "id": "WB0000059",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 349.0
  },
  {
    "id": "WB0000060",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2479.0
  },
  {
    "id": "WB0000061",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1537.0
  },
  {
    "id": "WB0000062",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2802.0
  },
  {
    "id": "WB0000063",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1290.0
  },
  {
    "id": "WB0000064",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4331.0
  },
  {
    "id": "WB0000065",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1338.0
  },
  {
    "id": "WB0000066",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1477.0
  },
  {
    "id": "WB0000067",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3430.0
  },
  {
    "id": "WB0000068",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 451.0
  },
  {
    "id": "WB0000069",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 80.0
  },
  {
    "id": "WB0000070",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 2002.0
  },
  {
    "id": "WB0000071",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3235.0
  },
  {
    "id": "WB0000072",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4156.0
  },
  {
    "id": "WB0000073",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 22.0
  },
  {
    "id": "WB0000074",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2156.0
  },
  {
    "id": "WB0000075",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2267.0
  },
  {
    "id": "WB0000076",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2419.0
  },
  {
    "id": "WB0000077",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1691.0
  },
  {
    "id": "WB0000078",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2736.0
  },
  {
    "id": "WB0000079",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4282.0
  },
  {
    "id": "WB0000080",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2331.0
  },
  {
    "id": "WB0000081",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1405.0
  },
  {
    "id": "WB0000082",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 945.0
  },
  {
    "id": "WB0000083",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 688.0
  },
  {
    "id": "WB0000084",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 189.0
  },
  {
    "id": "WB0000085",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3787.0
  },
  {
    "id": "WB0000086",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 3407.0
  },
  {
    "id": "WB0000087",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1105.0
  },
  {
    "id": "WB0000088",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 174.0
  },
  {
    "id": "WB0000089",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1440.0
  },
  {
    "id": "WB0000090",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3344.0
  },
  {
    "id": "WB0000091",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2676.0
  },
  {
    "id": "WB0000092",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 812.0
  },
  {
    "id": "WB0000093",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 4224.0
  },
  {
    "id": "WB0000094",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 592.0
  },
  {
    "id": "WB0000095",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1662.0
  },
  {
    "id": "WB0000096",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1915.0
  },
  {
    "id": "WB0000097",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1866.0
  },
  {
    "id": "WB0000098",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4320.0
  },
  {
    "id": "WB0000099",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 228.0
  },
  {
    "id": "WB0000100",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3318.0
  },
  {
    "id": "WB0000101",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3615.0
  },
  {
    "id": "WB0000102",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4156.0
  },
  {
    "id": "WB0000103",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1401.0
  },
  {
    "id": "WB0000104",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2014.0
  },
  {
    "id": "WB0000105",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3475.0
  },
  {
    "id": "WB0000106",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2452.0
  },
  {
    "id": "WB0000107",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1720.0
  },
  {
    "id": "WB0000108",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 118.0
  },
  {
    "id": "WB0000109",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 779.0
  },
  {
    "id": "WB0000110",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1623.0
  },
  {
    "id": "WB0000111",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2679.0
  },
  {
    "id": "WB0000112",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1976.0
  },
  {
    "id": "WB0000113",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 974.0
  },
  {
    "id": "WB0000114",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2911.0
  },
  {
    "id": "WB0000115",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 279.0
  },
  {
    "id": "WB0000116",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3646.0
  },
  {
    "id": "WB0000117",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 855.0
  },
  {
    "id": "WB0000118",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1412.0
  },
  {
    "id": "WB0000119",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2137.0
  },
  {
    "id": "WB0000120",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1800.0
  },
  {
    "id": "WB0000121",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1219.0
  },
  {
    "id": "WB0000122",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3582.0
  },
  {
    "id": "WB0000123",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 760.0
  },
  {
    "id": "WB0000124",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2308.0
  },
  {
    "id": "WB0000125",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1941.0
  },
  {
    "id": "WB0000126",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2068.0
  },
  {
    "id": "WB0000127",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4242.0
  },
  {
    "id": "WB0000128",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2587.0
  },
  {
    "id": "WB0000129",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 4196.0
  },
  {
    "id": "WB0000130",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1463.0
  },
  {
    "id": "WB0000131",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2199.0
  },
  {
    "id": "WB0000132",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2956.0
  },
  {
    "id": "WB0000133",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1663.0
  },
  {
    "id": "WB0000134",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2525.0
  },
  {
    "id": "WB0000135",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4404.0
  },
  {
    "id": "WB0000136",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1012.0
  },
  {
    "id": "WB0000137",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 69.0
  },
  {
    "id": "WB0000138",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4241.0
  },
  {
    "id": "WB0000139",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3379.0
  },
  {
    "id": "WB0000140",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3255.0
  },
  {
    "id": "WB0000141",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1705.0
  },
  {
    "id": "WB0000142",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1039.0
  },
  {
    "id": "WB0000143",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 254.0
  },
  {
    "id": "WB0000144",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 870.0
  },
  {
    "id": "WB0000145",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 772.0
  },
  {
    "id": "WB0000146",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1791.0
  },
  {
    "id": "WB0000147",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3320.0
  },
  {
    "id": "WB0000148",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4185.0
  },
  {
    "id": "WB0000149",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 100.0
  },
  {
    "id": "WB0000150",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3794.0
  },
  {
    "id": "WB0000151",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 498.0
  },
  {
    "id": "WB0000152",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2566.0
  },
  {
    "id": "WB0000153",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4459.0
  },
  {
    "id": "WB0000154",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3916.0
  },
  {
    "id": "WB0000155",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 528.0
  },
  {
    "id": "WB0000156",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2067.0
  },
  {
    "id": "WB0000157",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1119.0
  },
  {
    "id": "WB0000158",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1209.0
  },
  {
    "id": "WB0000159",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1950.0
  },
  {
    "id": "WB0000160",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1268.0
  },
  {
    "id": "WB0000161",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1066.0
  },
  {
    "id": "WB0000162",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4419.0
  },
  {
    "id": "WB0000163",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2065.0
  },
  {
    "id": "WB0000164",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2663.0
  },
  {
    "id": "WB0000165",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2075.0
  },
  {
    "id": "WB0000166",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 3284.0
  },
  {
    "id": "WB0000167",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 425.0
  },
  {
    "id": "WB0000168",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1856.0
  },
  {
    "id": "WB0000169",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 405.0
  },
  {
    "id": "WB0000170",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 608.0
  },
  {
    "id": "WB0000171",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 4143.0
  },
  {
    "id": "WB0000172",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 681.0
  },
  {
    "id": "WB0000173",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4405.0
  },
  {
    "id": "WB0000174",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3980.0
  },
  {
    "id": "WB0000175",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2510.0
  },
  {
    "id": "WB0000176",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2807.0
  },
  {
    "id": "WB0000177",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 474.0
  },
  {
    "id": "WB0000178",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 75.0
  },
  {
    "id": "WB0000179",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2581.0
  },
  {
    "id": "WB0000180",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3938.0
  },
  {
    "id": "WB0000181",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3419.0
  },
  {
    "id": "WB0000182",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1047.0
  },
  {
    "id": "WB0000183",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 205.0
  },
  {
    "id": "WB0000184",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 495.0
  },
  {
    "id": "WB0000185",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3107.0
  },
  {
    "id": "WB0000186",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2597.0
  },
  {
    "id": "WB0000187",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 3049.0
  },
  {
    "id": "WB0000188",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2713.0
  },
  {
    "id": "WB0000189",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1727.0
  },
  {
    "id": "WB0000190",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2060.0
  },
  {
    "id": "WB0000191",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 268.0
  },
  {
    "id": "WB0000192",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 2327.0
  },
  {
    "id": "WB0000193",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3027.0
  },
  {
    "id": "WB0000194",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 897.0
  },
  {
    "id": "WB0000195",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2275.0
  },
  {
    "id": "WB0000196",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1246.0
  },
  {
    "id": "WB0000197",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2768.0
  },
  {
    "id": "WB0000198",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3082.0
  },
  {
    "id": "WB0000199",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4307.0
  },
  {
    "id": "WB0000200",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3664.0
  },
  {
    "id": "WB0000201",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3274.0
  },
  {
    "id": "WB0000202",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2854.0
  },
  {
    "id": "WB0000203",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1253.0
  },
  {
    "id": "WB0000204",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 812.0
  },
  {
    "id": "WB0000205",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 962.0
  },
  {
    "id": "WB0000206",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2219.0
  },
  {
    "id": "WB0000207",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 4407.0
  },
  {
    "id": "WB0000208",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3825.0
  },
  {
    "id": "WB0000209",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2162.0
  },
  {
    "id": "WB0000210",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 883.0
  },
  {
    "id": "WB0000211",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1506.0
  },
  {
    "id": "WB0000212",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 394.0
  },
  {
    "id": "WB0000213",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4272.0
  },
  {
    "id": "WB0000214",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 4187.0
  },
  {
    "id": "WB0000215",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 913.0
  },
  {
    "id": "WB0000216",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3651.0
  },
  {
    "id": "WB0000217",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 1000.0
  },
  {
    "id": "WB0000218",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 839.0
  },
  {
    "id": "WB0000219",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1851.0
  },
  {
    "id": "WB0000220",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1341.0
  },
  {
    "id": "WB0000221",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 3150.0
  },
  {
    "id": "WB0000222",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3050.0
  },
  {
    "id": "WB0000223",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 4489.0
  },
  {
    "id": "WB0000224",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3432.0
  },
  {
    "id": "WB0000225",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 136.0
  },
  {
    "id": "WB0000226",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2318.0
  },
  {
    "id": "WB0000227",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4327.0
  },
  {
    "id": "WB0000228",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1653.0
  },
  {
    "id": "WB0000229",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 20.0
  },
  {
    "id": "WB0000230",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1219.0
  },
  {
    "id": "WB0000231",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1508.0
  },
  {
    "id": "WB0000232",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1205.0
  },
  {
    "id": "WB0000233",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1589.0
  },
  {
    "id": "WB0000234",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1280.0
  },
  {
    "id": "WB0000235",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 335.0
  },
  {
    "id": "WB0000236",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2268.0
  },
  {
    "id": "WB0000237",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2815.0
  },
  {
    "id": "WB0000238",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 4414.0
  },
  {
    "id": "WB0000239",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 654.0
  },
  {
    "id": "WB0000240",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2180.0
  },
  {
    "id": "WB0000241",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2869.0
  },
  {
    "id": "WB0000242",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3757.0
  },
  {
    "id": "WB0000243",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2038.0
  },
  {
    "id": "WB0000244",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1344.0
  },
  {
    "id": "WB0000245",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 526.0
  },
  {
    "id": "WB0000246",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 192.0
  },
  {
    "id": "WB0000247",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 866.0
  },
  {
    "id": "WB0000248",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3568.0
  },
  {
    "id": "WB0000249",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 729.0
  },
  {
    "id": "WB0000250",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3331.0
  },
  {
    "id": "WB0000251",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 336.0
  },
  {
    "id": "WB0000252",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 976.0
  },
  {
    "id": "WB0000253",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 89.0
  },
  {
    "id": "WB0000254",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 630.0
  },
  {
    "id": "WB0000255",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3161.0
  },
  {
    "id": "WB0000256",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 4200.0
  },
  {
    "id": "WB0000257",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3887.0
  },
  {
    "id": "WB0000258",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 4421.0
  },
  {
    "id": "WB0000259",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1863.0
  },
  {
    "id": "WB0000260",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 2465.0
  },
  {
    "id": "WB0000261",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3775.0
  },
  {
    "id": "WB0000262",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 2897.0
  },
  {
    "id": "WB0000263",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 3994.0
  },
  {
    "id": "WB0000264",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 586.0
  },
  {
    "id": "WB0000265",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 2562.0
  },
  {
    "id": "WB0000266",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3867.0
  },
  {
    "id": "WB0000267",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 4208.0
  },
  {
    "id": "WB0000268",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4471.0
  },
  {
    "id": "WB0000269",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 303.0
  },
  {
    "id": "WB0000270",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4261.0
  },
  {
    "id": "WB0000271",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1122.0
  },
  {
    "id": "WB0000272",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1396.0
  },
  {
    "id": "WB0000273",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 905.0
  },
  {
    "id": "WB0000274",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4002.0
  },
  {
    "id": "WB0000275",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1591.0
  },
  {
    "id": "WB0000276",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3353.0
  },
  {
    "id": "WB0000277",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 3364.0
  },
  {
    "id": "WB0000278",
    "booth": "Wina2",
    "location": "Libala",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4129.0
  },
  {
    "id": "WB0000279",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1003.0
  },
  {
    "id": "WB0000280",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2475.0
  },
  {
    "id": "WB0000281",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3597.0
  },
  {
    "id": "WB0000282",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1659.0
  },
  {
    "id": "WB0000283",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4163.0
  },
  {
    "id": "WB0000284",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 487.0
  },
  {
    "id": "WB0000285",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3790.0
  },
  {
    "id": "WB0000286",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2186.0
  },
  {
    "id": "WB0000287",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1894.0
  },
  {
    "id": "WB0000288",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 1458.0
  },
  {
    "id": "WB0000289",
    "booth": "Wina6",
    "location": "Matero East",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 875.0
  },
  {
    "id": "WB0000290",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 189.0
  },
  {
    "id": "WB0000291",
    "booth": "Wina2",
    "location": "Libala",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 4479.0
  },
  {
    "id": "WB0000292",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3733.0
  },
  {
    "id": "WB0000293",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 640.0
  },
  {
    "id": "WB0000294",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 413.0
  },
  {
    "id": "WB0000295",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 880.0
  },
  {
    "id": "WB0000296",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2921.0
  },
  {
    "id": "WB0000297",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3428.0
  },
  {
    "id": "WB0000298",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "MTN Money",
    "revenuePerKwacha": 0.06,
    "amount": 4103.0
  },
  {
    "id": "WB0000299",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 2610.0
  },
  {
    "id": "WB0000300",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3813.0
  },
  {
    "id": "WB0000301",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 1899.0
  },
  {
    "id": "WB0000302",
    "booth": "Wina2",
    "location": "Libala",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 1284.0
  },
  {
    "id": "WB0000303",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2928.0
  },
  {
    "id": "WB0000304",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Zamtel Money",
    "revenuePerKwacha": 0.045,
    "amount": 301.0
  },
  {
    "id": "WB0000305",
    "booth": "Wina5",
    "location": "Woodlands",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 3672.0
  },
  {
    "id": "WB0000306",
    "booth": "Wina3",
    "location": "Kabwata",
    "service": "Zanaco",
    "revenuePerKwacha": 0.035,
    "amount": 1542.0
  },
  {
    "id": "WB0000307",
    "booth": "Wina4",
    "location": "Mandevu",
    "service": "Airtel Money",
    "revenuePerKwacha": 0.05,
    "amount": 2001.0
  },
  {
    "id": "WB0000308",
    "booth": "Wina1",
    "location": "Lusaka CPD",
    "service": "FNB",
    "revenuePerKwacha": 0.04,
    "amount": 3166.0
  }
];

// Flat rate used to compute 'Transaction Amount after Tax' (requirement d).
// Zambia withholding-tax-style flat rate assumed for this prototype;
// documented as an assumption in the report.
const TAX_RATE = 0.05; // 5%
