import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { softwareProducts } from "@/data/products";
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
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, collectionSchema]),
        }}
      />

      <Navbar />

      <main className="flex-1 bg-surface-container-low py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-label text-xs text-on-surface-variant"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
            <span>/</span>
            <span className="text-on-surface font-medium">Products</span>
          </nav>

          {/* Page Header */}
          <header className="space-y-2 border-b border-outline-variant pb-8">
            <span className="font-label text-xs font-medium text-secondary">
              Ali Haider · Software Product Studio
            </span>
            <h1 className="font-display text-[32px] leading-[38px] lg:text-[44px] lg:leading-[52px] font-bold tracking-[-0.5px] text-on-surface">
              My Products
            </h1>
            <p className="font-body text-[15px] lg:text-[17px] text-on-surface-variant max-w-2xl leading-relaxed">
              Standalone applications built to solve real workflow bottlenecks.
              Each product has its own dedicated landing page with
              documentation, downloads, and platform details.
            </p>
          </header>

          {/* Published Product Cards */}
          <section aria-label="Published software products" className="space-y-8">
            {softwareProducts.map((product) => (
              <article
                key={product.slug}
                className="rounded-xl border border-outline bg-surface-container overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:border-primary transition-colors"
              >
                <a
                  href={product.href}
                  aria-label={`Visit ${product.name} product page`}
                  className="group relative lg:col-span-6 block aspect-[16/10] lg:aspect-auto bg-[#070c17] overflow-hidden border-b lg:border-b-0 lg:border-r border-outline"
                >
                  <img
                    src={product.heroImage}
                    alt={product.heroImageAlt}
                    className="w-full h-full object-contain bg-[#070c17] transition-transform duration-380 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <header className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-surface border border-outline p-1 shrink-0">
                          <img
                            src={product.logo}
                            alt={`${product.name} icon`}
                            width={32}
                            height={32}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h2 className="font-headline text-2xl font-semibold text-on-surface">
                            <a
                              href={product.href}
                              className="hover:text-primary transition-colors"
                            >
                              {product.name}
                            </a>
                          </h2>
                          <p className="font-body text-xs text-on-surface-variant">
                            {product.shortName} · {product.version}
                          </p>
                        </div>
                      </div>
                      <span className="font-label text-xs font-medium px-2.5 py-1 rounded-full bg-success-container text-on-success-container shrink-0">
                        Live
                      </span>
                    </header>

                    <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
                      {product.summary}
                    </p>

                    <ul className="space-y-1.5">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-body text-xs sm:text-[13px] text-on-surface"
                        >
                          <Check
                            className="w-4 h-4 text-success shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="font-label text-xs px-2.5 py-1 rounded-md bg-surface-container-low border border-outline text-on-surface-variant"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>

                    <a
                      href={product.href}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-on-primary hover:bg-secondary px-4 py-2 font-body text-sm font-medium transition-colors"
                    >
                      <span>Visit Product</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </footer>
                </div>
              </article>
            ))}
          </section>

          {/* Umbrella Studio Banner */}
          <section className="rounded-xl border border-outline bg-card-blue p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-secondary">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Growing Multi-Product Ecosystem</span>
              </div>
              <h2 className="font-headline text-xl font-semibold text-on-surface">
                Looking for custom software or upcoming releases?
              </h2>
              <p className="font-body text-[15px] text-on-surface-variant">
                Every new utility and SaaS tool built by Ali Haider is published
                here with direct downloads and clean documentation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-on-primary hover:bg-secondary px-4 py-2.5 font-body text-sm font-medium transition-colors"
              >
                <span>Let&apos;s Work Together</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-outline bg-surface hover:border-primary px-4 py-2.5 font-body text-sm font-medium text-on-surface transition-colors"
              >
                <span>Back to Portfolio</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
