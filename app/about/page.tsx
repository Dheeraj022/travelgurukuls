import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { generalFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Travel Gurukuls | Delhi Travel Planners",
  description:
    "Meet Travel Gurukuls — a Roop Nagar, Delhi travel agency planning custom international holidays, honeymoons, family trips & visa guidance.",
  keywords: [
    "travel agency in Roop Nagar Delhi",
    "international travel agency in Delhi",
    "custom trip planner India",
    "best travel planner North Delhi",
    "Travel Gurukuls Delhi",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/about` },
};

const principles = [
  {
    number: "01",
    title: "Real planning, not forwarded templates",
    description:
      "We start with a conversation about your dates, pace, and budget rather than sending the same stock PDF to everyone.",
  },
  {
    number: "02",
    title: "Honest route & hotel advice",
    description:
      "If a destination works better in a different month or deserves an extra night, we’ll say so upfront.",
  },
  {
    number: "03",
    title: "Clear paperwork support",
    description:
      "Practical visa checklists and properly aligned flight and hotel itineraries so applications stay straightforward.",
  },
  {
    number: "04",
    title: "One desk to call or message",
    description:
      "Direct communication with our Roop Nagar, Delhi office on phone or WhatsApp throughout planning.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-3">
              About Travel Gurukuls
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#172B3D] leading-[1.1]">
              A Delhi travel desk built for better international holidays.
            </h1>
            <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-[#252525]/85">
              <p>
                At <strong>Travel Gurukuls</strong>, we work with couples,
                families, and friend groups who want their international trip
                properly planned without spending weeks comparing conflicting
                advice online.
              </p>
              <p>
                You tell us where you&apos;re leaning, when you can travel, and
                roughly what you&apos;d like to spend. We put together realistic
                day-by-day itineraries, recommend neighbourhoods and hotels that
                actually fit your group, and help keep your visa paperwork tidy.
              </p>
              <p>
                Whether it&apos;s your first trip abroad, a honeymoon, a family
                holiday during school break, or a group outing, our goal stays
                simple: clear advice, no clutter, and a trip that runs smoothly.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded-md bg-[#F07828] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
              >
                <span>Talk to our team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center rounded-md border border-[#172B3D]/30 px-6 py-3.5 text-sm font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
              >
                Explore destinations
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E8E6E2]">
              <Image
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
                alt="Golden light over Paris boulevards"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-5 pt-4 border-t border-[#E8E6E2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <p className="font-medium text-[#172B3D]">{siteConfig.address.full}</p>
              <a
                href={siteConfig.phone.href}
                className="font-semibold text-[#F07828] shrink-0"
              >
                {siteConfig.phone.display}
              </a>
            </div>
          </div>
        </div>

        {/* Hairline Principles List */}
        <div className="mt-24 pt-12 border-t border-[#E8E6E2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl text-[#172B3D] font-normal">
                How we work
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {principles.map((item) => (
                <div key={item.number} className="pt-4 border-t border-[#E8E6E2]">
                  <span className="font-serif text-lg text-[#F07828]">
                    {item.number}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-[#172B3D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#70757A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-[#172B3D] font-normal mb-6">
            Common Questions
          </h2>
          <FAQAccordion items={generalFaqs} />
        </div>
      </div>
    </div>
  );
}
