"use client";

import { services } from "@/data/portfolio";
import {
  BrainCircuit,
  Database,
  Layers,
  Server,
  Smartphone,
  Terminal,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";

const SERVICE_STYLES = [
  {
    icon: Layers,
    badge: "bg-blue-500/12 border-blue-400/25 text-blue-400",
    spotlight: "rgba(59, 130, 246, 0.16)",
  },
  {
    icon: Server,
    badge: "bg-teal-500/12 border-teal-400/25 text-teal-400",
    spotlight: "rgba(20, 184, 166, 0.16)",
  },
  {
    icon: Terminal,
    badge: "bg-sky-500/12 border-sky-400/25 text-sky-400",
    spotlight: "rgba(56, 189, 248, 0.15)",
  },
  {
    icon: Smartphone,
    badge: "bg-emerald-500/12 border-emerald-400/25 text-emerald-400",
    spotlight: "rgba(16, 185, 129, 0.15)",
  },
  {
    icon: Database,
    badge: "bg-indigo-500/12 border-indigo-400/25 text-indigo-400",
    spotlight: "rgba(99, 102, 241, 0.16)",
  },
  {
    icon: BrainCircuit,
    badge: "bg-amber-500/12 border-amber-400/25 text-amber-400",
    spotlight: "rgba(245, 158, 11, 0.14)",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 lg:py-24 bg-[#050811] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-9">
        <ScrollReveal>
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
              Capabilities
            </span>
            <h2
              id="services-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
            >
              Services
            </h2>
            <p className="font-body text-sm lg:text-[16px] text-slate-400 max-w-xl">
              End-to-end engineering capabilities across web platforms, backend
              APIs, mobile apps, business systems, and AI.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {services.map((service, index) => {
            const style = SERVICE_STYLES[index % SERVICE_STYLES.length];
            const Icon = style.icon;

            return (
              <ScrollReveal
                key={service.title}
                delay={(index % 3) * 0.07}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={style.spotlight}
                  className="group h-full rounded-2xl border border-white/[0.09] bg-[#0B1222] hover:border-white/20 transition-all duration-300 hover:-translate-y-1.5 card-rim"
                >
                  <article className="h-full p-6 flex flex-col gap-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${style.badge}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-headline text-lg font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="font-body text-sm leading-[23px] text-slate-400">
                        {service.description}
                      </p>
                    </div>
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
