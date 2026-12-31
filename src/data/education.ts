export type JourneyKind =
  | "education"
  | "experience"
  | "milestone";

export interface JourneyEntry {
  id: string;
  kind: JourneyKind;
  categoryLabel: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const JOURNEY_FILTERS: Array<{ id: "all" | JourneyKind; label: string }> = [
  { id: "all", label: "All Milestones" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Live Builds" },
  { id: "milestone", label: "Engineering Focus" },
];

export const journeyEntries: JourneyEntry[] = [
  {
    id: "edu-it-degree",
    kind: "education",
    categoryLabel: "Education",
    title: "Information Technology Studies",
    organization: "Undergraduate IT Engineering",
    location: "Gujarat, India",
    period: "Ongoing",
    summary:
      "Pursuing formal studies in Information Technology in Gujarat, India, building strong foundations in software engineering, data structures, databases, operating systems, and modern web architecture.",
    highlights: [
      "Core coursework in Data Structures, Database Management Systems, Operating Systems, and Web Technologies",
      "Applying academic software engineering principles directly to live web deployments",
    ],
  },
  {
    id: "live-panchamrut-solar",
    kind: "experience",
    categoryLabel: "Production Web Build",
    title: "Panchamrut Solar Energy — Web Platform",
    organization: "Client Web Deployment (Vercel)",
    location: "Anand, Gujarat",
    period: "Live · 2025",
    summary:
      "Designed and engineered a multi-page solar EPC web platform featuring residential, commercial, industrial, and institutional project showcases, an interactive solar savings estimator, and quote inquiry flows.",
    highlights: [
      "Built interactive electricity bill to solar kW capacity & ROI savings estimator for Gujarat users",
      "Structured fast, responsive Next.js routes with clear PM Surya Ghar subsidy and EPC process workflows",
    ],
  },
  {
    id: "live-kinjal-construction",
    kind: "experience",
    categoryLabel: "Production Web Build",
    title: "Kinjal Construction — Interactive Showcase",
    organization: "Client Web Deployment (Netlify)",
    location: "Anand, Gujarat",
    period: "Live · 2025",
    summary:
      "Crafted an architectural and engineering web experience featuring a scroll-driven HTML5 Canvas house assembly story, glassmorphic navigation rail, and selected residential & commercial case studies.",
    highlights: [
      "Implemented scroll-choreographed HTML5 Canvas animations paired with structured engineering storytelling",
      "Integrated responsive project galleries and direct WhatsApp consultation workflows",
    ],
  },
  {
    id: "personal-milestone-craft",
    kind: "milestone",
    categoryLabel: "Engineering Focus",
    title: "Full-Stack Architecture & Design Systems",
    organization: "Independent Craft",
    location: "Gujarat, India",
    period: "Present",
    summary:
      "Transforming ideas into thoughtful digital experiences through technology, creativity, and clean engineering—combining modern React/Next.js frontend craft with reliable backend APIs.",
    highlights: [
      "Focused on accessible motion systems, semantic HTML, SEO, and type-safe full-stack engineering",
      "Maintaining clean, modular codebases across real-world deployments",
    ],
  },
];
