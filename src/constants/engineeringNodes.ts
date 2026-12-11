export type EngineeringNodeId =
  | "users"
  | "frontend"
  | "backend"
  | "ai"
  | "queue"
  | "database"
  | "infrastructure";

export interface EngineeringNode {
  id: EngineeringNodeId;
  title: string;
  layer: string;
  techCaption: string;
  accent: string;
  accentSoft: string;
  isFocal?: boolean;
  isSupportingLayer?: boolean;
  technologies: string[];
  implementations: string[];
  /** References Project.id values in src/constants/index.ts */
  projectIds: string[];
  /** References indices in EXPERIENCES in src/constants/index.ts */
  experienceIndices: number[];
}

export interface EngineeringConnection {
  id: string;
  from: EngineeringNodeId;
  to: EngineeringNodeId;
  label: string;
  accent: string;
}

export const ENGINEERING_NODES: EngineeringNode[] = [
  {
    id: "users",
    title: "Users",
    layer: "Entry Point",
    techCaption: "Web Clients · Multi-Role Access",
    accent: "#18181B",
    accentSoft: "#F4F4F5",
    technologies: [
      "Role-Based Access Control",
      "Dual Auth (Admin & Customer)",
      "Multi-Language (EN, JP, MM)",
      "Two-Factor Authentication",
    ],
    implementations: [
      "Admin and customer sign-in",
      "Three access tiers and audit trails",
      "English, Japanese, and Myanmar",
      "Two-factor authentication with Sanctum and OAuth",
    ],
    projectIds: [
      "donation-management",
      "compliance-wizard",
      "ecommerce-platform",
      "education-support",
      "lucky-draw",
      "domalog",
    ],
    experienceIndices: [3, 1],
  },
  {
    id: "frontend",
    title: "Web Application",
    layer: "Presentation Layer",
    techCaption: "Next.js · React · TypeScript",
    accent: "#2563EB",
    accentSoft: "#EFF6FF",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Angular",
      "Bootstrap",
      "TanStack Query",
      "Zod",
      "Storybook",
    ],
    implementations: [
      "Excel, PDF, CSV, and JSON exports",
      "Policy compliance UI with Laravel REST APIs",
      "Storybook e-commerce components",
      "Student dashboards, reservations, and community feeds",
    ],
    projectIds: [
      "donation-management",
      "compliance-wizard",
      "ecommerce-platform",
      "education-support",
      "lucky-draw",
      "domalog",
    ],
    experienceIndices: [3, 5, 2, 1],
  },
  {
    id: "backend",
    title: "Backend API",
    layer: "Core Application Layer",
    techCaption: "Laravel · PHP · Java · REST API",
    accent: "#E11D48",
    accentSoft: "#FFF1F2",
    isFocal: true,
    technologies: [
      "PHP",
      "Laravel",
      "Java EE",
      "Java Spring",
      "REST API",
      "Sanctum",
      "NextAuth",
      "PHPUnit",
      "PHPStan",
      "Swagger / OpenAPI",
    ],
    implementations: [
      "Laravel REST APIs with 100% feature test coverage",
      "PHPStan and OpenAPI documentation",
      "Sanctum SPA authentication, OAuth, and 2FA",
      "Inventory, SOP, attendance, LMS, and exam systems",
      "Currency conversion, bulk actions, and audit logs",
    ],
    projectIds: [
      "htain-thein",
      "compliance-wizard",
      "ecommerce-platform",
      "donation-management",
      "education-support",
      "lucky-draw",
      "domalog",
    ],
    experienceIndices: [3, 1, 5, 2],
  },
  {
    id: "ai",
    title: "AI Integration",
    layer: "Intelligence Layer",
    techCaption: "OpenAI API · Azure AI API",
    accent: "#4F46E5",
    accentSoft: "#EEF2FF",
    technologies: ["OpenAI API", "Azure AI API"],
    implementations: [
      "Policy checks against legal frameworks",
      "Automated compliance scoring",
      "Batch analysis for large policy documents",
    ],
    projectIds: ["compliance-wizard"],
    experienceIndices: [3],
  },
  {
    id: "queue",
    title: "Async Processing",
    layer: "Background & Events",
    techCaption: "Job Batches · Workers · WebSocket",
    accent: "#D97706",
    accentSoft: "#FFFBEB",
    technologies: [
      "Laravel Queue Workers",
      "Job Batch Processing",
      "WebSocket (Laravel Reverb)",
      "Firebase Messaging",
      "Model Observers",
      "UiPath RPA",
    ],
    implementations: [
      "Document analysis job batches",
      "Queued emails and monthly record cleanup",
      "Laravel Reverb and Firebase messaging",
      "UiPath automation for email, Excel, and the web",
    ],
    projectIds: ["compliance-wizard", "htain-thein", "ecommerce-platform"],
    experienceIndices: [3, 0],
  },
  {
    id: "database",
    title: "Database",
    layer: "Persistence Layer",
    techCaption: "MySQL · PostgreSQL · Oracle",
    accent: "#0284C7",
    accentSoft: "#F0F9FF",
    technologies: ["MySQL", "PostgreSQL", "Oracle", "Prisma ORM"],
    implementations: [
      "PostgreSQL and Prisma for donation tracking",
      "MySQL migrations, seeders, reservations, and audit logs",
      "Oracle inventory, attendance, and HR systems",
    ],
    projectIds: [
      "donation-management",
      "htain-thein",
      "compliance-wizard",
      "ecommerce-platform",
      "education-support",
      "lucky-draw",
      "domalog",
    ],
    experienceIndices: [3, 1, 5, 2],
  },
  {
    id: "infrastructure",
    title: "Cloud Infrastructure",
    layer: "Supporting Foundation",
    techCaption: "AWS · Docker · Nginx",
    accent: "#EA580C",
    accentSoft: "#FFF7ED",
    isSupportingLayer: true,
    technologies: [
      "AWS (Cloud Practitioner)",
      "AWS S3",
      "Docker",
      "Docker Compose",
      "Nginx",
      "GitHub",
    ],
    implementations: [
      "Docker Compose for Next.js, Laravel, Nginx, MySQL, and workers",
      "AWS S3 for application and event media",
      "AWS Certified Cloud Practitioner",
    ],
    projectIds: ["ecommerce-platform", "htain-thein", "lucky-draw"],
    experienceIndices: [3],
  },
];

export const ENGINEERING_CONNECTIONS: EngineeringConnection[] = [
  {
    id: "users-frontend",
    from: "users",
    to: "frontend",
    label: "HTTPS / Browser",
    accent: "#2563EB",
  },
  {
    id: "frontend-backend",
    from: "frontend",
    to: "backend",
    label: "REST API / Auth",
    accent: "#E11D48",
  },
  {
    id: "backend-ai",
    from: "backend",
    to: "ai",
    label: "Policy Analysis",
    accent: "#4F46E5",
  },
  {
    id: "backend-queue",
    from: "backend",
    to: "queue",
    label: "Job Batches / WS",
    accent: "#D97706",
  },
  {
    id: "backend-database",
    from: "backend",
    to: "database",
    label: "Queries / ORM",
    accent: "#0284C7",
  },
  {
    id: "queue-database",
    from: "queue",
    to: "database",
    label: "Async Writes",
    accent: "#0284C7",
  },
];

export const ENGINEERING_NODE_MAP: Record<EngineeringNodeId, EngineeringNode> =
  ENGINEERING_NODES.reduce(
    (acc, node) => {
      acc[node.id] = node;
      return acc;
    },
    {} as Record<EngineeringNodeId, EngineeringNode>
  );
