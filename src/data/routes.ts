export interface TravelRoute {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  image: string;
  countries: string[];
  difficulty: "Easy" | "Moderate" | "Challenging";
  bestSeason: string;
  budget: string;
  highlights: string[];
  itinerary: { day: string; title: string; description: string }[];
  tips: string[];
}

export const travelRoutes: TravelRoute[] = [
  {
    id: "southern-europe",
    title: "Southern Europe Road Trip",
    subtitle: "Sun, sea, and Mediterranean culture",
    description:
      "Drive from Barcelona through the French Riviera to the Amalfi Coast. Three weeks of coastal roads, hilltop towns, and regional tables spanning three Mediterranean countries.",
    duration: "21 days",
    image: "/images/hero-greece.jpg",
    countries: ["Spain", "France", "Italy"],
    difficulty: "Easy",
    bestSeason: "May – October",
    budget: "€2,500 – €4,000 per person",
    highlights: [
      "Drive the stunning French Riviera coastal road",
      "Visit Gaudí's masterpieces in Barcelona",
      "Explore the medieval hilltop villages of Provence",
      "Swim in hidden coves along the Amalfi Coast",
      "Taste wine in Tuscany's rolling vineyards",
      "Wander the ancient streets of Rome",
    ],
    itinerary: [
      {
        day: "Day 1–3",
        title: "Barcelona, Spain",
        description:
          "Start your journey in Barcelona. Explore Gaudí's Sagrada Família, stroll down La Rambla, and enjoy tapas in the Gothic Quarter. Don't miss sunset from Park Güell overlooking the Mediterranean.",
      },
      {
        day: "Day 4–5",
        title: "Costa Brava to Montpellier",
        description:
          "Drive north along the Costa Brava, stopping at coastal towns like Tossa de Mar and Cadaqués. Cross into France and spend a quiet evening in Montpellier.",
      },
      {
        day: "Day 6–8",
        title: "Provence & The French Riviera",
        description:
          "Explore the lavender plateaus of Provence in early summer, visit the hilltop village of Gordes, and continue to Nice to walk the Promenade des Anglais and old town markets.",
      },
      {
        day: "Day 9–10",
        title: "Monaco & Italian Riviera",
        description:
          "Pass through Monaco and follow the Ligurian coastline into Italy, pausing in the cliffside villages of Cinque Terre along the rail and coastal trails.",
      },
      {
        day: "Day 11–13",
        title: "Tuscany, Italy",
        description:
          "Drive through the Tuscan countryside, visiting Florence's museums, Siena's medieval piazza, and the hilltop town of San Gimignano with stops in the Chianti hills.",
      },
      {
        day: "Day 14–16",
        title: "Rome",
        description:
          "Spend three days exploring the Eternal City: the Colosseum at opening hour, Vatican City, Trastevere's cobbled alleys, and neighborhood trattorias.",
      },
      {
        day: "Day 17–19",
        title: "Amalfi Coast",
        description:
          "Continue south to the Amalfi Coast. Visit Positano's steep stairways, swim in sheltered coves, and take an early ferry out to Capri.",
      },
      {
        day: "Day 20–21",
        title: "Naples & Departure",
        description:
          "Finish in Naples — visit the archaeological museum, walk the historic center for wood-fired pizza, and explore Pompeii before departure.",
      },
    ],
    tips: [
      "Rent a compact car — narrow Mediterranean town streets and parking garages reward smaller footprints",
      "Reserve coastal stays well ahead during July and August peak weeks",
      "Keep an electronic toll pass handy on Italian autostradas to skip cash queues",
      "Look a block or two behind main waterfront promenades for quieter local kitchens",
      "Learn a handful of greetings in Spanish, French, and Italian — it changes every interaction",
    ],
  },
  {
    id: "southeast-asia",
    title: "Southeast Asia Explorer",
    subtitle: "Temples, street food, and tropical coast",
    description:
      "Travel overland and by regional rail through Thailand, Vietnam, and Cambodia. Thirty days of night markets, limestone bays, and ancient temple complexes.",
    duration: "30 days",
    image: "/images/asia-temple.jpg",
    countries: ["Thailand", "Vietnam", "Cambodia"],
    difficulty: "Moderate",
    bestSeason: "November – March",
    budget: "€1,200 – €2,000 per person",
    highlights: [
      "Explore Bangkok's canal neighborhoods and night street markets",
      "Cruise through Ha Long Bay's limestone pillars",
      "Watch sunrise over the temples of Angkor Wat",
      "Cross Vietnam's mountain passes between Hue and Hoi An",
      "Relax on Thailand's quieter southern islands",
      "Walk Hoi An's lantern-lit riverside streets",
    ],
    itinerary: [
      {
        day: "Day 1–4",
        title: "Bangkok, Thailand",
        description:
          "Arrive in Bangkok and ease into the rhythm. Visit the Grand Palace early, follow Chinatown's evening food stalls, and ride longtail boats through the Thonburi canals.",
      },
      {
        day: "Day 5–7",
        title: "Chiang Mai, Thailand",
        description:
          "Head north to Chiang Mai. Walk the Old City's brick temples, browse the Sunday walking market, take a Thai cooking class, and visit an ethical elephant sanctuary.",
      },
      {
        day: "Day 8–10",
        title: "Thai Islands",
        description:
          "Fly south to the Andaman or Gulf islands. Choose laid-back Koh Lanta or diving-focused Koh Tao for snorkeling, kayaking, and quiet sunset coves.",
      },
      {
        day: "Day 11–14",
        title: "Hanoi & Ha Long Bay, Vietnam",
        description:
          "Fly to Hanoi. Explore the Old Quarter over morning phở and egg coffee, then board a two-night boat into Ha Long or Bai Tu Long Bay.",
      },
      {
        day: "Day 15–17",
        title: "Hue & Hoi An, Vietnam",
        description:
          "Take the coastal train south to Hue's Imperial Citadel, cross the Hai Van Pass, and spend slow afternoons cycling between Hoi An's tailors and riverside cafés.",
      },
      {
        day: "Day 18–20",
        title: "Ho Chi Minh City, Vietnam",
        description:
          "Continue south to Ho Chi Minh City. Visit the War Remnants Museum, explore historic market halls, and trace Saigon's alley food culture.",
      },
      {
        day: "Day 21–23",
        title: "Phnom Penh, Cambodia",
        description:
          "Cross into Cambodia to Phnom Penh. Take time at Tuol Sleng and Choeung Ek to understand modern Cambodian history, then walk the Mekong riverfront at dusk.",
      },
      {
        day: "Day 24–27",
        title: "Siem Reap & Angkor Wat, Cambodia",
        description:
          "Travel north to Siem Reap for three unhurried days among Angkor Wat, Bayon's carved faces, and the tree-rooted stone galleries of Ta Prohm.",
      },
      {
        day: "Day 28–30",
        title: "Koh Rong & Departure",
        description:
          "Finish on the southern coast at Koh Rong Sanloem — quiet sandy bays, clear shallows, and unhurried evenings before heading home.",
      },
    ],
    tips: [
      "Carry small local banknotes for street food stalls, ferries, and tuk-tuks",
      "Agree on tuk-tuk fares before departing or use metered ride-hailing apps in cities",
      "Pack lightweight breathable layers and insect repellent for dusk hours",
      "Save offline regional maps before leaving major hubs",
      "Cover shoulders and knees when entering active temples and royal grounds",
      "Follow busy local stalls with steady turnover for the freshest street dishes",
    ],
  },
  {
    id: "coastal-camping",
    title: "Coastal Camping Adventure",
    subtitle: "Slow miles along the Atlantic shoreline",
    description:
      "Follow the European Atlantic edge from Portugal's surf breaks to Norway's western fjords. Forty-five days shaped by tides, ferries, and mountain passes.",
    duration: "45 days",
    image: "/images/hero-camping.jpg",
    countries: ["Portugal", "Spain", "France", "Netherlands", "Denmark", "Norway"],
    difficulty: "Challenging",
    bestSeason: "June – September",
    budget: "€3,000 – €5,500 per person",
    highlights: [
      "Surf the Atlantic swells along Portugal's Silver and Vicentine Coasts",
      "Camp beside pine forests and wild beaches along western France",
      "Cycle the Netherlands' coastal dunes and polder villages",
      "Cross Norway's Atlantic Ocean Road bridges",
      "Experience long northern summer twilight in the fjords",
      "Use Denmark's coastal shelters and designated camp spots",
    ],
    itinerary: [
      {
        day: "Day 1–7",
        title: "Portugal's Atlantic Coast",
        description:
          "Begin near Lisbon and follow the Vicentine Coast and Silver Coast north — dramatic cliffs, surf breaks at Ericeira and Peniche, and small harbor towns.",
      },
      {
        day: "Day 8–12",
        title: "Northern Spain",
        description:
          "Trace green Galicia and rugged Asturias past misty coves and into the limestone peaks of Picos de Europa.",
      },
      {
        day: "Day 13–18",
        title: "Atlantic France",
        description:
          "Cross the Basque border near Biarritz, follow the pine forests of Les Landes north, and spend slow days along Brittany's granite headlands.",
      },
      {
        day: "Day 19–22",
        title: "Normandy & Flanders",
        description:
          "Visit Mont-Saint-Michel and Normandy's chalk cliffs before pausing in canal-crossed Belgian towns.",
      },
      {
        day: "Day 23–27",
        title: "Netherlands & North Sea Coast",
        description:
          "Trade four wheels for bicycles around Amsterdam, Utrecht's Green Heart, and the windswept Frisian Islands.",
      },
      {
        day: "Day 28–32",
        title: "Jutland & Skagen, Denmark",
        description:
          "Drive Denmark's sandy west coast north to Rubjerg Knude lighthouse and Skagen, where North Sea and Baltic currents meet.",
      },
      {
        day: "Day 33–38",
        title: "Southern Norway",
        description:
          "Take the ferry north to Norway, hiking above Lysefjord to Preikestolen and curving past orchards along Hardangerfjord.",
      },
      {
        day: "Day 39–42",
        title: "Western Fjords",
        description:
          "Continue past Bergen through Geirangerfjord, the hairpin switchbacks of Trollstigen, and the bridges of the Atlantic Road.",
      },
      {
        day: "Day 43–45",
        title: "Lofoten & Return",
        description:
          "If summer weather holds, push into the Lofoten archipelago — sheer granite spires above white sand coves — before flying out from Bodø.",
      },
    ],
    tips: [
      "Reserve campervans and coastal ferries early for July and August departures",
      "Check local municipal wild-camping rules in each country before pitching overnight",
      "Stock up on pantry staples before entering high-cost Nordic regions",
      "Pack auxiliary power and rain shells even in midsummer",
      "Build weather buffer days into your northern fjord leg",
    ],
  },
  {
    id: "east-africa-safari",
    title: "East Africa Safari Circuit",
    subtitle: "Savanna plains, crater highlands, and coast",
    description:
      "Follow wildlife corridors across Kenya and Tanzania before slowing down on Zanzibar's coral coast — eighteen days balancing dawn drives and Indian Ocean calm.",
    duration: "18 days",
    image: "/images/africa-lion.jpg",
    countries: ["Kenya", "Tanzania"],
    difficulty: "Moderate",
    bestSeason: "July – October",
    budget: "€4,500 – €8,000 per person",
    highlights: [
      "Track seasonal wildlife movements in the Masai Mara",
      "Watch dawn break across the Serengeti plains",
      "Learn about Maasai pastoral traditions and conservation partnerships",
      "Descend into the Ngorongoro volcanic caldera",
      "Slow down in Stone Town and Zanzibar's north coast",
      "Spot flocks of flamingos along the Great Rift Valley lakes",
    ],
    itinerary: [
      {
        day: "Day 1–2",
        title: "Nairobi, Kenya",
        description:
          "Arrive in Nairobi, visit the Sheldrick Wildlife Trust conservation nursery, and settle in before heading west into the Rift Valley.",
      },
      {
        day: "Day 3–4",
        title: "Lake Nakuru & Lake Naivasha",
        description:
          "Spend two days along the Rift Valley lakes watching hippos, pelicans, and black and white rhinos in lakeside acacia woodland.",
      },
      {
        day: "Day 5–8",
        title: "Masai Mara, Kenya",
        description:
          "Four unhurried days of morning and late-afternoon drives across open grasslands, timed with river crossings between July and October.",
      },
      {
        day: "Day 9–10",
        title: "Serengeti, Tanzania",
        description:
          "Cross south into Tanzania's Serengeti, following vast open savannas dotted with kopjes and flat-topped acacias.",
      },
      {
        day: "Day 11–12",
        title: "Ngorongoro Crater",
        description:
          "Descend 600 meters onto the caldera floor for concentrated wildlife viewing framed by forested crater walls.",
      },
      {
        day: "Day 13–14",
        title: "Tarangire & Lake Manyara",
        description:
          "Walk among ancient baobabs and large elephant herds in Tarangire before reaching Manyara's groundwater forest.",
      },
      {
        day: "Day 15–18",
        title: "Zanzibar",
        description:
          "Fly east to Zanzibar. Wander Stone Town's carved wooden doors and spice alleys, then rest along clear coastal reefs.",
      },
    ],
    tips: [
      "Reserve conservation camps 6–12 months ahead during dry migration months",
      "Pack lightweight binoculars (8×42) for each traveler",
      "Wear muted earth tones on game drives and bring warm fleece for crisp 6 AM starts",
      "Respect park distances and remain quiet during predator sightings",
      "Consult a travel clinic on vaccinations and malaria prevention well before departure",
    ],
  },
  {
    id: "south-america-highlights",
    title: "South America Highlights",
    subtitle: "Glaciers, high Andes, and salt flats",
    description:
      "A 28-day overland and regional flight arc from Buenos Aires and Patagonian granite peaks north through Cusco, Machu Picchu, and Bolivia's high Altiplano.",
    duration: "28 days",
    image: "/images/hero-desert.jpg",
    countries: ["Argentina", "Chile", "Peru", "Bolivia"],
    difficulty: "Challenging",
    bestSeason: "October – April",
    budget: "€3,000 – €5,000 per person",
    highlights: [
      "Watch Perito Moreno Glacier calve in southern Patagonia",
      "Walk mountain passes along the Inca Trail toward Machu Picchu",
      "Cross the mirror plains of Salar de Uyuni at sunrise",
      "Explore Buenos Aires' historic cafés and San Telmo markets",
      "Stand beside the roaring cascades of Iguazú Falls",
      "Acclimatize slowly through Peru's Sacred Valley",
    ],
    itinerary: [
      {
        day: "Day 1–4",
        title: "Buenos Aires, Argentina",
        description:
          "Begin in Buenos Aires exploring San Telmo's Sunday antiques market, Recoleta bookshops, and late neighborhood dinners.",
      },
      {
        day: "Day 5–8",
        title: "Southern Patagonia",
        description:
          "Fly south to El Calafate and El Chaltén to walk viewpoints below Fitz Roy and witness Perito Moreno's shifting ice wall.",
      },
      {
        day: "Day 9–10",
        title: "Torres del Paine, Chile",
        description:
          "Cross the border into Chile for granite towers, turquoise glacial lakes, and windswept steppe trails.",
      },
      {
        day: "Day 11–13",
        title: "Iguazú Falls",
        description:
          "Fly north to experience both the close-up Argentine walkways and wide Brazilian panoramas of Iguazú's subtropical cascades.",
      },
      {
        day: "Day 14–17",
        title: "Cusco & Sacred Valley, Peru",
        description:
          "Arrive in Cusco and drop gently into the Sacred Valley (Pisac, Ollantaytambo) to acclimatize gradually to Andean altitude.",
      },
      {
        day: "Day 18–21",
        title: "Machu Picchu",
        description:
          "Follow high stone stairways through cloud forest to enter Machu Picchu through the Sun Gate at first light.",
      },
      {
        day: "Day 22–24",
        title: "Lake Titicaca & Uyuni, Bolivia",
        description:
          "Cross the high plateau past Lake Titicaca to Salar de Uyuni — endless salt polygons and crisp starfields at 3,600 meters.",
      },
      {
        day: "Day 25–28",
        title: "La Paz & Departure",
        description:
          "End in La Paz, riding the urban cable cars above terracotta hillsides and browsing traditional artisan markets before flying home.",
      },
    ],
    tips: [
      "Secure Inca Trail or Machu Picchu circuit permits several months ahead",
      "Plan at least two low-exertion acclimatization days before hiking above 3,000 meters",
      "Keep crisp cash on hand for rural Bolivian Altiplano towns where ATMs are scarce",
      "Layer windproof shells and merino base layers for fast Patagonian weather shifts",
      "Basic Spanish phrases unlock rural transport schedules and local markets",
    ],
  },
];

export function getRouteById(id: string) {
  return travelRoutes.find((r) => r.id === id);
}

export function getRoutesForCountry(countryName: string): TravelRoute[] {
  const needle = countryName.trim().toLowerCase();
  return travelRoutes.filter((route) =>
    route.countries.some((country) => country.toLowerCase() === needle)
  );
}
