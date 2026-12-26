import { BadgeCheck, Star, ExternalLink } from "lucide-react";
import { googleReviews, googleReviewsSummary } from "@/data/reviews";

function GoogleGIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function GoogleReviewsMarquee() {
  const marqueeItems = [...googleReviews, ...googleReviews];

  return (
    <section
      aria-label="Verified Google Reviews"
      className="py-20 sm:py-24 bg-[#F2EEE6]/55 border-y border-[#E8E6E2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Google Verified Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6E2] pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F07828] mb-2.5">
              Traveller Reviews
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-[#172B3D] leading-[1.12]">
              What Guests Say on Google
            </h2>
          </div>

          <a
            href={googleReviewsSummary.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 bg-white border border-[#E8E6E2] rounded-lg px-5 py-3.5 hover:border-[#F07828]/60 transition-colors shrink-0"
          >
            <GoogleGIcon className="w-6 h-6 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl leading-none text-[#172B3D]">
                  {googleReviewsSummary.rating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5" aria-label="4.8 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-[#70757A]">
                <BadgeCheck className="w-3.5 h-3.5 text-[#1A73E8] shrink-0" />
                <span className="font-semibold text-[#172B3D]">Google Verified</span>
                <span>· {googleReviewsSummary.totalReviews} reviews</span>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-[#70757A] group-hover:text-[#F07828] transition-colors shrink-0" />
          </a>
        </div>
      </div>

      {/* Infinite Smooth Horizontal Marquee */}
      <div className="reviews-marquee-wrapper relative mt-10 overflow-x-hidden">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#F2EEE6] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#F2EEE6] to-transparent"
        />

        <div className="reviews-marquee-track gap-5 px-4 sm:px-0">
          {marqueeItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              aria-hidden={index >= googleReviews.length}
              className="w-[310px] sm:w-[370px] shrink-0 bg-white border border-[#E8E6E2] rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Top row: Stars + Google Verified badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1A73E8]">
                    <GoogleGIcon className="w-3.5 h-3.5" />
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Review text */}
                <p className="mt-4 text-sm leading-relaxed text-[#252525]/90 line-clamp-5">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-5 pt-4 border-t border-[#E8E6E2] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-[#172B3D] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                    {getInitials(review.author)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172B3D] truncate">
                      {review.author}
                    </p>
                    <p className="text-[11px] text-[#70757A] truncate">
                      {review.meta ? `${review.meta} · ` : ""}
                      {review.relativeTime}
                    </p>
                  </div>
                </div>
                {review.trip && (
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F07828] shrink-0">
                    {review.trip.split(" · ")[0]}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#70757A]">
        <p>Hover or focus on any review to pause scrolling.</p>
        <a
          href={googleReviewsSummary.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#172B3D] hover:text-[#F07828] underline underline-offset-4 transition-colors"
        >
          Read all {googleReviewsSummary.totalReviews} reviews on Google Maps
        </a>
      </div>
    </section>
  );
}
