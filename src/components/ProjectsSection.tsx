"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/portfolio";
import { ArrowUpRight, Code2, Folder, Images } from "lucide-react";
import ScreenshotsModal from "./ScreenshotsModal";
import SpotlightCard from "./SpotlightCard";
import ScrollReveal from "./ScrollReveal";

const CATEGORIES = ["All", "Web & SaaS", "AI & Analytics", "Java / Desktop"];

export default function ProjectsSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const handleOpenScreenshots = (project: (typeof projects)[0]) => {
    setActiveProject(project);
    setModalOpen(true);
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter((project) => {
      const techString = project.technologies.join(" ").toLowerCase();
      if (activeCategory === "Web & SaaS") {
        return (
          techString.includes("node") ||
          techString.includes("php") ||
          techString.includes("laravel") ||
          project.technologies.length === 0
        );
      }
      if (activeCategory === "AI & Analytics") {
        return techString.includes("python") || techString.includes("ai");
      }
      if (activeCategory === "Java / Desktop") {
        return techString.includes("java");
      }
      return true;
    });
  }, [activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 lg:py-24 bg-[#050811] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col gap-9">
        {/* Header + Sliding Category Filter Pills */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
                Selected Work
              </span>
              <h2
                id="projects-heading"
                className="font-headline text-[26px] leading-[32px] lg:text-[34px] lg:leading-[42px] font-semibold tracking-[-0.02em] text-white"
              >
                Featured Projects
              </h2>
              <p className="font-body text-sm lg:text-[16px] text-slate-400 max-w-xl">
                Client systems, business platforms, and AI engineering work
                built end-to-end.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B1222] p-1 self-start md:self-end"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative px-3.5 py-1.5 rounded-lg font-body font-medium text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(59, 130, 246, 0.16)"
                  className="group h-full rounded-2xl border border-white/[0.09] bg-[#0B1222] hover:border-blue-400/40 transition-all duration-300 hover:-translate-y-1.5 card-rim"
                >
                  <article className="h-full flex flex-col justify-between">
                    <div>
                      {/* Preview Image */}
                      <div className="overflow-hidden border-b border-white/[0.08] bg-[#070C17] h-48 relative">
                        {project.screenshots &&
                        project.screenshots.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => handleOpenScreenshots(project)}
                            aria-label={`View screenshots for ${project.title}`}
                            className="block w-full h-full cursor-pointer"
                          >
                            <img
                              src={project.screenshots[0]}
                              alt={`${project.title} — ${project.type} screenshot`}
                              loading="lazy"
                              decoding="async"
                              width={640}
                              height={384}
                              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1222]/80 via-transparent to-transparent" />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#050811]/85 backdrop-blur-md px-2 py-1 font-label text-[10px] font-medium text-slate-200">
                              <Images className="w-3 h-3 text-teal-400" />
                              {project.screenshots.length} shots
                            </span>
                          </button>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Folder className="w-12 h-12 text-slate-700" />
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="p-6 flex flex-col gap-2.5">
                        <span className="font-label text-[11px] font-medium text-teal-400">
                          {project.type}
                        </span>
                        <h3 className="font-headline text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-body text-sm leading-[22px] text-slate-400 line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.length > 0 ? (
                            project.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="font-label text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.09] text-slate-300"
                              >
                                {tech}
                              </span>
                            ))
                          ) : (
                            <span className="font-label text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.09] text-slate-300">
                              Full-Stack
                            </span>
                          )}
                          {project.technologies.length > 4 && (
                            <span className="font-label text-[11px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.09] text-slate-400">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <footer className="px-6 py-4 border-t border-white/[0.07] flex flex-wrap items-center gap-5">
                      {project.screenshots &&
                        project.screenshots.length > 0 && (
                          <button
                            type="button"
                            onClick={() => handleOpenScreenshots(project)}
                            className="inline-flex items-center gap-1.5 font-body font-medium text-sm text-teal-300 hover:text-teal-200 transition-colors cursor-pointer"
                          >
                            <Images className="w-4 h-4" aria-hidden="true" />
                            <span>Screenshots</span>
                          </button>
                        )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-body font-medium text-sm text-slate-400 hover:text-white transition-colors"
                        >
                          <span>GitHub</span>
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-body font-medium text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </footer>
                  </article>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ScreenshotsModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        screenshots={activeProject?.screenshots || []}
        projectTitle={activeProject?.title || ""}
      />
    </section>
  );
}
