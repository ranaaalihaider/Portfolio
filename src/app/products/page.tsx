import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Layers, ShieldCheck } from "lucide-react";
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
        height: 675,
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
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, collectionSchema]),
        }}
      />

      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 md:px-8 flex-1 py-10 md:py-14">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">Products</span>
          </nav>

          {/* Header */}
          <header className="space-y-3 border-b border-border/70 pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Ali Haider Software Studio
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Software Products
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              Standalone applications built to solve real workflow bottlenecks.
              Each product has its own dedicated page with documentation,
              release downloads, and platform details.
            </p>
          </header>

          {/* Product Directory */}
          <section aria-label="Published software products" className="space-y-8">
            {softwareProducts.map((product) => (
              <article
                key={product.slug}
                className="rounded-2xl border border-border bg-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:border-primary/40 transition-colors"
              >
                <a
                  href={product.href}
                  aria-label={`Visit ${product.name} product page`}
                  className="group relative lg:col-span-6 block aspect-[16/10] lg:aspect-auto bg-[#070b14] overflow-hidden border-b lg:border-b-0 lg:border-r border-border/70"
                >
                  <img
                    src={product.heroImage}
                    alt={product.heroImageAlt}
                    className="w-full h-full object-contain bg-[#070c17] transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1120]/85 backdrop-blur-md px-2.5 py-1.5">
                    <img
                      src={product.logo}
                      alt={`${product.name} icon`}
                      width={20}
                      height={20}
                      className="w-5 h-5 rounded object-contain"
                    />
                    <span className="text-xs font-medium text-slate-100">
                      {product.version}
                    </span>
                  </div>
                </a>

                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                      <span className="text-muted-foreground">
                        {product.category}
                      </span>
                      <span className="text-muted-foreground/50">&middot;</span>
                      <span className="text-muted-foreground">
                        {product.shortName}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="text-xl font-semibold tracking-tight text-foreground">
                        <a
                          href={product.href}
                          className="hover:text-primary transition-colors"
                        >
                          {product.name}
                        </a>
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-teal-400">
                        {product.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {product.summary}
                    </p>

                    <ul className="space-y-2">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85"
                        >
                          <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {product.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted/80 text-foreground/85 border border-border"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>

                    <a
                      href={product.href}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 text-sm font-medium transition-colors"
                    >
                      <span>Open Product Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Umbrella Studio Footer Callout */}
          <section className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                <Layers className="w-4 h-4" />
                <span>Growing Multi-Product Ecosystem</span>
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Looking for custom software or upcoming releases?
              </h2>
              <p className="text-sm text-muted-foreground">
                Every new utility and SaaS tool built by Ali Haider is published
                here with direct downloads and clean documentation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Discuss a Custom Build</span>
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background hover:border-primary/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors"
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
