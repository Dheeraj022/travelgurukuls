import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("family-holidays")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: [
    "family international tour packages from India",
    "international family holidays from Delhi",
    "Singapore family tour package",
    "Dubai family holiday package",
    "Thailand family trip from India",
    "Europe family tour packages",
    "Australia family holiday package",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/family-holidays` },
};

export default function FamilyHolidaysPage() {
  return <ExperienceTemplate data={data} />;
}
