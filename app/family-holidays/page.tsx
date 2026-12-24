import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("family-holidays")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  alternates: { canonical: `${siteConfig.siteUrl}/family-holidays` },
};

export default function FamilyHolidaysPage() {
  return <ExperienceTemplate data={data} />;
}
