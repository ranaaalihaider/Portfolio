"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

type DomainFilter = "all" | "client" | "server";

interface SkillGroupConfig {
  key: keyof typeof skills;
  label: string;
  domains: Array<"client" | "server">;
  icon: React.ElementType;
  accent: string;
  spotlight: string;
}

const SKILL_GROUPS: SkillGroupConfig[] = [
  {
    key: "Frontend",
    label: "Frontend",
    domains: ["client"],
    icon: Globe,
    accent: "text-blue-400 bg-blue-500/12 border-blue-400/25",
    spotlight: "rgba(59, 130, 246, 0.16)",
  },
  {
    key: "Backend",
    label: "Backend",
    domains: ["server"],
    icon: Server,
    accent: "text-teal-400 bg-teal-500/12 border-teal-400/25",
    spotlight: "rgba(20, 184, 166, 0.16)",
  },
  {
    key: "MobileDevelopment",
    label: "Mobile",
    domains: ["client"],
    icon: Smartphone,
    accent: "text-emerald-400 bg-emerald-500/12 border-emerald-400/25",
    spotlight: "rgba(16, 185, 129, 0.15)",
  },
  {
    key: "ProgrammingLanguages",
    label: "Languages",
    domains: ["client", "server"],
    icon: Code2,
    accent: "text-sky-400 bg-sky-500/12 border-sky-400/25",
    spotlight: "rgba(56, 189, 248, 0.15)",
  },
  {
    key: "Databases",
    label: "Databases",
    domains: ["server"],
    icon: Database,
    accent: "text-indigo-400 bg-indigo-500/12 border-indigo-400/25",
    spotlight: "rgba(99, 102, 241, 0.16)",
  },
  {
    key: "AIML",
    label: "AI & ML",
    domains: ["server"],
    icon: BrainCircuit,
    accent: "text-amber-400 bg-amber-500/12 border-amber-400/25",
    spotlight: "rgba(245, 158, 11, 0.14)",
  },
  {
    key: "ToolsPlatforms",
    label: "Tools & Cloud",
    domains: ["client", "server"],
    icon: Wrench,
    accent: "text-cyan-400 bg-cyan-500/12 border-cyan-400/25",
    spotlight: "rgba(6, 182, 212, 0.15)",
  },
];

const TABS: Array<{ id: DomainFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "client", label: "Client & Mobile" },
  { id: "server", label: "Backend & Cloud" },
];

export default function SkillsSection() {
  const [activeDomain, setActiveDomain] = useState<DomainFilter>("all");

  const visibleGroups = SKILL_GROUPS.filter(
    (group) => activeDomain === "all" || group.domains.includes(activeDomain)
  );

  const flatSkills = Object.values(skills).flat();

  return (
    <section
      id="skills"
      aria-labelledby="ecosystem-heading"
      className="py-16 lg:py-24 bg-[#050811] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-9">
        {/* Header + Sliding Domain Tabs */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
                Stack &amp; Tooling
              </span>
              <h2
                id="ecosystem-heading"
                className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
              >
                Technical Ecosystem
              </h2>
              <p className="font-body text-sm lg:text-[16px] text-slate-400 max-w-xl">
                Structured stack of languages, frameworks, and platforms I use
                to ship dependable software.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Ecosystem domains"
              className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#0B1222] p-1 self-start md:self-end"
            >
              {TABS.map((tab) => {
                const isSelected = activeDomain === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDomain(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-lg font-body font-medium text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="ecoDomainPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-white/[0.11] border border-white/10"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {visibleGroups.map((group, index) => {
            const Icon = group.icon;
            const items = skills[group.key];
            return (
              <ScrollReveal
                key={group.key}
                delay={(index % 4) * 0.05}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={group.spotlight}
                  className="h-full rounded-2xl border border-white/[0.09] bg-[#0B1222] hover:border-white/20 transition-all duration-300 hover:-translate-y-1 card-rim"
                >
                  <div className="h-full p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${group.accent}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-headline text-base font-semibold text-white">
                        {group.label}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="font-label text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Subtle Kinetic Monospace Skill Ribbon */}
        <div
          aria-hidden="true"
          className="relative mt-4 overflow-hidden rounded-xl border border-white/[0.07] bg-[#080E1C] py-3.5"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080E1C] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#080E1C] to-transparent z-10" />
          <div className="flex w-max animate-marquee gap-3">
            {[...flatSkills, ...flatSkills].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.07] bg-white/[0.02] font-label text-[11px] text-slate-400 whitespace-nowrap"
              >
                <span className="w-1 h-1 rounded-full bg-teal-400/70" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
