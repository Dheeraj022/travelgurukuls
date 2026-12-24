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
    router.push(`/contact?${params.toString()}#enquiry-form`);
  };

  return (
    <section className="bg-[#172B3D] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="shrink-0">
            <h2 className="font-serif text-xl sm:text-2xl text-white font-normal">
              Let&apos;s Plan Your Next Escape
            </h2>
            <p className="text-xs text-white/65 mt-0.5">
              Quick details — we&apos;ll follow up with tailored options.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 w-full lg:max-w-4xl"
          >
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Destination"
              aria-label="Destination"
              className="rounded-md bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-[#F07828] outline-none"
            />
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              aria-label="Departure month"
              className="rounded-md bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:border-[#F07828] outline-none"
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
              className="rounded-md bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:border-[#F07828] outline-none"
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
              className="rounded-md bg-white/10 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-[#F07828] outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#F07828] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors whitespace-nowrap"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
