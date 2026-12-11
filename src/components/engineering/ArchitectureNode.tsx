import { FiArrowUpRight } from "react-icons/fi";
import type { CSSProperties } from "react";
import type { EngineeringNode } from "../../constants/engineeringNodes";
import { NodeIcon } from "./NodeIcon";

interface ArchitectureNodeProps {
  node: EngineeringNode;
  selected: boolean;
  active: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  onFocus: (focused: boolean) => void;
}

export function ArchitectureNode({ node, selected, active, onSelect, onHover, onFocus }: ArchitectureNodeProps) {
  return (
    <button type="button"
      className="engineering-node"
      data-node={node.id}
      data-focal={node.isFocal || undefined}
      data-active={active || undefined}
      aria-pressed={selected}
      style={{ "--node-accent": node.accent, "--node-tint": node.accentSoft } as CSSProperties}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") onHover(true); }}
      onPointerLeave={() => onHover(false)}
      onFocus={() => onFocus(true)}
      onBlur={() => onFocus(false)}
      onClick={onSelect}>
      <span className="engineering-node-icon"><NodeIcon id={node.id} accent={node.accent} /></span>
      <span className="engineering-node-copy">
        <span className="engineering-node-title">{node.title}</span>
        <span className="engineering-node-tech">{node.techCaption}</span>
      </span>
      <FiArrowUpRight className="engineering-node-arrow" aria-hidden="true" />
    </button>
  );
}
