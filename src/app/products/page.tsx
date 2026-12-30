import type { Metadata } from "next";
import { PremiumProductsDirectory } from "@/components/PremiumPortfolio";
import { absoluteUrl } from "@/lib/site";
import {
  getBreadcrumbSchema,
  getProductsItemListSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Software Products",
  description:
    "Explore independent desktop, mobile, and web software products engineered by Ali Haider — including PPT Remote & Mouse for Android and Windows.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Software Products | Ali Haider",
    description:
      "Independent desktop, mobile, and web software tools built by Ali Haider — starting with PPT Remote & Mouse.",
    url: absoluteUrl("/products"),
    type: "website",
    images: [
      {
        url: absoluteUrl("/images/products/ppt-remote-and-mouse-hero.png"),
        width: 1200,
        height: 750,
        alt: "Ali Haider Software Products — PPT Remote and Mouse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Products | Ali Haider",
    description:
      "Explore practical desktop, mobile, and web software tools built by Ali Haider.",
    images: [absoluteUrl("/images/products/ppt-remote-and-mouse-hero.png")],
  },
};

export default function ProductsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Software Products by Ali Haider",
    url: absoluteUrl("/products"),
    description:
      "Directory of software applications developed and maintained by Ali Haider.",
    mainEntity: getProductsItemListSchema(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, collectionSchema]),
        }}
      />
      <PremiumProductsDirectory />
    </>
  );
}
