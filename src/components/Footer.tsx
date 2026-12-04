import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050811] border-t border-white/[0.08] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/[0.07]">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white w-fit"
            >
              <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#3B82F6] to-[#14B8A6] text-white flex items-center justify-center font-label text-[11px] font-semibold">
                AH
              </span>
              <span className="font-headline text-base font-semibold">
                {personalInfo.name}
              </span>
            </Link>
            <p className="font-body text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {personalInfo.title}. Building full-stack applications and
              independent software products under one studio.
            </p>
          </div>

          {/* Software Products Backlinks */}
          <div className="md:col-span-4 flex flex-col gap-2.5">
            <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Software Products
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-slate-400 hover:text-teal-300 transition-colors"
                >
                  All Products Directory
                </Link>
              </li>
              {liveProducts.map((product) => (
                <li key={product.slug}>
                  <a
                    href={product.href}
                    className="inline-flex items-center gap-1.5 text-slate-400 hover:text-teal-300 transition-colors"
                  >
                    <span>{product.name}</span>
                    <span className="font-label text-[11px] text-slate-500">
                      ({product.version})
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio Navigation */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h2 className="font-label text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Portfolio
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#projects"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Meta Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-label text-xs text-slate-500">
          <span>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-300 transition-colors"
            >
              LinkedIn
            </a>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </a>
            <a href="/robots.txt" className="hover:text-white transition-colors">
              Robots
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
