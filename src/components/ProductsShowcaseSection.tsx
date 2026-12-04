"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { liveProducts, type SoftwareProduct } from "@/data/products";

type SliderItem =
  | { kind: "product"; product: SoftwareProduct }
  | { kind: "studio" };

const AUTO_ADVANCE_MS = 6500;

export default function ProductsShowcaseSection() {
  const slides: SliderItem[] = [
    ...liveProducts.map((product): SliderItem => ({ kind: "product", product })),
    ...(liveProducts.length < 2 ? [{ kind: "studio" } as SliderItem] : []),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [slideCount, isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || slideCount <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-16 md:py-20 border-t border-border/60"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Software Products
            </p>
            <h2
              id="products-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
            >
              Apps &amp; tools built under one roof
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              Independent desktop, mobile, and web software engineered for daily
              utility. Click any product hero to open its dedicated landing page.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground border border-border bg-card hover:border-primary/40 rounded-lg px-3.5 py-2 transition-colors"
            >
              <span>All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {slideCount > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product slide"
                  className="w-9 h-9 rounded-lg border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next product slide"
                  className="w-9 h-9 rounded-lg border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Slider Container */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured software products slider"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl border border-border bg-card/90 overflow-hidden shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, idx) =>
              slide.kind === "product" ? (
                <article
                  key={slide.product.slug}
                  aria-hidden={activeIndex !== idx}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12"
                >
                  {/* Clickable Hero Visual Column (7 cols) */}
                  <a
                    href={slide.product.href}
                    tabIndex={activeIndex === idx ? 0 : -1}
                    aria-label={`Open ${slide.product.name} landing page`}
                    className="group relative lg:col-span-7 block aspect-[16/10] lg:aspect-auto lg:min-h-[400px] bg-[#070c17] overflow-hidden border-b lg:border-b-0 lg:border-r border-border/70"
                  >
                    <img
                      src={slide.product.heroImage}
                      alt={slide.product.heroImageAlt}
                      className="w-full h-full object-contain bg-[#070c17] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-transparent to-[#020617]/20 pointer-events-none" />

                    {/* Top-left app identity pill */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0b1120]/85 backdrop-blur-md px-2.5 py-1.5">
                      <img
                        src={slide.product.logo}
                        alt={`${slide.product.name} logo`}
                        width={22}
                        height={22}
                        className="w-5 h-5 rounded object-contain"
                      />
                      <span className="text-xs font-medium text-slate-100">
                        {slide.product.shortName}
                      </span>
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-400/20">
                        {slide.product.version}
                      </span>
                    </div>

                    {/* Top-right open cue */}
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b1120]/80 backdrop-blur-md px-2.5 py-1.5 text-xs font-medium text-slate-200 group-hover:border-teal-400/50 group-hover:text-teal-300 transition-colors">
                      <span>Launch page</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Bottom overlay metadata */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {slide.product.connectivity.map((item) => (
                          <span
                            key={item}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#0b1120]/85 backdrop-blur-md text-slate-200 border border-white/10"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-slate-300 hidden sm:inline">
                        Click hero to explore &rarr;
                      </span>
                    </div>
                  </a>

                  {/* Product Details Column (5 cols) */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Live Release
                        </span>
                        <span className="text-muted-foreground">
                          {slide.product.category}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                          <a
                            href={slide.product.href}
                            tabIndex={activeIndex === idx ? 0 : -1}
                            className="hover:text-primary transition-colors"
                          >
                            {slide.product.name}
                          </a>
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-teal-400">
                          {slide.product.tagline}
                        </p>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {slide.product.summary}
                      </p>

                      <ul className="space-y-2 pt-1">
                        {slide.product.highlights.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85"
                          >
                            <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border/70">
                      <div className="flex flex-wrap items-center gap-2">
                        {slide.product.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted/80 text-foreground/85 border border-border"
                          >
                            {platform}
                          </span>
                        ))}
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted/40 text-muted-foreground border border-border/60">
                          Free Download
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={slide.product.href}
                          tabIndex={activeIndex === idx ? 0 : -1}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2.5 text-sm font-medium transition-colors"
                        >
                          <span>Open Product Page</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <Link
                          href="/products"
                          tabIndex={activeIndex === idx ? 0 : -1}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background/70 hover:border-primary/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors"
                        >
                          <span>Product Hub</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ) : (
                /* Umbrella Studio Slide (shown while only 1 live product is published) */
                <article
                  key="studio-umbrella-slide"
                  aria-hidden={activeIndex !== idx}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7 p-6 sm:p-10 bg-gradient-to-br from-[#081021] via-[#0c162b] to-[#081021] border-b lg:border-b-0 lg:border-r border-border/70 flex flex-col justify-between gap-8 lg:min-h-[400px]">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border border-primary/25 bg-primary/10 text-primary">
                        <Layers className="w-3.5 h-3.5" />
                        Multi-Product Umbrella Platform
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground max-w-lg">
                        Practical software built with clean architecture — more
                        products in development
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                        This platform serves as both my engineering portfolio and
                        the home for standalone software tools. Every release
                        shares fast performance, offline reliability, and clear
                        documentation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-1">
                        <ShieldCheck className="w-4 h-4 text-teal-400" />
                        <div className="text-xs font-semibold text-foreground">
                          Privacy &amp; Offline First
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Local-network tools with zero unnecessary cloud lock-in.
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-1">
                        <Layers className="w-4 h-4 text-primary" />
                        <div className="text-xs font-semibold text-foreground">
                          Unified Ecosystem
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Dedicated product landing pages under one reliable hub.
                        </p>
                      </div>
                      <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-1">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <div className="text-xs font-semibold text-foreground">
                          Next Release
                        </div>
                        <p className="text-xs text-muted-foreground">
                          New developer &amp; business automation tools coming next.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Work With Me
                      </p>
                      <h4 className="text-lg sm:text-xl font-semibold text-foreground">
                        Need a custom desktop, mobile, or SaaS product?
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Beyond my own software releases, I build tailored POS
                        systems, business management platforms, APIs, and
                        AI-assisted tools for clients worldwide.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/70">
                      <Link
                        href="/#contact"
                        tabIndex={activeIndex === idx ? 0 : -1}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2.5 text-sm font-medium transition-colors"
                      >
                        <span>Start a Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveIndex(0)}
                        tabIndex={activeIndex === idx ? 0 : -1}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 hover:border-primary/40 px-4 py-2.5 text-sm font-medium text-foreground transition-colors cursor-pointer"
                      >
                        <span>Back to PPT Remote</span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>

          {/* Slider Footer Controls */}
          {slideCount > 1 && (
            <div className="px-6 py-3.5 border-t border-border/70 bg-background/50 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Choose a product slide"
              >
                {slides.map((slide, idx) => {
                  const label =
                    slide.kind === "product"
                      ? slide.product.name
                      : "Software Studio Roadmap";
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${label}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-8 bg-primary"
                          : "w-2 bg-muted-foreground/35 hover:bg-muted-foreground/60"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="tabular-nums font-medium">
                  0{activeIndex + 1} / 0{slideCount}
                </span>
                <span className="hidden sm:inline text-border">|</span>
                <span className="hidden sm:inline">
                  {slides[activeIndex].kind === "product"
                    ? slides[activeIndex].product.name
                    : "Umbrella Studio"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
