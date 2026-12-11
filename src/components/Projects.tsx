import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PROJECTS } from "../constants";
import type { Project, ProjectCategory } from "../types/project";
import { CategoryFilter } from "./projects/CategoryFilter";
import { ProjectCard } from "./projects/ProjectCard";
import { useReducedMotion } from "../hooks/useReducedMotion";

const PROJECTS_PER_PAGE = 3;

interface ProjectsProps {
  onSelectProject: (project: Project, triggerEl?: HTMLElement | null) => void;
}

export const Projects = ({ onSelectProject }: ProjectsProps) => {
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const sortedProjects = useMemo(
    () => [...PROJECTS].sort((a, b) => a.order - b.order),
    []
  );

  const categories = useMemo(() => {
    const seen = new Set<ProjectCategory>();
    sortedProjects.forEach((p) => seen.add(p.category));
    return Array.from(seen);
  }, [sortedProjects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return sortedProjects;
    return sortedProjects.filter((p) => p.category === activeCategory);
  }, [sortedProjects, activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE);
  }, [filteredProjects, safePage]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const rangeStart =
    filteredProjects.length === 0 ? 0 : (safePage - 1) * PROJECTS_PER_PAGE + 1;
  const rangeEnd = Math.min(
    safePage * PROJECTS_PER_PAGE,
    filteredProjects.length
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-neutral-200 bg-white py-10 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="max-w-2xl"
          >
            <p className="inline-block bg-gradient-to-r from-purple-500 via-gray-600 to-blue-500 bg-clip-text text-[11px] font-medium uppercase tracking-[0.18em] text-transparent">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-2xl font-light tracking-tight text-black sm:text-3xl"
            >
              Things I&apos;ve Built.
            </h2>
          </motion.div>

          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <nav
            aria-label="Projects pagination"
            className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-5 sm:flex-row"
          >
            <p className="text-xs font-light tracking-tight text-neutral-500">
              Showing {rangeStart}–{rangeEnd} of {filteredProjects.length}{" "}
              projects
            </p>

            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                whileHover={reducedMotion || safePage === 1 ? undefined : { scale: 1.04 }}
                whileTap={reducedMotion || safePage === 1 ? undefined : { scale: 0.96 }}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-700 transition-colors hover:border-purple-400 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-neutral-200 disabled:hover:text-neutral-700 cursor-pointer"
              >
                <FiChevronLeft size={14} aria-hidden="true" />
                <span>Prev</span>
              </motion.button>

              {Array.from({ length: totalPages }, (_, idx) => {
                const pageNum = idx + 1;
                const isCurrent = pageNum === safePage;
                return (
                  <motion.button
                    key={pageNum}
                    type="button"
                    whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                    onClick={() => setCurrentPage(pageNum)}
                    aria-label={`Page ${pageNum}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-xs font-medium transition-all cursor-pointer ${
                      isCurrent
                        ? "border-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white shadow-sm"
                        : "border-neutral-200 bg-white text-neutral-700 hover:border-purple-400 hover:text-purple-700"
                    }`}
                  >
                    {pageNum}
                  </motion.button>
                );
              })}

              <motion.button
                type="button"
                whileHover={
                  reducedMotion || safePage === totalPages
                    ? undefined
                    : { scale: 1.04 }
                }
                whileTap={
                  reducedMotion || safePage === totalPages
                    ? undefined
                    : { scale: 0.96 }
                }
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-700 transition-colors hover:border-purple-400 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-neutral-200 disabled:hover:text-neutral-700 cursor-pointer"
              >
                <span>Next</span>
                <FiChevronRight size={14} aria-hidden="true" />
              </motion.button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
};
