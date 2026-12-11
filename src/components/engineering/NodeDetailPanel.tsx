import { FiArrowUpRight, FiCheck, FiX } from "react-icons/fi";
import { EXPERIENCES, PROJECTS } from "../../constants";
import type { EngineeringNode } from "../../constants/engineeringNodes";
import { PROJECT_CATEGORIES, type Project } from "../../types/project";
import { NodeIcon } from "./NodeIcon";

interface NodeDetailPanelProps {
  node: EngineeringNode;
  onClose: () => void;
  onOpenProject: (project: Project, triggerEl?: HTMLElement | null) => void;
}

const projectsById = new Map(PROJECTS.map((project) => [project.id, project]));

function RelatedProjectCard({ project, open }: {
  project: Project;
  open: NodeDetailPanelProps["onOpenProject"];
}) {
  return (
    <button className="engineering-project" type="button" aria-haspopup="dialog"
      onClick={(event) => open(project, event.currentTarget)}>
      <span>
        <strong>{project.title}</strong>
        <small>{[PROJECT_CATEGORIES[project.category], project.year].filter(Boolean).join(" · ")}</small>
      </span>
      <FiArrowUpRight aria-hidden="true" />
    </button>
  );
}

export function NodeDetailPanel({ node, onClose, onOpenProject }: NodeDetailPanelProps) {
  const relatedProjects = node.projectIds.map((id) => projectsById.get(id)).filter((project) => !!project);
  const relatedExperiences = node.experienceIndices.map((index) => EXPERIENCES[index]).filter(Boolean);

  return (
    <aside aria-label="Architecture inspector" className="engineering-inspector"
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.defaultPrevented) onClose();
      }}>
      <div className="engineering-inspector-bar">
        <span className="engineering-label">Architecture inspector</span>
        <button type="button" aria-label="Close architecture inspector" onClick={onClose}>
          <FiX aria-hidden="true" />
        </button>
      </div>
      <div key={node.id} className="engineering-inspector-content">
        <header>
          <div className="engineering-inspector-node">
            <span className="engineering-node-icon" style={{ backgroundColor: node.accentSoft }}>
              <NodeIcon id={node.id} accent={node.accent} />
            </span>
            <div>
              <p className="engineering-label">{node.layer}</p>
              <h3>{node.title}</h3>
            </div>
          </div>
        </header>
        <section>
          <h4 className="engineering-label">Technology stack</h4>
          <ul className="engineering-badges">
            {node.technologies.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </section>
        <section>
          <h4 className="engineering-label">Implementation facts</h4>
          <ul className="engineering-capabilities">
            {node.implementations.map((fact) => (
              <li key={fact}>
                <FiCheck aria-hidden="true" style={{ color: node.accent }} />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </section>
        {relatedProjects.length > 0 && (
          <section>
            <h4 className="engineering-label">Related projects · {relatedProjects.length}</h4>
            <div className="engineering-projects">
              {relatedProjects.slice(0, 2).map((project) => (
                <RelatedProjectCard key={project.id} project={project} open={onOpenProject} />
              ))}
            </div>
            {relatedProjects.length > 2 && (
              <details>
                <summary>Show {relatedProjects.length - 2} more projects</summary>
                <div className="engineering-projects">
                  {relatedProjects.slice(2).map((project) => (
                    <RelatedProjectCard key={project.id} project={project} open={onOpenProject} />
                  ))}
                </div>
              </details>
            )}
          </section>
        )}
        {relatedExperiences.length > 0 && (
          <details>
            <summary>Verified experience</summary>
            <ul className="engineering-experience">
              {relatedExperiences.map((experience) => (
                <li key={`${experience.company}-${experience.role}-${experience.year}`}>
                  <strong>{experience.role}</strong>
                  <span>{experience.company} · {experience.year}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </aside>
  );
}
