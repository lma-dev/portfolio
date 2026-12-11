import { useEffect, useRef, useState } from "react";
import { ENGINEERING_NODES, ENGINEERING_NODE_MAP, type EngineeringNodeId } from "../../constants/engineeringNodes";
import type { Project } from "../../types/project";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ArchitectureConnections } from "./ArchitectureConnections";
import { ArchitectureNode } from "./ArchitectureNode";
import { NodeDetailPanel } from "./NodeDetailPanel";
import { SimulationToolbar } from "./SimulationToolbar";
import { findStepConnection } from "./simulations";
import { useSimulation } from "./useSimulation";
import "./engineering.css";

interface EngineeringSectionProps {
  onSelectProject: (project: Project, triggerEl?: HTMLElement | null) => void;
}

export function EngineeringSection({ onSelectProject }: EngineeringSectionProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<EngineeringNodeId>("backend");
  const [hovered, setHovered] = useState<EngineeringNodeId | null>(null);
  const [focused, setFocused] = useState<EngineeringNodeId | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  const reducedMotion = useReducedMotion();
  const simulation = useSimulation(visible && tabVisible);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const updateVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    if (typeof IntersectionObserver === "undefined") setVisible(true);
    const observer = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer?.observe(element);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const step = simulation.state === "playing" || simulation.state === "paused"
    ? simulation.steps[simulation.index] : undefined;
  const edge = step && findStepConnection(step);
  const highlighted = hovered ?? focused ?? (simulation.mode === "explore" ? selected : null);

  function selectNode(id: EngineeringNodeId) {
    setSelected(id);
    setInspectorOpen(true);
  }

  function closeInspector() {
    setInspectorOpen(false);
    viewport.current?.querySelector<HTMLButtonElement>(`[data-node="${selected}"]`)?.focus();
  }

  return (
    <section id="engineering-system" aria-labelledby="engineering-heading"
      className="border-b border-neutral-200 bg-white py-10 lg:py-14">
      <div className="engineering-shell mx-auto max-w-6xl px-4 sm:px-8 lg:px-12">
        <header className="mb-[22px]">
          <p className="engineering-label">Architecture &amp; capabilities</p>
          <h2 id="engineering-heading" className="mt-2 text-2xl font-light tracking-tight sm:text-3xl">
            My Engineering System.
          </h2>
        </header>
        <div className="engineering-layout" data-inspector={inspectorOpen}>
          <div ref={viewport} className="engineering-canvas">
            <SimulationToolbar simulation={simulation} />
            <div className="engineering-graph" role="group" aria-label="Architecture diagram"
              aria-describedby="engineering-diagram-description">
              <p id="engineering-diagram-description" className="sr-only">
                Users access the web application, which calls the Backend API. The API can call AI Integration,
                enqueue work in Async Processing, or query the Database. Background workers can write to the Database.
                Cloud Infrastructure supports deployment.
              </p>
              <ArchitectureConnections highlighted={highlighted}
                activeEdge={edge} reverse={Boolean(edge && edge.from !== step?.from)}
                animate={simulation.running && !reducedMotion} progress={simulation.progress} />
              {ENGINEERING_NODES.map((node) => {
                const card = (
                  <ArchitectureNode key={node.id} node={node} selected={selected === node.id}
                    active={step?.from === node.id || step?.to === node.id}
                    onSelect={() => selectNode(node.id)}
                    onHover={(value) => setHovered((current) => value ? node.id : current === node.id ? null : current)}
                    onFocus={(value) => setFocused((current) => value ? node.id : current === node.id ? null : current)} />
                );
                return node.isSupportingLayer ? (
                  <div key={node.id} className="engineering-foundation">
                    <span className="engineering-label">Supporting infrastructure</span>
                    {card}
                  </div>
                ) : card;
              })}
            </div>
            <div className="engineering-legend">
              <span><i aria-hidden="true" /> Request / data flow</span>
              <span><i aria-hidden="true" /> Supporting infrastructure</span>
            </div>
          </div>
          <div id="engineering-inspector" hidden={!inspectorOpen}>
            {inspectorOpen && <NodeDetailPanel node={ENGINEERING_NODE_MAP[selected]}
              onClose={closeInspector} onOpenProject={onSelectProject} />}
          </div>
        </div>
      </div>
    </section>
  );
}
