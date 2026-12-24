import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
      className={`flex flex-col gap-4 ${
        isCenter
          ? "items-center text-center max-w-2xl mx-auto"
          : "md:flex-row md:items-end md:justify-between border-b pb-6 " +
            (isDark ? "border-white/15" : "border-[#E8E6E2]")
      } ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.18em] mb-2.5 ${
              isDark ? "text-[#F07828]" : "text-[#F07828]"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.12] tracking-[-0.015em] ${
            isDark ? "text-white" : "text-[#172B3D]"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-[0.95rem] sm:text-base leading-relaxed max-w-xl ${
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
          className={`group inline-flex items-center gap-2 shrink-0 text-sm font-medium pb-0.5 border-b transition-colors ${
            isDark
              ? "text-white border-white/40 hover:text-[#F07828] hover:border-[#F07828]"
              : "text-[#172B3D] border-[#172B3D]/30 hover:text-[#F07828] hover:border-[#F07828]"
          }`}
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
