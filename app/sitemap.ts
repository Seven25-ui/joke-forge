import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://joke-forge.vercel.app";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/battle`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/leaderboard`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/login`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  // Add dynamic leaderboard filter URLs
  const languages = ["bisaya", "tagalog", "english"];
  const moods = ["corny", "hugot", "programming", "office", "dark-safe"];
  const filterPages: MetadataRoute.Sitemap = [];

  languages.forEach((lang) => {
    filterPages.push({
      url: `${baseUrl}/leaderboard?language=${lang}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.6,
    });
  });

  moods.forEach((mood) => {
    filterPages.push({
      url: `${baseUrl}/leaderboard?mood=${mood}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.6,
    });
  });

  return [...staticPages, ...filterPages];
}