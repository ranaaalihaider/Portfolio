"use client";

import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { liveProducts } from "@/data/products";
import { ArrowRight, FileText, Layers, Mail } from "lucide-react";
import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
  FaWhatsapp as Whatsapp,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(
    /[^0-9]/g,
    ""
  )}?text=Hey%20Ali%20Haider%20we%20want%20to%20hire%20you`;

  return (
    <section
      className="grid lg:grid-cols-12 grid-cols-1 items-center gap-10 lg:gap-12 lg:text-left text-center py-12 md:py-16 max-w-6xl mx-auto"
      id="home"
    >
      {/* Profile Column */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-5 lg:order-1 order-1 flex justify-center lg:justify-start relative"
      >
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border border-border bg-card p-1.5 shadow-xl shadow-black/30">
          <div className="w-full h-full bg-muted rounded-xl overflow-hidden relative">
            <img
              src="/Profile.png"
              alt={`${personalInfo.name} — Software Engineer`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src =
                  "https://ui-avatars.com/api/?name=Ali+Haider&size=512&background=3b82f6&color=fff";
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Editorial Copy Column */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-7 lg:order-2 order-2 space-y-5"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs w-fit mx-auto lg:mx-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-muted-foreground font-medium">
            Software Engineer &amp; Independent Product Builder
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-primary font-medium text-sm tracking-wide">
            Hi, I&apos;m {personalInfo.name}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground leading-[1.15]">
            {personalInfo.taglines[0]}
          </h1>
        </div>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
          {personalInfo.shortIntro}
        </p>

        {/* Compact Metrics Row */}
        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm py-2 border-y border-border/60">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground tabular-nums text-base">
              3+
            </span>
            <span className="text-muted-foreground">Years Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground tabular-nums text-base">
              10+
            </span>
            <span className="text-muted-foreground">Client Projects</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-teal-400 tabular-nums text-base">
              {liveProducts.length}
            </span>
            <span className="text-muted-foreground">
              Live Software {liveProducts.length === 1 ? "Product" : "Products"}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-1">
          <Link
            href="#products"
            className="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-10 px-5 text-sm"
          >
            <Layers className="h-4 w-4" />
            <span>Explore Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-card border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors h-10 px-5 text-sm"
          >
            <Whatsapp className="h-4 w-4" />
            <span>Let&apos;s Talk</span>
          </a>
          <a
            href="/cv.pdf"
            download="Ali_Haider_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 rounded-lg font-medium bg-transparent border border-border/80 text-muted-foreground hover:text-foreground hover:border-border transition-colors h-10 px-4 text-sm"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </a>
        </div>

        {/* Social Links */}
        <ul className="flex justify-center lg:justify-start items-center gap-2.5 pt-2">
          <li>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </li>
          <li>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
