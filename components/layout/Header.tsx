"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { navigationLinks, siteConfig } from "@/data/site-config";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const useDarkText = true;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-7xl mx-auto rounded-full backdrop-blur-xl backdrop-saturate-150 border transition-all duration-300 ${
            scrolled
              ? "bg-white/88 border-white/80 py-2 px-3 sm:px-5 shadow-[0_12px_36px_rgba(23,43,61,0.16)]"
              : "bg-white/72 border-white/65 py-2.5 px-3 sm:px-5 shadow-[0_8px_32px_rgba(23,43,61,0.12)]"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="shrink-0" aria-label="Travel Gurukuls Home">
              <BrandLogo theme={useDarkText ? "light" : "dark"} />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-2"
            >
              {navigationLinks.main.map((item) => {
                const hasChildren = "children" in item && item.children;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (hasChildren) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <Link
                        href={item.href}
                        onFocus={() => setOpenDropdown(item.label)}
                        className={`inline-flex items-center gap-1 px-3 py-2 text-[0.875rem] font-medium rounded-full transition-colors ${
                          useDarkText
                            ? isActive
                              ? "text-[#F07828]"
                              : "text-[#172B3D] hover:text-[#F07828]"
                            : isActive
                            ? "text-[#F07828]"
                            : "text-white/95 hover:text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                      </Link>

                      {openDropdown === item.label && (
                        <div className="absolute left-0 top-full pt-2 w-60">
                          <div className="bg-white rounded-2xl border border-[#E8E6E2] shadow-xl shadow-[#172B3D]/10 py-2 overflow-hidden">
                            {item.children.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className="flex items-center justify-between px-4 py-2.5 text-sm text-[#252525] hover:bg-[#FAF8F4] hover:text-[#F07828] transition-colors"
                              >
                                <span>{sub.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-40" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`px-3 py-2 text-[0.875rem] font-medium rounded-full transition-colors ${
                      useDarkText
                        ? isActive
                          ? "text-[#F07828]"
                          : "text-[#172B3D] hover:text-[#F07828]"
                        : isActive
                        ? "text-[#F07828]"
                        : "text-white/95 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={siteConfig.phone.href}
                onClick={() => trackEvent("click_call", { location: "header_desktop" })}
                className={`inline-flex items-center gap-1.5 text-xs xl:text-sm font-semibold transition-colors ${
                  useDarkText
                    ? "text-[#172B3D] hover:text-[#F07828]"
                    : "text-white hover:text-[#F07828]"
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-[#F07828]" />
                <span>{siteConfig.phone.display}</span>
              </a>

              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F07828] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#D96518] transition-all"
              >
                <span>Plan Your Trip</span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                useDarkText
                  ? "bg-white border border-[#E8E6E2] text-[#172B3D]"
                  : "bg-white/15 backdrop-blur-sm border border-white/25 text-white"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col bg-[#FAF8F4]">
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#E8E6E2] bg-white">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <BrandLogo theme="light" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full border border-[#E8E6E2] flex items-center justify-center text-[#172B3D]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav aria-label="Mobile navigation" className="divide-y divide-[#E8E6E2]">
              {navigationLinks.main.map((item) => {
                const hasChildren = "children" in item && item.children;
                const isExpanded = mobileSubmenu === item.label;

                if (hasChildren) {
                  return (
                    <div key={item.label} className="py-1">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenu(isExpanded ? null : item.label)
                        }
                        className="w-full flex items-center justify-between py-3.5 text-left font-serif text-xl text-[#172B3D]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#70757A] transition-transform ${
                            isExpanded ? "rotate-180 text-[#F07828]" : ""
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <div className="pb-3 pl-3 space-y-1">
                          <Link
                            href={item.href}
                            className="block py-2 text-sm font-semibold text-[#F07828]"
                          >
                            View All {item.label}
                          </Link>
                          {item.children.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="block py-2 text-[0.95rem] text-[#252525]"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block py-4 font-serif text-xl text-[#172B3D]"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 space-y-3">
              <Link
                href="/contact#enquiry-form"
                className="flex w-full items-center justify-center rounded-full bg-[#F07828] py-3.5 text-sm font-semibold text-white"
              >
                Plan Your Trip — Free Quote
              </Link>
              <a
                href={siteConfig.phone.href}
                onClick={() => trackEvent("click_call", { location: "mobile_drawer" })}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#172B3D]/20 bg-white py-3.5 text-sm font-semibold text-[#172B3D]"
              >
                <Phone className="w-4 h-4 text-[#F07828]" />
                <span>{siteConfig.phone.display}</span>
              </a>
              <p className="pt-3 text-center text-xs text-[#70757A]">
                {siteConfig.address.full}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
