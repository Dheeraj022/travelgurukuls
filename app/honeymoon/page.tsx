import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("honeymoon")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: [
    "international honeymoon packages from India",
    "honeymoon tour packages from Delhi",
    "Maldives honeymoon packages",
    "Bali honeymoon packages",
    "Switzerland Paris honeymoon package",
    "Santorini honeymoon from India",
    "Mauritius honeymoon package",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/honeymoon` },
};

export default function HoneymoonPage() {
  return <ExperienceTemplate data={data} />;
}
