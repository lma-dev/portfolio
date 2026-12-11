import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "../../types/project";
import { PROJECT_CATEGORIES } from "../../types/project";
import { ProjectIllustration } from "./ProjectIllustration";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project, triggerEl?: HTMLElement | null) => void;
}

export const ProjectCard = ({ project, onSelect }: ProjectCardProps) => {
  const reducedMotion = useReducedMotion();
  const visibleTech = project.technologies.slice(0, 4);
  const remainingCount = project.technologies.length - visibleTech.length;

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-400 hover:shadow-[0_14px_36px_rgba(0,0,0,0.06)]"
    >
      {/* Visual header */}
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        aria-label={`Open case study for ${project.title}`}
        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black"
      >
        <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-neutral-100 bg-white px-4 py-3 bg-dot-grid">
          <div className="h-full w-full max-w-[260px]">
            <ProjectIllustration projectId={project.id} />
          </div>

          {project.image && (
            <span className="absolute right-3 top-3 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-600">
              UI Preview
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2.5 flex items-center justify-between gap-2 text-xs text-neutral-500">
            <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 bg-clip-text font-medium uppercase tracking-wider text-transparent">
              {PROJECT_CATEGORIES[project.category]}
            </span>
            <span className="font-mono">{project.year}</span>
          </div>

          <h3 className="text-[15px] font-medium tracking-tight text-black sm:text-base">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-xs font-light leading-relaxed tracking-tight text-neutral-600 sm:text-[13px]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-[11px] font-medium text-neutral-700"
              >
                {tech}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium text-neutral-500">
                +{remainingCount}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-neutral-100 px-6 py-3.5">
        <button
          type="button"
          onClick={(e) => onSelect(project, e.currentTarget)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-black cursor-pointer"
        >
          <span>Case study</span>
          <FiArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>

        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="text-neutral-500 transition-colors hover:text-black"
            >
              <FaGithub size={15} aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live site for ${project.title}`}
              className="text-neutral-500 transition-colors hover:text-black"
            >
              <FaExternalLinkAlt size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};
