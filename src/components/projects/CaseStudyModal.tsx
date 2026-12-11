import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import type { Project } from "../../types/project";
import { PROJECT_CATEGORIES } from "../../types/project";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal = ({ project, onClose }: CaseStudyModalProps) => {
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Body scroll lock & focus management
  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus?.();
    };
  }, [project]);

  // Escape key (capture phase so modal always closes before underlying panels) and Tab focus trap
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  const caseStudy = project?.caseStudy;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={
              reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }
            }
            transition={{
              duration: reducedMotion ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-100 bg-white/95 px-6 py-4 backdrop-blur-sm sm:px-8">
              <div className="flex items-center gap-2.5 text-xs text-neutral-500">
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 bg-clip-text font-semibold uppercase tracking-wider text-transparent">
                  {PROJECT_CATEGORIES[project.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{project.year}</span>
                {project.role && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                  </>
                )}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-black hover:text-black cursor-pointer"
                aria-label="Close case study"
              >
                <FiX size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 lg:p-10">
              <h2
                id="case-study-title"
                className="text-xl font-light tracking-tight text-black sm:text-2xl"
              >
                {project.title}
              </h2>

              <p className="mt-3.5 text-sm font-light leading-relaxed tracking-tight text-neutral-700">
                {project.fullDescription || project.description}
              </p>

              {/* Verified Existing Project Screenshot */}
              {(project.imageWebp || project.image) && (
                <div className="mt-7 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50">
                  <picture>
                    {project.imageWebp && (
                      <source srcSet={project.imageWebp} type="image/webp" />
                    )}
                    <img
                      src={project.image || project.imageWebp}
                      alt={`${project.title} interface screenshot`}
                      loading="lazy"
                      className="w-full object-cover"
                    />
                  </picture>
                </div>
              )}

              {/* Editorial Case Study Breakdown */}
              {caseStudy && (
                <div className="mt-8 space-y-6 border-t border-neutral-200 pt-8">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                        The Challenge
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                        {caseStudy.problem}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                        The Solution
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                        {caseStudy.solution}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-neutral-200 bg-white p-5">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                      Key Results
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-800">
                      {caseStudy.results}
                    </p>
                  </div>

                  {caseStudy.highlights && caseStudy.highlights.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                        Highlights
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {caseStudy.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-neutral-700"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-8 border-t border-neutral-200 pt-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 px-5 py-2.5 text-xs font-medium text-white shadow-md transition-all duration-200 hover:from-purple-600 hover:via-pink-600 hover:to-red-500 hover:shadow-lg"
                    >
                      <FaExternalLinkAlt size={11} aria-hidden="true" />
                      <span>Visit Live Site</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-medium text-black transition-colors hover:border-black"
                    >
                      <FaGithub size={14} aria-hidden="true" />
                      <span>View Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
