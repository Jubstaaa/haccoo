import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://haccoo.dev";
  const lastModified = new Date();

  return routing.locales.flatMap((locale) => [
    {
      url: `${siteUrl}/${locale}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: locale === routing.defaultLocale ? 1 : 0.9,
    },
    ...["privacy", "terms"].map((page) => ({
      url: `${siteUrl}/${locale}/${page}/`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ]);
}
