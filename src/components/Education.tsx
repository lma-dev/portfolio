import { FiBookOpen } from "react-icons/fi";
import { EDUCATION } from "../constants";

export const Education = () => (
  <section aria-labelledby="education-heading"
    className="min-w-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
    <header className="flex items-center gap-3 border-b border-neutral-200 px-4 py-4 sm:px-6">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-700">
        <FiBookOpen size={17} aria-hidden="true" />
      </span>
      <h3 id="education-heading" className="text-base font-semibold tracking-tight text-neutral-900">
        Education
      </h3>
    </header>

    <ul className="divide-y divide-neutral-100 px-4 sm:px-6">
      {EDUCATION.map((education) => (
        <li key={`${education.year}-${education.institution}`} className="py-5">
          <p className="mb-2 inline-flex rounded-md bg-neutral-100 px-2 py-1 font-mono text-xs font-medium text-neutral-700">
            {education.year}
          </p>
          <h4 className="text-sm font-semibold leading-snug text-neutral-900 sm:text-base">
            {education.degree}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
            {education.institution}
          </p>
        </li>
      ))}
    </ul>
  </section>
);
