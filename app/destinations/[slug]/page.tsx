import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Phone,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  getPublishedDestinations,
  getDestinationBySlug,
} from "@/data/destinations";
import { getPackagesByDestination } from "@/data/packages";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { PackageCard } from "@/components/packages/PackageCard";
import { TrackPageView } from "@/components/shared/TrackPageView";

export function generateStaticParams() {
  return getPublishedDestinations().map((dest) => ({ slug: dest.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination || !destination.published) return {};

  return {
    title:
      destination.seoTitle ||
      `${destination.name} Tour Packages from India | Travel Gurukuls`,
    description: destination.seoDescription || destination.shortDescription,
    keywords: [
      `${destination.name} tour packages from India`,
      `${destination.name} tour packages from Delhi`,
      `${destination.name} holiday packages`,
      `${destination.name} honeymoon package`,
      `${destination.name} itinerary`,
      `best time to visit ${destination.name}`,
      `${destination.name} trip from India`,
    ],
    alternates: {
      canonical: `${siteConfig.siteUrl}/destinations/${destination.slug}`,
    },
    openGraph: {
      title: destination.seoTitle || `${destination.name} | Travel Gurukuls`,
      description: destination.seoDescription || destination.shortDescription,
      images: [{ url: destination.image, alt: destination.imageAlt }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination || !destination.published) {
    notFound();
  }

  const relatedPackages = getPackagesByDestination(destination.slug);
  const relatedDestinations = (destination.relatedDestinations || [])
    .map((s) => getDestinationBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const whatsappUrl = buildWhatsAppUrl(
    destination.whatsappMessage ||
      `Hi Travel Gurukuls, I am interested in planning a ${destination.name} trip. Please share the available packages.`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.shortDescription,
    image: destination.image,
    url: `${siteConfig.siteUrl}/destinations/${destination.slug}`,
  };

  return (
    <>
      <TrackPageView
        event="view_destination"
        params={{ destination: destination.name, slug: destination.slug }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Full-width Hero */}
      <section className="relative min-h-[62vh] flex items-end pt-32 pb-12 sm:pb-16 bg-[#0F1D2B] overflow-hidden">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/40 to-[#0F1D2B]/35"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 text-white">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations", href: "/destinations" },
              { label: destination.name },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            {destination.subRegion && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-2">
                {destination.subRegion}
              </p>
            )}
            <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.08]">
              {destination.name}
            </h1>
            <p className="mt-4 text-base sm:text-xl text-white/85 leading-relaxed">
              {destination.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/contact?destination=${encodeURIComponent(
                  destination.name
                )}#enquiry-form`}
                className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
              >
                <span>Plan My {destination.name} Trip</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#25D366] hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp About {destination.name}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts Strip */}
      <section className="bg-white border-b border-[#E8E6E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#F07828] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70757A]">
                  Best Time to Visit
                </p>
                <p className="text-sm font-semibold text-[#172B3D] mt-0.5">
                  {destination.bestTimeToVisit || "Year-round (season-dependent)"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#F07828] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70757A]">
                  Recommended Duration
                </p>
                <p className="text-sm font-semibold text-[#172B3D] mt-0.5">
                  {destination.recommendedDuration || "5 to 7 Nights"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#F07828] shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70757A]">
                  Region
                </p>
                <p className="text-sm font-semibold text-[#172B3D] mt-0.5">
                  {destination.subRegion || destination.region}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Card */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Editorial Body */}
            <div className="lg:col-span-8 space-y-14">
              {/* Overview */}
              {destination.overview && destination.overview.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                    Overview
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#172B3D] mb-5">
                    Discover {destination.name}
                  </h2>
                  <div className="space-y-4 text-[1.02rem] leading-relaxed text-[#252525]/90">
                    {destination.overview.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Why Visit */}
              {destination.whyVisit && destination.whyVisit.length > 0 && (
                <div className="bg-white rounded-3xl border border-[#E8E6E2] p-7 sm:p-8">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#172B3D] mb-5">
                    Why Visit {destination.name}?
                  </h2>
                  <ul className="space-y-3.5">
                    {destination.whyVisit.map((reason) => (
                      <li key={reason} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#F07828] shrink-0 mt-0.5" />
                        <span className="text-[0.95rem] leading-relaxed text-[#252525]">
                          {reason}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Top Attractions */}
              {destination.attractions && destination.attractions.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                    Must-See Places
                  </p>
                  <h2 className="font-serif text-3xl text-[#172B3D] mb-6">
                    Top Attractions in {destination.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {destination.attractions.map((item) => (
                      <div
                        key={item.name}
                        className="bg-white rounded-2xl border border-[#E8E6E2] p-5"
                      >
                        <h3 className="font-serif text-xl text-[#172B3D]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#70757A]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Experiences */}
              {destination.experiences && destination.experiences.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                    Curated Moments
                  </p>
                  <h2 className="font-serif text-3xl text-[#172B3D] mb-5">
                    Experiences &amp; Activities
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {destination.experiences.map((exp) => (
                      <div
                        key={exp}
                        className="flex items-start gap-3 rounded-2xl bg-white border border-[#E8E6E2] p-4"
                      >
                        <Sparkles className="w-4 h-4 text-[#F07828] shrink-0 mt-1" />
                        <span className="text-sm text-[#252525] leading-relaxed">
                          {exp}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggested Itinerary */}
              {destination.suggestedItinerary &&
                destination.suggestedItinerary.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                      Sample Flow
                    </p>
                    <h2 className="font-serif text-3xl text-[#172B3D] mb-6">
                      Suggested {destination.name} Itinerary
                    </h2>
                    <div className="space-y-4">
                      {destination.suggestedItinerary.map((item) => (
                        <div
                          key={item.day}
                          className="flex gap-4 sm:gap-5 bg-white rounded-2xl border border-[#E8E6E2] p-5"
                        >
                          <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#172B3D] text-white flex flex-col items-center justify-center">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#F07828]">
                              Day
                            </span>
                            <span className="font-serif text-xl leading-none mt-0.5">
                              {item.day}
                            </span>
                          </div>
                          <div>
                            <h3 className="font-serif text-xl text-[#172B3D]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#70757A]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Related Packages */}
              {relatedPackages.length > 0 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#172B3D] mb-6">
                    Sample {destination.name} Packages
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {relatedPackages.map((pkg) => (
                      <PackageCard key={pkg.slug} pkg={pkg} />
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {destination.faqs && destination.faqs.length > 0 && (
                <div>
                  <h2 className="font-serif text-3xl text-[#172B3D] mb-5">
                    Frequently Asked Questions
                  </h2>
                  <FAQAccordion items={destination.faqs} />
                </div>
              )}
            </div>

            {/* Sticky Enquiry Card */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-5">
                <div className="bg-[#172B3D] text-white rounded-3xl p-7 shadow-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                    Tailor-Made Planning
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl leading-snug">
                    Ready to Explore {destination.name}?
                  </h3>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    Share your preferred dates, travellers, and hotel style. Our
                    team will craft a custom itinerary and share verified pricing.
                  </p>
                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/contact?destination=${encodeURIComponent(
                        destination.name
                      )}#enquiry-form`}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F07828] py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
                    >
                      <span>Get Free Custom Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.phone.href}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#F07828]" />
                      <span>{siteConfig.phone.display}</span>
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Destinations */}
      {relatedDestinations.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-t border-[#E8E6E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-[#172B3D] mb-8">
              You May Also Love
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedDestinations.slice(0, 4).map((dest) => (
                <DestinationCard key={dest.slug} destination={dest} variant="overlay" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
