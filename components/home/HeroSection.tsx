"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Users, Sparkles } from "lucide-react";
import { travelMonths, holidayTypeOptions } from "@/lib/validations/enquiry";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2000&q=85",
    alt: "Overwater luxury villas stretching across crystal turquoise lagoon in the Maldives",
    label: "Maldives",
  },
  {
    src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2000&q=85",
    alt: "Scenic Swiss Alps mountain village overlooking a turquoise alpine lake",
    label: "Switzerland",
  },
  {
    src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=2000&q=85",
    alt: "Whitewashed cliffside architecture and cobalt domes overlooking the sea in Santorini, Greece",
    label: "Santorini, Greece",
  },
  {
    src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2000&q=85",
    alt: "Traditional wooden pagoda overlooking twilight skyline in Kyoto, Japan",
    label: "Kyoto, Japan",
  },
  {
    src: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=2000&q=85",
    alt: "Hot air balloons drifting above volcanic valleys of Cappadocia, Turkey at sunrise",
    label: "Cappadocia, Turkey",
  },
  {
    src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2000&q=85",
    alt: "Sacred Balinese temple nestled amidst lush emerald greenery in Bali, Indonesia",
    label: "Bali, Indonesia",
  },
];

const SLIDE_INTERVAL_MS = 5500;

export function HeroSection() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [holidayType, setHolidayType] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (month) params.set("month", month);
    if (travellers) params.set("adults", travellers);
    if (holidayType) params.set("type", holidayType);
    const query = params.toString();
    router.push(`/contact${query ? `?${query}` : ""}#enquiry-form`);
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-end pt-28 pb-10 sm:pb-14 overflow-hidden bg-[#0F1D2B]">
      {/* Crossfading Background Photography */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeSlide;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/45 to-[#0F1D2B]/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F1D2B]/70 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F07828] mb-4"
          >
            <span className="h-[1px] w-8 bg-[#F07828]" aria-hidden="true" />
            <span>Travel Gurukuls · International Holidays</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium text-white leading-[1.06] tracking-tight"
          >
            Your Journey Begins With Us.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-xl"
          >
            Discover the world with thoughtfully planned holidays, unforgettable
            experiences and personalized travel assistance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3D] hover:bg-[#FAF8F4] transition-colors"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#D96518] transition-colors shadow-lg shadow-[#F07828]/25"
            >
              <span>Plan My Trip</span>
            </Link>
          </motion.div>

          {/* Subtle Slide Controls & Active Destination */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero destination slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.label}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      isActive
                        ? "w-8 bg-[#F07828]"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-xs font-medium tracking-[0.12em] uppercase text-white/80">
              {HERO_SLIDES[activeSlide].label}
            </span>
          </div>
        </div>

        {/* Compact Trip Search Panel */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 lg:mt-14 rounded-3xl bg-white/95 backdrop-blur-md p-3 sm:p-4 shadow-2xl shadow-[#0F1D2B]/30 border border-white/60"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-3 flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E8E6E2]">
              <MapPin className="w-4 h-4 text-[#F07828] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-destination"
                  className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#70757A]"
                >
                  Where to?
                </label>
                <input
                  id="hero-destination"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Maldives, Bali, Europe..."
                  className="w-full bg-transparent text-sm font-medium text-[#172B3D] placeholder:text-[#70757A]/80 outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-2 flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E8E6E2]">
              <Calendar className="w-4 h-4 text-[#F07828] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-month"
                  className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#70757A]"
                >
                  Travel Month
                </label>
                <select
                  id="hero-month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#172B3D] outline-none"
                >
                  <option value="">Any month</option>
                  {travelMonths.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-2 flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E8E6E2]">
              <Users className="w-4 h-4 text-[#F07828] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-travellers"
                  className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#70757A]"
                >
                  Travellers
                </label>
                <select
                  id="hero-travellers"
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#172B3D] outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Traveller" : "Travellers"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-2 flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E8E6E2]">
              <Sparkles className="w-4 h-4 text-[#F07828] shrink-0" />
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="hero-type"
                  className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#70757A]"
                >
                  Holiday Type
                </label>
                <select
                  id="hero-type"
                  value={holidayType}
                  onChange={(e) => setHolidayType(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#172B3D] outline-none"
                >
                  <option value="">Any style</option>
                  {holidayTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.label}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-3 sm:col-span-2">
              <button
                type="submit"
                className="w-full h-full min-h-[54px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#172B3D] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#F07828] transition-colors"
              >
                <span>Find My Perfect Holiday</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
