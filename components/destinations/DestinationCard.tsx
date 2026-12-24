import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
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
      <article className="group flex flex-col h-full">
        <Link
          href={href}
          className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#E8E6E2] block"
        >
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {!destination.published && (
            <span className="absolute top-3 left-3 rounded-sm bg-white/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#172B3D]">
              On Request
            </span>
          )}
        </Link>
        <div className="flex flex-col flex-1 pt-4 pb-5 border-b border-[#E8E6E2] group-hover:border-[#F07828]/70 transition-colors">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70757A]">
            {destination.subRegion}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-normal text-[#172B3D] group-hover:text-[#F07828] transition-colors">
            <Link href={href}>{destination.name}</Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#70757A] line-clamp-2 flex-1">
            {destination.shortDescription}
          </p>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B3D] hover:text-[#F07828] transition-colors"
            >
              <span>{destination.published ? "Read guide" : "Enquire"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#157A3D] hover:underline"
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
      className="group relative block aspect-[3/4] rounded-xl overflow-hidden bg-[#172B3D]"
    >
      <Image
        src={destination.image}
        alt={destination.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/15 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        {destination.subRegion && (
          <p className="text-[10px] uppercase tracking-[0.16em] text-white/75">
            {destination.subRegion}
          </p>
        )}
        <h3 className="font-serif text-2xl font-normal leading-tight mt-0.5 group-hover:text-[#F07828] transition-colors">
          {destination.name}
        </h3>
      </div>
    </Link>
  );
}
