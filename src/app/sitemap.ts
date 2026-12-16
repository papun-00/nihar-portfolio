import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://nihar.dev");

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-16"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
