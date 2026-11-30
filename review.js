'use strict';
// Public listings and operator sources reviewed Nov 20, 2026; links rechecked Nov 25, 2026.
const leadReview = {
  "hearts-hands": {
    "status": "listed",
    "note": "Shop site confirms its Orem address, main phone, and guest artist roster. Ask about openings.",
    "source": "https://www.heartsandhandstattoo.com/",
    "phone": "801-691-1883"
  },
  "meraki": {
    "status": "listed",
    "note": "Artist’s booking profile lists Meraki Ink at this address. Shop phone is corroborated by local listings. Ask about a guest spot.",
    "source": "https://booking.page/en/company/page/artbyjakup",
    "phone": "385-505-5760"
  },
  "studio-nine": {
    "status": "listed",
    "note": "An artist’s current profile names Studio Nine in Provo. The city license lists 46 W Center St. Ask about an open chair.",
    "source": "https://www.cocreate.ink/@m.angeltattoos",
    "address": "46 W Center St"
  },
  "painted-temple": {
    "status": "listed",
    "note": "Current shop website confirms 608 N State St and the booking phone. Guest dates are unconfirmed.",
    "source": "https://paintedtemple.com/",
    "phone": "801-607-1015"
  },
  "tattoo-shop": {
    "status": "listed",
    "note": "The shop site confirms its Orem address and 801-224-0778. Ask about guest and booth terms.",
    "source": "https://www.utahtattoo.com/",
    "phone": "801-224-0778"
  },
  "transcend": {
    "status": "listed",
    "note": "Provo Towne Centre still lists the studio on the upper level by the southeast entrance. Third-party phone listings conflict.",
    "source": "https://www.provotownecentre.com/stores/transcend-tattoo-piercings/"
  },
  "amity": {
    "status": "verify",
    "note": "Liv was listed for a September Provo flash event. The old booking profile and the Lehi booth listing could not be verified.",
    "source": "https://www.eventbrite.com/e/tats-tunes-b-side-hifi-open-house-tickets-1999295637070",
    "url": "https://www.instagram.com/littleinkliv/",
    "context": "Artist contact only. Ask whether the Lehi booth is still available."
  },
  "bitter-blue": {
    "status": "listed",
    "note": "The studio’s site is active and lists email and Instagram for booking. Guest-artist openings are unconfirmed.",
    "source": "https://bitterbluetattoo.com/"
  },
  "skies": {
    "status": "verify",
    "note": "Directory lists 1526 N State St in Lehi. Current operator contact and guest policy could not be confirmed.",
    "source": "https://www.bestprosintown.com/ut/lehi/skies-ink-and-beauty-/"
  },
  "grimm": {
    "status": "listed",
    "note": "Operator and artist sources list the Springville shop. The Join page discusses apprenticeships. Ask about guest or booth openings separately.",
    "source": "https://www.thegrimmtattoostudio.com/join-the-grimm",
    "address": "2322 W 500 N, Suite E",
    "context": "Studio has public recruitment material. Ask which guest or resident options are open."
  },
  "hollow-oak": {
    "status": "listed",
    "note": "Owner confirms the private, appointment-only studio in Vara Salon Suites. Ask about referrals or guest work.",
    "source": "https://hollowoaktattoo.com/about",
    "address": "622 N 900 E, Unit 102"
  },
  "gwen": {
    "status": "listed",
    "note": "Artist website lists a private Orem studio. Ask about collaboration or referrals.",
    "source": "https://inkbygwen.com/"
  },
  "brattycakes": {
    "status": "listed",
    "note": "Artist’s booking page lists 296 S Main St, #7, and a contact number. Guest space is unconfirmed.",
    "source": "https://square.site/book/LJ3VP4XSX6SXV/brattycakes_ink-springville-ut",
    "phone": "801-900-7203",
    "address": "296 S Main St, #7"
  },
  "inksbylex": {
    "status": "verify",
    "note": "Could not verify the old booking page or current Lehi venue. Confirm the artist and location first.",
    "source": "https://www.vagaro.com/inksbylex"
  },
  "west-studios": {
    "status": "listed",
    "note": "Owner’s current booking profile describes WEST as a tattoo and beauty collective. A tenant’s profile corroborates 140 N Main St.",
    "source": "https://www.vagaro.com/wildcoyoteco",
    "address": "140 N Main St"
  },
  "living-ink": {
    "status": "listed",
    "note": "Direct booking page lists a Pleasant Grove address and 385-450-0261. Ask about referrals.",
    "source": "https://livingink7j1h.setmore.com/",
    "phone": "385-450-0261"
  },
  "kai": {
    "status": "listed",
    "note": "Artist’s page lists an appointment-based private studio in Lehi. Collaboration and guest options are unconfirmed.",
    "source": "https://jim.com/a/jim_kai-tattoo"
  },
  "arcane": {
    "status": "verify",
    "note": "Multiple directory listings agree on 290 N State St. Confirm the shop is operating and accepts guests.",
    "source": "https://getinked.net/tattoo-shops/arcane-art-tattoo/"
  },
  "beautiful-sin": {
    "status": "verify",
    "note": "TattooRate and Fresha agree on the address. Fresha says the shop is not affiliated with its booking platform. Contact directly.",
    "source": "https://tattoorate.com/place/utah/spanish-fork/beautiful-sin-tattoo",
    "phone": "801-504-6089"
  },
  "moustachery": {
    "status": "listed",
    "note": "The operator site and booking page agree on 1155 N Industrial Park Rd and 801-226-8522.",
    "source": "https://minimoustachery.com/pages/tattoo",
    "phone": "801-226-8522",
    "address": "1155 N Industrial Park Rd"
  },
  "my-pride": {
    "status": "listed",
    "note": "Operator sites list 135 S State St and 801-701-0626. The studio’s current guest policy is unconfirmed.",
    "source": "https://my-pride-tattoo-llc.ueniweb.com/",
    "phone": "801-701-0626",
    "address": "135 S State St",
    "url": "https://my-pride-tattoo-llc.ueniweb.com/"
  },
  "dichotomy": {
    "status": "listed",
    "note": "Artist’s CO:CREATE profile confirms an Orem studio. Ask about collaboration or referrals.",
    "source": "https://www.cocreate.ink/@dichotomy_tattoo",
    "url": "https://www.cocreate.ink/@dichotomy_tattoo"
  },
  "legacy": {
    "status": "listed",
    "note": "Studio website is active. Independent listings agree on 1429 S State St. Ask about guest opportunities.",
    "source": "https://www.legacyinkllc.com/",
    "address": "1429 S State St",
    "url": "https://www.legacyinkllc.com/"
  },
  "king-of-kings": {
    "status": "verify",
    "note": "Current directory entries exist, but an operator listing confirming the shop and its availability was not found.",
    "source": "https://www.tattooed.co/shop/33963/king-of-kings-tattoo-art-collective/"
  },
  "empire-af": {
    "status": "listed",
    "note": "The shop has a booking profile. Multiple business listings agree on the address and 801-756-5738.",
    "source": "https://booksy.com/en-us/1061956_empire-tattoo_tattoo-shop_37859_american-fork",
    "phone": "801-756-5738",
    "address": "33 N Center St",
    "url": "https://booksy.com/en-us/1061956_empire-tattoo_tattoo-shop_37859_american-fork"
  },
  "infinite-ink": {
    "status": "verify",
    "note": "Public listings still show 32 E 300 N. A business-record index shows a different principal address. Confirm the customer-facing location first.",
    "source": "https://maps.roadtrippers.com/us/spanish-fork-ut/shopping/infinite-ink-tattoo-and-piercing-spanish-fork",
    "phone": "801-602-5799"
  },
  "kayla-rae": {
    "status": "listed",
    "note": "Artist booking page lists single-needle tattoos in Pleasant Grove. Booth availability has not been advertised.",
    "source": "https://square.site/book/XTMBF4B9XSDX2/kayla-rae-aesthetics-pleasant-grove-ut",
    "phone": "801-699-6433"
  },
  "rae-tattoos": {
    "status": "listed",
    "note": "Artist-maintained link profile says Springville and links a booking request. Confirm exact venue and referral options.",
    "source": "https://linktr.ee/raetattoos"
  },
  "sic": {
    "status": "verify",
    "note": "Directory lists 162 N Main St and 801-427-7703. Confirm the shop is operating before relying on those details.",
    "source": "https://www.yellowpages.com/spanish-fork-ut/mip/sic-tattooing-piercing-482159986",
    "address": "162 N Main St"
  },
  "underground": {
    "status": "verify",
    "note": "Business listings agree on 55 N University Ave and 801-860-6708. The Instagram page could not be verified directly.",
    "source": "https://www.tattooed.co/shop/34004/underground-ink-tattoo-studio/",
    "phone": "801-860-6708",
    "address": "55 N University Ave"
  },
  "silk": {
    "status": "verify",
    "note": "Operator advertises suites at $80–$200/week and lists tattooing. Ask which suitable suite is open.",
    "source": "https://www.silkstudiosuites.com/",
    "price": "$80–$200/week advertised"
  },
  "curl-corner": {
    "status": "verify",
    "note": "Operator advertises part-time suites from $150/month and mentions body art. Ask about openings and your setup.",
    "source": "https://curlcorner.com/affordable-salon-suite-rental/",
    "url": "https://curlcorner.com/affordable-salon-suite-rental/",
    "price": "From $150/mo part-time advertised"
  },
  "serenity": {
    "status": "listed",
    "note": "Lehi directory advertises Studio 19. Confirm it is still open and can be used for tattooing.",
    "source": "https://www.serenitystudiosut.com/studio-directory-lehi-utah",
    "url": "https://www.serenitystudiosut.com/studio-directory-lehi-utah"
  },
  "heaven-sent": {
    "status": "verify",
    "note": "Piercing space is advertised from $30/week. Specific openings and tattoo use are unconfirmed.",
    "source": "https://www.heavensentsalons.com/rent/piercing-booth",
    "url": "https://www.heavensentsalons.com/rent/piercing-booth",
    "price": "Piercing space from $30/week advertised"
  },
  "af-legend-suite": {
    "status": "listed",
    "note": "Legend advertises $600/mo, available Nov 17. The address differs between the title and description. Confirm the unit and tattoo use.",
    "source": "https://legendrealestate.managebuilding.com/Resident/public/rentals/89296",
    "price": "$600/mo advertised"
  },
  "solitude-orem": {
    "status": "verify",
    "note": "Operator publishes a $220–$450/week range. Orem vacancy and tattoo use are unconfirmed.",
    "source": "https://www.solitudesalonstudios.com/leasing-info",
    "price": "$220–$450/week advertised range"
  },
  "solitude-pg": {
    "status": "verify",
    "note": "Operator lists 2086 W Grove Parkway and a $220–$450/week range. Pleasant Grove vacancy and tattoo use are unconfirmed.",
    "source": "https://www.solitudesalonstudios.com/leasing-info",
    "price": "$220–$450/week advertised range",
    "address": "2086 W Grove Pkwy"
  },
  "blue-island": {
    "status": "verify",
    "note": "Provo floor plan lists $225–$325/week on a one-year lease. Ask about vacancies and tattooing.",
    "source": "https://www.blueislandsuites.com/leasing-info",
    "phone": "801-712-6905",
    "price": "$225–$325/week on published Provo floor plan",
    "address": "2035 N 550 W Suite 103"
  },
  "sola": {
    "status": "verify",
    "note": "Sola lists Orem leasing with a local contact. Confirm suitable vacancies and tattoo use at this location.",
    "source": "https://www.solasalonstudios.com/locations/orem",
    "phone": "801-901-3576"
  },
  "indie": {
    "status": "verify",
    "note": "Operator lists 43 Orem suites and a leasing number. Ask about vacancies and approval for tattooing.",
    "source": "https://myindiestudio.com/salon-suites-in-orem/",
    "phone": "801-318-0446"
  },
  "cove": {
    "status": "unavailable",
    "note": "Operator lists all nine suites as unavailable and offers a waitlist.",
    "source": "https://www.covecollectivestudios.com/floor-plan-pricing",
    "url": "https://www.covecollectivestudios.com/floor-plan-pricing"
  },
  "studios-orem": {
    "status": "verify",
    "note": "Operator lists suite features and a leasing number. Confirm vacancies and tattoo use.",
    "source": "https://www.thestudiosuitesorem.com/portfolio",
    "url": "https://www.thestudiosuitesorem.com/portfolio",
    "phone": "801-602-9416"
  },
  "locket": {
    "status": "verify",
    "note": "Operator advertises tattoo suites and links to a waitlist. No immediate opening is posted.",
    "source": "https://thelocketloft.com/suites/tattooists",
    "url": "https://thelocketloft.com/suites/tattooists",
    "address": "296 S Main St Suite 2"
  }
};
