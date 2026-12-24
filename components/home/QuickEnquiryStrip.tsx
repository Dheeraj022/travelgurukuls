"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { travelMonths } from "@/lib/validations/enquiry";

export function QuickEnquiryStrip() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (month) params.set("month", month);
    if (travellers) params.set("adults", travellers);
    // Avoid placing personal phone number in URL query string
    router.push(`/contact?${params.toString()}#enquiry-form`);
  };

  return (
    <section className="bg-[#172B3D] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="shrink-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-1.5">
              Quick Trip Enquiry
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Let&apos;s Plan Your Next Escape
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 w-full lg:max-w-4xl"
          >
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination"
              aria-label="Destination"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-[#F07828] outline-none"
            />
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              aria-label="Departure month"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white focus:border-[#F07828] outline-none"
            >
              <option value="" className="text-[#172B3D]">
                Departure month
              </option>
              {travelMonths.map((m) => (
                <option key={m} value={m} className="text-[#172B3D]">
                  {m}
                </option>
              ))}
            </select>
            <select
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              aria-label="Number of travellers"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white focus:border-[#F07828] outline-none"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                <option key={num} value={num} className="text-[#172B3D]">
                  {num} {num === 1 ? "Traveller" : "Travellers"}
                </option>
              ))}
            </select>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Mobile number"
              aria-label="Mobile number"
              className="rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-[#F07828] outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F07828] px-5 py-3 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors whitespace-nowrap"
            >
              <span>Get My Free Quote</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
