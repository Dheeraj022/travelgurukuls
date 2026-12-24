import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("group-tours")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  alternates: { canonical: `${siteConfig.siteUrl}/group-tours` },
};

export default function GroupToursPage() {
  return <ExperienceTemplate data={data} />;
}
