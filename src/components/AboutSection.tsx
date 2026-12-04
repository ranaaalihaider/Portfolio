"use client";

import { personalInfo } from "@/data/portfolio";
import { GraduationCap, Mail, MapPin, Terminal } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 lg:py-24 bg-[#080E1C] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Bio Column (7 cols) */}
        <ScrollReveal className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
              Background
            </span>
            <h2
              id="about-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
            >
              About Me
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {personalInfo.about.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-[15px] leading-[25px] text-slate-300 text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>

        {/* Developer Profile Spotlight Card (5 cols) */}
        <ScrollReveal delay={0.12} className="lg:col-span-5">
          <SpotlightCard
            spotlightColor="rgba(20, 184, 166, 0.16)"
            className="rounded-2xl border border-white/12 bg-[#0C1528] card-rim"
          >
            <div className="h-[2px] w-full bg-gradient-to-r from-[#3B82F6] via-[#14B8A6] to-transparent" />
            <aside className="p-6 lg:p-7 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <h3 className="font-headline text-lg font-semibold text-white">
                  Developer Profile
                </h3>
                <span className="font-label text-[11px] px-2.5 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-400/25">
                  Active
                </span>
              </div>

              <dl className="flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/12 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label text-[11px] font-medium text-teal-400">
                      Education
                    </dt>
                    <dd className="font-body text-sm font-medium text-white">
                      {personalInfo.degree}
                    </dd>
                    <dd className="font-body text-xs text-slate-400">
                      {personalInfo.university} ({personalInfo.studyPeriod})
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-500/12 border border-teal-400/20 flex items-center justify-center text-teal-400 shrink-0 mt-0.5">
                    <Terminal className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label text-[11px] font-medium text-teal-400">
                      Role &amp; Focus
                    </dt>
                    <dd className="font-body text-sm text-slate-200">
                      {personalInfo.title}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label text-[11px] font-medium text-teal-400">
                      Location
                    </dt>
                    <dd className="font-body text-sm text-slate-200">
                      {personalInfo.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <dt className="font-label text-[11px] font-medium text-teal-400">
                      Direct Contact
                    </dt>
                    <dd className="font-body text-sm text-slate-200">
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="hover:text-teal-300 transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </aside>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
