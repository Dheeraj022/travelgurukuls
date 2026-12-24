import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("adventure-holidays")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  alternates: { canonical: `${siteConfig.siteUrl}/adventure-holidays` },
};

export default function AdventureHolidaysPage() {
  return <ExperienceTemplate data={data} />;
}
