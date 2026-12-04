"use client";

import Link from "next/link";
import { personalInfo } from "@/data/portfolio";
import { ArrowDown, Code2, FileText, Mail, User } from "lucide-react";

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(
    /[^0-9]/g,
    ""
  )}?text=Hey%20Ali%20Haider%20we%20want%20to%20hire%20you`;

  return (
    <section
      id="home"
      className="py-12 lg:py-20 bg-surface border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Copy Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="hero-enter-1 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-primary-container border border-outline">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="font-label text-xs font-medium text-on-primary-container">
                {personalInfo.name} · Software Engineer
              </span>
            </div>

            <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] lg:text-[52px] lg:leading-[60px] lg:tracking-[-1px] font-bold text-on-surface text-balance">
              {personalInfo.taglines[0]}.
            </h1>
          </div>

          <p className="hero-enter-2 font-body text-[15px] leading-[24px] lg:text-[17px] lg:leading-[27px] text-on-surface-variant max-w-prose text-pretty">
            {personalInfo.shortIntro}
          </p>

          <div className="hero-enter-3 flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#products"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-body font-medium text-sm transition-colors duration-180 ease-out hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Explore My Products</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container border border-outline text-on-surface font-body font-medium text-sm transition-colors duration-180 ease-out hover:bg-surface-container-low hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>Let&apos;s Work Together</span>
            </a>

            <a
              href="/cv.pdf"
              download="Ali_Haider_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface border border-outline-variant text-on-surface-variant font-body font-medium text-sm transition-colors duration-180 ease-out hover:border-primary hover:text-primary"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>

          <div className="hero-enter-3 flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 border-t border-outline-variant">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              <Code2 className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-label text-xs font-medium">GitHub</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              <User className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-label text-xs font-medium">LinkedIn</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors duration-180"
            >
              <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="font-label text-xs font-medium">Email</span>
            </a>

            <span className="font-label text-xs text-on-surface-variant">
              Web · Mobile · Desktop · AI/ML
            </span>
          </div>
        </div>

        {/* Portrait Column with Kinetic SVG Orbit Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm">
            <svg
              viewBox="0 0 400 480"
              className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] sm:-inset-6 sm:w-[calc(100%+48px)] sm:h-[calc(100%+48px)] pointer-events-none text-outline"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="200"
                cy="240"
                r="175"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="6 8"
                className="orbit-ring"
              />
              <circle
                cx="200"
                cy="240"
                r="142"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="2 10"
                className="orbit-ring-reverse"
              />
              <circle
                cx="200"
                cy="65"
                r="4"
                className="fill-primary orbit-ring"
              />
              <circle
                cx="342"
                cy="240"
                r="3.5"
                className="fill-secondary orbit-ring-reverse"
              />
            </svg>

            <div className="relative bg-surface-container border border-outline rounded-xl p-2 shadow-sm transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
              <img
                src="/Profile.png"
                alt={`Portrait of ${personalInfo.name}, Software Engineer`}
                className="w-full aspect-[3/4] object-cover rounded-lg bg-surface-container-high"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src =
                    "https://ui-avatars.com/api/?name=Ali+Haider&size=512&background=1D4ED8&color=fff";
                }}
              />
              <div className="pt-2.5 pb-1 px-1.5 flex items-center justify-between gap-2">
                <span className="font-label text-xs font-medium text-on-surface">
                  {personalInfo.name}
                </span>
                <span className="font-label text-xs font-medium text-secondary">
                  Full-Stack &amp; Products
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
