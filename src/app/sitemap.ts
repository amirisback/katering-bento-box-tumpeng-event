import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import { getAllPackageSlugs } from "@/lib/catering";

const staticRoutes = [
  "",
  "/menu",
  "/kalkulator-tamu",
  "/cara-order",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/menu" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/menu" ? 0.9 : 0.8,
  }));

  const packageEntries: MetadataRoute.Sitemap = getAllPackageSlugs().map(
    (slug) => ({
      url: `${seoConfig.siteUrl}/menu/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    })
  );

  return [...staticEntries, ...packageEntries];
}
