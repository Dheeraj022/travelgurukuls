import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import type { ExperiencePageData } from "@/types";
import { getDestinationBySlug } from "@/data/destinations";
import { travelPackages } from "@/data/packages";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { PackageCard } from "@/components/packages/PackageCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

interface ExperienceTemplateProps {
  data: ExperiencePageData;
}

export function ExperienceTemplate({ data }: ExperienceTemplateProps) {
  const destinations = data.recommendedDestinationSlugs
    .map((s) => getDestinationBySlug(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const matchingPackages = travelPackages.filter((p) =>
    p.holidayTypes.includes(data.type)
  );

  const whatsappUrl = buildWhatsAppUrl(data.whatsappMessage);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end pt-32 pb-14 bg-[#0F1D2B] overflow-hidden">
        <Image
          src={data.heroImage}
          alt={data.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/45 to-[#0F1D2B]/35"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 text-white">
          <Breadcrumbs
            theme="dark"
            items={[{ label: "Home", href: "/" }, { label: data.title }]}
          />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-2">
              {data.subtitle}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]">
              {data.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {data.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/contact?type=${encodeURIComponent(
                  data.title
                )}#enquiry-form`}
                className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
              >
                <span>Plan My {data.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#25D366] hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Ideal For */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {data.highlights.map((h) => (
                <div
                  key={h.title}
                  className="bg-white rounded-3xl border border-[#E8E6E2] p-6"
                >
                  <h2 className="font-serif text-2xl text-[#172B3D]">{h.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#70757A]">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 bg-[#172B3D] text-white rounded-3xl p-7 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                  Ideal For
                </p>
                <h3 className="font-serif text-2xl mb-5">Who Loves This Style</h3>
                <ul className="space-y-3.5">
                  {data.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#F07828] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={siteConfig.phone.href}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F07828]" />
                <span>Call {siteConfig.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Destinations */}
      <section className="py-20 bg-white border-y border-[#E8E6E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#172B3D] mb-8">
            Recommended Destinations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} variant="editorial" />
            ))}
          </div>
        </div>
      </section>

      {/* Matching Packages */}
      {matchingPackages.length > 0 && (
        <section className="py-20 bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#172B3D] mb-8">
              Sample {data.title} Packages
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-20 bg-white border-t border-[#E8E6E2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-[#172B3D] text-center mb-8">
            Planning FAQs
          </h2>
          <FAQAccordion items={data.faqs} />
          <div className="mt-10 text-center">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Request Your Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
