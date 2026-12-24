import Link from "next/link";
import Image from "next/image";
import { Clock, MapPin, ArrowUpRight } from "lucide-react";
import type { TravelPackage } from "@/types";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#E8E6E2] overflow-hidden hover:shadow-xl hover:shadow-[#172B3D]/8 transition-all duration-300">
      <Link
        href={`/packages/${pkg.slug}`}
        className="relative aspect-[16/10] overflow-hidden bg-[#F2EEE6]"
      >
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#172B3D]/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-white inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#F07828]" />
            {pkg.duration}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F07828]">
          <MapPin className="w-3.5 h-3.5" />
          <span>{pkg.destinationName}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl text-[#172B3D] group-hover:text-[#F07828] transition-colors">
          <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#70757A] line-clamp-2 flex-1">
          {pkg.shortDescription}
        </p>

        <div className="mt-4 pt-4 border-t border-[#E8E6E2] flex items-center justify-between gap-2">
          <div>
            {pkg.startingPrice ? (
              <>
                <span className="block text-[10px] uppercase tracking-[0.12em] text-[#70757A]">
                  Starting from
                </span>
                <span className="text-base font-bold text-[#172B3D]">
                  ₹{pkg.startingPrice.toLocaleString("en-IN")}
                </span>
              </>
            ) : (
              <>
                <span className="block text-[10px] uppercase tracking-[0.12em] text-[#70757A]">
                  Tailored Pricing
                </span>
                <span className="text-sm font-semibold text-[#172B3D]">
                  Custom Quote
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/packages/${pkg.slug}`}
              className="inline-flex items-center gap-1 rounded-full border border-[#E8E6E2] px-3.5 py-2 text-xs font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
            >
              <span>View Details</span>
            </Link>
            <Link
              href={`/contact?destination=${encodeURIComponent(
                pkg.destinationName
              )}#enquiry-form`}
              className="inline-flex items-center gap-1 rounded-full bg-[#F07828] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
