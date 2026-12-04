"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 lg:py-24 bg-[#080E1C] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Header Column (4 cols) */}
        <ScrollReveal className="lg:col-span-4 lg:sticky lg:top-24 self-start flex flex-col gap-2.5">
          <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-teal-400">
            Journey
          </span>
          <h2
            id="experience-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
          >
            Experience
          </h2>
          <p className="font-body text-sm lg:text-[15px] leading-[24px] text-slate-400 max-w-sm">
            My progression from hardware &amp; core programming to full-stack
            platforms, AI tooling, and cloud automation.
          </p>
        </ScrollReveal>

        {/* Right Scroll-Driven Timeline Column (8 cols) */}
        <div ref={timelineRef} className="lg:col-span-8 relative pl-8 sm:pl-10">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-white/[0.08] rounded-full"
          />

          {/* Live Scroll-Driven Illuminated Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-0 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#3B82F6] via-[#14B8A6] to-[#38BDF8]"
          />

          <div className="flex flex-col gap-6">
            {timeline.map((item, index) => {
              const isLatest = index === timeline.length - 1;

              return (
                <ScrollReveal
                  key={item.year}
                  delay={index * 0.06}
                  y={20}
                  className="relative"
                >
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] sm:-left-[45px] top-6 w-3 h-3 rounded-full border-2 ${
                      isLatest
                        ? "bg-teal-400 border-[#080E1C] shadow-[0_0_16px_rgba(20,184,166,0.9)]"
                        : "bg-[#0B1222] border-blue-400"
                    }`}
                  />

                  <div className="rounded-2xl border border-white/[0.09] bg-[#0B1222] p-5 sm:p-6 hover:border-teal-400/35 transition-colors card-rim">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="font-headline text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <span
                        className={`font-label text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                          isLatest
                            ? "bg-teal-500/15 text-teal-300 border-teal-400/30"
                            : "bg-blue-500/12 text-blue-300 border-blue-400/20"
                        }`}
                      >
                        {item.year}
                      </span>
                    </div>
                    <p className="font-body text-sm leading-[23px] text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
