"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowUpRight } from "lucide-react";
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

  return (
    <section className="py-20 sm:py-24 bg-[#F2EEE6]/70 border-y border-[#E8E6E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore By Region"
          title="Across Continents, Crafted Around You"
          description="Browse destinations by region or search directly for a country or city to start shaping your next international holiday."
          action={{ label: "View All Destinations", href: "/destinations" }}
        />

        {/* Visual Region Cards */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {regions.map((region) => {
            const active = selectedRegion === region.slug;
            return (
              <button
                key={region.slug}
                type="button"
                onClick={() =>
                  setSelectedRegion(active ? "all" : region.slug)
                }
                className={`group relative aspect-[3/4] rounded-2xl overflow-hidden text-left transition-all ${
                  active
                    ? "ring-2 ring-[#F07828] ring-offset-2 ring-offset-[#F2EEE6]"
                    : "hover:opacity-95"
                }`}
              >
                <Image
                  src={region.image}
                  alt={region.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 13vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 transition-colors ${
                    active
                      ? "bg-[#172B3D]/55"
                      : "bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/25 to-transparent"
                  }`}
                />
                <span className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold leading-tight text-white">
                  {region.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Row */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70757A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Bali, Tokyo, Switzerland..."
              aria-label="Search destinations"
              className="w-full rounded-full bg-white border border-[#E8E6E2] pl-11 pr-4 py-3 text-sm text-[#252525] focus:border-[#F07828] outline-none"
            />
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#70757A]">
            {selectedRegion !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedRegion("all")}
                className="font-semibold text-[#F07828] hover:underline"
              >
                Show all regions
              </button>
            )}
            <span>
              Showing <strong className="text-[#172B3D]">{filtered.length}</strong>{" "}
              curated highlights
            </span>
          </div>
        </div>

        {/* Filtered Directory Pills */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {filtered.map((dest) => {
            const href = dest.published
              ? `/destinations/${dest.slug}`
              : `/contact?destination=${encodeURIComponent(dest.name)}#enquiry-form`;

            return (
              <Link
                key={dest.slug}
                href={href}
                className="group flex items-center gap-3.5 rounded-2xl bg-white border border-[#E8E6E2] p-2.5 hover:border-[#F07828] hover:shadow-md transition-all"
              >
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-[#F2EEE6]">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg text-[#172B3D] truncate group-hover:text-[#F07828] transition-colors">
                    {dest.name}
                  </p>
                  <p className="text-[11px] text-[#70757A] truncate">
                    {dest.published ? "Full guide available" : "Custom enquiry"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#70757A] group-hover:text-[#F07828] mr-1 shrink-0" />
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl bg-white border border-[#E8E6E2] p-8 text-center">
            <p className="text-sm text-[#70757A]">
              No matching destinations found for &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 rounded-full border border-[#172B3D] px-7 py-3 text-sm font-semibold text-[#172B3D] hover:bg-[#172B3D] hover:text-white transition-colors"
          >
            <span>View Complete Destination Directory</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
