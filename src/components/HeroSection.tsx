"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  Sparkles,
  User,
} from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const badgeTopY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const badgeBottomY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(
    /[^0-9]/g,
    ""
  )}?text=Hey%20Ali%20Haider%20we%20want%20to%20hire%20you`;

  const featuredProduct = liveProducts[0];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-6 pb-12 lg:pt-8 lg:pb-16 bg-[#050811] border-b border-white/[0.08] overflow-hidden"
    >
      {/* Engineering Grid & Luminous Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-ambient"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Copy Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              <span className="font-label text-xs font-medium text-slate-300">
                {personalInfo.name} · Software Engineer &amp; Product Builder
              </span>
            </div>

            <h1 className="font-display text-[32px] leading-[39px] sm:text-[40px] sm:leading-[47px] lg:text-[48px] lg:leading-[56px] tracking-[-0.025em] font-bold text-white text-balance">
              Building Practical{" "}
              <span className="text-teal-300">Software Solutions</span> for
              Real-World Problems.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-[15px] leading-[25px] lg:text-[16px] lg:leading-[26px] text-slate-400 max-w-xl text-pretty"
          >
            {personalInfo.shortIntro}
          </motion.p>

          {/* Compact Telemetry Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-3 gap-3 max-w-lg"
          >
            <div className="rounded-xl border border-white/[0.08] bg-[#0B1222]/85 px-3.5 py-3 card-rim">
              <div className="font-display text-lg font-bold text-white tabular-nums">
                3+
              </div>
              <div className="font-label text-[11px] text-slate-400">
                Years Exp
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0B1222]/85 px-3.5 py-3 card-rim">
              <div className="font-display text-lg font-bold text-blue-400 tabular-nums">
                10+
              </div>
              <div className="font-label text-[11px] text-slate-400">
                Shipped Builds
              </div>
            </div>
            <div className="rounded-xl border border-teal-400/20 bg-teal-500/[0.07] px-3.5 py-3 card-rim">
              <div className="font-display text-lg font-bold text-teal-300 tabular-nums">
                {liveProducts.length} Live
              </div>
              <div className="font-label text-[11px] text-teal-200/80">
                Published App
              </div>
            </div>
          </motion.div>

          {/* Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="#products"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm shadow-[0_8px_28px_-6px_rgba(20,184,166,0.55)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              <span>Explore My Products</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.05] border border-white/12 text-slate-100 font-body font-medium text-sm hover:bg-white/[0.09] hover:border-teal-400/40 transition-all"
            >
              <span>Let&apos;s Work Together</span>
            </a>

            <a
              href="/cv.pdf"
              download="Ali_Haider_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-transparent border border-white/[0.08] text-slate-400 font-body font-medium text-sm hover:text-white hover:border-white/20 transition-all"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-white/[0.08]"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-teal-300 transition-colors"
            >
              <Code2 className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span className="font-label text-xs font-medium">GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-teal-300 transition-colors"
            >
              <User className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span className="font-label text-xs font-medium">LinkedIn</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-teal-300 transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" aria-hidden="true" />
              <span className="font-label text-xs font-medium">Email</span>
            </a>

            <span className="font-label text-xs text-slate-500">
              Web · Mobile · Desktop · AI/ML
            </span>
          </motion.div>
        </div>

        {/* Portrait Column with Scroll Parallax & Kinetic Orbit Frame (5 cols) */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[340px]">
            {/* Kinetic Orbit Rings */}
            <svg
              viewBox="0 0 400 480"
              className="absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)] sm:-inset-7 sm:w-[calc(100%+56px)] sm:h-[calc(100%+56px)] pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="240"
                r="176"
                stroke="rgba(59, 130, 246, 0.25)"
                strokeWidth="1"
                strokeDasharray="6 8"
                className="orbit-ring"
              />
              <circle
                cx="200"
                cy="240"
                r="142"
                stroke="rgba(20, 184, 166, 0.25)"
                strokeWidth="1"
                strokeDasharray="2 10"
                className="orbit-ring-reverse"
              />
              <circle
                cx="200"
                cy="64"
                r="4"
                className="fill-[#3B82F6] orbit-ring"
              />
              <circle
                cx="342"
                cy="240"
                r="3.5"
                className="fill-[#14B8A6] orbit-ring-reverse"
              />
            </svg>

            {/* Portrait Studio Frame */}
            <div className="relative rounded-2xl border border-white/12 bg-[#0B1222] p-2.5 card-rim transition-transform duration-500 hover:-translate-y-1">
              <div className="relative overflow-hidden rounded-xl bg-[#111B30]">
                <img
                  src="/Profile.png"
                  alt={`Portrait of ${personalInfo.name}, Software Engineer`}
                  width={680}
                  height={850}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full aspect-[4/5] object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src =
                      "https://ui-avatars.com/api/?name=Ali+Haider&size=512&background=1D4ED8&color=fff";
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1222]/90 via-[#0B1222]/25 to-transparent" />
              </div>

              <div className="pt-3 pb-1 px-1.5 flex items-center justify-between gap-2">
                <div>
                  <div className="font-headline text-sm font-semibold text-white">
                    {personalInfo.name}
                  </div>
                  <div className="font-label text-[11px] text-slate-400">
                    {personalInfo.university}
                  </div>
                </div>
                <span className="font-label text-[11px] font-medium px-2 py-0.5 rounded-md bg-teal-500/15 text-teal-300 border border-teal-400/25">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Floating Interactive Product Pill (Desktop Parallax) */}
            {featuredProduct && (
              <motion.a
                href={featuredProduct.href}
                style={{ y: badgeTopY }}
                className="hidden sm:flex items-center gap-2.5 absolute -left-10 bottom-20 rounded-xl border border-teal-400/25 bg-[#0A1326]/95 backdrop-blur-md px-3 py-2 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] hover:border-teal-300/60 transition-colors group"
              >
                <img
                  src={featuredProduct.logo}
                  alt={featuredProduct.name}
                  width={26}
                  height={26}
                  className="w-6 h-6 rounded-md object-contain"
                />
                <div className="leading-tight">
                  <div className="font-label text-[10px] text-teal-300 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    <span>LIVE PRODUCT</span>
                  </div>
                  <div className="font-headline text-xs font-semibold text-white group-hover:text-teal-200 transition-colors">
                    {featuredProduct.name}
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-teal-300" />
              </motion.a>
            )}

            {/* Floating Stack Chip (Desktop Parallax) */}
            <motion.div
              style={{ y: badgeBottomY }}
              className="hidden sm:flex items-center gap-2 absolute -right-7 top-10 rounded-xl border border-white/12 bg-[#0A1326]/95 backdrop-blur-md px-3 py-2 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)]"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="font-label text-[11px] text-slate-200">
                Full-Stack · AI · Apps
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
