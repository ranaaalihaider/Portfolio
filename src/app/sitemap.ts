import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { liveProducts } from "@/data/products";

// Stable "last modified" date for site-wide content. Update on each content release.
const SITE_LAST_MODIFIED = new Date("2026-12-04");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [absoluteUrl("/Profile.png")],
    },
    {
      url: absoluteUrl("/products"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: liveProducts.map((p) => absoluteUrl(p.heroImage)),
    },
    {
      url: absoluteUrl("/products/ppt-remote-and-mouse/privacy"),
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = liveProducts.map((product) => ({
    url: absoluteUrl(product.href),
    lastModified: new Date(product.lastUpdated),
    changeFrequency: "weekly",
    priority: 0.9,
    images: [absoluteUrl(product.heroImage)],
  }));

  return [...staticRoutes, ...productRoutes];
}
