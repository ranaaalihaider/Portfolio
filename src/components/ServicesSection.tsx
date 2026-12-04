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

const SERVICE_ICONS = [
  Layers,
  Server,
  Terminal,
  Smartphone,
  Database,
  BrainCircuit,
];

const CARD_THEMES = [
  {
    card: "bg-card-blue",
    iconWrap: "bg-surface-container text-primary",
  },
  {
    card: "bg-card-cyan",
    iconWrap: "bg-surface-container text-secondary",
  },
  {
    card: "bg-card-indigo",
    iconWrap: "bg-surface-container text-primary",
  },
  {
    card: "bg-surface-container",
    iconWrap: "bg-primary-container text-on-primary-container",
  },
  {
    card: "bg-surface-container",
    iconWrap: "bg-primary-container text-on-primary-container",
  },
  {
    card: "bg-surface-container",
    iconWrap: "bg-primary-container text-on-primary-container",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-12 lg:py-20 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <h2
            id="services-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
          >
            Services
          </h2>
          <p className="font-body text-[15px] lg:text-[17px] text-on-surface-variant max-w-prose">
            Engineering capabilities across web, mobile, desktop, and
            intelligent systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            const theme = CARD_THEMES[index % CARD_THEMES.length];

            return (
              <article
                key={service.title}
                className={`h-full ${theme.card} border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-4 transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-primary`}
              >
                <div
                  className={`w-10 h-10 rounded-lg border border-outline flex items-center justify-center ${theme.iconWrap}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[23px] text-on-surface-variant">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
