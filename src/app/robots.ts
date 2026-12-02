import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.skgood.tech";

  return {
    rules: {
      userAgent: "GPTBot, OAI-SearchBot, Google-Extended, ClaudeBot, Claude-SearchBot, Claude-SearchBot, Applebot-Extended",
      allow: "/",
      disallow: ["/private/", "/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
