import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, HeartHandshake, Globe2, ShieldCheck, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { generalFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Us | Travel Gurukuls",
  description:
    "Learn about Travel Gurukuls, an international travel planning company based in Delhi dedicated to thoughtfully planned holidays and personal assistance.",
  alternates: { canonical: `${siteConfig.siteUrl}/about` },
};

const values = [
  {
    icon: Compass,
    title: "Thoughtful Curation",
    description:
      "We focus on balanced pacing, comfortable neighbourhoods, and meaningful local experiences over rushed checklists.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Guidance",
    description:
      "Every trip enquiry is handled personally—listening to your preferences, questions, and travel style before proposing options.",
  },
  {
    icon: Globe2,
    title: "Global Perspective",
    description:
      "From nearby Asian islands and Middle Eastern cities to European rail routes, Africa safaris, and Oceania road trips.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity & Transparency",
    description:
      "Honest recommendations, verified quotations shared directly, and clear inclusions so you know what to expect before departure.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

        {/* Editorial Intro */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-3">
              About Travel Gurukuls
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#172B3D] leading-[1.1]">
              Thoughtful International Travel, Planned Around You.
            </h1>
            <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-[#252525]/85">
              <p>
                Based in Delhi, <strong>Travel Gurukuls</strong> helps couples,
                families, and groups turn international travel ideas into smooth,
                well-paced holidays.
              </p>
              <p>
                Instead of overwhelming you with rigid templates, we start with a
                conversation: where you want to go, what excites you most, your
                preferred travel window, and your comfort level. From there, we
                bring together accommodation recommendations, flights, transfers,
                sightseeing ideas, and visa guidance into one clear plan.
              </p>
              <p>
                Whether it is your first trip abroad, a long-awaited honeymoon, a
                multi-generational family celebration, or a customized group
                departure, our aim is simple: help you travel better, explore
                more, and worry less.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
              >
                <span>Start Planning With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center rounded-full border border-[#172B3D] px-7 py-3.5 text-sm font-semibold text-[#172B3D] hover:bg-[#172B3D] hover:text-white transition-colors"
              >
                Explore Destinations
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#F2EEE6] shadow-xl shadow-[#172B3D]/10">
              <Image
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
                alt="Golden light over Paris boulevards symbolizing international travel"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:-left-6 bg-white rounded-2xl border border-[#E8E6E2] p-5 shadow-lg max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F07828]">
                Visit or Call Us
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#172B3D]">
                {siteConfig.address.line1}
              </p>
              <p className="text-xs text-[#70757A]">{siteConfig.address.line2}</p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-24">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-2">
              Our Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#172B3D]">
              What Guides Every Itinerary
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl border border-[#E8E6E2] p-6"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#FEF3EA] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#F07828]" />
                  </div>
                  <h3 className="font-serif text-xl text-[#172B3D]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#70757A]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* General FAQs */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-[#172B3D] text-center mb-8">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={generalFaqs} />
        </div>
      </div>
    </div>
  );
}
