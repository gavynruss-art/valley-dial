'use strict';
// Map pins for the studio map: matched street addresses (US Census geocoder, OpenStreetMap where Census missed or was off by a block),
// checked Dec 2, 2026. Shops without a street address use their city center and show as approximate.
const studioPoints = {
  "hearts-hands": {
    "lat": 40.287207,
    "lon": -111.690734,
    "approximate": false,
    "address": "546 S State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "meraki": {
    "lat": 40.278121,
    "lon": -111.686555,
    "approximate": false,
    "address": "1015 S State St, Unit C",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "studio-nine": {
    "lat": 40.233839,
    "lon": -111.659516,
    "approximate": false,
    "address": "46 W Center St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "painted-temple": {
    "lat": 40.308271,
    "lon": -111.699786,
    "approximate": false,
    "address": "608 N State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "tattoo-shop": {
    "lat": 40.323327,
    "lon": -111.70656,
    "approximate": false,
    "address": "1403 N State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "transcend": {
    "lat": 40.217761,
    "lon": -111.660659,
    "approximate": false,
    "address": "1200 Towne Centre Blvd",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "bitter-blue": {
    "lat": 40.377191,
    "lon": -111.799296,
    "approximate": false,
    "address": "17 N Merchant St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "skies": {
    "lat": 40.406848,
    "lon": -111.85998,
    "approximate": false,
    "address": "1526 N State St",
    "source": "https://www.openstreetmap.org/"
  },
  "grimm": {
    "lat": 40.174419,
    "lon": -111.652805,
    "approximate": false,
    "address": "2322 W 500 N, Suite E",
    "source": "https://www.openstreetmap.org/"
  },
  "hollow-oak": {
    "lat": 40.117814,
    "lon": -111.638599,
    "approximate": false,
    "address": "622 N 900 E, Unit 102",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "brattycakes": {
    "lat": 40.162612,
    "lon": -111.61075,
    "approximate": false,
    "address": "296 S Main St, #7",
    "source": "https://www.openstreetmap.org/"
  },
  "west-studios": {
    "lat": 40.111705,
    "lon": -111.654704,
    "approximate": false,
    "address": "140 N Main St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "arcane": {
    "lat": 40.302517,
    "lon": -111.697267,
    "approximate": false,
    "address": "290 N State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "beautiful-sin": {
    "lat": 40.112868,
    "lon": -111.654848,
    "approximate": false,
    "address": "231 N Main St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "moustachery": {
    "lat": 40.31767,
    "lon": -111.728556,
    "approximate": false,
    "address": "1155 N Industrial Park Rd",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "my-pride": {
    "lat": 40.335261,
    "lon": -111.714654,
    "approximate": false,
    "address": "135 S State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "legacy": {
    "lat": 40.271044,
    "lon": -111.683637,
    "approximate": false,
    "address": "1429 S State St",
    "source": "https://www.openstreetmap.org/"
  },
  "empire-af": {
    "lat": 40.377524,
    "lon": -111.798641,
    "approximate": false,
    "address": "33 N Center St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "infinite-ink": {
    "lat": 40.113674,
    "lon": -111.654182,
    "approximate": false,
    "address": "32 E 300 N",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "sic": {
    "lat": 40.111967,
    "lon": -111.654702,
    "approximate": false,
    "address": "162 N Main St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "underground": {
    "lat": 40.234375,
    "lon": -111.658753,
    "approximate": false,
    "address": "55 N University Ave",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "silk": {
    "lat": 40.257449,
    "lon": -111.661874,
    "approximate": false,
    "address": "1675 N Freedom Blvd Building 11E",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "curl-corner": {
    "lat": 40.286771,
    "lon": -111.692877,
    "approximate": false,
    "address": "561 S Orem Blvd Unit K1",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "serenity": {
    "lat": 40.427896,
    "lon": -111.850168,
    "approximate": false,
    "address": "61 W 3200 N Ste C",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "heaven-sent": {
    "lat": 40.376721,
    "lon": -111.79702,
    "approximate": false,
    "address": "52 E Main St Suite 4",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "af-legend-suite": {
    "lat": 40.366146,
    "lon": -111.77537,
    "approximate": false,
    "address": "531 S 850 E",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "solitude-orem": {
    "lat": 40.300362,
    "lon": -111.696493,
    "approximate": false,
    "address": "175 N State St",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "solitude-pg": {
    "lat": 40.354577,
    "lon": -111.769136,
    "approximate": false,
    "address": "2086 W Grove Pkwy",
    "source": "https://www.openstreetmap.org/"
  },
  "blue-island": {
    "lat": 40.261653,
    "lon": -111.668086,
    "approximate": false,
    "address": "2035 N 550 W Suite 103",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "sola": {
    "lat": 40.273402,
    "lon": -111.68164,
    "approximate": false,
    "address": "570 E University Pkwy",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "indie": {
    "lat": 40.312123,
    "lon": -111.709505,
    "approximate": false,
    "address": "560 W 800 N",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "cove": {
    "lat": 40.243994,
    "lon": -111.667491,
    "approximate": false,
    "address": "777 N 500 W Suite A-202",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "studios-orem": {
    "lat": 40.279747,
    "lon": -111.688652,
    "approximate": false,
    "address": "295 E 950 S",
    "source": "https://geocoding.geo.census.gov/geocoder/"
  },
  "locket": {
    "lat": 40.162612,
    "lon": -111.61075,
    "approximate": false,
    "address": "296 S Main St Suite 2",
    "source": "https://www.openstreetmap.org/"
  }
};

const studioCityPoints = {
  "American Fork": [
    40.377877,
    -111.795074
  ],
  "Lehi": [
    40.41708,
    -111.871147
  ],
  "Lindon": [
    40.341998,
    -111.717267
  ],
  "Mapleton": [
    40.118757,
    -111.574246
  ],
  "Orem": [
    40.298067,
    -111.699463
  ],
  "Pleasant Grove": [
    40.371497,
    -111.741281
  ],
  "Provo": [
    40.245312,
    -111.645057
  ],
  "Saratoga Springs": [
    40.344608,
    -111.915893
  ],
  "Spanish Fork": [
    40.113143,
    -111.642906
  ],
  "Springville": [
    40.164273,
    -111.619525
  ],
  "Vineyard": [
    40.305056,
    -111.754784
  ]
};
