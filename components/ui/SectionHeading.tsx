import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  action,
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={isCenter ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
              isDark ? "text-[#F07828]" : "text-[#F07828]"
            }`}
          >
            <span className="h-[1px] w-7 bg-[#F07828]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] tracking-tight ${
            isDark ? "text-white" : "text-[#172B3D]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-base sm:text-[1.05rem] leading-relaxed ${
              isDark ? "text-white/75" : "text-[#70757A]"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {action && !isCenter && (
        <Link
          href={action.href}
          className={`group inline-flex items-center gap-2 shrink-0 text-sm font-semibold transition-colors ${
            isDark
              ? "text-white hover:text-[#F07828]"
              : "text-[#172B3D] hover:text-[#F07828]"
          }`}
        >
          <span>{action.label}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}
