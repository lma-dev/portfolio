import { ENGINEERING_CONNECTIONS, type EngineeringNodeId } from "../../constants/engineeringNodes";

interface SimulationStep {
  from: EngineeringNodeId;
  to: EngineeringNodeId;
  description: string;
}

export const SIMULATIONS = {
  api: {
    label: "API Request",
    steps: [
      { from: "users", to: "frontend", description: "A user submits a request in the web application." },
      { from: "frontend", to: "backend", description: "The web application calls a REST endpoint." },
      { from: "backend", to: "database", description: "The API queries the database for the requested records." },
      { from: "database", to: "backend", description: "The database returns the records to the API." },
      { from: "backend", to: "frontend", description: "The API responds and the web application displays the result." },
    ],
  },
  ai: {
    label: "AI Request",
    steps: [
      { from: "users", to: "frontend", description: "A user submits a policy for evaluation." },
      { from: "frontend", to: "backend", description: "The web application sends the evaluation request to the API." },
      { from: "backend", to: "ai", description: "The API sends the policy to the AI integration for evaluation." },
      { from: "ai", to: "backend", description: "The AI integration returns the evaluation to the API." },
      { from: "backend", to: "frontend", description: "The API returns the evaluation for the web application to display." },
    ],
  },
  queue: {
    label: "Queue Job",
    steps: [
      { from: "backend", to: "queue", description: "The API enqueues a background job." },
      { from: "queue", to: "queue", description: "A worker picks up the job and processes it in the background." },
      { from: "queue", to: "database", description: "The worker writes the result to the database." },
    ],
  },
} satisfies Record<string, { label: string; steps: SimulationStep[] }>;

export type SimulationMode = "explore" | keyof typeof SIMULATIONS;

export function findStepConnection({ from, to }: SimulationStep) {
  return ENGINEERING_CONNECTIONS.find((edge) =>
    (edge.from === from && edge.to === to) || (edge.from === to && edge.to === from)
  );
}
