"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Layers, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";

const NAV_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    <header className="sticky top-0 z-40 bg-surface-container border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Brand Monogram */}
        <Link
          href="/"
          aria-label="Ali Haider — Home"
          className="flex items-center gap-2.5 text-on-surface hover:text-primary transition-colors duration-180 ease-out"
        >
          <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center font-label text-xs font-medium tracking-wide">
            AH
          </span>
          <span className="font-headline font-semibold text-base text-on-surface">
            {personalInfo.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          <Link
            href="/#home"
            className="font-body font-medium text-sm text-on-surface hover:text-primary transition-colors duration-180 ease-out"
          >
            Home
          </Link>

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
              className="inline-flex items-center gap-1.5 py-2 font-body font-medium text-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out cursor-pointer"
            >
              <span>Products</span>
              <span className="inline-flex items-center justify-center rounded-full bg-primary-container text-on-primary-container px-1.5 py-0.5 font-label text-[11px] font-medium leading-none">
                {liveProducts.length}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-180 ${
                  productsOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full pt-2 w-[340px]">
                <div
                  role="menu"
                  aria-label="Software Products"
                  className="rounded-xl border border-outline bg-surface shadow-lg overflow-hidden"
                >
                  <div className="px-4 py-2.5 border-b border-outline-variant bg-surface-container-low flex items-center justify-between">
                    <span className="font-label text-[11px] font-medium uppercase tracking-wider text-on-surface-variant">
                      Software Products
                    </span>
                    <Link
                      href="/#products"
                      onClick={() => setProductsOpen(false)}
                      className="font-label text-[11px] font-medium text-primary hover:text-secondary transition-colors"
                    >
                      Showcase
                    </Link>
                  </div>

                  <div className="p-2 space-y-1">
                    {liveProducts.map((product) => (
                      <a
                        key={product.slug}
                        href={product.href}
                        role="menuitem"
                        onClick={() => setProductsOpen(false)}
                        className="group flex items-start gap-3 rounded-lg p-2.5 hover:bg-surface-container transition-colors duration-180"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} icon`}
                          width={36}
                          height={36}
                          className="w-9 h-9 rounded-lg border border-outline bg-surface-container-low shrink-0 object-contain p-0.5"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-headline text-sm font-semibold text-on-surface group-hover:text-primary transition-colors truncate">
                              {product.name}
                            </span>
                            <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-success-container text-on-success-container shrink-0">
                              {product.version}
                            </span>
                          </div>
                          <p className="font-body text-xs text-on-surface-variant mt-0.5 line-clamp-1">
                            {product.shortName} · {product.platforms.join(" & ")}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                      </a>
                    ))}
                  </div>

                  <div className="px-4 py-2.5 border-t border-outline-variant bg-surface-container-low flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-primary hover:text-secondary transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>View all products</span>
                    </Link>
                    <span className="font-label text-[11px] text-on-surface-variant">
                      Built by {personalInfo.name}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-body font-medium text-sm text-on-surface-variant hover:text-primary transition-colors duration-180 ease-out"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-on-primary font-body font-medium text-sm transition-colors duration-180 ease-out hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Toggle navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-surface-container-low border border-outline text-on-surface transition-colors duration-180 hover:border-primary"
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
        <div className="lg:hidden border-t border-outline bg-surface-container px-6 py-6">
          <div className="flex flex-col gap-4">
            {/* Mobile Products Accordion */}
            <div className="rounded-lg border border-outline bg-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-on-surface"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Products</span>
                  <span className="font-label text-[11px] px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                    {liveProducts.length}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-on-surface-variant transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="px-2 pb-2 pt-2 border-t border-outline-variant space-y-1">
                  {liveProducts.map((product) => (
                    <a
                      key={product.slug}
                      href={product.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg p-2 hover:bg-surface-container transition-colors"
                    >
                      <img
                        src={product.logo}
                        alt={`${product.name} icon`}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-md border border-outline bg-surface-container-low object-contain p-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-headline text-sm font-semibold text-on-surface truncate">
                          {product.name}
                        </div>
                        <div className="font-label text-[11px] text-on-surface-variant truncate">
                          {product.shortName} · {product.version}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
                    </a>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-primary hover:bg-surface-container transition-colors"
                  >
                    <span>View all products</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              <Link
                href="/#home"
                onClick={() => setMobileOpen(false)}
                className="font-body text-sm font-medium text-on-surface py-1.5"
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-sm font-medium text-on-surface-variant hover:text-primary py-1.5 transition-colors"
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
              className="mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary text-on-primary font-body font-medium text-sm hover:bg-secondary transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
