"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project, ProjectCategory } from "../data/portfolio";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "Full-Stack", "Frontend", "Systems"];

export default function WorkShowcase({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      {/* Category filter bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="-mx-6 flex flex-nowrap items-center gap-2 overflow-x-auto border-b border-foreground/15 px-6 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-6 md:gap-3"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap px-4 py-2 font-sans text-[12px] font-bold uppercase tracking-[0.14em] transition-colors md:px-5 md:py-2.5 md:text-[13px] ${
                isActive
                  ? "bg-accent text-foreground"
                  : "border border-foreground/20 text-foreground/75 hover:border-foreground/50 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Project rows */}
      <div className="flex flex-col divide-y divide-foreground/15">
        {visibleProjects.map((project, idx) => (
          <article
            key={project.slug}
            id={project.slug}
            className="grid scroll-mt-[calc(var(--navbar-h)+2rem)] grid-cols-1 gap-5 py-10 first:pt-2 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-10 md:py-14"
          >
            {/* Index (plus date inline on mobile) */}
            <div className="flex items-baseline justify-between gap-4 md:block">
              <span className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-accent">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-sans text-[13px] italic text-foreground/65 md:hidden">
                {project.date}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4 md:gap-5">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-normal uppercase leading-none tracking-[-0.01em] text-foreground">
                  {project.title}
                </h2>
                <span className="font-sans text-[12px] uppercase tracking-[0.12em] text-foreground/55 sm:text-[13px]">
                  {project.role} · {project.category}
                </span>
              </div>

              {project.previewImage && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live preview of ${project.title}`}
                  className="group/preview block w-full overflow-hidden border border-foreground/15 transition-colors hover:border-accent md:hidden"
                >
                  <Image
                    src={project.previewImage}
                    alt={`${project.title} live preview`}
                    width={1280}
                    height={720}
                    sizes="100vw"
                    className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-105"
                  />
                </a>
              )}

              <p className="max-w-[65ch] font-sans text-[clamp(15px,1.2vw,19px)] font-normal leading-relaxed text-foreground/85">
                {project.summary}
              </p>

              <ul className="flex max-w-[65ch] flex-col gap-2 font-sans text-[clamp(14px,1.05vw,16px)] leading-relaxed text-foreground/70">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-foreground/20 px-3 py-1 font-sans text-[12px] uppercase tracking-[0.08em] text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta + live preview (desktop) + links */}
            <div className="flex flex-col gap-4 md:w-[clamp(240px,22vw,340px)] md:items-end md:justify-between">
              <span className="hidden font-sans text-[14px] italic text-foreground/65 md:inline">
                {project.date}
              </span>

              {project.previewImage && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live preview of ${project.title}`}
                  className="group/preview hidden w-full overflow-hidden border border-foreground/15 transition-colors hover:border-accent md:block"
                >
                  <Image
                    src={project.previewImage}
                    alt={`${project.title} live preview`}
                    width={1280}
                    height={720}
                    sizes="340px"
                    className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover/preview:scale-105"
                  />
                </a>
              )}

              <div className="flex items-center gap-6 md:flex-col md:items-end md:gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center font-sans text-[13px] font-bold uppercase tracking-[0.1em] text-foreground transition-colors hover:text-accent md:min-h-0"
                  >
                    Live Site ↗
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center font-sans text-[13px] font-bold uppercase tracking-[0.1em] text-foreground/75 transition-colors hover:text-accent md:min-h-0"
                  >
                    Source Code ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}

        {visibleProjects.length === 0 && (
          <p className="py-16 font-sans text-[16px] text-foreground/60">
            No projects in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
