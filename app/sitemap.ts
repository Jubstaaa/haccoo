import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://haccoo.dev";
  const locales = ["tr", "en"];
  const lastModified = new Date();

  // Ana sayfa için tüm locale versiyonları
  const pages = locales.flatMap((locale) => [
    {
      url: `${siteUrl}/${locale}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
  ]);

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...pages,
  ];
}
