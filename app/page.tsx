import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickEnquiryStrip } from "@/components/home/QuickEnquiryStrip";
import { RegionExplorer } from "@/components/home/RegionExplorer";
import { ExperienceShowcase } from "@/components/home/ExperienceShowcase";
import { GoogleReviewsMarquee } from "@/components/home/GoogleReviewsMarquee";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { PackageCard } from "@/components/packages/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { getPopularDestinations } from "@/data/destinations";
import { getFeaturedPackages } from "@/data/packages";
import { generalFaqs } from "@/data/faqs";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";

export const metadata: Metadata = {
  title: "International Holidays & Tours | Travel Gurukuls",
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
};

const planningPrinciples = [
  {
    number: "01",
    title: "Built from a real conversation",
    description:
      "We ask how fast you like to travel, which hotels feel right, and what actually matters to you—instead of forwarding a generic PDF.",
  },
  {
    number: "02",
    title: "Practical visa & paperwork help",
    description:
      "Clear checklists, realistic timelines, and aligned flight/hotel itineraries for Schengen, UK, Japan, Dubai, Vietnam, and more.",
  },
  {
    number: "03",
    title: "Honest hotel & route advice",
    description:
      "We’ll tell you when a city deserves three nights instead of one, or which island coast suits the month you are flying.",
  },
  {
    number: "04",
    title: "Direct support, no call centres",
    description:
      "Reach the same Delhi planning desk on phone or WhatsApp—before you confirm, and while you are preparing to fly.",
  },
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Share Your Dates & Ideas",
    description:
      "Use the short form, call us, or send a quick WhatsApp message with where you’re thinking of going.",
  },
  {
    step: "02",
    title: "Review Your Draft Itinerary",
    description:
      "We put together a realistic day-by-day plan with stay options matched to your budget range.",
  },
  {
    step: "03",
    title: "Adjust & Confirm",
    description:
      "Swap hotels, add extra nights, or change sightseeing until it fits. Confirm directly when you’re ready.",
  },
  {
    step: "04",
    title: "Pack & Go",
    description:
      "Receive clear pre-departure details, transfer info, and visa readiness reminders before you fly.",
  },
];

