export type ProjectCategory =
  | "Web Development"
  | "Experiments";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  status: string;
  year: string;
  featured: boolean;
  summary: string;
  overview: string;
  problemStatement: string;
  solution: string;
  features: string[];
  technologies: string[];
  coverImage: {
    src: string;
    alt: string;
  };
  screenshots: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  developmentProcess: Array<{
    phase: string;
    detail: string;
  }>;
  githubUrl: string | null;
  liveUrl: string | null;
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Web Development",
  "Experiments",
];

export const projects: ProjectItem[] = [
  {
    slug: "panchamrut-solar-energy",
    title: "Panchamrut Solar Energy",
    category: "Web Development",
    status: "Live · Production",
    year: "2025",
    featured: true,
    summary:
      "Next.js web platform for a GEDA-registered solar EPC provider in Anand, Gujarat—featuring an interactive solar savings estimator, PM Surya Ghar subsidy guidance, and multi-sector installation case studies.",
    overview:
      "Built and deployed on Vercel for Panchamrut Solar Energy in Anand, Gujarat. The platform presents turnkey rooftop solar solutions across residential, commercial, industrial, and institutional sectors while helping prospective customers estimate system capacity, roof area, payback timeline, and subsidy eligibility in real time.",
    problemStatement:
      "Homeowners and businesses evaluating rooftop solar often struggle to translate monthly electricity bills into required kW capacity, shadow-free roof space, expected annual savings, and government subsidy amounts before requesting a site visit.",
    solution:
      "Designed a structured Next.js multi-route platform featuring a real-time Savings Estimator alongside dedicated Services, Projects, Subsidy, and Free Quote workflows tailored to Central Gujarat electricity tariffs and MGVCL net-metering.",
    features: [
      "Interactive Savings Estimator calculating recommended kW capacity, shadow-free sq. ft. area, annual savings, payback window, and PM Surya Ghar subsidy",
      "Sector-segmented installations covering Residential, Commercial, Industrial (GIDC), and Institutional solar arrays",
      "4-step EPC workflow transparency from Site & Load Audit through MGVCL net-metering",
      "Dedicated case-study views, subsidy documentation, and free solar quote inquiry routes",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
    ],
    coverImage: {
      src: "/images/projects/panchamrut-solar.jpg",
      alt: "Minimalist laptop showcasing the Panchamrut Solar Energy web platform and savings estimator",
    },
    screenshots: [
      {
        src: "/images/projects/panchamrut-solar.jpg",
        alt: "Panchamrut Solar Energy hero and interactive savings calculator interface",
        caption: "Live production platform hosted on Vercel for Anand, Gujarat",
      },
    ],
    developmentProcess: [
      {
        phase: "01 · Domain & User Flow",
        detail:
          "Mapped Gujarat solar customer questions—warranty terms, MGVCL net-metering steps, and PM Surya Ghar subsidy tiers—into clear navigation routes.",
      },
      {
        phase: "02 · Interactive Estimator & UI",
        detail:
          "Built a responsive, fast-loading interface using Next.js, Inter/Outfit typography, optimized imagery, and an interactive bill-to-kW savings estimator.",
      },
      {
        phase: "03 · Production Deployment",
        detail:
          "Configured SEO metadata, image optimization, and continuous deployment via Vercel.",
      },
    ],
    githubUrl: null,
    liveUrl: "https://panchamrut-solar-energy-ten.vercel.app/",
  },
  {
    slug: "kinjal-construction",
    title: "Kinjal Construction",
    category: "Experiments",
    status: "Live · Production",
    year: "2025",
    featured: true,
    summary:
      "Interactive architectural and civil construction showcase for Kinjal Construction in Anand, Gujarat—featuring a scroll-driven HTML5 Canvas house assembly story, glass navigation rail, and selected residential & commercial builds.",
    overview:
      "Crafted and deployed on Netlify for Kinjal Construction. Rather than a static brochure, the site opens with a scroll-choreographed HTML5 Canvas architectural house assembly sequence paired with a floating glass navigation rail and detailed project showcases across V.V. Nagar, Petlad, and Anand.",
    problemStatement:
      "Construction and engineering firms rarely convey structural precision and architectural craft through conventional static websites.",
    solution:
      "Engineered a lightweight, high-craft experience using an HTML5 Canvas scroll story ('Ideas become space' -> 'Every line has a reason' -> 'Details make the difference' -> 'Ready for life'), paired with a 5-step process overview, interactive project cards, and direct WhatsApp consultation.",
    features: [
      "Scroll-driven HTML5 Canvas architectural house assembly storytelling",
      "Floating right-side glass navigation rail with active section tracking and mobile drawer",
      "Selected Work showcase across Luxury Residences, Commercial Spaces, Modern Villas, and Renovations",
      "Custom preloader, scroll-progress indicator, and direct WhatsApp project inquiry link",
    ],
    technologies: [
      "HTML5 Canvas",
      "CSS3",
      "JavaScript",
      "Interactive Motion",
      "Netlify",
    ],
    coverImage: {
      src: "/images/projects/kinjal-construction.jpg",
      alt: "Minimalist studio display showcasing the Kinjal Construction architectural canvas website",
    },
    screenshots: [
      {
        src: "/images/projects/kinjal-construction.jpg",
        alt: "Kinjal Construction wireframe-to-solid architectural assembly showcase",
        caption: "Live interactive architectural website hosted on Netlify",
      },
    ],
    developmentProcess: [
      {
        phase: "01 · Narrative & Visual Direction",
        detail:
          "Structured the 4-stage architectural storytelling arc and light visual system around clarity and engineering precision.",
      },
      {
        phase: "02 · Canvas & Motion Engineering",
        detail:
          "Built the scroll-synced HTML5 Canvas house assembly sequence, glass navigation rail, and responsive section transitions.",
      },
      {
        phase: "03 · Launch & Client Handover",
        detail:
          "Deployed on Netlify with mobile responsiveness and WhatsApp inquiry integration.",
      },
    ],
    githubUrl: null,
    liveUrl: "https://kc-kinjal-construction.netlify.app/#hero",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): ProjectItem[] {
  return projects.filter((project) => project.featured);
}
