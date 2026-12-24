import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions | Travel Gurukuls",
  description: "General website terms and travel enquiry conditions for Travel Gurukuls.",
  alternates: { canonical: `${siteConfig.siteUrl}/terms-and-conditions` },
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms & Conditions" },
          ]}
        />
        <h1 className="mt-6 font-serif text-4xl sm:text-5xl text-[#172B3D]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#70757A]">
          Last updated: December 2026
        </p>

        <div className="mt-10 bg-white rounded-3xl border border-[#E8E6E2] p-7 sm:p-10 space-y-6 text-sm sm:text-[0.95rem] leading-relaxed text-[#252525]/90">
          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              1. Website Purpose
            </h2>
            <p>
              This website provides destination inspiration, sample holiday
              itineraries, and enquiry options for Travel Gurukuls. Submitting an
              enquiry does not constitute a confirmed booking, reservation, or
              payment agreement.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              2. Sample Itineraries &amp; Pricing
            </h2>
            <p>
              All sample packages, itineraries, and suggested durations shown on
              this site are indicative concepts. Actual availability, hotel
              categories, inclusions, taxes, and pricing are confirmed directly in
              writing by Travel Gurukuls at the time of quotation and booking.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              3. Passports, Visas &amp; Entry Requirements
            </h2>
            <p>
              Travellers are responsible for holding valid passports, visas,
              vaccinations, and travel documentation required by their destination
              and transit countries. Visa approval and entry clearance rest solely
              with the respective embassy or immigration authority.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              4. External Links &amp; Third-Party Suppliers
            </h2>
            <p>
              Travel arrangements such as flights, hotels, cruises, and excursions
              are operated by independent suppliers whose specific booking,
              cancellation, and rescheduling terms will apply upon confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              5. Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={siteConfig.email.href}
                className="text-[#F07828] hover:underline"
              >
                {siteConfig.email.display}
              </a>{" "}
              or by writing to {siteConfig.address.full}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
