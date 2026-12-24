export type RegionSlug =
  | "south-asia"
  | "southeast-asia"
  | "east-asia"
  | "middle-east-caucasus"
  | "europe"
  | "africa-indian-ocean"
  | "americas"
  | "oceania";

export type HolidayType =
  | "honeymoon"
  | "family"
  | "luxury"
  | "adventure"
  | "group";

export interface RegionInfo {
  slug: RegionSlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface DestinationItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Destination {
  slug: string;
  name: string;
  country?: string;
  region: RegionSlug;
  subRegion?: string;
  tagline: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  /** True only when rich, unique, non-duplicated content is ready for its own SEO detail page */
  published: boolean;
  /** Highlight on homepage Popular Destinations */
  popular?: boolean;
  /** Best months to visit */
  bestTimeToVisit?: string;
  /** Suggested trip duration */
  recommendedDuration?: string;
  /** Long editorial overview */
  overview?: string[];
  /** Key reasons to visit */
  whyVisit?: string[];
  /** Top attractions */
  attractions?: { name: string; description: string }[];
  /** Experiences and activities */
  experiences?: string[];
  /** Sample itinerary outline */
  suggestedItinerary?: DestinationItineraryDay[];
  /** Related destination slugs */
  relatedDestinations?: string[];
  /** FAQs specific to this destination */
  faqs?: FAQItem[];
  /** Optional WhatsApp prefilled message override */
  whatsappMessage?: string;
  /** SEO overrides */
  seoTitle?: string;
  seoDescription?: string;
  /** Holiday categories this destination suits */
  holidayTypes?: HolidayType[];
}

export interface PackageItineraryDay {
  day: number;
  title: string;
  summary: string;
  highlights?: string[];
}

export interface TravelPackage {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  region: RegionSlug;
  duration: string;
  nights: number;
  days: number;
  holidayTypes: HolidayType[];
  shortDescription: string;
  introduction: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  /**
   * Only populate startingPrice once verified by the business.
   * When undefined, the UI shows "Price on request" / "Custom Quote".
   */
  startingPrice?: number;
  priceCurrency?: string;
  priceNote?: string;
  featured?: boolean;
  highlights: string[];
  itinerary: PackageItineraryDay[];
  hotelNote?: string;
  inclusions: string[];
  exclusions: string[];
  optionalActivities?: string[];
  importantInfo: string[];
  faqs: FAQItem[];
  relatedPackages: string[];
}

export interface ExperiencePageData {
  slug: string;
  route: string;
  type: HolidayType;
  title: string;
  headline: string;
  subtitle: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  highlights: { title: string; description: string }[];
  idealFor: string[];
  recommendedDestinationSlugs: string[];
  faqs: FAQItem[];
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  location: string;
  region: string;
  category: string;
  caption: string;
  aspect?: "portrait" | "landscape" | "square";
}

export interface AttributionData {
  landingPage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  fbclid: string;
}
