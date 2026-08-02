import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard",
        "/messages",
        "/settings",
        "/profile",
        "/saved",
        "/reviews",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
