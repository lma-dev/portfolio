import { FiArrowUpRight, FiAward } from "react-icons/fi";
import { ACHIEVEMENTS } from "../constants";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const achievements = [...ACHIEVEMENTS].sort((first, second) => Number(second.year) - Number(first.year));
const achievementKey = (achievement: (typeof achievements)[number]) =>
  `${achievement.year}-${achievement.title}`;

export const Achievement = () => (
  <section aria-labelledby="achievements-heading"
    className="min-w-0 rounded-2xl border border-neutral-200 bg-white">
    <header className="flex items-center gap-3 rounded-t-2xl border-b border-neutral-200 px-4 py-4 sm:px-6">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-800">
        <FiAward size={17} aria-hidden="true" />
      </span>
      <h3 id="achievements-heading" className="text-base font-semibold tracking-tight text-neutral-900">
        Certifications &amp; Achievements
      </h3>
    </header>

    <Accordion type="single" collapsible defaultValue={achievementKey(achievements[0])}
      className="divide-y divide-neutral-100 px-2 py-1 sm:px-3">
      {achievements.map((achievement) => (
        <AccordionItem key={achievementKey(achievement)} value={achievementKey(achievement)}
          className="border-b-0 py-1">
          <AccordionTrigger
            className="min-h-12 min-w-0 gap-3 rounded-lg px-2 py-3 text-neutral-900 hover:bg-neutral-50 hover:no-underline focus-visible:outline-offset-[-2px] data-[state=open]:bg-neutral-50 sm:px-3">
            <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="text-sm font-semibold leading-snug">{achievement.title}</span>
              <span className="shrink-0 font-mono text-xs font-medium text-neutral-600">
                {achievement.year}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-2 pt-2 sm:px-3 motion-reduce:!animate-none">
            <p className="max-w-prose text-sm leading-relaxed text-neutral-600">
              {achievement.description}
            </p>
            {achievement.link && (
              <a href={achievement.link} target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 hover:decoration-indigo-700">
                View reference
                <span className="sr-only"> for {achievement.title} (opens in a new tab)</span>
                <FiArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);
