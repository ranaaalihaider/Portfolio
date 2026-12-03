"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Layers, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Services", href: "/#services" },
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
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/70">
      <div className="flex justify-between items-center h-16 container mx-auto px-4 md:px-8">
        <Link
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground hover:opacity-90 transition-opacity"
          href="/"
          aria-label="Ali Haider — Home"
        >
          <span>
            <span className="text-primary">A</span>li{" "}
            <span className="text-primary">H</span>aider
          </span>
          <span className="hidden sm:inline-flex items-center rounded-md border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            Studio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary Navigation"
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
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <span>Products</span>
              <span className="inline-flex items-center justify-center rounded-full bg-primary/15 text-primary px-1.5 py-0.2 text-[11px] font-semibold leading-4">
                {liveProducts.length}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${
                  productsOpen ? "rotate-180 text-primary" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full pt-2 w-[340px]">
                <div
                  role="menu"
                  aria-label="Software Products"
                  className="rounded-xl border border-border bg-card/98 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden"
                >
                  <div className="px-4 py-2.5 border-b border-border/70 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Software Products
                    </span>
                    <Link
                      href="/#products"
                      onClick={() => setProductsOpen(false)}
                      className="text-[11px] font-medium text-primary hover:underline"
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
                        className="group flex items-start gap-3 rounded-lg p-2.5 hover:bg-muted/70 transition-colors"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} icon`}
                          width={36}
                          height={36}
                          className="w-9 h-9 rounded-lg border border-border/80 bg-background shrink-0 object-contain p-0.5"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                              {product.name}
                            </span>
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                              {product.version}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                            {product.shortName} · {product.platforms.join(" & ")}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
                      </a>
                    ))}
                  </div>

                  <div className="px-3 py-2.5 border-t border-border/70 bg-background/50 flex items-center justify-between">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 text-primary" />
                      View all products
                    </Link>
                    <span className="text-[11px] text-muted-foreground">
                      Built by Ali Haider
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
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2 rounded-lg font-medium text-sm"
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/products"
            className="text-xs font-medium px-2.5 py-1.5 rounded-md border border-border bg-card text-foreground hover:border-primary/50 transition-colors"
          >
            Products
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-md border border-border/80 bg-card text-foreground hover:border-primary/50 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-border bg-card/98 backdrop-blur-xl shadow-2xl">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {/* Mobile Products Accordion */}
            <div className="rounded-xl border border-border bg-background/60 overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                aria-expanded={mobileProductsOpen}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Products</span>
                  <span className="text-[11px] font-medium px-1.5 py-0.5 rounded-full bg-primary/15 text-primary">
                    {liveProducts.length}
                  </span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="px-2 pb-2 space-y-1 border-t border-border/60 pt-2">
                  {liveProducts.map((product) => (
                    <a
                      key={product.slug}
                      href={product.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/70 transition-colors"
                    >
                      <img
                        src={product.logo}
                        alt={`${product.name} icon`}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-md border border-border bg-card object-contain p-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-foreground truncate">
                          {product.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {product.shortName} · {product.version}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0" />
                    </a>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-primary hover:bg-muted/50 transition-colors"
                  >
                    <span>View all software products</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <nav
              className="grid grid-cols-2 gap-2"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2.5 rounded-lg font-medium text-sm"
            >
              Hire Me on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
