import { FiPlay, FiPause, FiRotateCcw } from "react-icons/fi";
import { SIMULATIONS, type SimulationMode } from "./simulations";
import type { useSimulation } from "./useSimulation";

const modes = ["explore", "api", "ai", "queue"] as const satisfies readonly SimulationMode[];

export function SimulationToolbar({ simulation }: { simulation: ReturnType<typeof useSimulation> }) {
  const { mode, state, start, toggle, steps, index } = simulation;
  return (
    <div className="engineering-toolbar">
      <div className="engineering-modes" role="group" aria-label="Architecture mode">
        {modes.map((option) => (
          <button key={option} type="button" aria-pressed={mode === option}
            onClick={() => { if (mode !== option) start(option); }}>
            {option === "explore" ? "Explore Architecture" : SIMULATIONS[option].label}
          </button>
        ))}
      </div>
      <div className="engineering-playback">
        <div role="status" aria-atomic="true">
          <p>
            {mode === "explore" ? "Select a node to inspect its role."
              : state === "complete" ? "Simulation complete."
              : `${state === "paused" ? "Paused · " : ""}${index + 1}/${steps.length} · ${steps[index].description}`}
          </p>
        </div>
        {mode !== "explore" && (
          <div className="engineering-controls" role="group" aria-label="Simulation controls">
            <button type="button" disabled={state === "complete"} onClick={toggle}>
              {state === "paused" ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
              {state === "paused" ? "Resume" : "Pause"}
            </button>
            <button type="button" aria-label="Restart simulation" title="Restart simulation"
              onClick={() => start()}>
              <FiRotateCcw aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
