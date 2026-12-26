import { Suspense } from "react";
import type { Metadata } from "next";
import { DestinationDirectory } from "@/components/destinations/DestinationDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "International Destinations from India | Travel Gurukuls",
  description:
    "Explore visa-friendly and bucket-list international destinations from India across Asia, Europe, Middle East, Caucasus, Africa, Americas & Oceania.",
  keywords: [
    "international destinations from India",
    "best countries to visit from India",
    "visa-free countries for Indians",
    "visa on arrival destinations for Indians",
    "Asia tour packages from India",
    "Europe tour packages from India",
    "Middle East tour packages",
    "Caucasus tour packages Azerbaijan Georgia",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/destinations` },
};

export default function DestinationsPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
        />
        <div className="mt-6 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-2.5">
            Destination Directory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#172B3D] leading-[1.1]">
            Where would you like to go?
          </h1>
          <p className="mt-3 text-base text-[#70757A] leading-relaxed">
            Filter by region or search a specific place. Destinations marked with
            a guide open full itineraries; others are available on custom enquiry.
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
