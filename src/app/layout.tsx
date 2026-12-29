import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import VisitorTracker from "@/components/VisitorTracker";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import {
  getPersonSchema,
  getProductsItemListSchema,
  getSiteNavigationSchema,
  getWebsiteSchema,
} from "@/lib/structured-data";

const wixDisplay = localFont({ src: "../../node_modules/@fontsource-variable/wix-madefor-display/files/wix-madefor-display-latin-wght-normal.woff2", weight: "400 800",
  variable: "--font-wix-display",
  display: "swap",
});

const instrumentSans = localFont({ src: "../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", weight: "400 700",
  variable: "--font-instrument-sans",
  display: "swap",
});

const splineSansMono = localFont({ src: "../../node_modules/@fontsource-variable/spline-sans-mono/files/spline-sans-mono-latin-wght-normal.woff2", weight: "300 700",
  variable: "--font-spline-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050811",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ali Haider - Software Engineer & Product Studio",
    template: "%s | Ali Haider",
  },
  description:
    "Portfolio and software product studio of Ali Haider - Software Engineer building full-stack web apps, business systems, and practical utilities including PPT Remote & Mouse.",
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
    title: "Ali Haider - Software Engineer & Product Studio",
    description:
      "Full-stack software engineering portfolio and independent software products - featuring PPT Remote & Mouse for Android and Windows.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: absoluteUrl("/images/products/ppt-remote-and-mouse-hero.png"),
        width: 1200,
        height: 750,
        alt: "Ali Haider - Software Engineer & Product Studio featuring PPT Remote and Mouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ali Haider - Software Engineer & Product Studio",
    description:
      "Full-stack software engineering portfolio and independent software products - including PPT Remote & Mouse.",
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
    getSiteNavigationSchema(),
  ];

  return (
    <html
      lang="en"
      className={`${wixDisplay.variable} ${instrumentSans.variable} ${splineSansMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-hidden w-full"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10001] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <VisitorTracker />
        <ScrollProgress />
        <div className="w-full overflow-x-hidden min-h-screen">{children}</div>
        <BackToTop />
      </body>
    </html>
  );
}
