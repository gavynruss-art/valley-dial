'use strict';
// Public listing and business photos, indexed by the existing catalog IDs.
const places = {
  "transcend": {
    "address": "1200 Towne Centre Blvd",
    "photos": [
      [
        "Shop entrance and reception from the former studio gallery",
        "https://img1.wsimg.com/isteam/ip/c763340f-0c19-4282-96b5-b5db463c9115/66BE84EE-943E-4CEA-8F2B-6862F98B99A8.jpeg"
      ]
    ],
    "source": "https://www.provotownecentre.com/stores/transcend-tattoo-piercings/"
  },
  "bitter-blue": {
    "address": "17 N Merchant St"
  },
  "skies": {
    "address": "1526 N State St"
  },
  "hollow-oak": {
    "address": "622 N 900 E Unit 102",
    "source": "https://www.hellosugar.salon/locations/ut/spanish-fork-central-details",
    "photos": [
      [
        "VARA building exterior; Hollow Oak is in Unit 102",
        "https://cdn.sanity.io/images/ik8ezx77/production/5fe2420608b58c1b29f6063fe7931976748e72ec-1500x1125.webp?auto=format&w=900"
      ]
    ]
  },
  "west-studios": {
    "address": "140 N Main St",
    "source": "https://www.vagaro.com/wildcoyoteco",
    "photos": [
      [
        "Workstation from the owner's profile",
        "https://assets.vagaro.com/business/4qun3truqcbtwnpot8nbmw/340x340/130475942_252555$2026_03_30_00_07_44_9239.png"
      ]
    ]
  },
  "arcane": {
    "address": "290 N State St",
    "source": "https://getinked.net/tattoo-shops/arcane-art-tattoo/",
    "photos": [
      [
        "Studio interior",
        "https://getinked.net/wp-content/uploads/2025/09/gi_photo_11723_0.jpg"
      ]
    ]
  },
  "beautiful-sin": {
    "address": "231 N Main St",
    "source": "https://tattoorate.com/place/utah/spanish-fork/beautiful-sin-tattoo",
    "photos": [
      [
        "Studio interior from business listing",
        "https://tattoorate.com/image/photos/beautiful-sin-tattoo_spanish-fork-7f38ca8941c11a1b.jpeg?w=400&h=300&crop=1"
      ]
    ]
  },
  "empire-af": {
    "address": "33 N Center St",
    "source": "https://www.loc8nearme.com/utah/american-fork/empire-tattoo-studio/5915348/",
    "photos": [
      [
        "Empire Tattoo Studio storefront on Center Street",
        "https://cdn9.localdatacdn.com/ut/american-fork/5915348/original/lObhSEfP2B.jpg"
      ]
    ]
  },
  "infinite-ink": {
    "address": "32 E 300 N",
    "source": "https://www.fresha.com/lvp/infinite-ink-tattoo-north-main-street-spanish-fork-7rj5ao",
    "photos": [
      [
        "Infinite Ink storefront and workstations",
        "https://images.fresha.com/lead-images/overrides/6779357-d134b1cb.jpeg"
      ]
    ]
  },
  "silk": {
    "address": "1675 N Freedom Blvd Building 11E",
    "source": "https://www.silkstudiosuites.com/",
    "photos": [
      [
        "Waiting area",
        "https://images.squarespace-cdn.com/content/v1/61b0efed7dc2eb74601b5708/40ede369-cb02-4837-894c-744016c6c8d2/IMG_9384.JPG?format=750w"
      ],
      [
        "Building exterior",
        "https://images.squarespace-cdn.com/content/v1/61b0efed7dc2eb74601b5708/096643a4-c14d-47dd-8698-338aed32ef70/IMG_9408.JPG?format=750w"
      ]
    ]
  },
  "curl-corner": {
    "address": "561 S Orem Blvd Unit K1",
    "source": "https://curlcorner.com/affordable-salon-suite-rental",
    "photos": [
      [
        "Example private studio",
        "https://curlcorner.com/wp-content/uploads/2021/04/Curl-Corner-Studio-Suites-Studio-8.jpg"
      ],
      [
        "Main entrance area",
        "https://curlcorner.com/wp-content/uploads/2021/04/Curl-Corner-Studio-Suites-Main-Entrance-scaled.jpg"
      ]
    ]
  },
  "serenity": {
    "address": "61 W 3200 N Ste C",
    "photos": [
      [
        "Studio 19 listing photo",
        "https://static.wixstatic.com/media/be1ede_9f4fbb87db2948a9bfd0aa2791b5e3ca~mv2.jpg/v1/fit/w_900,h_900,al_c/IMG_7706.jpg"
      ]
    ],
    "source": "https://www.serenitystudiosut.com/studio-directory-lehi-utah"
  },
  "heaven-sent": {
    "address": "52 E Main St Suite 4",
    "photos": [
      [
        "Salon interior, not the piercing room",
        "https://www.heavensentsalons.com/img/salon/tall/washing-station.jpg"
      ]
    ],
    "source": "https://www.heavensentsalons.com/rent/piercing-booth"
  },
  "af-legend-suite": {
    "address": "531 S 850 E",
    "source": "https://legendrealestate.managebuilding.com/Resident/public/rentals/89296",
    "photos": [
      [
        "Suite listing photo",
        "https://legendrealestate.managebuilding.com/Resident/api/public/files/download?fileName=e4a74a5fd60b44c8b3ea3ff35ff6ea16_406x539.png"
      ],
      [
        "Suite listing photo",
        "https://legendrealestate.managebuilding.com/Resident/api/public/files/download?fileName=adc845b163ed45c4948ea61dc07fd151_90x106.jpeg"
      ]
    ]
  },
  "solitude-orem": {
    "address": "175 N State St",
    "photos": [
      [
        "Example Solitude suite, location unspecified",
        "https://images.squarespace-cdn.com/content/v1/60ad2db14a2c73622faf33c7/3fbebcd7-cde4-4c46-8214-5970a2db57c2/Jenna+Barber+Room.jpg?format=750w"
      ]
    ],
    "source": "https://www.solitudesalonstudios.com/take-a-look-inside"
  },
  "sola": {
    "address": "570 E University Pkwy",
    "source": "https://www.solasalonstudios.com/locations/orem",
    "photos": [
      [
        "Orem building exterior",
        "https://images.ctfassets.net/ww2k3s0wlwlc/iOp4fLZeyT9UA3pijZMBP/dd94e1746d8309274aa5f6119a10ef32/IMG_4407.JPG?w=900"
      ]
    ]
  },
  "indie": {
    "address": "560 W 800 N",
    "photos": [
      [
        "Orem property photo",
        "https://myindiestudio.com/wp-content/uploads/2025/02/560-W-800-N-Orem-1-1024x683.jpg"
      ]
    ],
    "source": "https://myindiestudio.com/"
  },
  "cove": {
    "address": "777 N 500 W Suite A-202",
    "source": "https://www.covecollectivestudios.com/",
    "photos": [
      [
        "Studio interior",
        "https://images.squarespace-cdn.com/content/v1/65fc69d6aefd8f2205e36f07/15b9a466-91c1-40d0-866f-24d2dacfdf5c/IMG_8545.jpeg?format=750w"
      ]
    ]
  },
  "studios-orem": {
    "address": "295 E 950 S",
    "source": "https://www.thestudiosuitesorem.com/",
    "photos": [
      [
        "Example suite interior",
        "https://static.wixstatic.com/media/701f9c_8ae131eca44e4da8b69b0a4388931ac1~mv2.jpg/v1/fit/w_900,h_900,al_c/IMG_6912.jpg"
      ]
    ]
  },
  "amity": {
    "areaOnly": true
  },
  "gwen": {
    "areaOnly": true
  },
  "rae-tattoos": {
    "areaOnly": true
  },
  "kai": {
    "areaOnly": true
  },
  "inksbylex": {
    "areaOnly": true
  },
  "studio-nine": {
    "source": "https://studioninebodyart.com/",
    "photos": [
      [
        "Interior studio entrance",
        "https://studioninebodyart.com/assets/studio-hallway-door.png"
      ],
      [
        "Street entrance via The Brier Barbershop",
        "https://studioninebodyart.com/assets/brier-street-entrance.png"
      ]
    ]
  },
  "hearts-hands": {
    "source": "https://www.heartsandhandstattoo.com/",
    "photos": [
      [
        "Official shop photo",
        "https://www.heartsandhandstattoo.com/wp-content/uploads/2024/08/hearts-hands-tattoo-shop-2022-1870x770.jpg"
      ]
    ]
  },
  "meraki": {
    "photos": [
      [
        "Tattoo studio room",
        "https://tattoorate.com/image/photos/meraki-ink_orem-de5e2f4c587c7c7c.jpeg?w=400&h=300&crop=1"
      ],
      [
        "Studio entry and reception",
        "https://api.steps.me/v1/imagedashboard/GOOGLE_ChIJabVY6QCFTYcRVvHnJ7U7WKI_M6Ni8WSqjdX?width=239&height=296&reason=location_main_image&app_platform=top_ten&app_version=1.0.0.0P&q=80"
      ]
    ],
    "source": "https://tattoorate.com/place/utah/orem/meraki-ink"
  },
  "tattoo-shop": {
    "photos": [
      [
        "Shop storefront",
        "https://tattoorate.com/image/photos/the-tattoo-shop_orem-19b3b393b3eddfcc.jpeg?w=400&h=300&crop=1"
      ],
      [
        "Shop interior seating",
        "https://tattoorate.com/image/photos/the-tattoo-shop_orem-c6e8ececfc7cc8c6.jpeg?w=400&h=300&crop=1"
      ]
    ],
    "source": "https://tattoorate.com/place/utah/orem/the-tattoo-shop"
  },
  "grimm": {
    "photos": [
      [
        "Studio waiting area",
        "https://api.steps.me/v1/imagedashboard/GOOGLE_ChIJcf4uJdaXTYcROhpjl2u_Fc0_Te_GT-P6eCQ?app_platform=top_ten&app_version=1.0.0.0P&height=296&q=80&reason=location_main_image&width=239"
      ],
      [
        "Studio entrance",
        "https://api.steps.me/v1/imagedashboard/GOOGLE_ChIJcf4uJdaXTYcROhpjl2u_Fc0_CJu_V4xUMDg?app_platform=top_ten&app_version=1.0.0.0P&height=296&q=80&reason=location_main_image&width=239"
      ]
    ],
    "source": "https://www.atly.com/location/TheGrimmTattooStudio"
  },
  "legacy": {
    "photos": [
      [
        "Studio rooms and workstation from the shop website",
        "https://static.wixstatic.com/media/a1e915_b4cea6a4a069449a8650710746422834~mv2.jpg/v1/fill/w_943,h_707,al_c,q_80/a1e915_b4cea6a4a069449a8650710746422834~mv2.jpg"
      ]
    ],
    "source": "https://www.legacyinkllc.com/"
  },
  "underground": {
    "photos": [
      [
        "Workstation in the studio",
        "https://media.tattooed.co/shops/34004/photos/underground-ink-tattoo-studio-shop-6a7383b76c88b.webp"
      ]
    ],
    "source": "https://www.tattooed.co/shop/34004/underground-ink-tattoo-studio/"
  },
  "solitude-pg": {
    "photos": [
      [
        "Example Solitude suite, location unspecified",
        "https://images.squarespace-cdn.com/content/v1/60ad2db14a2c73622faf33c7/75ffcb51-9c26-4ba7-97cd-0f770fb1417d/Shanel+Room.jpg?format=750w"
      ]
    ],
    "source": "https://www.solitudesalonstudios.com/take-a-look-inside"
  },
  "blue-island": {
    "photos": [
      [
        "Example Blue Island suite, location unspecified",
        "https://images.squarespace-cdn.com/content/v1/65b3d380be431a687aa3fd97/d9e962d4-2ebb-429c-8b5b-1734a6037af1/Blue+Island+Suite+Photo+3+(1).png?format=750w"
      ],
      [
        "Provo floor plan",
        "https://images.squarespace-cdn.com/content/v1/65b3d380be431a687aa3fd97/2fbeacbd-25c6-4f2e-98fa-638368f31cf5/Blue_Island_Provo.png?format=750w"
      ]
    ],
    "source": "https://www.blueislandsuites.com/"
  },
  "locket": {
    "photos": [
      [
        "Example vintage suite",
        "https://thelocketloft.com/img/suites/vintage-salon-suite.png"
      ]
    ],
    "source": "https://thelocketloft.com/suites/tattooists"
  },
  "brattycakes": {
    "source": "https://commons.wikimedia.org/wiki/File:296_S._Main_Street,_Springville.JPG",
    "photos": [
      [
        "Building exterior, 2012 · Dan Convery, CC BY-SA 3.0",
        "https://upload.wikimedia.org/wikipedia/commons/a/ac/296_S._Main_Street%2C_Springville.JPG"
      ]
    ]
  },
  "my-pride": {
    "source": "https://getinked.net/tattoo-shops/my-pride-tattoo/",
    "photos": [
      [
        "Tattoo workstations",
        "https://getinked.net/wp-content/uploads/2025/09/my-pride-tattoo-768x1024.jpg"
      ],
      [
        "Studio interior",
        "https://getinked.net/wp-content/uploads/2025/09/gi_photo_15964_1.jpg"
      ]
    ]
  }
};
