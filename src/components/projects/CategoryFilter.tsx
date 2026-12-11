import { motion } from "framer-motion";
import type { ProjectCategory } from "../../types/project";
import { PROJECT_CATEGORIES } from "../../types/project";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface CategoryFilterProps {
  categories: ProjectCategory[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  const reducedMotion = useReducedMotion();
  const options: { key: string; label: string }[] = [
    { key: "all", label: "All" },
    ...categories.map((cat) => ({ key: cat, label: PROJECT_CATEGORIES[cat] })),
  ];

  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {options.map((option) => {
        const isActive = activeCategory === option.key;
        return (
          <button
            key={option.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(option.key)}
            className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
              isActive
                ? "border-transparent text-white"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-purple-300 hover:text-black"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeProjectFilter"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 shadow-sm"
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 30 }
                }
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};
