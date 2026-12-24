import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-20 bg-[#FAF8F4]">
      <div className="max-w-lg text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#FEF3EA] flex items-center justify-center mb-6">
          <Compass className="w-7 h-7 text-[#F07828]" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F07828] mb-2">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#172B3D]">
          Let&apos;s Get You Back on Track
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#70757A] leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore
          our international destinations or plan your next holiday with us.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#172B3D] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#F07828] transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/destinations"
            className="inline-flex items-center rounded-full border border-[#E8E6E2] bg-white px-7 py-3.5 text-sm font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
          >
            Browse Destinations
          </Link>
        </div>
      </div>
    </div>
  );
}