export default function HomePage() {
  const popularDestinations = getPopularDestinations();
  const featuredPackages = getFeaturedPackages();

  const leadDestinations = popularDestinations.slice(0, 2);
  const portraitDestinations = popularDestinations.slice(2, 6);
  const compactDestinations = popularDestinations.slice(6, 10);

  return (
    <>
      {/* 1. Cinematic 6-Image Auto-Fading Hero */}
      <HeroSection />

      {/* 2. Quick Enquiry Strip */}
      <QuickEnquiryStrip />

      {/* 3. Popular Destinations — Editorial Magazine Spread */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Picks"
            title="Destinations Travellers Ask About Most"
            description="Ten favourites our Delhi desk plans week after week—each with its own full itinerary guide."
            action={{ label: "See all destinations", href: "/destinations" }}
          />

          {/* Row 1: Two wide editorial leads */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadDestinations.map((dest, idx) => (
              <FadeUp key={dest.slug} delay={idx * 0.06}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#E8E6E2]">
                    <Image
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#E8E6E2] pb-4 group-hover:border-[#F07828] transition-colors">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#172B3D] group-hover:text-[#F07828] transition-colors">
                        {dest.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#70757A] max-w-md line-clamp-2">
                        {dest.shortDescription}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#172B3D] shrink-0 group-hover:text-[#F07828] transition-colors" />
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          {/* Row 2: Four clean vertical portraits */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {portraitDestinations.map((dest, idx) => (
              <FadeUp key={dest.slug} delay={idx * 0.05}>
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="group relative block aspect-[3/4] rounded-xl overflow-hidden bg-[#172B3D]"
                >
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-white/75">
                      {dest.subRegion}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl mt-0.5 group-hover:text-[#F07828] transition-colors">
                      {dest.name}
                    </h3>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          {/* Row 3: Four compact editorial links */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
            {compactDestinations.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group flex items-center gap-3.5 py-3 border-b border-[#E8E6E2] hover:border-[#F07828] transition-colors"
              >
                <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#E8E6E2]">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-lg text-[#172B3D] truncate group-hover:text-[#F07828] transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-[11px] text-[#70757A] truncate">
                    {dest.recommendedDuration || "Custom trip"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore by Region — Clean Tab Index */}
      <RegionExplorer />

      {/* 5. Holiday Experiences */}
      <ExperienceShowcase />

      {/* 6. Featured Sample Packages */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#E8E6E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Itineraries"
            title="Starting Points You Can Reshape"
            description="No fixed group departures forced on you. Use these outlines as inspiration and ask for a current quote based on your dates."
            action={{ label: "All packages", href: "/packages" }}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {featuredPackages.map((pkg, idx) => (
              <FadeUp key={pkg.slug} delay={idx * 0.04}>
                <PackageCard pkg={pkg} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Travel Gurukuls — Open Editorial Split (no boxy icon grid) */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-3">
                Why Travel Gurukuls
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#172B3D] leading-[1.12]">
                Travel Better. Explore More. Worry Less.
              </h2>
              <p className="mt-4 text-[0.95rem] sm:text-base leading-relaxed text-[#70757A] max-w-md">
                Planning an international trip means dozens of small choices—flight
                connections, hotel neighbourhoods, transfers, and visas. From our
                office in Roop Nagar, Delhi, Travel Gurukuls plans custom holidays
                across Asia, Europe, the Middle East, Africa, the Americas, and
                Oceania so you can compare realistic options and travel with clarity.
              </p>
              <div className="mt-7 pt-6 border-t border-[#E8E6E2] flex flex-wrap gap-6 text-sm">
                <a
                  href={siteConfig.phone.href}
                  className="inline-flex items-center gap-2 font-semibold text-[#172B3D] hover:text-[#F07828] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F07828]" />
                  <span>{siteConfig.phone.display}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-[#157A3D] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp our desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E8E6E2] border-y border-[#E8E6E2]">
              {planningPrinciples.map((item) => (
                <FadeUp
                  key={item.number}
                  className="py-7 sm:py-8 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 font-serif text-lg text-[#F07828]">
                    {item.number}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#172B3D]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[0.95rem] leading-relaxed text-[#70757A] max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. How It Works — Clean Editorial Process Band */}
      <section className="py-20 sm:py-24 bg-[#172B3D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="Four Straightforward Steps"
            theme="dark"
            action={{ label: "Start your enquiry", href: "/contact#enquiry-form" }}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {howItWorksSteps.map((item) => (
              <div key={item.step} className="pt-5 border-t border-white/20">
                <span className="font-serif text-4xl text-[#F07828]/90 block mb-4">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-white font-normal">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Verified Google Reviews Marquee */}
      <GoogleReviewsMarquee />

      {/* 10. Travel Inspiration Gallery */}
      <GalleryPreview />

      {/* 11. Frequently Asked Questions (genuine detail + FAQPage schema) */}
      <section className="py-20 sm:py-24 bg-white border-t border-[#E8E6E2]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: generalFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Before You Start Planning"
            description="Quick, straightforward answers about custom itineraries, pricing, visa guidance, and how our Delhi desk works."
            align="center"
          />
          <div className="mt-10">
            <FAQAccordion items={generalFaqs} />
          </div>
        </div>
      </section>

      {/* 12. Closing Lead-Generation Banner */}
      <section className="relative py-24 sm:py-28 overflow-hidden bg-[#0F1D2B]">
        <Image
          src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1800&q=80"
          alt="Alpine lake and mountain peaks in Switzerland"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-[#0F1D2B]/70"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.12]">
            Your Dream Holiday Is Just One Conversation Away.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Tell us where you want to go and roughly when. We&apos;ll help shape
            the rest.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-md bg-[#F07828] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Plan My Holiday</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/35 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-[#172B3D] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
