"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { regions } from "@/data/regions";
import { allDestinations } from "@/data/destinations";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import type { RegionSlug } from "@/types";

export function DestinationDirectory() {
  const searchParams = useSearchParams();
  const initialRegion = (searchParams.get("region") as RegionSlug) || "all";

  const [selectedRegion, setSelectedRegion] = useState<RegionSlug | "all">(
    regions.some((r) => r.slug === initialRegion) ? initialRegion : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyPublished, setOnlyPublished] = useState(false);

  useEffect(() => {
    const param = searchParams.get("region") as RegionSlug | null;
    if (param && regions.some((r) => r.slug === param)) {
      setSelectedRegion(param);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allDestinations.filter((d) => {
      const matchesRegion = selectedRegion === "all" || d.region === selectedRegion;
      const matchesPublished = !onlyPublished || d.published;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country?.toLowerCase().includes(q) ||
        d.subRegion?.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return matchesRegion && matchesPublished && matchesQuery;
    });
  }, [selectedRegion, searchQuery, onlyPublished]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="bg-white rounded-3xl border border-[#E8E6E2] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70757A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search countries or cities (e.g., Maldives, Bali, Paris)"
              aria-label="Search destinations"
              className="w-full rounded-full border border-[#E8E6E2] bg-[#FAF8F4] pl-11 pr-10 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#70757A] hover:text-[#172B3D]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#172B3D] cursor-pointer">
            <input
              type="checkbox"
              checked={onlyPublished}
              onChange={(e) => setOnlyPublished(e.target.checked)}
              className="w-4 h-4 accent-[#F07828]"
            />
            <span>Full travel guides only</span>
          </label>
        </div>

        {/* Region Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedRegion("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all ${
              selectedRegion === "all"
                ? "bg-[#172B3D] border-[#172B3D] text-white"
                : "bg-[#FAF8F4] border-[#E8E6E2] text-[#252525] hover:border-[#F07828]"
            }`}
          >
            All Regions ({allDestinations.length})
          </button>
          {regions.map((region) => {
            const count = allDestinations.filter((d) => d.region === region.slug).length;
            const active = selectedRegion === region.slug;
            return (
              <button
                key={region.slug}
                type="button"
                onClick={() => setSelectedRegion(region.slug)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-all ${
                  active
                    ? "bg-[#F07828] border-[#F07828] text-white"
                    : "bg-[#FAF8F4] border-[#E8E6E2] text-[#252525] hover:border-[#172B3D]"
                }`}
              >
                {region.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-7 flex items-center justify-between text-sm text-[#70757A]">
        <p>
          Showing <strong className="text-[#172B3D]">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "destination" : "destinations"}
        </p>
        {(selectedRegion !== "all" || searchQuery || onlyPublished) && (
          <button
            type="button"
            onClick={() => {
              setSelectedRegion("all");
              setSearchQuery("");
              setOnlyPublished(false);
            }}
            className="text-xs font-semibold text-[#F07828] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} variant="editorial" />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-white border border-[#E8E6E2] p-12 text-center">
          <p className="font-serif text-2xl text-[#172B3D]">
            No destinations matched your filter
          </p>
          <p className="mt-2 text-sm text-[#70757A]">
            Try clearing your search or selecting another region.
          </p>
        </div>
      )}
    </div>
  );
}
