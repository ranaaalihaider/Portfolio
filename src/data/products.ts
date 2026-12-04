export type ProductStatus = "live" | "beta" | "coming-soon";

export interface SoftwareProduct {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  category: string;
  version: string;
  status: ProductStatus;
  platforms: string[];
  connectivity: string[];
  heroImage: string;
  heroImageAlt: string;
  logo: string;
  accentColor: string;
  href: string;
  sourceFolder: string;
  githubReleasesUrl?: string;
  price: string;
  priceCurrency: string;
  highlights: string[];
  lastUpdated: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    operatingSystem: string;
    applicationCategory: string;
  };
}

/**
 * Umbrella Product Registry — Single Source of Truth.
 *
 * Adding a new product entry here automatically updates:
 * 1. Top Navbar "Products" dropdown (desktop & mobile)
 * 2. Landing Page "Products" hero showcase slider
 * 3. /products catalog hub page
 * 4. /sitemap.xml for search engine bots
 * 5. Footer internal backlinks & JSON-LD structured data
 *
 * See PRODUCTS_ARCHITECTURE.md for the full onboarding checklist.
 */
export const softwareProducts: SoftwareProduct[] = [
  {
    slug: "ppt-remote-and-mouse",
    name: "PPT Remote & Mouse",
    shortName: "PPT Mouse & Controller",
    tagline: "Wireless PowerPoint Presenter, Trackpad & Windows PC Companion",
    summary:
      "Control PowerPoint, PDFs, and your Windows desktop right from your Android phone over local Wi-Fi or Bluetooth. Includes a dual-layer laser pointer, live ink annotations, speaker notes, and two-way LAN file transfer — 100% offline with zero cloud accounts.",
    category: "Desktop & Mobile Utility",
    version: "v2.0.1",
    status: "live",
    platforms: ["Android", "Windows 10 / 11"],
    connectivity: ["Local Wi-Fi", "Bluetooth Classic", "100% Offline"],
    heroImage: "/images/products/ppt-remote-and-mouse-hero.png",
    heroImageAlt:
      "PPT Remote and Mouse — Android wireless presenter controlling a Windows PowerPoint slide with a teal laser pointer",
    logo: "/products/ppt-remote-and-mouse/assets/logo.png",
    accentColor: "#14b8a6",
    href: "/products/ppt-remote-and-mouse",
    sourceFolder: "Products/PPT_Remote_and_Mouse Web",
    githubReleasesUrl:
      "https://github.com/ranaaalihaider/PPT-Mouse-Controller-APK-and-Exe-Files-/releases",
    price: "0",
    priceCurrency: "USD",
    highlights: [
      "Dual-layer Win32 laser pointer & click-through live ink annotations",
      "PowerPoint COM Presenter View with speaker notes & slide thumbnails",
      "Precision multi-touch wireless trackpad, keyboard & media controls",
      "Two-way SHA-256 verified Wi-Fi file transfer & QR instant pairing",
    ],
    lastUpdated: "2026-12-04",
    seo: {
      title:
        "PPT Remote and Mouse — Wireless Presenter, Trackpad & Windows Companion",
      description:
        "Turn your Android phone into a precision wireless trackpad, PowerPoint presenter with dual-layer laser pointer, live ink annotations, and two-way Wi-Fi file transfer companion for Windows. 100% offline.",
      keywords: [
        "PPT Remote and Mouse",
        "PPT Mouse Controller",
        "PowerPoint remote Android Windows",
        "wireless trackpad Android to PC",
        "offline presentation remote",
        "laser pointer presenter app",
        "Ali Haider software products",
      ],
      operatingSystem: "Android, Windows 10, Windows 11",
      applicationCategory: "UtilitiesApplication",
    },
  },
];

export const liveProducts = softwareProducts.filter(
  (product) => product.status === "live" || product.status === "beta"
);

export function getProductBySlug(slug: string): SoftwareProduct | undefined {
  return softwareProducts.find((product) => product.slug === slug);
}
