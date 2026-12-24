import type { RegionInfo } from "@/types";

export const regions: RegionInfo[] = [
  {
    slug: "south-asia",
    name: "South Asia",
    shortName: "South Asia",
    description:
      "Turquoise lagoon escapes, tea-carpeted highlands, Himalayan kingdoms, and timeless island warmth close to home.",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Maldives overwater villas and crystal blue lagoon in South Asia",
  },
  {
    slug: "southeast-asia",
    name: "Southeast Asia",
    shortName: "Southeast Asia",
    description:
      "Lush rice terraces, limestone islands, vibrant night markets, and modern skylines woven with serene temples.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Lush green tropical temple landscape in Bali, Southeast Asia",
  },
  {
    slug: "east-asia",
    name: "East Asia",
    shortName: "East Asia",
    description:
      "Where ancient zen gardens, cherry blossoms, and tea houses meet electric neon cities and precision rail.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Traditional pagoda and city skyline in Kyoto, Japan",
  },
  {
    slug: "middle-east-caucasus",
    name: "Middle East & Caucasus",
    shortName: "Middle East & Caucasus",
    description:
      "Desert dunes, futuristic skylines, ancient wonders, hot-air balloons over Cappadocia, and dramatic mountain valleys.",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Dubai skyline glowing at dusk in the Middle East",
  },
  {
    slug: "europe",
    name: "Europe",
    shortName: "Europe",
    description:
      "Alpine lakes, romantic boulevards, Renaissance art, sun-bleached Mediterranean islands, and timeless rail journeys.",
    image:
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Scenic Swiss Alps mountain village and turquoise lake in Europe",
  },
  {
    slug: "africa-indian-ocean",
    name: "Africa & Indian Ocean",
    shortName: "Africa & Indian Ocean",
    description:
      "Iconic wildlife safaris, dramatic coastal drives, spice islands, and powder-white Indian Ocean sanctuaries.",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "African savannah wildlife landscape at golden hour",
  },
  {
    slug: "americas",
    name: "Americas",
    shortName: "Americas",
    description:
      "World-famous skylines, Pacific coastal highways, emerald mountain parks, and unforgettable road-trip horizons.",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "New York City skyline at sunset in the Americas",
  },
  {
    slug: "oceania",
    name: "Oceania",
    shortName: "Oceania",
    description:
      "Sunlit harbours, reef adventures, alpine fjords, and expansive Southern Hemisphere landscapes.",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Sydney Harbour Opera House and bridge at sunset in Oceania",
  },
];

export function getRegionBySlug(slug: string): RegionInfo | undefined {
  return regions.find((r) => r.slug === slug);
}
