import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import VisitorTracker from "@/components/VisitorTracker";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import {
  getPersonSchema,
  getProductsItemListSchema,
  getWebsiteSchema,
} from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ali Haider — Software Engineer & Product Studio",
    template: "%s | Ali Haider",
  },
  description:
    "Portfolio and software product studio of Ali Haider — Software Engineer building full-stack web apps, business systems, and practical utilities including PPT Remote & Mouse.",
  keywords: [
    "Ali Haider",
    "Rana Ali Haider",
    "Software Engineer Portfolio",
    "Full-Stack Developer Pakistan",
    "Software Products Studio",
    "PPT Remote and Mouse",
    "PPT Mouse Controller",
    "PowerPoint Remote Android Windows",
    "Next.js Developer",
    "Laravel Developer",
  ],
  authors: [{ name: "Ali Haider", url: SITE_URL }],
  creator: "Ali Haider",
  publisher: "Ali Haider",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Ali Haider — Software Engineer & Product Studio",
    description:
      "Full-stack software engineering portfolio and independent software products — featuring PPT Remote & Mouse for Android and Windows.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: absoluteUrl("/images/products/ppt-remote-and-mouse-hero.png"),
        width: 1200,
        height: 675,
        alt: "Ali Haider — Software Engineer & Product Studio featuring PPT Remote and Mouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Haider — Software Engineer & Product Studio",
    description:
      "Full-stack software engineering portfolio and independent software products — including PPT Remote & Mouse.",
    images: [absoluteUrl("/images/products/ppt-remote-and-mouse-hero.png")],
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    getPersonSchema(),
    getWebsiteSchema(),
    getProductsItemListSchema(),
  ];

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden w-full`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <VisitorTracker />
        <CustomCursor />
        <ScrollProgress />
        <div className="w-full overflow-x-hidden min-h-screen">{children}</div>
      </body>
    </html>
  );
}
