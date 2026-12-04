import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ali Haider — Software Engineer & Product Studio",
    short_name: "Ali Haider",
    description:
      "Portfolio and software product studio of Ali Haider featuring PPT Remote & Mouse.",
    start_url: "/",
    display: "standalone",
    background_color: "#050811",
    theme_color: "#050811",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/products/ppt-remote-and-mouse/assets/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
