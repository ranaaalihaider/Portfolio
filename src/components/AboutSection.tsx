"use client";

import { personalInfo } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-12 lg:py-20 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Bio Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2
            id="about-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
          >
            About Me
          </h2>
          <div className="flex flex-col gap-4">
            {personalInfo.about.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-[15px] leading-[24px] text-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Right Developer Profile Card (5 cols) */}
        <aside className="lg:col-span-5 bg-card-blue border border-outline rounded-xl p-6 shadow-sm flex flex-col gap-5">
          <h3 className="font-headline text-xl font-semibold text-on-surface border-b border-outline-variant pb-3">
            Developer Profile
          </h3>
          <dl className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <dt className="font-label text-xs font-medium text-secondary">
                Education
              </dt>
              <dd className="font-body text-[15px] font-medium text-on-surface">
                {personalInfo.degree}
              </dd>
              <dd className="font-body text-sm text-on-surface-variant">
                {personalInfo.university} ({personalInfo.studyPeriod})
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-xs font-medium text-secondary">
                Role &amp; Focus
              </dt>
              <dd className="font-body text-[15px] text-on-surface">
                {personalInfo.title}
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-xs font-medium text-secondary">
                Location
              </dt>
              <dd className="font-body text-[15px] text-on-surface">
                {personalInfo.location}
              </dd>
            </div>

            <div className="flex flex-col gap-1">
              <dt className="font-label text-xs font-medium text-secondary">
                Direct Contact
              </dt>
              <dd className="font-body text-[15px] text-on-surface">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {personalInfo.email}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
