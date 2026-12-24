import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { getPublishedDestinations } from "@/data/destinations";
import { travelPackages } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/destinations",
    "/packages",
    "/honeymoon",
    "/family-holidays",
    "/luxury-holidays",
    "/adventure-holidays",
    "/group-tours",
    "/visa-assistance",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const destinationEntries: MetadataRoute.Sitemap = getPublishedDestinations().map(
    (dest) => ({
      url: `${baseUrl}/destinations/${dest.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: dest.popular ? 0.9 : 0.75,
    })
  );

  const packageEntries: MetadataRoute.Sitemap = travelPackages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...destinationEntries, ...packageEntries];
}
