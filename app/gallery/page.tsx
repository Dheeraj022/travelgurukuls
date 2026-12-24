import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { galleryItems } from "@/data/gallery";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Travel Stories & Inspiration Gallery | Travel Gurukuls",
  description:
    "Explore curated destination photography across beaches, alpine mountains, cultural heritage sites, cities, and wildlife escapes.",
  alternates: { canonical: `${siteConfig.siteUrl}/gallery` },
};

export default function GalleryPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Travel Gallery" }]} />

        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-3">
            Visual Journal
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#172B3D] leading-[1.1]">
            Travel Inspiration Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#70757A] leading-relaxed">
            Coastal sanctuaries, lantern-lit avenues, alpine ridges, and desert
            horizons to spark ideas for your next international journey.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <figure
              key={item.id}
              className="group bg-white rounded-3xl border border-[#E8E6E2] overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F2EEE6]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F07828]">
                  {item.region} · {item.category}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#172B3D]">
                  {item.location}
                </h2>
                <p className="mt-1.5 text-sm text-[#70757A]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#172B3D] text-white p-10 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Inspired by One of These Places?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-xl mx-auto">
            Share your favourite destination with us and we will help shape a
            personalized itinerary around your dates.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Plan My Trip</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {siteConfig.socialLinks.instagram && (
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-[#172B3D] transition-colors"
              >
                Follow on Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
