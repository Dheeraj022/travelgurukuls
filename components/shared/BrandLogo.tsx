import Image from "next/image";

interface BrandLogoProps {
  theme?: "light" | "dark";
}

export function BrandLogo({ theme = "light" }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center select-none bg-white rounded-full px-[25px] py-1 ${
        theme === "dark" ? "shadow-sm" : "shadow-[0_1px_6px_rgba(23,43,61,0.06)]"
      }`}
    >
      <Image
        src="/images/travel-gurukuls-logo.png"
        alt="Travel Gurukuls"
        width={200}
        height={80}
        priority
        className="h-9 sm:h-10 md:h-11 w-auto object-contain"
      />
    </span>
  );
}
