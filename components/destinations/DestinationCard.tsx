import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Destination } from "@/types";
import { buildWhatsAppUrl } from "@/data/site-config";

interface DestinationCardProps {
  destination: Destination;
  variant?: "overlay" | "editorial";
}

export function DestinationCard({
  destination,
  variant = "overlay",
}: DestinationCardProps) {
  const href = destination.published
    ? `/destinations/${destination.slug}`
    : `/contact?destination=${encodeURIComponent(destination.name)}#enquiry-form`;

  const whatsappUrl = buildWhatsAppUrl(
    destination.whatsappMessage ||
      `Hi Travel Gurukuls, I am interested in planning a ${destination.name} trip. Please share the available packages.`
  );

  if (variant === "editorial") {
    return (
      <article className="group flex flex-col bg-white rounded-2xl border border-[#E8E6E2] overflow-hidden hover:shadow-lg hover:shadow-[#172B3D]/6 transition-all duration-300">
        <Link href={href} className="relative aspect-[4/3] overflow-hidden bg-[#F2EEE6]">
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {!destination.published && (
            <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#172B3D]">
              Custom Enquiry
            </span>
          )}
        </Link>
        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              {destination.subRegion && (
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F07828] mb-1">
                  {destination.subRegion}
                </p>
              )}
              <h3 className="font-serif text-2xl text-[#172B3D] group-hover:text-[#F07828] transition-colors">
                <Link href={href}>{destination.name}</Link>
              </h3>
            </div>
            <Link
              href={href}
              aria-label={`Explore ${destination.name}`}
              className="shrink-0 w-9 h-9 rounded-full border border-[#E8E6E2] flex items-center justify-center text-[#172B3D] group-hover:bg-[#172B3D] group-hover:border-[#172B3D] group-hover:text-white transition-colors"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#70757A] line-clamp-2 flex-1">
            {destination.shortDescription}
          </p>
          <div className="mt-4 pt-4 border-t border-[#E8E6E2] flex items-center justify-between gap-3">
            <Link
              href={href}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#172B3D] hover:text-[#F07828] transition-colors"
            >
              {destination.published ? "Explore Guide" : "Request Itinerary"}
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#157A3D] hover:text-[#1FB858] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <Link
      href={href}
      className="group relative block aspect-[4/5] rounded-2xl overflow-hidden bg-[#172B3D]"
    >
      <Image
        src={destination.image}
        alt={destination.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/25 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
        {destination.subRegion && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-1.5">
            {destination.subRegion}
          </p>
        )}
        <h3 className="font-serif text-2xl sm:text-[1.65rem] leading-tight">
          {destination.name}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-white/80 line-clamp-2 leading-relaxed">
          {destination.shortDescription}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#F07828] transition-colors">
          <span>Explore</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
