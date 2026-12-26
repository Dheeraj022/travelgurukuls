import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/shared/FloatingActions";
import { JasmineChatbot } from "@/components/shared/JasmineChatbot";
import { SnowfallOverlay } from "@/components/shared/SnowfallOverlay";
import { AnalyticsScripts } from "@/components/shared/AnalyticsScripts";
import { siteConfig } from "@/data/site-config";
import { googleReviewsSummary } from "@/data/reviews";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "International Holidays & Tours | Travel Gurukuls",
    template: "%s",
  },
  description: siteConfig.description,
  keywords: [
    "international tour packages from India",
    "international holiday packages from Delhi",
    "Travel Gurukuls",
    "Bali tour packages",
    "Maldives honeymoon packages",
    "Dubai tour packages",
    "Switzerland tour packages",
    "custom travel planning",
    "visa assistance Delhi",
  ],
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  publisher: siteConfig.brandName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "International Holidays & Tours | Travel Gurukuls",
    description: siteConfig.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Travel Gurukuls International Holidays",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "International Holidays & Tours | Travel Gurukuls",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "TravelAgency"],
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/images/travel-gurukuls-logo.png`,
        width: 200,
        height: 80,
      },
      image: `${siteConfig.siteUrl}/images/travel-gurukuls-logo.png`,
      description: siteConfig.description,
      telephone: siteConfig.phone.raw,
      email: siteConfig.email.display,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.line1,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      sameAs: [googleReviewsSummary.googleMapsUrl, googleReviewsSummary.shareUrl],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: googleReviewsSummary.rating.toString(),
        reviewCount: googleReviewsSummary.totalReviews.toString(),
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.brandName,
      description: siteConfig.description,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${siteConfig.siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-[#FAF8F4] text-[#252525] overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <Header />
        <SnowfallOverlay />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingActions />
        <JasmineChatbot />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
