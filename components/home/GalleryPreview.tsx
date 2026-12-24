import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GalleryPreview() {
  const featured = galleryItems.slice(0, 6);

  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Travel Inspiration"
          title="Moments Worth Travelling For"
          description="A curated glimpse of coastlines, alpine towns, heritage skylines, and timeless escapes waiting to inspire your next departure."
          action={{ label: "Explore Full Gallery", href: "/gallery" }}
        />

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {featured.map((item, idx) => (
            <Link
              key={item.id}
              href="/gallery"
              className={`group relative overflow-hidden rounded-2xl bg-[#F2EEE6] ${
                idx === 0 || idx === 3
                  ? "aspect-[4/3] lg:aspect-[5/4]"
                  : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F07828]">
                  {item.category}
                </p>
                <p className="font-serif text-lg leading-tight mt-0.5">
                  {item.location}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B3D]"
          >
            <span>Explore Full Gallery</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
