"use client";

import { timeline } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-12 lg:py-20 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Header Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <h2
            id="experience-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
          >
            Experience
          </h2>
          <p className="font-body text-[15px] leading-[23px] text-on-surface-variant max-w-prose">
            My engineering journey across foundations, full-stack systems, AI
            integrations, and cloud automation.
          </p>
        </div>

        {/* Right Timeline Column (8 cols) */}
        <div className="lg:col-span-8 relative pl-8 border-l border-outline flex flex-col gap-8">
          {timeline.map((item, index) => {
            const isLatest = index === timeline.length - 1;
            const isRecent = index === timeline.length - 2;

            return (
              <div key={item.year} className="relative flex flex-col gap-1">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[38px] top-1.5 w-3 h-3 rounded-full border-2 ${
                    isLatest
                      ? "bg-primary border-surface-container-low"
                      : isRecent
                      ? "bg-surface-container border-primary"
                      : "bg-surface-container border-outline"
                  }`}
                />
                <span className="font-label text-xs font-medium text-secondary">
                  {item.year}
                </span>
                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-[15px] leading-[23px] text-on-surface-variant max-w-prose">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
