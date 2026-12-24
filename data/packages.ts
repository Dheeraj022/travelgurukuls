import type { TravelPackage } from "@/types";

/**
 * Sample holiday package concepts populated from static data.
 *
 * IMPORTANT: No unverified prices are published here. `startingPrice` is left
 * undefined so the UI honestly displays "Custom Quote" / "Price on Request"
 * until verified rates are confirmed by Travel Gurukuls.
 */
export const travelPackages: TravelPackage[] = [
  {
    slug: "maldives-luxury-escape",
    title: "Maldives Luxury Escape",
    destinationSlug: "maldives",
    destinationName: "Maldives",
    region: "south-asia",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    holidayTypes: ["honeymoon", "luxury"],
    shortDescription:
      "Four unhurried nights split between a beachfront sanctuary and an overwater villa with resort transfers and curated dining.",
    introduction:
      "Designed for couples and luxury travellers yearning for complete serenity, this Maldives escape balances sunlit lagoon mornings with effortless resort hospitality. Every element—from your resort island and room category to meal plans and speedboat or seaplane transfers—is customized around your travel dates.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Maldives overwater villas above crystal-clear turquoise water",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80",
        alt: "Overwater bungalow boardwalk in the Maldives",
      },
      {
        src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80",
        alt: "Oceanfront infinity pool at tropical island resort",
      },
      {
        src: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1400&q=80",
        alt: "White sandbar and coral reef lagoon",
      },
    ],
    featured: true,
    priceNote: "Custom quote shared after confirming travel dates & resort category",
    highlights: [
      "Split stay option: Beach Villa + Overwater Villa",
      "Return airport speedboat or seaplane transfer coordination",
      "Flexible Half Board, Full Board, or All-Inclusive meal options",
      "Complimentary guidance on honeymoon perks offered by resorts",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Malé & Resort Transfer",
        summary:
          "Meet your resort representative at Velana International Airport and transfer by speedboat or seaplane across the coral atolls.",
        highlights: ["Welcome refreshments", "Sunset walk on the jetty"],
      },
      {
        day: 2,
        title: "Lagoon Leisure & Reef Exploration",
        summary:
          "Wake beside turquoise waters, enjoy snorkelling or non-motorized water sports, and unwind at the infinity pool.",
        highlights: ["House-reef snorkelling", "Beachfront dinner"],
      },
      {
        day: 3,
        title: "Transition to Overwater Villa",
        summary:
          "Move to your overwater sanctuary (if opting for a split stay) with direct lagoon access and sunset deck views.",
        highlights: ["Optional sunset dhoni cruise", "Leisure evening"],
      },
      {
        day: 4,
        title: "Spa & Island Serenity",
        summary:
          "Spend your day at your own pace—floating breakfast, oceanfront spa rituals, or a quiet sandbank picnic.",
        highlights: ["Optional couple spa", "Stargazing on the deck"],
      },
      {
        day: 5,
        title: "Departure from Maldives",
        summary:
          "Enjoy a final breakfast overlooking the lagoon before your return transfer to Malé Airport.",
      },
    ],
    hotelNote:
      "Resort category (4-star boutique, 5-star island resort, or ultra-luxury private island) is recommended based on your dates and preferences.",
    inclusions: [
      "4 nights accommodation in chosen resort & villa category",
      "Return shared speedboat or seaplane transfers (as per resort)",
      "Selected meal plan (Breakfast / Half Board / All-Inclusive)",
      "Pre-departure travel assistance & documentation checklist",
    ],
    exclusions: [
      "International airfare (can be added on request)",
      "Optional motorized water sports, diving & spa treatments",
      "Travel insurance and personal expenses",
      "Green tax or seasonal gala supplements if not included in quote",
    ],
    optionalActivities: [
      "Private floating breakfast in pool villa",
      "Sunset dolphin watching dhoni cruise",
      "Candlelit beach dining under the stars",
      "Guided coral-reef snorkelling or introductory scuba",
    ],
    importantInfo: [
      "Indicative itinerary structure; final availability, inclusions, and pricing depend on travel dates and resort selection.",
      "Indian passport holders currently benefit from tourist visa-on-arrival; confirm entry requirements prior to departure.",
      "Seaplane transfers operate only during daylight hours.",
    ],
    faqs: [
      {
        question: "Can we upgrade to an all-inclusive meal plan?",
        answer:
          "Yes, we provide comparative quotes across Half Board, Full Board, and All-Inclusive options so you can pick what feels most comfortable.",
      },
    ],
    relatedPackages: ["bali-couple-special", "paris-romantic-escape", "dubai-premium-tour"],
  },
  {
    slug: "bali-couple-special",
    title: "Bali Couple Special",
    destinationSlug: "bali",
    destinationName: "Bali",
    region: "southeast-asia",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    holidayTypes: ["honeymoon", "luxury", "adventure"],
    shortDescription:
      "Split stay across Ubud's rainforest pool villas and southern coastal sunsets, including Uluwatu Temple and Nusa Penida.",
    introduction:
      "Experience Bali's most evocative contrasts in one gracefully paced itinerary: misty rice terraces, sacred temples, private pool villas in Ubud, dramatic sea cliffs in Uluwatu, and an island-hopping excursion to Nusa Penida.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Lush green Balinese temple and tropical forest in Ubud",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
        alt: "Balinese temple surrounded by emerald jungle",
      },
      {
        src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80",
        alt: "Dramatic tropical cliffs overlooking turquoise sea in Indonesia",
      },
      {
        src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1400&q=80",
        alt: "Private infinity pool overlooking lush tropical scenery",
      },
    ],
    featured: true,
    priceNote: "Custom quote based on hotel/villa selection & travel dates",
    highlights: [
      "Split stay between Ubud and Seminyak / Nusa Dua",
      "West Nusa Penida island-hopping day trip",
      "Uluwatu Temple cliffside sunset & Kecak fire dance",
      "Private vehicle sightseeing throughout",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bali & Transfer to Ubud",
        summary:
          "Meet your private driver at Denpasar airport and drive north into Ubud's tranquil rainforest hills.",
      },
      {
        day: 2,
        title: "Ubud Rice Terraces & Temples",
        summary:
          "Visit Tegallalang Rice Terraces, Tirta Empul spring temple, coffee plantations, and Ubud Market.",
      },
      {
        day: 3,
        title: "Transfer to Seminyak / Nusa Dua",
        summary:
          "Optional waterfall visit or jungle swing before checking in to your southern coastal resort or villa.",
      },
      {
        day: 4,
        title: "West Nusa Penida Island Excursion",
        summary:
          "Board a morning fast boat to explore Kelingking Beach, Broken Beach, and Angel's Billabong.",
      },
      {
        day: 5,
        title: "Tanah Lot & Uluwatu Sunset",
        summary:
          "Discover iconic coastal temples capped with the traditional Kecak fire dance overlooking the ocean.",
      },
      {
        day: 6,
        title: "Leisure & Departure",
        summary:
          "Relax by the beach or indulge in a Balinese massage before your airport transfer.",
      },
    ],
    hotelNote:
      "Choice of curated 4-star boutique resorts, 5-star beachfront properties, or private pool villas.",
    inclusions: [
      "5 nights stay with daily breakfast (split between Ubud & South Bali)",
      "Return airport transfers and private sightseeing vehicle",
      "Full-day West Nusa Penida excursion with fast boat",
      "Uluwatu Temple & Tanah Lot sightseeing as outlined",
    ],
    exclusions: [
      "International airfare & visa-on-arrival fee",
      "Lunches, dinners & optional floating breakfasts",
      "Personal expenses, spa sessions & adventure activities",
      "Travel insurance",
    ],
    optionalActivities: [
      "Mount Batur sunrise jeep tour",
      "Traditional Balinese couple spa ritual",
      "Romantic seafood sunset dinner at Jimbaran Bay",
    ],
    importantInfo: [
      "Itinerary can be adjusted to 4, 6, or 7 nights with additional beach or Gili Islands stays.",
      "Final quotation is confirmed once travel dates and villa availability are checked.",
    ],
    faqs: [
      {
        question: "Can we add a private pool villa in Ubud?",
        answer:
          "Yes, many couples choose 2 nights in a Ubud private pool villa followed by 3 nights in a beachfront hotel in Seminyak or Nusa Dua.",
      },
    ],
    relatedPackages: ["maldives-luxury-escape", "thailand-explorer", "paris-romantic-escape"],
  },
  {
    slug: "dubai-premium-tour",
    title: "Dubai Premium Tour",
    destinationSlug: "dubai",
    destinationName: "Dubai",
    region: "middle-east-caucasus",
    duration: "4 Nights / 5 Days",
    nights: 4,
    days: 5,
    holidayTypes: ["family", "luxury", "group"],
    shortDescription:
      "Iconic skyline views from Burj Khalifa, golden Arabian desert safari, Marina evening cruise, and an optional Abu Dhabi tour.",
    introduction:
      "A polished introduction to Dubai combining futuristic architecture, heritage souks, serene desert dunes, and family-friendly comfort—crafted with centrally located hotels and seamless private or shared transfers.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dubai illuminated skyline overlooking calm marina water at night",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
        alt: "Modern skyscrapers of Dubai glowing at twilight",
      },
      {
        src: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1400&q=80",
        alt: "White marble arches of Sheikh Zayed Grand Mosque in Abu Dhabi",
      },
    ],
    featured: true,
    priceNote: "Custom quote shared once dates, hotel category & visa needs are confirmed",
    highlights: [
      "Half-day city orientation including Old & New Dubai",
      "Evening Marina Dhow or yacht cruise with dinner",
      "Desert safari with dune bashing & BBQ dinner",
      "Burj Khalifa observation deck visit",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Marina Dhow Cruise",
        summary:
          "Transfer to your hotel and glide past illuminated skyscrapers along Dubai Marina.",
      },
      {
        day: 2,
        title: "City Highlights & Burj Khalifa",
        summary:
          "Explore Dubai Creek, Palm Jumeirah photo stops, Dubai Mall fountains, and Burj Khalifa views.",
      },
      {
        day: 3,
        title: "Arabian Desert Safari",
        summary:
          "Head out in a 4x4 into the golden dunes for sunset views, cultural performances, and dinner.",
      },
      {
        day: 4,
        title: "Abu Dhabi Excursion or Leisure",
        summary:
          "Optional full-day tour to Sheikh Zayed Grand Mosque and Yas Island, or enjoy Dubai's beaches and parks.",
      },
      {
        day: 5,
        title: "Shopping & Departure",
        summary:
          "Final shopping hours before your airport transfer.",
      },
    ],
    inclusions: [
      "4 nights hotel accommodation with daily breakfast",
      "Return Dubai airport transfers",
      "Dubai city tour, desert safari & Marina cruise as outlined",
      "Guidance for UAE tourist e-visa documentation",
    ],
    exclusions: [
      "International airfare & Tourism Dirham fee (paid at hotel)",
      "Visa fees (quoted transparently separately or bundled)",
      "Optional Museum of the Future, Abu Dhabi or theme park tickets",
      "Personal expenses and travel insurance",
    ],
    optionalActivities: [
      "Abu Dhabi day tour with Sheikh Zayed Grand Mosque",
      "Private sunset yacht cruise along Palm Jumeirah",
      "Atlantis Aquaventure Waterpark or Miracle Garden (seasonal)",
    ],
    importantInfo: [
      "Museum of the Future and peak-hour Burj Khalifa slots sell out quickly; we recommend confirming early.",
    ],
    faqs: [
      {
        question: "Can we upgrade from shared to private transfers?",
        answer:
          "Yes, all Dubai sightseeing and airport transfers can be upgraded to private vehicles for families or luxury travellers.",
      },
    ],
    relatedPackages: ["egypt-discovery-tour", "maldives-luxury-escape", "thailand-explorer"],
  },
  {
    slug: "thailand-explorer",
    title: "Thailand Explorer",
    destinationSlug: "thailand",
    destinationName: "Thailand",
    region: "southeast-asia",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    holidayTypes: ["family", "group", "adventure"],
    shortDescription:
      "Blend Bangkok's grand temples and river cruises with the turquoise limestone bays of Phuket and Krabi.",
    introduction:
      "A balanced Thailand itinerary pairing southern island scenery with Bangkok's lively cultural pulse—ideal for families, friend groups, and first-time international explorers.",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Traditional Thai longtail boat on turquoise water in Krabi",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
        alt: "Emerald cove and limestone cliffs in Krabi, Thailand",
      },
      {
        src: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=80",
        alt: "Illuminated Bangkok riverfront temples at dusk",
      },
    ],
    featured: true,
    priceNote: "Custom quote based on Phuket/Krabi split, dates & hotel tier",
    highlights: [
      "3 nights on the Andaman coast (Phuket or Krabi)",
      "2 nights in central Bangkok",
      "Phi Phi or Four Islands speedboat excursion",
      "Bangkok temples & Chao Phraya river experience",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Phuket or Krabi",
        summary: "Transfer to your coastal resort and enjoy sunset beach time.",
      },
      {
        day: 2,
        title: "Island Hopping Cruise",
        summary:
          "Full-day boat excursion to Phi Phi Islands or Krabi's Four Islands with lunch.",
      },
      {
        day: 3,
        title: "Coastal Leisure",
        summary:
          "Explore Old Town cafés, viewpoints, or unwind with a traditional Thai massage.",
      },
      {
        day: 4,
        title: "Fly to Bangkok & Evening Cruise",
        summary:
          "Short flight to Bangkok followed by an illuminated Chao Phraya dinner cruise.",
      },
      {
        day: 5,
        title: "Bangkok Temples & Shopping",
        summary:
          "Discover key temple landmarks before browsing riverside markets and malls.",
      },
      {
        day: 6,
        title: "Departure",
        summary: "Transfer to Bangkok airport for your flight home.",
      },
    ],
    inclusions: [
      "5 nights hotel stay with daily breakfast",
      "Airport transfers & outlined island/city excursions",
      "Island national park fee guidance",
    ],
    exclusions: [
      "International & domestic airfares (quoted separately or bundled)",
      "Lunches/dinners not listed in itinerary",
      "Optional shows, water sports & personal expenses",
    ],
    importantInfo: [
      "Boat excursions remain subject to local marine weather conditions.",
    ],
    faqs: [
      {
        question: "Can we replace Bangkok with a Phuket + Krabi only trip?",
        answer:
          "Yes! Many couples and beach lovers prefer spending all 5 nights split between Phuket and Krabi.",
      },
    ],
    relatedPackages: ["bali-couple-special", "maldives-luxury-escape", "dubai-premium-tour"],
  },
  {
    slug: "paris-romantic-escape",
    title: "Paris Romantic Escape",
    destinationSlug: "france",
    destinationName: "France",
    region: "europe",
    duration: "6 Nights / 7 Days",
    nights: 6,
    days: 7,
    holidayTypes: ["honeymoon", "luxury"],
    shortDescription:
      "Six enchanting nights experiencing Paris's illuminated boulevards, Louvre art, Palace of Versailles, and Seine river cruises.",
    introduction:
      "Designed for unhurried romance and effortless cultural discovery, this Parisian journey pairs charming central hotels with iconic landmarks, scenic river evenings, and free afternoons to linger at sidewalk cafés.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Eiffel Tower rising over warm sunlit rooftops of Paris",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80",
        alt: "Eiffel Tower skyline at golden hour in Paris",
      },
      {
        src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80",
        alt: "Scenic European alpine lake option for extension",
      },
    ],
    featured: true,
    priceNote: "Custom quote shared after checking Schengen season & hotel availability",
    highlights: [
      "Evening Seine River cruise beneath illuminated bridges",
      "Eiffel Tower & Louvre Museum visit coordination",
      "Half-day Palace of Versailles gardens excursion",
      "Optional Switzerland or Disneyland Paris extension",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Paris",
        summary: "Private transfer to your hotel and relaxed evening stroll near the Seine.",
      },
      {
        day: 2,
        title: "Classic Paris & Eiffel Tower",
        summary: "Explore Arc de Triomphe, Champs-Élysées, Eiffel Tower, and Seine cruise.",
      },
      {
        day: 3,
        title: "Art & Tuileries",
        summary: "Morning at the Louvre Museum followed by cafés in Saint-Germain.",
      },
      {
        day: 4,
        title: "Palace of Versailles",
        summary: "Discover royal halls and formal gardens just outside the city.",
      },
      {
        day: 5,
        title: "Montmartre & Sacré-Cœur",
        summary: "Wander cobblestone artist lanes with sweeping city panoramas.",
      },
      {
        day: 6,
        title: "Optional Disneyland Paris or Shopping",
        summary: "Enjoy a magical park day or browse Le Marais and Galeries Lafayette.",
      },
      {
        day: 7,
        title: "Departure",
        summary: "Transfer to Charles de Gaulle Airport for your flight home.",
      },
    ],
    inclusions: [
      "6 nights boutique hotel stay in central Paris with breakfast",
      "Return private airport transfers",
      "Seine River cruise & outlined sightseeing",
      "Schengen visa documentation guidance",
    ],
    exclusions: [
      "International airfare & Schengen visa fee",
      "Local city tourist taxes (payable directly at hotel)",
      "Meals not listed & personal expenses",
    ],
    importantInfo: [
      "Recommended to begin Schengen visa preparation 6–8 weeks before departure.",
    ],
    faqs: [
      {
        question: "Can we split these 6 nights between Paris and Switzerland?",
        answer:
          "Yes, a 3-night Paris + 3-night Switzerland itinerary connected by high-speed TGV train is one of our most requested European combinations.",
      },
    ],
    relatedPackages: ["maldives-luxury-escape", "egypt-discovery-tour", "bali-couple-special"],
  },
  {
    slug: "egypt-discovery-tour",
    title: "Egypt Discovery Tour",
    destinationSlug: "egypt",
    destinationName: "Egypt",
    region: "middle-east-caucasus",
    duration: "5 Nights / 6 Days",
    nights: 5,
    days: 6,
    holidayTypes: ["adventure", "group", "family"],
    shortDescription:
      "Uncover the Great Pyramids of Giza, historic Cairo bazaars, and a serene Nile River cruise linking Aswan and Luxor.",
    introduction:
      "Journey through five millennia of human history with a well-paced blend of Cairo's timeless wonders and a scenic multi-night Nile cruise gliding past towering temples and sunlit palm groves.",
    image:
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Great Pyramids of Giza standing beneath golden afternoon sky in Egypt",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1400&q=80",
        alt: "Pyramids of Giza rising across the desert plateau",
      },
    ],
    featured: true,
    priceNote: "Custom quote based on cruise cabin category & domestic flights",
    highlights: [
      "Great Pyramids, Sphinx & Khan El Khalili Bazaar",
      "3-night scenic Nile River cruise (Aswan to Luxor)",
      "Guided visits to Philae, Kom Ombo, Edfu & Karnak temples",
      "Valley of the Kings on Luxor's West Bank",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Cairo",
        summary: "Transfer to your hotel and relax after your journey.",
      },
      {
        day: 2,
        title: "Pyramids & Old Cairo",
        summary: "Explore Giza Plateau, the Sphinx, Grand Egyptian Museum, and Khan El Khalili.",
      },
      {
        day: 3,
        title: "Fly to Aswan & Embark Cruise",
        summary: "Visit Philae Temple and settle aboard your Nile cruise vessel.",
      },
      {
        day: 4,
        title: "Kom Ombo & Edfu",
        summary: "Sail north discovering dramatic riverside temples along the Nile.",
      },
      {
        day: 5,
        title: "Luxor Temples & Valley of the Kings",
        summary: "Tour Karnak, Luxor Temple, and royal pharaonic tombs.",
      },
      {
        day: 6,
        title: "Return to Cairo & Departure",
        summary: "Disembark and fly back to Cairo for your international connection.",
      },
    ],
    inclusions: [
      "2 nights Cairo hotel + 3 nights Nile River cruise",
      "Meals as per hotel & cruise plan",
      "Guided sightseeing & airport transfers",
      "Visa documentation assistance",
    ],
    exclusions: [
      "International & domestic airfares (quoted transparently)",
      "Visa fees, tips & optional Abu Simbel / hot-air balloon tours",
      "Travel insurance & personal expenses",
    ],
    importantInfo: [
      "Ideal sightseeing temperatures run from October through April.",
    ],
    faqs: [
      {
        question: "Can we add a Red Sea beach stay in Hurghada?",
        answer:
          "Yes, adding 2 nights in Hurghada or Sharm El Sheikh after Luxor makes for a wonderful history-and-coast pairing.",
      },
    ],
    relatedPackages: ["dubai-premium-tour", "paris-romantic-escape", "thailand-explorer"],
  },
];

export function getFeaturedPackages(): TravelPackage[] {
  return travelPackages.filter((p) => p.featured);
}

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return travelPackages.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string): TravelPackage[] {
  return travelPackages.filter((p) => p.destinationSlug === destinationSlug);
}
