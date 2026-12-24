import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { experiencePages } from "@/data/experiences";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceShowcase() {
  const [first, second, third, fourth, fifth] = experiencePages;

  return (
    <section className="py-20 sm:py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Travel Styles"
          title="Holidays Built Around Who You Are Travelling With"
          description="A honeymoon moves at a different pace than a family trip with kids or a friends’ getaway. Pick a starting style below."
        />

        {/* Editorial Staggered Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
          {first && (
            <Link
              href={first.route}
              className="group relative md:col-span-7 aspect-[16/10] md:min-h-[420px] rounded-xl overflow-hidden bg-[#172B3D]"
            >
              <Image
                src={first.heroImage}
                alt={first.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                <h3 className="font-serif text-3xl sm:text-4xl font-normal">
                  {first.title}
                </h3>
                <p className="mt-2 text-sm text-white/80 max-w-md leading-relaxed">
                  Private villas, quieter resorts, and unhurried days for two.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F07828]">
                  <span>See ideas</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          {second && (
            <Link
              href={second.route}
              className="group relative md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[420px] rounded-xl overflow-hidden bg-[#172B3D]"
            >
              <Image
                src={second.heroImage}
                alt={second.heroImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                <h3 className="font-serif text-3xl font-normal">{second.title}</h3>
                <p className="mt-2 text-sm text-white/80 max-w-xs leading-relaxed">
                  Comfortable rooms, realistic daily schedules, and kid-friendly stops.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F07828]">
                  <span>See ideas</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}

          {[third, fourth, fifth].filter(Boolean).map((exp) => (
            <Link
              key={exp.slug}
              href={exp.route}
              className="group md:col-span-4 flex flex-col"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E8E6E2]">
                <Image
                  src={exp.heroImage}
                  alt={exp.heroImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between gap-3 border-b border-[#E8E6E2] pb-4 group-hover:border-[#F07828] transition-colors">
                <div>
                  <h3 className="font-serif text-2xl text-[#172B3D] group-hover:text-[#F07828] transition-colors">
                    {exp.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#70757A]">{exp.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#172B3D] shrink-0 group-hover:text-[#F07828] group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
