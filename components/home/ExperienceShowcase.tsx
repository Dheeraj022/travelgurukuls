import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { experiencePages } from "@/data/experiences";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceShowcase() {
  const [first, second, third, fourth, fifth] = experiencePages;

  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Holiday Experiences"
          title="Every Journey Has Its Own Rhythm"
          description="Whether celebrating a new chapter, gathering the whole family, or chasing mountain horizons, explore travel styles shaped around your moment."
        />

        {/* Editorial Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Large Feature — Honeymoon */}
          {first && (
            <Link
              href={first.route}
              className="group relative md:col-span-7 aspect-[16/11] md:aspect-auto md:min-h-[420px] rounded-3xl overflow-hidden bg-[#172B3D]"
            >
              <Image
                src={first.heroImage}
                alt={first.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                  {first.subtitle}
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl">{first.title}</h3>
                <p className="mt-2.5 text-sm sm:text-[0.95rem] text-white/80 max-w-md leading-relaxed">
                  {first.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#F07828] transition-colors">
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Stacked Right — Family */}
          {second && (
            <Link
              href={second.route}
              className="group relative md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[420px] rounded-3xl overflow-hidden bg-[#172B3D]"
            >
              <Image
                src={second.heroImage}
                alt={second.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-2">
                  {second.subtitle}
                </p>
                <h3 className="font-serif text-3xl">{second.title}</h3>
                <p className="mt-2 text-sm text-white/80 line-clamp-2">
                  {second.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#F07828] transition-colors">
                  <span>Explore Family Trips</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Bottom 3 Cards */}
          {[third, fourth, fifth].filter(Boolean).map((exp) => (
            <Link
              key={exp.slug}
              href={exp.route}
              className="group relative md:col-span-4 aspect-[4/3] rounded-3xl overflow-hidden bg-[#172B3D]"
            >
              <Image
                src={exp.heroImage}
                alt={exp.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/90 via-[#0F1D2B]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F07828] mb-1.5">
                  {exp.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem]">
                  {exp.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white group-hover:text-[#F07828] transition-colors">
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
