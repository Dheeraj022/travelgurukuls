"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { travelPackages } from "@/data/packages";
import { regions } from "@/data/regions";
import { PackageCard } from "@/components/packages/PackageCard";
import type { HolidayType, RegionSlug } from "@/types";

const typeOptions: { value: HolidayType | "all"; label: string }[] = [
  { value: "all", label: "All Holiday Types" },
  { value: "honeymoon", label: "Honeymoon" },
  { value: "family", label: "Family" },
  { value: "luxury", label: "Luxury" },
  { value: "adventure", label: "Adventure" },
  { value: "group", label: "Group Tours" },
];

const durationOptions = [
  { value: "all", label: "Any Duration" },
  { value: "short", label: "Up to 5 Days" },
  { value: "medium", label: "6 Days" },
  { value: "long", label: "7+ Days" },
] as const;

export function PackageDirectory() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<RegionSlug | "all">("all");
  const [holidayType, setHolidayType] = useState<HolidayType | "all">("all");
  const [duration, setDuration] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return travelPackages.filter((pkg) => {
      const matchesSearch =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.shortDescription.toLowerCase().includes(q);
      const matchesRegion = region === "all" || pkg.region === region;
      const matchesType =
        holidayType === "all" || pkg.holidayTypes.includes(holidayType);
      const matchesDuration =
        duration === "all" ||
        (duration === "short" && pkg.days <= 5) ||
        (duration === "medium" && pkg.days === 6) ||
        (duration === "long" && pkg.days >= 7);
      return matchesSearch && matchesRegion && matchesType && matchesDuration;
    });
  }, [search, region, holidayType, duration]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="bg-white rounded-3xl border border-[#E8E6E2] p-5 sm:p-6 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70757A]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destination or package..."
              aria-label="Search holiday packages"
              className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] pl-10 pr-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
            />
          </div>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value as RegionSlug | "all")}
            aria-label="Filter by region"
            className="rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:border-[#F07828] outline-none"
          >
            <option value="all">All Regions</option>
            {regions.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>

          <select
            value={holidayType}
            onChange={(e) => setHolidayType(e.target.value as HolidayType | "all")}
            aria-label="Filter by holiday type"
            className="rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:border-[#F07828] outline-none"
          >
            {typeOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            aria-label="Filter by duration"
            className="rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:border-[#F07828] outline-none"
          >
            {durationOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Info */}
      <div className="mt-7 flex items-center justify-between text-sm text-[#70757A]">
        <p>
          Showing <strong className="text-[#172B3D]">{filtered.length}</strong>{" "}
          sample {filtered.length === 1 ? "package" : "packages"}
        </p>
        {(search || region !== "all" || holidayType !== "all" || duration !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setRegion("all");
              setHolidayType("all");
              setDuration("all");
            }}
            className="text-xs font-semibold text-[#F07828] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Package Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-white border border-[#E8E6E2] p-12 text-center">
          <p className="font-serif text-2xl text-[#172B3D]">
            No packages match your current filters
          </p>
          <p className="mt-2 text-sm text-[#70757A]">
            Try widening your filters—or share your dream destination and we will
            craft a custom itinerary.
          </p>
        </div>
      )}
    </div>
  );
}
