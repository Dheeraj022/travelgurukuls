import type { Metadata } from "next";
import { PackageDirectory } from "@/components/packages/PackageDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "International Holiday Packages | Travel Gurukuls",
  description:
    "Browse flexible international holiday package concepts for Maldives, Bali, Dubai, Thailand, Paris, and Egypt—customized to your dates and preferences.",
  alternates: { canonical: `${siteConfig.siteUrl}/packages` },
};

export default function PackagesPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Holiday Packages" }]}
        />
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-3">
            Curated Itineraries
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#172B3D] leading-[1.1]">
            Holiday Packages
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#70757A] leading-relaxed">
            Use these sample itineraries as inspiration. Every holiday is tailored
            around your travel dates, preferred hotels, and sightseeing pace—with
            verified pricing shared directly upon enquiry.
          </p>
        </div>

        <div className="mt-10">
          <PackageDirectory />
        </div>
      </div>
    </div>
  );
}
