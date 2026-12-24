import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, navigationLinks, buildWhatsAppUrl } from "@/data/site-config";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();
  const hasSocialLinks = Object.values(siteConfig.socialLinks).some(
    (url) => url.trim().length > 0
  );

  return (
    <footer className="bg-[#172B3D] text-white pt-16 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo theme="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              Thoughtfully planned international holidays, personalized travel
              assistance, and curated itineraries tailored to how you love to
              explore the world.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center rounded-full bg-[#F07828] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#D96518] transition-colors"
              >
                Plan Your Trip
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {navigationLinks.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-4">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {navigationLinks.footerPopularDestinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Holiday Experiences */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-4">
              Experiences
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {navigationLinks.footerExperiences.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li>
                <a
                  href={siteConfig.phone.href}
                  className="flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F07828] shrink-0 mt-0.5" />
                  <span>{siteConfig.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.email.href}
                  className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F07828] shrink-0 mt-0.5" />
                  <span>{siteConfig.email.display}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F07828] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {siteConfig.address.line1}, {siteConfig.address.line2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {year} {siteConfig.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {hasSocialLinks && (
              <div className="flex items-center gap-4">
                {siteConfig.socialLinks.instagram && (
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.socialLinks.facebook && (
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                )}
                {siteConfig.socialLinks.youtube && (
                  <a
                    href={siteConfig.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    YouTube
                  </a>
                )}
              </div>
            )}
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
