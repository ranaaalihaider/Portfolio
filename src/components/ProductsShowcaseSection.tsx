"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Monitor,
  ShieldCheck,
  Smartphone,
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
      className="py-12 lg:py-20 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
        {/* Section Header + Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="products-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
            >
              My Products
            </h2>
            <p className="font-body text-[15px] lg:text-[17px] text-on-surface-variant max-w-prose">
              Software products built to solve real-world problems. Click any
              product showcase to open its dedicated landing page.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container border border-outline font-body text-sm font-medium text-on-surface hover:border-primary hover:text-primary transition-colors duration-180 mr-1"
            >
              <span>All Products</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            {slideCount > 1 && (
              <>
                <span className="font-label text-xs font-medium text-on-surface-variant tabular-nums mr-1">
                  0{activeIndex + 1} / 0{slideCount}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container border border-outline text-on-surface transition-colors duration-180 hover:border-primary hover:text-primary cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next product"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container border border-outline text-on-surface transition-colors duration-180 hover:border-primary hover:text-primary cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Slider Viewport */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Published software products slider"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="overflow-hidden rounded-xl border border-outline bg-surface-container shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div
            className="flex transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, idx) =>
              slide.kind === "product" ? (
                <article
                  key={slide.product.slug}
                  aria-hidden={activeIndex !== idx}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Clickable Product Hero Showcase (7 cols) */}
                  <a
                    href={slide.product.href}
                    tabIndex={activeIndex === idx ? 0 : -1}
                    aria-label={`Open ${slide.product.name} landing page`}
                    className="group relative lg:col-span-7 block bg-[#070c17] border-b lg:border-b-0 lg:border-r border-outline overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[420px]"
                  >
                    <img
                      src={slide.product.heroImage}
                      alt={slide.product.heroImageAlt}
                      className="w-full h-full object-contain bg-[#070c17] transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </a>

                  {/* Product Details Column (5 cols) */}
                  <div className="lg:col-span-5 p-6 lg:p-8 bg-surface-container flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-4">
                      <header className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-surface border border-outline flex items-center justify-center shrink-0 p-1">
                            <img
                              src={slide.product.logo}
                              alt={`${slide.product.name} icon`}
                              width={32}
                              height={32}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h3 className="font-headline text-xl lg:text-2xl font-semibold tracking-[-0.25px] text-on-surface">
                              <a
                                href={slide.product.href}
                                tabIndex={activeIndex === idx ? 0 : -1}
                                className="hover:text-primary transition-colors"
                              >
                                {slide.product.name}
                              </a>
                            </h3>
                            <p className="font-body text-xs text-on-surface-variant">
                              {slide.product.shortName} · {slide.product.version}
                            </p>
                          </div>
                        </div>

                        <span className="font-label text-xs font-medium px-2.5 py-1 rounded-full bg-success-container text-on-success-container shrink-0">
                          Live
                        </span>
                      </header>

                      <p className="font-body text-[15px] leading-[23px] text-on-surface-variant text-pretty">
                        {slide.product.summary}
                      </p>

                      <ul className="space-y-1.5">
                        {slide.product.highlights.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 font-body text-xs sm:text-[13px] text-on-surface"
                          >
                            <Check
                              className="w-4 h-4 text-success shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {slide.product.platforms.map((platform) => {
                          const isMobile = platform
                            .toLowerCase()
                            .includes("android");
                          return (
                            <span
                              key={platform}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container-low border border-outline text-on-surface-variant font-label text-xs font-medium"
                            >
                              {isMobile ? (
                                <Smartphone
                                  className="w-3.5 h-3.5 text-primary"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Monitor
                                  className="w-3.5 h-3.5 text-primary"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{platform}</span>
                            </span>
                          );
                        })}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-surface-container-low border border-outline text-on-surface-variant font-label text-xs font-medium">
                          100% Offline
                        </span>
                      </div>
                    </div>

                    <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                      <span className="font-label text-xs text-on-surface-variant truncate">
                        alihaider.site{slide.product.href}
                      </span>
                      <a
                        href={slide.product.href}
                        tabIndex={activeIndex === idx ? 0 : -1}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-body font-medium text-sm transition-colors duration-180 hover:bg-secondary"
                      >
                        <span>Visit Product</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </footer>
                  </div>
                </article>
              ) : (
                /* Second Slide: Umbrella Studio Overview (auto-replaced when 2nd live product is added) */
                <article
                  key="studio-umbrella-slide"
                  aria-hidden={activeIndex !== idx}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-7 p-6 lg:p-10 bg-card-blue border-b lg:border-b-0 lg:border-r border-outline flex flex-col justify-between gap-8 lg:min-h-[420px]">
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 font-label text-xs font-medium px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container border border-outline">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Multi-Product Umbrella Studio</span>
                      </span>
                      <h3 className="font-headline text-2xl font-semibold tracking-[-0.25px] text-on-surface max-w-lg">
                        Practical software published under one roof — more tools
                        in development
                      </h3>
                      <p className="font-body text-[15px] leading-[23px] text-on-surface-variant max-w-lg">
                        Alongside client engineering, this platform hosts
                        standalone desktop, mobile, and web software engineered
                        for offline reliability, fast performance, and everyday
                        utility.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-lg border border-outline bg-surface p-4 space-y-1">
                        <ShieldCheck
                          className="w-4 h-4 text-success"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-on-surface">
                          Offline First
                        </div>
                        <p className="font-body text-xs text-on-surface-variant">
                          Local-network tools with zero unnecessary cloud lock-in.
                        </p>
                      </div>
                      <div className="rounded-lg border border-outline bg-surface p-4 space-y-1">
                        <Layers
                          className="w-4 h-4 text-primary"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-on-surface">
                          Unified Hub
                        </div>
                        <p className="font-body text-xs text-on-surface-variant">
                          Dedicated product landing pages under one reliable domain.
                        </p>
                      </div>
                      <div className="rounded-lg border border-outline bg-surface p-4 space-y-1">
                        <Sparkles
                          className="w-4 h-4 text-secondary"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-on-surface">
                          Next Release
                        </div>
                        <p className="font-body text-xs text-on-surface-variant">
                          New developer &amp; business automation tools coming soon.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 lg:p-8 bg-surface-container flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <span className="font-label text-xs font-medium text-secondary">
                        Custom Engineering
                      </span>
                      <h4 className="font-headline text-xl font-semibold text-on-surface">
                        Need a custom desktop, mobile, or full-stack product?
                      </h4>
                      <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
                        I design and ship POS systems, inventory management
                        platforms, REST APIs, and AI-assisted business
                        applications tailored to real operational workflows.
                      </p>
                    </div>

                    <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(0)}
                        tabIndex={activeIndex === idx ? 0 : -1}
                        className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        &larr; Back to PPT Remote
                      </button>
                      <Link
                        href="/#contact"
                        tabIndex={activeIndex === idx ? 0 : -1}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-body font-medium text-sm transition-colors duration-180 hover:bg-secondary"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </footer>
                  </div>
                </article>
              )
            )}
          </div>
        </div>

        {/* Quick Product Switcher Strip (Signature Stitch Pattern) */}
        {slideCount > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              if (slide.kind === "product") {
                return (
                  <button
                    key={slide.product.slug}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left p-4 rounded-xl bg-surface-container transition-colors duration-180 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? "border-2 border-primary"
                        : "border border-outline hover:border-primary"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-headline text-base font-semibold text-on-surface truncate">
                        {slide.product.name}
                      </p>
                      <p className="font-label text-xs text-on-surface-variant truncate">
                        {slide.product.platforms.join(" · ")} ·{" "}
                        {slide.product.version}
                      </p>
                    </div>
                    <span className="font-label text-xs font-medium text-success shrink-0">
                      Live
                    </span>
                  </button>
                );
              }
              return (
                <button
                  key="studio-switcher"
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-4 rounded-xl bg-surface-container transition-colors duration-180 flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? "border-2 border-primary"
                      : "border border-outline hover:border-primary"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-headline text-base font-semibold text-on-surface truncate">
                      Product Studio &amp; Upcoming Releases
                    </p>
                    <p className="font-label text-xs text-on-surface-variant truncate">
                      Web · Mobile · Desktop · Automation
                    </p>
                  </div>
                  <span className="font-label text-xs font-medium text-secondary shrink-0">
                    Roadmap
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
