"use client";

import { personalInfo } from "@/data/portfolio";
import { ArrowUpRight, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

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

  const channels = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      external: false,
      spotlight: "rgba(59, 130, 246, 0.16)",
    },
    {
      label: "GitHub",
      value: githubDisplay,
      href: personalInfo.github,
      external: true,
      spotlight: "rgba(20, 184, 166, 0.16)",
    },
    {
      label: "LinkedIn",
      value: linkedinDisplay,
      href: personalInfo.linkedin,
      external: true,
      spotlight: "rgba(56, 189, 248, 0.16)",
    },
    {
      label: "WhatsApp",
      value: personalInfo.phone,
      href: whatsappUrl,
      external: true,
      spotlight: "rgba(16, 185, 129, 0.16)",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 lg:py-24 bg-[#080E1C]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#0C162D] via-[#0A1224] to-[#081A24] p-7 sm:p-10 lg:p-12 card-rim grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left CTA Column (6 cols) */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
                Get In Touch
              </span>
              <h2
                id="contact-heading"
                className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.02em] text-white text-balance"
              >
                Let&apos;s build something practical together.
              </h2>
              <p className="font-body text-sm lg:text-[16px] leading-[25px] text-slate-300 max-w-prose text-pretty">
                Available for freelance projects, full-stack web engineering,
                custom business software, and product collaborations. Reach out
                directly through any channel below.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] text-white font-body font-medium text-sm shadow-[0_8px_26px_-6px_rgba(20,184,166,0.55)] hover:brightness-110 transition-all"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-white/[0.05] border border-white/12 text-slate-100 font-body font-medium text-sm hover:bg-white/[0.09] hover:border-teal-400/40 transition-all"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Interactive Contact Cards Grid (6 cols) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {channels.map((channel) => (
                <SpotlightCard
                  key={channel.label}
                  spotlightColor={channel.spotlight}
                  className="rounded-2xl border border-white/10 bg-[#080F1F]/90 hover:border-teal-400/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="p-5 flex items-center justify-between gap-3 h-full group"
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-label text-[11px] font-medium text-teal-400">
                        {channel.label}
                      </span>
                      <span className="font-body text-sm font-semibold text-white group-hover:text-teal-200 transition-colors truncate">
                        {channel.value}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-teal-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
