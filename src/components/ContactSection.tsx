"use client";

import { personalInfo } from "@/data/portfolio";
import { ArrowUpRight, Mail } from "lucide-react";

export default function ContactSection() {
  const whatsappUrl = `https://wa.me/${personalInfo.phone.replace(
    /[^0-9]/g,
    ""
  )}?text=Hey%20Ali%20Haider%20we%20want%20to%20hire%20you`;

  const githubDisplay = personalInfo.github
    .replace(/^https?:\/\//, "")
    .replace(/\/+$/, "");

  const linkedinDisplay = personalInfo.linkedin
    .replace(/^https?:\/\/(www\.)?linkedin\.com\//, "")
    .replace(/\/+$/, "");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-12 lg:py-20 bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left CTA Column (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <h2
            id="contact-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface text-balance"
          >
            Let&apos;s build something practical together.
          </h2>
          <p className="font-body text-[15px] lg:text-[17px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
            Available for freelance projects, full-stack web engineering, custom
            business software, and product collaborations. Reach out directly
            through any channel below.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-body font-medium text-sm transition-colors duration-180 hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send an Email</span>
            </a>
          </div>
        </div>

        {/* Right Interactive Contact Cards Grid (6 cols) */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="bg-surface-container border border-outline rounded-xl p-6 shadow-sm flex items-center justify-between gap-4 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs font-medium text-secondary">
                Email
              </span>
              <span className="font-body text-[15px] font-semibold text-on-surface truncate">
                {personalInfo.email}
              </span>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-container border border-outline rounded-xl p-6 shadow-sm flex items-center justify-between gap-4 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs font-medium text-secondary">
                GitHub
              </span>
              <span className="font-body text-[15px] font-semibold text-on-surface truncate">
                {githubDisplay}
              </span>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-container border border-outline rounded-xl p-6 shadow-sm flex items-center justify-between gap-4 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs font-medium text-secondary">
                LinkedIn
              </span>
              <span className="font-body text-[15px] font-semibold text-on-surface truncate">
                {linkedinDisplay}
              </span>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-container border border-outline rounded-xl p-6 shadow-sm flex items-center justify-between gap-4 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-primary"
          >
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-xs font-medium text-secondary">
                WhatsApp
              </span>
              <span className="font-body text-[15px] font-semibold text-on-surface truncate">
                {personalInfo.phone}
              </span>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-primary shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
