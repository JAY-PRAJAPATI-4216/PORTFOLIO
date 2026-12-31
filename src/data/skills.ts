export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "languages"
  | "databases"
  | "tools"
  | "design";

export interface SkillEntry {
  name: string;
  focusTag: string;
  context: string;
  iconKey: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: "periwinkle" | "mint" | "coral";
  skills: SkillEntry[];
}

/**
 * Technical capabilities grouped by engineering domain.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Component architectures, accessible interfaces, and responsive motion systems.",
    accent: "periwinkle",
    skills: [
      {
        name: "Next.js",
        focusTag: "Core Stack",
        context: "App Router, SSR/SSG, metadata & performance optimization",
        iconKey: "layers",
      },
      {
        name: "React",
        focusTag: "Core Stack",
        context: "Composable UI patterns, hooks, and clean state boundaries",
        iconKey: "atom",
      },
      {
        name: "Tailwind CSS",
        focusTag: "UI Systems",
        context: "Design-token styling, responsive grids, and glass surfaces",
        iconKey: "wind",
      },
      {
        name: "Framer Motion",
        focusTag: "Motion",
        context: "Layout transitions, scroll reveals, and reduced-motion ergonomics",
        iconKey: "sparkles",
      },
      {
        name: "HTML5, CSS3 & Canvas",
        focusTag: "Interactive Web",
        context: "Semantic markup, fluid layouts, and scroll-driven 2D canvas animation",
        iconKey: "code",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Server routes, validation pipelines, and reliable service integration.",
    accent: "mint",
    skills: [
      {
        name: "Node.js",
        focusTag: "Runtime",
        context: "Server-side JavaScript services and asynchronous workflows",
        iconKey: "server",
      },
      {
        name: "Next.js Route Handlers",
        focusTag: "API Layer",
        context: "Type-safe REST endpoints, form processing, and server validation",
        iconKey: "route",
      },
      {
        name: "Express.js",
        focusTag: "Backend",
        context: "Middleware pipelines, routing, and modular REST services",
        iconKey: "network",
      },
      {
        name: "RESTful API Design",
        focusTag: "Architecture",
        context: "Clear contracts, status semantics, and input sanitization",
        iconKey: "webhook",
      },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Typed application logic, systems fundamentals, and problem-solving languages.",
    accent: "coral",
    skills: [
      {
        name: "TypeScript",
        focusTag: "Primary",
        context: "Strict static typing across frontend components and backend APIs",
        iconKey: "braces",
      },
      {
        name: "JavaScript (ESNext)",
        focusTag: "Primary",
        context: "Async patterns, DOM APIs, and modern module ecosystems",
        iconKey: "fileCode",
      },
      {
        name: "Python",
        focusTag: "Scripting",
        context: "Scripting, algorithmic problem solving, and backend prototyping",
        iconKey: "terminal",
      },
      {
        name: "Java / C++",
        focusTag: "Academic IT",
        context: "Object-oriented design, data structures, and algorithms",
        iconKey: "cpu",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational and document data modeling for dependable persistence.",
    accent: "periwinkle",
    skills: [
      {
        name: "PostgreSQL",
        focusTag: "Relational",
        context: "Normalized schemas, constraints, and structured queries",
        iconKey: "database",
      },
      {
        name: "MongoDB",
        focusTag: "Document",
        context: "Flexible document collections and aggregation workflows",
        iconKey: "hardDrive",
      },
      {
        name: "MySQL",
        focusTag: "Academic IT",
        context: "Relational modeling, joins, and transactional fundamentals",
        iconKey: "table",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools and Technologies",
    subtitle: "Version control, developer tooling, and cloud deployment workflows.",
    accent: "mint",
    skills: [
      {
        name: "Git & GitHub",
        focusTag: "Daily Workflow",
        context: "Branching workflows, pull requests, and clean commit history",
        iconKey: "gitBranch",
      },
      {
        name: "Vercel & Netlify",
        focusTag: "Deployment",
        context: "Production hosting, environment config, and edge optimization",
        iconKey: "cloud",
      },
      {
        name: "VS Code",
        focusTag: "Environment",
        context: "TypeScript tooling, linting, and debugging setup",
        iconKey: "wrench",
      },
      {
        name: "ESLint & Prettier",
        focusTag: "Quality",
        context: "Static analysis and consistent formatting standards",
        iconKey: "shieldCheck",
      },
    ],
  },
  {
    id: "design",
    title: "Design and Development",
    subtitle: "Visual hierarchy, typography pairing, prototyping, and responsive craft.",
    accent: "coral",
    skills: [
      {
        name: "UI/UX Architecture",
        focusTag: "Craft",
        context: "Information hierarchy, whitespace balance, and user flows",
        iconKey: "compass",
      },
      {
        name: "Design Systems",
        focusTag: "Consistency",
        context: "Color tokens, glass surfaces, and reusable component primitives",
        iconKey: "palette",
      },
      {
        name: "Responsive & A11y Design",
        focusTag: "Standards",
        context: "320px–ultrawide fluid layouts, keyboard nav, and contrast checks",
        iconKey: "accessibility",
      },
      {
        name: "Figma",
        focusTag: "Prototyping",
        context: "Wireframing, layout iteration, and visual exploration",
        iconKey: "penTool",
      },
    ],
  },
];
