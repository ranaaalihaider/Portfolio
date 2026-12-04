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
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, collectionSchema]),
        }}
      />

      <Navbar />

      <main id="main-content" className="relative flex-1 bg-[#050811] py-12 lg:py-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-ambient opacity-70"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-label text-xs text-slate-400"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-teal-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Portfolio</span>
            </Link>
            <span>/</span>
            <span className="text-white font-medium">Products</span>
          </nav>

          {/* Header */}
          <header className="space-y-2.5 border-b border-white/[0.08] pb-8">
            <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
              Ali Haider · App Publishing Studio
            </span>
            <h1 className="font-display text-[30px] leading-[36px] lg:text-[42px] lg:leading-[50px] font-bold tracking-[-0.02em] text-white">
              Software Products
            </h1>
            <p className="font-body text-sm lg:text-[16px] text-slate-400 max-w-2xl leading-relaxed">
              Standalone desktop, mobile, and web applications built to solve
              real workflow problems. Click any product to open its full landing
              page and direct downloads.
            </p>
          </header>

          {/* Published Product Cards */}
          <section aria-label="Published software products" className="space-y-8">
            {softwareProducts.map((product) => (
              <article
                key={product.slug}
                className="rounded-2xl border border-white/12 bg-[#0C1426] overflow-hidden grid grid-cols-1 lg:grid-cols-12 card-rim hover:border-teal-400/40 transition-colors"
              >
                <a
                  href={product.href}
                  aria-label={`Visit ${product.name} product page`}
                  className="group relative lg:col-span-6 block aspect-[16/10] lg:aspect-auto bg-[#070c17] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10"
                >
                  <img
                    src={product.heroImage}
                    alt={product.heroImageAlt}
                    className="w-full h-full object-contain bg-[#070c17] transition-transform duration-500 group-hover:scale-[1.025]"
                  />
                </a>

                <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <header className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#070C17] border border-white/12 p-1.5 shrink-0">
                          <img
                            src={product.logo}
                            alt={`${product.name} icon`}
                            width={32}
                            height={32}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h2 className="font-headline text-2xl font-semibold text-white">
                            <a
                              href={product.href}
                              className="hover:text-teal-300 transition-colors"
                            >
                              {product.name}
                            </a>
                          </h2>
                          <p className="font-label text-xs text-teal-300/90">
                            {product.shortName} · {product.version}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-label text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    </header>

                    <p className="font-body text-sm leading-[23px] text-slate-300">
                      {product.summary}
                    </p>

                    <ul className="space-y-2">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 font-body text-xs sm:text-[13px] text-slate-300"
                        >
                          <Check
                            className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="font-label text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>

                    <a
                      href={product.href}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white hover:brightness-110 px-4 py-2 font-body text-sm font-medium transition-all"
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
          <section className="rounded-2xl border border-white/12 bg-gradient-to-r from-[#0C162D] to-[#081A24] p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 card-rim">
            <div className="space-y-1.5 max-w-xl">
              <div className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-teal-400">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Growing Multi-Product Ecosystem</span>
              </div>
              <h2 className="font-headline text-xl font-semibold text-white">
                Looking for custom software or upcoming releases?
              </h2>
              <p className="font-body text-sm text-slate-300">
                Every new utility and SaaS tool built by Ali Haider is published
                here with direct downloads and clean documentation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white hover:brightness-110 px-4 py-2.5 font-body text-sm font-medium transition-all"
              >
                <span>Let&apos;s Work Together</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] hover:border-teal-400/40 px-4 py-2.5 font-body text-sm font-medium text-slate-100 transition-colors"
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
