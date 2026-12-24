"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight } from "lucide-react";
import { regions } from "@/data/regions";
import { allDestinations } from "@/data/destinations";
import type { RegionSlug } from "@/types";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RegionExplorer() {
  const [selectedRegion, setSelectedRegion] = useState<RegionSlug | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allDestinations
      .filter((d) => {
        const matchesRegion =
          selectedRegion === "all" || d.region === selectedRegion;
        const matchesQuery =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.subRegion?.toLowerCase().includes(q) ||
          d.country?.toLowerCase().includes(q);
        return matchesRegion && matchesQuery;
      })
      .slice(0, 12);
  }, [selectedRegion, searchQuery]);

  const activeRegionInfo =
    selectedRegion === "all"
      ? null
      : regions.find((r) => r.slug === selectedRegion);

  return (
    <section className="py-20 sm:py-24 bg-[#F2EEE6]/55 border-y border-[#E8E6E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By Region"
          title="Where We Plan Holidays"
          description="Pick a region below or type a country or city to check what we cover."
          action={{ label: "Full directory", href: "/destinations" }}
        />

        {/* Clean Underline Region Tabs */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E8E6E2]">
          <div
            className="flex items-center gap-6 overflow-x-auto pb-3 -mb-px no-scrollbar"
            role="tablist"
            aria-label="Filter destinations by region"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedRegion === "all"}
              onClick={() => setSelectedRegion("all")}
              className={`shrink-0 text-sm pb-3 border-b-2 transition-colors whitespace-nowrap ${
                selectedRegion === "all"
                  ? "border-[#F07828] text-[#172B3D] font-semibold"
                  : "border-transparent text-[#70757A] hover:text-[#172B3D]"
              }`}
            >
              All Regions
            </button>
            {regions.map((region) => {
              const active = selectedRegion === region.slug;
              return (
                <button
                  key={region.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(region.slug)}
                  className={`shrink-0 text-sm pb-3 border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? "border-[#F07828] text-[#172B3D] font-semibold"
                      : "border-transparent text-[#70757A] hover:text-[#172B3D]"
                  }`}
                >
                  {region.shortName}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 pb-3 shrink-0">
            <Search className="absolute left-0 top-2.5 w-4 h-4 text-[#70757A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country or city..."
              aria-label="Search destinations"
              className="w-full bg-transparent border-b border-[#172B3D]/20 pl-6 pr-2 py-2 text-sm text-[#172B3D] placeholder:text-[#70757A] focus:border-[#F07828] outline-none"
            />
          </div>
        </div>

        {activeRegionInfo && (
          <p className="mt-5 text-sm text-[#70757A] max-w-2xl">
            <strong className="text-[#172B3D] font-medium">
              {activeRegionInfo.name}:
            </strong>{" "}
            {activeRegionInfo.description}
          </p>
        )}

        {/* Crisp Hairline-Separated Destination Index */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-1">
          {filtered.map((dest) => {
            const href = dest.published
              ? `/destinations/${dest.slug}`
              : `/contact?destination=${encodeURIComponent(dest.name)}#enquiry-form`;

            return (
              <Link
                key={dest.slug}
                href={href}
                className="group flex items-center gap-4 py-4 border-b border-[#E8E6E2] hover:border-[#F07828]/60 transition-colors"
              >
                <div className="relative w-16 h-12 rounded-md overflow-hidden shrink-0 bg-[#E8E6E2]">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg text-[#172B3D] truncate group-hover:text-[#F07828] transition-colors">
                    {dest.name}
                  </p>
                  <p className="text-xs text-[#70757A] truncate">
                    {dest.published ? `${dest.subRegion} · Guide` : `${dest.subRegion} · On request`}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#70757A]/60 group-hover:text-[#F07828] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-sm text-[#70757A]">
            No destinations matched &ldquo;{searchQuery}&rdquo;. Try another search or{" "}
            <Link href="/contact#enquiry-form" className="text-[#F07828] underline">
              ask our team directly
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
