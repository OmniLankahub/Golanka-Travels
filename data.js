// ============================================================================
// GoLanka Travels — Site content
// Prices are stored in EUR and converted in the UI (EUR / GBP / AUD / USD / INR).
// ============================================================================

window.GOLANKA_DATA = {
  brand: {
    name: "Explore GoLanka",
    domain: "exploregolanka.com",
    website: "https://exploregolanka.com",
    tagline: "Your Sri Lanka, Your Journey",
    sub: "Your Sri Lanka, Your Journey · Private Bespoke Journeys & Authentic Experiences",
    whatsapp: "+94712150561",
    email: "golanka.travel@outlook.com",
    instagram: "https://www.instagram.com/golanka_travel?avpt=amVpb3l2YjF6ZXBz&utm_source=qr",
    facebook: "https://www.facebook.com/share/1CcZkxRAH7/?mibextid=wwXIfr",
    tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g293962-d34369612-Reviews-GoLanka_Travel-Colombo_Western_Province.html",
    // Optional: paste your Google Apps Script / Make / Supabase webhook URL to collect every PDF lead automatically
    leadWebhookUrl: "",
    // Sends PDF & Contact form leads to `email` via FormSubmit.co (click the 1-time confirmation email on first submission)
    sendEmailLeadViaFormSubmit: true
  },

  currencies: {
    USD: { symbol: "$", rate: 1.08, lkrRate: 295 },
    EUR: { symbol: "€", rate: 1, lkrRate: 320 },
    GBP: { symbol: "£", rate: 0.85, lkrRate: 375 },
    AUD: { symbol: "A$", rate: 1.65, lkrRate: 192 },
    INR: { symbol: "₹", rate: 92, lkrRate: 3.47 }
  },

  // ---------------------------------------------------------------------------
  // The classic GoLanka loop:
  // Katunayake → Sigiriya → Kandy → Nuwara Eliya → Yala → Galle → Bentota → Colombo → Katunayake
  // Map coordinates are for an SVG viewBox of "-30 0 350 460".
  // ---------------------------------------------------------------------------
  route: [
    {
      id: "katunayake",
      name: "Katunayake",
      label: "Arrival",
      days: "Day 1",
      nights: 0,
      image: "./assets/images/hero.jpg",
      lat: 7.1808,
      lng: 79.8841,
      googleQuery: "Bandaranaike International Airport, Katunayake, Sri Lanka",
      map: { x: 69, y: 300 },
      labelSide: "left",
      driveFromPrev: null,
      summary:
        "Ayubowan! Your private English-speaking chauffeur guide meets you at Bandaranaike International Airport (CMB) with a welcome garland and cold king coconut.",
      highlights: [
        "Meet & greet at arrivals with name board",
        "Local SIM card & currency exchange assistance",
        "Air-conditioned private vehicle for the whole journey"
      ]
    },
    {
      id: "sigiriya",
      name: "Sigiriya",
      label: "Cultural Triangle",
      days: "Day 1 – 3",
      nights: 2,
      image: "./assets/images/sigiriya.jpg",
      lat: 7.9570,
      lng: 80.7603,
      googleQuery: "Sigiriya Lion Rock, Sri Lanka",
      hotels: [
        { name: "Sigiriya Village Hotel", tier: "3★ Boutique" },
        { name: "Kassapa Lions Rock", tier: "3★ Boutique" },
        { name: "Hotel Sigiriya", tier: "4★ Premium" },
        { name: "Aliya Resort & Spa", tier: "4★ Premium" },
        { name: "Amaya Lake Dambulla", tier: "4★ Premium" },
        { name: "Heritance Kandalama", tier: "5★ Luxury" },
        { name: "Water Garden Sigiriya", tier: "5★ Luxury" }
      ],
      map: { x: 158, y: 222 },
      labelSide: "right",
      driveFromPrev: "approx. 3.5 hrs",
      summary:
        "Climb the 5th-century Lion Rock fortress at sunrise, explore the Dambulla Cave Temple and watch wild elephants gather at Minneriya National Park.",
      highlights: [
        "Sigiriya Lion Rock & Pidurangala sunrise climb",
        "Dambulla Golden Cave Temple (UNESCO)",
        "Jeep safari to see wild elephants at Minneriya",
        "Village experience with lunch in a clay hut"
      ]
    },
    {
      id: "kandy",
      name: "Kandy",
      label: "Hill Capital",
      days: "Day 4 – 5",
      nights: 2,
      image: "./assets/images/kandy.jpg",
      lat: 7.2906,
      lng: 80.6337,
      googleQuery: "Kandy, Sri Lanka",
      hotels: [
        { name: "Theva Residency", tier: "3★ Boutique" },
        { name: "Hotel Topaz Kandy", tier: "3★ Boutique" },
        { name: "Cinnamon Citadel Kandy", tier: "4★ Premium" },
        { name: "Radisson Hotel Kandy", tier: "4★ Premium" },
        { name: "Amaya Hills Kandy", tier: "4★ Premium" },
        { name: "Mahaweli Reach Hotel", tier: "5★ Luxury" },
        { name: "Earl's Regency Hotel", tier: "5★ Luxury" }
      ],
      map: { x: 146, y: 289 },
      labelSide: "left",
      driveFromPrev: "approx. 2.5 hrs",
      summary:
        "Sri Lanka's last royal capital. Visit the sacred Temple of the Tooth Relic, stroll the Royal Botanical Gardens and enjoy a traditional Kandyan dance show.",
      highlights: [
        "Spice garden visit in Matale on the way",
        "Temple of the Sacred Tooth Relic (UNESCO)",
        "Peradeniya Royal Botanical Gardens",
        "Kandyan cultural dance & fire-walking show"
      ]
    },
    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya",
      label: "Tea Country",
      days: "Day 6 – 7",
      nights: 2,
      image: "./assets/images/nuwara-eliya.jpg",
      lat: 6.9497,
      lng: 80.7891,
      googleQuery: "Nuwara Eliya, Sri Lanka",
      hotels: [
        { name: "Jetwing St. Andrew's", tier: "3★ Boutique" },
        { name: "Galway Heights Hotel", tier: "3★ Boutique" },
        { name: "Araliya Green Hills", tier: "4★ Premium" },
        { name: "The Grand Hotel Nuwara Eliya", tier: "4★ Premium" },
        { name: "The Blackpool Resort & Spa", tier: "4★ Premium" },
        { name: "Araliya Green City", tier: "5★ Luxury" },
        { name: "Heritance Tea Factory", tier: "5★ Luxury" }
      ],
      map: { x: 161, y: 324 },
      labelSide: "left",
      driveFromPrev: "approx. 3 hrs (or the famous scenic train)",
      summary:
        "Cool, misty \"Little England\" with colonial bungalows and endless tea estates. Ride the iconic hill-country train and tour a working tea factory.",
      highlights: [
        "Scenic train ride through the tea hills",
        "Tea factory tour & tasting with a tea planter",
        "Ramboda waterfalls & Gregory Lake",
        "Optional Horton Plains & World's End hike"
      ]
    },
    {
      id: "yala",
      name: "Yala",
      label: "Wildlife Safari",
      days: "Day 8 – 9",
      nights: 1,
      image: "./assets/images/yala.jpg",
      lat: 6.3716,
      lng: 81.5168,
      googleQuery: "Yala National Park, Sri Lanka",
      hotels: [
        { name: "Chaarya Resort & Spa", tier: "3★ Boutique" },
        { name: "EKHO Safari Tissa", tier: "3★ Boutique" },
        { name: "Jetwing Kaduruketha", tier: "4★ Premium" },
        { name: "Cinnamon Wild Yala", tier: "4★ Premium" },
        { name: "Jetwing Yala", tier: "5★ Luxury" },
        { name: "Hilton Yala Resort", tier: "5★ Luxury" },
        { name: "Wild Coast Tented Lodge", tier: "5★ Luxury" }
      ],
      map: { x: 236, y: 382 },
      labelSide: "right",
      driveFromPrev: "approx. 4 hrs via Ella",
      summary:
        "Home to the world's highest density of leopards. Private jeep safaris reveal leopards, elephants, sloth bears, crocodiles and hundreds of bird species.",
      highlights: [
        "Stop at Ella Nine Arch Bridge & Ravana Falls",
        "Private sunrise or sunset jeep safari",
        "Leopards, elephants, sloth bears & peacocks",
        "Optional luxury tented camp stay"
      ]
    },
    {
      id: "galle",
      name: "Galle",
      label: "Southern Coast",
      days: "Day 9 – 10",
      nights: 2,
      image: "./assets/images/galle.jpg",
      lat: 6.0269,
      lng: 80.2170,
      googleQuery: "Galle Dutch Fort, Sri Lanka",
      hotels: [
        { name: "Taru Villas Rampart Street", tier: "3★ Boutique" },
        { name: "Galle Fort Hotel", tier: "4★ Premium" },
        { name: "Radisson Blu Resort Galle", tier: "4★ Premium" },
        { name: "Amari Galle", tier: "4★ Premium" },
        { name: "Jetwing Kurulubedda", tier: "4★ Premium" },
        { name: "Jetwing Lighthouse", tier: "5★ Luxury" },
        { name: "Amangalla Galle Fort", tier: "5★ Luxury" }
      ],
      map: { x: 103, y: 417 },
      labelSide: "left",
      driveFromPrev: "approx. 3.5 hrs along the coast",
      summary:
        "Wander the cobbled streets of the 17th-century Dutch Galle Fort, then relax on golden southern beaches with optional whale watching in Mirissa.",
      highlights: [
        "Galle Fort walking tour & lighthouse (UNESCO)",
        "Stilt fishermen at Koggala",
        "Optional whale & dolphin watching in Mirissa",
        "Sunset on the fort ramparts"
      ]
    },
    {
      id: "bentota",
      name: "Bentota",
      label: "Beach & River",
      days: "Day 11 – 12",
      nights: 2,
      image: "./assets/images/bentota.jpg",
      lat: 6.4215,
      lng: 79.9977,
      googleQuery: "Bentota Beach, Sri Lanka",
      hotels: [
        { name: "Villa Bentota by KK Collection", tier: "3★ Boutique" },
        { name: "The Surf Bentota", tier: "4★ Premium" },
        { name: "Centara Ceysands Resort", tier: "4★ Premium" },
        { name: "Avani Bentota Resort", tier: "4★ Premium" },
        { name: "Taj Bentota Resort & Spa", tier: "5★ Luxury" },
        { name: "Cinnamon Bentota Beach", tier: "5★ Luxury" },
        { name: "Saman Villas Bentota", tier: "5★ Luxury" }
      ],
      map: { x: 80, y: 377 },
      labelSide: "left",
      driveFromPrev: "approx. 1.5 hrs",
      summary:
        "Golden beaches where the river meets the sea. Unwind at a beach resort, cruise the mangroves on a river safari and visit a sea-turtle hatchery.",
      highlights: [
        "Madu River mangrove boat safari",
        "Kosgoda sea-turtle conservation project",
        "Water sports: jet ski, banana boat, windsurfing",
        "Ayurvedic spa treatment"
      ]
    },
    {
      id: "colombo",
      name: "Colombo",
      label: "Capital City",
      days: "Day 13",
      nights: 1,
      image: "./assets/images/colombo.jpg",
      lat: 6.9271,
      lng: 79.8612,
      googleQuery: "Galle Face Green, Colombo, Sri Lanka",
      hotels: [
        { name: "Tintagel Colombo", tier: "3★ Boutique" },
        { name: "Cinnamon Red Colombo", tier: "3★ Boutique" },
        { name: "Marino Beach Colombo", tier: "4★ Premium" },
        { name: "NH Collection Colombo", tier: "4★ Premium" },
        { name: "Cinnamon Grand Colombo", tier: "5★ Luxury" },
        { name: "Shangri-La Colombo", tier: "5★ Luxury" },
        { name: "Galle Face Hotel", tier: "5★ Luxury" }
      ],
      map: { x: 67, y: 330 },
      labelSide: "left",
      driveFromPrev: "approx. 1.5 hrs",
      summary:
        "A vibrant mix of colonial heritage and modern city life. City tour, shopping for tea and gems, and sunset street food at Galle Face Green.",
      highlights: [
        "Colombo city tour: Gangaramaya Temple & Pettah market",
        "Independence Square & Lotus Tower",
        "Shopping for Ceylon tea, gems & handloom",
        "Sunset street food at Galle Face Green"
      ]
    },
    {
      id: "katunayake-out",
      name: "Katunayake",
      label: "Departure",
      days: "Day 14",
      nights: 0,
      image: "./assets/images/hero.jpg",
      lat: 7.1808,
      lng: 79.8841,
      googleQuery: "Bandaranaike International Airport, Katunayake, Sri Lanka",
      map: { x: 69, y: 300 },
      labelSide: "left",
      hidePin: true,
      driveFromPrev: "approx. 45 min",
      summary:
        "Transfer to Bandaranaike International Airport for your flight home — with memories, tea and a promise to come back. Bohoma sthuthi!",
      highlights: ["Private airport drop-off", "Assistance with check-in"]
    }
  ],

  // Optional add-ons shown on the map (not part of the classic loop)
  extras: [
    { id: "ella", name: "Ella", lat: 6.8667, lng: 81.0466, map: { x: 188, y: 332 } },
    { id: "mirissa", name: "Mirissa", lat: 5.9483, lng: 80.4589, map: { x: 128, y: 425 } }
  ],

  // ---------------------------------------------------------------------------
  // Graphical Custom Route & Trip Planner Destinations
  // ---------------------------------------------------------------------------
  plannerPlaces: [
    {
      id: "katunayake",
      name: "Katunayake (Airport)",
      shortName: "Katunayake",
      tag: "CMB Airport Hub",
      defaultNights: 0,
      image: "./assets/images/hero.jpg",
      lat: 7.1808,
      lng: 79.8841,
      googleQuery: "Bandaranaike International Airport, Katunayake, Sri Lanka",
      map: { x: 69, y: 300 },
      labelSide: "left",
      dy: -2
    },
    {
      id: "sigiriya",
      name: "Sigiriya",
      shortName: "Sigiriya",
      tag: "Lion Rock & Safari",
      defaultNights: 2,
      image: "./assets/images/sigiriya.jpg",
      lat: 7.9570,
      lng: 80.7603,
      googleQuery: "Sigiriya Lion Rock, Sri Lanka",
      hotels: [
        { name: "Sigiriya Village Hotel", tier: "3★ Boutique", bbUsd: 64 },
        { name: "Kassapa Lions Rock", tier: "3★ Boutique", bbUsd: 62 },
        { name: "Hotel Sigiriya", tier: "4★ Premium", bbUsd: 88 },
        { name: "Aliya Resort & Spa", tier: "4★ Premium", bbUsd: 115 },
        { name: "Amaya Lake Dambulla", tier: "4★ Premium", bbUsd: 92 },
        { name: "Heritance Kandalama", tier: "5★ Luxury", bbUsd: 165 },
        { name: "Water Garden Sigiriya", tier: "5★ Luxury", bbUsd: 320 }
      ],
      map: { x: 158, y: 222 },
      labelSide: "right",
      dy: 4
    },
    {
      id: "kandy",
      name: "Kandy",
      shortName: "Kandy",
      tag: "Sacred Tooth & Lake",
      defaultNights: 2,
      image: "./assets/images/kandy.jpg",
      lat: 7.2906,
      lng: 80.6337,
      googleQuery: "Kandy, Sri Lanka",
      hotels: [
        { name: "Theva Residency", tier: "3★ Boutique", bbUsd: 65 },
        { name: "Hotel Topaz Kandy", tier: "3★ Boutique", bbUsd: 52 },
        { name: "Cinnamon Citadel Kandy", tier: "4★ Premium", bbUsd: 78 },
        { name: "Radisson Hotel Kandy", tier: "4★ Premium", bbUsd: 88 },
        { name: "Amaya Hills Kandy", tier: "4★ Premium", bbUsd: 85 },
        { name: "Mahaweli Reach Hotel", tier: "5★ Luxury", bbUsd: 125 },
        { name: "Earl's Regency Hotel", tier: "5★ Luxury", bbUsd: 135 }
      ],
      map: { x: 146, y: 289 },
      labelSide: "left",
      dy: -2
    },
    {
      id: "nuwara-eliya",
      name: "Nuwara Eliya",
      shortName: "Nuwara Eliya",
      tag: "Misty Tea Country",
      defaultNights: 2,
      image: "./assets/images/nuwara-eliya.jpg",
      lat: 6.9497,
      lng: 80.7891,
      googleQuery: "Nuwara Eliya, Sri Lanka",
      hotels: [
        { name: "Jetwing St. Andrew's", tier: "3★ Boutique", bbUsd: 85 },
        { name: "Galway Heights Hotel", tier: "3★ Boutique", bbUsd: 58 },
        { name: "Araliya Green Hills", tier: "4★ Premium", bbUsd: 98 },
        { name: "The Grand Hotel Nuwara Eliya", tier: "4★ Premium", bbUsd: 135 },
        { name: "The Blackpool Resort & Spa", tier: "4★ Premium", bbUsd: 92 },
        { name: "Araliya Green City", tier: "5★ Luxury", bbUsd: 118 },
        { name: "Heritance Tea Factory", tier: "5★ Luxury", bbUsd: 175 }
      ],
      map: { x: 161, y: 324 },
      labelSide: "left",
      dy: 9
    },
    {
      id: "ella",
      name: "Ella",
      shortName: "Ella",
      tag: "Nine Arch & Hills",
      defaultNights: 2,
      image: "./assets/images/ella.jpg",
      lat: 6.8667,
      lng: 81.0466,
      googleQuery: "Ella Nine Arch Bridge, Sri Lanka",
      hotels: [
        { name: "Ella Flower Garden Resort", tier: "3★ Boutique", bbUsd: 55 },
        { name: "Mountain Heavens Ella", tier: "3★ Boutique", bbUsd: 68 },
        { name: "EKHO Ella", tier: "4★ Premium", bbUsd: 95 },
        { name: "Ella Heritage", tier: "4★ Premium", bbUsd: 88 },
        { name: "Hide Ella Hotel & Resort", tier: "4★ Premium", bbUsd: 92 },
        { name: "The Secret Ella", tier: "5★ Luxury", bbUsd: 155 },
        { name: "98 Acres Resort & Spa", tier: "5★ Luxury", bbUsd: 265 }
      ],
      map: { x: 188, y: 332 },
      labelSide: "right",
      dy: 4
    },
    {
      id: "yala",
      name: "Yala",
      shortName: "Yala",
      tag: "Leopard Jeep Safari",
      defaultNights: 1,
      image: "./assets/images/yala.jpg",
      lat: 6.3716,
      lng: 81.5168,
      googleQuery: "Yala National Park, Sri Lanka",
      hotels: [
        { name: "Chaarya Resort & Spa", tier: "3★ Boutique", bbUsd: 65 },
        { name: "EKHO Safari Tissa", tier: "3★ Boutique", bbUsd: 68 },
        { name: "Jetwing Kaduruketha", tier: "4★ Premium", bbUsd: 120 },
        { name: "Cinnamon Wild Yala", tier: "4★ Premium", bbUsd: 165 },
        { name: "Jetwing Yala", tier: "5★ Luxury", bbUsd: 175 },
        { name: "Hilton Yala Resort", tier: "5★ Luxury", bbUsd: 245 },
        { name: "Wild Coast Tented Lodge", tier: "5★ Luxury", bbUsd: 590 }
      ],
      map: { x: 236, y: 382 },
      labelSide: "right",
      dy: 4
    },
    {
      id: "mirissa",
      name: "Mirissa",
      shortName: "Mirissa",
      tag: "Whale & Palm Bay",
      defaultNights: 2,
      image: "./assets/images/mirissa.jpg",
      lat: 5.9483,
      lng: 80.4589,
      googleQuery: "Mirissa Beach, Sri Lanka",
      hotels: [
        { name: "Lantern Boutique Hotel", tier: "3★ Boutique", bbUsd: 82 },
        { name: "Triple O Six Mirissa", tier: "3★ Boutique", bbUsd: 65 },
        { name: "Mandara Resort Mirissa", tier: "4★ Premium", bbUsd: 98 },
        { name: "Paradise Beach Club Mirissa", tier: "4★ Premium", bbUsd: 88 },
        { name: "Ubuntu Beach Villas", tier: "4★ Premium", bbUsd: 115 },
        { name: "Weligama Bay Marriott Resort", tier: "5★ Luxury", bbUsd: 195 },
        { name: "Sri Sharavi Beach Villas", tier: "5★ Luxury", bbUsd: 225 }
      ],
      map: { x: 128, y: 425 },
      labelSide: "bottom",
      dy: 18
    },
    {
      id: "galle",
      name: "Galle",
      shortName: "Galle",
      tag: "17th-Century Fort",
      defaultNights: 2,
      image: "./assets/images/galle.jpg",
      lat: 6.0269,
      lng: 80.2170,
      googleQuery: "Galle Dutch Fort, Sri Lanka",
      hotels: [
        { name: "Taru Villas Rampart Street", tier: "3★ Boutique", bbUsd: 95 },
        { name: "Galle Fort Hotel", tier: "4★ Premium", bbUsd: 165 },
        { name: "Radisson Blu Resort Galle", tier: "4★ Premium", bbUsd: 115 },
        { name: "Amari Galle", tier: "4★ Premium", bbUsd: 120 },
        { name: "Jetwing Kurulubedda", tier: "4★ Premium", bbUsd: 108 },
        { name: "Jetwing Lighthouse", tier: "5★ Luxury", bbUsd: 175 },
        { name: "Amangalla Galle Fort", tier: "5★ Luxury", bbUsd: 540 }
      ],
      map: { x: 103, y: 417 },
      labelSide: "left",
      dy: 8
    },
    {
      id: "bentota",
      name: "Bentota",
      shortName: "Bentota",
      tag: "Beach & River",
      defaultNights: 2,
      image: "./assets/images/bentota.jpg",
      lat: 6.4215,
      lng: 79.9977,
      googleQuery: "Bentota Beach, Sri Lanka",
      hotels: [
        { name: "Villa Bentota by KK Collection", tier: "3★ Boutique", bbUsd: 88 },
        { name: "The Surf Bentota", tier: "4★ Premium", bbUsd: 92 },
        { name: "Centara Ceysands Resort", tier: "4★ Premium", bbUsd: 108 },
        { name: "Avani Bentota Resort", tier: "4★ Premium", bbUsd: 118 },
        { name: "Taj Bentota Resort & Spa", tier: "5★ Luxury", bbUsd: 155 },
        { name: "Cinnamon Bentota Beach", tier: "5★ Luxury", bbUsd: 185 },
        { name: "Saman Villas Bentota", tier: "5★ Luxury", bbUsd: 295 }
      ],
      map: { x: 80, y: 377 },
      labelSide: "left",
      dy: 4
    },
    {
      id: "colombo",
      name: "Colombo",
      shortName: "Colombo",
      tag: "Capital & Dining",
      defaultNights: 1,
      image: "./assets/images/colombo.jpg",
      lat: 6.9271,
      lng: 79.8612,
      googleQuery: "Galle Face Green, Colombo, Sri Lanka",
      hotels: [
        { name: "Tintagel Colombo", tier: "3★ Boutique", bbUsd: 115 },
        { name: "Cinnamon Red Colombo", tier: "3★ Boutique", bbUsd: 75 },
        { name: "Marino Beach Colombo", tier: "4★ Premium", bbUsd: 98 },
        { name: "NH Collection Colombo", tier: "4★ Premium", bbUsd: 105 },
        { name: "Cinnamon Grand Colombo", tier: "5★ Luxury", bbUsd: 135 },
        { name: "Shangri-La Colombo", tier: "5★ Luxury", bbUsd: 190 },
        { name: "Galle Face Hotel", tier: "5★ Luxury", bbUsd: 175 }
      ],
      map: { x: 67, y: 330 },
      labelSide: "left",
      dy: 4
    },
    {
      id: "arugam-bay",
      name: "Arugam Bay",
      shortName: "Arugam Bay",
      tag: "Surf & East Coast",
      defaultNights: 2,
      image: "./assets/images/arugam-bay.jpg",
      lat: 6.8406,
      lng: 81.8364,
      googleQuery: "Arugam Bay Beach, Sri Lanka",
      hotels: [
        { name: "The Spice Trail", tier: "3★ Boutique", bbUsd: 55 },
        { name: "Hideaway Resort Arugam Bay", tier: "3★ Boutique", bbUsd: 68 },
        { name: "Paper Moon Kudils", tier: "4★ Premium", bbUsd: 78 },
        { name: "Stardust Beach Hotel", tier: "4★ Premium", bbUsd: 75 },
        { name: "Bay Vista Hotel Arugam Bay", tier: "4★ Premium", bbUsd: 72 },
        { name: "Jetwing Surf Pottuvil", tier: "5★ Luxury", bbUsd: 165 },
        { name: "Karpaha Sands Kalkudah", tier: "5★ Luxury", bbUsd: 210 }
      ],
      map: { x: 268, y: 334 },
      labelSide: "right",
      dy: 4
    },
    {
      id: "anuradhapura",
      name: "Anuradhapura",
      shortName: "Anuradhapura",
      tag: "Sacred Ancient City",
      defaultNights: 2,
      image: "./assets/images/anuradhapura.jpg",
      lat: 8.3114,
      lng: 80.4037,
      googleQuery: "Ruwanwelisaya Stupa, Anuradhapura, Sri Lanka",
      hotels: [
        { name: "The Sanctuary at Tissawewa", tier: "3★ Boutique", bbUsd: 58 },
        { name: "Rajarata Hotel Anuradhapura", tier: "4★ Premium", bbUsd: 78 },
        { name: "Heritage Hotel Anuradhapura", tier: "4★ Premium", bbUsd: 75 },
        { name: "Forest Rock Garden Resort", tier: "4★ Premium", bbUsd: 95 },
        { name: "Taruvilla Villu", tier: "5★ Luxury", bbUsd: 135 },
        { name: "Ulagalla by Uga Escapes", tier: "5★ Luxury", bbUsd: 295 }
      ],
      map: { x: 122, y: 185 },
      labelSide: "left",
      dy: 4
    },
    {
      id: "trincomalee",
      name: "Trincomalee",
      shortName: "Trincomalee",
      tag: "Nilaveli & Coral Reefs",
      defaultNights: 2,
      image: "./assets/images/trincomalee.jpg",
      lat: 8.5874,
      lng: 81.2152,
      googleQuery: "Nilaveli Beach & Koneswaram Temple, Trincomalee, Sri Lanka",
      hotels: [
        { name: "Pigeon Island Beach Resort", tier: "3★ Boutique", bbUsd: 68 },
        { name: "Anantamaa Hotel Trincomalee", tier: "4★ Premium", bbUsd: 82 },
        { name: "Trinco Blu by Cinnamon", tier: "4★ Premium", bbUsd: 95 },
        { name: "Nilaveli Beach Hotel", tier: "4★ Premium", bbUsd: 92 },
        { name: "Amaranthe Bay Resort & Spa", tier: "5★ Luxury", bbUsd: 120 },
        { name: "Jungle Beach by Uga Escapes", tier: "5★ Luxury", bbUsd: 220 }
      ],
      map: { x: 204, y: 158 },
      labelSide: "right",
      dy: 4
    },
    {
      id: "jaffna",
      name: "Jaffna",
      shortName: "Jaffna",
      tag: "Northern Tamil Culture",
      defaultNights: 2,
      image: "./assets/images/jaffna.jpg",
      lat: 9.6615,
      lng: 80.0255,
      googleQuery: "Nallur Kandaswamy Kovil, Jaffna, Sri Lanka",
      hotels: [
        { name: "The Valampuri Hotel", tier: "3★ Boutique", bbUsd: 48 },
        { name: "North Gate by Jetwing", tier: "4★ Premium", bbUsd: 78 },
        { name: "Jetwing Jaffna", tier: "4★ Premium", bbUsd: 88 },
        { name: "Fox Jaffna by Fox Resorts", tier: "4★ Premium", bbUsd: 105 },
        { name: "The Thinnai All-Suite Boutique", tier: "5★ Luxury", bbUsd: 115 },
        { name: "Jetwing Mahesa Bhawan", tier: "5★ Luxury", bbUsd: 140 }
      ],
      map: { x: 82, y: 48 },
      labelSide: "right",
      dy: 4
    }
  ],

  plannerPresets: [
    {
      id: "highlights-5",
      label: "5-Day Highlights",
      stops: [
        { id: "sigiriya", nights: 1 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "colombo", nights: 1 }
      ]
    },
    {
      id: "island-7",
      label: "7-Day Island Tour",
      stops: [
        { id: "sigiriya", nights: 2 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "bentota", nights: 1 },
        { id: "colombo", nights: 1 }
      ]
    },
    {
      id: "nature-10",
      label: "10-Day Nature Adventure",
      stops: [
        { id: "sigiriya", nights: 2 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "ella", nights: 2 },
        { id: "yala", nights: 1 },
        { id: "mirissa", nights: 1 },
        { id: "galle", nights: 1 }
      ]
    },
    {
      id: "honeymoon",
      label: "Honeymoon Escape",
      stops: [
        { id: "kandy", nights: 1 },
        { id: "ella", nights: 2 },
        { id: "yala", nights: 1 },
        { id: "mirissa", nights: 2 },
        { id: "galle", nights: 1 },
        { id: "bentota", nights: 1 }
      ]
    },
    {
      id: "classic",
      label: "Classic 9-Stop Loop",
      stops: [
        { id: "sigiriya", nights: 2 },
        { id: "kandy", nights: 2 },
        { id: "nuwara-eliya", nights: 2 },
        { id: "yala", nights: 1 },
        { id: "galle", nights: 2 },
        { id: "bentota", nights: 2 },
        { id: "colombo", nights: 1 }
      ]
    },
    {
      id: "ramayana-6",
      label: "6-Day Ramayana Trail",
      stops: [
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 2 },
        { id: "ella", nights: 1 },
        { id: "colombo", nights: 1 }
      ]
    }
  ],

  // ---------------------------------------------------------------------------
  // Day tours (hero cards + tours section) — price per person in EUR
  // ---------------------------------------------------------------------------
  tours: [
    {
      id: "t-sigiriya",
      title: "Sigiriya & Pidurangala Rock Tour",
      image: "./assets/images/sigiriya.jpg",
      duration: "10 to 12 hours",
      departs: "Colombo / Negombo",
      price: 46,
      tag: "Best seller",
      keywords: "sigiriya pidurangala rock fortress dambulla culture"
    },
    {
      id: "t-yala",
      title: "Yala Leopard Safari (Private Jeep)",
      image: "./assets/images/yala.jpg",
      duration: "Half day · 5 hours",
      departs: "Tissamaharama, Yala",
      price: 65,
      tag: "Wildlife",
      keywords: "yala leopard safari elephant wildlife jeep"
    },
    {
      id: "t-kandy",
      title: "Kandy Temple & Cultural Dance Tour",
      image: "./assets/images/kandy.jpg",
      duration: "8 to 10 hours",
      departs: "Kandy",
      price: 39,
      tag: "Culture",
      keywords: "kandy temple tooth dance botanical garden culture"
    },
    {
      id: "t-nuwara",
      title: "Tea Country & Scenic Train Ride",
      image: "./assets/images/nuwara-eliya.jpg",
      duration: "Full day",
      departs: "Kandy / Nuwara Eliya",
      price: 55,
      tag: "Scenic",
      keywords: "nuwara eliya tea train hill country ella"
    },
    {
      id: "t-galle",
      title: "Galle Fort & Southern Coast Tour",
      image: "./assets/images/galle.jpg",
      duration: "9 to 10 hours",
      departs: "Bentota / Colombo",
      price: 42,
      tag: "Heritage",
      keywords: "galle fort beach coast mirissa whale"
    },
    {
      id: "t-bentota",
      title: "Bentota River Safari & Turtle Hatchery",
      image: "./assets/images/bentota.jpg",
      duration: "4 to 5 hours",
      departs: "Bentota",
      price: 29,
      tag: "Family friendly",
      keywords: "bentota river safari turtle beach family"
    }
  ],

  // ---------------------------------------------------------------------------
  // Bookable Packages — fixed chauffeur transport + optional hotel quotes
  // ---------------------------------------------------------------------------
  packages: [
    {
      id: "highlights-5",
      title: "GoLanka 5-Day Highlights",
      days: 5,
      nights: 4,
      price: 590,
      badge: "Express Break",
      defaultTier: "3★ Boutique",
      stops: ["Katunayake", "Sigiriya", "Kandy", "Nuwara Eliya", "Colombo", "Katunayake"],
      plannerStops: [
        { id: "sigiriya", nights: 1 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "colombo", nights: 1 }
      ],
      includes: [
        "Private air-conditioned car & fuel",
        "English-speaking chauffeur-guide",
        "Airport pickup & drop-off included",
        "Sigiriya, Kandy & Tea Country city tours"
      ]
    },
    {
      id: "island-7",
      title: "GoLanka 7-Day Island Tour",
      days: 7,
      nights: 6,
      price: 890,
      badge: "Most Popular",
      featured: true,
      defaultTier: "4★ Premium",
      stops: ["Katunayake", "Sigiriya", "Kandy", "Nuwara Eliya", "Bentota", "Colombo", "Katunayake"],
      plannerStops: [
        { id: "sigiriya", nights: 2 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "bentota", nights: 1 },
        { id: "colombo", nights: 1 }
      ],
      includes: [
        "Private air-conditioned vehicle & fuel",
        "English-speaking chauffeur-guide",
        "Culture, tea hills & golden beach coast",
        "Optional hotels quoted before booking"
      ]
    },
    {
      id: "nature-10",
      title: "GoLanka 10-Day Nature Adventure",
      days: 10,
      nights: 9,
      price: 1290,
      badge: "Wildlife & Trek",
      defaultTier: "4★ Premium",
      stops: ["Katunayake", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Yala", "Mirissa", "Galle", "Katunayake"],
      plannerStops: [
        { id: "sigiriya", nights: 2 },
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 1 },
        { id: "ella", nights: 2 },
        { id: "yala", nights: 1 },
        { id: "mirissa", nights: 1 },
        { id: "galle", nights: 1 }
      ],
      includes: [
        "Private SUV / van with A/C & fuel",
        "Yala leopard safari & Minneriya wildlife route",
        "Ella scenic train highlands & hikes",
        "Southern whale bay & Galle Fort stops"
      ]
    },
    {
      id: "honeymoon",
      title: "GoLanka Honeymoon Escape",
      days: 9,
      nights: 8,
      price: 1490,
      badge: "Couples",
      defaultTier: "5★ Luxury",
      stops: ["Katunayake", "Kandy", "Ella", "Yala", "Mirissa", "Galle", "Bentota", "Katunayake"],
      plannerStops: [
        { id: "kandy", nights: 1 },
        { id: "ella", nights: 2 },
        { id: "yala", nights: 1 },
        { id: "mirissa", nights: 2 },
        { id: "galle", nights: 1 },
        { id: "bentota", nights: 1 }
      ],
      includes: [
        "Private chauffeur-driven touring throughout",
        "Misty Ella tea ridges & Yala safari",
        "Romantic Mirissa bay & Bentota coast",
        "Boutique or 5★ honeymoon stays quoted separately"
      ]
    },
    {
      id: "ramayana-6",
      title: "GoLanka 6-Day Ramayana Trail",
      days: 6,
      nights: 5,
      price: 780,
      badge: "Ramayana & Veg Friendly",
      defaultTier: "3★ Boutique",
      stops: ["Katunayake", "Munneswaram", "Kandy", "Nuwara Eliya (Seetha Amman)", "Ella (Ravana Falls)", "Colombo", "Katunayake"],
      plannerStops: [
        { id: "kandy", nights: 1 },
        { id: "nuwara-eliya", nights: 2 },
        { id: "ella", nights: 1 },
        { id: "colombo", nights: 1 }
      ],
      includes: [
        "Private air-conditioned car & friendly chauffeur",
        "Seetha Amman Temple, Ashoka Vatika & Ravana Falls",
        "Munneswaram, Ramboda Hanuman & Divurumpola stops",
        "Pure-Veg, Jain & authentic Indian dining stops"
      ]
    },
    {
      id: "private-driver",
      title: "GoLanka Private Driver Tour",
      days: 6,
      nights: 5,
      price: 490,
      badge: "100% Flexible",
      defaultTier: "Suggest best for me",
      stops: ["Katunayake", "Your Custom Cities", "Sigiriya", "Kandy", "Galle", "Colombo", "Katunayake"],
      plannerStops: [
        { id: "sigiriya", nights: 1 },
        { id: "kandy", nights: 2 },
        { id: "galle", nights: 1 },
        { id: "colombo", nights: 1 }
      ],
      includes: [
        "Dedicated English-speaking chauffeur & A/C car",
        "Fuel + airport pickup & drop-off included",
        "Add or change any cities, day visits & dates",
        "Fixed transport quote · Book hotels your way"
      ]
    }
  ],

  indiaGuide: {
    badge: "For Indian Travellers · INR & Veg Friendly",
    title: "Seamless Sri Lanka holidays from India",
    subtitle: "Just a 1.5 to 3.5 hr flight from Chennai, Bengaluru, Mumbai & New Delhi — enjoy private chauffeur comfort, pure-veg & Jain dining support, and Ramayana Trail touring.",
    highlights: [
      {
        title: "Pure-Veg, Jain & Indian Dining",
        text: "Your chauffeur knows trusted pure-vegetarian, Jain-friendly and South/North Indian restaurants across Kandy, Nuwara Eliya, Ella, Galle & Colombo."
      },
      {
        title: "Ramayana Heritage Stops",
        text: "Visit Seetha Amman Temple, Hakgala Ashoka Vatika, Ramboda Bhakta Hanuman Temple, Divurumpola, Munneswaram & Ravana Falls comfortably."
      },
      {
        title: "Short Direct Flights & Visa Help",
        text: "1.5 hr from Chennai/Bengaluru or ~3.5 hr from Mumbai/Delhi. We share step-by-step Sri Lanka ETA guidance before departure."
      },
      {
        title: "INR (₹) Quotes & Easy Booking",
        text: "View transport estimates in ₹ INR or $ USD with a custom itinerary PDF and fast WhatsApp confirmation."
      }
    ],
    faqs: [
      {
        q: "How do Indian passport holders apply for a Sri Lanka Visa / ETA?",
        a: "Indian travellers obtain an Electronic Travel Authorization (ETA) online via the official Sri Lanka Immigration portal (eta.gov.lk) before flying, or follow the latest Indian entry updates which we share directly on WhatsApp."
      },
      {
        q: "Can we find pure vegetarian or Jain food on tour?",
        a: "Yes. Major cities including Colombo, Kandy, Nuwara Eliya, Galle and Negombo have popular pure-vegetarian & Indian kitchens, and we also coordinate veg/Jain meal requests with your hotels."
      },
      {
        q: "Are prices available in INR (₹) and how do we confirm?",
        a: "Switch the top menu currency to ₹ INR anytime. Your Custom Trip Planner calculates a fixed private chauffeur quote, and hotels or extras are confirmed transparently via WhatsApp before booking."
      },
      {
        q: "Can you customize the Ramayana Trail with leisure or honeymoon stops?",
        a: "Yes — click 'Build Ramayana Trail PDF' or open Plan Trip to combine Seetha Amman & Nuwara Eliya with Sigiriya, Yala safari, Bentota or Galle Fort in one route."
      }
    ]
  },

  travellerTypes: [
    {
      id: "couples",
      title: "Couples & Honeymoon",
      text: "Private villas, sunset dinners on the beach and romantic train rides through misty tea hills.",
      icon: "heart"
    },
    {
      id: "families",
      title: "Families",
      text: "Safe, relaxed pace with elephants, turtles, safaris and pool resorts the kids will love.",
      icon: "family"
    },
    {
      id: "solo",
      title: "Solo Travellers",
      text: "A trusted local guide by your side, flexible plans and genuine connections with local people.",
      icon: "user"
    },
    {
      id: "adventure",
      title: "Adventure & Nature",
      text: "Hike Horton Plains and Ella Rock, surf the south coast and track leopards in Yala.",
      icon: "mountain"
    }
  ],

  // NOTE: placeholder testimonials — replace with real guest reviews
  testimonials: [
    {
      name: "Emma & James",
      country: "United Kingdom",
      flag: "🇬🇧",
      trip: "Honeymoon · 12 days",
      text: "Our driver-guide Chaminda felt like family by the end. Every hotel was beautiful and the train to Nuwara Eliya was unforgettable."
    },
    {
      name: "The Müller Family",
      country: "Germany",
      flag: "🇩🇪",
      trip: "Family Adventure · 10 days",
      text: "Perfectly organised and very safe with two children. The kids still talk about the elephants and the baby turtles in Bentota!"
    },
    {
      name: "Sarah T.",
      country: "Australia",
      flag: "🇦🇺",
      trip: "Classic Loop · 14 days",
      text: "Travelling solo I wanted someone I could trust. GoLanka exceeded every expectation — we saw three leopards in Yala!"
    },
    {
      name: "Aarav & Priya Sharma",
      country: "Mumbai, India",
      flag: "🇮🇳",
      trip: "7-Day Island Tour",
      text: "Travelled from Mumbai with our parents — smooth airport pickup, spotless car, and wonderful recommendations for great Indian & vegetarian meals in Kandy and Nuwara Eliya."
    },
    {
      name: "Rohan & Meera Nair",
      country: "Bengaluru, India",
      flag: "🇮🇳",
      trip: "Honeymoon · 6 days",
      text: "Loved how transparent and easy everything was! Watching sunrise over Sigiriya and walking Galle Fort ramparts at sunset made our honeymoon truly special."
    },
    {
      name: "Vikram & Ananya Patel",
      country: "New Delhi, India",
      flag: "🇮🇳",
      trip: "Family Adventure · 8 days",
      text: "Best family trip we have taken. Our chauffeur knew every scenic stop between Ella, Yala, and Bentota and kept the kids happy throughout the journey."
    }
  ],

  // ---------------------------------------------------------------------------
  // AI-Style Rich Day-by-Day Narratives for PDF Itinerary Dossier
  // ---------------------------------------------------------------------------
  cityItineraries: {
    sigiriya: {
      subtitle: "Ancient Kingdoms & Jungle Monoliths",
      tip: "Start your Lion Rock climb at 7:00 AM before midday warmth, or hike neighbouring Pidurangala Rock for an unforgettable sunrise panorama of Sigiriya.",
      days: [
        {
          title: "Arrival in the Cultural Triangle & Village Heritage",
          morning: "Travel smoothly in your private air-conditioned vehicle towards Sri Lanka's emerald Cultural Triangle, pausing at scenic roadside fruit stalls for fresh king coconuts.",
          afternoon: "Enjoy a gentle Sigiriya area & village tour — glide across a lotus-filled lake by traditional wooden catamaran and savour an authentic wood-fired rice and curry lunch in a village clay home.",
          evening: "Unwind poolside surrounded by jungle birdsong and enjoy a starlit Sri Lankan & international dinner."
        },
        {
          title: "Sigiriya Lion Rock Fortress & Wild Elephant Safari",
          morning: "Ascend King Kashyapa's 5th-century UNESCO Sky Fortress past the luminous Sigiriya frescoes, the polished Mirror Wall, and the colossal Lion's Paws to the summit palace ruins.",
          afternoon: "Take a private 4x4 jeep safari into Minneriya or Kaudulla National Park, where dozens of wild Asian elephants gather along the ancient reservoir shores.",
          evening: "Return to your hotel for a relaxing Ayurvedic foot massage or sunset drinks."
        },
        {
          title: "Dambulla Golden Caves & Polonnaruwa Cycling",
          morning: "Explore the sacred 1st-century BC Dambulla Cave Temple complex, adorned with 150+ Buddha statues and intricate ceiling murals.",
          afternoon: "Optional leisurely cycle through the medieval ruins of Polonnaruwa or a tranquil nature walk around Kandalama Lake.",
          evening: "Savour a candlelit dinner and prepare for the scenic drive toward the hill country."
        }
      ]
    },
    kandy: {
      subtitle: "Last Royal Capital & Sacred Temple of the Tooth",
      tip: "Attend the 6:30 PM evening Thevava drumming ceremony at Sri Dalada Maligawa when oil lamps illuminate the golden courtyard.",
      days: [
        {
          title: "Spice Gardens & Kandy Royal City Tour",
          morning: "En route into the central hills, visit a lush Matale spice garden to discover true Ceylon cinnamon, cardamom, vanilla, and nutmeg.",
          afternoon: "Embark on a guided Kandy city tour around tranquil Kandy Lake, visiting the Gem Museum, Kandyan woodcarving & batik studios, and the panoramic Upper Lake Drive viewpoint.",
          evening: "Experience a vibrant Kandyan cultural dance and fire-walking performance, followed by an evening visit to the UNESCO Temple of the Sacred Tooth Relic."
        },
        {
          title: "Peradeniya Royal Botanical Gardens & Tea Heritage",
          morning: "Stroll beneath towering royal palm avenues, giant Javanese fig trees, and exotic orchid houses at Peradeniya Royal Botanical Gardens.",
          afternoon: "Visit the Ceylon Tea Museum at Hantana or explore the lively Kandy municipal spice & fresh fruit market with your guide.",
          evening: "Dine overlooking the misty hills of Kandy before retiring to your suite."
        },
        {
          title: "Knuckles Mountain Foothills & Temple Walk",
          morning: "Enjoy a serene morning walk through Udawattakele Forest Reserve, once the royal sanctuary of Kandyan kings.",
          afternoon: "Explore the historic wooden carvings of Embekke Devalaya and stone architecture of Lankatilaka Vihara.",
          evening: "Relax at your hotel terrace as cool highland mist settles over the valley."
        }
      ]
    },
    "nuwara-eliya": {
      subtitle: "Little England · Misty Ceylon Tea Estates",
      tip: "Pack a light jacket for cool evening mountain air (14°C–20°C) and ask your guide to reserve window seats on the scenic hill-country train.",
      days: [
        {
          title: "Cascading Waterfalls, Tea Factory & Hill-Town Tour",
          morning: "Wind upward through emerald tea-carpeted mountains past Ramboda Falls, stopping for photographs where misty cascades tumble beside the road.",
          afternoon: "Tour a historic working Ceylon tea factory to learn how hand-plucked buds become world-famous Orange Pekoe, followed by a Nuwara Eliya city tour around Gregory Lake, Victoria Park, and colonial-era red-brick post office.",
          evening: "Sip freshly brewed high-grown tea beside a cosy fireplace or lakeside promenade."
        },
        {
          title: "Iconic Highland Train Journey or Horton Plains",
          morning: "Choose an early-morning guided walk in Horton Plains National Park to World's End escarpment, or board the world-famous blue hill-country train through cloud forests and viaducts.",
          afternoon: "Stroll through terraced strawberry farms, Ambewela's highland pastures, or play a relaxed round at the historic 1889 Nuwara Eliya Golf Club.",
          evening: "Enjoy warm highland hospitality and fresh mountain produce for dinner."
        },
        {
          title: "Hakgala Botanical Gardens & Estate High Tea",
          morning: "Visit Hakgala Botanical Gardens nestled beneath Hakgala Rock, famed for cool-climate roses, ferns, and highland birds.",
          afternoon: "Indulge in a classic afternoon high tea with freshly baked scones and single-estate Ceylon Pekoe on a planter's veranda.",
          evening: "Stargaze in crisp mountain air before your next scenic leg."
        }
      ]
    },
    ella: {
      subtitle: "Nine Arch Bridge & Dramatic Mountain Gaps",
      tip: "Walk down to Nine Arch Bridge around 6:30 AM or 3:15 PM to see the iconic blue train curve across the jungle stone viaduct.",
      days: [
        {
          title: "Nine Arch Bridge & Ella Village Discovery",
          morning: "Arrive in misty Ella and take a scenic walk through swaying bamboo groves and tea bushes to the 1921 stone Nine Arch Bridge.",
          afternoon: "Enjoy a laid-back Ella city & hillside tour — visit Ravana Falls, browse bohemian highland cafés, and soak in panoramic views across the Ella Gap.",
          evening: "Dine overlooking illuminated mountain ridges under cool highland skies."
        },
        {
          title: "Little Adam's Peak Sunrise & Tea Tasting",
          morning: "Take an easy, rewarding sunrise hike up Little Adam's Peak through fragrant tea rows for 360-degree valley vistas.",
          afternoon: "Join an interactive Sri Lankan cooking class or visit Halpewatte Tea Factory for a private single-origin tea tasting.",
          evening: "Unwind with a soothing herbal bath or mountain-view dinner."
        },
        {
          title: "Ella Rock Trail & Diyaluma Waterfalls",
          morning: "Guided trek to Ella Rock summit or an excursion to Diyaluma Falls — Sri Lanka's second-highest waterfall with natural infinity rock pools.",
          afternoon: "Relax at your resort spa or enjoy slow-paced highland photography.",
          evening: "Final evening in the misty Uva hills."
        }
      ]
    },
    yala: {
      subtitle: "Wild Leopards, Elephants & Untamed Dunes",
      tip: "Morning safaris depart at 5:30 AM when leopards are most active along sandy tracks; ask your lodge to pack a picnic breakfast.",
      days: [
        {
          title: "Arrival on the Wild Southeast & Dusk Safari",
          morning: "Descend from the lush hills toward Sri Lanka's dramatic dry-zone wilderness, passing ancient lakes and sculpted granite boulders.",
          afternoon: "Settle into your safari lodge and enjoy a local Tissamaharama lakeshore tour before heading out with a senior tracker for a golden-hour 4x4 jeep safari into Yala National Park.",
          evening: "Swap wildlife stories over a lantern-lit bush barbecue dinner."
        },
        {
          title: "Dawn Leopard Tracking & Coastal Wilderness",
          morning: "Enter Yala at first light by private 4x4 jeep to spot the elusive Sri Lankan leopard, sloth bears, tusker elephants, spotted deer, and painted storks.",
          afternoon: "Relax beside the pool overlooking untouched Indian Ocean dunes, or take an optional afternoon drive into quieter Block 5 / Bundala bird sanctuary.",
          evening: "Fall asleep to the distant roar of ocean surf and nocturnal jungle calls."
        },
        {
          title: "Kataragama Heritage & Lagoon Exploration",
          morning: "Experience a peaceful sunrise birding walk beside brackish coastal lagoons.",
          afternoon: "Visit the sacred multi-faith pilgrimage town of Kataragama or enjoy wellness time at your lodge.",
          evening: "Final wilderness dinner beneath clear southern constellations."
        }
      ]
    },
    mirissa: {
      subtitle: "Blue Whales, Coconut Palms & Turquoise Bays",
      tip: "Between November and April, Mirissa is one of the finest places on Earth to spot Blue Whales and spinner dolphins just offshore.",
      days: [
        {
          title: "Southern Riviera Arrival & Coconut Tree Hill Sunset",
          morning: "Cruise along Sri Lanka's palm-lined southern coastline, stopping to admire traditional stilt fishermen perched above the surf at Koggala or Weligama.",
          afternoon: "Take a Mirissa coastal tour — swim at tranquil Secret Beach lagoon and snorkel alongside gentle green sea turtles near Polhena reef.",
          evening: "Watch a fiery Indian Ocean sunset from iconic Coconut Tree Hill, followed by fresh grilled seafood right on the sand."
        },
        {
          title: "Blue Whale Expedition & Barefoot Beach Bliss",
          morning: "Set sail at dawn aboard a licensed whale-watching cruiser to spot majestic Blue Whales, Bryde's whales, and pods of playful spinner dolphins.",
          afternoon: "Try beginner surfing lessons in Weligama Bay or lounge beneath swaying palms with tropical fruit smoothies.",
          evening: "Enjoy candlelit beachfront dining with the sound of warm southern waves."
        },
        {
          title: "Coastal Cycling & Lagoon Kayaking",
          morning: "Paddle a quiet morning kayak through hidden southern mangroves or cycle past emerald paddy fields.",
          afternoon: "Indulge in a beachfront massage and unhurried ocean swimming.",
          evening: "Toast your coastal stay with sunset cocktails overlooking Mirissa Bay."
        }
      ]
    },
    galle: {
      subtitle: "UNESCO 17th-Century Dutch Fort & Ramparts",
      tip: "Stroll Pedlar Street and the Lighthouse Bastion at 7:00 AM or 5:30 PM when golden sunlight warms the coral-stone colonial walls.",
      days: [
        {
          title: "Galle Dutch Fort Walking Tour & Rampart Sunset",
          morning: "Arrive on the historic southwest coast and settle into your heritage villa or oceanfront resort.",
          afternoon: "Enjoy a guided Galle city & UNESCO Fort tour — wander cobblestone alleys, the iconic white Galle Lighthouse, Dutch Reformed Church, Flag Rock, and boutique Ceylon sapphire & spice ateliers.",
          evening: "Join locals on the seaside ramparts for sunset, followed by fine Sri Lankan coastal dining inside a restored colonial courtyard."
        },
        {
          title: "Cinnamon Estates, Tea Trails & Southern Beaches",
          morning: "Take a short countryside excursion to Handunugoda White Tea Estate and a traditional cinnamon-peeling plantation.",
          afternoon: "Relax along Unawatuna's golden crescent bay or browse art galleries and antique shops along Church Street.",
          evening: "Savour fresh lagoon crab or artisanal gelato inside the lantern-lit Fort."
        },
        {
          title: "Koggala Lake Boat Ride & Thalpe Reef",
          morning: "Glide across Koggala Lake to cinnamon-growing islands and a centuries-old Buddhist hermitage.",
          afternoon: "Dip into Thalpe's natural coral rock pools at low tide.",
          evening: "Final seaside evening in historic Galle."
        }
      ]
    },
    bentota: {
      subtitle: "Golden Beaches, River Safaris & Sea Turtles",
      tip: "Ask your guide for a morning Madu River boat safari when kingfishers and water monitors are active along the quiet mangrove tunnels.",
      days: [
        {
          title: "Turtle Conservation & Madu River Mangrove Safari",
          morning: "Drive north along the palm-fringed coast to Kosgoda Sea Turtle Conservation Project, learning how five endangered turtle species are protected.",
          afternoon: "Embark on a private boat safari through the lush mangrove tunnels of the Madu River, visiting a cinnamon island and tranquil Bentota river-meets-ocean beach.",
          evening: "Unwind with sunset views over the Indian Ocean and a sumptuous resort dinner."
        },
        {
          title: "Bentota Beach Relaxation & Geoffrey Bawa's Lunuganga",
          morning: "Tour Brief Garden or Lunuganga Estate, the enchanting tropical modernist country home of renowned Sri Lankan architect Geoffrey Bawa.",
          afternoon: "Enjoy water sports on the calm Bentota lagoon (jet skiing, wakeboarding, paddleboarding) or unwind with a restorative Ayurvedic spa ritual.",
          evening: "Leisurely beachfront dining under swaying palms."
        },
        {
          title: "Slow Coastal Wellness Day",
          morning: "Wake to ocean breezes with sunrise yoga or a barefoot beach walk.",
          afternoon: "Spend the day enjoying your resort pool, fresh tropical fruit, and seaside serenity.",
          evening: "Farewell coastal dinner before heading to the vibrant capital."
        }
      ]
    },
    colombo: {
      subtitle: "Vibrant Capital · Colonial Heritage & Dining",
      tip: "Visit Pettah and Gangaramaya in the late afternoon, then arrive at Galle Face Green by 5:45 PM for ocean sunset and crispy isso wade (prawn fritters).",
      days: [
        {
          title: "Colombo Heritage City Tour & Galle Face Sunset",
          morning: "Travel north via the Southern Expressway into Colombo, Sri Lanka's cosmopolitan oceanfront capital.",
          afternoon: "Enjoy a curated Colombo city tour covering the serene Gangaramaya Temple & Seema Malaka lake pavilion, Independence Square, colourful Pettah bazaars, Old Dutch Hospital precinct, and luxury Ceylon tea & handloom boutiques.",
          evening: "Stroll along the historic Galle Face Green promenade at sunset before a celebratory Sri Lankan tasting dinner."
        },
        {
          title: "National Museum, Art Galleries & Rooftop Views",
          morning: "Explore the National Museum of Colombo and Geoffrey Bawa's iconic Number 11 residence.",
          afternoon: "Shop for last-minute single-estate teas, spices, and artisanal souvenirs at Barefoot or Laksala.",
          evening: "Dine overlooking the illuminated Lotus Tower and Colombo harbour."
        }
      ]
    },
    "arugam-bay": {
      subtitle: "East Coast Surf Capital & Lagoon Safaris",
      tip: "May to September brings world-class right-hand point breaks at Main Point and calm morning boat safaris across Pottuvil Lagoon.",
      days: [
        {
          title: "Arrival on the Wild East Coast & Surf Point Sunset",
          morning: "Journey eastward across scenic rural reservoirs and emerald paddy plains toward laid-back Arugam Bay.",
          afternoon: "Enjoy an Arugam Bay coastal tour — explore Main Point, Baby Point, and the palm-lined Pottuvil headland, with an optional beginner surf lesson or hammock relaxation.",
          evening: "Savour freshly grilled east-coast seafood right on the sand under warm beach lanterns."
        },
        {
          title: "Pottuvil Mangrove Lagoon & Kumana Wildlife",
          morning: "Glide through tranquil Pottuvil Lagoon at dawn by wooden canoe to spot wild elephants, crocodiles, and kingfishers.",
          afternoon: "Choose an afternoon 4x4 safari in Kumana National Park or sunset yoga overlooking the rolling Indian Ocean surf.",
          evening: "Dine along vibrant Arugam Bay's bohemian beach cafés."
        },
        {
          title: "Whiskey Point Sunrise & Kudumbigala Rock",
          morning: "Catch golden sunrise swells at Whiskey Point or climb ancient Kudumbigala Monastery rock for panoramic east-coast views.",
          afternoon: "Unhurried beach leisure and coastal photography.",
          evening: "Final sunset dinner beside the surf."
        }
      ]
    },
    anuradhapura: {
      subtitle: "UNESCO Sacred Capital · Ancient Stupas & Monasteries",
      tip: "Wear modest white or light clothing covering shoulders and knees when entering Sri Maha Bodhi and Ruwanwelisaya, and carry socks for warm stone courtyards.",
      days: [
        {
          title: "Sacred City Tour · Ruwanwelisaya & Jaya Sri Maha Bodhi",
          morning: "Arrive in Sri Lanka's 4th-century BC first royal capital, cradled by vast man-made lakes and ancient monastic gardens.",
          afternoon: "Take a guided Anuradhapura city & UNESCO heritage tour — pay homage beneath the sacred Jaya Sri Maha Bodhi tree, marvel at the gleaming white Ruwanwelisaya Stupa, Jetavanaramaya, and the Twin Baths (Kuttam Pokuna).",
          evening: "Witness serene evening oil-lamp offerings by saffron-robed monks at sunset."
        },
        {
          title: "Mihintale Sacred Peak & Wilpattu Leopard Wilderness",
          morning: "Climb the stone stairway of Mihintale, the cradle of Buddhism in Sri Lanka, for sweeping northern plain views.",
          afternoon: "Optional afternoon 4x4 jeep safari into Wilpattu National Park — famed for quiet forest lakes, leopards, and sloth bears — or cycle past Abhayagiri Monastery.",
          evening: "Unwind in tranquil resort gardens overlooking lotus-covered tanks."
        },
        {
          title: "Ritigala Forest Monastery & Lake Sunset",
          morning: "Explore the mysterious jungle-draped stone pathways of Ritigala Strict Natural Reserve.",
          afternoon: "Relax beside Tissa Wewa reservoir before a peaceful evening dinner.",
          evening: "Prepare for your onward island journey."
        }
      ]
    },
    trincomalee: {
      subtitle: "Turquoise East Bays, Pigeon Island & Koneswaram",
      tip: "May through October is peak sunshine on the northeast coast — ideal for snorkelling with reef sharks at Pigeon Island and spotting Blue Whales offshore.",
      days: [
        {
          title: "Koneswaram Cliff Temple & Trincomalee Bay Tour",
          morning: "Drive northeast through quiet forest reserves to Trincomalee's dramatic deep-water natural harbour.",
          afternoon: "Enjoy a Trincomalee city & coastal tour — visit historic Fort Frederick where spotted deer roam freely, ascend Swami Rock to colourful Koneswaram Kovil perched above the ocean, and dip into warm Nilaveli or Uppuveli waves.",
          evening: "Relax with a seaside dinner on powdery white east-coast sand."
        },
        {
          title: "Pigeon Island Coral Snorkelling & Dolphin Cruise",
          morning: "Take a morning boat across calm turquoise waters to Pigeon Island Marine National Park to snorkel over vibrant coral reefs alongside sea turtles and gentle reef sharks.",
          afternoon: "Soak in the therapeutic Kanniya Hot Water Springs or unwind beneath shady coconut palms at Nilaveli Beach.",
          evening: "Enjoy freshly caught grilled barracuda and tropical mango desserts by the shore."
        },
        {
          title: "Morning Whale Watching & Marble Beach",
          morning: "Seasonal dawn boat trip in search of Blue Whales and spinner dolphins off Trincomalee canyon.",
          afternoon: "Swim in the crystal-clear cove at Marble Beach.",
          evening: "Final tranquil evening on Sri Lanka's northeast coast."
        }
      ]
    },
    jaffna: {
      subtitle: "Northern Peninsula · Tamil Heritage, Forts & Island Causeways",
      tip: "Don't miss authentic Jaffna crab curry, palmyra palm treats, and Nallur Kandaswamy Kovil's golden morning puja.",
      days: [
        {
          title: "Nallur Kovil, Jaffna Fort & Northern City Tour",
          morning: "Journey across the scenic Elephant Pass causeway onto the unique palmyra-lined Jaffna Peninsula.",
          afternoon: "Embark on a guided Jaffna city tour — admire the gleaming golden gopuram of Nallur Kandaswamy Kovil, explore the 17th-century star-shaped Dutch Jaffna Fort, visit the iconic Jaffna Public Library, and taste famous Rio Ice Cream.",
          evening: "Savour authentic northern Tamil cuisine including spiced Jaffna lagoon crab curry and crispy dosai."
        },
        {
          title: "Nainativu Island, Keerimalai Springs & Casuarina Beach",
          morning: "Cross tranquil northern waters by ferry to sacred Nagadeepa Purana Viharaya & Nagapooshani Amman Kovil on Nainativu Island.",
          afternoon: "Visit the historic Keerimalai natural freshwater springs beside the sea, Point Pedro's northernmost lighthouse, and swim in the shallow warm waters of Casuarina Beach on Karainagar Island.",
          evening: "Enjoy a serene evening beneath swaying palmyra palms."
        },
        {
          title: "Delft Island Wild Ponies & Kadurugoda Stupas",
          morning: "Optional boat excursion to remote Delft Island to see coral-stone walls, baobab trees, and wild ponies.",
          afternoon: "Visit the intriguing miniature stupas of Kadurugoda and shop for handwoven palmyra crafts.",
          evening: "Farewell northern dinner before heading south."
        }
      ]
    }
  }
};
