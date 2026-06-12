import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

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
