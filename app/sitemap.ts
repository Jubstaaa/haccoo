import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://haccoo.dev";
  const lastModified = new Date();

  // Default locale (en) prefix yok, diğerleri için var
  const localeUrls = routing.locales
    .filter((locale) => locale !== routing.defaultLocale)
    .map((locale) => ({
      url: `${siteUrl}/${locale}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

  return [
    {
      url: siteUrl, // Default locale (en) - no prefix
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...localeUrls,
  ];
}
