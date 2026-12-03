import type { NextConfig } from "next";

/**
 * Static product slugs hosted inside public/products/<slug>/index.html.
 * Add a new slug here whenever a static product web app is onboarded.
 */
const STATIC_PRODUCT_SLUGS = ["ppt-remote-and-mouse"];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return STATIC_PRODUCT_SLUGS.flatMap((slug) => [
      {
        source: `/products/${slug}`,
        destination: `/products/${slug}/index.html`,
      },
      {
        source: `/products/${slug}/`,
        destination: `/products/${slug}/index.html`,
      },
    ]);
  },
};

export default nextConfig;
