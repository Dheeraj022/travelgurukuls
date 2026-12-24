import type { Destination, RegionSlug } from "@/types";
import { publishedDestinations } from "./destinations-published";

/**
 * Additional requested catalogue destinations.
 *
 * Kept with `published: false` until full, unique editorial copy is approved
 * so the website showcases the complete directory without generating thin or
 * duplicate SEO pages. Visitors can still click "Enquire Now" or WhatsApp for
 * any of these destinations.
 */
const directoryOnlyDestinations: Destination[] = [
  // South Asia
  {
    slug: "nepal",
    name: "Nepal",
    region: "south-asia",
    subRegion: "South Asia",
    tagline: "Himalayan peaks, sacred temples, and serene lake valleys.",
    shortDescription:
      "Explore Kathmandu's heritage squares, Pokhara's Annapurna reflections, and peaceful mountain retreats.",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Snow-capped Himalayan peaks and prayer flags in Nepal",
    published: false,
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    region: "south-asia",
    subRegion: "South Asia",
    tagline: "Cliffside monasteries, pine valleys, and timeless calm.",
    shortDescription:
      "Journey through Thimphu, Punakha, and Paro toward the iconic Tiger's Nest monastery.",
    image:
      "https://images.unsplash.com/photo-1553856622-d1b352e9a211?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Tiger's Nest monastery perched on a misty cliff in Bhutan",
    published: false,
  },

  // Southeast Asia
  {
    slug: "indonesia",
    name: "Indonesia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Volcanic islands, coral reefs, and rich archipelago heritage.",
    shortDescription:
      "Beyond Bali, discover Java's ancient temples, Lombok's tranquil shores, and Komodo's rugged islands.",
    image:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Lush coastal cliff and emerald sea in Indonesia",
    published: false,
  },
  {
    slug: "bangkok",
    name: "Bangkok",
    country: "Thailand",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Golden river temples, vibrant markets, and skyline dining.",
    shortDescription:
      "Thailand's dynamic capital blending royal palaces, Chao Phraya cruises, and energetic shopping avenues.",
    image:
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Illuminated golden temples along the river in Bangkok",
    published: false,
  },
  {
    slug: "phuket",
    name: "Phuket",
    country: "Thailand",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Sunset beaches, resort comfort, and Andaman island cruises.",
    shortDescription:
      "Gateway to Phi Phi and Phang Nga Bay with lively coastlines and charming Old Town lanes.",
    image:
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Turquoise cove and golden beach in Phuket, Thailand",
    published: false,
  },
  {
    slug: "krabi",
    name: "Krabi",
    country: "Thailand",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Dramatic limestone cliffs and tranquil emerald bays.",
    shortDescription:
      "A serene Andaman escape famed for Railay Beach, Four Islands cruises, and sunset longtail boats.",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Longtail boats on clear water framed by cliffs in Krabi",
    published: false,
  },
  {
    slug: "pattaya",
    name: "Pattaya",
    country: "Thailand",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Coastal getaways, coral islands, and lively entertainment.",
    shortDescription:
      "An easy pairing with Bangkok offering Sanctuary of Truth, Coral Island, and family attractions.",
    image:
      "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunny coastal skyline and bay views in Pattaya, Thailand",
    published: false,
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Twin towers, misty highlands, and tropical island bays.",
    shortDescription:
      "Combine Kuala Lumpur's skyline with Genting Highlands, Penang heritage, and Langkawi beaches.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Petronas Twin Towers shining at night in Kuala Lumpur, Malaysia",
    published: false,
  },
  {
    slug: "kuala-lumpur",
    name: "Kuala Lumpur",
    country: "Malaysia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Iconic twin towers, vibrant street food, and Batu Caves.",
    shortDescription:
      "A lively modern hub blending heritage quarters, shopping promenades, and day trips to Genting.",
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Kuala Lumpur city skyline with illuminated Petronas Towers",
    published: false,
  },
  {
    slug: "langkawi",
    name: "Langkawi",
    country: "Malaysia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Rainforest sky bridges, mangrove cruises, and calm coves.",
    shortDescription:
      "Malaysia's jewel archipelago celebrated for sunset beaches and relaxing island resorts.",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Tropical island bay surrounded by green hills in Langkawi",
    published: false,
  },
  {
    slug: "hanoi",
    name: "Hanoi",
    country: "Vietnam",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "French-colonial charm, tree-lined lakes, and artisan cafés.",
    shortDescription:
      "Gateway to Ha Long Bay and Ninh Binh, alive with centuries-old Old Quarter energy.",
    image:
      "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Scenic lakeside street and historic architecture in Hanoi",
    published: false,
  },
  {
    slug: "ho-chi-minh-city",
    name: "Ho Chi Minh City",
    country: "Vietnam",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Historic boulevards, Mekong delta tours, and lively cafés.",
    shortDescription:
      "Southern Vietnam's bustling cultural centre linking Cu Chi Tunnels and lush Mekong waterways.",
    image:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Twilight city skyline along the Saigon River in Ho Chi Minh City",
    published: false,
  },
  {
    slug: "da-nang",
    name: "Da Nang",
    country: "Vietnam",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Golden bridges, sandy coastlines, and nearby lantern towns.",
    shortDescription:
      "Coastal resort gateway to Ba Na Hills, Marble Mountains, and enchanting Hoi An.",
    image:
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Golden Bridge held by giant stone hands in Ba Na Hills, Da Nang",
    published: false,
  },
  {
    slug: "cambodia",
    name: "Cambodia",
    region: "southeast-asia",
    subRegion: "Southeast Asia",
    tagline: "Ancient jungle temples and serene sunrise reflections.",
    shortDescription:
      "Stand in awe before Angkor Wat in Siem Reap and discover warm Cambodian hospitality.",
    image:
      "https://images.unsplash.com/photo-1600100397608-f010e589b372?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunrise reflection over ancient Angkor Wat temple in Cambodia",
    published: false,
  },

  // Middle East & Caucasus
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    country: "United Arab Emirates",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Grand white marble domes, Louvre art, and Yas Island thrills.",
    shortDescription:
      "Refined Emirati capital famed for Sheikh Zayed Grand Mosque, coastal lagoons, and family parks.",
    image:
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "White marble arches of Sheikh Zayed Grand Mosque in Abu Dhabi",
    published: false,
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Dubai skylines, Abu Dhabi culture, and coastal desert retreats.",
    shortDescription:
      "Custom multi-emirate itineraries blending city luxury, family adventure, and Arabian dunes.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Panoramic skyline of the United Arab Emirates at dusk",
    published: false,
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Sculptural museums, waterfront corniche, and inland desert seas.",
    shortDescription:
      "Discover Doha's Museum of Islamic Art, Souq Waqif lanterns, and sleek luxury stopovers.",
    image:
      "https://images.unsplash.com/photo-1567443024551-f3e3cc2be870?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Doha skyline reflecting across calm Persian Gulf water in Qatar",
    published: false,
  },
  {
    slug: "oman",
    name: "Oman",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Emerald wadis, coastal forts, and serene desert horizons.",
    shortDescription:
      "Authentic Arabian beauty around Muscat, Jebel Akhdar mountains, and Wahiba Sands.",
    image:
      "https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Golden desert dunes and rugged mountain ridges in Oman",
    published: false,
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    region: "middle-east-caucasus",
    subRegion: "Middle East",
    tagline: "Ancient desert canyons, AlUla heritage, and Red Sea horizons.",
    shortDescription:
      "Explore dramatic sandstone formations, Diriyah history, and contemporary Riyadh.",
    image:
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Monumental sandstone desert rock formations in AlUla, Saudi Arabia",
    published: false,
  },
  {
    slug: "baku",
    name: "Baku",
    country: "Azerbaijan",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Walled Silk Road heritage beside sleek Caspian architecture.",
    shortDescription:
      "Azerbaijan's breezy coastal capital of Flame Towers, Old City lanes, and café boulevards.",
    image:
      "https://images.unsplash.com/photo-1596306499317-8490232098fa?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Illuminated Flame Towers and Caspian Sea waterfront in Baku",
    published: false,
  },
  {
    slug: "tbilisi",
    name: "Tbilisi",
    country: "Georgia",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Carved wooden balconies, sulphur baths, and hilltop fortresses.",
    shortDescription:
      "A warm, photogenic crossroads capital linking Europe and the Caucasus mountains.",
    image:
      "https://images.unsplash.com/photo-1565008576549-57569a49371d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Historic rooftops and fortress overlooking Tbilisi, Georgia",
    published: false,
  },
  {
    slug: "istanbul",
    name: "Istanbul",
    country: "Turkey",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Minarets, grand bazaars, and Bosphorus ferry crossings.",
    shortDescription:
      "Where Europe meets Asia in soaring Ottoman domes, waterfront palaces, and lively cafés.",
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sunset silhouette of historic mosques along the Bosphorus in Istanbul",
    published: false,
  },
  {
    slug: "cappadocia",
    name: "Cappadocia",
    country: "Turkey",
    region: "middle-east-caucasus",
    subRegion: "Caucasus",
    tagline: "Dawn balloons drifting over carved valleys and cave suites.",
    shortDescription:
      "Unforgettable volcanic landscapes, boutique cave hotels, and panoramic sunrise ridges.",
    image:
      "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Hot air balloons floating over Cappadocia fairy chimneys at dawn",
    published: false,
  },

  // Europe
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    region: "europe",
    subRegion: "Europe",
    tagline: "Illuminated boulevards, iconic art, and Seine-side romance.",
    shortDescription:
      "Classic Parisian escapes featuring the Eiffel Tower, Louvre, Montmartre, and Versailles.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Eiffel Tower and Parisian boulevards glowing at sunset",
    published: false,
  },
  {
    slug: "rome",
    name: "Rome",
    country: "Italy",
    region: "europe",
    subRegion: "Europe",
    tagline: "Imperial ruins, sunlit piazzas, and timeless Italian warmth.",
    shortDescription:
      "Walk past the Colosseum, Trevi Fountain, Vatican Museums, and vibrant Trastevere lanes.",
    image:
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Colosseum illuminated in warm golden afternoon light in Rome",
    published: false,
  },
  {
    slug: "venice",
    name: "Venice",
    country: "Italy",
    region: "europe",
    subRegion: "Europe",
    tagline: "Shimmering canals, arched stone bridges, and tranquil lagoons.",
    shortDescription:
      "A storybook floating city of gondolas, St. Mark's Square, and Murano artisans.",
    image:
      "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Grand Canal and historic waterfront palazzi in Venice, Italy",
    published: false,
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    region: "europe",
    subRegion: "Europe",
    tagline: "Cobalt domes, caldera sunsets, and cliffside serenity.",
    shortDescription:
      "Iconic Aegean island escape celebrated for Oia views, boutique suites, and catamaran sails.",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Whitewashed cliffside homes overlooking the sea in Santorini",
    published: false,
  },
  {
    slug: "spain",
    name: "Spain",
    region: "europe",
    subRegion: "Europe",
    tagline: "Architectural flair, coastal sunshine, and vibrant plazas.",
    shortDescription:
      "From Barcelona's Gaudi wonders and Madrid's museums to Andalusia's Moorish courtyards.",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Architectural skyline and avenues of Barcelona, Spain",
    published: false,
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    country: "Spain",
    region: "europe",
    subRegion: "Europe",
    tagline: "Gaudi mosaics, Mediterranean beaches, and lively boulevards.",
    shortDescription:
      "Vibrant Catalan capital pairing Sagrada Familia with Gothic lanes and coastal light.",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Aerial view of Barcelona city grid and Mediterranean coast",
    published: false,
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    region: "europe",
    subRegion: "Europe",
    tagline: "Canal-lined towns, spring tulip fields, and iconic windmills.",
    shortDescription:
      "Explore Amsterdam's museum quarter, Zaanse Schans windmills, and scenic cycling lanes.",
    image:
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Historic canal houses reflecting in Amsterdam waterway, Netherlands",
    published: false,
  },
  {
    slug: "amsterdam",
    name: "Amsterdam",
    country: "Netherlands",
    region: "europe",
    subRegion: "Europe",
    tagline: "Gabled canal houses, world-class art, and effortless charm.",
    shortDescription:
      "Cruise UNESCO canals, stroll Keukenhof gardens in spring, and explore vibrant cafés.",
    image:
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Scenic bridge and gabled houses along canal in Amsterdam",
    published: false,
  },
  {
    slug: "germany",
    name: "Germany",
    region: "europe",
    subRegion: "Europe",
    tagline: "Fairytale castles, pine forests, and historic river valleys.",
    shortDescription:
      "Blend Munich's Bavarian warmth with the Black Forest, Rhine cruises, and vibrant Berlin.",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Fairytale alpine town and castle landscape in Bavaria, Germany",
    published: false,
  },
  {
    slug: "austria",
    name: "Austria",
    region: "europe",
    subRegion: "Europe",
    tagline: "Imperial palaces, classical music, and lakeside alpine villages.",
    shortDescription:
      "Discover Vienna's grand boulevards, Salzburg's charm, and mirror-calm Hallstatt.",
    image:
      "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Picturesque lakeside village nestled in the Alps of Hallstatt, Austria",
    published: false,
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    region: "europe",
    subRegion: "Europe",
    tagline: "Royal landmarks, leafy parks, and celebrated theatre nights.",
    shortDescription:
      "Classic city stays along the Thames connecting museums, markets, and royal avenues.",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Tower Bridge illuminated above the Thames in London",
    published: false,
  },
  {
    slug: "iceland",
    name: "Iceland",
    region: "europe",
    subRegion: "Europe",
    tagline: "Aurora skies, geothermal lagoons, and glacial waterfalls.",
    shortDescription:
      "A dramatic island of volcanic black beaches, ice caves, and Golden Circle wonders.",
    image:
      "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Dramatic waterfall and mossy volcanic cliffs in Iceland",
    published: false,
  },

  // East Asia
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Neon skylines, serene shrines, and precision craftsmanship.",
    shortDescription:
      "Japan's electric capital where Shibuya energy meets quiet gardens and extraordinary dining.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Tokyo skyline glowing at dusk with Mount Fuji horizon",
    published: false,
  },
  {
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Bamboo groves, wooden teahouses, and vermilion shrine gates.",
    shortDescription:
      "Japan's cultural heart gleaming with cherry blossoms, autumn maples, and quiet zen gardens.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Traditional wooden pagoda in historic Kyoto district",
    published: false,
  },
  {
    slug: "osaka",
    name: "Osaka",
    country: "Japan",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Castles, neon canals, and Japan's most beloved street food.",
    shortDescription:
      "Warm, lively Kansai hub ideal for Dotonbori walks, Nara day trips, and family parks.",
    image:
      "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Neon lights reflecting across the Dotonbori canal in Osaka",
    published: false,
  },
  {
    slug: "south-korea",
    name: "South Korea",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Royal palaces, creative cafés, and dramatic coastal islands.",
    shortDescription:
      "Pair Seoul's dynamic avenues and traditional hanok villages with Busan and Jeju Island.",
    image:
      "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Modern skyline and historic palace rooflines in Seoul, South Korea",
    published: false,
  },
  {
    slug: "seoul",
    name: "Seoul",
    country: "South Korea",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Historic palaces set against sleek skyline avenues.",
    shortDescription:
      "Explore Gyeongbokgung Palace, Bukchon Hanok Village, Myeongdong, and scenic Namsan views.",
    image:
      "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Seoul cityscape at golden hour in South Korea",
    published: false,
  },
  {
    slug: "hong-kong",
    name: "Hong Kong",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Harbour skylines, peak trams, and island family adventures.",
    shortDescription:
      "Victoria Peak vistas, vibrant night markets, and family fun at Disneyland and Ocean Park.",
    image:
      "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Victoria Harbour skyline glowing across water in Hong Kong",
    published: false,
  },
  {
    slug: "taiwan",
    name: "Taiwan",
    region: "east-asia",
    subRegion: "East Asia",
    tagline: "Lantern-lit mountain towns, night markets, and misty gorges.",
    shortDescription:
      "Discover Taipei's warm hospitality, Jiufen hillside alleys, and Sun Moon Lake scenery.",
    image:
      "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Taipei skyline and surrounding lush mountains at twilight",
    published: false,
  },

  // Africa & Indian Ocean
  {
    slug: "seychelles",
    name: "Seychelles",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Granite-boulder coves, lush forests, and ultra-private beaches.",
    shortDescription:
      "A refined island archipelago celebrated for Anse Lazio, Mahé, Praslin, and boutique luxury.",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Crystal clear turquoise cove and granite rocks in Seychelles",
    published: false,
  },
  {
    slug: "kenya",
    name: "Kenya",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Vast savannah horizons and iconic Maasai Mara safaris.",
    shortDescription:
      "Unforgettable wildlife migrations, rift-valley lakes, and tranquil lodge stays.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Savannah wildlife crossing sunlit plains in Kenya",
    published: false,
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Serengeti plains, Ngorongoro Crater, and spice-island coasts.",
    shortDescription:
      "Classic East African safari journeys easily paired with Zanzibar's white beaches.",
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Acacia trees and golden horizon across Serengeti plains in Tanzania",
    published: false,
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    country: "Tanzania",
    region: "africa-indian-ocean",
    subRegion: "Africa and Indian Ocean",
    tagline: "Turquoise reefs, Stone Town history, and fragrant spice routes.",
    shortDescription:
      "A soothing Indian Ocean beach extension following a Tanzanian or Kenyan safari.",
    image:
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Powder-white beach and shallow turquoise lagoon in Zanzibar",
    published: false,
  },

  // Americas
  {
    slug: "united-states",
    name: "United States",
    region: "americas",
    subRegion: "Americas",
    tagline: "Iconic skylines, coastal drives, and grand national parks.",
    shortDescription:
      "Tailored East and West Coast holidays spanning New York, California, Las Vegas, and Orlando.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Manhattan skyline glowing in golden sunset light in New York",
    published: false,
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    region: "americas",
    subRegion: "Americas",
    tagline: "Endless skyline views, Central Park strolls, and Broadway energy.",
    shortDescription:
      "Experience Manhattan's iconic landmarks, neighbourhoods, museums, and skyline terraces.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "New York City skyline across the Hudson River at sunset",
    published: false,
  },
  {
    slug: "california",
    name: "California",
    country: "United States",
    region: "americas",
    subRegion: "Americas",
    tagline: "Golden bridges, Pacific highways, and sunlit coastal towns.",
    shortDescription:
      "Pair San Francisco and Yosemite with Los Angeles, Big Sur, and San Diego shores.",
    image:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Golden Gate Bridge emerging from coastal morning mist in California",
    published: false,
  },
  {
    slug: "canada",
    name: "Canada",
    region: "americas",
    subRegion: "Americas",
    tagline: "Emerald glacial lakes, Rocky Mountain peaks, and welcoming cities.",
    shortDescription:
      "Discover Toronto, Niagara Falls, Vancouver, and the breathtaking Rockies around Banff.",
    image:
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Turquoise glacial lake framed by pine peaks in Banff, Canada",
    published: false,
  },
  {
    slug: "toronto",
    name: "Toronto",
    country: "Canada",
    region: "americas",
    subRegion: "Americas",
    tagline: "Lakeside skyline views, multicultural neighbourhoods, and Niagara Falls.",
    shortDescription:
      "An ideal Eastern Canada hub linking CN Tower, vibrant districts, and Niagara excursions.",
    image:
      "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Toronto waterfront skyline and CN Tower across Lake Ontario",
    published: false,
  },
  {
    slug: "vancouver",
    name: "Vancouver",
    country: "Canada",
    region: "americas",
    subRegion: "Americas",
    tagline: "Coastal rainforests, mountain backdrops, and harbourfront calm.",
    shortDescription:
      "Gateway to Whistler, Victoria, and the dramatic Pacific Northwest coast.",
    image:
      "https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Vancouver skyline meeting harbour water and coastal mountains",
    published: false,
  },

  // Oceania
  {
    slug: "sydney",
    name: "Sydney",
    country: "Australia",
    region: "oceania",
    subRegion: "Oceania",
    tagline: "Harbour sails, coastal cliff walks, and Blue Mountains vistas.",
    shortDescription:
      "Explore Circular Quay, Bondi Beach, Darling Harbour, and scenic cruises.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sydney Opera House and Harbour Bridge at sunset",
    published: false,
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    country: "Australia",
    region: "oceania",
    subRegion: "Oceania",
    tagline: "Art-filled laneways, café culture, and Great Ocean Road drives.",
    shortDescription:
      "Australia's creative heart linking Phillip Island wildlife and coastal cliffs.",
    image:
      "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Melbourne skyline illuminated along the Yarra River",
    published: false,
  },
];

export const allDestinations: Destination[] = [
  ...publishedDestinations,
  ...directoryOnlyDestinations,
];

export function getPublishedDestinations(): Destination[] {
  return publishedDestinations;
}

export function getPopularDestinations(): Destination[] {
  return publishedDestinations.filter((d) => d.popular);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return allDestinations.find((d) => d.slug === slug);
}

export function getDestinationsByRegion(region: RegionSlug): Destination[] {
  return allDestinations.filter((d) => d.region === region);
}
