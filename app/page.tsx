import Link from "next/link";
import Image from "next/image";
import {
  Sliders,
  Compass,
  FileCheck2,
  Plane,
  Hotel,
  Headphones,
  ArrowRight,
  MessageCircle,
  Phone,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickEnquiryStrip } from "@/components/home/QuickEnquiryStrip";
import { RegionExplorer } from "@/components/home/RegionExplorer";
import { ExperienceShowcase } from "@/components/home/ExperienceShowcase";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { DestinationCard } from "@/components/destinations/DestinationCard";
import { PackageCard } from "@/components/packages/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { getPopularDestinations } from "@/data/destinations";
import { getFeaturedPackages } from "@/data/packages";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";

const whyChooseItems = [
  {
    icon: Sliders,
    title: "Customized Holiday Packages",
    description:
      "Every itinerary is thoughtfully tailored around your pace, interests, and preferred travel dates—never one-size-fits-all.",
  },
  {
    icon: Compass,
    title: "Personalized Travel Planning",
    description:
      "Direct human guidance to help you choose the right destination, season, and neighbourhood before you book.",
  },
  {
    icon: FileCheck2,
    title: "Visa Assistance",
    description:
      "Clear documentation checklists and practical guidance for tourist e-visas and embassy visa applications.",
  },
  {
    icon: Plane,
    title: "Flight & Transfer Support",
    description:
      "Assistance aligning comfortable flight timings with seamless airport and inter-city transfers.",
  },
  {
    icon: Hotel,
    title: "Accommodation Recommendations",
    description:
      "Curated stay suggestions ranging from boutique hideaways and family-friendly hotels to luxury pool villas.",
  },
  {
    icon: Headphones,
    title: "Dedicated Travel Support",
    description:
      "Responsive communication from your initial holiday enquiry right through pre-departure readiness.",
  },
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Share Your Travel Plans",
    description:
      "Tell us where you dream of going, when you want to travel, who is joining, and your approximate budget.",
  },
  {
    step: "02",
    title: "Get Your Customized Itinerary",
    description:
      "Receive a thoughtfully structured itinerary recommendation tailored to your preferred pace and hotel style.",
  },
  {
    step: "03",
    title: "Confirm Your Booking",
    description:
      "Refine every detail with our travel team and confirm your stays, transfers, and sightseeing directly.",
  },
  {
    step: "04",
    title: "Enjoy Your Journey",
    description:
      "Pack with confidence using clear pre-departure guidance and step into your holiday relaxed and inspired.",
  },
];

export default function HomePage() {
  const popularDestinations = getPopularDestinations();
  const featuredPackages = getFeaturedPackages();

  return (
    <>
      {/* 5.1 Cinematic Hero */}
      <HeroSection />

      {/* 5.2 Quick Enquiry Strip */}
      <QuickEnquiryStrip />

      {/* 5.3 Popular Destinations */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Destinations"
            title="Places Our Travellers Love Exploring"
            description="From turquoise Indian Ocean lagoons to alpine villages and luminous Asian cities, discover our most requested international escapes."
            action={{ label: "Explore All Destinations", href: "/destinations" }}
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {popularDestinations.map((dest, idx) => (
              <FadeUp key={dest.slug} delay={idx * 0.04}>
                <DestinationCard destination={dest} variant="overlay" />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5.4 Explore Destinations by Region */}
      <RegionExplorer />

      {/* 5.5 Holiday Experiences */}
      <ExperienceShowcase />

      {/* 5.6 Featured Holiday Packages */}
      <section className="py-20 sm:py-24 bg-white border-y border-[#E8E6E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sample Itineraries"
            title="Featured Holiday Packages"
            description="Flexible itinerary ideas designed to inspire your trip. Share your travel dates for a verified, customized quotation."
            action={{ label: "View All Packages", href: "/packages" }}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg, idx) => (
              <FadeUp key={pkg.slug} delay={idx * 0.05}>
                <PackageCard pkg={pkg} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5.7 Why Choose Travel Gurukuls */}
      <section className="py-20 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Travel Gurukuls"
            title="Travel Better. Explore More. Worry Less."
            description="Thoughtful planning turns a good trip into an effortless, deeply memorable holiday."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeUp
                  key={item.title}
                  delay={idx * 0.05}
                  className="bg-white rounded-3xl border border-[#E8E6E2] p-7 hover:border-[#F07828]/50 hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FEF3EA] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#F07828] stroke-[1.6]" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#172B3D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#70757A]">
                    {item.description}
                  </p>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.8 How It Works */}
      <section className="py-20 sm:py-24 bg-[#172B3D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="From Idea to Departure in Four Simple Steps"
            description="A clear, personal planning journey without automated guesswork."
            theme="dark"
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div
              className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[1px] bg-white/15"
              aria-hidden="true"
            />
            {howItWorksSteps.map((item, idx) => (
              <FadeUp key={item.step} delay={idx * 0.08} className="relative text-center">
                <div className="mx-auto w-16 h-16 rounded-full bg-[#172B3D] border-2 border-[#F07828] flex items-center justify-center font-serif text-xl text-[#F07828] mb-5 relative z-10">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70 max-w-xs mx-auto">
                  {item.description}
                </p>
              </FadeUp>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Start Step 1 — Share Your Plans</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5.10 Travel Inspiration Gallery (Testimonials omitted until verified reviews are supplied) */}
      <GalleryPreview />

      {/* 5.11 Final Lead-Generation Banner */}
      <section className="relative py-24 sm:py-28 overflow-hidden bg-[#0F1D2B]">
        <Image
          src="https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1800&q=80"
          alt="Serene Swiss Alps lake and mountain horizon"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-[#0F1D2B]/72"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F07828] mb-4">
            Start Planning Today
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.12]">
            Your Dream Holiday Is Just One Conversation Away.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Tell us where you want to go. Our travel experts will help you plan
            your next trip with clarity and personal care.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-8 py-4 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Plan My Holiday</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 px-7 py-4 text-sm font-semibold text-white hover:bg-white hover:text-[#172B3D] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={siteConfig.phone.href}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 px-7 py-4 text-sm font-semibold text-white hover:bg-white hover:text-[#172B3D] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{siteConfig.phone.display}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
