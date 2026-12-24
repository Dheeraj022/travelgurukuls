import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Travel Gurukuls",
  description: "Read how Travel Gurukuls handles enquiry information and visitor privacy.",
  alternates: { canonical: `${siteConfig.siteUrl}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24 bg-[#FAF8F4]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
        <h1 className="mt-6 font-serif text-4xl sm:text-5xl text-[#172B3D]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#70757A]">
          Last updated: December 2026
        </p>

        <div className="mt-10 bg-white rounded-3xl border border-[#E8E6E2] p-7 sm:p-10 space-y-6 text-sm sm:text-[0.95rem] leading-relaxed text-[#252525]/90">
          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you choose to submit a travel enquiry through our configured
              form service or contact us via email, phone, or WhatsApp, we may
              receive your name, phone number, email address, destination
              preferences, travel dates, group size, and approximate budget.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use this information solely to respond to your holiday enquiry,
              prepare customized itinerary recommendations, share quotations, and
              communicate regarding travel planning or visa assistance you
              request.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              3. Static Website &amp; Form Services
            </h2>
            <p>
              This website operates as a static frontend without an internal user
              database or account portal. When enabled, enquiries submitted via
              the online form are transmitted directly to a configured third-party
              form handling provider solely for delivering your request to Travel
              Gurukuls. We do not store personal enquiry details in browser
              localStorage.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              4. Analytics
            </h2>
            <p>
              If analytics or advertising measurement tools are enabled on this
              site, they are used in aggregate to understand page performance and
              improve our travel planning experience.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#172B3D] mb-2">
              5. Contact Us
            </h2>
            <p>
              For any privacy-related questions, please contact{" "}
              <strong>{siteConfig.brandName}</strong> at{" "}
              <a
                href={siteConfig.email.href}
                className="text-[#F07828] hover:underline"
              >
                {siteConfig.email.display}
              </a>{" "}
              or call{" "}
              <a
                href={siteConfig.phone.href}
                className="text-[#F07828] hover:underline"
              >
                {siteConfig.phone.display}
              </a>
              .
            </p>
            <p className="mt-2 text-xs text-[#70757A]">
              Address: {siteConfig.address.full}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
