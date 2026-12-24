import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("luxury-holidays")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  alternates: { canonical: `${siteConfig.siteUrl}/luxury-holidays` },
};

export default function LuxuryHolidaysPage() {
  return <ExperienceTemplate data={data} />;
}
