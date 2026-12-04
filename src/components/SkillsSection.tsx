"use client";

import { useState } from "react";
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

type DomainFilter = "all" | "client" | "server";

interface SkillGroupConfig {
  key: keyof typeof skills;
  label: string;
  domains: Array<"client" | "server">;
  icon: React.ElementType;
  surfaceClass: string;
}

const SKILL_GROUPS: SkillGroupConfig[] = [
  {
    key: "Frontend",
    label: "Frontend",
    domains: ["client"],
    icon: Globe,
    surfaceClass: "bg-card-blue",
  },
  {
    key: "Backend",
    label: "Backend",
    domains: ["server"],
    icon: Server,
    surfaceClass: "bg-card-cyan",
  },
  {
    key: "MobileDevelopment",
    label: "Mobile",
    domains: ["client"],
    icon: Smartphone,
    surfaceClass: "bg-surface-container",
  },
  {
    key: "ProgrammingLanguages",
    label: "Languages",
    domains: ["client", "server"],
    icon: Code2,
    surfaceClass: "bg-surface-container",
  },
  {
    key: "Databases",
    label: "Databases",
    domains: ["server"],
    icon: Database,
    surfaceClass: "bg-surface-container",
  },
  {
    key: "AIML",
    label: "AI & ML",
    domains: ["server"],
    icon: BrainCircuit,
    surfaceClass: "bg-surface-container",
  },
  {
    key: "ToolsPlatforms",
    label: "Tools & Cloud",
    domains: ["client", "server"],
    icon: Wrench,
    surfaceClass: "bg-surface-container",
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

  return (
    <section
      id="skills"
      aria-labelledby="ecosystem-heading"
      className="py-12 lg:py-20 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
        {/* Header + Domain Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="ecosystem-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
            >
              Technical Ecosystem
            </h2>
            <p className="font-body text-[15px] lg:text-[17px] text-on-surface-variant max-w-prose">
              Structured stack of languages, frameworks, and tools I use to ship
              reliable software.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Ecosystem domains"
            className="flex flex-wrap gap-1 bg-surface-container-low p-1 rounded-lg border border-outline self-start md:self-end"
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
                  className={`px-3 py-1.5 rounded-md font-body font-medium text-sm transition-colors duration-180 cursor-pointer ${
                    isSelected
                      ? "bg-surface text-on-surface shadow-xs border border-outline-variant"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ecosystem Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {visibleGroups.map((group) => {
            const Icon = group.icon;
            const items = skills[group.key];
            return (
              <div
                key={group.key}
                className={`h-full ${group.surfaceClass} border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-3 transition-colors duration-180 hover:border-primary`}
              >
                <div className="flex items-center gap-2 text-primary">
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-base font-semibold text-on-surface">
                    {group.label}
                  </h3>
                </div>
                <ul className="flex flex-col gap-1.5 font-label text-xs text-on-surface-variant">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
