import type { Metadata } from "next";
import { PackageDirectory } from "@/components/packages/PackageDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "International Tour Packages from India | Travel Gurukuls",
  description:
    "Browse custom international holiday packages from India & Delhi for Maldives, Bali, Dubai, Thailand, Paris, and Egypt with flexible itineraries.",
  keywords: [
    "international tour packages from India",
    "international holiday packages from Delhi",
    "foreign tour packages from India",
    "all inclusive international tour packages",
    "international tour packages with flight",
    "honeymoon packages from India",
    "family tour packages from India",
    "Maldives water villa package",
    "Bali couple package from India",
    "Dubai holiday package from Delhi",
    "Bangkok Phuket Krabi tour package",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/packages` },
};

export default function PackagesPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Holiday Packages" }]}
        />
        <div className="mt-6 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-2.5">
            Sample Itineraries
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#172B3D] leading-[1.1]">
            Holiday Packages
          </h1>
          <p className="mt-3 text-base text-[#70757A] leading-relaxed">
            Treat these outlines as starting points. We adjust hotels, trip
            length, and sightseeing around your dates and quote current pricing
            directly.
          </p>
        </div>

        <div className="mt-10">
          <PackageDirectory />
        </div>
      </div>
    </div>
  );
}
