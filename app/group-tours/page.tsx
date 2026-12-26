import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("group-tours")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: [
    "international group tour packages from India",
    "group tours from Delhi",
    "corporate offsite international trips India",
    "friends international trip packages",
    "Dubai group tour package",
    "Vietnam group tour from India",
    "Azerbaijan Baku group tour",
  ],
  alternates: { canonical: `${siteConfig.siteUrl}/group-tours` },
};

export default function GroupToursPage() {
  return <ExperienceTemplate data={data} />;
}
