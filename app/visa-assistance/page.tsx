import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck2, ClipboardList, CalendarClock, ShieldAlert, ArrowRight, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { visaFaqs } from "@/data/faqs";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Visa Assistance for Indian Travellers | Travel Gurukuls",
  description:
    "Visa documentation checklists and timelines for Indians — Schengen, UK, Japan, Australia, Dubai e-visa, Vietnam e-visa & visa-on-arrival trips.",
  keywords: [
    "visa assistance Delhi",
    "Schengen visa assistance for Indians",
    "Dubai tourist visa from India",
    "Vietnam e-visa for Indians",
    "Japan tourist visa from India",
    "UK tourist visa assistance Delhi",
    "Australia tourist visa from India",
    "visa-free international trips from India",
    "visa on arrival countries for Indian passport",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/visa-assistance` },
};

const visaRegions = [
  {
    title: "E-Visa & Streamlined Entry",
    examples: "Dubai (UAE), Sri Lanka, Vietnam, Azerbaijan, Georgia, Turkey (eligible passports)",
    note: "Typically faster online processes; we recommend preparing documents 2–4 weeks prior.",
  },
  {
    title: "Visa-on-Arrival Destinations",
    examples: "Maldives, Thailand, Bali (Indonesia), Mauritius, Nepal, Bhutan",
    note: "Entry policies can change periodically; confirm passport validity and return ticket requirements.",
  },
  {
    title: "Embassy / Sticker Visa Destinations",
    examples: "Schengen (Europe), United Kingdom, Japan, Australia, New Zealand, South Africa, USA, Canada",
    note: "Plan 6–10 weeks ahead to allow ample time for appointments and processing.",
  },
];

const steps = [
  {
    icon: ClipboardList,
    title: "Destination-Specific Checklist",
    description:
      "Receive a clear list of documents relevant to your travel destination and traveller profile.",
  },
  {
    icon: FileCheck2,
    title: "Itinerary & Support Papers",
    description:
      "Ensure hotel confirmations, flight plans, and day-wise outlines align consistently with your application.",
  },
  {
    icon: CalendarClock,
    title: "Timeline Planning",
    description:
      "Practical advice on when to submit applications ahead of peak holiday travel windows.",
  },
];

export default function VisaAssistancePage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hi Travel Gurukuls, I would like guidance on visa documentation for my upcoming international trip."
  );

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Visa Assistance" }]}
        />

        <div className="mt-6 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-2.5">
            Visa Help
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#172B3D] leading-[1.1]">
            Visa Assistance &amp; Documentation
          </h1>
          <p className="mt-3 text-base text-[#70757A] leading-relaxed">
            Clear checklists, realistic timelines, and properly aligned flight
            and hotel itineraries so your visa file stays straightforward.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-md bg-[#F07828] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors"
            >
              <span>Request visa guidance</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* How We Help */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="bg-white rounded-3xl border border-[#E8E6E2] p-7">
                <div className="w-12 h-12 rounded-2xl bg-[#FEF3EA] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-[#F07828]" />
                </div>
                <h2 className="font-serif text-2xl text-[#172B3D]">{s.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#70757A]">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Categories */}
        <div className="mt-16">
          <h2 className="font-serif text-3xl text-[#172B3D] mb-6">
            Common Visa Pathways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visaRegions.map((item) => (
              <div
                key={item.title}
                className="bg-[#172B3D] text-white rounded-3xl p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#F07828] font-medium leading-relaxed">
                    {item.examples}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-white/15 text-xs text-white/75 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-[#FEF3EA] border border-[#F07828]/25 p-5 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#F07828] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#252525]/85 leading-relaxed">
              <strong>Important Note:</strong> Visa issuance, processing times,
              and entry approval rest solely with the respective embassy,
              consulate, or immigration authority. Always verify official rules
              before confirming non-refundable travel arrangements.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl text-[#172B3D] text-center mb-8">
            Visa FAQs
          </h2>
          <FAQAccordion items={visaFaqs} />
        </div>
      </div>
    </div>
  );
}
