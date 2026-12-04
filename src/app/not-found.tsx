import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Home, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      <Navbar />
      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center px-5 py-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-ambient opacity-70"
        />
        <div className="relative z-10 max-w-lg text-center space-y-5">
          <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
            Error 404
          </span>
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white">
            This page doesn&apos;t exist
          </h1>
          <p className="font-body text-sm lg:text-base text-slate-400 leading-relaxed">
            The link may be outdated or mistyped. Use one of the shortcuts
            below to get back on track.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] px-4 py-2.5 font-body text-sm font-medium text-white hover:brightness-110 transition-all"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2.5 font-body text-sm font-medium text-slate-100 hover:border-teal-400/40 transition-colors"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Browse Products</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 font-body text-sm font-medium text-slate-400 hover:text-teal-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Contact</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
