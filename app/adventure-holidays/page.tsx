import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("adventure-holidays")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: [
    "international adventure tour packages from India",
    "New Zealand adventure trip from India",
    "South Africa safari packages from India",
    "Cappadocia Turkey tour package",
    "Georgia Kazbegi tour from India",
    "Bali adventure itinerary",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/adventure-holidays` },
};

export default function AdventureHolidaysPage() {
  return <ExperienceTemplate data={data} />;
}
