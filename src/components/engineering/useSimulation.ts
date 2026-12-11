import { useEffect, useRef, useState } from "react";
import { SIMULATIONS, type SimulationMode } from "./simulations";

const STEP_DURATION = 1450;

export function useSimulation(canAdvance: boolean) {
  const [mode, setMode] = useState<SimulationMode>("explore");
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [state, setState] = useState<"ready" | "playing" | "paused" | "complete">("ready");
  const elapsed = useRef(0);
  const startedAt = useRef<number | null>(null);
  const steps = mode === "explore" ? [] : SIMULATIONS[mode].steps;
  const running = state === "playing" && canAdvance;

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    startedAt.current = start;
    const timer = window.setTimeout(() => {
      startedAt.current = null;
      elapsed.current = 0;
      if (index + 1 === steps.length) setState("complete");
      else setIndex(index + 1);
    }, Math.max(0, STEP_DURATION - elapsed.current));

    return () => {
      window.clearTimeout(timer);
      if (startedAt.current === start) {
        elapsed.current += performance.now() - start;
        startedAt.current = null;
      }
    };
  }, [running, index, steps.length, mode, run]);

  function start(nextMode = mode) {
    startedAt.current = null;
    elapsed.current = 0;
    setIndex(0);
    setMode(nextMode);
    setState(nextMode === "explore" ? "ready" : "playing");
    setRun((current) => current + 1);
  }

  function toggle() {
    if (state === "playing") setState("paused");
    if (state === "paused") setState("playing");
  }

  function progress(time: number) {
    const current = startedAt.current === null ? 0 : time - startedAt.current;
    return Math.min(1, Math.max(0, (elapsed.current + current) / STEP_DURATION));
  }

  return { mode, index, state, steps, running, start, toggle, progress };
}
