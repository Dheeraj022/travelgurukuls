import { Suspense } from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactEnquirySection } from "@/components/enquiry/ContactEnquirySection";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact Us & Plan Your Trip | Travel Gurukuls",
  description:
    "Request a free customized international holiday quote from Travel Gurukuls. Contact us via our multi-step enquiry form, WhatsApp, phone, or email.",
  alternates: { canonical: `${siteConfig.siteUrl}/contact` },
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-3">
            Let&apos;s Talk Travel
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#172B3D] leading-[1.1]">
            Plan Your Next Holiday
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#70757A] leading-relaxed">
            Complete the short 6-step enquiry below to share your travel plans,
            or connect with us directly over WhatsApp, phone, or email.
          </p>
        </div>

        <div
          id="enquiry-form"
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 scroll-mt-28"
        >
          {/* Multi-step Form */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-white rounded-3xl border border-[#E8E6E2] p-12 text-center text-sm text-[#70757A]">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactEnquirySection />
            </Suspense>
          </div>

          {/* Direct Contact Card */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-[#172B3D] text-white rounded-3xl p-7 space-y-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                  Direct Contact
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  Prefer a Quick Chat?
                </h2>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Speak directly with our travel team to discuss destinations,
                  seasons, and customized itineraries.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={siteConfig.phone.href}
                  className="flex items-start gap-3.5 text-white/90 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#F07828]" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-white/55">
                      Call Us
                    </span>
                    <span className="font-semibold text-base">
                      {siteConfig.phone.display}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.email.href}
                  className="flex items-start gap-3.5 text-white/90 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#F07828]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-white/55">
                      Email
                    </span>
                    <span className="font-semibold break-all">
                      {siteConfig.email.display}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-white/90">
                  <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#F07828]" />
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-white/55">
                      Office Address
                    </span>
                    <span className="leading-relaxed block">
                      {siteConfig.address.line1}, {siteConfig.address.line2}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
