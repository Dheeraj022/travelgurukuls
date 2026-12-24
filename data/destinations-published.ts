import type { Destination } from "@/types";

export const publishedDestinations: Destination[] = [
  {
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "south-asia",
    subRegion: "South Asia",
    tagline: "Crystal lagoons, private island resorts, and effortless serenity.",
    shortDescription:
      "Wake above clear coral lagoons in overwater villas, cruise beneath pastel sunsets, and enjoy unhurried island luxury.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Maldives overwater villas surrounded by clear turquoise ocean",
    published: true,
    popular: true,
    bestTimeToVisit: "November to April (dry season with calm seas and clear visibility)",
    recommendedDuration: "4 Nights / 5 Days",
    holidayTypes: ["honeymoon", "luxury", "family"],
    overview: [
      "Scattered across the Indian Ocean, the Maldives is a sanctuary of coral atolls where powdery white sandbars meet impossibly clear lagoons. Just a short flight from India, it remains one of the most sought-after island escapes for couples, families, and luxury travellers seeking complete privacy and restorative calm.",
      "Whether you choose a speedboat-accessible resort near Malé or a seaplane transfer to a secluded outer atoll, days unfold gently around snorkelling on house reefs, oceanfront dining, sunset dhoni cruises, and unhurried mornings on your private deck.",
    ],
    whyVisit: [
      "Direct, short-haul flights from major Indian cities with visa-on-arrival convenience.",
      "Iconic overwater villas and beachfront pool residences designed for privacy.",
      "World-class coral reefs ideal for snorkelling, diving, and dolphin cruises.",
      "Flexible all-inclusive meal plans that keep resort stays effortless.",
    ],
    attractions: [
      {
        name: "North & South Malé Atolls",
        description:
          "Home to premier luxury resorts reachable by scenic speedboat transfers directly from Velana International Airport.",
      },
      {
        name: "Baa Atoll Biosphere Reserve",
        description:
          "A UNESCO-recognized marine sanctuary celebrated for manta ray sightings and vibrant reef life.",
      },
      {
        name: "Sandbank Picnics",
        description:
          "Secluded ribbons of white sand surrounded entirely by turquoise ocean, perfect for private lunches.",
      },
      {
        name: "Malé Local Markets",
        description:
          "A lively glimpse into island life, coral-stone architecture, and fresh tropical produce.",
      },
    ],
    experiences: [
      "Stay in a split beach villa and overwater villa experience",
      "Sunset dolphin cruise aboard a traditional wooden dhoni",
      "Guided house-reef snorkelling or introductory scuba diving",
      "Private floating breakfast or starlit beach dinner",
      "Overwater spa rituals overlooking the horizon",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival & Resort Transfer",
        description:
          "Land at Malé, board your speedboat or seaplane transfer across the atolls, check in, and watch the sunset from the jetty.",
      },
      {
        day: 2,
        title: "Lagoon Leisure & Water Sports",
        description:
          "Enjoy a relaxed morning breakfast, try kayaking or snorkelling off the house reef, and unwind by the infinity pool.",
      },
      {
        day: 3,
        title: "Sunset Cruise & Special Dining",
        description:
          "Optional sandbank excursion or spa session followed by a golden-hour dhoni cruise and curated seaside dinner.",
      },
      {
        day: 4,
        title: "Overwater Villa Day",
        description:
          "Spend a slow final day soaking in the Indian Ocean views, swimming straight from your villa deck, and capturing memories.",
      },
      {
        day: 5,
        title: "Departure from Malé",
        description:
          "Enjoy a leisurely breakfast before your return boat or seaplane transfer to the airport.",
      },
    ],
    relatedDestinations: ["mauritius", "sri-lanka", "bali", "greece"],
    faqs: [
      {
        question: "Should I pick a speedboat resort or a seaplane resort?",
        answer:
          "Speedboat resorts are convenient for late arrivals and shorter 3–4 night stays. Seaplane resorts sit in quieter outer atolls and offer an unforgettable aerial view during daylight transfers.",
      },
      {
        question: "Which meal plan works best in the Maldives?",
        answer:
          "Because most resorts sit on private islands, Half Board, Full Board, or All-Inclusive plans offer greater convenience and clearer budgeting than breakfast-only stays.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I would like to know more about Maldives holiday packages.",
    seoTitle: "Maldives Holiday & Honeymoon Packages | Travel Gurukuls",
    seoDescription:
      "Plan a serene Maldives escape with overwater villas, resort transfers, and tailor-made honeymoon or family itineraries from Travel Gurukuls.",
  },
  {
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Emerald rice terraces, sacred sea temples, and tropical island warmth.",
    shortDescription:
      "Balance Ubud's rainforest villas and ancient temples with Uluwatu's dramatic clifftops, Seminyak cafes, and Nusa Penida's coves.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sacred Balinese temple nestled amidst lush emerald greenery",
    published: true,
    popular: true,
    bestTimeToVisit: "April to October (dry, sunny months with pleasant breezes)",
    recommendedDuration: "5 Nights / 6 Days or 6 Nights / 7 Days",
    holidayTypes: ["honeymoon", "adventure", "family", "luxury"],
    overview: [
      "Bali weaves together serene Hindu heritage, volcanic highlands, lush rice terraces, and sunlit coastlines at a remarkably welcoming pace. It is equally captivating for honeymooners seeking private pool villas in Ubud as it is for families and friends exploring beaches, waterfalls, and artisanal markets.",
      "The island rewards a split stay: a few tranquil nights surrounded by greenery in central Ubud followed by coastal sunsets in Seminyak, Nusa Dua, or Uluwatu, with an optional island-hopping day across to Nusa Penida.",
    ],
    whyVisit: [
      "Extraordinary variety of landscapes within short scenic drives.",
      "Private pool villas and boutique wellness retreats across Ubud and the coast.",
      "Vibrant café culture, traditional Kecak fire dances, and spiritual temple architecture.",
      "Easy visa-on-arrival pathway and warm Balinese hospitality.",
    ],
    attractions: [
      {
        name: "Uluwatu Temple",
        description:
          "Perched high on a steep sea cliff, famous for sweeping Indian Ocean vistas and sunset Kecak dance performances.",
      },
      {
        name: "Tanah Lot",
        description:
          "An iconic sea temple framed by volcanic rock and crashing surf, especially photogenic at twilight.",
      },
      {
        name: "Tegallalang Rice Terraces",
        description:
          "Stepped emerald paddies north of Ubud showcasing Bali's centuries-old subak irrigation heritage.",
      },
      {
        name: "Nusa Penida",
        description:
          "A dramatic sister island across the strait known for Kelingking's cliffside viewpoints and clear snorkelling coves.",
      },
      {
        name: "Mount Batur",
        description:
          "An active volcano offering celebrated sunrise jeep tours and treks overlooking Lake Batur.",
      },
      {
        name: "Seminyak & Kuta Beach",
        description:
          "Lively western shorelines lined with sunset lounges, boutique shopping, and surf-friendly waves.",
      },
    ],
    experiences: [
      "Private pool villa stay with a floating breakfast in Ubud",
      "Sunrise excursion to Mount Batur with hot-spring relaxation",
      "Full-day West Nusa Penida island cruise and cliff viewpoints",
      "Traditional Balinese spa treatment and sound-healing session",
      "Sunset dinner overlooking Jimbaran Bay or Uluwatu cliffs",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival & Ubud Retreat",
        description:
          "Arrive in Denpasar, transfer north to Ubud, check in to your tropical resort or villa, and enjoy a peaceful evening.",
      },
      {
        day: 2,
        title: "Rice Terraces & Highland Culture",
        description:
          "Visit Tegallalang Rice Terraces, Tirta Empul water temple, coffee plantations, and Ubud's artisan markets.",
      },
      {
        day: 3,
        title: "Mount Batur or Waterfalls & Transfer South",
        description:
          "Optional sunrise Mount Batur tour or Tegenungan waterfall stop before transferring to Seminyak or Nusa Dua.",
      },
      {
        day: 4,
        title: "Nusa Penida Island Excursion",
        description:
          "Take a fast boat to Nusa Penida to see Kelingking Beach, Angel's Billabong, and Broken Beach.",
      },
      {
        day: 5,
        title: "Tanah Lot, Uluwatu & Sunset Dance",
        description:
          "Explore coastal temples and end the day watching the Kecak fire dance high above the surf at Uluwatu.",
      },
      {
        day: 6,
        title: "Leisure & Departure",
        description:
          "Enjoy beach time, boutique shopping, or a final massage before your airport transfer.",
      },
    ],
    relatedDestinations: ["thailand", "singapore", "vietnam", "maldives"],
    faqs: [
      {
        question: "How many nights are ideal for a first trip to Bali?",
        answer:
          "Five to six nights allow a comfortable split between Ubud's highlands and one coastal region, plus a day trip to Nusa Penida without feeling rushed.",
      },
      {
        question: "Is Bali suitable for vegetarian travellers?",
        answer:
          "Yes. Ubud, Seminyak, and Canggu have extensive vegetarian, vegan, and Indian dining options alongside local Balinese restaurants.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in planning a Bali trip. Please share the available packages.",
    seoTitle: "Bali Tour Packages & Custom Itineraries | Travel Gurukuls",
    seoDescription:
      "Explore Bali with customized packages covering Ubud, Uluwatu, Tanah Lot, Seminyak, and Nusa Penida. Plan your Bali holiday with Travel Gurukuls.",
  },
  {
    slug: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Visionary skylines, golden desert dunes, and effortless luxury.",
    shortDescription:
      "Pair record-breaking architecture and world-class shopping with Arabian desert safaris, marina cruises, and family theme parks.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dubai futuristic skyline glowing over water at twilight",
    published: true,
    popular: true,
    bestTimeToVisit: "November to March (cool, sunlit days ideal for outdoors)",
    recommendedDuration: "4 Nights / 5 Days",
    holidayTypes: ["family", "luxury", "group", "honeymoon"],
    overview: [
      "Dubai bridges futuristic ambition with timeless Arabian hospitality. Within a few hours' flight from India, travellers step into a city where soaring glass towers, curated waterfront promenades, vibrant souks, and serene desert dunes coexist seamlessly.",
      "From families exploring world-leading theme parks and aquariums to couples enjoying private yacht cruises and rooftop dining, Dubai delivers high-comfort travel year-round—especially during the pleasant winter season.",
    ],
    whyVisit: [
      "Frequent direct flights from major Indian cities with swift e-visa processing.",
      "Unmatched mix of modern icons, cultural Old Dubai, and desert landscapes.",
      "Outstanding family attractions, shopping destinations, and dining diversity.",
      "Pairs effortlessly with Abu Dhabi or the Maldives for a multi-stop holiday.",
    ],
    attractions: [
      {
        name: "Burj Khalifa & Downtown Dubai",
        description:
          "Take in panoramic city views from the world's tallest tower and stroll past the dancing Dubai Fountain.",
      },
      {
        name: "Dubai Desert Conservation Dunes",
        description:
          "Experience dune bashing, camel rides, sandboarding, and starlit dinners in an Arabian desert camp.",
      },
      {
        name: "Museum of the Future",
        description:
          "An architectural icon offering immersive exhibits on science, sustainability, and tomorrow's world.",
      },
      {
        name: "Dubai Marina & Palm Jumeirah",
        description:
          "Waterfront districts celebrated for sunset dhow or yacht cruises, boardwalk cafes, and coastal vistas.",
      },
      {
        name: "Old Dubai & Gold Souk",
        description:
          "Ride a traditional abra across Dubai Creek to explore spice-scented alleys and heritage wind towers.",
      },
    ],
    experiences: [
      "Sunset desert safari with BBQ dinner and live cultural performances",
      "Evening dhow or private yacht cruise along Dubai Marina",
      "Observation deck visit at Burj Khalifa or Sky Views",
      "Day excursion to Abu Dhabi's Sheikh Zayed Grand Mosque",
      "Leisure day at Atlantis Aquaventure or IMG Worlds of Adventure",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival & Marina Evening Cruise",
        description:
          "Arrive in Dubai, check in to your hotel, and enjoy a relaxed evening dhow cruise along illuminated Dubai Marina.",
      },
      {
        day: 2,
        title: "Modern Icons & Burj Khalifa",
        description:
          "Explore Old Dubai, Dubai Frame, Palm Jumeirah viewpoints, Museum of the Future photo stop, and evening views from Burj Khalifa.",
      },
      {
        day: 3,
        title: "Arabian Desert Safari",
        description:
          "Spend a relaxed morning at leisure before heading into the red dunes for dune bashing, sunset photography, and desert dining.",
      },
      {
        day: 4,
        title: "Optional Abu Dhabi Tour or Theme Park",
        description:
          "Choose between a cultural day trip to Abu Dhabi or a fun-filled day at one of Dubai's acclaimed water or theme parks.",
      },
      {
        day: 5,
        title: "Shopping & Departure",
        description:
          "Pick up souvenirs at Dubai Mall or traditional souks before transferring to the airport.",
      },
    ],
    relatedDestinations: ["turkey", "egypt", "maldives", "azerbaijan"],
    faqs: [
      {
        question: "Can I add a day trip to Abu Dhabi?",
        answer:
          "Yes, Abu Dhabi is roughly 90 minutes from Dubai by road, making it easy to visit Sheikh Zayed Grand Mosque and Yas Island in a single day.",
      },
      {
        question: "Is Dubai comfortable during summer?",
        answer:
          "Between May and September temperatures are high, so itineraries focus on indoor attractions, malls, aquariums, and evening experiences. For outdoor comfort, November to March is ideal.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am planning a Dubai holiday and would like to see customized package options.",
    seoTitle: "Dubai Tour Packages & Custom Trips | Travel Gurukuls",
    seoDescription:
      "Discover Dubai with tailored packages covering Burj Khalifa, desert safari, Marina cruises, and Abu Dhabi excursions from Travel Gurukuls.",
  },
  {
    slug: "thailand",
    name: "Thailand",
    country: "Thailand",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Golden temples, emerald islands, and vibrant culinary energy.",
    shortDescription:
      "From Bangkok's grand palaces and floating markets to Phuket and Krabi's dramatic limestone bays, Thailand delights every style of traveller.",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Traditional longtail boat floating in turquoise bay of Krabi, Thailand",
    published: true,
    popular: true,
    bestTimeToVisit: "November to April (dry season with calm Andaman waters)",
    recommendedDuration: "5 Nights / 6 Days",
    holidayTypes: ["family", "group", "honeymoon", "adventure"],
    overview: [
      "Thailand effortlessly combines rich Buddhist heritage, warm hospitality, dynamic street food, and some of Southeast Asia's most photogenic island coastlines. Whether you seek a lively city-and-beach pairing or a tranquil island retreat, every corner feels welcoming and vibrant.",
      "Travellers typically pair Bangkok's cultural energy with southern gems like Phuket and Krabi for island-hopping cruises, snorkelling, and sunset beach stays.",
    ],
    whyVisit: [
      "Short flights from India with easy entry convenience.",
      "Iconic Andaman Sea islands including Phi Phi, James Bond Island, and Railay Beach.",
      "World-famous cuisine, vibrant night markets, and renowned Thai spa traditions.",
      "Wide choice of accommodation from boutique beach hideaways to luxury resorts.",
    ],
    attractions: [
      {
        name: "Grand Palace & Wat Arun, Bangkok",
        description:
          "Ornate riverside temples and gilded spires showcasing centuries of Siamese artistry.",
      },
      {
        name: "Phi Phi Islands",
        description:
          "Towering karst cliffs cradling emerald lagoons, visited via speedboat or catamaran cruises.",
      },
      {
        name: "Railay Beach, Krabi",
        description:
          "A serene peninsula accessible only by boat, framed by dramatic limestone rock formations.",
      },
      {
        name: "Phuket Old Town",
        description:
          "Charming Sino-Portuguese shophouses, artisan cafes, and lively weekend walking streets.",
      },
    ],
    experiences: [
      "Speedboat island-hopping across Phi Phi or Four Islands",
      "Chao Phraya river dinner cruise past illuminated Bangkok temples",
      "Authentic Thai cooking class or night-market food walk",
      "Ethical elephant sanctuary visit in lush tropical hills",
      "Sunset beach dining in Ao Nang, Kata, or Kamala",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Phuket or Krabi",
        description:
          "Arrive on Thailand's Andaman coast, check in to your beach hotel, and unwind along the shoreline.",
      },
      {
        day: 2,
        title: "Island Hopping Cruise",
        description:
          "Spend the day cruising to Phi Phi or the Four Islands for snorkelling, swimming, and limestone scenery.",
      },
      {
        day: 3,
        title: "Leisure & Local Exploration",
        description:
          "Explore coastal viewpoints, Old Town cafes, or indulge in a traditional Thai spa ritual.",
      },
      {
        day: 4,
        title: "Fly to Bangkok & Evening Cruise",
        description:
          "Take a short domestic flight to Bangkok and enjoy a sunset Chao Phraya dinner cruise.",
      },
      {
        day: 5,
        title: "Bangkok Temples & Markets",
        description:
          "Visit gilded temple landmarks and browse vibrant malls or riverside night markets.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Enjoy a relaxed breakfast before your transfer to Bangkok airport.",
      },
    ],
    relatedDestinations: ["bali", "singapore", "vietnam", "sri-lanka"],
    faqs: [
      {
        question: "Should I choose Phuket or Krabi?",
        answer:
          "Phuket offers livelier beaches, shopping, and broader resort variety, while Krabi is quieter and closer to postcard limestone coves. Combining both is also very popular.",
      },
      {
        question: "Is Thailand good for family trips?",
        answer:
          "Yes. Bangkok's riverfront attractions, safari parks, and southern island cruises make Thailand a favourite for families with children.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Thailand tour packages covering Bangkok, Phuket, or Krabi.",
    seoTitle: "Thailand Tour Packages — Bangkok, Phuket & Krabi | Travel Gurukuls",
    seoDescription:
      "Plan your Thailand holiday across Bangkok, Phuket, Krabi, and Phi Phi Islands with custom itineraries from Travel Gurukuls.",
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "A futuristic garden city alive with culture, cuisine, and wonder.",
    shortDescription:
      "Stroll through Supertree groves, explore Sentosa Island's attractions, and taste diverse Asian heritage in one effortless city escape.",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Singapore Marina Bay skyline and Gardens by the Bay at twilight",
    published: true,
    popular: true,
    bestTimeToVisit: "February to April (pleasant dry spell; year-round destination)",
    recommendedDuration: "4 Nights / 5 Days",
    holidayTypes: ["family", "group", "luxury"],
    overview: [
      "Compact, spotless, and wonderfully green, Singapore reimagines what a modern city holiday can feel like. Towering botanical domes, harbourfront light shows, heritage quarters like Little India and Chinatown, and world-class family attractions all sit minutes apart.",
      "Its seamless public transport and safe, welcoming atmosphere make it an ideal choice for first-time international travellers, multi-generational families, and travellers pairing a city break with Bali or Malaysia.",
    ],
    whyVisit: [
      "Iconic landmarks including Gardens by the Bay, Marina Bay Sands, and Jewel Changi.",
      "Exceptional family attractions on Sentosa Island and award-winning wildlife parks.",
      "Rich multicultural neighbourhoods and celebrated hawker-centre gastronomy.",
      "Easy to combine with Bali, Thailand, or Malaysia.",
    ],
    attractions: [
      {
        name: "Gardens by the Bay",
        description:
          "Cloud Forest, Flower Dome, and the towering Supertree Grove lit up nightly by music and light.",
      },
      {
        name: "Sentosa Island",
        description:
          "Home to Universal Studios Singapore, S.E.A. Aquarium, cable cars, and relaxing island beaches.",
      },
      {
        name: "Singapore Zoo & Night Safari",
        description:
          "Open-concept rainforest habitats showcasing nocturnal wildlife after dusk.",
      },
      {
        name: "Marina Bay Sands SkyPark",
        description:
          "Sweeping panoramic views across the city skyline, harbour, and gardens.",
      },
    ],
    experiences: [
      "Evening Spectra light and water show at Marina Bay",
      "Cable car ride soaring over Keppel Harbour into Sentosa",
      "Walking through Peranakan shophouses in Joo Chiat",
      "Guided night safari tram ride through tropical habitats",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival & Night Safari",
        description:
          "Arrive at Jewel Changi, check in to your city hotel, and enjoy an evening visit to the Night Safari.",
      },
      {
        day: 2,
        title: "City Highlights & Gardens by the Bay",
        description:
          "Explore Merlion Park, Chinatown, and Little India before spending the evening at Gardens by the Bay and Marina Bay.",
      },
      {
        day: 3,
        title: "Sentosa Island Fun",
        description:
          "Ride the cable car to Sentosa for Universal Studios Singapore or the aquarium and sunset beach time.",
      },
      {
        day: 4,
        title: "Wildlife Reserves or Orchard Leisure",
        description:
          "Visit Bird Paradise, Singapore Zoo, or shop along Orchard Road and Clarke Quay.",
      },
      {
        day: 5,
        title: "Jewel Changi & Departure",
        description:
          "Allow extra time to admire the Rain Vortex waterfall at Jewel Changi before flying home.",
      },
    ],
    relatedDestinations: ["bali", "thailand", "vietnam", "japan"],
    faqs: [
      {
        question: "Can Singapore be combined with Malaysia or Bali?",
        answer:
          "Yes, Singapore pairs very smoothly with Kuala Lumpur and Langkawi by road or short flight, or with Bali for a city-and-island escape.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I would like to plan a Singapore holiday. Please share suitable packages.",
    seoTitle: "Singapore Tour Packages for Families & Couples | Travel Gurukuls",
    seoDescription:
      "Discover Singapore with customized itineraries featuring Gardens by the Bay, Sentosa Island, Marina Bay, and Night Safari.",
  },
  {
    slug: "japan",
    name: "Japan",
    country: "Japan",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Timeless zen traditions, neon skylines, and seasonal beauty.",
    shortDescription:
      "Ride bullet trains from Tokyo's electric energy to Kyoto's cedar shrines, Mount Fuji views, and Osaka's beloved culinary streets.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic pagoda overlooking Kyoto rooftops at sunset in Japan",
    published: true,
    popular: true,
    bestTimeToVisit: "March–May (cherry blossoms) and October–November (autumn foliage)",
    recommendedDuration: "7 Nights / 8 Days or 9 Nights / 10 Days",
    holidayTypes: ["luxury", "family", "honeymoon", "adventure"],
    overview: [
      "Few countries capture contrast as gracefully as Japan. Quiet moss gardens, wooden ryokan inns, and centuries-old tea ceremonies exist alongside whisper-quiet Shinkansen bullet trains, design museums, and dazzling city avenues.",
      "A classic first journey weaves through Tokyo, Hakone or Mount Fuji, historic Kyoto, and energetic Osaka—each offering its own rhythm, cuisine, and seasonal magic.",
    ],
    whyVisit: [
      "Iconic spring sakura blossoms and fiery autumn maple foliage.",
      "Seamless, punctual high-speed Shinkansen rail network connecting major cities.",
      "Extraordinary culinary culture from comforting ramen to refined kaiseki dining.",
      "Remarkably clean, safe, and welcoming cities for solo, couple, and family travellers.",
    ],
    attractions: [
      {
        name: "Tokyo — Shibuya, Asakusa & Ginza",
        description:
          "Electric intersections paired with the historic Senso-ji temple and tranquil imperial gardens.",
      },
      {
        name: "Kyoto — Arashiyama & Fushimi Inari",
        description:
          "Towering bamboo groves, vermilion torii gates, and lantern-lit lanes of Gion.",
      },
      {
        name: "Mount Fuji & Hakone",
        description:
          "Volcanic lakes, cable-car vistas, and restorative hot-spring onsen stays.",
      },
      {
        name: "Osaka & Nara",
        description:
          "Historic Osaka Castle, vibrant Dotonbori food alleys, and Nara's ancient parkland.",
      },
    ],
    experiences: [
      "Shinkansen bullet train ride past Mount Fuji",
      "Traditional tea ceremony experience in Kyoto",
      "One-night ryokan stay with private onsen bath",
      "Evening street-food stroll through Osaka's Dotonbori",
      "Day trip to Nara's Todai-ji Temple and serene deer park",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrive in Tokyo",
        description:
          "Land in Tokyo, check in to your centrally located hotel, and take an easy evening stroll around Shinjuku or Ginza.",
      },
      {
        day: 2,
        title: "Historic & Modern Tokyo",
        description:
          "Visit Senso-ji Temple, Meiji Shrine, Harajuku, and Shibuya Sky overlooking the famous crossing.",
      },
      {
        day: 3,
        title: "Mount Fuji & Hakone",
        description:
          "Journey to Hakone for Lake Ashi cruising, ropeway views, and clear-day panoramas of Mount Fuji.",
      },
      {
        day: 4,
        title: "Bullet Train to Kyoto",
        description:
          "Ride the Shinkansen to Kyoto and wander Gion's wooden machiya streets at dusk.",
      },
      {
        day: 5,
        title: "Kyoto's Icons",
        description:
          "Explore Fushimi Inari's thousands of torii gates, Kinkaku-ji Golden Pavilion, and Arashiyama Bamboo Grove.",
      },
      {
        day: 6,
        title: "Nara & Osaka",
        description:
          "Visit historic Nara en route to Osaka, ending with Dotonbori's neon canal-side dining.",
      },
      {
        day: 7,
        title: "Osaka Discovery",
        description:
          "Explore Osaka Castle Park, Kuromon Market, or optional Universal Studios Japan.",
      },
      {
        day: 8,
        title: "Departure from Osaka",
        description:
          "Transfer to Kansai Airport for your flight home.",
      },
    ],
    relatedDestinations: ["switzerland", "singapore", "france", "australia"],
    faqs: [
      {
        question: "How early should we plan a Japan trip for cherry blossoms or autumn?",
        answer:
          "Because spring and autumn are peak seasons, planning 4 to 6 months ahead helps secure preferred central hotels, rail seats, and visa appointments.",
      },
      {
        question: "Is the Japan Rail Pass always worth it?",
        answer:
          "Not always for every itinerary. We help compare individual Shinkansen tickets against regional or national passes based on your exact route.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am planning a trip to Japan (Tokyo, Kyoto, Osaka). Please share customized itinerary options.",
    seoTitle: "Japan Tour Packages — Tokyo, Kyoto & Osaka | Travel Gurukuls",
    seoDescription:
      "Explore Japan with tailor-made itineraries across Tokyo, Mount Fuji, Kyoto, Nara, and Osaka. Plan your journey with Travel Gurukuls.",
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "europe",
    subRegion: "Europe",
    tagline: "Snow-dusted alpine peaks, mirror lakes, and panoramic rail journeys.",
    shortDescription:
      "Glide across glacial lakes, ride mountain trains to Jungfraujoch, and discover storybook villages framed by the Swiss Alps.",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Swiss Alps mountain village overlooking turquoise alpine lake",
    published: true,
    popular: true,
    bestTimeToVisit: "May to September (lush valleys & alpine lakes) or December to February (snowscapes)",
    recommendedDuration: "6 Nights / 7 Days",
    holidayTypes: ["honeymoon", "family", "luxury", "adventure"],
    overview: [
      "Switzerland reads like a living postcard: emerald valleys dotted with wooden chalets, cobalt glacial lakes, medieval lakeside towns, and precision-engineered trains climbing right into the clouds.",
      "Compact distances and seamless rail connections let you soak in Lucerne's timeless bridges, Interlaken's twin lakes, Zermatt's dramatic Matterhorn views, and Zurich's sleek lakeside charm without rushing.",
    ],
    whyVisit: [
      "Effortless scenic rail travel using the Swiss Travel Pass.",
      "Year-round alpine experiences from summer lake cruises to winter snow peaks.",
      "Ideal pairing with Paris, Italy, or Austria on a wider European holiday.",
      "Welcoming mountain towns with unforgettable panoramas at every turn.",
    ],
    attractions: [
      {
        name: "Jungfraujoch — Top of Europe",
        description:
          "Europe's highest railway station perched amid eternal glaciers and sweeping alpine ridges.",
      },
      {
        name: "Lucerne & Mount Titlis",
        description:
          "A storybook lakeside city paired with a rotating cable car ascending into glacial snowfields.",
      },
      {
        name: "Interlaken & Lake Brienz",
        description:
          "Turquoise alpine waters nestled between soaring peaks, ideal for boat rides and scenic strolls.",
      },
      {
        name: "Zermatt & The Matterhorn",
        description:
          "A charming car-free mountain village watched over by the Alps' most iconic silhouette.",
      },
      {
        name: "Rhine Falls",
        description:
          "Europe's largest waterfall, an easy scenic excursion from Zurich.",
      },
    ],
    experiences: [
      "Cogwheel train ascent to Jungfraujoch or Gornergrat",
      "GoldenPass panoramic rail journey through alpine valleys",
      "Lake Lucerne or Lake Brienz steamer cruise",
      "Chocolate-tasting experience at Lindt Home of Chocolate",
      "Unwinding in a lakeside boutique chalet",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Zurich & Transfer to Lucerne",
        description:
          "Arrive in Zurich and travel smoothly by train to Lucerne; stroll across the wooden Chapel Bridge at dusk.",
      },
      {
        day: 2,
        title: "Mount Titlis Excursion",
        description:
          "Ascend via cable car to Mount Titlis for snow views, the Cliff Walk suspension bridge, and alpine cafés.",
      },
      {
        day: 3,
        title: "Scenic Train to Interlaken",
        description:
          "Ride past crystalline lakes to Interlaken, explore Hohematte promenade, and take a gentle lake cruise.",
      },
      {
        day: 4,
        title: "Jungfraujoch — Top of Europe",
        description:
          "Journey by mountain rail through Lauterbrunnen and Grindelwald up to the glacial viewing terrace.",
      },
      {
        day: 5,
        title: "Zermatt & Matterhorn Day Trip",
        description:
          "Optional full-day visit to car-free Zermatt and Gornergrat ridge overlooking the Matterhorn.",
      },
      {
        day: 6,
        title: "Zurich & Rhine Falls",
        description:
          "Return to Zurich, admire Rhine Falls, and enjoy lakeside dining along Bahnhofstrasse.",
      },
      {
        day: 7,
        title: "Departure from Zurich",
        description:
          "Transfer comfortably to Zurich Airport for your flight home.",
      },
    ],
    relatedDestinations: ["france", "italy", "greece", "united-kingdom"],
    faqs: [
      {
        question: "Do I need a Schengen visa for Switzerland?",
        answer:
          "Yes, Indian passport holders require a Schengen tourist visa. We recommend initiating the application process 6 to 8 weeks ahead of departure.",
      },
      {
        question: "Is Switzerland better by train or rental car?",
        answer:
          "For most visitors, Switzerland's rail network is remarkably scenic, stress-free, and reaches car-free alpine villages like Zermatt and Murren directly.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Switzerland tour packages. Please share customized itinerary details.",
    seoTitle: "Switzerland Tour Packages & Alpine Itineraries | Travel Gurukuls",
    seoDescription:
      "Experience Lucerne, Interlaken, Jungfraujoch, Zermatt, and Zurich with tailored Switzerland holiday packages from Travel Gurukuls.",
  },
  {
    slug: "france",
    name: "France",
    country: "France",
    region: "europe",
    subRegion: "Europe",
    tagline: "Timeless art, grand boulevards, and effortless joie de vivre.",
    shortDescription:
      "Wander Paris's illuminated Seine embankments, world-renowned museums, royal châteaux, and sunlit Riviera coastlines.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Eiffel Tower rising above classic Parisian skyline in warm golden light",
    published: true,
    popular: true,
    bestTimeToVisit: "April to June and September to October (mild weather and fewer crowds)",
    recommendedDuration: "5 Nights / 6 Days or 6 Nights / 7 Days",
    holidayTypes: ["honeymoon", "luxury", "family"],
    overview: [
      "France is synonymous with culture, romance, and culinary craft. Paris draws travellers with its iconic iron skyline, world-class art collections, leafy gardens, and sidewalk cafés where time slows to an effortless stroll.",
      "Beyond the capital, travellers often extend south toward the lavender fields of Provence, the shimmering French Riviera around Nice, or seamlessly east into Switzerland and Italy.",
    ],
    whyVisit: [
      "Iconic landmarks including the Eiffel Tower, Louvre Museum, and Palace of Versailles.",
      "Romantic river cruises, patisseries, and refined boutique hotels.",
      "Seamless high-speed TGV rail connections to neighbouring European capitals.",
      "Wonderful for both honeymooners and families with Disneyland Paris.",
    ],
    attractions: [
      {
        name: "Eiffel Tower & Champs de Mars",
        description:
          "Paris's timeless emblem, glowing with hourly sparkles across the evening skyline.",
      },
      {
        name: "Louvre Museum & Tuileries",
        description:
          "Centuries of masterpieces housed within a grand former royal palace.",
      },
      {
        name: "Montmartre & Sacré-Cœur",
        description:
          "Cobblestoned hilltop village brimming with painters, cafés, and panoramic views.",
      },
      {
        name: "Palace of Versailles",
        description:
          "Opulent royal halls and manicured formal gardens just outside Paris.",
      },
      {
        name: "French Riviera (Nice & Eze)",
        description:
          "Sun-drenched Mediterranean promenades, turquoise coves, and hilltop medieval lanes.",
      },
    ],
    experiences: [
      "Evening Seine river cruise beneath illuminated bridges",
      "Guided museum visit to the Louvre or Musée d'Orsay",
      "Day trip to Disneyland Paris or the Palace of Versailles",
      "Café breakfast with warm croissants in Saint-Germain-des-Prés",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Paris & Seine Cruise",
        description:
          "Check in to your hotel and welcome the evening with a romantic cruise past Notre-Dame and the Eiffel Tower.",
      },
      {
        day: 2,
        title: "Classic Paris & Eiffel Tower",
        description:
          "Admire the Arc de Triomphe, Champs-Élysées, Place de la Concorde, and ascend the Eiffel Tower.",
      },
      {
        day: 3,
        title: "Art & Montmartre",
        description:
          "Explore the Louvre Museum in the morning and climb to Montmartre's Sacré-Cœur Basilica in the afternoon.",
      },
      {
        day: 4,
        title: "Palace of Versailles",
        description:
          "Visit the Hall of Mirrors and sprawling royal gardens, returning to Paris for a relaxed dinner.",
      },
      {
        day: 5,
        title: "Disneyland Paris or Leisure",
        description:
          "Enjoy a magical theme-park day or indulge in boutique shopping and cafés in Le Marais.",
      },
      {
        day: 6,
        title: "Optional Riviera Extension or Departure",
        description:
          "Depart from Paris or connect onward by high-speed train to Nice or Switzerland.",
      },
    ],
    relatedDestinations: ["switzerland", "italy", "united-kingdom", "greece"],
    faqs: [
      {
        question: "Can I combine Paris with Switzerland in one trip?",
        answer:
          "Yes, Paris–Switzerland is one of the most popular European pairings. High-speed TGV trains connect Paris to Basel or Zurich in roughly 3 to 4 hours.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in France / Paris holiday packages. Please share available itinerary options.",
    seoTitle: "France & Paris Tour Packages | Travel Gurukuls",
    seoDescription:
      "Plan a romantic or family holiday to Paris, Versailles, and the French Riviera with customized itineraries from Travel Gurukuls.",
  },
  {
    slug: "greece",
    name: "Greece",
    country: "Greece",
    region: "europe",
    subRegion: "Europe",
    tagline: "Sun-bleached islands, ancient mythology, and sapphire seas.",
    shortDescription:
      "Explore Athens' classical Acropolis before island-hopping across Santorini's dramatic caldera cliffs and Aegean sunsets.",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Whitewashed buildings and blue domes overlooking the sea in Santorini, Greece",
    published: true,
    popular: true,
    bestTimeToVisit: "May to early October (warm Mediterranean days and calm ferries)",
    recommendedDuration: "6 Nights / 7 Days",
    holidayTypes: ["honeymoon", "luxury", "group"],
    overview: [
      "Greece blends millennia of classical history with luminous island scenery. Start amid the marble columns and lively tavernas of Athens, then sail across the Aegean Sea to whitewashed villages perched dramatically above volcanic calderas.",
      "From intimate cliffside cave suites in Santorini to sandy beaches and buzzing lanes in Mykonos, every island offers its own distinct rhythm and sunlit hospitality.",
    ],
    whyVisit: [
      "Iconic caldera sunsets and boutique cliffside hotels in Oia and Fira.",
      "Timeless ancient history at the Acropolis and Parthenon in Athens.",
      "Scenic catamaran cruises, volcanic beaches, and Mediterranean cuisine.",
      "Memorable island-hopping combinations across the Cyclades.",
    ],
    attractions: [
      {
        name: "Santorini Caldera & Oia",
        description:
          "Whitewashed cliffside lanes, cobalt domes, and world-famous twilight views over the Aegean.",
      },
      {
        name: "Acropolis of Athens",
        description:
          "Ancient citadel crowned by the Parthenon, overlooking the historic Plaka district.",
      },
      {
        name: "Mykonos Windmills & Little Venice",
        description:
          "Cycladic charm paired with golden beaches and waterfront sunset terraces.",
      },
      {
        name: "Volcanic Hot Springs Cruise",
        description:
          "Sail past Santorini's volcanic islets with stops to swim in clear turquoise coves.",
      },
    ],
    experiences: [
      "Sunset catamaran cruise around the Santorini caldera",
      "Strolling cobbled lanes in Oia at golden hour",
      "Exploring Athens' Plaka neighbourhood and rooftop views of the Acropolis",
      "Tasting local Mediterranean flavours by the waterfront",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Athens",
        description:
          "Arrive in Athens, settle into your hotel, and enjoy an evening walk through Plaka's lantern-lit alleys.",
      },
      {
        day: 2,
        title: "Classical Athens",
        description:
          "Explore the Acropolis, Parthenon, Acropolis Museum, and Syntagma Square.",
      },
      {
        day: 3,
        title: "Ferry or Flight to Santorini",
        description:
          "Travel to Santorini, check in to your caldera or boutique hotel, and watch sunset over the Aegean.",
      },
      {
        day: 4,
        title: "Santorini Caldera Cruise",
        description:
          "Sail past Red Beach, White Beach, and volcanic islets with a relaxed lunch onboard.",
      },
      {
        day: 5,
        title: "Oia & Island Discovery",
        description:
          "Explore Pyrgos village, scenic clifftop walks, and the iconic alleys of Oia.",
      },
      {
        day: 6,
        title: "Return to Athens",
        description:
          "Enjoy a slow island morning before returning to Athens for your final evening.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Transfer to Athens International Airport for your flight home.",
      },
    ],
    relatedDestinations: ["italy", "france", "turkey", "maldives"],
    faqs: [
      {
        question: "Should we travel between islands by ferry or flight?",
        answer:
          "Both work well: high-speed ferries offer a classic Aegean experience between Athens, Mykonos, and Santorini, while short domestic flights save time on tighter schedules.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Greece / Santorini holiday packages. Please share details.",
    seoTitle: "Greece & Santorini Tour Packages | Travel Gurukuls",
    seoDescription:
      "Discover Athens, Santorini, and Mykonos with customized Greece holiday and honeymoon packages from Travel Gurukuls.",
  },
  {
    slug: "turkey",
    name: "Turkey",
    country: "Turkey",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Where continents meet beneath domes, bazaars, and drifting balloons.",
    shortDescription:
      "Sail the Bosphorus in Istanbul, float over Cappadocia's fairy chimneys at sunrise, and explore ancient thermal terraces.",
    image:
      "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Hot air balloons floating at sunrise over Cappadocia valleys in Turkey",
    published: true,
    popular: true,
    bestTimeToVisit: "April to June and September to November (crisp, clear skies)",
    recommendedDuration: "6 Nights / 7 Days or 7 Nights / 8 Days",
    holidayTypes: ["honeymoon", "group", "adventure", "luxury"],
    overview: [
      "Turkey captivates with extraordinary geography and layered history. Istanbul straddles Europe and Asia with soaring imperial mosques, fragrant spice bazaars, and breezy Bosphorus ferry crossings.",
      "A short flight east brings you to Cappadocia's surreal volcanic valleys—where cave hotels glow by candlelight and dozens of hot-air balloons lift into the dawn sky—with easy extensions to Pamukkale or the Mediterranean coast.",
    ],
    whyVisit: [
      "Once-in-a-lifetime sunrise hot-air balloon views in Cappadocia.",
      "Istanbul's unrivalled mix of Ottoman grandeur, bazaars, and waterfront cafés.",
      "Unique cave-hotel stays carved directly into ancient rock formations.",
      "Wonderful value across boutique luxury, culture, and scenery.",
    ],
    attractions: [
      {
        name: "Hagia Sophia & Blue Mosque, Istanbul",
        description:
          "Monumental architectural marvels anchoring the historic Sultanahmet district.",
      },
      {
        name: "Cappadocia Valleys & Goreme",
        description:
          "Otherworldly fairy chimneys, rock-cut churches, and panoramic sunrise ridges.",
      },
      {
        name: "Bosphorus Strait",
        description:
          "Scenic waterway dividing Europe and Asia, lined with palaces and waterside mansions.",
      },
      {
        name: "Grand Bazaar",
        description:
          "One of the world's oldest covered markets filled with lanterns, ceramics, and textiles.",
      },
    ],
    experiences: [
      "Sunrise hot-air balloon flight (weather permitting) over Cappadocia",
      "Evening Bosphorus dinner cruise between two continents",
      "Stay in a character-filled boutique cave hotel",
      "Exploring subterranean ancient cities and pottery workshops",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Istanbul",
        description:
          "Check in to your hotel and stroll through Sultanahmet or Taksim Square at sunset.",
      },
      {
        day: 2,
        title: "Historic Istanbul",
        description:
          "Visit Hagia Sophia, Blue Mosque, Topkapi Palace, Hippodrome, and the Grand Bazaar.",
      },
      {
        day: 3,
        title: "Bosphorus Cruise & Fly to Cappadocia",
        description:
          "Sail the Bosphorus Strait and visit the Spice Bazaar before a short evening flight to Cappadocia.",
      },
      {
        day: 4,
        title: "Cappadocia Sunrise & Valleys",
        description:
          "Optional dawn hot-air balloon flight followed by Goreme Open-Air Museum and Pigeon Valley.",
      },
      {
        day: 5,
        title: "Underground City & Scenic Ridges",
        description:
          "Explore Kaymakli Underground City, Pasabag fairy chimneys, and sunset viewpoints.",
      },
      {
        day: 6,
        title: "Optional Pamukkale or Return to Istanbul",
        description:
          "Return to Istanbul for free time, waterfront cafes, and souvenir shopping.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Transfer to Istanbul Airport for your flight home.",
      },
    ],
    relatedDestinations: ["azerbaijan", "georgia", "greece", "egypt"],
    faqs: [
      {
        question: "Do hot-air balloons fly every morning in Cappadocia?",
        answer:
          "Flights depend entirely on morning wind and weather safety clearance from local aviation authorities. Staying 2 to 3 nights in Cappadocia increases your chances of flying.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Turkey tour packages covering Istanbul and Cappadocia.",
    seoTitle: "Turkey Tour Packages — Istanbul & Cappadocia | Travel Gurukuls",
    seoDescription:
      "Explore Istanbul, Cappadocia, and Bosphorus cruises with customized Turkey holiday packages from Travel Gurukuls.",
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    country: "Sri Lanka",
    region: "south-asia",
    subRegion: "South Asia",
    tagline: "Emerald tea hills, ancient citadels, wildlife safaris, and golden bays.",
    shortDescription:
      "Ride misty highland trains through Ella, watch elephants in Yala, climb Sigiriya Rock, and unwind along Bentota's palm-fringed coast.",
    image:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Scenic Nine Arch Bridge and emerald tea hills in Ella, Sri Lanka",
    published: true,
    bestTimeToVisit: "December to April (west & south coasts) or May to September (east coast)",
    recommendedDuration: "5 Nights / 6 Days or 6 Nights / 7 Days",
    holidayTypes: ["family", "honeymoon", "adventure", "group"],
    overview: [
      "Compact yet wonderfully diverse, Sri Lanka offers an extraordinary variety of landscapes within a few hours' drive. Misty colonial tea estates, dramatic rock fortresses, serene Buddhist temples, wild elephant safaris, and warm southern beaches all fit effortlessly into a single week.",
      "Its close proximity to India and warm hospitality make it a natural choice for relaxed family holidays, scenic honeymoons, and quick international getaways.",
    ],
    whyVisit: [
      "Scenic highland train ride from Kandy or Nuwara Eliya to Ella.",
      "Rich wildlife spotting at Yala, Udawalawe, or Minneriya National Park.",
      "UNESCO heritage sites including Sigiriya Rock Fortress and Galle Fort.",
      "Short direct flights from India with easy e-visa access.",
    ],
    attractions: [
      {
        name: "Sigiriya Rock Fortress",
        description:
          "A towering ancient citadel rising dramatically above lush jungle plains.",
      },
      {
        name: "Kandy & Temple of the Tooth",
        description:
          "Cultural capital framed by misty hills and a tranquil central lake.",
      },
      {
        name: "Nuwara Eliya & Ella",
        description:
          "Rolling emerald tea plantations, waterfalls, and the iconic Nine Arch Bridge.",
      },
      {
        name: "Bentota & Galle Fort",
        description:
          "Calm coastal resorts paired with Dutch-colonial sea ramparts and boutique cafés.",
      },
    ],
    experiences: [
      "Panoramic train journey through hill-country tea estates",
      "Morning wildlife safari for wild elephants and leopards",
      "Coastal sunset stroll along Galle Fort's historic walls",
      "Fresh Ceylon tea tasting at a working hill plantation",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrive Colombo & Drive to Kandy",
        description:
          "Journey inland to Kandy, visiting the Temple of the Sacred Tooth Relic by evening.",
      },
      {
        day: 2,
        title: "Kandy to Nuwara Eliya",
        description:
          "Drive past waterfalls and misty tea gardens into Little England's cool hill station.",
      },
      {
        day: 3,
        title: "Scenic Train to Ella",
        description:
          "Board the famed highland train across viaducts and tea slopes to Ella.",
      },
      {
        day: 4,
        title: "Drive to Bentota Coast",
        description:
          "Head toward the golden southwest coast and unwind by the Indian Ocean.",
      },
      {
        day: 5,
        title: "Galle Fort & Madu River",
        description:
          "Take a mangrove boat safari and explore historic Galle Fort before sunset.",
      },
      {
        day: 6,
        title: "Colombo & Departure",
        description:
          "Short city orientation in Colombo before transferring to the airport.",
      },
    ],
    relatedDestinations: ["maldives", "bali", "thailand", "vietnam"],
    faqs: [
      {
        question: "Is Sri Lanka suitable for a short 5-day trip?",
        answer:
          "Yes, a well-paced route covering Kandy, Nuwara Eliya, Bentota, and Colombo fits comfortably in 4 to 5 nights.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Sri Lanka tour packages. Please share available itineraries.",
    seoTitle: "Sri Lanka Tour Packages — Kandy, Ella & Bentota | Travel Gurukuls",
    seoDescription:
      "Explore Sri Lanka's tea hills, heritage sites, wildlife safaris, and beaches with custom holiday packages from Travel Gurukuls.",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    country: "Vietnam",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Emerald bays, lantern-lit towns, and evocative heritage.",
    shortDescription:
      "Cruise overnight amid Ha Long Bay's limestone islets, stroll Hoi An's golden lanterns, and discover Hanoi, Da Nang, and Ho Chi Minh City.",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Emerald waters and towering limestone islands in Ha Long Bay, Vietnam",
    published: true,
    bestTimeToVisit: "February to April and October to December (balanced regional weather)",
    recommendedDuration: "6 Nights / 7 Days or 7 Nights / 8 Days",
    holidayTypes: ["group", "adventure", "honeymoon", "family"],
    overview: [
      "Vietnam unfolds like a ribbon of remarkable contrasts along the South China Sea. In the north, Hanoi's French-colonial boulevards and aromatic coffee houses lead out to the silent emerald limestone peaks of Ha Long Bay.",
      "Central Vietnam charms with Da Nang's sweeping coastline, Ba Na Hills' Golden Bridge, and the lantern-glowing heritage town of Hoi An, while the south pulses with Ho Chi Minh City's vibrant energy.",
    ],
    whyVisit: [
      "Overnight cruise experiences amidst Ha Long Bay's UNESCO karst scenery.",
      "Charming UNESCO town of Hoi An illuminated nightly by silk lanterns.",
      "Fresh, aromatic cuisine and thriving specialty coffee culture.",
      "Great value across boutique stays, cruises, and private guided tours.",
    ],
    attractions: [
      {
        name: "Ha Long Bay",
        description:
          "Over a thousand limestone pillars rising from tranquil emerald waters.",
      },
      {
        name: "Hoi An Ancient Town",
        description:
          "Ochre merchant houses, tailored boutiques, and lantern-lit riverside evenings.",
      },
      {
        name: "Da Nang & Ba Na Hills",
        description:
          "Sweeping sandy beaches paired with the iconic mountain Golden Bridge.",
      },
      {
        name: "Hanoi Old Quarter",
        description:
          "Tree-lined lakes, bustling historic lanes, and serene water puppet traditions.",
      },
    ],
    experiences: [
      "Overnight bay cruise with kayaking and sunrise tai chi",
      "Releasing paper lanterns along Hoi An's riverfront",
      "Riding the scenic cable car up to Ba Na Hills Golden Bridge",
      "Trying authentic egg coffee in Hanoi's Old Quarter",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Hanoi",
        description:
          "Check in and wander around Hoan Kiem Lake and the atmospheric Old Quarter.",
      },
      {
        day: 2,
        title: "Hanoi Heritage & Ninh Binh",
        description:
          "Optional sampan boat ride through Ninh Binh's dramatic river caves and karst hills.",
      },
      {
        day: 3,
        title: "Ha Long Bay Overnight Cruise",
        description:
          "Embark on a scenic bay cruise with cave exploration, kayaking, and sunset deck dining.",
      },
      {
        day: 4,
        title: "Fly to Da Nang & Hoi An",
        description:
          "Disembark, fly south to Da Nang, and spend an enchanting lantern-lit evening in Hoi An.",
      },
      {
        day: 5,
        title: "Ba Na Hills & Golden Bridge",
        description:
          "Ascend by cable car to stroll the famed Golden Bridge and mountain gardens.",
      },
      {
        day: 6,
        title: "Hoi An Coast or Ho Chi Minh City",
        description:
          "Enjoy relaxed beach time or extend onward to explore southern Vietnam.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Transfer to the airport for your flight home.",
      },
    ],
    relatedDestinations: ["thailand", "bali", "singapore", "sri-lanka"],
    faqs: [
      {
        question: "Is e-visa required for Vietnam?",
        answer:
          "Yes, Indian travellers typically apply for a Vietnam e-visa online ahead of travel. We guide you through the required document checklist.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Vietnam tour packages (Hanoi, Ha Long Bay, Da Nang, Hoi An).",
    seoTitle: "Vietnam Tour Packages — Ha Long Bay, Hanoi & Da Nang | Travel Gurukuls",
    seoDescription:
      "Discover Vietnam with tailored packages covering Hanoi, Ha Long Bay cruises, Da Nang, and Hoi An from Travel Gurukuls.",
  },
  {
    slug: "italy",
    name: "Italy",
    country: "Italy",
    region: "europe",
    subRegion: "Europe",
    tagline: "Renaissance beauty, sunlit piazzas, and timeless Mediterranean craft.",
    shortDescription:
      "From Rome's ancient Colosseum and Venice's shimmering canals to Florence's art and the Amalfi Coast's cliffside villages.",
    image:
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic Roman Colosseum glowing in warm afternoon sunlight in Italy",
    published: true,
    bestTimeToVisit: "April to June and September to October",
    recommendedDuration: "7 Nights / 8 Days",
    holidayTypes: ["honeymoon", "luxury", "family"],
    overview: [
      "Italy is a feast for the senses—where every cobblestone turn reveals a fountain, a frescoed chapel, an inviting trattoria, or a sweeping coastal horizon. High-speed trains stitch together Rome, Florence, and Venice with effortless grace.",
      "Whether celebrating a honeymoon along Lake Como and the Amalfi Coast or exploring history with family, Italy rewards unhurried days and lingering evenings.",
    ],
    whyVisit: [
      "Unrivalled artistic and architectural treasures in Rome, Florence, and Venice.",
      "Effortless high-speed rail connections across classic Italian cities.",
      "World-beloved culinary traditions, artisanal gelato, and café culture.",
      "Stunning coastal extensions to Amalfi, Capri, or Lake Como.",
    ],
    attractions: [
      {
        name: "Colosseum & Vatican City, Rome",
        description:
          "Monumental testaments to Imperial Rome and Renaissance mastery.",
      },
      {
        name: "Venice Grand Canal",
        description:
          "Floating palazzi, timeless stone bridges, and tranquil back-canal lanes.",
      },
      {
        name: "Florence Duomo & Tuscany",
        description:
          "Cradle of the Renaissance framed by rolling cypress-lined hills.",
      },
      {
        name: "Amalfi Coast",
        description:
          "Pastel cliffside towns tumbling toward the luminous Tyrrhenian Sea.",
      },
    ],
    experiences: [
      "Evening gondola or vaporetto glide along Venice's canals",
      "Guided tour of the Colosseum and Roman Forum",
      "Sunset aperitivo overlooking Rome's Piazza Navona",
      "Scenic Tuscan countryside excursion from Florence",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Rome",
        description:
          "Check in and take an evening stroll past Trevi Fountain and the Spanish Steps.",
      },
      {
        day: 2,
        title: "Ancient Rome",
        description:
          "Explore the Colosseum, Roman Forum, and historic Pantheon district.",
      },
      {
        day: 3,
        title: "Vatican & Train to Florence",
        description:
          "Morning visit to Vatican Museums before a high-speed train north to Florence.",
      },
      {
        day: 4,
        title: "Florence & Ponte Vecchio",
        description:
          "Admire the Duomo, Uffizi exteriors, and golden sunset views from Piazzale Michelangelo.",
      },
      {
        day: 5,
        title: "Tuscany Day Trip",
        description:
          "Optional excursion through Siena, San Gimignano, and Pisa.",
      },
      {
        day: 6,
        title: "Train to Venice",
        description:
          "Arrive in Venice, ride the Grand Canal, and visit St. Mark's Square.",
      },
      {
        day: 7,
        title: "Venetian Islands & Leisure",
        description:
          "Discover Murano glassmaking and Burano's colourful waterfront lanes.",
      },
      {
        day: 8,
        title: "Departure",
        description:
          "Transfer to Venice airport for your journey home.",
      },
    ],
    relatedDestinations: ["france", "switzerland", "greece", "united-kingdom"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Italy tour packages covering Rome, Florence, and Venice.",
    seoTitle: "Italy Tour Packages — Rome, Florence & Venice | Travel Gurukuls",
    seoDescription:
      "Plan a classic Italian holiday across Rome, Venice, Florence, and Tuscany with custom itineraries from Travel Gurukuls.",
  },
  {
    slug: "egypt",
    name: "Egypt",
    country: "Egypt",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Timeless pyramids, golden river horizons, and ancient wonder.",
    shortDescription:
      "Stand before the Great Pyramids of Giza, sail the storied Nile between Luxor and Aswan, and discover Cairo's historic bazaars.",
    image:
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Great Pyramids of Giza rising across sunlit desert sands in Egypt",
    published: true,
    bestTimeToVisit: "October to April (comfortable daytime sightseeing temperatures)",
    recommendedDuration: "5 Nights / 6 Days or 7 Nights / 8 Days",
    holidayTypes: ["adventure", "group", "family"],
    overview: [
      "Egypt offers a journey unlike anywhere else on earth, where five millennia of civilization rise straight out of golden desert sands and lush Nile riverbanks.",
      "Pair Cairo's Great Pyramids and Grand Egyptian Museum with a serene Nile cruise linking the monumental temples of Luxor, Edfu, Kom Ombo, and Aswan.",
    ],
    whyVisit: [
      "Iconic Pyramids of Giza, Great Sphinx, and Grand Egyptian Museum.",
      "Unforgettable Nile River cruising past ancient temple complexes.",
      "Dramatic Red Sea resorts like Hurghada or Sharm El Sheikh for beach extensions.",
      "Evocative culture, warm hospitality, and memorable desert sunsets.",
    ],
    attractions: [
      {
        name: "Great Pyramids & Sphinx of Giza",
        description:
          "The last standing wonder of the ancient world rising majestically above Cairo.",
      },
      {
        name: "Luxor & Valley of the Kings",
        description:
          "Colossal Karnak Temple columns and ornate pharaonic royal tombs.",
      },
      {
        name: "Aswan & Abu Simbel",
        description:
          "Tranquil granite river islands and Ramses II's breathtaking carved cliff temples.",
      },
      {
        name: "Khan El Khalili Bazaar",
        description:
          "Cairo's lively centuries-old market of brass lanterns, spices, and cafés.",
      },
    ],
    experiences: [
      "3-night or 4-night scenic Nile River cruise",
      "Sound and light show at the Pyramids or Karnak Temple",
      "Traditional felucca sailboat glide at sunset in Aswan",
      "Optional hot-air balloon ride over Luxor's West Bank",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Cairo",
        description:
          "Arrive in Cairo, check in, and enjoy an optional evening Nile dinner cruise.",
      },
      {
        day: 2,
        title: "Giza Pyramids & Cairo Heritage",
        description:
          "Visit the Great Pyramids, Sphinx, Grand Egyptian Museum, and Khan El Khalili Bazaar.",
      },
      {
        day: 3,
        title: "Fly to Aswan & Embark Cruise",
        description:
          "Visit Philae Temple and board your Nile cruise ship with sunset deck views.",
      },
      {
        day: 4,
        title: "Kom Ombo & Edfu Temples",
        description:
          "Sail north along the Nile visiting riverside temples framed by palm groves.",
      },
      {
        day: 5,
        title: "Luxor East & West Bank",
        description:
          "Explore Karnak Temple, Luxor Temple, and the storied Valley of the Kings.",
      },
      {
        day: 6,
        title: "Return to Cairo & Departure",
        description:
          "Disembark and fly back to Cairo for your onward journey home.",
      },
    ],
    relatedDestinations: ["dubai", "turkey", "greece", "south-africa"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Egypt Discovery Tour packages with Cairo and a Nile cruise.",
    seoTitle: "Egypt Tour Packages — Cairo, Pyramids & Nile Cruise | Travel Gurukuls",
    seoDescription:
      "Explore Cairo, the Great Pyramids of Giza, Luxor, Aswan, and a scenic Nile cruise with Travel Gurukuls.",
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    country: "Mauritius",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Lagoon beaches, volcanic peaks, and effortless island warmth.",
    shortDescription:
      "Unwind on powder-white coral shores, cruise to Île aux Cerfs, and explore lush waterfalls and colourful volcanic earth.",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Clear turquoise lagoon and lush volcanic peaks in Mauritius",
    published: true,
    bestTimeToVisit: "May to December (cool, dry, sunny coastal weather)",
    recommendedDuration: "5 Nights / 6 Days or 6 Nights / 7 Days",
    holidayTypes: ["honeymoon", "family", "luxury"],
    overview: [
      "Mauritius blends serene Indian Ocean resort living with lush volcanic interiors, botanical gardens, and lively Creole heritage. Calm reef-protected lagoons make it wonderful for swimming, snorkelling, and family beach days.",
      "Unlike private-island-only destinations, Mauritius invites you to explore beyond your resort—from dramatic Le Morne cliffs to Chamarel's seven-coloured earth and breezy catamaran sails.",
    ],
    whyVisit: [
      "Reef-sheltered turquoise lagoons ideal for both couples and children.",
      "Easy visa-on-arrival access and welcoming Indian-influenced warmth.",
      "Memorable day trips combining waterfalls, volcanic craters, and island cruises.",
      "Outstanding resort variety across north, east, and southwest coasts.",
    ],
    attractions: [
      {
        name: "Île aux Cerfs",
        description:
          "A postcard lagoon island reached by boat, famed for white sand and water sports.",
      },
      {
        name: "Chamarel Seven Coloured Earth",
        description:
          "Unique undulating volcanic dunes alongside dramatic Chamarel Waterfall.",
      },
      {
        name: "Le Morne Brabant",
        description:
          "A dramatic UNESCO-listed coastal monolith overlooking shallow emerald water.",
      },
      {
        name: "Pamplemousses Botanical Garden",
        description:
          "Historic gardens celebrated for giant water lilies and tropical palms.",
      },
    ],
    experiences: [
      "Full-day catamaran cruise with BBQ lunch to Île aux Cerfs",
      "Sunset beach strolls on Belle Mare or Flic en Flac",
      "Scenic South Island tour with volcanic viewpoints",
      "Snorkelling or undersea walk in crystal-clear coral bays",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival & Coastal Resort Check-In",
        description:
          "Transfer to your beachfront resort and unwind beside the lagoon.",
      },
      {
        day: 2,
        title: "Île aux Cerfs Island Day",
        description:
          "Sail across turquoise waters for swimming, water activities, and beachside lunch.",
      },
      {
        day: 3,
        title: "North Island & Port Louis",
        description:
          "Visit Pamplemousses Botanical Garden, Caudan Waterfront, and coastal viewpoints.",
      },
      {
        day: 4,
        title: "South Island Scenic Tour",
        description:
          "Discover Trou aux Cerfs crater, Grand Bassin, and Chamarel Seven Coloured Earth.",
      },
      {
        day: 5,
        title: "Leisure Beach Day",
        description:
          "Enjoy spa time, complimentary resort water sports, or a relaxed sunset cruise.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Transfer to the airport after a final tropical breakfast.",
      },
    ],
    relatedDestinations: ["maldives", "south-africa", "bali", "greece"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Mauritius holiday and honeymoon packages.",
    seoTitle: "Mauritius Holiday & Honeymoon Packages | Travel Gurukuls",
    seoDescription:
      "Unwind in Mauritius with tailored beach resort packages, Île aux Cerfs cruises, and scenic island tours from Travel Gurukuls.",
  },
  {
    slug: "georgia",
    name: "Georgia",
    country: "Georgia",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Dramatic Caucasus peaks, storybook alleys, and warm hospitality.",
    shortDescription:
      "Discover Tbilisi's colourful balconies, Kazbegi's alpine monasteries, and sweeping mountain roads just a short flight away.",
    image:
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Colourful hillside architecture and Narikala fortress in Tbilisi, Georgia",
    published: true,
    bestTimeToVisit: "May to October (emerald peaks & pleasant city strolls)",
    recommendedDuration: "4 Nights / 5 Days or 5 Nights / 6 Days",
    holidayTypes: ["adventure", "group", "honeymoon"],
    overview: [
      "Tucked between the Greater Caucasus Mountains and the Black Sea, Georgia feels like a rewarding secret waiting to be discovered. Tbilisi's cobbled lanes, sulphur baths, and carved wooden balconies glow with character.",
      "Venture north along the dramatic Georgian Military Highway toward Kazbegi to stand beside Gergeti Trinity Church beneath soaring snow-dusted peaks.",
    ],
    whyVisit: [
      "Short flight time from India with striking European-meets-Caucasus scenery.",
      "Sweeping alpine panoramas around Kazbegi and Gudauri.",
      "Charming boutique hotels and memorable café culture in Old Tbilisi.",
      "Easy pairing with neighbouring Azerbaijan.",
    ],
    attractions: [
      {
        name: "Old Tbilisi & Narikala Fortress",
        description:
          "Cable-car views over terracotta rooftops, ancient churches, and riverfront lanes.",
      },
      {
        name: "Gergeti Trinity Church, Kazbegi",
        description:
          "An iconic hilltop chapel framed dramatically against Mount Kazbek.",
      },
      {
        name: "Mtskheta",
        description:
          "Georgia's ancient spiritual capital overlooking the confluence of two emerald rivers.",
      },
      {
        name: "Gudauri Viewpoint",
        description:
          "Sweeping alpine ridge vistas along the historic mountain highway.",
      },
    ],
    experiences: [
      "Cable-car ascent over Tbilisi's historic old town",
      "Full-day scenic mountain drive to Gudauri and Kazbegi",
      "Strolling wine-region valleys in Kakheti and Sighnaghi",
      "Exploring riverside cafés and sulphur bathhouses",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Tbilisi",
        description:
          "Check in and enjoy an atmospheric evening walk across the Bridge of Peace and Old Tbilisi.",
      },
      {
        day: 2,
        title: "Tbilisi City & Mtskheta",
        description:
          "Explore Narikala Fortress, Mother of Georgia, and ancient hilltop vistas at Mtskheta.",
      },
      {
        day: 3,
        title: "Kazbegi & Gudauri Mountains",
        description:
          "Drive the scenic Military Highway to Ananuri Fortress, Gudauri, and Gergeti Trinity Church.",
      },
      {
        day: 4,
        title: "Kakheti & Sighnaghi",
        description:
          "Day excursion to the romantic hilltop town of Sighnaghi overlooking Alazani Valley.",
      },
      {
        day: 5,
        title: "Leisure & Departure",
        description:
          "Pick up local keepsakes before transferring to Tbilisi airport.",
      },
    ],
    relatedDestinations: ["azerbaijan", "turkey", "dubai", "switzerland"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Georgia (Tbilisi & Kazbegi) tour packages.",
    seoTitle: "Georgia Tour Packages — Tbilisi & Kazbegi | Travel Gurukuls",
    seoDescription:
      "Explore Old Tbilisi, Kazbegi, Gudauri, and Mtskheta with customized Georgia holiday packages from Travel Gurukuls.",
  },
  {
    slug: "azerbaijan",
    name: "Azerbaijan",
    country: "Azerbaijan",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Caspian Sea boulevards, Flame Towers, and storied Silk Road lanes.",
    shortDescription:
      "Experience Baku's sleek contemporary skyline alongside its walled medieval Old City, mountain retreats in Gabala, and vibrant boulevards.",
    image:
      "https://images.unsplash.com/photo-1596306499317-8490232098fa?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Baku skyline and Flame Towers illuminated over the Caspian Sea in Azerbaijan",
    published: true,
    bestTimeToVisit: "April to June and September to October",
    recommendedDuration: "4 Nights / 5 Days",
    holidayTypes: ["group", "family", "honeymoon"],
    overview: [
      "Sitting along the Caspian Sea, Azerbaijan offers a striking dialogue between ancient Silk Road heritage and bold contemporary design. Baku's walled Old City sits moments away from the sweeping curves of the Heydar Aliyev Center and the glowing Flame Towers.",
      "Just outside the capital, forested mountain resorts in Gabala and natural geological wonders like Gobustan add rich variety to a compact, easy getaway.",
    ],
    whyVisit: [
      "Convenient short flights from Delhi with streamlined e-visa processing.",
      "Elegant mix of European-style boulevards and historic Old City charm.",
      "Scenic mountain escape to Gabala with cable cars and Nohur Lake.",
      "Popular for group trips, friends' getaways, and short couple breaks.",
    ],
    attractions: [
      {
        name: "Baku Old City (Icherisheher)",
        description:
          "UNESCO-listed walled quarter featuring the Maiden Tower and Shirvanshahs' Palace.",
      },
      {
        name: "Flame Towers & Highland Park",
        description:
          "Baku's luminous modern icon best admired from panoramic hilltop terraces at dusk.",
      },
      {
        name: "Heydar Aliyev Center",
        description:
          "Fluid architectural masterpiece celebrating contemporary culture and design.",
      },
      {
        name: "Gabala & Nohur Lake",
        description:
          "Peaceful pine-covered mountains, cable car peaks, and reflective alpine water.",
      },
    ],
    experiences: [
      "Evening walk along the breezy Caspian Sea Boulevard",
      "Cable-car ride overlooking forested peaks in Gabala",
      "Exploring Gobustan rock carvings and fire temples",
      "Evening views of illuminated Flame Towers from Highland Park",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Baku",
        description:
          "Transfer to your city hotel and stroll past Nizami Street and the Caspian Sea promenade.",
      },
      {
        day: 2,
        title: "Old City & Modern Baku",
        description:
          "Discover Icherisheher, Maiden Tower, Heydar Aliyev Center, and Highland Park at sunset.",
      },
      {
        day: 3,
        title: "Gabala Mountain Excursion",
        description:
          "Scenic drive to Gabala for Nohur Lake views and Tufandag mountain cable cars.",
      },
      {
        day: 4,
        title: "Absheron Peninsula & Gobustan",
        description:
          "Visit Ateshgah Fire Temple, Yanar Dag, and ancient petroglyphs around Gobustan.",
      },
      {
        day: 5,
        title: "Shopping & Departure",
        description:
          "Enjoy final café time or local shopping before flying home.",
      },
    ],
    relatedDestinations: ["georgia", "turkey", "dubai", "egypt"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Azerbaijan / Baku tour packages.",
    seoTitle: "Azerbaijan & Baku Tour Packages | Travel Gurukuls",
    seoDescription:
      "Discover Baku, Gabala, and the Caspian coast with customized Azerbaijan holiday packages from Travel Gurukuls.",
  },
  {
    slug: "australia",
    name: "Australia",
    country: "Australia",
    region: "oceania",
    subRegion: "Oceania",
    tagline: "Iconic harbours, golden coasts, and expansive natural wonders.",
    shortDescription:
      "Pair Sydney's sparkling harbour and Blue Mountains with Melbourne's laneways, Great Ocean Road drives, and sunlit coastal escapes.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Sydney Harbour Opera House and bridge reflecting twilight sky in Australia",
    published: true,
    bestTimeToVisit: "September to November and March to May",
    recommendedDuration: "9 Nights / 10 Days",
    holidayTypes: ["family", "adventure", "luxury"],
    overview: [
      "Australia feels wonderfully expansive and easygoing—a country of sparkling harbours, sunlit coastal roads, thriving café laneways, and remarkable wildlife found nowhere else on earth.",
      "A classic journey blends cosmopolitan Sydney and creative Melbourne with optional tropical escapes to Cairns and the Great Barrier Reef or golden beaches on the Gold Coast.",
    ],
    whyVisit: [
      "World-famous icons including Sydney Opera House and Harbour Bridge.",
      "Scenic Great Ocean Road coastal drive and Twelve Apostles.",
      "Welcoming family attractions, theme parks, and wildlife encounters.",
      "Distinctive seasons offering year-round regional travel options.",
    ],
    attractions: [
      {
        name: "Sydney Harbour & Bondi",
        description:
          "Sails of the Opera House paired with golden coastal cliff walks.",
      },
      {
        name: "Great Ocean Road",
        description:
          "One of the world's great coastal drives lined with limestone sea stacks.",
      },
      {
        name: "Blue Mountains",
        description:
          "Eucalyptus-misted canyons and the dramatic Three Sisters sandstone peaks.",
      },
      {
        name: "Great Barrier Reef",
        description:
          "A dazzling marine wonderland accessible from Cairns and the Whitsundays.",
      },
    ],
    experiences: [
      "Twilight harbour cruise passing Sydney Opera House",
      "Full-day Great Ocean Road tour from Melbourne",
      "Phillip Island little penguin parade at dusk",
      "Optional reef snorkelling excursion from Cairns",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrive in Sydney",
        description:
          "Check in and stroll around Circular Quay and Darling Harbour.",
      },
      {
        day: 2,
        title: "Sydney Icons & Bondi",
        description:
          "Explore the Opera House precinct, Harbour Bridge views, and Bondi Beach.",
      },
      {
        day: 3,
        title: "Blue Mountains Excursion",
        description:
          "Day trip to Scenic World, rainforest trails, and the Three Sisters.",
      },
      {
        day: 4,
        title: "Fly to Melbourne",
        description:
          "Discover Federation Square, street-art laneways, and Yarra River walks.",
      },
      {
        day: 5,
        title: "Great Ocean Road",
        description:
          "Scenic coastal journey past dramatic cliffs and the Twelve Apostles.",
      },
      {
        day: 6,
        title: "Phillip Island or Optional Reef Extension",
        description:
          "Witness evening wildlife along the coast or continue onward to Gold Coast / Cairns.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Transfer comfortably to the airport for your flight home.",
      },
    ],
    relatedDestinations: ["new-zealand", "singapore", "japan", "south-africa"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in Australia tour packages (Sydney, Melbourne, Gold Coast).",
    seoTitle: "Australia Tour Packages — Sydney & Melbourne | Travel Gurukuls",
    seoDescription:
      "Explore Sydney, Melbourne, the Great Ocean Road, and the Blue Mountains with custom Australia packages from Travel Gurukuls.",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    country: "New Zealand",
    region: "oceania",
    subRegion: "Oceania",
    tagline: "Glacial fjords, mirror lakes, and pure Southern Hemisphere wonder.",
    shortDescription:
      "Journey across dramatic alpine passes, Queenstown's lakeside adventure hub, Milford Sound's waterfalls, and Hobbiton's rolling hills.",
    image:
      "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Dramatic alpine mountains and mirror lake in New Zealand South Island",
    published: true,
    bestTimeToVisit: "November to April (mild summer/autumn road-trip season)",
    recommendedDuration: "9 Nights / 10 Days",
    holidayTypes: ["adventure", "honeymoon", "luxury"],
    overview: [
      "New Zealand feels sculpted for unhurried road trips and breathtaking horizons. Across two remarkable islands, volcanic geothermal parks give way to sheer glacial fjords, emerald farmland, and star-filled dark skies.",
      "Travellers typically explore Auckland and Rotorua in the North Island before heading south to Queenstown, Lake Tekapo, and Milford Sound.",
    ],
    whyVisit: [
      "Milford Sound fjord cruises framed by sheer cliffs and waterfalls.",
      "Queenstown's alpine scenery and optional soft-to-bold adventure experiences.",
      "Clear southern night skies around Lake Tekapo.",
      "Unforgettable self-drive or private-chauffeur scenic routes.",
    ],
    attractions: [
      {
        name: "Milford Sound",
        description:
          "A dramatic glacier-carved fjord often called one of the world's finest coastal sights.",
      },
      {
        name: "Queenstown & Lake Wakatipu",
        description:
          "An alpine resort town encircled by the Remarkables mountain range.",
      },
      {
        name: "Rotorua & Hobbiton",
        description:
          "Steaming geothermal valleys, Maori heritage, and iconic rolling pastures.",
      },
      {
        name: "Lake Tekapo",
        description:
          "Milky turquoise glacier water framed by lupins and alpine peaks.",
      },
    ],
    experiences: [
      "Scenic fjord cruise through Milford Sound",
      "Skyline Gondola sunset views above Queenstown",
      "Guided visit to Hobbiton Movie Set and Waitomo Glowworm Caves",
      "Stargazing beneath Mount John's dark-sky reserve",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrive in Auckland",
        description:
          "Settle in near the harbour and enjoy a relaxed waterfront evening.",
      },
      {
        day: 2,
        title: "Hobbiton & Rotorua",
        description:
          "Tour Hobbiton's rolling hills en route to Rotorua's geothermal wonders.",
      },
      {
        day: 3,
        title: "Fly to Queenstown",
        description:
          "Arrive on the South Island and ride the Skyline Gondola for alpine panoramas.",
      },
      {
        day: 4,
        title: "Milford Sound Day Cruise",
        description:
          "Journey along glacial valleys into Fiordland for an unforgettable boat cruise.",
      },
      {
        day: 5,
        title: "Queenstown Leisure & Arrowtown",
        description:
          "Explore historic Arrowtown, lakeside wineries, or optional jet-boat rides.",
      },
      {
        day: 6,
        title: "Mount Cook & Lake Tekapo",
        description:
          "Drive north past turquoise lakes and alpine peaks toward Christchurch.",
      },
      {
        day: 7,
        title: "Departure from Christchurch",
        description:
          "Enjoy a calm morning stroll before transferring to the airport.",
      },
    ],
    relatedDestinations: ["australia", "switzerland", "japan", "south-africa"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in New Zealand tour packages covering North and South Islands.",
    seoTitle: "New Zealand Tour Packages — Queenstown & Milford Sound | Travel Gurukuls",
    seoDescription:
      "Experience Auckland, Rotorua, Queenstown, Milford Sound, and Lake Tekapo with custom New Zealand itineraries from Travel Gurukuls.",
  },
  {
    slug: "south-africa",
    name: "South Africa",
    country: "South Africa",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Wild savannah horizons, dramatic coastlines, and vibrant cities.",
    shortDescription:
      "Combine Table Mountain and the scenic Garden Route with unforgettable Big Five wildlife safaris in Kruger National Park.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Golden savannah wildlife safari view in South Africa at sunrise",
    published: true,
    bestTimeToVisit: "May to September (prime wildlife viewing) or October to March (Cape Town sun)",
    recommendedDuration: "7 Nights / 8 Days or 9 Nights / 10 Days",
    holidayTypes: ["adventure", "family", "luxury", "honeymoon"],
    overview: [
      "South Africa packs remarkable diversity into one sweeping journey: cosmopolitan Cape Town beneath flat-topped Table Mountain, penguin-dotted coastal peninsulas, the forested lagoons of the Garden Route, and dawn game drives across Kruger's wildlife reserves.",
      "It appeals deeply to families, couples, and photographers eager to pair thrilling outdoor encounters with boutique lodges and gracious hospitality.",
    ],
    whyVisit: [
      "Classic Big Five safari opportunities across private reserves and Kruger.",
      "Cape Town's dramatic meeting of mountain, vineyard, and ocean.",
      "Scenic coastal Garden Route towns like Knysna and Plettenberg Bay.",
      "Remarkable blend of adventure, scenery, and comfort.",
    ],
    attractions: [
      {
        name: "Table Mountain & Cape Town",
        description:
          "Cable-car vistas soaring over twin oceans and the V&A Waterfront.",
      },
      {
        name: "Cape Peninsula & Boulders Beach",
        description:
          "Dramatic cliffs at Cape Point and wild coastal penguin colonies.",
      },
      {
        name: "Kruger National Park",
        description:
          "World-renowned savannah ecosystems home to lions, elephants, and giraffes.",
      },
      {
        name: "Knysna & Garden Route",
        description:
          "Lagoon viewpoints, coastal forests, and tranquil seaside drives.",
      },
    ],
    experiences: [
      "Dawn and dusk open-vehicle wildlife game drives",
      "Cape Point coastal drive along Chapman's Peak",
      "Sunset lagoon cruise in Knysna",
      "Boutique safari lodge stay overlooking the bushveld",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in Cape Town",
        description:
          "Check in and enjoy relaxed views around the V&A Waterfront.",
      },
      {
        day: 2,
        title: "Table Mountain & City",
        description:
          "Ascend Table Mountain (weather permitting) and explore colourful Bo-Kaap lanes.",
      },
      {
        day: 3,
        title: "Cape Peninsula & Penguins",
        description:
          "Drive Chapman's Peak to Cape of Good Hope and Boulders Beach penguins.",
      },
      {
        day: 4,
        title: "Fly to Safari Lodge",
        description:
          "Travel toward Kruger or a private reserve for your afternoon game drive.",
      },
      {
        day: 5,
        title: "Full-Day Wildlife Safari",
        description:
          "Head out at sunrise and golden hour in search of the Big Five.",
      },
      {
        day: 6,
        title: "Scenic Return via Johannesburg",
        description:
          "Morning bush walk or drive before flying to Johannesburg for departure.",
      },
    ],
    relatedDestinations: ["mauritius", "egypt", "australia", "new-zealand"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in South Africa tour packages with Cape Town and wildlife safari.",
    seoTitle: "South Africa Tour Packages — Cape Town & Safari | Travel Gurukuls",
    seoDescription:
      "Plan a thrilling South Africa holiday combining Cape Town, Table Mountain, Garden Route, and Kruger safari with Travel Gurukuls.",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    country: "United Kingdom",
    region: "europe",
    subRegion: "Europe",
    tagline: "Royal heritage, literary landscapes, and vibrant cosmopolitan energy.",
    shortDescription:
      "Experience London's iconic Thames landmarks, historic university towns, and the dramatic lochs and castles of Scotland.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "London Tower Bridge and River Thames skyline at twilight",
    published: true,
    bestTimeToVisit: "May to September (long sunlit days and lush countryside)",
    recommendedDuration: "6 Nights / 7 Days or 8 Nights / 9 Days",
    holidayTypes: ["family", "group", "luxury"],
    overview: [
      "The United Kingdom pairs centuries of royal history with creative modern flair. London's leafy parks, iconic red buses, world-class free museums, and West End theatres captivate travellers of every generation.",
      "Venture north by rail to discover Edinburgh's volcanic castle silhouette, Scottish Highlands lochs, Bath's honey-stone crescents, and storybook Cotswolds villages.",
    ],
    whyVisit: [
      "Classic London landmarks alongside effortless rail day trips.",
      "Dramatic Scottish Highlands scenery and historic Edinburgh.",
      "Family-friendly attractions including Warner Bros. Studio Tour and museums.",
      "Seamless Eurostar rail link directly onward to Paris.",
    ],
    attractions: [
      {
        name: "Tower Bridge & Tower of London",
        description:
          "Historic Thames icons guarding centuries of royal stories and crown jewels.",
      },
      {
        name: "Buckingham Palace & Westminster",
        description:
          "Big Ben, Westminster Abbey, and Hyde Park framed in grand royal avenues.",
      },
      {
        name: "Edinburgh Castle & Royal Mile",
        description:
          "Cobbled Scottish lanes ascending toward sweeping volcanic ridge views.",
      },
      {
        name: "Oxford, Bath & Stonehenge",
        description:
          "Timeless stone architecture and mysterious ancient circles.",
      },
    ],
    experiences: [
      "Evening River Thames cruise past illuminated landmarks",
      "West End theatre night in London",
      "Scenic rail trip from London to Edinburgh",
      "Day excursion through the Cotswolds or Lake District",
    ],
    suggestedItinerary: [
      {
        day: 1,
        title: "Arrival in London",
        description:
          "Check in and take a gentle walk around South Bank and the London Eye.",
      },
      {
        day: 2,
        title: "Royal London",
        description:
          "See Buckingham Palace, Westminster Abbey, Big Ben, Trafalgar Square, and Hyde Park.",
      },
      {
        day: 3,
        title: "Tower Bridge & British Museum",
        description:
          "Explore the Tower of London, Borough Market, and world-renowned museum halls.",
      },
      {
        day: 4,
        title: "Windsor, Bath & Stonehenge",
        description:
          "Enjoy a classic full-day excursion into the English countryside.",
      },
      {
        day: 5,
        title: "Train to Edinburgh",
        description:
          "Ride north to Scotland's capital and wander the historic Royal Mile.",
      },
      {
        day: 6,
        title: "Edinburgh Castle & Highlands Option",
        description:
          "Visit Edinburgh Castle or embark on a scenic Highlands loch excursion.",
      },
      {
        day: 7,
        title: "Departure",
        description:
          "Transfer to the airport for your flight home.",
      },
    ],
    relatedDestinations: ["france", "switzerland", "italy", "greece"],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in United Kingdom / London & Scotland tour packages.",
    seoTitle: "UK Tour Packages — London & Scotland | Travel Gurukuls",
    seoDescription:
      "Plan a tailored UK holiday covering London, Windsor, Bath, Edinburgh, and the Scottish Highlands with Travel Gurukuls.",
  },
];
