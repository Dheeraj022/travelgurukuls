"use client";

import Link from "next/link";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";

export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Desktop Floating WhatsApp Button (stacked cleanly above Jasmine — zero overlap) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Travel Gurukuls on WhatsApp"
        title="Chat on WhatsApp"
        onClick={() => trackEvent("click_whatsapp", { location: "floating_desktop" })}
        className="hidden md:flex fixed bottom-[92px] right-6 z-40 w-12 h-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] hover:bg-[#1FB858] hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div
        id="mobile-sticky-bar"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8E6E2] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(23,43,61,0.08)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={siteConfig.phone.href}
            onClick={() => trackEvent("click_call", { location: "mobile_sticky_bar" })}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F4] border border-[#E8E6E2] py-2.5 text-xs font-semibold text-[#172B3D] active:bg-[#F2EEE6]"
          >
            <Phone className="w-4 h-4 text-[#F07828]" />
            <span>Call</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("click_whatsapp", { location: "mobile_sticky_bar" })}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 py-2.5 text-xs font-semibold text-[#157A3D] active:bg-[#25D366]/20"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact#enquiry-form"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-[#F07828] py-2.5 text-xs font-semibold text-white active:bg-[#D96518]"
          >
            <FileText className="w-4 h-4" />
            <span>Get Quote</span>
          </Link>
        </div>
      </div>
    </>
  );
}
