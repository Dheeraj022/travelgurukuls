import type { ExperiencePageData } from "@/types";

export const experiencePages: ExperiencePageData[] = [
  {
    slug: "honeymoon",
    route: "/honeymoon",
    type: "honeymoon",
    title: "Honeymoon Holidays",
    headline: "Begin Your Forever Somewhere Unforgettable",
    subtitle: "Romantic Escapes",
    description:
      "From overwater villas in the Maldives and cliffside sunsets in Santorini to tranquil retreats in Bali and alpine rail journeys in Switzerland, we craft unhurried honeymoons designed around the two of you.",
    heroImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1800&q=80",
    heroImageAlt: "Romantic overwater villa escape overlooking turquoise lagoon in Maldives",
    highlights: [
      {
        title: "Handpicked Romantic Stays",
        description:
          "Private pool villas, boutique heritage suites, and serene beachfront resorts chosen for privacy and atmosphere.",
      },
      {
        title: "Thoughtfully Paced Itineraries",
        description:
          "Balanced days with curated sightseeing and generous downtime so you never feel rushed on your first trip together.",
      },
      {
        title: "Special Couple Moments",
        description:
          "Options for candlelight dining, sunset cruises, spa sessions, and scenic private transfers tailored to your wishes.",
      },
      {
        title: "End-to-End Travel Guidance",
        description:
          "Assistance with flights, visa documentation, room preferences, and pre-departure preparation.",
      },
    ],
    idealFor: [
      "Newlyweds planning their first international escape",
      "Couples seeking privacy, boutique resorts, and scenic views",
      "Anniversary celebrations and romantic milestones",
    ],
    recommendedDestinationSlugs: [
      "maldives",
      "bali",
      "greece",
      "france",
      "switzerland",
      "mauritius",
    ],
    faqs: [
      {
        question: "How far in advance should we plan our honeymoon?",
        answer:
          "For peak seasons or visa-required destinations like Europe and Japan, booking 3 to 6 months in advance gives you the widest choice of villas and flights. Short-haul escapes like Maldives, Bali, or Thailand can often be arranged closer to your dates.",
      },
      {
        question: "Can we combine two destinations in one honeymoon?",
        answer:
          "Absolutely. Popular pairings include Dubai with Maldives, Singapore with Bali, or Paris with Switzerland. Tell us your ideal pace and we will build a smooth connection.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, we are planning our honeymoon and would love suggestions for romantic international holiday packages.",
    seoTitle: "Honeymoon Holiday Packages | Travel Gurukuls",
    seoDescription:
      "Plan a thoughtfully crafted international honeymoon to Maldives, Bali, Santorini, Paris, Switzerland, or Mauritius with Travel Gurukuls.",
  },
  {
    slug: "family-holidays",
    route: "/family-holidays",
    type: "family",
    title: "Family Holidays",
    headline: "Shared Memories Across Every Generation",
    subtitle: "Family Vacations",
    description:
      "Stress-free international holidays with comfortable hotels, well-paced sightseeing, engaging experiences for kids, and reliable transfers—so every member of the family enjoys the journey.",
    heroImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1800&q=80",
    heroImageAlt: "Family-friendly skyline and gardens by the bay in Singapore",
    highlights: [
      {
        title: "Kid- & Senior-Friendly Pacing",
        description:
          "Comfortable daily schedules with manageable transit times and central hotel locations.",
      },
      {
        title: "Theme Parks & Cultural Discovery",
        description:
          "From Singapore's wildlife reserves and Dubai's desert adventures to European castles and coastal towns.",
      },
      {
        title: "Room Configurations Made Simple",
        description:
          "Guidance on interconnecting rooms, family suites, and breakfast-inclusive stays.",
      },
      {
        title: "Reliable Ground Support",
        description:
          "Pre-arranged airport transfers, clear daily itineraries, and travel assistance throughout the planning journey.",
      },
    ],
    idealFor: [
      "Parents travelling with young children or teenagers",
      "Multi-generational family reunions and milestone birthdays",
      "School-holiday international getaways from India",
    ],
    recommendedDestinationSlugs: [
      "singapore",
      "dubai",
      "thailand",
      "switzerland",
      "australia",
      "japan",
    ],
    faqs: [
      {
        question: "Which international destinations are easiest for a first family trip?",
        answer:
          "Singapore, Dubai, Thailand, Bali, and Sri Lanka are popular choices for families thanks to convenient flights, family-oriented attractions, and comfortable dining options.",
      },
      {
        question: "Can you customize meal and dietary preferences?",
        answer:
          "Yes, we factor in vegetarian, Jain, or kid-friendly dining considerations when recommending hotel neighbourhoods and excursion plans.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, we are planning a family holiday and would like to explore suitable international packages.",
    seoTitle: "International Family Holiday Packages | Travel Gurukuls",
    seoDescription:
      "Discover comfortable, well-paced family holiday packages to Singapore, Dubai, Thailand, Switzerland, Japan, and Australia with Travel Gurukuls.",
  },
  {
    slug: "luxury-holidays",
    route: "/luxury-holidays",
    type: "luxury",
    title: "Luxury Holidays",
    headline: "Elevated Journeys, Effortlessly Curated",
    subtitle: "Luxury Escapes",
    description:
      "Refined stays, private transfers, curated cultural access, and bespoke itineraries for travellers who value comfort, discretion, and extraordinary detail.",
    heroImage:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1800&q=80",
    heroImageAlt: "Luxury infinity pool overlooking serene tropical ocean resort",
    highlights: [
      {
        title: "Distinctive Five-Star Properties",
        description:
          "Boutique island sanctuaries, heritage palace hotels, alpine chalets, and acclaimed city addresses.",
      },
      {
        title: "Private Chauffeur & Transfers",
        description:
          "Seamless airport meet-and-greet arrangements, private vehicles, seaplanes, and scenic rail passes.",
      },
      {
        title: "Bespoke Experiences",
        description:
          "Curated private guided walks, yacht charters, fine dining reservations, and wellness retreats.",
      },
      {
        title: "Dedicated Planning Support",
        description:
          "Personal attention from initial discovery call through your return home.",
      },
    ],
    idealFor: [
      "Discerning couples and families seeking elevated comfort",
      "Milestone celebrations, babymoons, and sabbatical escapes",
      "Travellers who prefer private, tailor-made itineraries",
    ],
    recommendedDestinationSlugs: [
      "maldives",
      "switzerland",
      "france",
      "japan",
      "mauritius",
      "italy",
    ],
    faqs: [
      {
        question: "Are luxury itineraries completely customizable?",
        answer:
          "Yes. Every luxury journey is built from scratch around your preferred airline cabin, resort style, privacy level, and personal interests.",
      },
      {
        question: "Can you arrange seaplane or private yacht transfers?",
        answer:
          "Yes, we coordinate resort transfers including seaplanes in the Maldives, private speedboats, and chauffeured vehicles across Europe and the Middle East.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in a tailor-made luxury international holiday. Please connect me with a travel specialist.",
    seoTitle: "Luxury International Holiday Packages | Travel Gurukuls",
    seoDescription:
      "Experience bespoke luxury travel to the Maldives, Switzerland, France, Japan, Italy, and Mauritius with Travel Gurukuls.",
  },
  {
    slug: "adventure-holidays",
    route: "/adventure-holidays",
    type: "adventure",
    title: "Adventure Holidays",
    headline: "Follow the Horizon Beyond the Ordinary",
    subtitle: "Active & Scenic",
    description:
      "Volcanic sunrise hikes, desert dune safaris, alpine peaks, turquoise island-hopping, and wildlife encounters—thoughtfully balanced with restorative stays.",
    heroImage:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80",
    heroImageAlt: "Dramatic wildlife safari landscape in Africa at sunrise",
    highlights: [
      {
        title: "Landscape-Led Itineraries",
        description:
          "From Mount Batur in Bali and Cappadocia's valleys to the Swiss Alps and African savannahs.",
      },
      {
        title: "Balanced Comfort & Thrill",
        description:
          "Pair active days outdoors with welcoming boutique hotels, lodges, and reliable logistics.",
      },
      {
        title: "Water, Mountain & Wildlife",
        description:
          "Snorkelling, island cruises, hot-air balloons, scenic treks, and guided game drives.",
      },
      {
        title: "Season-Smart Planning",
        description:
          "Honest guidance on weather windows so you experience destinations at their best.",
      },
    ],
    idealFor: [
      "Active couples and groups of friends",
      "Nature photographers and outdoor explorers",
      "Travellers looking to blend soft adventure with culture",
    ],
    recommendedDestinationSlugs: [
      "new-zealand",
      "south-africa",
      "turkey",
      "bali",
      "georgia",
      "sri-lanka",
    ],
    faqs: [
      {
        question: "Do I need prior trekking or adventure experience?",
        answer:
          "Most of our adventure itineraries feature accessible, soft-adventure experiences suitable for moderately active travellers. We adjust activity levels to match your group.",
      },
      {
        question: "What is the best approach for packing and travel insurance?",
        answer:
          "Once your itinerary is confirmed, we share practical seasonal advice and recommend considering comprehensive travel insurance that covers your planned activities.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, I am interested in planning an international adventure holiday. Please share suitable destination options.",
    seoTitle: "International Adventure Holiday Packages | Travel Gurukuls",
    seoDescription:
      "Explore curated adventure holidays including safaris, alpine hikes, island hopping, and scenic road trips with Travel Gurukuls.",
  },
  {
    slug: "group-tours",
    route: "/group-tours",
    type: "group",
    title: "Group Tours",
    headline: "Travel Together, Effortlessly Coordinated",
    subtitle: "Friends, Family & Teams",
    description:
      "Whether it is an extended family reunion, a milestone friends' trip, or a corporate offsite, we streamline flights, stays, sightseeing, and logistics so your group can focus on enjoying the moment.",
    heroImage:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1800&q=80",
    heroImageAlt: "Scenic group travel destination skyline in Istanbul, Turkey",
    highlights: [
      {
        title: "Private Group Logistics",
        description:
          "Coordinated coaches, airport transfers, and hotel blocks so everyone stays together comfortably.",
      },
      {
        title: "Flexible Shared Experiences",
        description:
          "Signature group sightseeing balanced with free time for shopping, cafes, or optional excursions.",
      },
      {
        title: "Simplified Visa Guidance",
        description:
          "Structured documentation checklists for every traveller in your group.",
      },
      {
        title: "Single Point of Coordination",
        description:
          "Dedicated support for the group organizer from initial quote through final itinerary confirmation.",
      },
    ],
    idealFor: [
      "Extended families and celebration groups",
      "Groups of friends planning annual international trips",
      "Corporate retreats, incentive trips, and team offsites",
    ],
    recommendedDestinationSlugs: [
      "dubai",
      "thailand",
      "vietnam",
      "azerbaijan",
      "turkey",
      "singapore",
    ],
    faqs: [
      {
        question: "What is the minimum group size for a custom group tour?",
        answer:
          "We can arrange private group itineraries starting from as few as 6 to 8 travellers, right up to larger family or corporate delegations.",
      },
      {
        question: "Can travellers depart from different cities?",
        answer:
          "Yes, we can coordinate arrivals so friends or colleagues flying from different Indian cities join smoothly at the destination.",
      },
    ],
    whatsappMessage:
      "Hi Travel Gurukuls, we are planning a group international trip and would like to request a customized quote.",
    seoTitle: "International Group Tour Packages | Travel Gurukuls",
    seoDescription:
      "Plan seamless international group tours, friends' getaways, family reunions, and corporate trips with Travel Gurukuls.",
  },
];

export function getExperienceBySlug(slug: string): ExperiencePageData | undefined {
  return experiencePages.find((e) => e.slug === slug);
}
