import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { EXPERIENCES } from "../constants";
import { useReducedMotion } from "../hooks/useReducedMotion";

export const Experience = () => {
  const reducedMotion = useReducedMotion();

  // Order most recent first while preserving all 6 original records verbatim
  const timelineItems = useMemo(() => [...EXPERIENCES].reverse(), []);

  // Highlight the current role by default
  const defaultIndex = useMemo(() => {
    const idx = timelineItems.findIndex((item) =>
      item.year.toLowerCase().includes("current")
    );
    return idx >= 0 ? idx : 0;
  }, [timelineItems]);

  const [activeIndex, setActiveIndex] = useState<number>(defaultIndex);
  const active = timelineItems[activeIndex];
  const isActiveCurrent = active.year.toLowerCase().includes("current");

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-neutral-200 bg-white py-10 lg:py-14"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: reducedMotion ? 0 : 0.5 }}
          className="mb-7 max-w-2xl"
        >
          <p className="inline-block bg-gradient-to-r from-purple-500 via-gray-600 to-blue-500 bg-clip-text text-[11px] font-medium uppercase tracking-[0.18em] text-transparent">
            Career History
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-light tracking-tight text-black sm:text-3xl"
          >
            Professional Experience.
          </h2>
        </motion.div>

        {/* Compact Interactive Vertical Timeline + Highlight Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Vertical Career Rail (all 6 roles visible at a glance) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-[11px] top-5 w-px bg-neutral-200"
            />
            <ol className="space-y-1.5" role="list">
              {timelineItems.map((experience, index) => {
                const isSelected = index === activeIndex;
                const isCurrent = experience.year
                  .toLowerCase()
                  .includes("current");

                return (
                  <li
                    key={`${experience.year}-${experience.company}-${experience.role}`}
                    className="relative pl-8"
                  >
                    {/* Vertical timeline marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[5px] top-1/2 flex h-[13px] w-[13px] -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white transition-colors ${
                        isSelected
                          ? "border-purple-500"
                          : isCurrent
                            ? "border-pink-500"
                            : "border-neutral-300"
                      }`}
                    >
                      {(isSelected || isCurrent) && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected
                              ? "bg-gradient-to-r from-purple-500 to-pink-500"
                              : "bg-pink-500"
                          }`}
                        />
                      )}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-current={isSelected ? "step" : undefined}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? "border-purple-300 bg-white shadow-[0_4px_18px_rgba(168,85,247,0.1)]"
                          : "border-transparent bg-white hover:border-neutral-200"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`truncate text-sm tracking-tight ${
                              isSelected
                                ? "font-medium text-black"
                                : "font-normal text-neutral-700"
                            }`}
                          >
                            {experience.role}
                          </span>
                          {isCurrent && (
                            <span className="shrink-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 px-2 py-0.5 text-[10px] font-medium text-white">
                              Current
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs font-light text-neutral-500">
                          {experience.company}
                        </p>
                      </div>

                      <span className="shrink-0 font-mono text-[11px] font-light text-neutral-500">
                        {experience.year}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </motion.div>

          {/* Right: Featured Career Highlight Spotlight */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="lg:col-span-7"
          >
            <motion.div
              key={`${active.year}-${active.company}-${active.role}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25, ease: "easeOut" }}
              role="region"
              aria-live="polite"
              aria-label={`Experience details: ${active.role} at ${active.company}`}
              className="flex min-h-[320px] flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
                  <div className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400"
                    />
                    <span className="bg-gradient-to-r from-purple-500 via-gray-600 to-blue-500 bg-clip-text text-[11px] font-medium uppercase tracking-[0.16em] text-transparent">
                      {isActiveCurrent ? "Current Highlight" : "Role Highlight"}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-light text-neutral-500">
                    {active.year}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-normal tracking-tight text-black sm:text-xl">
                  {active.role}
                </h3>
                <p className="mt-1 inline-block bg-gradient-to-r from-purple-500 via-gray-600 to-blue-500 bg-clip-text text-xs font-medium tracking-tight text-transparent sm:text-sm">
                  {active.company}
                </p>

                <p className="mt-4 text-sm font-light leading-relaxed tracking-tight text-neutral-600">
                  {active.description}
                </p>

                <div className="mt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                    Technologies &amp; Skills
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {active.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-purple-100 bg-purple-50/60 px-2.5 py-1 text-xs font-normal text-purple-800"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact Step Navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-neutral-100 pt-4">
                <span className="font-mono text-xs font-light text-neutral-400">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(timelineItems.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1.5">
                  <motion.button
                    type="button"
                    whileHover={
                      reducedMotion || activeIndex === 0
                        ? undefined
                        : { scale: 1.06 }
                    }
                    whileTap={
                      reducedMotion || activeIndex === 0
                        ? undefined
                        : { scale: 0.94 }
                    }
                    onClick={() =>
                      setActiveIndex((i) => Math.max(0, i - 1))
                    }
                    disabled={activeIndex === 0}
                    aria-label="Newer role"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-black transition-colors hover:border-purple-400 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                  >
                    <FiChevronLeft size={15} aria-hidden="true" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={
                      reducedMotion || activeIndex === timelineItems.length - 1
                        ? undefined
                        : { scale: 1.06 }
                    }
                    whileTap={
                      reducedMotion || activeIndex === timelineItems.length - 1
                        ? undefined
                        : { scale: 0.94 }
                    }
                    onClick={() =>
                      setActiveIndex((i) =>
                        Math.min(timelineItems.length - 1, i + 1)
                      )
                    }
                    disabled={activeIndex === timelineItems.length - 1}
                    aria-label="Earlier role"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-black transition-colors hover:border-purple-400 hover:text-purple-700 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                  >
                    <FiChevronRight size={15} aria-hidden="true" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
