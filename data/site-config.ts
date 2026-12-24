export const siteConfig = {
  brandName: "Travel Gurukuls",
  tagline: "Thoughtfully Planned International Holidays",
  description:
    "Discover the world with thoughtfully planned international holidays, personalized travel assistance, visa support, and tailor-made itineraries from Travel Gurukuls.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://travelgurukuls.com",
  referenceWebsite: "https://travelgurukuls.com/",
  phone: {
    display: "+91 99530 26003",
    raw: "+919953026003",
    href: "tel:+919953026003",
    whatsappNumber: "919953026003",
  },
  email: {
    display: "info@travelgurukuls.org",
    href: "mailto:info@travelgurukuls.org",
  },
  address: {
    line1: "1/38, 1st Floor, Baghat Singh Chowk",
    line2: "Roop Nagar, Delhi – 110007",
    full: "1/38, 1st Floor, Baghat Singh Chowk, Roop Nagar, Delhi – 110007",
    city: "Delhi",
    region: "Delhi",
    postalCode: "110007",
    country: "IN",
  },
  /**
   * Verified social media URLs only. Leave empty until supplied by the business
   * so no unverified or invented profile links are published.
   */
  socialLinks: {
    instagram: "" as string,
    facebook: "" as string,
    youtube: "" as string,
    linkedin: "" as string,
  },
  defaultWhatsappMessage:
    "Hi Travel Gurukuls, I am planning an international holiday. Please help me with the available packages.",
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || siteConfig.defaultWhatsappMessage;
  return `https://wa.me/${siteConfig.phone.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const navigationLinks = {
  main: [
    { label: "Home", href: "/" },
    {
      label: "Destinations",
      href: "/destinations",
      children: [
        { label: "Asia", href: "/destinations?region=southeast-asia" },
        { label: "Europe", href: "/destinations?region=europe" },
        { label: "Middle East & Caucasus", href: "/destinations?region=middle-east-caucasus" },
        { label: "Africa & Indian Ocean", href: "/destinations?region=africa-indian-ocean" },
        { label: "Americas", href: "/destinations?region=americas" },
        { label: "Oceania", href: "/destinations?region=oceania" },
      ],
    },
    { label: "Holiday Packages", href: "/packages" },
    {
      label: "Experiences",
      href: "/honeymoon",
      children: [
        { label: "Honeymoon", href: "/honeymoon" },
        { label: "Family Holidays", href: "/family-holidays" },
        { label: "Luxury Holidays", href: "/luxury-holidays" },
        { label: "Adventure", href: "/adventure-holidays" },
        { label: "Group Tours", href: "/group-tours" },
      ],
    },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "All Destinations", href: "/destinations" },
    { label: "Holiday Packages", href: "/packages" },
    { label: "Visa Assistance", href: "/visa-assistance" },
    { label: "Travel Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
  footerExperiences: [
    { label: "Honeymoon Holidays", href: "/honeymoon" },
    { label: "Family Holidays", href: "/family-holidays" },
    { label: "Luxury Holidays", href: "/luxury-holidays" },
    { label: "Adventure Holidays", href: "/adventure-holidays" },
    { label: "Group Tours", href: "/group-tours" },
  ],
  footerPopularDestinations: [
    { label: "Maldives", href: "/destinations/maldives" },
    { label: "Bali", href: "/destinations/bali" },
    { label: "Dubai", href: "/destinations/dubai" },
    { label: "Thailand", href: "/destinations/thailand" },
    { label: "Switzerland", href: "/destinations/switzerland" },
    { label: "Japan", href: "/destinations/japan" },
    { label: "Sri Lanka", href: "/destinations/sri-lanka" },
  ],
} as const;
