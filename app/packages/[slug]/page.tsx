import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Clock,
  MapPin,
  Check,
  X,
  ArrowRight,
  MessageCircle,
  Phone,
  Info,
  Sparkles,
} from "lucide-react";
import { travelPackages, getPackageBySlug } from "@/data/packages";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { PackageCard } from "@/components/packages/PackageCard";
import { TrackPageView } from "@/components/shared/TrackPageView";

export function generateStaticParams() {
  return travelPackages.map((pkg) => ({ slug: pkg.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};

  return {
    title: `${pkg.title} (${pkg.duration}) | Travel Gurukuls`,
    description: pkg.shortDescription,
    keywords: [
      `${pkg.destinationName} tour package from India`,
      `${pkg.destinationName} package from Delhi`,
      pkg.title,
      `${pkg.destinationName} ${pkg.duration} itinerary`,
      `${pkg.destinationName} holiday package`,
      ...pkg.holidayTypes.map((t) => `${pkg.destinationName} ${t} package`),
    ],
    alternates: { canonical: `${siteConfig.siteUrl}/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} | Travel Gurukuls`,
      description: pkg.shortDescription,
      images: [{ url: pkg.image, alt: pkg.imageAlt }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const related = pkg.relatedPackages
    .map((s) => getPackageBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Travel Gurukuls, I am interested in the "${pkg.title}" (${pkg.duration}) package. Please share customization options and current pricing.`
  );

  return (
    <>
      <TrackPageView
        event="view_package"
        params={{ package_title: pkg.title, destination: pkg.destinationName }}
      />

      <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Holiday Packages", href: "/packages" },
              { label: pkg.title },
            ]}
          />

          {/* Title Header */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F07828] mb-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {pkg.destinationName}
                </span>
                <span className="text-[#E8E6E2]">•</span>
                <span className="inline-flex items-center gap-1 text-[#172B3D]">
                  <Clock className="w-3.5 h-3.5 text-[#F07828]" />
                  {pkg.duration}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#172B3D] leading-[1.1]">
                {pkg.title}
              </h1>
            </div>

            <Link
              href={`/destinations/${pkg.destinationSlug}`}
              className="text-xs sm:text-sm font-semibold text-[#172B3D] hover:text-[#F07828] underline underline-offset-4 shrink-0"
            >
              Read Full {pkg.destinationName} Guide
            </Link>
          </div>

          {/* Image Gallery */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="relative md:col-span-8 aspect-[16/10] rounded-3xl overflow-hidden bg-[#F2EEE6]">
              <Image
                src={pkg.gallery[0]?.src || pkg.image}
                alt={pkg.gallery[0]?.alt || pkg.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="hidden md:grid md:col-span-4 grid-rows-2 gap-4">
              {(pkg.gallery.length > 1
                ? pkg.gallery.slice(1, 3)
                : [pkg.gallery[0] || { src: pkg.image, alt: pkg.imageAlt }]
              ).map((img, i) => (
                <div
                  key={`${img.src}-${i}`}
                  className="relative rounded-2xl overflow-hidden bg-[#F2EEE6]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Main Grid + Sticky Sidebar */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-12">
              {/* Intro */}
              <div className="bg-white rounded-3xl border border-[#E8E6E2] p-7">
                <h2 className="font-serif text-2xl sm:text-3xl text-[#172B3D] mb-3">
                  Overview
                </h2>
                <p className="text-[1rem] leading-relaxed text-[#252525]/90">
                  {pkg.introduction}
                </p>
                {pkg.hotelNote && (
                  <p className="mt-4 pt-4 border-t border-[#E8E6E2] text-sm text-[#70757A]">
                    <strong className="text-[#172B3D]">Accommodation Note:</strong>{" "}
                    {pkg.hotelNote}
                  </p>
                )}
              </div>

              {/* Highlights */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#172B3D] mb-4">
                  Trip Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-3 rounded-2xl bg-white border border-[#E8E6E2] p-4"
                    >
                      <Sparkles className="w-4 h-4 text-[#F07828] shrink-0 mt-1" />
                      <span className="text-sm text-[#252525] leading-relaxed">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day-wise Itinerary */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#172B3D] mb-5">
                  Day-Wise Itinerary
                </h2>
                <div className="space-y-4">
                  {pkg.itinerary.map((day) => (
                    <div
                      key={day.day}
                      className="bg-white rounded-2xl border border-[#E8E6E2] p-5 sm:p-6 flex gap-4 sm:gap-5"
                    >
                      <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#172B3D] text-white flex flex-col items-center justify-center">
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#F07828]">
                          Day
                        </span>
                        <span className="font-serif text-xl leading-none mt-0.5">
                          {day.day}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-serif text-xl text-[#172B3D]">
                          {day.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#70757A]">
                          {day.summary}
                        </p>
                        {day.highlights && day.highlights.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {day.highlights.map((hl) => (
                              <span
                                key={hl}
                                className="rounded-full bg-[#FAF8F4] border border-[#E8E6E2] px-3 py-1 text-[11px] font-medium text-[#172B3D]"
                              >
                                {hl}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-white rounded-3xl border border-[#E8E6E2] p-6">
                  <h2 className="font-serif text-2xl text-[#172B3D] mb-4">
                    Inclusions
                  </h2>
                  <ul className="space-y-3">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#252525]">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl border border-[#E8E6E2] p-6">
                  <h2 className="font-serif text-2xl text-[#172B3D] mb-4">
                    Exclusions
                  </h2>
                  <ul className="space-y-3">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#70757A]">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Optional Activities */}
              {pkg.optionalActivities && pkg.optionalActivities.length > 0 && (
                <div className="bg-white rounded-3xl border border-[#E8E6E2] p-6">
                  <h2 className="font-serif text-2xl text-[#172B3D] mb-3">
                    Optional Experiences
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#252525]">
                    {pkg.optionalActivities.map((act) => (
                      <li key={act} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F07828]" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Important Information */}
              {pkg.importantInfo.length > 0 && (
                <div className="rounded-3xl bg-[#FEF3EA]/70 border border-[#F07828]/25 p-6">
                  <h2 className="font-serif text-2xl text-[#172B3D] mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-[#F07828]" />
                    <span>Important Information</span>
                  </h2>
                  <ul className="space-y-2 text-sm text-[#252525]/85 leading-relaxed">
                    {pkg.importantInfo.map((info) => (
                      <li key={info}>• {info}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQs */}
              {pkg.faqs.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#172B3D] mb-4">
                    Package FAQs
                  </h2>
                  <FAQAccordion items={pkg.faqs} />
                </div>
              )}
            </div>

            {/* Sticky Desktop Enquiry Sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 bg-white rounded-3xl border border-[#E8E6E2] p-7 shadow-lg shadow-[#172B3D]/6 space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#70757A]">
                    Package Pricing
                  </p>
                  {pkg.startingPrice ? (
                    <p className="font-serif text-3xl text-[#172B3D] mt-1">
                      ₹{pkg.startingPrice.toLocaleString("en-IN")}
                      <span className="text-sm font-sans text-[#70757A]">
                        {" "}
                        / person
                      </span>
                    </p>
                  ) : (
                    <p className="font-serif text-3xl text-[#172B3D] mt-1">
                      Custom Quote
                    </p>
                  )}
                  <p className="mt-1.5 text-xs text-[#70757A] leading-relaxed">
                    {pkg.priceNote ||
                      "Final verified pricing is shared based on your travel dates, flights, and hotel preference."}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    href={`/contact?destination=${encodeURIComponent(
                      pkg.destinationName
                    )}#enquiry-form`}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F07828] py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={siteConfig.phone.href}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E8E6E2] py-3 text-sm font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#F07828]" />
                    <span>Call {siteConfig.phone.display}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Packages */}
          {related.length > 0 && (
            <section className="mt-20 pt-14 border-t border-[#E8E6E2]">
              <h2 className="font-serif text-3xl text-[#172B3D] mb-7">
                Related Holiday Packages
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <PackageCard key={item.slug} pkg={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
