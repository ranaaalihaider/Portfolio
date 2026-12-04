"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/portfolio";
import { ArrowUpRight, Code2, Folder, Images } from "lucide-react";
import ScreenshotsModal from "./ScreenshotsModal";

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
      className="py-12 lg:py-20 bg-surface border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-8">
        {/* Header + Category Filter Pills */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="projects-heading"
              className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-semibold tracking-[-0.5px] text-on-surface"
            >
              Featured Projects
            </h2>
            <p className="font-body text-[15px] lg:text-[17px] text-on-surface-variant max-w-prose">
              A selection of applications and solutions I&apos;ve designed and
              developed.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full font-body font-medium text-sm transition-colors duration-180 ease-out cursor-pointer ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container border border-outline text-on-surface-variant hover:border-primary hover:text-on-surface"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group h-full bg-surface-container border border-outline rounded-xl overflow-hidden flex flex-col justify-between shadow-sm transition-all duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-primary"
            >
              <div>
                {/* Preview Image */}
                <div className="overflow-hidden border-b border-outline bg-surface-container-low h-48 relative">
                  {project.screenshots && project.screenshots.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => handleOpenScreenshots(project)}
                      aria-label={`View screenshots for ${project.title}`}
                      className="block w-full h-full cursor-pointer"
                    >
                      <img
                        src={project.screenshots[0]}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Folder className="w-12 h-12 text-outline" />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col gap-2.5">
                  <span className="font-label text-xs font-medium text-secondary">
                    {project.type}
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[23px] text-on-surface-variant line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.length > 0 ? (
                      project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-label text-xs px-2 py-0.5 rounded bg-surface-container-low border border-outline text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))
                    ) : (
                      <span className="font-label text-xs px-2 py-0.5 rounded bg-surface-container-low border border-outline text-on-surface-variant">
                        Full-Stack
                      </span>
                    )}
                    {project.technologies.length > 4 && (
                      <span className="font-label text-xs px-2 py-0.5 rounded bg-surface-container-low border border-outline text-on-surface-variant">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <footer className="px-6 py-4 border-t border-outline-variant flex flex-wrap items-center gap-5">
                {project.screenshots && project.screenshots.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleOpenScreenshots(project)}
                    className="inline-flex items-center gap-1.5 font-body font-medium text-sm text-primary hover:text-secondary transition-colors duration-180 cursor-pointer"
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
                    className="inline-flex items-center gap-1 font-body font-medium text-sm text-on-surface-variant hover:text-primary transition-colors duration-180"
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
                    className="inline-flex items-center gap-1 font-body font-medium text-sm text-on-surface-variant hover:text-on-surface transition-colors duration-180"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </footer>
            </article>
          ))}
        </div>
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
