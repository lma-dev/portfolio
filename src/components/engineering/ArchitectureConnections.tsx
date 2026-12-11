import { useId, useLayoutEffect, useRef, useState } from "react";
import { ENGINEERING_CONNECTIONS, type EngineeringNodeId } from "../../constants/engineeringNodes";
import type { findStepConnection } from "./simulations";
import { DataFlowParticles } from "./DataFlowParticles";

interface ArchitectureConnectionsProps {
  highlighted: EngineeringNodeId | null;
  activeEdge: ReturnType<typeof findStepConnection>;
  reverse: boolean;
  animate: boolean;
  progress: (time: number) => number;
}

function measurePaths(graph: HTMLElement) {
  const bounds = graph.getBoundingClientRect();
  const cards = new Map(
    Array.from(graph.querySelectorAll<HTMLElement>("[data-node]"), (card) => {
      const rect = card.getBoundingClientRect();
      return [card.dataset.node, {
        x: rect.left - bounds.left + rect.width / 2,
        y: rect.top - bounds.top + rect.height / 2,
        top: rect.top - bounds.top,
        bottom: rect.bottom - bounds.top,
        left: rect.left - bounds.left,
        right: rect.right - bounds.left,
      }];
    })
  );

  return ENGINEERING_CONNECTIONS.flatMap((edge) => {
    const from = cards.get(edge.from);
    const to = cards.get(edge.to);
    if (!from || !to) return [];
    const stacked = cards.get("ai")?.top !== cards.get("queue")?.top;
    const middle = (from.bottom + to.top) / 2;
    let path: string;
    if (edge.from === "queue" && !stacked) {
      path = `M ${from.right + 2} ${from.y} H ${to.left - 4}`;
    } else if (edge.from === "backend" && stacked) {
      path = `M ${from.left - 2} ${from.y} H 18 V ${to.y} H ${to.left - 4}`;
    } else {
      path = `M ${from.x} ${from.bottom + 2} V ${middle} H ${to.x} V ${to.top - 4}`;
    }
    return [{ ...edge, path }];
  });
}

export function ArchitectureConnections({
  highlighted, activeEdge, reverse, animate, progress,
}: ArchitectureConnectionsProps) {
  const [paths, setPaths] = useState<ReturnType<typeof measurePaths>>([]);
  const svg = useRef<SVGSVGElement>(null);
  const activePath = useRef<SVGPathElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    const element = svg.current?.parentElement;
    if (!element) return;
    const update = () => setPaths(measurePaths(element));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.querySelectorAll("[data-node]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const runningPath = paths.find((edge) => edge.id === activeEdge?.id);

  return (
    <>
      <svg ref={svg} className="engineering-edges" aria-hidden="true">
        <defs>
          {paths.map((edge) => (
            <marker key={edge.id} id={`${id}-${edge.id}`} viewBox="0 0 8 8" refX="7"
              refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
              <path d="M 1 1 L 7 4 L 1 7" fill="none" stroke="context-stroke" strokeWidth="1.3" strokeLinejoin="round" />
            </marker>
          ))}
        </defs>
        {[...paths.filter((edge) => edge.id !== activeEdge?.id), ...(runningPath ? [runningPath] : [])].map((edge) => {
          const current = edge.id === activeEdge?.id;
          const related = highlighted === edge.from || highlighted === edge.to;
          const arrow = `url(#${id}-${edge.id})`;
          return (
            <path key={edge.id} ref={current ? activePath : null} d={edge.path}
              className="engineering-edge" data-edge={edge.id} data-label={edge.label}
              stroke={current || related ? edge.accent : "#a3a3a3"} strokeWidth={current ? 2.6 : 1.25}
              markerStart={current && reverse ? arrow : undefined}
              markerEnd={current && reverse ? undefined : arrow} />
          );
        })}
      </svg>
      {animate && runningPath && (
        <DataFlowParticles path={activePath} color={runningPath.accent}
          reverse={reverse} progress={progress} />
      )}
    </>
  );
}
