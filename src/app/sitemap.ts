import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://meu-portfolio-matz2.vercel.app",
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
