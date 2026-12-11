import { useEffect, useRef, type RefObject } from "react";
import type { createParticleRenderer } from "./webglParticle";

interface DataFlowParticlesProps {
  path: RefObject<SVGPathElement>;
  color: string;
  reverse: boolean;
  progress: (time: number) => number;
}

export function DataFlowParticles({ path, color, reverse, progress }: DataFlowParticlesProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const webgl = useRef<ReturnType<typeof createParticleRenderer> | null>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    let disposed = false;
    let context: WebGL2RenderingContext | null = null;
    let renderer: ReturnType<typeof createParticleRenderer> | null = null;
    const onContextLost = () => {
      webgl.current = null;
      element.style.visibility = "hidden";
    };
    element.addEventListener("webglcontextlost", onContextLost);

    // Defer context creation until the effect survives React's development remount.
    queueMicrotask(async () => {
      if (disposed) return;
      try {
        context = element.getContext("webgl2", {
          alpha: true,
          failIfMajorPerformanceCaveat: true,
          powerPreference: "low-power",
        });
        if (!context) return;
        const { createParticleRenderer } = await import("./webglParticle");
        if (!disposed && !context.isContextLost()) {
          renderer = createParticleRenderer(element, context);
          webgl.current = renderer;
        }
      } catch {
        if (!disposed) webgl.current = null;
      }
    });

    return () => {
      disposed = true;
      webgl.current = null;
      element.removeEventListener("webglcontextlost", onContextLost);
      if (renderer) renderer.dispose();
      else context?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  useEffect(() => {
    let frame: number;
    function draw(time: number) {
      const line = path.current;
      if (line && dot.current) {
        const fraction = progress(time);
        if (webgl.current) {
          webgl.current.draw(line, fraction, reverse, color);
          if (canvas.current) canvas.current.style.visibility = "visible";
          dot.current.setAttribute("visibility", "hidden");
        } else {
          const point = line.getPointAtLength(line.getTotalLength() * (reverse ? 1 - fraction : fraction));
          dot.current.setAttribute("cx", String(point.x));
          dot.current.setAttribute("cy", String(point.y));
          dot.current.setAttribute("visibility", "visible");
        }
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [path, color, reverse, progress]);

  return (
    <>
      <canvas ref={canvas} className="engineering-particles" aria-hidden="true" style={{ visibility: "hidden" }} />
      <svg className="engineering-particles" aria-hidden="true">
        <circle ref={dot} r="3" fill={color} visibility="hidden" />
      </svg>
    </>
  );
}
