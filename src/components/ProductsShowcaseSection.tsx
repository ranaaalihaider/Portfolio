"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";
import ScrollReveal from "./ScrollReveal";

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
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const pptLiveVersion = useLiveProductVersion(
    "ppt-remote-and-mouse",
    liveProducts[0]?.version || "v2.1.1"
  );
  const touchStartX = useRef<number | null>(null);

  const slideCount = slides.length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = (nextIndex + slideCount) % slideCount;
      setDirection(normalized >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, slideCount]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setDirection(-1);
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

  const activeSlide = slides[activeIndex];

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative py-16 lg:py-24 bg-[#080E1C] border-b border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-dots opacity-40"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Header + Controls */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
                App Publishing Hub
              </span>
              <h2
                id="products-heading"
                className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
              >
                My Software Products
              </h2>
              <p className="font-body text-sm lg:text-[16px] text-slate-400 max-w-xl">
                Standalone desktop, mobile, and web applications published under
                one roof. Click any product hero to open its full landing page.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-end">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 font-body text-sm font-medium text-slate-200 hover:border-teal-400/50 hover:text-teal-300 transition-colors mr-1"
              >
                <span>All Products</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {slideCount > 1 && (
                <>
                  <span className="font-label text-xs font-medium text-slate-400 tabular-nums mr-1">
                    0{activeIndex + 1} / 0{slideCount}
                  </span>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous product"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 hover:border-teal-400/50 hover:text-teal-300 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next product"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 hover:border-teal-400/50 hover:text-teal-300 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Animated Slider Viewport */}
        <ScrollReveal delay={0.08}>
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
            className="overflow-hidden rounded-2xl border border-white/12 bg-[#0C1426] card-rim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
          >
            <AnimatePresence mode="wait" initial={false}>
              {activeSlide.kind === "product" ? (
                <motion.article
                  key={activeSlide.product.slug}
                  initial={{ opacity: 0, x: direction * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -28 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Clickable Product Studio Bezel (7 cols) */}
                  <a
                    href={activeSlide.product.href}
                    aria-label={`Open ${activeSlide.product.name} landing page`}
                    className="group relative lg:col-span-7 flex flex-col bg-[#060B16] border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden"
                  >
                    {/* Sleek Studio Window Top Bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-[#091020]">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80 group-hover:bg-rose-400/80 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80 group-hover:bg-amber-400/80 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-600/80 group-hover:bg-emerald-400/80 transition-colors" />
                      </div>
                      <span className="font-label text-[11px] text-slate-400 truncate px-3">
                        alihaider.site{activeSlide.product.href}
                      </span>
                      <span className="inline-flex items-center gap-1 font-label text-[11px] text-teal-300 group-hover:translate-x-0.5 transition-transform">
                        <span>Open</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>

                    {/* Real Original PPT Remote & Mouse Slider Visual */}
                    <div className="relative flex-1 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[#070c17] overflow-hidden">
                      <img
                        src={activeSlide.product.heroImage}
                        alt={activeSlide.product.heroImageAlt}
                        className="w-full h-full object-contain bg-[#070c17] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                      />
                    </div>
                  </a>

                  {/* Details Column (5 cols) */}
                  <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-4">
                      <header className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-[#070C17] border border-white/12 flex items-center justify-center shrink-0 p-1.5">
                            <img
                              src={activeSlide.product.logo}
                              alt={`${activeSlide.product.name} icon`}
                              width={32}
                              height={32}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h3 className="font-headline text-xl lg:text-2xl font-semibold tracking-[-0.015em] text-white">
                              <a
                                href={activeSlide.product.href}
                                className="hover:text-teal-300 transition-colors"
                              >
                                {activeSlide.product.name}
                              </a>
                            </h3>
                            <p className="font-label text-xs text-teal-300/90">
                              {activeSlide.product.shortName} ·{" "}
                              {activeSlide.product.slug === "ppt-remote-and-mouse"
                                ? pptLiveVersion
                                : activeSlide.product.version}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-label text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Live
                        </span>
                      </header>

                      <p className="font-body text-sm leading-[23px] text-slate-300 text-pretty">
                        {activeSlide.product.summary}
                      </p>

                      <ul className="space-y-2">
                        {activeSlide.product.highlights.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 font-body text-xs sm:text-[13px] text-slate-300"
                          >
                            <Check
                              className="w-4 h-4 text-teal-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {activeSlide.product.platforms.map((platform) => {
                          const isMobile = platform
                            .toLowerCase()
                            .includes("android");
                          return (
                            <span
                              key={platform}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300 font-label text-xs"
                            >
                              {isMobile ? (
                                <Smartphone
                                  className="w-3.5 h-3.5 text-teal-400"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Monitor
                                  className="w-3.5 h-3.5 text-blue-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{platform}</span>
                            </span>
                          );
                        })}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-teal-500/10 border border-teal-400/20 text-teal-300 font-label text-xs">
                          100% Offline
                        </span>
                      </div>
                    </div>

                    <footer className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <span className="font-label text-xs text-slate-400">
                        Free APK &amp; Windows EXE
                      </span>
                      <a
                        href={activeSlide.product.href}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm shadow-[0_6px_22px_-6px_rgba(20,184,166,0.55)] hover:brightness-110 transition-all"
                      >
                        <span>Visit Product</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </footer>
                  </div>
                </motion.article>
              ) : (
                <motion.article
                  key="studio-umbrella-slide"
                  initial={{ opacity: 0, x: direction * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -28 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-7 p-6 lg:p-10 bg-gradient-to-br from-[#0A1429] via-[#0D1A33] to-[#081224] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8 lg:min-h-[420px]">
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 font-label text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/25">
                        <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Multi-Product Publishing Platform</span>
                      </span>
                      <h3 className="font-headline text-2xl font-semibold tracking-[-0.015em] text-white max-w-lg">
                        Built for shipping practical apps — more software tools
                        in development
                      </h3>
                      <p className="font-body text-sm leading-[23px] text-slate-300 max-w-lg">
                        Alongside client engineering, this studio hosts
                        standalone desktop, mobile, and web software built for
                        offline reliability, crisp interfaces, and zero bloat.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl border border-white/10 bg-[#080E1E]/85 p-4 space-y-1.5">
                        <ShieldCheck
                          className="w-4 h-4 text-teal-400"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-white">
                          Offline First
                        </div>
                        <p className="font-body text-xs text-slate-400">
                          Local-network tools with zero unnecessary cloud lock-in.
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#080E1E]/85 p-4 space-y-1.5">
                        <Layers
                          className="w-4 h-4 text-blue-400"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-white">
                          Umbrella Hub
                        </div>
                        <p className="font-body text-xs text-slate-400">
                          Dedicated product landing pages under one reliable
                          domain.
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#080E1E]/85 p-4 space-y-1.5">
                        <Sparkles
                          className="w-4 h-4 text-amber-400"
                          aria-hidden="true"
                        />
                        <div className="font-headline text-sm font-semibold text-white">
                          Next Releases
                        </div>
                        <p className="font-body text-xs text-slate-400">
                          New developer &amp; business automation tools on the
                          way.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <span className="font-label text-xs font-medium text-teal-400">
                        Custom Engineering
                      </span>
                      <h4 className="font-headline text-xl font-semibold text-white">
                        Need a custom desktop, mobile, or full-stack product?
                      </h4>
                      <p className="font-body text-sm leading-[23px] text-slate-300">
                        I design and ship POS systems, inventory platforms, REST
                        APIs, and AI-assisted business applications tailored to
                        real operational workflows.
                      </p>
                    </div>

                    <footer className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => goToSlide(0)}
                        className="font-body text-sm font-medium text-slate-400 hover:text-teal-300 transition-colors cursor-pointer"
                      >
                        &larr; Back to PPT Remote
                      </button>
                      <Link
                        href="/#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm hover:brightness-110 transition-all"
                      >
                        <span>Start a Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </footer>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </ScrollReveal>

        {/* Quick Product Switcher Strip with Animated Progress Line */}
        {slideCount > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const title =
                slide.kind === "product"
                  ? slide.product.name
                  : "Product Studio & Upcoming Releases";
              const subtitle =
                slide.kind === "product"
                  ? `${slide.product.platforms.join(" · ")} · ${
                      slide.product.slug === "ppt-remote-and-mouse"
                        ? pptLiveVersion
                        : slide.product.version
                    }`
                  : "Web · Mobile · Desktop · Automation";
              const badge = slide.kind === "product" ? "Live" : "Roadmap";

              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`relative overflow-hidden text-left p-4 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isActive
                      ? "bg-[#0F1B33] border border-teal-400/50 shadow-[0_8px_28px_-12px_rgba(20,184,166,0.4)]"
                      : "bg-[#0B1222] border border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`font-headline text-sm sm:text-base font-semibold truncate ${
                        isActive ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {title}
                    </p>
                    <p className="font-label text-xs text-slate-400 truncate mt-0.5">
                      {subtitle}
                    </p>
                  </div>
                  <span
                    className={`font-label text-xs font-medium shrink-0 ${
                      slide.kind === "product"
                        ? "text-emerald-400"
                        : "text-blue-400"
                    }`}
                  >
                    {badge}
                  </span>

                  {/* Animated Auto-Advance Progress Bar */}
                  {isActive && !isPaused && (
                    <motion.span
                      key={`progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: AUTO_ADVANCE_MS / 1000,
                        ease: "linear",
                      }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#3B82F6] to-[#14B8A6]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
