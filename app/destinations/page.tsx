import { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationDirectory } from "@/components/destinations/DestinationDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "All International Destinations | Travel Gurukuls",
  description:
    "Explore international destinations across South Asia, Southeast Asia, East Asia, Middle East, Caucasus, Europe, Africa, the Americas, and Oceania.",
  alternates: { canonical: `${siteConfig.siteUrl}/destinations` },
};

export default function DestinationsPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
        />
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-3">
            Destination Directory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#172B3D] leading-[1.1]">
            Where Would You Like to Go Next?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#70757A] leading-relaxed">
            Browse our full catalogue of international destinations by region.
            Destinations with full travel guides open detailed itineraries;
            other locations can be requested directly through our travel team.
          </p>
        </div>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white border border-[#E8E6E2] p-12 text-center text-sm text-[#70757A]">
                Loading destinations...
              </div>
            }
          >
            <DestinationDirectory />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
