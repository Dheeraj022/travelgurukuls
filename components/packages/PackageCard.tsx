import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { TravelPackage } from "@/types";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group flex flex-col h-full">
      <Link
        href={`/packages/${pkg.slug}`}
        className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#E8E6E2] block"
      >
        <Image
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col flex-1 pt-4 pb-5 border-b border-[#E8E6E2] group-hover:border-[#F07828]/70 transition-colors">
        <div className="flex items-center justify-between gap-2 text-xs text-[#70757A]">
          <span className="font-semibold uppercase tracking-[0.12em] text-[#F07828]">
            {pkg.destinationName}
          </span>
          <span>{pkg.duration}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-normal text-[#172B3D] group-hover:text-[#F07828] transition-colors">
          <Link href={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#70757A] line-clamp-2 flex-1">
          {pkg.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[#172B3D]">
            {pkg.startingPrice
              ? `From ₹${pkg.startingPrice.toLocaleString("en-IN")}`
              : "Custom quote"}
          </span>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link
              href={`/packages/${pkg.slug}`}
              className="text-[#172B3D] hover:text-[#F07828] transition-colors"
            >
              Details
            </Link>
            <Link
              href={`/contact?destination=${encodeURIComponent(
                pkg.destinationName
              )}#enquiry-form`}
              className="inline-flex items-center gap-1 text-[#F07828] hover:text-[#D96518] transition-colors"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
