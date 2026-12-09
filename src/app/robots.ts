import { getSiteUrl } from "@/lib/site";

import type { MetadataRoute } from "next";


export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/projetos"],
      disallow: ["/local/", "/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
