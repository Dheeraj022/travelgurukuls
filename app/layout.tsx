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
    default: "Travel Gurukuls | Thoughtfully Planned International Holidays",
    template: "%s",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "Travel Gurukuls | Thoughtfully Planned International Holidays",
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
    title: "Travel Gurukuls | Thoughtfully Planned International Holidays",
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.brandName,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/images/travel-gurukuls-logo.png`,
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
            __html: JSON.stringify(organizationJsonLd),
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
