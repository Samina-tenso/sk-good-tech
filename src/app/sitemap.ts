import { MetadataRoute } from "next";
import { fetchAllCases } from "./data/cases";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cases = await fetchAllCases();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.skgood.tech";

  const staticPages = [
    { url: baseUrl, changeFrequency: "yearly" as const, priority: 1.0 },
    {
      url: `${baseUrl}/cases`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/mjuk`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  const casePages = cases.map((caseItem) => ({
    url: `${baseUrl}/cases/${caseItem.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));
  return [...staticPages, ...casePages];
}
