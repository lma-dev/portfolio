import { lazy, Suspense, useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { EngineeringSection } from "./components/engineering/EngineeringSection";
import { CaseStudyModal } from "./components/projects/CaseStudyModal";
import ChatBot from "./components/chatbot/ChatBot";
import type { Project } from "./types/project";
import "./css/style.css";

const Projects = lazy(() =>
  import("./components/Projects").then((m) => ({ default: m.Projects }))
);
const Experience = lazy(() =>
  import("./components/Experience").then((m) => ({ default: m.Experience }))
);
const Education = lazy(() =>
  import("./components/Education").then((m) => ({ default: m.Education }))
);
const Achievement = lazy(() =>
  import("./components/Acheivement").then((m) => ({ default: m.Achievement }))
);
const Contact = lazy(() =>
  import("./components/Contact").then((m) => ({ default: m.Contact }))
);

const App = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-black antialiased selection:bg-black selection:text-white">
      <Navbar />

      <main>
        <Hero />

        <EngineeringSection onSelectProject={handleSelectProject} />

        <Suspense fallback={<div className="h-96 bg-white" />}>
          <Projects onSelectProject={handleSelectProject} />
          <Experience />

          <section
            id="education-achievements"
            aria-labelledby="education-achievements-heading"
            className="border-b border-neutral-200 bg-white py-10 lg:py-14"
          >
            <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
              <h2 id="education-achievements-heading"
                className="mb-6 text-2xl font-light tracking-tight text-black sm:text-3xl">
                Education &amp; Achievements.
              </h2>

              <div className="grid items-start gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-5">
                <Education />
                <Achievement />
              </div>
            </div>
          </section>

          <Contact />
        </Suspense>
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseProject}
      />

      <ChatBot />
    </div>
  );
};

export default App;
