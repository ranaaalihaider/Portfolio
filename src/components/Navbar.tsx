"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Layers, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import { useLiveProductVersion } from "@/hooks/useLiveProductVersion";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "about", label: "About", href: "/#about" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const pptLiveVersion = useLiveProductVersion(
    "ppt-remote-and-mouse",
    liveProducts[0]?.version || "v2.1.1"
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "home",
      "products",
      "projects",
      "about",
      "services",
      "experience",
      "skills",
      "contact",
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(
    /[^0-9]/g,
    ""
  )}?text=Hey%20Ali%20Haider%20we%20want%20to%20hire%20you`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050811]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.75)]"
          : "bg-[#050811]/75 backdrop-blur-md border-b border-white/[0.06]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <Link
          href="/"
          aria-label="Ali Haider — Home"
          className="group flex items-center gap-2.5 text-on-surface"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#14B8A6] text-white flex items-center justify-center font-label text-xs font-semibold tracking-wide shadow-[0_0_20px_-4px_rgba(20,184,166,0.65)] group-hover:scale-105 transition-transform">
            AH
          </span>
          <div className="flex items-center gap-2">
            <span className="font-headline font-semibold text-[15px] tracking-tight text-slate-100 group-hover:text-white transition-colors">
              {personalInfo.name}
            </span>
            <span className="hidden sm:inline-flex items-center rounded-md border border-teal-400/25 bg-teal-500/10 px-1.5 py-0.5 font-label text-[10px] font-medium text-teal-300">
              STUDIO
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Pill Bar */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0B1222]/85 px-2 py-1"
        >
          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-body text-sm font-medium transition-all cursor-pointer ${
                activeSection === "products" || productsOpen
                  ? "bg-white/[0.09] text-white"
                  : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <span>Products</span>
              <span className="inline-flex items-center justify-center rounded-full bg-teal-400/20 text-teal-300 px-1.5 py-0.5 font-label text-[10px] font-semibold leading-none">
                {liveProducts.length}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  productsOpen ? "rotate-180 text-teal-300" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full pt-3 w-[360px]">
                <div
                  role="menu"
                  aria-label="Software Products"
                  className="rounded-2xl border border-white/12 bg-[#0B1224] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden card-rim"
                >
                  <div className="px-4 py-2.5 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between">
                    <span className="font-label text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      Published Software
                    </span>
                    <Link
                      href="/#products"
                      onClick={() => setProductsOpen(false)}
                      className="font-label text-[11px] font-medium text-teal-300 hover:text-teal-200 transition-colors"
                    >
                      Showcase &darr;
                    </Link>
                  </div>

                  <div className="p-2 space-y-1">
                    {liveProducts.map((product) => (
                      <a
                        key={product.slug}
                        href={product.href}
                        role="menuitem"
                        onClick={() => setProductsOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-all"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} icon`}
                          width={38}
                          height={38}
                          className="w-9 h-9 rounded-lg border border-white/10 bg-[#070C17] shrink-0 object-contain p-0.5"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-headline text-sm font-semibold text-slate-100 group-hover:text-teal-300 transition-colors truncate">
                              {product.name}
                            </span>
                            <span className="font-label text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 shrink-0">
                              {product.slug === "ppt-remote-and-mouse"
                                ? pptLiveVersion
                                : product.version}
                            </span>
                          </div>
                          <p className="font-body text-xs text-slate-400 mt-0.5 line-clamp-1">
                            {product.shortName} · {product.platforms.join(" & ")}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-teal-300 shrink-0 mt-0.5 transition-colors" />
                      </a>
                    ))}
                  </div>

                  <div className="px-4 py-2.5 border-t border-white/[0.07] bg-white/[0.02] flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-blue-400 hover:text-teal-300 transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>All Products Directory</span>
                    </Link>
                    <span className="font-label text-[10px] text-slate-500">
                      alihaider.site
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-full font-body text-sm font-medium transition-all ${
                  isActive
                    ? "bg-white/[0.1] text-white"
                    : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm shadow-[0_6px_22px_-6px_rgba(20,184,166,0.6)] hover:brightness-110 transition-all"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <Link
            href="/products"
            className="lg:hidden px-2.5 py-1.5 rounded-lg border border-teal-400/25 bg-teal-500/10 text-teal-300 font-label text-xs font-medium"
          >
            Products
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Toggle navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 hover:border-teal-400/40 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080E1D] px-5 py-5">
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-white/10 bg-[#0D1528] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-slate-100"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Products</span>
                  <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-teal-400/15 text-teal-300">
                    {liveProducts.length}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="px-2 pb-2 pt-2 border-t border-white/[0.07] space-y-1">
                  {liveProducts.map((product) => (
                    <a
                      key={product.slug}
                      href={product.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg p-2 hover:bg-white/[0.06] transition-colors"
                    >
                      <img
                        src={product.logo}
                        alt={`${product.name} icon`}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-md border border-white/10 bg-[#070C17] object-contain p-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-headline text-sm font-semibold text-slate-100 truncate">
                          {product.name}
                        </div>
                        <div className="font-label text-[11px] text-slate-400 truncate">
                          {product.shortName} ·{" "}
                          {product.slug === "ppt-remote-and-mouse"
                            ? pptLiveVersion
                            : product.version}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-teal-300 shrink-0" />
                    </a>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-blue-400 hover:bg-white/[0.05] transition-colors"
                  >
                    <span>All Products Directory</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
              <Link
                href="/#home"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm"
            >
              <span>Let&apos;s Talk on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
