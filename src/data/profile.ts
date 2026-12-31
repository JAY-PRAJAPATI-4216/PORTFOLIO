export interface ProfileConfig {
  fullName: string;
  shortName: string;
  initials: string;
  profession: string;
  roles: string[];
  location: string;
  introduction: string;
  heroHeadline: {
    line1: string;
    emphasis: string;
    line2: string;
  };
  availability: {
    confirmed: boolean;
    label: string;
    locationNote: string;
  };
  profileImage: {
    src: string;
    alt: string;
  };
  about: {
    biography: string[];
    philosophy: {
      title: string;
      description: string;
    }[];
    technicalInterests: string[];
    personalJourneyNote: string;
  };
  seo: {
    titleSuffix: string;
    description: string;
    keywords: string[];
  };
}

export const profile: ProfileConfig = {
  fullName: "Jay Prajapati",
  shortName: "Jay Prajapati",
  initials: "JP",
  profession: "Information Technology Student · Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "Creative Problem Solver",
    "Software Developer",
    "Technology Enthusiast",
  ],
  location: "Gujarat, India",
  introduction:
    "I transform ideas into thoughtful digital experiences through technology, creativity, and clean engineering.",
  heroHeadline: {
    line1: "Building Digital",
    emphasis: "Experiences",
    line2: "Beyond The Ordinary.",
  },
  availability: {
    confirmed: false,
    label: "Available for Opportunities",
    locationNote: "Gujarat, India · Remote & On-Site",
  },
  profileImage: {
    src: "/images/profile-portrait.jpg",
    alt: "Jay Prajapati — Full-Stack Developer",
  },
  about: {
    biography: [
      "I am Jay Prajapati, an Information Technology student and Full-Stack Developer based in Gujarat, India, focused on crafting resilient web applications and calm, intentional user interfaces.",
      "From modern business platforms like Panchamrut Solar Energy to interactive architectural web experiences like Kinjal Construction, I turn real-world requirements into fast, accessible digital products.",
      "I approach software as both an engineering discipline and a creative medium: clean architecture underneath, expressive clarity on the surface.",
    ],
    philosophy: [
      {
        title: "Clarity Over Noise",
        description:
          "Every interface element and every line of code should earn its place through readability, purpose, and restraint.",
      },
      {
        title: "Full-Stack Ownership",
        description:
          "Understanding how data models, APIs, rendering pipelines, and visual motion work together produces noticeably better products.",
      },
      {
        title: "Human-Centered Speed",
        description:
          "Accessibility, keyboard navigation, reduced-motion respect, and fast load times are core engineering deliverables—not afterthoughts.",
      },
    ],
    technicalInterests: [
      "Modern Full-Stack Web Architecture",
      "Design Systems & Motion Engineering",
      "Interactive Canvas & Visual Storytelling",
      "Type-Safe APIs & Web Performance",
    ],
    personalJourneyNote:
      "Continuously sharpening full-stack engineering fundamentals—bridging Information Technology coursework with real-world web architecture, interactive UI systems, and production deployments.",
  },
  seo: {
    titleSuffix: "Information Technology Student & Full-Stack Developer",
    description:
      "Portfolio of Jay Prajapati, Information Technology student and Full-Stack Developer in Gujarat, India. Transforming ideas into thoughtful digital experiences through technology, creativity, and clean engineering.",
    keywords: [
      "Jay Prajapati",
      "Full-Stack Developer",
      "Information Technology Student",
      "Software Developer",
      "Gujarat India",
      "Next.js Portfolio",
      "TypeScript Developer",
    ],
  },
};

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
