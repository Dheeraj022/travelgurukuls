import type { Metadata } from "next";
import { getExperienceBySlug } from "@/data/experiences";
import { ExperienceTemplate } from "@/components/shared/ExperienceTemplate";
import { siteConfig } from "@/data/site-config";

const data = getExperienceBySlug("honeymoon")!;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  alternates: { canonical: `${siteConfig.siteUrl}/honeymoon` },
};

export default function HoneymoonPage() {
  return <ExperienceTemplate data={data} />;
}
