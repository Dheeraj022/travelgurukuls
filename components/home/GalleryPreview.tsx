import Link from "next/link";
import Image from "next/image";
import { galleryItems } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GalleryPreview() {
  const featured = galleryItems.slice(0, 6);

  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="From Our Moodboard"
          title="Scenes Worth Packing For"
          description="Coastlines, mountain valleys, old-quarter lanes, and skylines across the places we book most often."
          action={{ label: "View gallery", href: "/gallery" }}
        />

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
          {featured.map((item) => (
            <Link key={item.id} href="/gallery" className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#E8E6E2]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <p className="font-serif text-base sm:text-lg text-[#172B3D] group-hover:text-[#F07828] transition-colors truncate">
                  {item.location}
                </p>
                <span className="hidden sm:inline text-[11px] text-[#70757A] shrink-0">
                  {item.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
